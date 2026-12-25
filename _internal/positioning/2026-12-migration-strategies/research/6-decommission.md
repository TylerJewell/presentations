# Stage 6: Decommission

## 1. Summary

Decommission is the last stage of a capability's migration. It starts when the new system carries all traffic for the capability and ends when the old system's code, data, credentials and network paths are gone or archived under a defined retention rule. Most of the risk sits in three places: deciding that nothing still calls the old system, keeping the ability to answer audit questions after it is switched off, and disposing of data only when the retention schedule and any legal hold allow it. Teams usually fail at the first step, because a router shows zero traffic on the paths it knows about while batch jobs, reports, and integrations that bypass the router still read the old database. The second failure is an archive that nobody can open after the platform that wrote it is gone. The third is a system that stays on, because no one owns its retirement.

Specify can check some of this. It can gate a decommission on a no-traffic condition, graduated parity conditions that run against frozen fixtures, and sign-offs for archive verification and legal hold. It cannot observe the customer's old traffic, its batch schedules, its credentials, or its retention decisions. Those belong to the customer's operations, legal, and records teams, and the migration management service can only detect a subset of them. The customer also owns the final disposal decision.

Two facts from the brief bound the work. Specify does not hold a stage model today; the decommission states described here are proposals. Specify's existing `conditions graduate` and fixture commands are the nearest existing mechanisms, and they rewrite parity auditors to use frozen fixtures so the parity checks survive the original being switched off. Everything below marked "proposal" is not in Specify.

## 2. Techniques

### 2.1 Deciding a capability is done (the no-traffic exit)

**What it is.** A set of checks that show the old capability has no remaining callers, readers, writers, or scheduled dependents. The decision is usually a sign-off on evidence, not a single metric.

**When to use.** After the capability has run on the new system for an agreed period with no rollback and no open parity defects. Use it before any destructive step.

**When not to use it.** Do not treat a zero-traffic window as proof of no use. It proves only that the paths being measured carried nothing during the window. Quarter-end reports, annual regulatory filings, disaster-recovery drills, and yearly batch jobs fall outside a short window.

**Preconditions.**
- The new system is the system of record for the capability (the cutover stage has finished).
- A rollback path exists until the exit condition is met, and the rollback path itself has been tested.
- The old system's inventory exists: hosts, databases, schedulers, interfaces, reports, and named consumers.

**Last-caller detection.** Three independent sources, because each misses something:
- *Application and proxy logs.* The router, load balancer, or API gateway records the last request per route. This shows front-door callers only.
- *Database session and grant logs.* The old database records connection sessions, the accounts that connected, and the last statement time. Views such as `pg_stat_activity` (PostgreSQL), `sys.dm_exec_sessions` (SQL Server), and `v$session` (Oracle) show live sessions; audit logs and `pg_stat_statements` or equivalent show history if they are enabled. Accounts with read grants that never connect are not visible this way, so grants should be listed separately.
- *Network flows.* VPC flow logs, firewall logs, or NetFlow identify any host still opening connections to the old system's ports, including hosts that bypass the router. This is the only one of the three that sees callers outside the application.

**Dependency checks for batch jobs, reports, and downstream consumers.** Batch jobs and reports read the old database directly and often run on a schedule that a short window does not cover. The check is an inventory of scheduler entries (cron, enterprise schedulers such as Control-M or Autosys, or database agents) that reference the old hosts or schema, and a list of report recipients. Each item gets an owner and a disposition: moved, retired, or kept with a stated reason.

**Integrations that bypass the router.** Point-to-point file transfers, message queues with direct subscribers, and database links from other systems do not appear in router logs. They appear in network flows, in the old system's audit tables, and in the other system's configuration. Each one is a named consumer with an owner.

**Failure modes.**
- A quarterly or annual job runs after the window closes and fails on a missing table, or reads stale data from a cache that now receives no updates.
- A consumer reads from a replica or a CDC copy and keeps working after the primary is switched off, so the dependency is hidden until the replica is dropped.
- A service account still connects on a schedule that is not in the window.
- The window is measured on the wrong environment (for example, production traffic checked in a test environment).

**Evidence that it is working.** Zero callers in the last-caller sources for the agreed number of days; zero live sessions in database views at a sampled set of times; every scheduler entry and consumer dispositioned; the rollback path exercised in the last period.

**Real-world examples and sources.** See Section 7, sources S-1, S-2, S-3.

**Who does what.**
- *New system (Akka):* the new system emits its own request logs, so its side of the window can be measured. The migration service can read those logs.
- *Akka platform:* the router rules and route history, when the router is an Akka route (`akka_routes_get`, `akka_routes_list` exist in the Akka plugin; their history output is unverified for this use).
- *Customer operations:* the old system's logs, its database views, its scheduler, its network flow logs, the consumer list, and the sign-off.

### 2.2 Read-only legacy period

**What it is.** A period after cutover in which the old system stays running and answers reads but refuses writes. Writes are stopped at the database level (revoked grants, or the schema set to read-only) or at the application level. It keeps the old system available for audit questions and for reconciliation while the new system proves itself, and it removes the risk of split writes.

**When to use.** After cutover and before archive, for the length of the agreed observation period. It is also the state a capability enters when a reverse-sync or rollback window has closed.

**When not to use.** Do not leave a system read-only indefinitely. A read-only system still consumes licence, hardware, and staff time, and it keeps the zombie risk in Section 2.6 open. Give it an end date in the plan.

**Preconditions.** Writes to the old system are stopped at a single point (grant revocation or a fence), and any process that writes on a schedule is disabled first. The fence is the same mechanism the rollback stage uses, so the two stages share a control.

**Failure modes.** A scheduled job or a manual fix writes to the system after the fence, and the change is lost or splits the data. A reporting tool that writes temp tables fails in a way that looks like a regression.

**Evidence.** Write attempts recorded by the database (denied grants or errors) at zero for the period; reads still succeeding for the consumers in the inventory; parity checks against the new system running on the period's data.

**Examples.** The reference implementation (vista-akka, see the brief) keeps the old VistA system available through a fenced rollback path, which is a read-write version of this state. Read-only legacy periods are common in core banking and insurance migrations, but the public sources I found do not describe specific bank timelines, so none are cited here.

### 2.3 Archive and retire

**What it is.** Moving the data a capability produced, plus the records needed to read and explain it, into an archive that outlives the old system; then removing the old system's compute, storage, and access.

**Archive formats.** The archive must be readable without the old software. Options with different trade-offs:
- *Open text formats with a schema description.* CSV, JSON lines, or Parquet with a data dictionary. Readable with common tools; loses types and some relationships unless the dictionary records them.
- *Database dumps in a standard engine.* Readable if the same engine version is kept or restored later. Risk: the engine goes out of support.
- *Vendor archive formats* (for example, the SAP ILM retention warehouse, which stores archived objects in a read-only format; see S-3). Readable only through that vendor's tooling.
- *Document or image renderings* of reports and statements, plus the underlying data. Required where the regulator accepts renderings as the record.

**Archive verification.** A checksum manifest written at archive time, a read-back test that opens a sample of records through the archive reader, and a reconciliation of record counts and control totals against the old system. SAP's guidance calls for an audit and chain-of-custody report after archiving that shows source and target are consistent (S-3).

**Retention schedules.** Each data set gets a retention period, a trigger (for example, date of last activity, end of contract, or date of account closure), a regulatory basis, and a disposal action. The schedule is set by legal and records staff, not by engineering. It should be recorded before the archive is created.

**Legal hold.** A hold suspends disposal for records that are subject to litigation, investigation, or an e-discovery request. The hold check must run before the final backup is scheduled and before any disposal job is enabled. Holds are placed by legal, and the archive system must enforce them (for example, a retention lock that prevents deletion). S-2 and S-3 describe this sequence.

**E-discovery.** Electronic discovery requires that the records can be searched, exported with metadata, and produced in a defensible form. After decommission, the archive is the only source for these requests. The archive therefore needs a search or export path that someone has tested.

**Regulated-industry rules.** The rules below are the ones I checked during this research. Each one states a duty on the customer, not on Akka. The customer's records team confirms the applicable period.

- *SEC Rule 17a-4 (broker-dealers).* The 2022 amendments let a broker-dealer meet the electronic recordkeeping requirement either with WORM storage or with an audit-trail system. The audit trail must keep a complete, timestamped log of modifications and deletions and must allow an original record to be recreated (S-4). Firms may use different approaches for different record sets. Binding text is at 17 CFR 240.17a-4(f) and (j); this research read summaries, not the rule text.
- *FINRA.* FINRA's own summary of the 17a-4 amendments is in the research set (S-5). The retention periods FINRA sets for specific record types were not checked.
- *HIPAA.* The HIPAA six-year rule in 45 CFR 164.316(b)(2)(i) covers Security Rule compliance documentation (policies, risk analyses, training records), not medical records. Medical record retention is set by state law, which often runs seven to ten years or longer for minors. Medicare hospital rules at 42 CFR 482.24 require at least five years after discharge, per secondary sources (S-6). The six-year rule and the state periods should both be checked against current eCFR text and the state statute before use.
- *GDPR erasure versus retention.* Article 17 gives a right to erasure. Article 17(3) disclaims that duty where processing is needed for a legal obligation, for the establishment or defence of legal claims, and for other listed grounds. Article 89(1) allows a refusal for archiving or research purposes only where erasure would make those purposes impossible or seriously impair them (S-7). The search did not find how regulators apply these when a retention law and an erasure request conflict. The customer's data protection officer decides each case, and the archive's design must allow a record-level erasure or a documented exception.
- *NARA (US federal records).* NARA's General Records Schedule 3.2 covers information system security records (for example, cybersecurity logs, which are temporary and destroyed at 30 months unless business needs require longer). GRS 3.2 does not cover the system's data or content; the content needs a system-specific schedule. NARA recommends that a transfer of a system to NARA cite that system's own disposition authority rather than a GRS item (S-8). Agencies add local periods on top of GRS items through their own manuals.

**Destroy defensibly.** Disposal runs only on records whose retention has expired and that have no legal hold. Backups and copies in other systems are in scope. The disposal action is logged. SAP's retention warehouse applies this rule by transferring archived data, applying retention rules, and destroying only expired data with no hold (S-3). S-2 notes that records left in forgotten backups are a compliance gap.

**Failure modes.**
- The archive is written in a format whose reader is no longer installed, and no one tests it until an audit.
- Retention periods are applied from the wrong trigger date (for example, from the migration date instead of the last activity date).
- A legal hold is placed on the old system but not on the archive or on backups.
- Disposal runs on a backup set that contains a held record.

**Evidence.** Checksum manifest verified; read-back sample passed; control totals reconciled; retention schedule approved by legal and records; hold register checked on the disposal date; destruction certificate written for each disposal batch.

**Examples.** S-2 and S-3 (Microsoft, SAP, OpenText guidance). The SAP ILM retention warehouse is the clearest published example of the archive-then-destroy sequence.

### 2.4 Preserving the ability to answer audit questions after shutdown

**What it is.** After the old system is switched off, the customer still needs to answer "what did the old system return for this request in 2026" or "was the new system's output the same as the old one". This section covers the mechanisms that keep those answers available.

**Frozen fixtures.** Record the old system's request and response pairs for a representative set of inputs while it is still running, and store them with the archive. Specify's `traffic` probe records fixtures; `akka specify fixtures freeze` freezes a set; `akka specify fixtures replay <set> --against <url>` replays it against a system (brief, "What Specify has today"). A frozen set answers questions about past behaviour without the old system.

**Graduated parity checks.** `akka specify conditions graduate` rewrites parity auditors to use frozen fixtures so they survive the original being switched off (brief). The graduation is a one-way step in the design. The backlog below proposes that graduation also carries a stage and a retention period, so that the parity evidence has a defined end.

**Answering audit questions.** An audit question about the old system needs three things: the frozen fixture or archived record, the version and configuration of the old system at the time, and the comparison result. The version and configuration are often lost at shutdown. A decommission checklist should capture them in the archive: software version, schema version, configuration files, and the list of enabled features.

**Failure modes.** A fixture set is frozen from a test environment rather than production. The fixture set does not cover the inputs an auditor asks about (the sample reflects only common cases). A replay depends on an external service that is also decommissioned.

**Evidence.** The fixture set's coverage against the inventory of requests; a replay run against the new system with the expected diff rate; the archive holds the version record.

### 2.5 Licence and cost savings tracking

**What it is.** A ledger that maps each old-system cost line (software licence, support contract, hardware, hosting, data centre space, backup, and staff time) to the decommission step that removes it, and records the date the cost actually stops.

**Why it matters.** Decommission is often the only stage where the programme's savings appear. A licence that is still billed after the last user has left is the most common gap. Vendor licence terms often bill for the full term once the contract is signed, so a shutdown date does not stop the invoice.

**Evidence.** Each line has an end date from the vendor contract, a shutdown step that removes the cost, and a check (an invoice that stops, or a cancelled contract) after the date.

**Who does it.** The customer's finance and procurement. The migration service can hold the ledger and show each line's status against its step.

**Examples.** Public sources on this were not checked in this research.

### 2.6 Security decommission

**What it is.** Removing the ways the old system can be reached and the identities it uses. A decommissioned system with live credentials, open firewall rules, or an unexpired certificate is still an attack surface.

**Items to remove, in order.**
1. Scheduled jobs and their service accounts.
2. Application and database service accounts. Revoke grants first, then disable the account, then delete it after the retention period for the audit log has run. Deleting the account first removes the audit attribution for past activity.
3. Firewall and security group rules, and VPN or private link routes to the old network.
4. DNS records and load balancer pool members that point to the old system.
5. Certificates and keys: revoke, then remove from trust stores; keep the public part where the archive needs signature verification.
6. Secrets in configuration stores and CI systems.
7. Backups of the old system: dispose of them under the retention schedule, not by default.

**Detection.** Each item has a query or probe that the migration service can run (Section 3).

**Failure modes.** A certificate is removed from the trust store while a consumer still validates signatures on archived data. An account is deleted before its audit trail is exported. A DNS record is removed while a cached client still uses it, which fails silently for a time.

### 2.7 Zombie systems

**What they are.** Systems that stay running after the capability they served has moved. They persist because no owner is responsible for retiring them, not because anything calls them.

**Why they persist.** Sources in S-9 to S-12 give these reasons:
- Fear of losing access to data. S-10 identifies this as the largest barrier to switching off a legacy system, and recommends retiring the application and keeping the data accessible.
- Change is treated as a risk. Teams avoid the work of removal because it can break something unknown.
- The system still earns revenue or serves a small consumer. O'Reilly's chapter on zombie systems makes this point (S-11).
- Regulated retention. Healthcare organizations often keep records far longer than required, and the keeping becomes the reason to keep the system (S-11).
- Process gaps. Decommission tasks are deferred and then forgotten, especially where no inventory tool tracks what is still in use (S-10, S-12).
- Ownership gaps. Gartner's research abstract finds that replacement projects often fail to remove the old application, which leaves continuing costs and a bloated portfolio. Its recommendation is to separate replacement from decommissioning and to assign an owner for the retirement (S-13).

**What detects them.** A stale-capability report: each system with an owner, the date of its last meaningful request, its last write, its cost, and its open decommission item. A system with no request for N days and no open item is a zombie candidate. The report is a proposal here; the inputs come from the last-caller sources in Section 2.1.

**Mitigation.** Read the archive, not the live system, for historical questions. Put a retirement date and owner on each system at the time it becomes read-only. Escalate a system that passes its retirement date.

### 2.8 Decommission as an explicit programme phase

**What it is.** A named phase with its own budget, owner, exit criteria, and sign-offs, separate from the replacement project. It exists because the replacement project closes when the new system goes live, and decommission work is then unfunded.

**Where it is explicit.** Government and healthcare programmes commonly write decommission into the contract or the business case. I did not verify specific programmes in the research set; the Microsoft Cloud Adoption Framework (S-1) treats decommission as a required step of a migration, and the Gartner abstract (S-13) argues for a separate owner. Named government programme examples were not checked.

**Implication for the plan.** The Specify plan's delivery phases each carry a Rollback field, and a modernization plan must name the cutover (brief). A decommission phase would add the same kind of field for the end of the old system: the exit condition, the retention schedule reference, and the owner of the archive.

## 3. Readiness signals for the migration management service

The service detects these signals when it can reach the relevant system. Where it cannot, the state is "not observable" and the service reports not ready for that item, with the reason. The table lists each signal, how the service could detect it, and what counts as ready.

| Prerequisite | How to detect | Ready when | Notes |
|---|---|---|---|
| Router shows zero traffic on old routes | Query the router or gateway access logs for the last request per route; use Akka route history where the router is an Akka route (`akka_routes_get`) | No request in N days (N set per capability; default proposed as 30) | Front-door callers only. |
| No direct callers bypassing the router | Query VPC or firewall flow logs for connections to the old system's ports and hosts | No flow from a source outside the expected list for N days | Requires flow logging to be enabled in advance. |
| Old database has no live sessions | `pg_stat_activity` (PostgreSQL), `sys.dm_exec_sessions` (SQL Server), `v$session` (Oracle), sampled at intervals | Zero non-system sessions across the window | A single sample proves little; sample on a schedule. |
| Old database has no recent reads by any account | Audit log, `pg_stat_statements` or equivalent, DB-level audit | Zero reads by accounts on the consumer list for N days | Depends on auditing being enabled. |
| Scheduled jobs disabled | Query the scheduler's API or table for entries that reference the old hosts or schema | All entries disabled or dispositioned | Enterprise schedulers differ; the probe is customer-specific. |
| Writes stopped (fence in place) | Database write-denied errors or grant check; for application fences, the fence status endpoint if one exists | Grant for write revoked; no write attempts succeed | Grant query: `has_table_privilege` (PostgreSQL) or equivalent. |
| Service accounts revoked | Query the identity provider or directory for the account's enabled state and last sign-in | Disabled, with last sign-in older than the window | Deleting the account before export loses attribution. |
| Credentials and keys revoked | Secrets store and KMS listings; certificate inventory | Revoked or removed; archive verification keys retained | Keep archive signing keys. |
| Firewall rules removed | Query cloud network configuration for rules that reference the old subnets | No rule references the old system | Check peered networks. |
| DNS records removed | Resolve the old names from several resolvers | NXDOMAIN or pointing to the new system, for longer than the record TTL | Cached clients can still resolve after removal. |
| Load balancer pool empty | Query the load balancer for the old pool's members and health | Zero members, or members all draining | |
| Archive verified | Read the archive's checksum manifest; run a sampled read-back | Manifest matches; sampled read-back passed | Runs only when an archive exists. |
| Legal hold reviewed | Hold register entry for each data set, dated | Register checked on the disposal date and recorded | Register is owned by legal; the service reads it. |
| Retention schedule approved | Schedule record with approver and date | Approved for every data set in the archive | |
| Cost lines stopped | Invoice or contract status from the finance system | Each line marked stopped with a date | Usually not automated. |

Cloud network and identity queries depend on the customer's cloud. The probes are external programs that speak the existing probe contract (stdin/stdout JSON), so a customer can write the cloud-specific parts.

## 4. Stage states and transitions

These states are a proposal for the per-capability lifecycle. Specify has no decommission stages today.

| State | Meaning | Entry criteria | Exit criteria |
|---|---|---|---|
| draining | New requests go to the new system; the old system still takes requests that were in flight or that arrive through a path not yet moved | Cutover complete (new system is system of record) | Remaining callers in the last-caller sources are zero for N days, or each remaining caller has a dispositioned move date |
| read-only | Old system answers reads only; writes are fenced | Draining exit met; writes fenced; scheduled writers disabled | Observation period ends; archive started |
| archived | Data and records are in the archive; archive verified; retention schedule and hold check recorded | Archive created; checksum manifest verified; sampled read-back passed; retention schedule approved; hold check recorded | Disposal decision signed off; security decommission started |
| retired | Compute, storage, credentials, and network paths for the old system are removed; disposal done under the schedule | Security items removed (Section 2.6); disposal of non-archived copies done; cost lines stopped | Terminal. The archive and its evidence remain under the retention schedule |

Transitions run in one direction, except that read-only can return to draining if a rollback is opened before the observation period ends. Retired is terminal. A return from archived to read-only is not supported: restoring from archive is a new migration.

## 5. Backlog candidates

Each item has an id, title, where it lands, problem, proposal, acceptance criteria, dependencies, and size. Landings use the brief's list. "Migration service" means the service described in the brief. Items marked "proposal" do not exist in Specify.

**S6-01. Last-caller exit condition: zero-traffic window.**
- Lands: migration service (reads logs); exit-condition definition in akka/ai-marketplace plugin.
- Problem: a zero-traffic window is measured on paths the router knows, and the router's logs are not wired to any exit condition.
- Proposal: a probe that takes a route list and a window length, reads the router's last-request log, and returns pass only when every route in the list has zero requests in the window. Declare it as a graduated exit condition for the read-only stage.
- Acceptance: the probe returns fail on a fixture log with a request inside the window and pass on a log with none; the condition blocks `conform` READY_TO_SHIP until it passes.
- Depends on: S6-05 (exit-condition kind for logs).
- Size: S.

**S6-02. Last-caller detection from network flows.**
- Lands: migration service.
- Problem: callers that bypass the router are not visible to route logs.
- Proposal: an adapter per cloud that reads flow logs for the old system's address ranges and returns the set of source addresses seen in the window. The inventory of expected sources is an input; unexpected sources fail the check.
- Acceptance: the adapter returns the source set from a recorded flow-log sample; an unexpected source produces a named finding.
- Depends on: customer enables flow logging.
- Size: M.

**S6-03. Graduated parity conditions carry a stage and a retention period.**
- Lands: akka/cli (`akka specify conditions graduate`).
- Problem: graduated parity conditions have no defined end and no stated retention, so the evidence has no owner after the original is off.
- Proposal: `conditions graduate` records the stage it applies to and a retention period on each graduated condition, shown by `conform`.
- Acceptance: a graduated condition shows its stage and retention in the conform manifest; a condition past its retention date is reported.
- Depends on: none.
- Size: S.

**S6-04. Archive verification exit condition.**
- Lands: akka/ai-marketplace plugin (exit-condition kind), with checks run by the customer's command.
- Problem: archive verification is a manual step that leaves no record that `conform` can read.
- Proposal: an exit-condition kind that passes when a checksum manifest matches the archive contents and a sampled read-back passes. The sample and the reader are customer-supplied programs.
- Acceptance: the condition fails when a single byte changes in a fixture archive; passes on the unchanged archive.
- Depends on: none.
- Size: S.

**S6-05. Sign-off exit condition for legal hold review.**
- Lands: akka/ai-marketplace plugin (uses existing `attest` and `signoff`).
- Problem: disposal can run without a hold check on record.
- Proposal: a sign-off exit condition on the disposal step that requires a named approver and a date, and that fails if the hold register entry is older than the disposal date.
- Acceptance: disposal step reports NOT_READY when no sign-off exists; READY_TO_SHIP after an attested sign-off.
- Depends on: none.
- Size: S.

**S6-06. Retention schedule declared in the plan.**
- Lands: akka/ai-marketplace plugin (plan template).
- Problem: plans do not state how long each data set must be kept, so the archive has no rule to apply.
- Proposal: each data set in a decommission phase declares its retention period, trigger, regulatory basis, and approver. The plan review gate checks that each data set has all four.
- Acceptance: a plan with a missing retention basis fails the review gate; a complete plan passes.
- Depends on: none.
- Size: M.

**S6-07. Fixture set records the old system's version and configuration.**
- Lands: akka/cli (fixtures freeze).
- Problem: frozen fixtures record requests and responses without the version of the old system that produced them, so an audit question cannot be placed in time.
- Proposal: `fixtures freeze` writes a metadata file with the old system's version, configuration hash, and capture time, supplied by the probe or the operator.
- Acceptance: freeze output includes the metadata; replay refuses a set with no metadata.
- Depends on: none.
- Size: S.

**S6-08. Service account and credential revocation check.**
- Lands: migration service.
- Problem: credentials for the old system remain enabled after the capability has moved.
- Proposal: a readiness check that queries the identity provider and secrets store for accounts and keys named in the inventory, and reports any still enabled or last used inside the window.
- Acceptance: a test directory with one enabled account reports NOT_READY; with all revoked, reports ready.
- Depends on: S6-02 (inventory of accounts).
- Size: S.

**S6-09. Scheduled-job dependency inventory.**
- Lands: migration service.
- Problem: batch jobs that read the old database are not listed when the window is set.
- Proposal: an inventory step that reads the customer's scheduler definitions and lists each entry that references the old hosts or schema, with an owner and a disposition. The check is not ready while any entry has no disposition.
- Acceptance: a fixture scheduler export with one undispositioned job reports NOT_READY.
- Depends on: customer scheduler export.
- Size: M.

**S6-10. Decommission states in the plan phases.**
- Lands: akka/ai-marketplace plugin (plan template).
- Problem: the plan has a Rollback field per phase but no field for the end of the old system.
- Proposal: a plan phase for decommission carries the state (draining, read-only, archived, retired), the exit criteria from Section 4, and the owner of the archive.
- Acceptance: a modernization plan without a decommission phase fails the cutover-plan review gate.
- Depends on: S6-06.
- Size: S.

**S6-11. Licence and cost savings ledger.**
- Lands: migration service.
- Problem: cost lines for the old system are not tied to the decommission step that stops them.
- Proposal: a ledger of cost lines, each with the step that stops it, the contract end date, and a stopped date entered by finance. The service shows the open lines per phase.
- Acceptance: a ledger with one open line past its contract end reports NOT_READY for the retired state.
- Depends on: none.
- Size: S.

**S6-12. Stale-capability report for zombie detection.**
- Lands: migration service.
- Problem: systems that have no meaningful traffic and no open decommission item are not listed.
- Proposal: a monthly report of each old system with its owner, last meaningful request, last write, cost, and decommission state, flagging any system with no request for N days and no open item.
- Acceptance: a fixture inventory with one stale system and no item flags exactly that system.
- Depends on: S6-02, S6-11.
- Size: M.

Total: 12 backlog candidates (S6-01 to S6-12).

## 6. Open questions for Tyler

1. Is N (the window length) set per capability by the customer, or is one default used across the programme? The default proposed here is 30 days, which is an assumption.
2. Should the migration service read the customer's legal hold register directly, or only record a sign-off? S6-05 assumes sign-off only.

## 7. Sources

Every entry below is either a search-result excerpt I read during this research or a document the brief already cites. Excerpts were not read in full; the notes say where a claim rests on a secondary source.

- **S-1.** Microsoft Azure Cloud Adoption Framework, "Decommission source workload" (learn.microsoft.com/da-dk/azure/cloud-adoption-framework/migrate/decommission-source-workload). Read as a search excerpt. Supports: classify data before shutdown with legal and compliance; decommission as a required migration step.
- **S-2.** Corporate Compliance Insights, "Questions to ask before a legacy system goes dark" (corporatecomplianceinsights.com/questions-ask-before-legacy-system-goes-dark/). Read as a search excerpt. Supports: legal hold check before the final backup; forgotten backups as a compliance gap; retrieval procedures tested before decommissioning.
- **S-3.** SAP Help, "Using ILM Retention Warehouse for System Decommissioning" (help.sap.com/saphelp_SNC700_ehp01/helpdata/en/29/5cb0bdba784096bef0f3fe53924f9f/content.htm), and SAP blog "System decommissioning with SAP ILM" (blogs.sap.com/2020/01/15/system-decommissioning-with-sap-ilm/). Read as search excerpts. Supports: read-only archive format; audit and chain-of-custody report after archiving; destroy only expired data with no hold.
- **S-4.** SEC, "Amendments to electronic recordkeeping requirements for broker-dealers" (sec.gov/investment/amendments-electronic-recordkeeping-requirements-broker-dealers); Federal Register, Vol. 87 No. 212 (govinfo.gov/content/pkg/FR-2022-11-03/html/2022-22670.htm). Read as search excerpts. Supports: WORM or audit-trail alternative; audit trail content; mixed approaches per record set. The binding text is 17 CFR 240.17a-4 and was not read.
- **S-5.** FINRA, "Rule 17a-4 amendments" (finra.org/sites/default/files/2022-12/rule-17a-4-amendments.pdf). Listed as a search result; not read.
- **S-6.** 45 CFR 164.316 (law.cornell.edu/cfr/text/45/164.316) and HIPAA secondary sources (censinet.com, hipaajournal.com). Read as search excerpts; the CFR text itself was not returned in full. Supports: six-year rule covers compliance documentation; state law sets medical record periods; 42 CFR 482.24 five-year rule stated by a secondary source only (unverified).
- **S-7.** GDPR Article 17 and Article 89 text (legislation.gov.uk/eur/2016/679/article/17). Read as search excerpt. Supports: Article 17(1) and (3) grounds; Article 89(1) archiving exception. No source on regulator practice for retention conflicts was found.
- **S-8.** NARA, General Records Schedule 3.2 (archives.gov/files/records-mgmt/grs/grs03-2.docx) and NARA GRS 3.2 FAQs (archives.gov/records-mgmt/grs/faqs-for-grs-3-2). Read as search excerpts; DOE and HUD adaptations noted. The current revision was not confirmed.
- **S-9.** SAP Insider, "Managing legacy data in a cloud-first world" (sapinsider.org/media-awareness-blog/managing-legacy-data-in-a-cloud-first-world/). Read as search excerpt. Supports: fear of losing data access as the main barrier.
- **S-10.** InfoWorld, "Zombie apps return from the grave" (infoworld.com/article/2273618/zombie-apps-return-from-the-grave.html). Listed as a search result; not read.
- **S-11.** O'Reilly, "The Software Architect Elevator," chapter 12 (oreilly.com/library/view/the-software-architect/9781492077534/ch12.html). Read as search excerpt. Supports: revenue keeps legacy systems alive; healthcare over-retention.
- **S-12.** CIO.com, "Change management: are zombies sucking the life out of your data center" (cio.com/article/284215/change-management-are-zombies-sucking-the-life-out-of-your-data-center.html). Read as search excerpt. Supports: deferred decommission tasks forgotten without an IT management tool.
- **S-13.** Gartner, research abstract (gartner.com/en/documents/7028798). Read as search excerpt. Supports: replacement projects often fail to remove the old application; separate replacement from decommissioning; an owner for retirement.
- **S-14.** Enterprise Integration Patterns, "Zombies" (enterpriseintegrationpatterns.com/ramblings/89_zombies.html). Listed; not read. Cited only for the idea that change is seen as risk; the excerpt was read.
- **S-15.** Brief, `C:/Users/tyler/competition/_internal/positioning/2026-12-migration-strategies/research/_brief.md`. Source for Specify's current probes, fixtures, `conditions graduate`, exit conditions, plan Rollback field, and the vista-akka reference.
- **S-16.** Akka plugin tool names (`akka_routes_get`, `akka_routes_list`) from the tool listing in this session. Not verified against route history output.

Not checked: specific government or healthcare programme decommission plans; the FINRA retention periods; the EDPB position on retention versus erasure; the cloud-specific APIs named in Section 3 (their exact field names and retention windows need a check against each cloud's current docs before a probe is written).
