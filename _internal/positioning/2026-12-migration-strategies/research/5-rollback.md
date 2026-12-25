# Stage 5: Rollback

Research for the migration-strategy study. Shared brief: `_internal/positioning/2026-12-migration-strategies/research/_brief.md`.

## 1. Summary

Rollback moves traffic and authority back from the new system to the old one. It is safe only when the old system has missed no writes. Once the new system has accepted writes the old system has not seen, a plain route flip loses or forks data, and the fenced drain with reverse sync is the required path. The reference implementation (vista-akka) has this path for three VistA packages, and its code shows four gaps that a production design must close: a failed drain releases the fence and returns the package to CUTOVER, the mode flips even when the post-rollback diff is not zero, the mode map is in memory and resets to LEGACY on restart, and in-flight writes are not drained before the authoritative read. Public incident reports (TSB 2018, GitLab 2017, Atlassian 2022, CrowdStrike 2024, Knight Capital 2012) show that rollback fails most often for three reasons: the backup or fallback was never tested, a change made the old version unable to read new data, or a fix was pushed to everything at once with no staged ring. Specify can build the fence, the reverse-sync workflow, and a rollback ship target, and can check them with a drill run on a copy and a TLA+ model check. The customer's operations team owns the old system's write path, its backups, and the decision to fail back. The migration management service should track rollback as a per-capability state with its own readiness checks, and it should refuse a route flip whose preconditions are not evidenced.

## 2. Techniques

### 2.1 Route flip (traffic returns to the old system)

**What it is.** The router or load balancer sends traffic for a capability back to the old system. The new system stops receiving requests for that capability.

**When to use.** Use it only when the old system has missed no writes since cutover. The condition is measurable: every write accepted by the new system since cutover has either been reverse-synced to the old system or the capability accepted no writes at all. Reads-only capabilities with no new-system writes can flip at any time.

**Preconditions.**
- The old system is up, reachable from the router, and its write path works (see 2.4 and section 3).
- Reverse-sync lag for the capability is zero, or the capability has had zero new-system writes since cutover.
- Routing change is reversible in seconds. DNS-based flips need a TTL short enough to meet the rollback time budget. Check the TTL before cutover, not during rollback.

**Failure modes.**
- Split writes. Clients with cached DNS, long-lived connections, or sticky sessions keep reaching the new system after the flip. Both systems accept writes for the same records.
- Silent divergence. The flip succeeds, the old system answers, and records written to the new system after cutover are absent from the old system. Parity checks on the old system then report clean because they never see the new records.
- Dependent services keep the new endpoint in configuration (see 2.7).

**Evidence that it is working.** Zero requests on the new system's route for the capability after the flip, measured at the router. Zero new-system writes for the capability after the flip (write counter on the new system). Old-system error rate and latency within the pre-cutover baseline.

**Real-world examples.** Route-level rollback is the standard in progressive delivery. The Google SRE workbook chapter on canarying (see Sources) states the rollback response as "pause and roll back the deployment, or perhaps contact a human to help troubleshoot the issue." It applies to a stateless change, where a flip carries no data. The data case is covered in 2.2.

**Where it lives.** The route change is in the router (the Akka platform route, or the customer's load balancer or DNS). The decision and the precondition check live in the migration management service. The old system's readiness is the customer's operations team's responsibility.

### 2.2 Fenced drain with reverse sync

**What it is.** Before the flip, the new system stops accepting writes for the capability (the fence). Every record the new system accepted and the old system lacks is replayed into the old system (reverse sync). Only then does the route return to the old system. The reference implementation calls this `ROLLBACK_FENCE`.

**When to use.** Use it whenever the new system has accepted writes the old system has not received. For a capability that took writes in CUTOVER, this is the only safe rollback path.

**Reference implementation (vista-akka, read from source).** `cmd/strangler-proxy/main.go`, function `handlePackageRollback` (line 631), runs these steps:
1. Set `rollbackFence[pkg] = true` and the mode to `ROLLBACK_FENCE`. Writes to `/akka/api/clinical/<resource>` for that package return HTTP 503 `ROLLBACK_FENCE_ACTIVE`.
2. Read the authoritative Akka panel for the site and optional patient (DFN).
3. Take a fresh snapshot of the old system (`getSiteSnapshot(site, true)`).
4. For each Akka record whose IEN is absent from the old snapshot, replay it into the old system's FileMan globals and cross-references. Records already present count as `already_present`, so a second run writes nothing.
5. Invalidate the cache, take a second snapshot, and diff the old system's resource against the Akka payload.
6. Set the mode to the target (`SHADOW` or `LEGACY`) and clear the fence. The response reports `zero_diff_verified`.

The access control is on the rollback endpoint: `POST /api/modes/<pkg>/rollback` calls `verifyStranglerJWT(r, "STRANGLER_OPERATOR")`.

The drill (`cmd/rollback-drill/main.go`) checks that an unauthenticated call returns 401 and a clinician-role call returns 403. It then flips GMRA, GMRV and OR to CUTOVER, writes three test records to Akka, confirms they are absent from the old system, runs the rollback, runs it a second time to confirm zero new writes and zero duplicates, and checks the old system's global and cross-reference directly. The result is in `docs/data/rollback_drill_report.json` (run 2026-12-05): three of three packages passed, with `double_replay_new_writes: 0` for each.

**Limits found in the code.** These are properties of the reference implementation, not of the approach. A production design must close each one.

1. **Failure releases the fence in the wrong state.** A deferred function (line 673) resets the mode to `prevMode` when the mode is still `ROLLBACK_FENCE`. On an error during replay the handler returns 502 and the defer restores CUTOVER. Writes then resume to Akka while the old system is only partly replayed. The model does not cover this path (see 2.2 model gaps). Required fix: a failed drain stays fenced, or moves to an explicit `ROLLBACK_FAILED` state that accepts no writes.
2. **The mode flips when the diff is not zero.** The response reports `zero_diff_verified` and `post_rollback_diff_count`, but the code sets `pkgModes[pkg] = targetMode` regardless of their values. Required fix: flip only when the post-rollback diff is zero, or record the non-zero diff and require an operator decision.
3. **No drain of in-flight writes.** The fence is set, then the authoritative read happens. The fence check is applied at request admission. A write admitted just before the fence and committed after the read is absent from the replay. Required fix: wait for in-flight writes to finish (a barrier) before the read, or read after a commit fence on the Akka side.
4. **The fence covers one path.** The check in `main.go` applies to `POST /akka/api/clinical/<resource>` only. Any other write path (other routes, direct database access, another interface) is not fenced by this code. Required fix: enforce the fence at the data layer or in every write route.
5. **Mode state is in memory.** `pkgModes` is initialised to LEGACY for every package at process start (lines 52 to 61). A proxy restart during CUTOVER returns every package to LEGACY, and the new system's accepted writes are then no longer the source of truth. Required fix: persist the mode and the fence in a store that survives a restart, and refuse to start in a mode that disagrees with the stored state.
6. **Idempotency keys on IEN.** Replay dedupes by IEN (`existing[rec.IEN]`). This assumes an Akka-created record carries the IEN the old system will use. Two systems that each allocate IENs for the same resource can collide. Required fix: a mapping table from new-system IDs to old-system IDs, with a collision check at write time.
7. **Replay is not atomic.** Records are replayed one at a time. A failure after some records leaves a partial replay (see limit 1).
8. **Scope.** The fenced rollback accepts only GMRA, GMRV and OR (line 634). The other packages with modes (DG, MPIF, LR, PSO, TIU) have no rollback path in this code.
9. **Drill on live data.** The drill wrote test records into the live `va-east` container using reserved IENs (9811 to 9813). A design check should run the same drill on a copy of the old system (see section 5, check).

**Model gaps (`formal/StranglerCutover.tla`).** The TLA+ model has a fence step (`EnterRollbackFence`), a drain step (`DrainWriteToVista`), and a completion step (`CompleteFencedRollback`), and it has a negative control (`UnfencedRollbackBug`, config `StranglerCutover_UnfencedBug.cfg`). Its invariants are `NoLostCommittedWrite`, `NoSplitBrainPrimary` and `RollbackRestoresZeroDiff`. The model does not cover:
- A drain that fails partway (the limit 1 path). `CompleteFencedRollback` is only reachable from a full drain, so the model never explores a failed drain returning to CUTOVER.
- Writes in flight when the fence is raised (writes are single atomic steps, so limit 3 is outside the model).
- Restart of the proxy and loss of in-memory mode (limit 5).
- Writes that bypass the proxy (limit 4).
A proof about the model does not cover these. The README's claim that the protocol is "machine-checked" applies to the model only, and the report says so (proofs cover the model, not the Go proxy).

**Evidence that it is working.** Post-rollback diff zero for the capability's resource, per patient and per site. Second drain writes zero records. Old-system writes accepted after the flip equal the writes the new system accepted before the fence, after reverse sync. Fence duration in seconds.

**Real-world example.** The reference drill above is the only public example found that runs a fenced rollback with a diff and an idempotency check. No public post-mortem found in this research describes a fenced drain of this kind.

**Where it lives.** The fence and drain are new-system code (in Akka, or in a proxy in front of it, as in the reference). The reverse-sync workflow is new-system code. The old system's write interface and its replay acceptance are customer-owned (the old system must accept the replayed record). The decision to trigger is a person with the right role.

### 2.3 Point-in-time restore (PITR)

**What it is.** The old or new database is restored to a chosen time from backups plus logs. The restore creates a new database instance. It does not overwrite the source.

**When to use.** Use it when data was corrupted or deleted and no other copy holds the good data. It is a recovery method, not a rollback of a traffic change, and it does not preserve writes made after the restore point.

**Preconditions.**
- Backup retention covers the target time.
- Log shipping is current. For AWS RDS, transaction logs upload to S3 about every five minutes, and `LatestRestorableTime` is the newest point available (AWS RDS PITR documentation, read).
- A restore has been timed on a copy. The time to a usable database is not the time to a complete one: storage initialisation continues after the instance is available (same source).

**Data loss.** Every write between the restore point and the incident is lost unless it is replayed from another source. With five-minute log uploads, the loss window is at least the lag between the newest log and the incident. When the new system has taken writes since cutover, a PITR restore of the old system discards them. The reverse sync in 2.2 is the only way to keep them.

**Real-world examples.**
- GitLab, 31 January 2017 (read from the GitLab post-mortem). An engineer ran a delete on the primary database instead of the secondary, removing about 300 GB. The post-mortem found that the `pg_dump` backup had failed for an unknown period because the client version (9.2) did not match the server (9.6) and the failure alert was rejected by DMARC. Disk snapshots were not enabled on the database servers. The LVM snapshots were not built for disaster recovery. Nobody owned the backup procedure, so nobody tested it. Recovery used the LVM snapshot taken about six hours earlier. Changes between about 17:20 and 23:30 UTC were lost. The lesson for this study: a backup that has never been restored is not evidence of a backup.
- Atlassian, April 2022 (read from the Atlassian engineering update). A script ran the wrong execution mode and the wrong ID list and permanently deleted some cloud sites, including about 400 customers. Atlassian kept immutable backups for 30 days and can restore one customer or a small group. Restoring a large group into the live environment was not automated, so each site was restored by hand. All customers were restored by 18 April, about two weeks after the start. Restoration of one site took four to five elapsed days, done in batches of up to 60 tenants.

**Evidence that it is working.** Time from decision to usable restored database, measured in a drill. Row counts and checksums of restored tables against a known point. The count of writes lost, measured by reconciling the restored database against the event or audit log.

**Where it lives.** Backups and PITR are customer infrastructure. The migration service reads the backup status and the latest restorable time (see section 3). Specify's role is to require the drill as an exit condition.

### 2.4 Roll forward and fix forward

**What it is.** Instead of returning to the old system, the team applies a fix on the new system (or a compensating change) and keeps the new system authoritative.

**When to use.** Use it when the defect is narrow, the fix can be tested on a copy in the time budget, and the old system cannot take the writes the new system has accepted. It is the only option when the old system is already decommissioned or cannot accept the writes.

**Preconditions.**
- The fix is staged through the same rings as any change (see 2.6 and 2.8).
- Data written during the defect is repaired by a tested script, not by a manual edit.

**Failure modes.** A fix that changes the data format makes the earlier code unable to read new records, so a later rollback fails (see 2.5). A fix shipped to all users at once repeats CrowdStrike's failure (2.8).

**Evidence.** Defect rate and error budget back inside the SLO after the fix (see 2.9). Repair script results reconciled against the audit log.

**Real-world example.** Google's release-engineering material (SRE book, read by the agent: only a passage on rebuilding at the same revision as the original build, and the cherry-pick practice) describes fixing production by cherry-picking onto the released revision. The passage is short and does not cover data repair. Claims beyond that are unverified.

**Where it lives.** The fix is a normal change in the new system. Specify's `/akka:ship` runs organization-declared ship steps after a dry run and a yes (brief, verified). A fix ship is a forward ship, not a rollback ship.

### 2.5 Keeping the old system warm until decommission

**What it is.** The old system stays deployed, patched to the level its consumers need, reachable from the router, and able to accept writes, until decommission (stage 6). "Warm" means it can take the traffic back within the rollback time budget. "Current" means it has the reverse-synced data and can be written to.

**When to use.** Always, for every capability, until decommission. The cost is the old system's running cost and its security exposure. The design choice is to accept that cost for the rollback window.

**Preconditions.**
- The old system's write path is tested on a schedule (not only at cutover).
- Old-system credentials, certificates and network paths are renewed. An expired certificate on the old system turns a rollback into an outage.
- The old system's schema and code can read the records the new system has written. This is the protocol-compatibility rule in 2.5 below.

**Failure modes.**
- Warm but stale. The old system is up, but its reverse-sync lag has grown. The route flip succeeds and the old system is missing a day of writes.
- Warm but unwritable. The database account used by the reverse sync lost a grant during a security change.
- Warm but out of date. A patch on the old system was never applied to the new system's compatibility matrix.

**Evidence.** Reverse-sync lag (seconds). Last successful write probe on the old system (timestamp). Days since the last rollback drill. Certificate expiry. Old-system version against the version list in the compatibility record.

**Real-world example.** No public source read in this research describes keeping an old system warm for a rollback window. The GitLab 2017 case (section 2.3) shows the opposite risk: the standby's data had been wiped during a rebuild, so it held no usable copy. The TSB review (section 2.17) is the only other public case considered, and its text was not obtained.

**Where it lives.** The old system is customer infrastructure. The migration service detects its state (section 3). Specify can own the reverse-sync test (section 5).

### 2.6 Partial rollback of one capability, with others cut over

**What it is.** One capability returns to the old system while other capabilities stay on the new system. The per-capability model in the brief makes this possible in principle.

**When to use.** When one capability has a defect and the others are healthy. The risk is the dependency between capabilities.

**Dependency effects.**
- A capability that reads another capability's data (for example, an order that reads a patient record) can break when the other capability returns to the old system and its writes stop.
- A write that spans two capabilities (a saga, see 2.11) can be half cut over. If capability A rolls back while B has committed a write that depends on A, the two systems disagree.
- Shared tables across capabilities. The fence is per package in the reference (`rollbackFence[pkg]`). A shared table written by two packages is fenced only for the package whose handler runs.

**Preconditions.** A dependency graph for the capabilities (the reference has 3,348 dependency edges in its estate analysis, per its README; the graph itself was not read). A rule that a capability rolls back only with the capabilities that depend on it, or after they are fenced.

**Failure modes.** Rolling back a leaf capability while its consumers are still on the new system, which breaks them. Rolling back a root capability and leaving consumers on the new system, which feeds them stale data.

**Evidence.** Each consumer's error rate after the partial rollback. The dependency graph check passes before the rollback starts.

**Where it lives.** The dependency graph is new-system and migration-service data. The migration service enforces the rule (a capability cannot roll back while a dependent is in CUTOVER without a fence on that dependent).

### 2.7 Rollback of schema changes: expand, migrate, contract

**What it is.** A schema change is made in three steps. Expand adds the new shape next to the old one. Migrate moves the readers and writers to the new shape. Contract removes the old shape once nothing uses it (Martin Fowler, "Parallel Change", read).

**When to use.** Any change that a rollback might reach. The phase boundaries are the rollback points.

**Rollback at each phase.**
- After expand, reverting the code is safe. The old shape is still there.
- During migrate, reverting is safe only if the old readers still work with data written in the new shape. Data written only in the new shape is then invisible to them.
- After contract, the old shape is gone. Reverting to code that needs it is not safe without a restore.

Fowler's article warns that skipping contract can leave a system "in a worse state than you started." It does not give a rollback procedure for each phase. The rule in this study is: the contract step is the point of no return for that schema change, and it requires an exit condition.

**Stronger form (AWS Builders' Library, read).** AWS recommends splitting a risky change into two steps that are each safe to roll back. Make readers accept the new format while writers keep the old one, then switch writers. The article's words: "While each of the two phases is safe for rolling back, we can't roll back both changes." Its rule is that a rollback-unsafe change is divided into two changes. It also recommends a bake time between the two steps, usually a few days, and a backfill before old read support is removed.

**Failure modes.** A serializer that drops unknown fields makes the old code erase the new field on write. AWS states the common version of this as: serializers should allow unknown attributes and preserve them on write. A protocol change (new format, new timing) is the most common cause of a failed rollback (AWS, read).

**Evidence.** Zero records in the old shape after backfill, before contract. A rollback drill run with the previous code version against data written by the new code.

**Where it lives.** The expand, migrate and contract steps are new-system change steps. Specify can gate contract on an exit condition (section 5). The old system's schema is customer-owned if the old system is a database the customer operates.

### 2.8 Feature flags

**What it is.** A flag selects code paths at runtime. Turning the flag off returns behaviour to the old path without a deployment.

**When to use.** For behaviour changes inside the new system. A flag is not a rollback for data: a flag that sends writes to the new store stops new writes, but the data already written stays.

**Preconditions.** The flag's off state is tested. Both paths read and write the same data shape (the rule in 2.7). A flag owner and a removal date are recorded.

**Failure modes.**
- A flag that was never off in a test. The old path has rotted.
- A flag that controls reads but not writes. Turning it off returns reads to the old store while writes still go to the new store.
- Flag state that differs between servers or between the router and the service.

**Evidence.** Flag state per instance (read from each service, not from the config store). Old-path test pass rate.

**Real-world example.** Fowler's "Feature Toggles" (not fetched in this research; unverified here). The CrowdStrike RCA (2.10) shows that a content update that bypasses the normal rings cannot be stopped by a flag that does not exist for that content.

**Where it lives.** The flag service is new-system or platform infrastructure. The migration service can read each flag's state as readiness evidence.

### 2.9 Blue-green and canary

**Blue-green.** Two full environments; traffic moves all at once. Rollback is a switch back. The old environment must stay warm (2.5). Blue-green rolls back cleanly only when the environments do not share writable state. For a migration, the two environments do share state (the same records), so blue-green is a route flip with the data rules of 2.1 and 2.2.

**Canary.** A small population (5% in the Google example) receives the new version for a set duration. A metric is compared between canary and control. Google's canarying chapter (read) states the requirements: the metric must show problems in the service; changes in the metric must be attributable to the canary; metric intervals must fit the canary duration; one canary at a time. "If the error rate of the canary metric is too far from the control error rate, this signals the canary deployment is 'bad.'" The response is to "pause and roll back the deployment, or perhaps contact a human." The chapter's release principle is "Deployments should be performed by computers, not humans." It does not say the rollback must be automatic.

**Failure modes.**
- Canary population that cannot show the failure. A cohort without the rare data shape (for example a patient with a particular record type) passes the canary and fails in production.
- Canary on stateful writes. A canary that writes to the new store and is rolled back leaves records there, so the canary is not reversible in the way a stateless canary is.
- Compare the wrong metric. Error rate is green while data is wrong.

**Evidence.** Canary-to-control comparison for error rate, latency and a data-parity metric (diff count between old and new for the canary cohort).

**Real-world example.** Google SRE workbook on canarying (read; see above). CrowdStrike's 2024 RCA (2.10) describes a ring-based promotion where a template instance passes each ring before wider deployment, and is rolled back if a problem is detected.

**Where it lives.** The canary split is a route setting (platform route in Akka, or the customer's router). The canary analysis is a migration-service function. Specify's role is the exit condition that the canary metric is defined and collected.

### 2.10 Staged rollout as a rollback lesson: CrowdStrike, 2024

A content update to the Falcon sensor (Channel File 291) crashed Windows hosts in July 2024. CrowdStrike's root cause analysis (dated 6 August 2024, read as search excerpts, not the full PDF) reports: the template type defined 21 input fields and the integration code supplied 20; a runtime array bounds check was missing; and a validator logic error let the file reach the interpreter. The RCA's fix is a staged deployment with canary and rings, promotion to wider rings only after a pass, and the ability to roll back a ring. The lesson for migration rollback: content that reaches every host at once has no tested route back. In a migration, the equivalent is a data-shape change that reaches every record at once.

### 2.11 Compensations and sagas: when rollback is not possible

**What it is.** A saga is a sequence of local transactions across services. A failed step is undone by compensating transactions the developer writes (microservices.io, read). The page states that "a developer must design compensating transactions that explicitly undo changes made earlier in a saga," and that sagas lack the isolation of ACID transactions.

**Irreversibility.** A compensation undoes the database state. It does not undo an external effect. The microservices.io page does not cover external effects; the points below are this study's analysis, not a cited source.
- A payment sent to a processor is reversed by a refund, which is a second payment with its own fee and its own record. The customer sees two events.
- A message sent to a person (email, SMS, notification) cannot be recalled.
- A prescription or a clinical order sent to a pharmacy or lab is acted on by a third party. A compensating "cancel" arrives after the event may have happened.
- A regulatory submission, a statement or a filing has a legal status once made.

For each external effect, the design records one of: idempotent with a key (a retry does not repeat it), compensable (a defined reversal exists and is tested), or irreversible (it is gated by an approval before it is sent, and the new system does not send it until the old system has confirmed it can stop the same effect). Rollback is complete only for compensable effects. For irreversible effects, the rollback plan is to stop new effects at the fence and to name the already-sent ones for a human decision.

**Failure modes.** A compensation that runs twice (no idempotency key). A compensation that runs before the original effect reached the external party (order of events). Two systems both sending the same external effect during a split-brain window.

**Evidence.** Count of external effects sent by the new system since cutover, by type. Count of compensations run and their outcome.

**Where it lives.** Compensations and external-effect ledgers are new-system code. The external effect's reversal is partly on the external party's systems. The customer owns the business decision on irreversible effects.

### 2.12 Rollback triggers: automatic or a person deciding

Three kinds of trigger are in use.

**SLO burn (automatic alert, human action).** Google's alerting chapter (read) defines burn rate as the speed relative to the SLO. A burn rate of 1 uses the whole budget by the end of the window. For a 99.9% SLO over 30 days, the table is: page at burn rate 14.4 over 1 hour (2% of budget) with a 5-minute short window; page at burn rate 6 over 6 hours (5% of budget) with a 30-minute short window; ticket at burn rate 1 over 3 days (10% of budget) with a 6-hour short window. A page is an urgent notification. A ticket is handled the next working day.

**Error budget policy (human decision).** Google's error budget policy (read) says that when the budget for the preceding four weeks is exhausted, the team "halt[s] all changes and releases other than P0 issues or security fixes until the service is back within its SLO." The policy does not name a person who makes routine halt decisions, and it does not mention automation. It escalates disagreements to the CTO. The policy is the source for the rule that a rollback freeze follows a budget exhaustion.

**Canary analysis failure (automatic, bounded).** The canary chapter (read) describes automatically reacting to the HTTP error rate by version. This is appropriate for the route flip of a stateless change.

**Design rule for a migration.** An automatic rollback is allowed only for the route flip when both conditions hold: the old system is warm and writable (checked within the window in section 3), and the new system has accepted no writes for the capability since cutover, or the reverse-sync lag for the capability is zero. Every other rollback is a person's decision, because it involves the fence, the drain, or data that the old system has not seen. This rule is a proposal of this study; no public source sets it.

### 2.13 Rollback drills and game days

**What it is.** A drill runs a rollback on a copy of the system, with known data, and checks the outcome against an exit condition. A game day runs a failure scenario with the people who will respond.

**Frequency.** The research did not find a public source with a set frequency for rollback drills. Google's SRE book chapter on testing for reliability (read) covers stress tests and chaos-style tests, and it says "simply rerunning such tests after a code change doesn't definitively prove that the observed fault is fixed." No frequency is cited from it. Proposal: run the full drill on a copy before each cutover of a capability, and once per quarter for each live capability, and after any change to the proxy, the router, the reverse-sync code or the old system's version. The reference drill is the template for the first.

**Exit condition (proposal).** The drill passes when: the rollback completes within the time budget on a copy; post-rollback diff is zero; a second run writes zero records; no record written by the new system during the drill is absent from the old system; the old system's write path is verified after the drill.

**Evidence.** Drill report with timestamps, counts and the diff. The drill's date, which feeds the readiness check in section 3.

**Real-world note.** The reference drill ran on a live container, not a copy (see 2.2, limit 9). That is the reason a copy-based drill is a design requirement here.

### 2.14 Runbooks

**What it is.** A written procedure for each rollback type: route flip, fenced drain, PITR restore, fix-forward, and partial rollback. Each runbook names the trigger, the role that may start it, the steps, the checks after each step, the stop conditions, and the owner for each step.

**What the runbook must say.** Who may start it (the role). What evidence must be present before the first step (the readiness state in section 3). The point at which the operator stops and calls the incident lead. How to tell that the rollback has failed, and what the state is then (for example ROLLBACK_FAILED, see section 4).

**Real-world note.** Atlassian's update (read) names the cause of a long recovery: restore into the live environment was manual, and each site was handled by hand. A runbook that assumes a scripted restore that does not exist adds hours. The lesson is to test the runbook's first step on a copy.

### 2.15 Communication and incident handling

**What it is.** The rollback is an incident with a declared lead, a timeline, and a status to the people who depend on the system.

**What the source material supports.** The Google SRE book's incident chapters were not read in this research, so no specific guidance is cited from them here. The public post-mortems read in this study show what goes wrong: GitLab's post-mortem, published live during the incident, reports that the backup alert was lost to DMARC and that nobody owned the procedure (read). Atlassian's update gives restoration status by batch and date (read). These are the reasons for a named owner of the backup procedure and for a status page with times.

**Requirements (proposal).** A named incident lead for each rollback. A status update at fixed intervals, recorded with times. A written decision record for any rollback that changes the authoritative system (who decided, on what evidence, with what data loss accepted). The post-mortem names the rollback state transitions and the evidence for each.

### 2.16 Knight Capital (2012) and deployment without a rollback path

The SEC press release (16 October 2013, read) reports that on 1 August 2012, Knight's order router sent over 4 million orders while trying to fill 212 customer orders, and that the firm lost more than $460 million. The release says Knight incorrectly deployed new code to the router in late July 2012 and that the firm "did not have adequate controls and procedures for code deployment and testing." The release does not describe the number of servers or any rollback attempt. Press reporting (search excerpts from The Register and others, not verified against the SEC order text, which could not be read) describes deployment to some servers and not others, and reversion attempts that made the incident worse. Those reports are unverified here. The SEC finding is what this study uses: rollback was not designed in, and the deployment could not be verified as complete.

### 2.17 TSB (2018) and a single-event cutover

The Slaughter and May review of TSB's April 2018 migration was published on 19 November 2019 (press coverage, search excerpt). Press coverage reports that TSB and its IT provider tested the new system offline and not in a live environment, and that the review questioned whether a largely single-event migration was the right approach. The agent did not obtain the review text (the Slaughter and May page fetched contained only the notice; the TSB link returned 404 at the time). No rollback statement from the review is cited. The lesson stated in press coverage is the one this study uses: a big-bang cutover with offline-only testing leaves no tested route back.

---

## 3. Readiness signals for the migration management service

Each signal answers: is rollback for this capability possible right now, and with what data loss.

| Prerequisite | How to detect | Ready when |
|---|---|---|
| Old system still writable (write path) | Read-only check first: query grants on the old database for the reverse-sync account (for example `has_table_privilege` on the target tables, or the old system's equivalent). Then a write probe to a reserved probe record in a test partition, behind approval, where the write path cannot be checked otherwise. | Grants present and the probe write round-trips, and the probe's timestamp is within N days (N set per capability, proposal: 7 days). |
| Reverse-sync path tested within N days | Read the drill report for the capability (the record written by the rollback drill in 2.13). | A passing drill on a copy is dated within N days, and the drill ran against the current versions of the new system, the proxy and the old system. |
| Reverse-sync lag | Compare the newest new-system write timestamp (or sequence number) for the capability with the newest reverse-synced record on the old system. | Lag is zero, or the capability has had zero new-system writes since cutover. |
| Backup recent | For managed databases, the backup service's latest restorable time (AWS RDS: `LatestRestorableTime`). For self-managed, the newest backup manifest and its verified restore date. | Latest restorable time is within the stated RPO (proposal: 5 minutes for a capability in CUTOVER). |
| Backup restore tested | Last successful restore drill on a copy, from the drill record. | Restore drill dated within N days (proposal: 30 days). |
| Old system's route and load balancer target | Query the router's target group or DNS. Health check on the old endpoint. | Old target registered and healthy. |
| DNS TTL meets the rollback time budget | `dig` (or the DNS API) for the record's TTL. | TTL at or below the budget for the flip. |
| Certificates on the old system | Read the certificate expiry on the old endpoint (TLS handshake probe). | At least N days until expiry (proposal: 14). |
| Fence supported by the proxy or router | Health endpoint reports fence and mode state, and persists them (see section 2.2 limit 5). | Reports fence capability and the persisted mode matches the migration service's record. |
| Dependency graph consistent | Migration service compares the graph with the modes of dependent capabilities. | No dependent capability is in CUTOVER without the fence rule in 2.6. |
| Freeze window | Calendar or change-freeze service (customer-owned). | Freeze window not active, or the rollback is marked as an emergency. |
| External effects inventory | Ledger of external effects sent by the new system for the capability, by type. | Each external effect type is marked compensable, idempotent or irreversible (2.11). Irreversible types are listed. |

The overall answer: a capability is "ready to roll back" only when every row marked required is ready. The service reports each row with its evidence and its timestamp.

Where the customer must supply the answer (old system, backups, DNS, certificates, freeze windows), the service detects by reading the customer's system through a read-only account the customer grants. The service does not hold write credentials for the old system except for the probe write, and that probe is behind approval.

---

## 4. Stage states and transitions (rollback contributes to the per-capability lifecycle)

States added or used by this stage. The full lifecycle is defined across stages; these are the rollback-related states.

| State | Entry | Exit | Old system authoritative? | New system accepts writes? |
|---|---|---|---|---|
| `CUTOVER` | Readiness for cutover green, route moved to the new system. | Rollback started (`FENCING`), or decommission approved. | No | Yes |
| `ROLLBACK_READY` (derived, not stored) | CUTOVER with rollback preconditions green in section 3. | Any precondition turns red. | No | Yes |
| `FENCING` | Operator starts rollback on a capability. | Fence active (writes refused), drain starts. | No | No |
| `DRAINING` | Fence active. | Reverse sync complete and diff zero (`ROLLED_BACK`), or failure (`ROLLBACK_FAILED`). | No | No |
| `ROLLED_BACK` | Drain complete, diff zero, route on the old system, mode persisted. | Re-cutover (back to `CUTOVER` after a new readiness check), or decommission. | Yes | No |
| `ROLLBACK_FAILED` | Drain error or non-zero diff at completion. | Operator decision: retry drain, or roll forward (`CUTOVER` with a fix), or restore (2.3). | Unclear: treat as no | No |
| `FIXING_FORWARD` | Operator decision to keep the new system with a fix. | Fix ship complete and readiness green (`CUTOVER`). | No | Yes |
| `ROUTE_RESTORED_UNSYNCED` (avoid) | Route flipped without a drain. Only allowed by the automatic rule in 2.12 when the capability had zero new writes. | Reverse sync completes. | Yes, but missing writes if any | No |

**Entry and exit criteria, for each transition.**
- `CUTOVER` to `FENCING`: an operator with the rollback role starts the rollback for one capability. The request carries a reason and the incident reference. The migration service records the time.
- `FENCING` to `DRAINING`: fence acknowledged by the router and the proxy. Each in-flight write has finished (the barrier in 2.2 limit 3). The fence state is persisted.
- `DRAINING` to `ROLLED_BACK`: every new-system record for the capability is present in the old system (count and per-record check by IEN or the mapped ID). Post-drain diff is zero. Route moved. Mode persisted.
- `DRAINING` to `ROLLBACK_FAILED`: any replay error, any non-zero diff at completion, or the timeout in the runbook. The fence stays active (the reference releases it; see 2.2 limit 1).
- `ROLLED_BACK` to `CUTOVER` (re-cutover): a new readiness check passes, including a drill dated after the rollback.

## 5. Backlog candidates

Each item names where it lands. Items marked "proposal" are not verified Akka features. Current Specify facts come from the brief (verified 2026-12-07).

**S5-01. Rollback ship target in `/akka:ship`.**
- Lands: akka/ai-marketplace plugin (ship target declaration) and Akka platform (ship steps).
- Problem: `/akka:ship` runs review or release targets. It has no rollback target with a dry run and an approval for a rollback step.
- Proposal: a `rollback` ship target that the organization declares with its steps (for example, set the mode, flip the route). It follows the existing dry run, then `--execute` after a yes. It requires the preconditions in section 3 to be evidenced before the dry run starts.
- Acceptance: a rollback ship run refuses to execute when any required readiness row is not green; the run record names the actor and the evidence.
- Depends on: S5-03, S5-05.
- Size: M.

**S5-02. Fence and drain as a generated template for the new system.**
- Lands: akka/cli (generator) or a template in the akka-sdk; runs on the Akka platform.
- Problem: the reference fence has seven limits (2.2). Each team that builds a fenced drain will re-derive them.
- Proposal: a template for a fence and drain in an Akka service: persisted per-capability mode and fence, a write barrier, a drain that stays fenced on failure, a flip only on zero diff, and a per-record ID mapping table.
- Acceptance: the template passes a test that kills the process mid-drain and restarts it with the fence still active; a test that raises a write during the drain and sees it refused; a test that a non-zero diff does not flip the mode.
- Depends on: none for the template; S5-04 for its check.
- Size: L.

**S5-03. Reverse-sync workflow.**
- Lands: Akka platform (Akka workflow component) with the migration service reading its status.
- Problem: no Akka or Specify feature replays new-system writes into an old system idempotently and reports lag.
- Proposal: a durable workflow that reads new-system writes for a capability after a cursor, writes them to the old system through a customer-provided adapter, records the cursor, and reports lag. Replay is keyed by the mapped ID, so a second run writes nothing.
- Acceptance: a run on a copy with 1,000 synthetic writes ends with zero missing records and zero duplicates; killing the workflow mid-run and restarting it produces the same end state; lag is reported per capability.
- Depends on: S5-02 (ID mapping).
- Size: L.

**S5-04. Rollback drill exit condition.**
- Lands: akka/ai-marketplace plugin (exit-condition library) as a command check.
- Problem: a drill that passes on a live system (the reference) cannot be run safely by a team on production data.
- Proposal: a built-in exit condition that runs the rollback on a copy: forward cutover to the copy, write a known set of synthetic records, run the fenced rollback, check zero diff and zero new writes on a second run, and report the drill date. Record the drill as evidence for the readiness check.
- Acceptance: the condition fails when the copy is not isolated (a configured guard checks the target is a copy); passes on the reference data set; records a dated result.
- Depends on: S5-03 for the reverse-sync step, or a stub that uses the reference proxy.
- Size: M.

**S5-05. Readiness check for the old system's write path.**
- Lands: migration service.
- Problem: a rollback depends on the old system accepting writes, which Specify cannot see.
- Proposal: read-only grant checks, plus a probe write to a reserved record behind approval, with the timestamp of the last successful probe.
- Acceptance: the check reports red when the grant is removed in a test environment; it reports green after the grant is restored; the probe write is refused without approval.
- Depends on: none.
- Size: M.

**S5-06. Backup and restore-drill readiness check.**
- Lands: migration service.
- Problem: the GitLab 2017 case shows a backup that was not tested and whose failure went unnoticed.
- Proposal: read the latest restorable time from the backup service (for managed databases) or the newest backup manifest, and the date of the last successful restore drill. Report both against the RPO and the restore-drill age.
- Acceptance: the check turns red when the newest backup is older than the RPO, and when the last restore drill is older than the configured age.
- Depends on: none.
- Size: S.

**S5-07. Rollback state machine in the migration service.**
- Lands: migration service.
- Problem: the states in section 4 are not represented anywhere.
- Proposal: states FENCING, DRAINING, ROLLED_BACK, ROLLBACK_FAILED, FIXING_FORWARD with the transitions and criteria in section 4, persisted per capability, and an audit record for each transition.
- Acceptance: a transition that skips a state is refused; ROLLBACK_FAILED keeps writes refused; the audit record names the actor, the time and the evidence.
- Depends on: S5-08.
- Size: M.

**S5-08. Per-capability rollback role and approval.**
- Lands: migration service (controls) and local console (approval view).
- Problem: no control says who may start a rollback for a capability.
- Proposal: a role that may start a rollback per capability; a second approver for any rollback that moves authority from a system that has accepted writes; an automatic route flip only under the rule in 2.12.
- Acceptance: a user without the role is refused; a rollback with new-system writes and no reverse-sync completion requires two distinct approvers; the automatic route flip runs only when the zero-writes or zero-lag condition holds, and it is refused otherwise.
- Depends on: S5-07.
- Size: M.

**S5-09. Mode persistence and restart safety.**
- Lands: Akka platform (entity state) for the new system; migration service for the record.
- Problem: the reference holds mode in memory and resets it on restart.
- Proposal: the mode and the fence are event-sourced state of the capability, read at startup; a service refuses to route traffic to the old system when the persisted mode says CUTOVER.
- Acceptance: a restart during CUTOVER keeps the mode; a restart during FENCING resumes the drain or stays fenced.
- Depends on: S5-02.
- Size: S.

**S5-10. External-effect ledger and compensation register.**
- Lands: Akka platform (workflow or entity) with the migration service reading the inventory.
- Problem: rollback cannot be planned without knowing which effects the new system has sent.
- Proposal: a ledger of external effects (payments, messages, prescriptions, filings) with a type of compensable, idempotent or irreversible, and a compensation register for the compensable ones.
- Acceptance: each effect type has a type value; a send of an irreversible type requires an approval recorded before the send; the ledger count matches the external party's count in a test.
- Depends on: none.
- Size: M.

**S5-11. Canary analysis for the route split with a data-parity metric.**
- Lands: migration service.
- Problem: canary analysis on error rate alone passes a data-wrong change.
- Proposal: a canary comparison that includes the diff count between old and new for the canary cohort, with the attribution and interval rules from the Google canarying chapter.
- Acceptance: a test with a planted data divergence in the canary cohort is reported red; the canary population is recorded with its size and duration.
- Depends on: S5-07.
- Size: M.

**S5-12. Expand and contract gate for schema changes.**
- Lands: akka/ai-marketplace plugin (exit condition) and Akka SDK documentation.
- Problem: the contract step is irreversible for the old shape and has no gate.
- Proposal: a built-in exit condition that the old shape has no readers and no records (count zero after backfill) before a contract change ships; and a rollback drill run with the previous code version against data written by the new code.
- Acceptance: the condition fails while a record in the old shape exists; passes after backfill; the drill runs on a copy.
- Depends on: S5-04.
- Size: S.

**S5-13. Rollback runbook generator.**
- Lands: akka/ai-marketplace plugin (template in the plan's rollback field).
- Problem: `/akka:plan` requires a Rollback field per delivery phase and a cutover-plan gate, but has no template for the steps.
- Proposal: a runbook template per rollback type (2.14) that the plan's rollback field links to, with the trigger, role, preconditions, steps, stop conditions and owners.
- Acceptance: the plan's cutover-plan gate fails when a capability's rollback field has no runbook link; the runbook lists a named owner for each step.
- Depends on: S5-07.
- Size: S.

**S5-14. Drill cadence record.**
- Lands: migration service.
- Problem: no record of when each capability was last drilled.
- Proposal: the date and result of each rollback drill per capability, with the code versions, and a warning when the age exceeds the configured interval (proposal: 90 days, and after any proxy or router change).
- Acceptance: a drill older than the interval shows amber; a drill with a version mismatch shows red.
- Depends on: S5-04.
- Size: S.

**S5-15. Formal model extension (rollback failure path).**
- Lands: Specify check (exit condition, TLC run).
- Problem: the reference model does not cover a failed drain, in-flight writes, proxy restart, or writes that bypass the proxy (2.2 model gaps).
- Proposal: extend `StranglerCutover.tla` with a failed drain (fence stays), an in-flight write step before the fence, a restart step that resets volatile state, and a bypass write. Add invariants that a failed drain keeps writes refused and that a restart does not change the mode.
- Acceptance: TLC passes the extended model with the production config, and fails on a negative-control config that lets the mode flip on a failed drain.
- Depends on: none.
- Size: M.

**Count:** 15 backlog candidates (S5-01 to S5-15).

---

## 6. How Specify builds, checks, and what the customer owns

**Specify builds** (design and build time):
- The fence, the drain and the reverse-sync workflow, as code in the new system (S5-02, S5-03, S5-09). The reference proxy is one example. These are proposals; no Akka feature for them is verified.
- The rollback ship target for `/akka:ship` (S5-01), with its dry run and approval, as proposed.
- The runbook link in the plan's rollback field (S5-13).

**Specify checks** (exit conditions proved before release):
- The rollback drill on a copy (S5-04), with a dated result.
- The expand and contract gate (S5-12).
- The formal model check (S5-15), by running TLC on the model with the production config and a negative control. The reference model and its negative control are a working example of the check, and they show that the check runs in CI.
- Existing mechanisms: attest, signoff and waive exist, and `conform` returns READY_TO_SHIP or NOT_READY (brief, verified). A rollback drill is an exit condition like any other, and `conform` can gate on it.

**Specify, through the Akka platform, carries out the new system's side** after a person agrees: the route change inside the Akka platform's routes, the mode change in the new system, and the reverse-sync workflow's runs. Each is a ship step that runs after the dry run and a yes.

**The customer's operations team owns:**
- The old system's write path, its grants, its availability and its patching.
- Backups and the restore drill on the old system's data.
- DNS and load balancer changes that sit outside the Akka platform.
- Certificates on the old system.
- Freeze windows.
- The decision to fail back and the incident response.
- Final decommission (stage 6).
Specify records these as sign-off or attestation exit conditions. The migration management service detects the readiness of each (section 3).

---

## 7. Sources

Read in this research (fetched or read via `gh api`):

- https://github.com/ahayden04/vista-akka (repository; files read via `gh api`): `cmd/strangler-proxy/main.go` (functions `main`, `handlePackageRollback`, line references as above); `cmd/rollback-drill/main.go`; `formal/StranglerCutover.tla`; `formal/StranglerCutover.cfg`; `formal/StranglerCutover_UnfencedBug.cfg` (named, not read in full); `formal/VistaAkkaSafety.lean` (header and first theorems read); `docs/data/rollback_drill_report.json`; `README.md`.
- https://sre.google/workbook/canarying-releases/ : canary detectability, population and duration, rollback response, automation statement.
- https://sre.google/sre-book/release-engineering/ : only the rollback mention and the cherry-pick passage (partial read).
- https://sre.google/workbook/error-budget-policy/ : budget exhaustion halt, escalation to CTO, no automation.
- https://sre.google/workbook/alerting-on-slos/ : burn rate definition and multi-window table.
- https://sre.google/sre-book/testing-reliability/ : stress tests, statistical tests, rerun caveat. No DiRT passage found in the fetched text.
- https://builder.aws.com/content/3F04j2yRAAMBuPSPs50xwXZqg01/ensuring-rollback-safety-during-deployments : AWS Builders' Library rollback safety (reached by redirect from the aws.amazon.com URL).
- https://stripe.com/blog/online-migrations : four phases (dual write, read path change, write path change, removing old data); no rollback statement in the post.
- https://martinfowler.com/bliki/ParallelChange.html : expand, migrate, contract; warning about skipping contract.
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html : PITR creates a new instance; log upload every 5 minutes; `LatestRestorableTime`.
- https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/ : GitLab 2017 database incident; backup and snapshot status; restore method; lost window.
- https://www.atlassian.com/engineering/april-2022-outage-update : Atlassian April 2022 cloud deletion; restore durations; batch restore.
- https://microservices.io/patterns/data/saga.html : saga pattern and compensating transactions; no coverage of irreversible external effects.
- https://www.sec.gov/news/press-release/2013-222 : Knight Capital, 16 October 2013; August 2012 incident; deployment and testing controls.

Found by search and read as search excerpts only (not fetched in full):
- https://crowdstrike.com/wp-content/uploads/2024/08/Executive-Summary_Root-Cause-Analysis_Channel-File-291.pdf and https://crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf : CrowdStrike RCA, Channel File 291; ring-based deployment. The full PDF was not read.
- https://www.itpro.com/business-strategy/digital-transformation/354155/tsbs-it-disaster-pinned-on-big-bang-approach-to : press account of the TSB review (offline-only testing, single-event cutover). Excerpt only.
- https://www.theregister.com/2013/10/23/lone_sysadmin_caused_462_meeellion_wall_street_crash/ : press account of Knight Capital's deployment (eight-server detail and reversion attempts). Unverified against the SEC order, whose PDF text was not readable through the fetch tool.

Attempted and not obtained:
- Slaughter and May TSB review: https://slaughterandmay.com/news/slaughter-and-may-s-independent-review-of-tsb-s-2018-migration-to-a-new-it-platform returned a notice without the report text. https://www.kcl.ac.uk/news/slaughter-and-may-tsb-report returned HTTP 404.
- SEC order 34-70694 PDF: text stream could not be decoded by the fetch tool. Only its metadata was read.

From memory, not read in this research (unverified): Google SRE book chapters on incident response and postmortem culture; Fowler's "Feature Toggles" article; the Slack and GitHub incident reports; the Google DiRT program.
