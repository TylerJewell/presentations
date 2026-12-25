# R2: Data plane for the migration router

Date: 2026-12-10. Status: research input for the migration router design. Confidential. Nothing in this file has been posted, published or shared.

Scope: how production systems move, synchronize, verify and reverse data during a live migration, and what the migration router's data plane must do as a result. The traffic plane (routing, shadowing, canaries) is R1 and is not repeated here.

Companion reads, used and not restated: `2026-12-migration-strategies/research/3-data-movement.md`, `5-rollback.md`, `0-akka-platform.md`, `backlog.md` (M-05, M-06, M-26, M-34, M-36, M-38, M-98, M-99, M-100, M-102 and neighbours), and `2026-12-migration-observability/research/5-active-management.md`. Section 6 states where this file agrees with those reads and where it changes them.

Citation keys are listed in section 8. A key such as [V1] names a source. "(inference)" marks a statement this file derives and no cited source states.

## 1. Summary

The router's data plane has five jobs. It moves one capability's writes between the old and new systems in a single direction at a time. It keeps both stores agreeing while each takes some traffic. It proves agreement with a zero-tolerance check before any authority moves. It runs a fenced drain when a rollback follows writes the old system has not seen. It replays the new side's writes into the old system in a form the old system accepts.

Production systems cover these jobs in parts. Vitess runs copy, a lag-gated switch and a reverse stream from one control plane [V1]. PlanetScale describes the same sequence for its imports and adds a verification step before cutover [PS1]. CockroachDB and Google Cloud Spanner ship a failback path that replays new-side changes into the source [CR1, SP1]. Oracle GoldenGate detects and resolves conflicts when both sides accept writes [GG1]. The reference implementation in the prior study (vista-akka) has a fenced drain with a diff check, and its code shows that the drain can release the fence in the wrong state [S-28].

No source read combines these parts for a legacy writer that the router does not control. Three gaps follow from the reads:

1. No source describes fencing a writer the vendor does not control by a method that the writer cannot bypass. Vitess fences by making its own primary read-only [V1]. The router will have to fence a writer it does not own (section 5, Q-03).
2. No source describes a zero-difference proof for an event-sourced target. Row-level tools compare rows. An Akka event-sourced entity holds events, and its state is derived from them (section 3.10).
3. No source describes ID mapping for a legacy system that allocates its own identifiers and must accept reverse writes with those identifiers. The reference drain dedupes by identifier only [S-28].

Recommendation, detailed in sections 4 and 5: the router orchestrates existing capture tools behind a contract and does not write log readers in its first release. It owns the new side's outbox, the reverse-sync inbox, the fence state and the ID map. It proves equivalence at the fence with a full comparison. It uses sampling only while a capability is syncing.

## 2. Method and access

Read in full or near-full on 2026-12-10: [V1], [DMS1], [GG1], [K1], [AK1], [AK2], [AX1], [SC1], [WX1], [CR1], [SP1], [PS1]. The DBLog abstract was read; the paper body [DB1] was not reached.

Read as search excerpts only, marked [X] in the text: [DB2], [GG2], [DZ1], [SP2], [CR2], [CR3], [KU1], [UB1], [UB2], [LI1], [GD1], [IBM1], [IBM2], [IBM3], [IBM4], [IBM5], [LT1], [PS2], [AK5]. An excerpt supports only the claim it states. Each claim drawn from an excerpt is marked.

Pages that did not load on 2026-12-10:

- Vitess SwitchTraffic reference page (404). Its content was taken from the MoveTables page [V1], which describes SwitchTraffic and ReverseTraffic.
- Vitess VDiff reference page (404). VDiff behaviour was taken from the VDiff v2 article [V2] and the vtctldclient index [V3]. The index does not describe comparison semantics.
- AWS DMS CDC section read in the prior study [DMS2]. The validation page [DMS1] was read today.
- Oracle GoldenGate manual CDR page was read at 21.3 [GG1]. The 19.1 and 26 variants were not compared.
- Netflix DBLog paper body (404 on the arXiv PDF path attempted through the abstract page).

Not reached at all in this pass: Azure Database Migration Service, Striim, Qlik Replicate configuration guides, Precisely Connect configuration guides, IBM InfoSphere Classic CDC configuration, LinkedIn Espresso and Brooklin papers in full, Uber's Schemaless-to-Docstore write-ups in full, and any published batch-window studies for mainframe cutovers. Section 7 lists these as gaps.

## 3. Mechanisms by topic

### 3.1 Control-plane migrations: Vitess, PlanetScale, Spanner, CockroachDB

Vitess MoveTables is the most complete published control plane for a live move of tables between clusters [V1, V2, V3].

| Phase | Mechanism | Guarantee stated | Records kept |
|---|---|---|---|
| Copy | VReplication copies the source tables into the target keyspace. Progress is read from `information_schema` statistics. | The page says the progress estimates "can be significantly off (up to 50-60%)" [V1]. | Copy state and replication lag per workflow. |
| Replication | Changes flow from source to target as the copy runs. | Lag is reported after the copy completes [V1]. | Lag per workflow. |
| SwitchTraffic | For primary traffic, writes on the source stop. The command waits for replication to catch up, bounded by `--timeout` (default 30 seconds) [V1]. | The source is made read-only for the switch. Writes "can pause or fail" during the window [V1]. | Routing rules in topo. |
| Refusal on lag | `--max-replication-lag-allowed` defaults to the timeout value. SwitchTraffic refuses to switch when lag is higher [V1]. | The refusal bounds the write outage. | Command error. |
| Reverse replication | Enabled by default. The reverse stream uses the target as the source and replicates back to the original source. Its name is the workflow name with `_reverse` appended [V1]. | Rollback depends on it. With `--enable-reverse-replication` set to false, "these reverse replication streams will not be created," so write traffic cannot be rolled back [V1]. | A second workflow. |
| ReverseTraffic | Switches traffic back for the tablet types and cells that SwitchTraffic moved forward [V1]. | Applies only to traffic previously switched forward [V1]. | Routing rules. |
| Complete | Destructive. Removes VReplication artifacts and routing rules. Drops source tables on the target keyspace unless `--rename-tables` is set, which renames them to `_<name>_old` [V1]. | After Complete, the reverse path is gone (inference from the removal list). | Renamed or dropped tables. |
| Cancel | Abandons a workflow. Usable only if no traffic has been switched [V1]. | Not a rollback. | Workflow state. |

VDiff is Vitess's comparison step [V2, V3]. Version 1 read each side with `SELECT <cols> FROM <table> ORDER BY <pkcols>`, and a single process merge-sorted and compared the streams. The v1 flow stopped the target's VReplication workflow so that both sides could be read at matching GTID positions [V2]. Version 2 moved the comparison to the primary tablet of each target shard, running in parallel. It is resumable after a failure [V2]. The article recommends replica tablets because "holding a transaction open on the source tablets can have a significant impact on normal query traffic" [V2]. The default since v14 is `in_order:RDONLY,REPLICA,PRIMARY` [V2]. The article reports that a v1 comparison of more than 1 TiB could take a week [V2]. The v2 article states that v2 was experimental in 15.0 and targeted for general availability in 16.0 [V2]. The vtctldclient index lists `create`, `show`, `resume` and `stop` [V3].

What the VDiff sources do not state: whether a row changed during a v2 comparison is re-checked or reported as a mismatch, and what `--limit` does. Both were absent from the pages read (inference: the comparison runs on a snapshot tied to a GTID, so a later change is outside it, but no source confirms this for v2).

PlanetScale describes the same sequence for imports from an external MySQL database [PS1, PS2].

- A non-locking snapshot is taken. The article notes a brief table-level read lock while the snapshot position is captured [PS1].
- Copying runs table by table with multiple streams per table, and pauses to catch up on binlog changes [PS1].
- Changes keep flowing from the old database to the new one after the copy [PS1].
- A VDiff runs before cutover. The article says it is "highly recommended that at least one VDiff is run before the cutover" and does not make it mandatory [PS1].
- Pre-cutover routing can send application queries to PlanetScale while the old database still takes writes. The article warns of "a significant performance cost" [PS1].
- At cutover, PlanetScale pauses and buffers queries on the source keyspace, waits for replication to catch up, then allows writes on the target. The article says the switch "would typically take less than 1 second" [PS1].
- Before cutover completes, PlanetScale creates a reverse workflow from the new system to the old one. The article says a revert "can be done without data loss or downtime" and can be repeated [PS1].
- The article gives no latency figure for reverse replication and lists no unsupported features [PS1].

Spanner describes a fallback to MySQL that is a continuous Dataflow job [SP1]. Its published behaviour, read today:

- The job reads Spanner change streams, filters, transforms to the MySQL schema, checks for newer data, and writes [SP1].
- Spanner keeps shadow tables that record the commit timestamp of the last write per table per shard [SP1].
- If newer data already exists in MySQL, "the pipeline skips the change event to avoid overwriting newer data" [SP1]. The rule is last-writer-by-commit-timestamp per primary key, and the page states consistency "up to the primary key's commit timestamp" [SP1].
- Retryable errors go to a retry folder, retried until success or until `dlqMaxRetryCount` (default 500) is exceeded [SP1].
- Severe errors, such as type conversion or syntax errors, go to a severe folder and increment `severe_error_count`. The page states that without action "your rollback MySQL database will be missing those records," and that the severe folder "is the authoritative source of truth for whether unhandled errors exist" [SP1].
- The counter does not decrease after a replay [SP1].
- Replay with `retryAllDLQ` must not run alongside an active pipeline, "as it will cause file contention and processing conflicts" [SP1].
- The page does not cover DDL, replication lag, or how to stop writes before fallback. A search excerpt of the cutover page says operators pause application writes and wait for reverse replication to drain before routing writes back [SP2, X].

CockroachDB's MOLT tooling separates a bulk load, a verifier and a replicator [CR1, CR2]. Its phased migration with failback is the closest published procedure to a router's cutover-and-rollback sequence [CR1]. The steps, read today:

- Data moves by phase, for example by region. Each phase loads with MOLT Fetch, verifies, starts forward replication with MOLT Replicator, stops writes to the source, drains replication, verifies again, starts failback, and cuts traffic over [CR1].
- The `cdc_cursor` from the fetch-complete message is the GTID checkpoint for the replicator's start position [CR1].
- Failback requires rangefeeds on the CockroachDB cluster and write privileges for the migration user on the original source [CR1].
- Failback starts with `cluster_logical_timestamp()` after forward replication drains. A changefeed sends changes to the replicator webhook with the `diff` option and a cursor set to that timestamp [CR1].
- The docs warn that `running: resolved` can be reported when data is not moving, and say to check the replicator's logs for successful HTTP requests [CR1].
- Replication "can persist indefinitely after cutover." The docs tell operators to drain and cancel the replicator once the source is no longer needed [CR1].
- Limits stated: running DDL on source or target during replication "can cause replication failures"; `TRUNCATE` is not captured; virtual column changes are not replicated automatically; only one changefeed should point at a replicator at a time [CR1].
- MOLT Verify compares 20,000 rows per batch by default, so values can change between batches [CR1]. The verify docs state that verify checks for discrepancies between source and target and that the source and target table definitions must match [CR2, X].
- A search excerpt of the rollback considerations page says that if no data written after cutover may be lost, the choice is bidirectional replication or on-demand failback [CR3, X].

Inference for the router: the Vitess, PlanetScale, Spanner and CockroachDB designs all stop writes on the old side for a bounded window at switch, all wait for lag to reach zero before switching, and all keep reverse replication running after the switch. None of the four publishes a fence that holds after the source's own process fails. Vitess's fence is the source's own read-only state, and the router will not control that state for a legacy writer.

### 3.2 Managed migration services: AWS DMS and Google DMS

AWS DMS is the most fully documented managed CDC-and-validation service read so far [DMS1, DMS2].

Full load and CDC. Validation begins after the full load of each table and compares changes as they arrive in CDC mode [DMS1]. Each row in the source is compared with its target row, and "reports any mismatches" [DMS1]. The validation pass issues queries against both ends, which "consume additional resources at the source and target" [DMS1].

Validation states. The table-level states are Not enabled, Pending records, Mismatched records, Suspended records, No primary key, Table error, Validated, Error, Pending validation, Preparing table and Pending revalidation [DMS1]. "Validated" can revert, because "if the table is updated, the status can change from Validated" [DMS1]. Pending revalidation applies "after the table was updated" [DMS1].

Records written. A validation failure writes one row to `awsdms_control.awsdms_validation_failures_v1` with `FAILURE_TYPE` set to `RECORD_DIFF`, `MISSING_SOURCE`, `MISSING_TARGET` or `TABLE_WARNING` and a JSON `DETAILS` column with the mismatched values [DMS1]. From version 3.6.1, a `_v2` table adds `RESYNC_RESULT`, `RESYNC_TIME` and `RESYNC_ACTION` columns, and the docs say the table must not be dropped or truncated [DMS1].

Retry and suspend. A CDC validation task "retries mismatched rows before failing them," and "is optimized to prevent false positives" [DMS1]. Ongoing changes are re-validated after a delay. The default `ValidationQueryCdcDelaySeconds` is 180 for validation-only tasks [DMS1]. A row that is "constantly being updated" is suspended, because "AWS DMS can't compare the source and the target" [DMS1].

Validation-only tasks. A full-load validation-only task "quickly compares all rows from the source and target tables in a single pass," and a CDC validation-only task "runs continuously" [DMS1]. The docs advise a validation-only task for the cutover moment: "just before or during a maintenance window production cut–over to a target endpoint, you can create a Full Load validation only task to get an answer" [DMS1]. A validation-only task must run in the same direction as the replication task, because a CDC validation task "only knows about changes sent to the target by DMS and is not guaranteed to catch replication errors" if run in reverse [DMS1].

Limits, as stated [DMS1]:

- A table needs a primary key or unique index. Primary-key columns cannot be `CLOB`, `BLOB`, `BINARY` or `BYTE`. `VARCHAR` and `CHAR` keys must be shorter than 1024 characters.
- Validation of NULL primary keys or unique keys is not supported.
- "If the target database is modified outside of AWS DMS during validation, then discrepancies might not be reported accurately."
- "If one or more rows are being continuously modified during validation, then AWS DMS can't validate those rows."
- "If AWS DMS detects more than 10,000 failed or suspended records, it stops the validation."
- Views are not validated. Data masking rules remove the affected columns from validation, and a masked key skips the whole table.
- A query that returns no rows for longer than `ValidationQueryWaitTimeout` (default 300 seconds) moves the table to Table error.

Enhanced validation, from version 3.5.4, uses `DBMS_CRYPTO` on Oracle and `pgcrypto` on PostgreSQL [DMS1]. The page does not say how these functions are used. Inference: hash functions on the database side compare rows without moving full row values. The page does not confirm this.

DMS CDC for Oracle, SQL Server, MySQL and PostgreSQL reads the database log [DMS2, read in the prior study]. The page states that CDC has no latency SLA and that two-way replication "isn't intended as a full multi-master solution" with no conflict detection [DMS2]. It states a 24-hour log retention minimum for RDS sources [DMS2]. It also says loopback prevention exists [DMS2].

Google Cloud Database Migration Service [GD1, X]: the Oracle source path migrates only tables that have primary keys. The PostgreSQL-to-AlloyDB path supports only the initial snapshot and INSERT statements for tables without primary keys. The service "doesn't replicate data in a transactional manner, so tables might be migrated out of order." Writes on the destination "can cause replication conflicts," and demoting the destination "doesn't make the engine read-only." The search excerpts did not describe a reverse path.

Azure Database Migration Service was not read.

### 3.3 Log-based capture engines

Log-based capture is the default in every product read. The engines differ in how they take a consistent starting point.

Debezium takes a snapshot, then reads the log. The snapshot position and the log can overlap, and "the connector might emit some event records that duplicate records captured by the snapshot" [DZ2, read in the prior study]. Its `snapshot.mode` options include `always`, which the docs suggest when WAL segments may be gone [DZ2]. A replication slot that is not consumed holds WAL back on the source [DZ2].

DBLog (Netflix) interleaves chunked selects with log events [DB1]. The abstract states that the watermark approach "does not use locks and has minimum impact on the source," that selects run in chunks with tracked progress so a capture can "pause and resume," and that log events continue "without stalling while processing selects" [DB1]. The abstract says the paper contrasts this with Debezium's table-lock snapshot inside one transaction [DB1, X]. DBLog is "currently used in production by tens of microservices at Netflix" [DB1]. A 2026 follow-up formalizes the contract for merging copied rows with a change log [DB2, X]. The paper body, which would give the low and high watermark writes and the handling of a row changed between select and log event, was not reached.

Oracle GoldenGate reads the redo log into trail files [GG1, read in part]. Its manual conflict detection uses before-images, covered in section 3.8.

IBM InfoSphere Classic CDC, Precisely Connect CDC and Qlik Replicate cover mainframe sources [IBM1, X]. Their configuration guides were not read. The Db2 for z/OS IFI 306 interface can return decompressed log records and read archive data sets [IBM1, X]. A vendor APAR records that Db2 V12 and V13R1M0 changed how IFCID 306 returns control information, which required changes in IIDR CDC for z/OS [IBM2, X]. Another APAR records that IIDR did not use the V12 IFI's ability to up-convert row formats after an ALTER TABLE [IBM3, X]. Both facts show that a mainframe capture reader is coupled to the Db2 version and to schema changes. A router that calls a vendor reader inherits that coupling.

Trigger-based and polling capture appear in the prior study [3-data-movement.md, section 2.2] and are not repeated. The prior study's rule stands: polling does not support a cutover on its own.

### 3.4 Dual write, the outbox and the inbox

Dual write is unsafe because two stores cannot be written atomically. Kleppmann's two failure modes are partial failure and ordering. For ordering, he describes the first store ending with B and the second with A, and the stores staying "permanently inconsistent" until the key is written again [K2, read in the prior study]. Retries can apply a change twice when the first attempt committed [K2, read in the prior study].

Microservices.io describes the transactional outbox: the service writes the outgoing message to an outbox table in the same transaction as its state, and a relay publishes it. The relay may publish more than once, so consumers must be idempotent [S-4, read in the prior study].

Debezium provides an outbox event router that captures the outbox table and routes events by aggregate. Its defaults assume a particular outbox table layout, and its payload passes through unchanged [DZ1, X].

Akka consumers are at-least-once. "Events and messages are delivered at least once, so Consumers must handle duplicated messages." A consumer whose handler throws redelivers the same message, so it stalls until the fault is fixed, unless the handler returns `effects().ignore()` [AK3, read in the prior study]. "Deduplication is not handled automatically by Akka" [AK3, read in the prior study]. In multi-region deployments an in-memory set does not prevent duplicates across instances [AK3, read in the prior study].

Akka's delivery guarantees page states that events from a source are ordered per source instance, not globally across entities [AK4, read in the prior study].

Inference for the router: the router's new side needs an outbox for every event it emits to the reverse-sync path, and an inbox for every reverse-sync message it consumes. The outbox writes in the entity's own transaction. Akka event-sourced entities already persist events atomically for the entity, so the entity's journal can serve as the outbox if the consumer reads the journal (the Consume-from-event-sourced-entity source in [AK3]). This avoids a second table. Whether the journal read preserves per-entity order across a restart is what the consumer doc states, and no source confirms replay from a sequence number after a long outage.

### 3.5 Verification: proving zero difference

| Method | Used by | Proves | Cost | Blind spot |
|---|---|---|---|---|
| Full comparison at a fixed point | Vitess VDiff [V2]; PlanetScale before cutover [PS1]; CockroachDB verify after drain [CR1] | Every row matches at one point | Reads both sides fully; load on source | Says nothing about the moment after the point |
| Continuous row comparison with re-check | AWS DMS CDC validation [DMS1] | Each changed row matches after a delay | Queries on both sides for every change | Rows changing constantly are suspended, not passed |
| Row fingerprint computed on source during the copy and on target during the insert | Ghostferry Inline verifier [S-21, read in the prior study] | Each copied row matches its fingerprint | Fingerprint on both sides | Ghostferry's own documentation says Inline "may miss cases" [S-21] |
| Per-batch checksum of a consistent snapshot | Uber LedgerStore compares two checksums for the write path [UB2, X] | The stream and the table agree for the window | Compute on each batch | Batches are scoped to the snapshot |
| Shadow comparison of responses | Scientist [SC1]; Stripe [S-2] | Old and new code return the same answer for a sampled request | Runs both paths | Scientist does not protect against timeouts and must not wrap writes [SC1] |
| Counts only | Spanner shadow timestamps [SP1] (timestamps, not counts) | Presence, not value | Cheap | Equal counts can hide offsetting errors (prior study, section 2.13) |

Scientist's README states that "Scientist is only safe for wrapping methods that aren't changing data" [SC1]. Its `run` always returns the control value, and blocks run "sequentially in random order," so shared data that changes between blocks produces false mismatches [SC1]. Scientist is a precedent for the router's shadow-read comparison, not for write verification.

A sample proves a rate, not zero. A sample with no mismatches bounds the mismatch rate only as an upper estimate. (Inference, standard statistics: with zero mismatches in n independent samples, the 95 percent upper bound on the rate is about 3/n.) The zero-difference gate therefore needs a full comparison of the capability's entities at the fence. Sampling suits the period while a capability is syncing.

Equal counts and matching counts are not proof of equal content. The prior study's reconciliation metrics [3-data-movement.md, section 2.13] stand. Add one rule from this read: the comparison must normalize types before hashing. Vitess and DMS both compare typed values. Mainframe values need the conversion rules in section 3.12 applied first.

### 3.6 Reverse sync and failback

| System | Reverse path | Ordering basis | Conflict handling | Stated limit |
|---|---|---|---|---|
| Vitess MoveTables [V1] | Reverse workflow created by default, named `<workflow>_reverse`. | VReplication position | Not described in the page read | No reverse stream means no rollback of writes. |
| PlanetScale [PS1] | Reverse workflow created before cutover; repeatable. | Not described | Not described | No latency figure. |
| Spanner fallback [SP1] | Streaming Dataflow job, Spanner to MySQL. | Commit timestamp per primary key | Skip the event when newer data exists | Severe errors leave records missing from the rollback database; counter never decreases. |
| CockroachDB failback [CR1] | Changefeed with `diff` to a replicator webhook, cursor at a logical timestamp. | Logical timestamp | Not described in the page read | DDL and `TRUNCATE` are not replicated. |
| Oracle GoldenGate CDR [GG1] | Bidirectional, active-active. | Before-image and optional timestamp column | Five conflict types, with resolution rules (section 3.8). | Not for LOB, ADT or UDT columns [GG1]. |
| AWS DMS [DMS2] | Two-way replication "isn't intended as a full multi-master solution" [DMS2]. | Not described | No conflict detection [DMS2]. | Only where each row is written on one side. |
| vista-akka fenced drain [S-28] | Replay of Akka records into FileMan globals. | Replay dedupes by IEN. | Records already present are skipped, regardless of content. | Limits 1 to 9 in the prior study [5-rollback.md, section 2.2]. |

Two facts in the table decide the router's design. The first is that every product whose reverse path is safe either refuses writes from both sides during the window (Vitess, Spanner, CockroachDB, PlanetScale) or resolves conflicts with a rule (GoldenGate). The second is that none of the reverse paths read gives a conflict rule a migration can use. GoldenGate's rules depend on before-images, and its timestamp rules depend on a shared timestamp column [GG1]. A migration between a legacy system and a new one has neither in the legacy system by default (inference).

Spanner's rule that the newer commit timestamp wins [SP1] is a conflict rule. It applies only when both sides carry comparable timestamps. A router that fences writes on the old side never reaches the rule.

### 3.7 Fencing and write barriers

Kleppmann's fencing argument [K1, read today] applies directly to the router. A lock alone does not stop a paused client from writing. The fix he gives is a token that increases with each grant, sent with every write, and checked by the storage side. His example: a client holding token 33 pauses, its lease expires, another client takes token 34 and writes, and the storage server "remembers that it has already processed a write with a higher token number (34), and so it rejects the request with token 33" [K1]. He states that the storage server must "take an active role in checking tokens," and that "even if you have a perfect lock service, the code above is broken" without the check [K1].

Applied to the router: the fence is a number that increases with each fence, and the old side's writer must reject a write that carries an older number. The writer is the legacy system. Where the legacy system cannot check a token, the check moves to a database grant or to a facade in front of the writer (section 5, Q-03).

Vitess sets the source read-only and waits up to `--timeout` [V1]. This is a barrier at the database, enforced by the database. Its limit, stated in the page, is that writes "can pause or fail" for the window [V1].

The reference drain's fence sits in process memory and rejects POST requests with 503 `ROLLBACK_FENCE_ACTIVE` [S-28, read in the prior study]. The check runs under a read lock, and the code does not wait for in-flight requests [S-28]. A write admitted just before the fence and committed after the read is missing from the replay [5-rollback.md, section 2.2, limit 3]. The prior study's fix is a barrier before the authoritative read [5-rollback.md, section 2.2].

Akka's Workflow and Consumer model gives a durable place for the fence. The router keeps the fence state in an event-sourced capability entity, so a restart reads it back (inference from the entity model in [0-akka-platform.md, section 2.3]). Writing the fence state and the high-water mark in one event is the atomic step. Writing the fence to the legacy side is a separate, non-atomic step and needs its own acknowledgement.

Kleppmann's "fencing" applies to a token consumed by a writer. The Vitess read-only state and the reference's 503 both fence by refusal. Neither produces a token the writer checks. The two forms have different failure modes: a refusal stops writes only while the refusing component runs, and a token check holds on the writer's side. The router needs both, at different layers (section 5, Q-03).

### 3.8 Conflict detection and resolution

Oracle's manual CDR works on before-images [GG1, read today]. The `COMPARECOLS` clause chooses which columns' before-values form the `WHERE` clause, and "by default, Replicat only uses the primary key in the WHERE clause; this may not be enough for conflict detection" [GG1]. The page lists five conflicts, each detected by a before-image mismatch or a missing row:

- Insert collision (`INSERTROWEXISTS`).
- Update where the row exists but a before-value differs (`UPDATEROWEXISTS`).
- Update where the row is missing (`UPDATEROWMISSING`).
- Delete where the row exists but a before-value differs (`DELETEROWEXISTS`).
- Delete where the row is missing (`DELETEROWMISSING`) [GG1].

Resolution routines are `USEMAX`, `USEMIN`, `USEMAXEQ`, `USEMINEQ`, `USEDELTA`, `OVERWRITE`, `DISCARD` and `IGNORE` [GG1]. Stated rules that bear on the router:

- Replicat must have supplemental logging on the key and the compared columns (`ADD TRANDATA`, `LOGALLSUPCOLS`) [GG1].
- No conflict resolution runs in `BATCHSQL` mode. Conflicts fall back to `GROUPTRANSOPS` and then to single-transaction mode [GG1].
- "Use identical conflict-resolution procedures on all databases, so that the same conflict produces the same end result" [GG1].
- "If you use USEMIN or USEMAX, and the values are exactly the same, then RESOLVECONFLICT isn't triggered and the incoming row is ignored" [GG1].
- Statistics reset when the process restarts [GG1].

Oracle's Automatic CDR, which runs only inside Oracle Database, uses a delete tombstone table and timestamp rules [GG2, X]. A search excerpt states that an update-versus-update conflict resolves to a timestamp-based winner, as an insert-versus-insert does [GG2, X]. The excerpt does not state the before-image rule for a delete-update conflict.

Spanner's commit-timestamp skip is a one-rule conflict resolver [SP1]. Its rule is "skip the change if newer data exists."

Inference for the router: the router should not use last-writer-wins on the legacy side. The legacy side's timestamps are not reliable in most legacy schemas, and the two sides' clocks differ. The router's design stance is single-writer per key during the fence, with a refusal on any conflict. A conflict that reaches reverse sync is an incident, not a merge. This follows from the write barrier, and it removes the need for a resolution rule. GoldenGate's rules exist for active-active systems, which a migration is not.

### 3.9 ID mapping between old and new keys

The prior study states the mapping requirement [3-data-movement.md, section 2.12]. This read adds three facts.

- The reference drain dedupes by old identifier only. "Records that exist are counted as already present and skipped" by IEN, "even if its fields differ from the Akka record" [S-28, read in the prior study]. Content divergence under an existing identifier is invisible to the replay [5-rollback.md, section 2.2].
- Akka lets the caller choose an event-sourced entity's ID [3-data-movement.md, section 2.12]. The entity holds its state and history under that ID [AK2]. A view that indexes the reverse direction is a separate read model [AK5 and S-18, read in the prior study]. Views are rebuilt by defining a new view with a new component ID [S-18, read in the prior study].
- Vitess sequences replace `auto_increment` when tables are sharded during migration [PS1]. A new-side system that generates its own IDs therefore needs the same kind of mapping (inference).

Inference for the router: the old identifier should be written into the new entity's first event, in the same atomic write as the entity's creation. The entity then carries its own mapping. A view built from entity events gives the reverse lookup, and a view can be rebuilt if the mapping rule changes. This places the mapping where the state is, and it avoids a second write that can fail. The prior study's backlog item M-38 asks for a mapping "written in the same transaction as the first write." The Akka event is that transaction, so M-38 can be met without a separate table.

A legacy system that allocates identifiers on reverse writes needs a collision check at write time, as M-38 states. The reference's collision risk [5-rollback.md, section 2.2, limit 6] is real in that case.

### 3.10 Event-sourced targets: migrating in from a CRUD database

Three sources bear on this, and none gives a complete procedure.

Akka's own guide to moving a CRUD design to event sourcing [AK1, read today] describes an enrichment step: "The first step to migrate from CRUD to Event Sourcing is to enrich your business model." It gives no bootstrap procedure. It says events go into a journal as "an always increasing list of events," and that snapshots "every 50 events" bound replay [AK1]. It has no section on upcasting or schema migration [AK1].

Akka's event-sourced entities page [AK2, read today] has no section on event schema evolution, versioning or migration. It recommends logical type names and says not to persist public API messages, so that "the logic of the service public interface [can] evolve independently of the data storage format" [AK2]. The platform study's read of the SDK source lists a `Migration.java` annotation file [0-akka-platform.md, section 8], but its contents were not read there or here. A search excerpt of the Kalix-to-Akka migration page says that Kalix services with persisted data can migrate from SDK 3.15.15, and that the component class must carry `ProtoEventTypes` listing every event type [AK5, X]. Those are the only SDK migration facts in the reads.

Wix describes a CDC-driven path from MySQL to event-sourced aggregates [WX1, read today]. A Debezium source connector streams the binlog to Kafka. Each record carries the previous and current row state. A stateless transformation turns each change into a command, and an aggregate "compares the CDC data with its current entity state" and emits domain events from the difference [WX1]. The article states that CDC is for replication, not for domain events: "The purpose of a CDC feed is to replicate the database in an eventually consistent way, not to generate domain events." It also states that "in every snapshot we lose domain event information" [WX1]. Stateless transforms have no ordering across tables, so an order line can arrive before its order [WX1]. Re-streaming a table is allowed because the aggregate derives events from the diff against its current state [WX1].

Kurrent recommends migrating one aggregate at a time and weighing two shapes for imported history: per-property "changed" events, or one "data-was-imported" event [KU1, X].

Axon Framework 5's upcasting documentation [AX1, read today] gives the best published rule set for evolving stored events, though it is not Akka. Its rules:

- Transformations run "as it is read," so stored events are not rewritten by default [AX1].
- A transformation chain applies one step per version until the event reaches its current version [AX1].
- The most specific matching transformation wins, "independent of registration order" [AX1].
- Mappers "must be deterministic and side-effect-free" [AX1].
- Context-aware transforms, such as one that enriches an event from an earlier one, are excluded by design and should use a projection or a one-time migration [AX1].
- "Before migrating an upcaster, check whether you still need one" [AX1].

Inference for the router: an event-sourced target needs three things a CRUD target does not. It needs a one-time import command that persists a snapshot as the first event per entity, and the import must be repeatable under the same mapping (M-37 in the backlog states the same need). It needs a version tag on every imported event that names the import rule used, so that a rule change can be found. It needs a verification of the imported state against the legacy state, per entity, at the fence. The Wix result implies that a single imported snapshot event loses the legacy history, and no source gives a way to recover it.

### 3.11 Reversing out of an event-sourced system

The reverse direction is harder than the forward one. Wix's statement that snapshots lose domain-event information [WX1] applies in reverse. Events written on the new side carry business intent that the legacy row format does not hold. A reverse writer can produce a legacy row for each entity's current state. It cannot reproduce the order of the events that produced it, and it cannot reproduce the history the legacy side never had.

Inference: reverse sync for an event-sourced new side is state-based. For each entity changed since the fence, the reverse writer reads the current state, projects it to the legacy row format, and writes it under the mapped legacy key. Idempotency follows from writing the same state twice (a set, not an append). The state projection is a view, so the projection rule has a version tag like the import rule. Intermediate events are lost on the legacy side, and the router must record that loss in the rollback decision.

This is a place where no product read has the answer. The reference implementation's replay writes Akka records as FileMan entries [S-28], which is a state-based projection. The reference does not state how it handles events that never reached a record.

### 3.12 Mainframe specifics

Packed decimal. IBM's data-category table lists `PACKED-DECIMAL` and `COMP-3` as internal decimal [IBM4, X]. A packed field stores two digits per byte, with the final nibble holding the sign [IBM4, X]. A third-party codec documents the positive signs C, A, E and F and the negative sign D [IBM4, X, secondary]. An IBM APAR notes that the compiler can clean sign nibbles of unsigned packed data before compares under `ZONEDATA(MIG)`, and suggests `NUMCHECK(ZON,PAC)` to detect invalid packed data at runtime [IBM5, X]. Packed fields do not survive a text translation. A search excerpt of a file-transfer product warns that "a general text translation corrupts packed decimal fields" [X]. This is consistent with the prior study's statement that packed decimal handling was not sourced there [3-data-movement.md, section 8].

EBCDIC and code pages. An APAR on a Db2 log analysis tool records that a failed conversion of column data to EBCDIC could fall back to a Unicode conversion [IBM3, X]. Inference: a conversion that fails silently produces data that verifies as equal on a comparison that also converts, and differs on a raw comparison. Verification must compare canonical forms produced by one conversion rule, and the rule must fail loudly on an unmappable byte.

COBOL variable-length tables. `OCCURS DEPENDING ON` bounds and fixed-item rules are sourced in the prior study [S-29, read in the prior study]. Round-trip tests per record type are backlog item S3-12 [3-data-movement.md, section 6].

IMS and VSAM. IBM's IMS documentation defines a record as one or more segments, and a segment prefix as segment code, delete byte and optional pointer and counter area [S-30, read in the prior study]. The mapping of a hierarchy to entities is not sourced in either study [3-data-movement.md, section 2.14].

Batch windows. No source on mainframe batch windows was read in this pass. The prior study's freeze-window rule stands [3-data-movement.md, section 2.1].

Decision for the router: conversion rules for mainframe fields belong in the customer-owned adapter, with round-trip tests against the legacy data (inference). The router verifies the canonical form, and the adapter owns the conversion. The router must not convert in its own data path, because a conversion bug there is invisible to a comparison that uses the same conversion.

### 3.13 Failure modes and published incidents

| Incident or finding | Data-plane failure | Source | What the router must do |
|---|---|---|---|
| Vendor postmortem seen in search excerpts | A source database was removed shortly after cutover, before integrity was confirmed. Writes went missing in the new database. The remedy was a pre-cutover check that replication was live and caught up [LT1, X]. | [LT1, X] | Refuse source retirement until the fence and comparison record exists for every capability. |
| Spanner fallback, severe errors [SP1] | Records that fail conversion never reach the rollback database. The counter is cumulative. | [SP1] | Treat any severe or unmapped record as a blocking item, not a warning. |
| Vista drain, release of fence on error [S-28, 5-rollback.md] | A failed drain returns the package to CUTOVER with a partial replay. | [S-28] | A failed drain stays fenced in ROLLBACK_FAILED. |
| Vista drain, mode flips on non-zero diff [S-28] | Mode changes after a diff that is not zero. | [S-28] | Refuse the flip unless the diff is zero. |
| DBLog and Debezium duplicates [DB1, DZ2] | Duplicate events around a snapshot. | [DZ2, DB1] | Idempotent apply keyed by the source position. |
| DMS validation suspension [DMS1] | A constantly updated row cannot be validated. | [DMS1] | Quiesce a capability before its zero-difference gate. |
| Cockroach replicator reports running while not moving [CR1] | Connector status looks healthy while no data arrives. | [CR1] | Health is measured by applied rows and lag, not connector state. |
| Mezzanine, Uber [UB1, X] | Writes mirrored to both stores and replayed for background comparison before cutover. The cutover is reported as uneventful. | [UB1, X] | Shadow-write comparison for the window before the flip, as an evidence record. |
| GitLab 2017 and Knight Capital 2012 [5-rollback.md, sections 2.3 and 2.16] | Backups never tested; deployment not verified as complete. | prior study | Restore and deployment evidence per capability. |

The published incidents in the prior study and the vendor postmortem above share one pattern: the failure is found after the old side is gone or after a step completes that cannot be undone. A rule that is checked at the fence and at retirement covers that pattern. Inference.

## 4. Design requirements for the migration router's data plane

Each requirement is numbered, cited, and marked. "Table stakes" means at least one of the reads shows a mature product doing it. "No product found" means no read source shows it done.

DR-01. Each capability has one authoritative side at a time. Writes to the non-authoritative side are refused by a fence, not by convention. Basis: [V1] refuses writes on the source during switch; [5-rollback.md, section 2.2]. Class: table stakes.

DR-02. Every forward and reverse stream records a durable position, and the position is read back on restart. Basis: [V1] names the reverse stream; [CR1] stores a cursor as a logical timestamp; [SP1] stores commit timestamps per table per shard. Class: table stakes.

DR-03. A switch refuses when measured lag exceeds a threshold, and it bounds the write-unavailability window with a timeout. Basis: [V1] `--max-replication-lag-allowed` and `--timeout`; [PS1] "typically less than 1 second." Class: table stakes.

DR-04. The router owns the capture contract and does not own log-reading in its first release. Each capture source must present: a start position, ordered changes with the source position, a before-image or the current row on delete, a heartbeat, and a retention statement. Basis: [DMS2] for retention and latency; [CR1] for drain semantics; [DB1] for chunked snapshot with pause and resume as a feature no contract may drop. Class: inference. No product read gives a router-level contract.

DR-05. A capture source with less log retention than the agreed outage is refused for cutover. Basis: [DMS2] states 24 hours as the usual minimum for RDS; [DZ2] states the snapshot mode `always` when WAL may be gone. Class: table stakes.

DR-06. The verification gate at fence is a full comparison of every entity in the capability, normalized by one canonical form, with zero mismatches required. A sample alone does not pass the gate. Basis: [V2] VDiff at a fixed point; [DMS1] states that rows changing during validation cannot be validated. Class: table stakes for full comparison. A zero-difference gate tied to a fence is not found in any product read.

DR-07. Mismatches are re-checked once after a delay before they count. Basis: [3-data-movement.md, section 2.13] and [DMS1] (CDC validation retries mismatched rows before failing them). Class: table stakes.

DR-08. Comparison never runs against a moving source without a stated consistency point. Basis: [V2] v1 stopped the target workflow to read at matching GTIDs; [CR1] the drain before verify. Class: table stakes.

DR-09. A validation that reports suspended, unvalidated or unreadable rows fails the gate. It does not pass with a warning. Basis: [DMS1] counts suspended and failed records separately and stops at 10,000 [DMS1]; [SP1] counts severe errors cumulatively. Class: table stakes for reporting. A rule that passes only at zero is not found in any product read.

DR-10. Fence state and high-water mark persist in the router's entity state, and the fence is written to the legacy side as a separate step with its own acknowledgement. Basis: [5-rollback.md, section 2.2, limit 5] (mode in memory); [K1] (token checked by the storage side). Class: inference for the two-layer form. The persisted state is table stakes in Vitess's topo.

DR-11. Writes admitted before the fence finish or are rejected before the high-water mark is read. Basis: [5-rollback.md, section 2.2, limit 3]; [V1] waits for catch-up after the source is read-only. Class: table stakes in Vitess; the router must reproduce it at the request layer.

DR-12. The legacy side refuses writes from any source other than the router's authorized writer after the fence. Refusal is enforced at the legacy database (grants) or at a token check the legacy writer makes, not only at a router proxy. Basis: [K1]; [5-rollback.md, section 2.2, limit 4] (the proxy fences one path). Class: no product found in the reads for a legacy writer the vendor does not control.

DR-13. Reverse sync writes carry an origin tag, and the forward capture ignores writes carrying that tag. Basis: [DMS2] states loopback prevention. Class: table stakes.

DR-14. Reverse sync is idempotent under a repeated run. A second run writes zero records. Basis: [S-28] drill "double_replay_new_writes: 0" (prior study); [5-rollback.md, section 2.13]. Class: table stakes in the reference; the test is in the prior study's drill.

DR-15. Each reverse-sync apply is keyed by the new side's source position and the mapped legacy key, and it records the last applied position per source entity in the same transaction as its effect. Basis: [AK3] at-least-once; [3-data-movement.md, section 2.11]; [SP1] per-key commit ordering. Class: table stakes for at-least-once consumers; the same-transaction cursor is the pattern from [S-4].

DR-16. A reverse-sync apply that fails is parked and reported. It does not block later records of other entities. Basis: [AK3] redelivery stalls a consumer; [S-4] outbox ordering; prior backlog M-99 states the parking rule. Class: no product read implements parking for a legacy writer; Akka's consumer doc supplies the stall behaviour and a skip (`ignore`) only.

DR-17. A conflict at reverse sync stops the drain and refuses the flip. The router does not resolve it with a timestamp rule. Basis: [GG1] resolution rules need before-images and timestamps; [SP1] newer-timestamp skip needs comparable timestamps; the write barrier removes the case (section 3.8). Class: inference.

DR-18. The new side writes the legacy identifier into the first event of each entity created during the migration. Basis: [AK2] persists events per entity; [AK1] the journal; [3-data-movement.md, section 2.12] mapping written in the same transaction. Class: inference. No Akka source states this.

DR-19. Every legacy-to-new import records the rule version on each imported event, and a rule change is a new version with a verification run. Basis: [AX1] version chain; [AX1] mapper must be deterministic. Class: table stakes in event-store upcasting (Axon); the Akka application is inference.

DR-20. Reverse projection from an event-sourced new side is state-based and records the list of entities whose intermediate events were not carried over. Basis: [WX1] snapshots lose domain-event information. Class: inference.

DR-21. Schema changes on either side during a capability's sync are refused, or they run through a stated freeze. Basis: [CR1] DDL "can cause replication failures"; [V1] DDL caution with EXEC modes; [IBM2] a CDC reader needed a change for a Db2 version. Class: table stakes.

DR-22. Truncation and mass deletes are reported as errors on the migrating tables, not skipped. Basis: [CR1] `TRUNCATE` is not captured. Class: table stakes as a limit; the reporting rule is inference.

DR-23. A table without a primary key or unique key cannot pass the zero-difference gate. The router reports it before the fence. Basis: [DMS1] "No primary key" state and the rule that a table needs a key; [GD1] tables without primary keys receive only snapshot and insert. Class: table stakes.

DR-24. A key with an unbounded or non-comparable type cannot be used for the comparison, and the router reports it at planning time. Basis: [DMS1] lists `CLOB`, `BLOB`, `BINARY`, `BYTE` and unbounded `VARCHAR`/`CHAR` keys as invalid. Class: table stakes.

DR-25. Conversion rules for mainframe fields run in the customer-owned adapter, and the router verifies the canonical form, not the converted bytes. A conversion failure is a gate failure, not a fallback. Basis: [IBM3] fallback behaviour on failed conversion; [IBM5] sign nibble cleaning. Class: inference, with the failure case sourced.

DR-26. Health is reported as applied rows and lag, measured at the destination, not connector status. Basis: [CR1] `running: resolved` warning. Class: table stakes as advice; the measurement is inference.

DR-27. A failed or incomplete reverse-sync backlog blocks the fence release and the flip. Basis: [V1] ReverseTraffic applies only after a forward switch; [5-rollback.md, section 4] DRAINING state. Class: table stakes in the prior study's design; no product read records a backlog.

DR-28. Every rollback records the evidence it relied on: the fence token, the high-water mark, the diff result and the reverse-sync count. Basis: [5-rollback.md, section 4] transition criteria. Class: inference.

DR-29. Retirement of the old side requires a completed comparison, a completed reverse sync and an archive check. Basis: [SP1] (the rollback database holds what the router replayed); [LT1, X] (retirement before integrity confirmed). Class: table stakes as advice from the incident; the gate is inference.

## 5. Open design questions

Each question states the options, the evidence, and a recommendation. Recommendations are inference from the reads.

Q-01. Does the router own change capture, or orchestrate an existing capture tool?

Options:

- (a) Own log readers for each supported database. Cost: the router inherits the database version coupling that [IBM2] and [IBM3] show, for each engine. DBLog took a dedicated engineering effort at Netflix [DB1].
- (b) Orchestrate customer-selected tools (AWS DMS, Debezium, GoldenGate, Db2 vendor readers) through the contract in DR-04. Cost: the router depends on a tool's status and position semantics. The reads show those semantics differ (DMS validation counts; Cockroach `running: resolved`; Debezium duplicates).
- (c) Hybrid: orchestrate capture on the legacy side and own the outbox, inbox and fence on the new side.

Recommendation: (c). The legacy side's capture comes from a tool the customer operates, under DR-04. The router owns the new side's outbox and inbox, because those write to Akka state and the router controls their transaction. Revisit (a) only for one engine with a stable log format, after a contract test passes against the vendor tool.

Q-02. Where does the ID map live?

Options:

- (a) In the new side, as the first event's field of each entity (DR-18). Reverse lookup comes from a view.
- (b) In a router-owned table keyed by both IDs, written by the router in a separate step.
- (c) Both: the entity holds the legacy ID, and the router keeps a reconciling index.

Recommendation: (a), with a view for reverse lookup, and an index check in the router's reconciliation. Option (b) puts a second write outside the entity's transaction, which the dual-write sources in section 3.4 show to be the failure mode. The view can be rebuilt if the lookup rule changes [S-18]. A legacy system that allocates IDs on reverse writes needs the collision check from M-38 on the legacy side.

Q-03. How is the fence enforced on a legacy writer?

Options:

- (a) A router proxy in front of the legacy writer that refuses writes. The reference does this [S-28]. It covers only the paths through the proxy [5-rollback.md, section 2.2, limit 4].
- (b) A database-level control: revoke the migrating tables' write grant from the application role, and leave a dedicated reverse-sync role. The database enforces it for every connection. Existing sessions must be ended or drained, as Vitess does with its timeout [V1].
- (c) A token the legacy writer checks, which requires a change to the legacy code (K1).
- (d) An edge refusal, which covers only traffic that reaches the edge.

Recommendation: (b) as the required fence, plus (a) as a second layer for the paths the database does not cover, and (c) where the customer owns the writer and will change it. The database grant is the only option in the reads that holds for a writer the router does not own and that the writer cannot route around by a new connection (inference). The fence state is recorded before the revoke, and the revoke is acknowledged by a read of the grant (DR-10).

Q-04. How is zero difference proven?

Options:

- (a) A full comparison at the fence, then a sampled comparison during sync [V2, PS1].
- (b) Continuous row validation with re-check [DMS1].
- (c) A checksum on the write path only, as LedgerStore does [UB2].
- (d) A sample only.

Recommendation: (a). The zero gate needs a full comparison at a fixed point (DR-06). Sampling says nothing about zero (section 3.5). Continuous validation (b) is useful during sync for early warning, and it does not pass a gate because DMS suspends rows that change (DMS1). Option (c) covers the write path but not the rows written before the path existed.

Q-05. What does reverse sync do on a conflict?

Options:

- (a) Last-writer-wins by timestamp [GG1, SP1].
- (b) Resolution rules per conflict type [GG1].
- (c) Refuse and stop (DR-17).

Recommendation: (c). A migration has one writer per key during the fence. A conflict means the fence failed, so the router must stop and record the case. Option (a) depends on timestamps that the legacy side may not hold and that clocks across systems do not share (inference). Option (b) assumes before-images on the legacy side, which the router cannot assume.

Q-06. How is history imported into an event-sourced entity?

Options:

- (a) One imported snapshot event per entity, tagged with the import rule version [KU1, AK1].
- (b) Per-field "changed" events synthesized from the legacy rows [KU1].
- (c) The legacy audit history, replayed as events, where the legacy side keeps one [WX1 implies this is the only lossless path].

Recommendation: (a) for every entity, and (c) only where the legacy side holds an audit log the customer will certify as complete. Option (b) produces events that did not happen, and the Wix result says that CDC-derived events carry replication, not intent [WX1]. The import is one command per entity, repeatable under the same rule version (backlog M-37).

Q-07. How does reverse sync from an event-sourced new side work?

Options:

- (a) Replay events into the legacy side in order (requires the legacy side to accept event-shaped writes).
- (b) Project current state per entity and write the legacy row (DR-20).

Recommendation: (b). The legacy side holds rows, and a row write is a state write. Option (a) fails for the reason Wix states: the rows of a legacy system are not the events that produced them [WX1]. The router records each entity whose intermediate events are not carried over.

Q-08. Where does the reverse-sync cursor live?

Options:

- (a) In a Workflow's state, one per capability.
- (b) In the consumer's offset, read from the entity journal.
- (c) In a router-owned table written with the apply.

Recommendation: (a), because the Workflow's persisted transition is the same transaction the router already uses for stage changes (0-akka-platform, section 2.3). The consumer offset (b) depends on the consumer doc's replay semantics, which the reads state only as at-least-once [AK3]. Option (c) adds a table that the Workflow does not know about.

Q-09. How does the router handle a backfill too large for one window?

Options:

- (a) Copy in chunks with a watermark interleaved with the log, as DBLog does [DB1].
- (b) Copy under a freeze, then sync the difference [3-data-movement.md, section 2.1].
- (c) Copy with a vendor copy job and capture from its start position.

Recommendation: (c) under Q-01's hybrid, with (a) as a requirement on the chosen tool. The router does not write a chunked copy in the first release. The DBLog paper body was not read, so the watermark mechanics are unverified here, and a router that implements them would need that read first.

Q-10. What reverse-sync rate does a rollback window need?

Options: measure, or assume. The reads give no rate for any reverse path. Vitess states no rate [V1]. PlanetScale states no latency figure [PS1]. Cockroach says replication can persist indefinitely [CR1].

Recommendation: measure during each capability's sync and record the rate. Do not state a rollback time in the product until a drill measures it (this matches the observability study's decision O9 [5-active-management.md, section 5]).

## 6. Relation to the existing backlog and reads

This section states where R2 agrees with the prior reads and where it changes them.

Agrees:

- M-05 (CDC readiness) and M-06 (grant check) match DR-04, DR-05 and DR-12. The grant check now has a stronger form: a revoke that the router reads back (Q-03).
- M-26 (reconciliation with drift) matches DR-06 and DR-07. This read adds that the gate is zero at fence and that drift is a sync-time signal only.
- M-34 (service fence) and M-100 (fence template) match DR-01, DR-10 and DR-11. This read adds the legacy-side layer (DR-12, Q-03), which M-34 and M-100 do not cover.
- M-36 (durable reverse sync with fenced drain) matches DR-14, DR-16, DR-27. Its acceptance tests are the ones the reads support.
- M-38 (ID map) matches DR-18 and Q-02, and this read moves the storage choice to the entity's first event. M-38 says "written in the same transaction as the first write." The Akka event meets that wording.
- M-98 (idempotent consumer) matches DR-15.
- M-99 (reverse-sync sample) matches DR-16.
- M-102 (fence token and per-package lock) matches Q-03's token layer and DR-10. The reads support the token only as a checked value on the writer's side (K1), which M-102 does not say.

Changes:

- The backlog's acceptance test for M-36 says a mode flip is refused on non-zero diff. DR-06 requires zero at the fence, and the gate is a full comparison, not a sample. The test should name the comparison method.
- The backlog does not separate the new-side fence from the legacy-side fence. Q-03 requires both, and the legacy-side fence (database grants) is a new item. Its owner is the customer's operations team (inference).
- The prior study treats the event-sourced import (M-37) as a Later item with a feasibility check. This read finds no SDK source for event schema evolution or import (section 3.10). M-37 stays Later, and its feasibility check now has a named gap.
- The observability study's decision O4 (one action in flight, unknown outcome blocks the next) matches Vitess's timeout behaviour [V1] and DR-11. No change.

## 7. Gaps in this read

These gaps are open. Each names the source to read next.

- Azure Database Migration Service: continuous migration and validation behaviour (not read).
- Striim, Qlik Replicate and Precisely Connect: configuration guides for position, retention and verification. Only search excerpts were read.
- IBM InfoSphere Classic CDC and IIDR for z/OS: position semantics and restart behaviour (excerpts only).
- Vitess VDiff v2: whether a row changing during comparison is re-checked or reported; the `--limit` option. Read the VDiff reference at the current docs path, not the 404 path.
- Vitess SwitchTraffic reference page (404 on the attempted path).
- Oracle GoldenGate Automatic CDR: delete-update before-image rule (excerpt only).
- DBLog paper body: low and high watermark writes, handling of a row changed between select and log event, delete handling (abstract only).
- The 2026 Generalized DBLog paper: the contract it formalizes (excerpt only).
- LinkedIn Brooklin and Espresso papers: change capture consistency in full.
- Uber Schemaless and Docstore write-ups: the checksum method and the cutover procedure (excerpts only).
- Akka SDK `Migration.java` annotation and any event schema evolution docs (not found on the event-sourced entities page; the migration guide page was not read).
- Mainframe batch windows and VSAM/IMS reverse writes (not searched).
- Packed decimal and EBCDIC round-trip rules from the current IBM Language Reference (excerpts and third-party codecs only).
- Incident reports for reverse-replication failure during rollback, beyond the vendor postmortem excerpt [LT1, X], which was not read in full.

## 8. Sources

Accessed 2026-12-10 unless marked otherwise.

Read in full or near-full today:

- [V1] Vitess, MoveTables reference (SwitchTraffic, ReverseTraffic and Complete are described on this page). https://vitess.io/docs/reference/vreplication/movetables/
- [V2] Vitess, "Introducing VDiff V2," 2022-11-22. https://vitess.io/blog/2022-11-22-vdiff-v2
- [V3] Vitess, vtctldclient VDiff command index (v24.0). https://vitess.io/docs/24.0/reference/programs/vtctldclient/vtctldclient_vdiff/
- [PS1] PlanetScale, "Zero-downtime migrations at petabyte scale." https://planetscale.com/blog/zero-downtime-migrations-at-petabyte-scale
- [K1] Martin Kleppmann, "How to do distributed locking," 2016-02-08. https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html
- [DB1] Andreakis and Papapanagiotou, "DBLog: A Watermark Based Change-Data-Capture Framework," arXiv:2010.12597 (abstract page read; body not reached). https://arxiv.org/abs/2010.12597
- [DMS1] AWS, "Data validation for AWS DMS." https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html
- [GG1] Oracle, GoldenGate 21.3, "Manual Conflict Detection and Resolution." https://docs.oracle.com/en/middleware/goldengate/core/21.3/coredoc/administer-configure-conflict-detection-and-resolution.html
- [SP1] Google Cloud, Spanner, "Configure fallback to MySQL." https://docs.cloud.google.com/spanner/docs/mysql-configure-fallback?hl=en
- [CR1] Cockroach Labs, MOLT, "Phased Delta Migration with Failback." https://docs.cockroachlabs.com/docs/molt/phased-delta-failback-mysql
- [AK1] Akka, "How to migrate from CRUD to Event Sourcing." https://doc.akka.io/libraries/guide/how-to/from-crud-to-eventsourcing.html
- [AK2] Akka SDK, "Event Sourced Entities." https://doc.akka.io/sdk/event-sourced-entities.html
- [AX1] Axon Framework 5.3, "Upcaster Migration." https://docs.axoniq.io/axon-framework-reference/5.3/migration/paths/upcasters/
- [SC1] GitHub, Scientist README. https://github.com/github/scientist
- [WX1] Wix Engineering, "The Reactive Monolith: How to Move from CRUD to Event Sourcing." https://www.wix.engineering/post/the-reactive-monolith-how-to-move-from-crud-to-event-sourcing

Search excerpts only [X]:

- [DB2] Generalized DBLog, arXiv:2609.08160. https://arxiv.org/pdf/2609.08160
- [GG2] Oracle GoldenGate 21.3, Automatic Conflict Detection and Resolution. https://docs.oracle.com/en/middleware/goldengate/core/21.3/ggcab/automatic-conflict-detection-and-resolution.html
- [DZ1] Debezium, "Outbox Event Router" (reference page; search result cites the 2.4 path). https://debezium.io/documentation/reference/2.4/transformations/outbox-event-router.html
- [SP2] Google Cloud, "Configure cutover and fallback mechanisms." https://docs.cloud.google.com/spanner/docs/cutover-fallback-mechanisms
- [CR2] Cockroach Labs, MOLT Verify. https://www.cockroachlabs.com/docs/molt/molt-verify
- [CR3] Cockroach Labs, MOLT migration considerations, rollback plan. https://www.cockroachlabs.com/docs/molt/migration-considerations-rollback
- [PS2] PlanetScale, database imports. https://planetscale.com/docs/imports/database-imports
- [AK5] Akka, "Migrating Kalix services to Akka SDK." https://docs.kalix.io/reference/akka-migration.html
- [KU1] Kurrent, "A recipe for gradually migrating from CRUD to Event Sourcing." https://next.kurrent.io/blog/a-recipe-for-gradually-migrating-from-crud-to-event-sourcing/
- [UB1] Uber, "Mezzanine codebase data migration." https://eng.uber.com/mezzanine-codebase-data-migration/
- [UB2] Uber, "How Uber Migrated Financial Data from DynamoDB to Docstore." https://eng.uber.com/dynamodb-to-docstore-migration
- [LI1] LinkedIn Engineering, "Streaming Data Pipelines with Brooklin," 2017-10. https://engineering.linkedin.com/blog/2017/10/streaming-data-pipelines-with-brooklin
- [GD1] Google Cloud, Database Migration Service, known limitations (Oracle to PostgreSQL, PostgreSQL to AlloyDB, MySQL). https://docs.cloud.google.com/database-migration/docs/mysql/known-limitations
- [IBM1] IBM, Db2 for z/OS 10, "Reading complete log data (IFCID 0306)." https://www.ibm.com/support/knowledgecenter/en/SSEPEK_10.0.0/admin/src/tpc/db2z_readlogcomplete.html
- [IBM2] IBM Support, APAR PH54855 (IFCID 306 control information change in Db2 V12 and V13R1M0). https://www.ibm.com/support/pages/apar/PH54855
- [IBM3] IBM Support, APAR PH62156 (EBCDIC conversion fallback) and APAR PH38453 (IIDR up-convert after ALTER TABLE). https://www.ibm.com/support/pages/apar/PH62156 and https://www.ibm.com/support/pages/node/2716935
- [IBM4] IBM, Enterprise COBOL, "Formats for numeric data." https://www.ibm.com/docs/SS6SG3_6.2.0/pg/concepts/cpari09.html
- [IBM5] IBM Support, APAR PH29540 (sign nibble cleaning, ZONEDATA(MIG); NUMCHECK(ZON,PAC)). https://www.ibm.com/support/pages/apar/PH29540
- [LT1] LootLocker, database migration data loss postmortem (excerpt). https://lootlocker.com/blog/db-postmortem-data-loss-during-database-migration

Pages that did not load on 2026-12-10:

- https://vitess.io/docs/reference/vreplication/switchtraffic/ (404)
- https://vitess.io/docs/reference/vreplication/vdiff/ (404)
- https://www.cockroachlabs.com/docs/molt/phased-delta-failback-mysql (301 to docs.cockroachlabs.com; the target was read)
- https://martin.kleppmann.com/2015/05/27/logs-for-data-infrastructure.html (404 on the attempted read; the prior study read it on 2026-12-07 [S-16])
- https://doc.akka.io/sdk/consuming-producing.html (not re-read today; cited from the prior study)

Read in the prior studies (2026-12-07), cited here by their keys in those studies:

- [S-2] Stripe, "Online migrations at scale." https://stripe.com/blog/online-migrations
- [S-4] microservices.io, "Transactional outbox." https://microservices.io/patterns/data/transactional-outbox.html
- [S-7] AWS DMS, "Creating tasks for ongoing replication." https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
- [S-9] Debezium, PostgreSQL connector. https://debezium.io/documentation/reference/stable/connectors/postgresql.html
- [S-16] Kleppmann, "Using logs to build a solid data infrastructure." https://martin.kleppmann.com/2015/05/27/logs-for-data-infrastructure.html
- [S-17] Akka SDK, "Consuming and producing." https://doc.akka.io/sdk/consuming-producing.html
- [S-18] Akka SDK, "Views." https://doc.akka.io/sdk/views.html
- [S-19] Akka, "Delivery guarantees." https://doc.akka.io/concepts/delivery-guarantees.html
- [S-21] Ghostferry verifiers. https://shopify.github.io/ghostferry/main/verifiers.html
- [S-28] vista-akka, `cmd/strangler-proxy/main.go` (via the GitHub API). https://github.com/ahayden04/vista-akka
- [S-29] IBM, Enterprise COBOL for z/OS 6.3, "Variable-length tables." https://www.ibm.com/docs/en/SS6SG3_6.3.0/lr/ref/rlddevar.html
- [S-30] IBM, IMS 13.1, "The segment." https://www.ibm.com/docs/SSEPH2_13.1.0/com.ibm.ims13.doc.dag/ims_segment.htm
- Prior study files: `2026-12-migration-strategies/research/3-data-movement.md`, `5-rollback.md`, `0-akka-platform.md`, `backlog.md`; `2026-12-migration-observability/research/5-active-management.md`.
