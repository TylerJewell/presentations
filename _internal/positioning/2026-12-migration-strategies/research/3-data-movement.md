# Stage 3: Data movement and consistency

## 1. Summary

Data movement is where a migration either keeps the two systems in agreement or silently lets them diverge. The techniques fall into a small set: one-time bulk copy under a freeze, backfill followed by change data capture (CDC) until lag is near zero, and a cutover that stops writes to the old system briefly. Dual write, writing the same change to both stores from application code, is the common shortcut and the most common source of divergence, because the two writes cannot be made atomic. The safer forms derive the second store from a single ordered log: the transactional outbox, CDC, or an event log. Expand and contract, the Stripe four-step pattern, and the strangler façade are the sequencing devices that move reads and writes between stores one step at a time. Reverse sync, the path that moves Akka-side writes back into the old system for rollback, is the least documented area and the one that the reference implementation addresses with a fence. Reconciliation is what proves the stores agree; it needs counts, checksums and per-entity hashes, and a drift rate that is tracked over time. Akka's event-sourced entities, consumers and views fit this stage well as the new system of record and as the derived-view side, with at-least-once delivery and explicit deduplication as the constraints a design must meet. The migration management service needs to show sync lag, drift, reconciliation results and reverse-sync backlog per capability, and to detect the external CDC, database and network prerequisites that the customer operations team owns.

## 2. Techniques

### 2.1 One-time bulk migration with a freeze window

**What it is.** The old data is copied in one pass while writes to the old system are stopped or queued for a fixed window. The copy is verified, the new system is switched on, and the old system is put to read-only.

**When to use.** Small data sets, systems with a natural quiet period, or capabilities where a short write outage is acceptable and the data model is simple.

**When not to use.** Large data sets whose copy takes longer than the acceptable freeze, systems with continuous writes, and any capability where the rollback must not lose writes. Bulk copy alone gives no rollback path for writes made after the copy.

**Preconditions.** A written freeze window agreed with the operations owner. A measured copy rate from a rehearsal, so the window length comes from data, not estimate. A row count and checksum baseline taken before the freeze. A stopped or read-only state for the old writer that can be verified.

**Failure modes.** The copy overruns the window and the team faces a choice between extending the outage and proceeding with a partial copy. Writes that bypass the freeze (batch jobs, integrations on a different account) land after the baseline. Type or encoding conversions silently truncate values.

**Evidence that it is working.** Row counts match per table. Per-entity hashes match for a sample, and in full for the entities that the freeze covers. The baseline is recorded before the freeze and compared after.

**Examples.** The Microsoft Azure Architecture Center strangler-fig page describes an initial ETL load followed by CDC sync before cutover, which is the non-freeze form of the same idea (Sources, S-1). The AWS DMS "full load" task is the tool-level version (Sources, S-7).

**Where it lives.** Copy job and freeze runbook: customer operations and the migration team. The new system's import path: inside the new system. Freeze status readiness: migration service (detected, not controlled).

### 2.2 Backfill plus change data capture

**What it is.** A full snapshot of the old tables is loaded into the new store. Changes made after the snapshot's starting point are read from the old database's change log and applied to the new store until the two are close enough to cut over. Three capture methods are in use.

- **Log-based.** The tool reads the database's write-ahead or binary log. This is the usual choice. Captures are complete, include deletes and intermediate changes, and add little load to the source. Examples: Debezium (MySQL binlog; PostgreSQL logical replication stream through a replication slot), AWS DMS (reads Oracle redo logs by SCN, SQL Server transaction log by LSN, MySQL row-based binlogs, PostgreSQL logical replication slot), Oracle GoldenGate (log-based capture into trail files, per its product overview), Precisely Connect CDC and Qlik Replicate for mainframe sources (IMS, Db2 for z/OS, VSAM), IBM InfoSphere Classic CDC for z/OS (reads the logs that IMS and VSAM write).
- **Trigger-based.** Triggers on each table write change rows into a shadow table or queue. The application or the database pays the cost inside the write transaction. Triggers can see deletes and are independent of log format, but they add write latency and must be kept in step with schema changes. Percona's pt-online-schema-change uses this mechanism for schema changes, and its documentation lists the constraints (primary key needed for the delete trigger, existing triggers block the run unless preserved).
- **Polling.** A job queries `updated_at` or a sequence column and copies changed rows. Simple to build. It misses deletes unless tombstones exist, misses intermediate states when a row changes twice between polls, and loads the source. It is acceptable for low-change, read-mostly data with a tombstone column and a reconciliation job that catches what it misses. It is not a basis for a cutover on its own.

**When to use.** Any capability whose old data changes during the migration and whose rollback depends on an accurate new store. Log-based capture is the default when the source database exposes a log the tool can read.

**When not to use.** When the source is a system that exposes no change log and cannot host triggers. In that case the design falls back to the event interception technique (2.7) or to polling with reconciliation, and the gap should be stated as a risk.

**Preconditions.** The source has its log enabled in the required format: row-based binlog for MySQL (AWS DMS documentation), supplemental logging for Oracle (AWS DMS documentation), logical replication with a replication slot for PostgreSQL. Retention of the log covers the longest expected outage of the capture; AWS DMS documentation recommends 24 hours as a usual minimum for RDS sources. A dedicated capture user with the least privilege the connector needs. Debezium documentation recommends a dedicated replication user rather than superuser.

**Failure modes.**
- *Replication slot growth.* A PostgreSQL logical slot that is not consumed holds WAL back and can fill the disk of the source. This is a production risk on the customer's database.
- *Log expiry.* If the connector is down longer than log retention, the change stream has a gap and a re-snapshot is needed. Debezium's `snapshot.mode` options include `when_needed` and `always` for this case, and the documentation suggests `always` when WAL segments may have been deleted (Debezium PostgreSQL docs, S-9).
- *Duplicates.* Debezium documentation states that events can be emitted twice around a snapshot ("the connector might emit some event records that duplicate records captured by the snapshot"). The new store must apply changes idempotently.
- *Latency.* AWS DMS documentation states that CDC is not real-time and has no SLA; latency can reach several minutes or more.
- *Two-way replication.* AWS DMS documentation states that its bidirectional replication "isn't intended as a full multi-master solution" and has no conflict detection; it applies only where each row is written on one side (S-7). This bears directly on reverse sync (2.11).

**Evidence that it is working.** Lag (source commit time versus target apply time) inside a stated threshold for a stated window. Connector status is running. Error and restart counts are zero or explained. Reconciliation (section 2.12) passes.

**Real-world examples.** Debezium project documentation (S-8, S-9). AWS DMS CDC documentation (S-7). Oracle GoldenGate product overview (S-10). Precisely Connect CDC, from search excerpts of its product sheet and AWS guidance (S-11). Qlik Replicate IMS prerequisites (S-12). IBM InfoSphere Classic CDC for z/OS documentation (S-13). Microsoft strangler-fig database example, which uses ETL for initial load and CDC for sync (S-1).

**Where it lives.** CDC connector and its source-side grants: customer operations, with the migration service detecting them. Apply logic that writes into the new store: inside the new system (Akka entity or consumer). Lag and status: migration service.

### 2.3 Dual write, and why it is unsafe without care

**What it is.** Application code writes each change to the old store and the new store, in one request, so both see the change without a CDC pipeline.

**Why it is unsafe.** Two writes to two stores cannot be made atomic without a distributed transaction. Two specific failures follow.

- *Partial failure.* One write succeeds and the other fails or times out. The stores diverge until something repairs them. Kleppmann's example is an inbox: "the message has been added to the inbox, but the counter hasn't been updated" (S-16, citing his 2015 talk).
- *Ordering.* Two concurrent writers to the same key can interleave so that the two stores end with different values. Kleppmann describes the first store ending with B and the second with A, and the stores "will permanently remain inconsistent" until the key is written again (S-16).

Retries do not fix either failure by themselves. A retry of the failed side can apply a change twice if the first attempt in fact committed.

**When it is acceptable.** The data is advisory and a background reconciliation repairs it on a known schedule. Or the writes are idempotent and the order is protected by a single writer per key, and the failure path is tested.

**Safer alternatives.** Write to one store, and derive the other from its log (outbox, 2.6, or CDC, 2.2). Kleppmann's recommendation is to append changes to a log and let each store consume it in the same order (S-16).

**Evidence that it is working.** Reconciliation drift rate for dual-written entities is zero or falling. A failure-injection test that forces the second write to fail, and shows the reconciliation job detects and repairs the divergence.

### 2.4 The Stripe online-migrations four-step pattern

Stripe moved subscription data from one table to a new structure in four phases with no downtime (Stripe engineering blog, S-2). The steps are the following.

1. **Dual writing.** New records are written to both the old and the new table. Existing records are copied when they are next updated, and a backfill covers the rest. Stripe increased the share of duplicated writes while watching database metrics.
2. **Changing read paths.** Reads move to the new table only after verification shows the two agree. Stripe ran old and new read paths side by side in production with the Scientist library, and alerted on any mismatch.
3. **Changing write paths.** Writes go to the new store first, and the old store is updated to match. Stripe made the old accessor raise an error so no code path could keep using it.
4. **Removing old data.** Code that writes the old store is removed, and old data is deleted gradually. Stripe emptied the old field whenever a subscription was loaded, then ran a final job for leftovers.

Two details from the article matter for this study. The backfill used offline batch jobs against a copy of the data, not production queries, and a second run confirmed nothing was missed. Each change was kept to a few hundred lines so each step could be reverted. The article describes no formal rollback procedure, so a rollback design has to be added (Stage 5).

**Fit with Akka.** Step 2 maps to the view and read-side comparison that the migration service would show. Step 3 maps to the entity becoming the system of record for its key. Step 4 maps to the expand and contract removal in 2.5.

### 2.5 Expand and contract (parallel change)

**What it is.** A backward-incompatible change is made in three phases: expand (add the new form alongside the old, so both are supported), migrate (move every reader and writer to the new form), and contract (remove the old form once no user remains) (Fowler, S-3).

**When to use.** Any schema, field or interface change during the migration where old and new code run at the same time.

**When not to use.** When the old form cannot coexist with the new one, for example a field whose meaning changes in place with no way to read both. Then a data-copy step is needed instead.

**Failure modes.** Contract is skipped, so both forms persist and the codebase ends up worse than before (Fowler, S-3). A reader is missed in the migrate phase and fails after the contract.

**Evidence.** Usage counts for the old form are zero before contract is scheduled. The contract step is a tracked exit condition.

**Where it lives.** Entirely in the new system's code and schema, with the old system's form kept on the old side for as long as the old side runs.

### 2.6 Transactional outbox and inbox

**Outbox.** The writing service stores each outgoing message in an outbox table in the same database transaction as its business change. A relay then publishes the stored messages to the broker. The message is sent if and only if the transaction commits, and the messages are published in the order the application wrote them (microservices.io, S-4). The relay can be transaction-log tailing or a polling publisher; the microservices.io page names both and links to separate pages for each. The relay may publish a message more than once, so consumers must be idempotent (S-4).

**Inbox.** The consuming side records the identifier of each message it has processed in the same transaction as its business change. A redelivered message is recognized and skipped. This is the consumer-side counterpart of the outbox.

**When to use.** A new system that must publish events for others to consume, with a transactional database behind the publisher. It applies to the new system's own writes.

**When not to use.** When the old system's writes cannot be changed to add an outbox. For the old system, use CDC or event interception (2.7).

**Failure modes.** A missing outbox row for a change made by code that bypasses the transaction. Relay lag that grows unbounded when the broker is down, so the outbox table grows. Consumers that deduplicate by message ID without a retention policy for processed IDs.

**Evidence.** Outbox backlog (count and oldest age) stays within a stated bound. Inbox duplicate-skip count is recorded, so duplicates are visible rather than silent.

**Akka fit.** Akka SDK consumers and topic producers provide the publication side. Akka documents at-least-once delivery for consumers and topic messages and says "Deduplication is not handled automatically by Akka", so an inbox-style table or sequence-number check is a consumer responsibility (Akka consumers doc, S-17). Akka's own event journal is the durable log for event-sourced entities, which plays the role the outbox plays for a relational service. Whether an Akka component provides an outbox API directly was not verified in the docs read for this study.

### 2.7 Event interception at the old system's boundary

**What it is.** The old system's writes are captured at a boundary the migration team controls, without changing the old code. Options are the proxy in front of it (the strangler façade in Microsoft's description, S-1), database triggers or native integrations that emit messages from SQL (Microsoft cites a SQL Server integration sample that sends messages from T-SQL triggers, S-1), or the change log (2.2).

**When to use.** The old system cannot be modified, but its requests or database can be intercepted. Microsoft's strangler-fig guidance says a database "can send messages to new services without changing the application code" (S-1).

**When not to use.** When the interception point is not on the write path. A proxy sees requests, not the effects of batch jobs or direct database access. This is the main gap of interception at the network layer.

**Failure modes.** Triggers add write latency and can fail the old write (the trigger error aborts the transaction, which changes the old system's behavior). The proxy becomes a single point of failure or a performance bottleneck, a risk Microsoft names explicitly (S-1).

**Evidence.** Coverage: the set of old write paths known to pass the interception point, compared against the old system's write inventory. Any write path not covered is a listed gap.

### 2.8 Legacy mimic (writing back in the old format)

**What it is.** The new system writes its changes into the old system's storage format so that old readers see them without change. The old system continues to read its own store.

**When to use.** The old system must keep running for a period and has readers that cannot change during the migration. Used to keep the old system consistent with the new one while it still serves reads.

**When not to use.** When the old format cannot express the new data, or when the format is so coupled to the old code that writing it correctly is an effort larger than the migration. Mimic also carries the old format's invariants (indexes, cross-references) that the new system must reproduce exactly.

**Failure modes.** The format writer is wrong in an edge case that the old readers depend on (a cross-reference index not updated). This shows only under particular data.

**Evidence.** Differential reads of the mimicked records against the old system's own output, for the same entity IDs.

**Reference implementation.** The vista-akka candidate build replays Akka-side records into the VistA YottaDB FileMan globals during a fenced rollback. The replay path is in `handlePackageRollback` (S-28, `cmd/strangler-proxy/main.go` lines 631 to 834), described in section 2.10. Its rollback drill report cites "0 dup, 0 diff" (S-32, README).

### 2.9 Reverse sync for rollback

**What it is.** Once writes have moved to the new system, writes made there are replayed into the old system so that a rollback leaves the old system current. Without reverse sync, a rollback either loses those writes or requires the old system to be rebuilt from the new.

**Preconditions.** The new system's write log must be complete and ordered. The replay into the old system must be idempotent and must reproduce the old system's invariants (2.8). Writes must be fenced so that no new write lands during the drain.

**Failure modes.** Writes that arrive during the drain. Replay that duplicates a record already written to the old side. Divergence in an invariant the replay does not reproduce.

**Two-way replication is not a substitute.** AWS DMS documentation states that its bidirectional replication "isn't intended as a full multi-master solution" and has "no conflict detection or resolution," and it applies where data is operationally segregated (S-7). A reverse sync for rollback relies on that segregation: a row written on one side is not written on the other during the same window. The fence enforces it.

### 2.10 Fenced drain (reference implementation)

The replay path, read from `handlePackageRollback` in `cmd/strangler-proxy/main.go` of the vista-akka build (S-28), runs in this order.

1. **Entry.** Accepts only GMRA, GMRV and OR, and a target mode of SHADOW or LEGACY (lines 634 to 659). Rollback therefore never targets CUTOVER.
2. **Fence.** Under the proxy's mutex, sets `rollbackFence[pkg]` and the package mode to ROLLBACK_FENCE (lines 661 to 669). A deferred function restores the previous mode and clears the fence on every exit path, including error returns (lines 670 to 677).
3. **Authoritative read.** Reads the Akka clinical panel for the site and optional patient (DFN) (lines 679 to 688). A failed read returns 502 and the fence lifts.
4. **Pre-replay snapshot.** Takes a fresh snapshot of the target VistA site (line 692). A failed snapshot returns 502 and the fence lifts.
5. **Idempotent replay.** For each Akka record, the proxy checks whether a VistA record with the same IEN already exists in the snapshot, scoped by DFN. Records that exist are counted as already present and skipped. Records that do not exist are written by a per-resource function (`vista.ReplayAllergyToVista`, `ReplayVitalToVista`, `ReplayOrderToVista`, in a package not read for this study). Each written record's IEN is recorded with its FileMan citation, for example `^GMR(120.8,<IEN>)` (lines 706 to 794).
6. **Cache and verify.** Deletes the site's snapshot cache, takes a post-replay snapshot, and diffs the VistA payload against the Akka payload (lines 797 to 807).
7. **Mode flip.** Sets the package mode to the target mode and clears the fence (lines 809 to 812). The response reports `zero_diff_verified` and the diff list.

Four points in the code bear on the design and are not stated in the brief.

- **The mode flip does not check the diff.** Step 7 runs whether or not `diff.Matched` is true. The response reports the result, but the mode changes either way. A rollback gate that refuses to flip on a non-zero diff would need this check added.
- **Idempotency is by identifier, not by content.** A VistA record with the same IEN is treated as already present, even if its fields differ from the Akka record. Content divergence under an existing IEN is therefore invisible to the replay and shows only in the post-replay diff.
- **The fence is in process memory.** `rollbackFence` is a map in the proxy. A restart clears it, and a second proxy instance has no fence. The fence rejects POSTs to `/akka/api/clinical/<resource>` with 503 `ROLLBACK_FENCE_ACTIVE` (lines 377 to 394). The check runs under a read lock, and the code does not wait for a request that passed the check before the fence was set. A write already in flight can land during the drain.
- **Replay direction.** Only Akka records absent from VistA are written. Records present only in VistA are left alone, so the drain copies one way and never deletes.

The TLA+ model in the same build names the invariants NoLostCommittedWrite, NoSplitBrainPrimary and RollbackRestoresZeroDiff, and a negative-control configuration without the fence fails under TLC (per the brief). The brief also says the proof covers the model, not the Go proxy, and that the proxy keeps modes per package in memory while the model uses one global mode. The in-flight-write gap above is the kind of difference between model and code that the brief's limits describe. The TLA+ file and the replay helper functions were not read for this study.

**Generalizable form.** The fence is a state in which the capability accepts no writes and the drain's high-water mark is recorded. The drain runs to that mark. The switch back happens only when the drain's reconciliation passes. Each of those three steps is a state transition the migration service can show (section 4).

### 2.11 Ordering, idempotency keys and exactly-once effects

**Ordering.** Akka documents that "Events from Akka sources are ordered per source instance, not globally across every entity" (Akka delivery guarantees, S-19). The consuming side of a topic gets per-entity order only when the producer sets the CloudEvents subject to the entity ID; the consumer-doc sentence is "To guarantee that events for each entity can be read from the message broker in the same order they were written" (S-17). Whole-system order across entities is not provided and must not be assumed by a migration step that depends on it.

**Delivery.** At-least-once. Akka's consumers doc states "Events and messages are delivered at least once, so Consumers must handle duplicated messages" (S-17). If a consumer handler throws, Akka redelivers the same message indefinitely, which stalls that consumer until the fault is fixed. Returning `ignore()` skips the message and should be used only where losing it is acceptable (S-17).

**Idempotency.** The receiver must make repeated processing safe (S-19). Akka's documented options are idempotent updates, or sequence-number tracking. For external calls, Akka's guidance is a deduplication token the destination enforces (S-19). In multi-region deployments, an in-memory set in a consumer does not prevent duplicates across instances or regions, per the Akka consumers doc (S-17).

**Exactly-once effects.** The effect is exactly once when the consumer's state change and its dedup record commit together, and the external call carries a token the destination enforces. Exactly-once delivery is not a property of the transport. Debezium also notes its own duplicates around snapshots (S-9).

**Idempotency key design for migration.** The key should be the old system's record identifier plus its version or the old system's transaction sequence where available. A key built from a timestamp is not stable under clock skew (general engineering guidance; not sourced).

### 2.12 Mapping IDs between old and new keys

Old systems often use composite or numeric keys with meaning (VistA uses FileMan file and entry numbers within globals; COBOL and IMS systems use record keys and segment hierarchies). The new system needs a stable new identifier and a mapping table that is the single place where the two are related.

- The mapping table is itself migrated data. It is written in the same transaction as the first write for the entity, so no entity exists in the new system without a mapping.
- The mapping is immutable once assigned. Re-keying is a new mapping, with the old one retained.
- Reverse sync needs the mapping in both directions. The reference implementation's replay writes back to old identifiers, so the mapping must hold the old identifier for every new-only record.
- Reconciliation joins on the mapping. An unmapped record on either side is a reconciliation failure, not a skipped row.

Entity IDs in Akka event-sourced entities are chosen by the caller. A migration can use the old identifier, a derived UUID from it, or a mapping lookup. The choice is a design decision to record in Stage 1.

### 2.13 Reconciliation jobs and their metrics

Reconciliation is the test that the two stores agree. It is a scheduled job, not a one-time check, and it runs during the entire period where both stores hold live data.

| Metric | Definition | What it catches | Limit |
|---|---|---|---|
| Row count per table or entity type | Count on each side, grouped by the mapping | Missing or extra rows | Equal counts can hide offsetting errors |
| Checksum per table | Order-independent aggregate (for example a sum of per-row hashes) | Changed values where counts are equal | Cost on large tables; must be computed on a consistent snapshot |
| Per-entity hash diff | Hash of a canonical form of each entity, compared by mapped key | Which entities differ | Canonical form must normalize formats (dates, decimals, nulls) |
| Drift rate | Mismatched entities divided by entities compared, per run, tracked over time | Whether divergence is rising, flat or falling | A single run is a snapshot; the trend is the signal |
| Repair count | Entities re-synced after a mismatch | Whether repair is keeping up | Repairs can mask a source bug |
| Time-to-consistent | Time from a mismatch to its repair | Whether repair is bounded | Needs timestamps on both sides |

The comparison must run on a consistent view. Comparing a live store against a moving source produces false mismatches. The usual method is to compare entities that have not changed in the last lag window, and to re-check any mismatch once before reporting it.

Ghostferry's verifiers are the precedent for checking copied rows while the copy is live (S-21). Its Inline verifier computes row-level MD5 fingerprints on the source during the SELECT and on the target in the same transaction as the insert, re-verifies changed rows from the binlog, and runs final checks at `VerifyBeforeCutover` and `VerifyDuringCutover`. The Iterative verifier is deprecated. The Target verifier checks that target writes carry Ghostferry's SQL annotation, and it does not compare row contents (S-21).

### 2.14 Schema translation

Translation is the mapping of the old system's data layout into the new system's model. It is the largest source of effort in many modernizations, and the reference implementation's FileMan globals are one example.

- **VistA FileMan on YottaDB.** FileMan keeps its data dictionary in the database as globals, and files and fields are defined in that dictionary. The VA FileMan documentation describes the data dictionary as the definition of fields and their relationships (S-22). Translation needs the dictionary to be read, not only the data.
- **COBOL copybooks.** Record layouts are defined by copybook source. Translation must handle variable-length tables. IBM's Enterprise COBOL reference states that for OCCURS DEPENDING ON "integer-1 must be greater than or equal to zero, and it must also be less than the value of integer-2," and that "the length of the subject item is fixed. Only the number of repetitions of the subject item is variable" (S-29). IBM's extensions page, seen in search excerpts only, states that an OCCURS DEPENDING ON entry is followed only by subordinate entries (S-29). The rules for REDEFINES and COPY were not verified; the IBM 6.3 Language Reference PDF (S-29) is the source to check. Packed decimal handling is general knowledge and is not sourced here.
- **IMS hierarchical databases.** IBM's IMS 13 documentation defines a database record as "one or more segments," and a segment prefix as "segment code, delete byte, and in some databases, a pointer and counter area" (S-30). Parent and child occurrences form a hierarchy: each parent occurrence has zero or more child occurrences (HCL help, seen in search excerpts only, S-31). The physical schema is held in a Database Description (DBD) control block (S-31 excerpt). Translation maps that tree to entities and their children, and the mapping rules are not sourced. IBM's Classic CDC and Precisely's documentation confirm IMS log capture exists but not the schema mapping (S-13, S-11).

Translation rules are code and tests. A translation is verified by the parity tests of Stage 4, not by the migration service alone.

### 2.15 Online schema-change precedents

These tools copy a table while it stays in use, catch changes, and swap at a short cutover. They are the reference designs for the cutover step of data movement, applied to a single database.

- **gh-ost (GitHub).** Triggerless. It reads the MySQL binlog, applies changes to a ghost table asynchronously, throttles by pausing its own writes, and can postpone the cutover until an operator is ready. Its cut-over is a two-step blocking swap that uses a sentry table; a timeout or dropped connection makes the swap fail and leaves the original table in place (gh-ost docs, S-5 and S-6). A `--test-on-replica` mode runs the full flow without replacing the original.
- **pt-online-schema-change (Percona).** Trigger-based. Creates a shadow table, copies in chunks, and swaps with one `RENAME TABLE`. Constraints include a primary key requirement, blocked by existing triggers unless preserved, and foreign keys that prevent the atomic rename (Percona docs, S-23).
- **Ghostferry (Shopify).** A library for copying data between MySQL instances with minimal downtime, supporting partial copies (S-15). Its Inline verifier is the recommended data verifier, since the Iterative verifier is deprecated (S-21). Its cutover runs verification in steps, and in copydb the operator starts the final verification by hand in the web UI (S-21).
- **GitHub's move off MySQL replication.** GitHub's engineering posts describe partitioning tables between clusters with Vitess vertical sharding and a custom write-cutover process, because Vitess adoption was early in 2020 (GitHub partitioning post, S-24, as summarized in a search result; the page itself was not read in full). GitHub's MySQL 8.0 upgrade across more than 1,200 hosts is a documented example of a long rolling upgrade with mixed versions (S-25).

The shared design under all of these: copy in the background, track the changes, verify while live, and take the write lock for the shortest time possible at the switch. Each has a documented failure at the switch, and the migration service's cutover gate should check the same things.

### 2.16 Data archiving and what not to migrate

Not all data in the old system should move. Moving everything prolongs the freeze, raises reconciliation cost, and copies data whose retention is unclear.

- **Derived and cached data.** Rebuild it in the new system from its sources. Do not copy it. Akka views are an example: they are rebuilt from entity events, not copied (S-18).
- **Old audit and history not needed for operation.** Archive it in read-only storage with its retention rule, rather than in the new operational store.
- **Data under legal hold or retention.** Keep it in a system that enforces the hold. Stage 6 covers this.
- **Personal data beyond the retention period.** Do not migrate records that the retention policy says to delete. Migrating them makes the new system responsible for them.

Each archive decision is a named entry in the data inventory, with an owner. The migration service can show the count of records archived, not migrated, per capability, as evidence that the decision was made and not left implicit.

## 3. Event sourcing: how it fits

**Akka entities as the system of record.** Event-sourced entities store commands as events in a journal, and the state is the result of replaying them. The SDK doc states "The only way for a command handler to modify the Entity's state is by persisting an event," and "Akka stores these events in a journal" (Akka event-sourced entities doc, S-26). Snapshots are configured with `akka.javasdk.event-sourced-entity.snapshot-every`, and loading an entity reads the latest snapshot and then the events after it (S-26).

**Replaying the old history as events.** This is a proposal, not a verified feature. The new system could persist the old system's history as events by sending commands that persist them in the order the old system recorded. Whether an entity can accept historical events with the old timestamps and sequence numbers without validation was not verified in the docs read. The design needs a dedicated import path and must be tested against the entity's command validation.

**Consumers and views.** An Akka consumer can subscribe to an event-sourced entity's events and handle each in `onEvent`, with `ignore()` or `done()` returned (S-17). A `@SnapshotHandler` lets a new consumer start from the latest snapshot rather than the full history (S-17). Views are eventually consistent, can be built from entity events, and are rebuilt by defining a new view with a new component ID, deploying it, verifying it, and removing the old one (S-18). Views built from topic messages cannot be rebuilt from source, because old messages may not be consumable again (S-18). For the migration, a view built from the new system's events is the right read model for parity comparison, and a view built only from broker topics is not.

**Notifications.** Akka's `NotificationPublisher` provides live notifications, but Akka "does not guarantee delivery of every notification," and notifications should not carry business logic (S-26). They do not serve as the migration's change feed.

**Multi-region.** Replication across regions is asynchronous, and replication filters can limit which regions receive an entity's events (S-26). A migration that uses region filters must record which regions hold which entities.

## 4. Readiness signals for the migration management service

Each signal below is an external prerequisite. The service detects it, reports ready or not ready, and records the evidence. Detection commands for the customer's database are the customer's to run or to grant; the service needs a read-only capability for each.

| Prerequisite | How to detect | Ready when | Source |
|---|---|---|---|
| CDC connector running | Debezium: Kafka Connect REST `GET /connectors/{name}/status` returns connector and task state RUNNING. DMS: `DescribeReplicationTasks`, status `running`. GoldenGate, Qlik, Precisely: vendor status interface (not read) | Connector and every task RUNNING, no restarts in the last window | S-8, S-7 |
| CDC caught up | Source commit time minus last applied time, from the connector's lag metric or a heartbeat row written to the source and read back on the target. DMS CDC latency metrics exist but their names were not verified | Lag below the stated threshold for the stated window | S-7, S-9 |
| Replication slot healthy (PostgreSQL) | Query `pg_replication_slots` for the slot: `active` true, and the gap between `confirmed_flush_lsn` and current WAL position | Slot active; lag bounded; WAL retained within disk budget | S-9 (slot concept); query names from PostgreSQL catalog, not sourced here |
| Log retention covers outage | Source log retention setting (MySQL binlog expiry, Oracle archive retention, RDS log retention) compared against the agreed maximum connector outage | Retention at least the agreed outage (AWS DMS guidance: 24 hours usual minimum for RDS) | S-7 |
| Source log format | MySQL: `binlog_format` is ROW (DMS requirement, S-7). Oracle: supplemental logging enabled (S-7). PostgreSQL: `wal_level` logical (general PostgreSQL requirement, not sourced) | Values match the connector's documented requirement | S-7 |
| DB grants for capture user | Read the user's grants: MySQL `SHOW GRANTS`, PostgreSQL `has_table_privilege` and replication attribute, Oracle `DBA_*` views. Debezium recommends a dedicated replication user with specific privileges, not superuser (S-9) | All required privileges present; no superuser | S-9 |
| Network reachability to old DB | TCP connect from the migration network to the old DB host and port, and from the CDC connector host. A failed connect from the connector is the common fault | Connect succeeds from each named source | Standard practice; not a documented Akka feature |
| Certificates | Expiry date of the TLS certificates used by the connector and the proxy | Expiry beyond the planned window | General practice |
| Backup taken | Backup record for the old database, with its timestamp and a restore test date. For RDS, check the backup retention setting (AWS DMS guidance says backups must be enabled for CDC on RDS, S-7) | Backup newer than the freeze start, and a successful restore test recorded | S-7 |
| Freeze window | Operations-owned calendar entry (attested). The service can detect the calendar entry but not the freeze itself | Attestation recorded with an approver and a window | Specify attestation exit condition |
| Reconciliation pass | Output of the latest reconciliation run (section 2.13) | Drift rate below threshold for the required number of consecutive runs | Specify exit-condition style check |
| Reverse-sync backlog | Count and oldest age of unreplayed Akka-side writes for the capability | Backlog zero at the moment of rollback switch | Akka event journal query or consumer offset (proposal) |

The service's overall answer is "ready to migrate" only when every row marked for this capability is ready. A row whose detection is not possible is reported as "attested" and needs a person to record it.

## 5. Stage states and transitions for a per-capability data lifecycle

These are states the data movement contributes to a capability's lifecycle. Stage 2 (traffic) and Stage 5 (rollback) add their own.

| State | Entry criteria | Exit criteria | Evidence shown |
|---|---|---|---|
| DATA_NOT_STARTED | Capability defined; mapping schema agreed | Capture user and grants ready; backup taken | Prerequisite table (section 4) |
| BACKFILLING | Backfill job started | Backfill complete with counts matching | Row counts, backfill progress |
| CDC_CATCHING_UP | Connector RUNNING; backfill complete | Lag below threshold for the stated window | Lag, connector status, error count |
| IN_SYNC | Lag below threshold | Drift rate above threshold, or lag above threshold for longer than the window | Lag, drift rate, last reconciliation pass |
| DUAL_WRITE (optional) | Dual write enabled for the capability, with a failure test passed | Dual-write divergence zero for N runs, or the path is removed | Divergence count, write failure count |
| FENCED | Traffic-side fence in place; new writes to old system stopped or queued; high-water mark recorded | Drain complete and reconciled (Stage 5 exit) | Fence state, high-water mark, drain progress |
| REVERSE_SYNC_ACTIVE | Rollback initiated; Akka-side writes replaying to old system | Backlog zero and reconciliation pass | Backlog count and age, replay errors, reconciliation result |
| DATA_CUTOVER_COMPLETE | IN_SYNC or FENCED with drain complete; reconciliation pass at cutover | Old system read-only for the capability | Final reconciliation, write-path change log |
| DATA_RETIRING | Old store read-only; no new writes; archive done | Old data removed or archived per the retention rule | Archive count, deletion count, retention check |
| DATA_RETIRED | Retention rules satisfied; legal hold check passed | Terminal | Archive manifest, hold check |

Transitions that need a person are the freeze, the cutover and the retirement. The migration service records who approved them.

## 6. Backlog candidates

Each item names the component where it lands. Items marked "proposal" are not verified as existing in Specify, the Akka platform or the cited docs.

**S3-01. Data-sync state model per capability.**
- Lands: migration service.
- Problem: The data lifecycle states in section 5 do not exist in Specify, which has no per-capability state.
- Proposal: A state machine with the states above, transitions gated by exit conditions, and the evidence each state requires.
- Acceptance: Every state has its entry and exit criteria recorded; an illegal transition is refused and logged.
- Depends on: none.
- Size: M.

**S3-02. Readiness detector for CDC connector status and lag.**
- Lands: migration service, with adapters for Debezium (Kafka Connect REST), AWS DMS (`DescribeReplicationTasks`), and a generic heartbeat-row method.
- Problem: No readiness check for the capture pipeline exists.
- Proposal: A probe that reads connector status and computes lag from a heartbeat written to the source.
- Acceptance: Status RUNNING and lag below threshold reported as ready; a stopped connector reported as not ready within one polling interval.
- Depends on: S3-01.
- Size: M.

**S3-03. Replication slot and log-retention detector.**
- Lands: migration service.
- Problem: A stalled PostgreSQL slot or short log retention is a source-side fault that the migration cannot see.
- Proposal: A read-only query for slot state and WAL retained; a log-retention check against the agreed outage.
- Acceptance: An inactive slot or retention below the agreed outage is reported not ready.
- Depends on: S3-02.
- Size: S.

**S3-04. Capture-user grant checker.**
- Lands: migration service.
- Problem: A missing grant is found only when the connector fails.
- Proposal: A check of the capture user's privileges against the connector's documented list, with superuser flagged.
- Acceptance: A missing privilege or a superuser grant reported not ready with the grant named.
- Depends on: S3-01.
- Size: S.

**S3-05. Network reachability probe.**
- Lands: migration service.
- Problem: A blocked route from the connector to the old database is detected late.
- Proposal: A TCP connect probe from each named source host, run on a schedule.
- Acceptance: A failed connect reports not ready with the host and port.
- Depends on: none.
- Size: S.

**S3-06. Backup and restore-test record.**
- Lands: migration service (records and checks); customer operations (performs).
- Problem: No record links a backup to a capability's freeze.
- Proposal: A required backup record with timestamp and restore-test date, checked against the freeze start.
- Acceptance: No freeze can start without a backup newer than the window start and a restore test on record.
- Depends on: S3-01.
- Size: S.

**S3-07. Reconciliation runner with the metrics of section 2.13.**
- Lands: migration service, with a runner that the customer's environment executes.
- Problem: No reconciliation job exists in Specify. Exit conditions can check a command but do not record drift over time.
- Proposal: A job that computes row counts, per-table checksums, and per-entity hashes over the mapping, and records drift rate per run.
- Acceptance: A run reports counts, checksums and drift rate; a mismatch is re-checked once before it counts; results are stored per run.
- Depends on: S3-08.
- Size: L.

**S3-08. ID mapping table with bidirectional lookup.**
- Lands: Akka (proposal; entity or view) and the migration service (lookup).
- Problem: Reconciliation and reverse sync need old-to-new and new-to-old identifiers for every entity.
- Proposal: A mapping written in the same transaction as the first write for each entity, immutable, queryable both ways.
- Acceptance: No entity exists without a mapping; an unmapped record fails reconciliation; mapping is unchanged after re-run.
- Depends on: none.
- Size: M.

**S3-09. Idempotent consumer with sequence tracking.**
- Lands: Akka (proposal; consumer pattern).
- Problem: Akka delivery is at-least-once and does not deduplicate automatically (S-17).
- Proposal: A reference consumer that records the last processed sequence per source entity, in the same transaction as its effect, with a test that delivers each event twice.
- Acceptance: A duplicated delivery produces one effect; the duplicate-skip count is observable.
- Depends on: none.
- Size: M.

**S3-10. Reverse-sync backlog and fenced drain.**
- Lands: Akka (consumer that replays Akka-side writes), and the migration service (backlog view and drain state).
- Problem: No Specify or platform feature records a reverse-sync backlog or fences writes.
- Proposal: A consumer that replays new-side events to the old system in order, idempotently, with a backlog count and oldest age. The drain runs to a recorded high-water mark, and the switch back requires backlog zero and a passing reconciliation.
- Acceptance: With writes continuing during the test, the drain reaches backlog zero; the switch back is refused while the backlog is non-zero; the replay is idempotent under a forced repeat; the mode flip is refused when the post-drain diff is non-zero (the vista-akka proxy flips regardless, S-28); a write in flight when the fence is set is either awaited or rejected, and a test forces that race.
- Depends on: S3-07, S3-08, S3-09.
- Size: L.

**S3-11. Event-history import path for event-sourced entities.**
- Lands: Akka (proposal; needs verification against entity command validation).
- Problem: Replaying the old system's history as events needs an import that preserves order and sequence and does not re-run business validation.
- Proposal: A one-time import command that persists historical events with their original order and marks them as imported.
- Acceptance: An imported entity's state equals the old system's state for a sample under reconciliation; the import is repeatable under the same mapping.
- Depends on: S3-08. Requires a feasibility check against the Akka event-sourced entity API.
- Size: L.

**S3-12. Schema translation test harness.**
- Lands: Specify (generated test fixtures) and the migration service (runs them).
- Problem: Translation rules are verified only by hand.
- Proposal: Round-trip tests for each translated record type: old to new to old, compared field by field.
- Acceptance: Round trip is identity for the sampled records of each type; a field dropped in translation fails the test.
- Depends on: S3-08.
- Size: M.

**S3-13. Outbox backlog check.**
- Lands: migration service (reads) and Akka (publishes, proposal).
- Problem: A growing outbox indicates a relay fault that the service cannot see.
- Proposal: A check of outbox count and oldest-message age per capability.
- Acceptance: Age beyond the bound reported not ready.
- Depends on: S3-01.
- Size: S.

**S3-14. Data inventory with archive and migrate decisions.**
- Lands: Specify (discovery finding type) and the migration service (count of archived versus migrated records).
- Problem: Decisions about what not to migrate are implicit.
- Proposal: A discovery finding per data set with decision (migrate, derive, archive, delete) and owner.
- Acceptance: Every data set in the inventory has a decision and an owner; migrate decisions have a row count.
- Depends on: none.
- Size: S.

**S3-15. Cutover gate for data.**
- Lands: Specify (exit condition) and the migration service (evaluates).
- Problem: No cutover criteria exist for data.
- Proposal: A gate that passes only when the latest reconciliation passed, lag is below threshold, and the fence (if any) is in place.
- Acceptance: The gate refuses cutover with any of the three unmet; each refusal names the unmet condition.
- Depends on: S3-02, S3-07.
- Size: S.

Count: 15 backlog items.

## 7. Open questions for Tyler

1. The reference implementation's replay path was not verified from the repository README. Is a read of `cmd/strangler-proxy/main.go` and the TLA+ file wanted before S3-10 is sized?
2. Whether Akka exposes an outbox or CDC-source API was not verified. If one exists in the SDK beyond consumers and topics, S3-09 and S3-13 change.

## 8. Sources

Every source marked "read" was fetched during this study. Marked items were not read in full.

- **S-1** Microsoft Learn, Azure Architecture Center, "Strangler Fig pattern": https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig. Read. Supports the façade, database-level message sending from SQL, ETL plus CDC for an initial load, the rollback window before legacy objects are removed, and the warning that the façade must not become a bottleneck.
- **S-2** Stripe engineering blog, "Online migrations at scale": https://stripe.com/blog/online-migrations. Read. Supports the four-step pattern, lazy copy on update, offline backfill, Scientist-based verification, and small changes.
- **S-3** Martin Fowler, "ParallelChange" (expand and contract): https://martinfowler.com/bliki/ParallelChange.html. Read.
- **S-4** microservices.io, "Transactional outbox": https://microservices.io/patterns/data/transactional-outbox.html. Read. Supports the outbox mechanics, relay options, and at-least-once with idempotent consumers.
- **S-5** GitHub, gh-ost: https://github.com/github/gh-ost. Read. Supports triggerless binlog-based copy, throttling, postponed cutover, and test-on-replica.
- **S-6** gh-ost, cut-over documentation, https://github.com/github/gh-ost/blob/master/doc/cut-over.md. Read. Supports the two-step blocking swap with a sentry table and the failure behavior on timeout or dropped connection.
- **S-7** AWS DMS documentation, "Creating tasks for ongoing replication using AWS DMS": https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html. Read. Supports log-based capture per engine, the 24-hour log retention guidance, no CDC latency SLA, native start points, bidirectional replication limits, and loopback prevention.
- **S-8** Debezium documentation, architecture: https://debezium.io/documentation/reference/stable/architecture.html. Read. Supports Kafka Connect deployment, log reading per connector, topic per table, Debezium Server and Engine.
- **S-9** Debezium documentation, PostgreSQL connector: https://debezium.io/documentation/reference/stable/connectors/postgresql.html. Read in part (the publication, grant and heartbeat sections were not reached). Supports snapshot modes, pgoutput, automatic slot creation, the dedicated replication user recommendation, and duplicate events around snapshots.
- **S-10** Oracle GoldenGate documentation: https://docs.oracle.com/en/middleware/goldengate/core/23/index.html. Read. Supports the list of supported databases and the existence of CDC and verification features. The capture and trail-file mechanics were not reached on this page.
- **S-11** Precisely Connect CDC. The vendor product page (https://www.precisely.com/product/connect) and the Connect CDC capabilities sheet (https://www.precisely.com/wp-content/uploads/2025/07/PS_Connect-CDC-Capabilities_200727_E_v2.pdf) were seen in search results and not read in full. Claims drawn from search excerpts: log-based capture; Db2 for z/OS capture through the IFI 306 interface; IMS, VSAM and Db2 support with capture from active logs; a queue that avoids data loss on dropped connections. The official Connect CDC configuration guides were not located. The AWS Prescriptive Guidance pattern (https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/replicate-mainframe-databases-to-aws-by-using-precisely-connect.html) was also seen in search results only.
- **S-12** Qlik Replicate, IMS prerequisites: https://help.qlik.com/en-US/replicate/November2026/Content/Replicate/Main/IBM-IMS/prereq_ims.md. Seen in search results; the page was not read in full. Supports LOGWRT exit and System Logger logstream, and z/OS 2.5 or later with IMS 15.x or later as listed prerequisites.
- **S-13** IBM, About InfoSphere Classic CDC for z/OS: https://www.ibm.com/support/knowledgecenter/en/SSTRGZ_11.4.0/com.ibm.cdcdoc.classiccdcforzos.doc/concepts/aboutinfosphereclassicchangedatacapture.html. Seen in search results; not read in full. Supports reading IMS and VSAM logs.
- **S-14** Percona Toolkit, pt-online-schema-change: https://docs.percona.com/percona-toolkit/pt-online-schema-change.html. Read.
- **S-15** Ghostferry: https://github.com/Shopify/ghostferry. Read in part. Supports the purpose, the copydb example, and the presence of inline and iterative verifiers. The verifier documentation URL returned 404 and was not read.
- **S-16** Martin Kleppmann, "Using logs to build a solid data infrastructure (or: why dual writes are a bad idea)": https://martin.kleppmann.com/2015/05/27/logs-for-data-infrastructure.html. Read. Supports the race condition and the partial-failure examples and the log-based recommendation.
- **S-17** Akka SDK documentation, "Consuming and producing": https://doc.akka.io/sdk/consuming-producing.html. Read. Supports the consumer annotations, `effects().ignore()`, snapshot handler, topic production with `ce-subject`, at-least-once delivery, redelivery on exception, no automatic deduplication, and multi-region dedup caveat.
- **S-18** Akka SDK documentation, "Views": https://doc.akka.io/sdk/views.html. Read. Supports sources, TableUpdater, eventual consistency, at-least-once delivery, rebuild method, and the topic-view rebuild limit.
- **S-19** Akka documentation, "Delivery guarantees": https://doc.akka.io/concepts/delivery-guarantees.html. Read. Supports per-source-instance ordering, the receiver-must-be-idempotent statement, and that service streams are not durable.
- **S-21** Ghostferry verifiers, https://shopify.github.io/ghostferry/main/verifiers.html. Read. Supports the Inline, Iterative (deprecated) and Target verifier descriptions, the MD5 fingerprint method, the cutover verification steps, the manual final verification in copydb, and the note that Inline may miss cases. The older GitHub path (docs/Verification.md) returned 404.
- **S-28** vista-akka candidate build, `cmd/strangler-proxy/main.go` via `gh api repos/ahayden04/vista-akka/contents/cmd/strangler-proxy/main.go`. Read in full for `handlePackageRollback` (lines 631 to 834) and the fence check (lines 377 to 394). The replay helper functions in the `vista` package were not read.
- **S-29** IBM Enterprise COBOL for z/OS 6.3 Language Reference, "Variable-length tables": https://www.ibm.com/docs/en/SS6SG3_6.3.0/lr/ref/rlddevar.html. Read. Supports the OCCURS DEPENDING ON bounds and fixed-item rules. The "IBM extensions" page (https://www.ibm.com/docs/en/SS6SG3_6.2.0/lr/ref/rlext.html) and the Language Reference PDF (https://publibfp.dhe.ibm.com/epubs/pdf/igy6lr30.pdf) were seen in search results only.
- **S-30** IBM IMS 13.1 documentation, "The segment": https://www.ibm.com/docs/SSEPH2_13.1.0/com.ibm.ims13.doc.dag/ims_segment.htm. Read. Supports the record and segment definitions and the segment prefix.
- **S-31** HCL ZDT help, "Databases and segments" (https://help.hcl-software.com/zdt/16.1.4/en/ims/datandseg.html), seen in search results only, supports the parent and child occurrence description. The DBD statement comes from a search excerpt of the IBM DBD description and is not independently verified.
- **S-22** VA FileMan documentation, found by search at https://www.va.gov/vdl/documents/Infrastructure/Fileman/fm22_2tm.pdf and the WorldVista tutorial at https://tutorials.worldvista.org/open-source-databases-tutorial/FileMan/DataModel.html. Seen in search results, not read in full. Supports the data dictionary's role.
- **S-24** GitHub Engineering, "Partitioning GitHub's relational databases to handle scale": https://github.blog/engineering/partitioning-githubs-relational-databases-scale/. Seen in search results (search summary), not read in full.
- **S-25** GitHub Engineering, "Upgrading GitHub.com to MySQL 8.0": https://github.blog/engineering/upgrading-github-com-to-mysql-8-0/. Seen in search results, not read in full.
- **S-26** Akka SDK documentation, "Event Sourced Entities": https://doc.akka.io/sdk/event-sourced-entities.html. Read. Supports the journal, command-persist rule, `snapshot-every`, replay on load, asynchronous multi-region replication, replication filters, and the notification delivery caveat.
- **S-32** vista-akka candidate build README, https://github.com/ahayden04/vista-akka. Read. Supports Akka SDK 3.7.3 and the drill report (0 duplicate, 0 diff for three packages). The README does not describe the drain mechanism; that is in S-28. The brief is the source for the LEGACY, SHADOW, CUTOVER and ROLLBACK_FENCE modes and the TLA+ invariants; the TLA+ file was not read.

Unverified from memory and not sourced in this study: packed decimal handling, REDEFINES and COPY rules for COBOL, IMS segment-to-entity mapping rules, the PostgreSQL `wal_level` requirement, the Debezium status REST path in section 4, the exact CloudWatch DMS latency metric names, and the Oracle supplemental-logging catalog view.
