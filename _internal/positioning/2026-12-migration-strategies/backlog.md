# Consolidated backlog: migration strategies

Companion to `study.html` in this folder. It holds the full detail for the 102 consolidated items (M-01 to M-102), the grouping by landing place and horizon, and a mapping from each of the 122 original research IDs to its M ID.

Conventions. Each item lists where it lands, its horizon, its size, the problem, the proposal, acceptance criteria written as exit conditions where possible, its dependencies, and the original research IDs it merges. "Proposal" means no Akka feature exists for it. Akka facts are labelled as the research files labelled them: verified, read, search or unverified. Horizons: Now is small, or a dependency of most of the rest, or a fix to a known gap. Next and Later follow the dependencies. Sizes are S, M and L as the files estimated them.

Landing places: Migration service; Akka platform; akka/cli; akka/ai-marketplace plugin (shown as "plugin"); Local console; Akka SDK samples and docs (shown as "SDK").

## Migration service

### M-01 Per-capability lifecycle state machine
- Lands in: Migration service. Horizon: Now. Size: M. Depends on: none.
- Problem: No store holds a capability's stage, its transitions, or the router's mode. The files propose overlapping state sets.
- Proposal: One state machine per capability with the states and transitions in `study.html` Section 2.2.1. Persist the state and its history. Refuse any transition whose entry criteria are not met, and record the refusal.
- Acceptance: A transition without passing entry criteria is refused and recorded with the failing check. Every state has a stated exit. A router restart that resets a mode is detected within one poll interval. Stage and transition tests cover each state.
- Merged from: S7-01, S2-01, S5-07.

### M-02 Data-track state variable
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-01.
- Problem: The data lifecycle (backfill, CDC, in sync, fenced, reverse sync, retired) exists in no tool.
- Proposal: A second state variable per capability with the data states in file 3, section 5, and the gate that CUTOVER requires the data track to be IN_SYNC or drained.
- Acceptance: Every data state has entry and exit criteria recorded. An illegal data transition is refused and logged. CUTOVER is refused while the data track is not in sync.
- Merged from: S3-01.

### M-03 Readiness catalogue and overall answer
- Lands in: Migration service. Horizon: Now. Size: M. Depends on: M-01, M-40.
- Problem: The prerequisites in the brief are checked by no tool in one place.
- Proposal: Implement the catalogue in `study.html` Section 2.3 (RC-01 to RC-54). Each check has a detection method, a pass condition and a maximum age. The overall answer is computed from the checks for the next transition only.
- Acceptance: Each check reports its result, detection method, last-run time and staleness. A stale check shows as stale and counts as not ready. The overall answer names the checks that block it.
- Merged from: S7-02.

### M-04 Evidence record per transition
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-01.
- Problem: No record ties a transition to the checks, analysis and attestations behind it.
- Proposal: An append-only record per transition with the fields in `study.html` Section 2.6. Corrections are new records that refer to the record they correct.
- Acceptance: Each transition references its evidence by identifier. Refused writes are recorded with their actor. No record is edited in place.
- Merged from: S7-06.

### M-05 CDC readiness detectors
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-03, M-40.
- Problem: No readiness check exists for the capture pipeline or its source.
- Proposal: Adapters that read connector status (Debezium Kafka Connect REST; AWS DMS task status), compute lag from a heartbeat row written to the source, and check the replication slot and log retention (RC-15 to RC-18).
- Acceptance: A RUNNING connector with lag under threshold reports ready. A stopped connector reports not ready within one polling interval. An inactive slot, or retention below the agreed outage, reports not ready.
- Merged from: S3-02, S3-03.

### M-06 Old-system grant and reverse-sync write-path check
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-03.
- Problem: A rollback depends on the old system accepting writes, which Specify cannot see. A missing grant is found only when a connector fails.
- Proposal: Read-only grant checks for the capture user and the reverse-sync account against the connector's documented list, with superuser flagged. Where the old system permits it, a probe write to a reserved record, behind approval, with the timestamp of the last successful probe.
- Acceptance: A missing privilege or a superuser grant reports not ready with the grant named. The probe write is refused without approval. The check reports red when a grant is removed in a test environment and green after it is restored.
- Merged from: S5-05, S3-04.

### M-07 Edge, DNS, TLS and network probes
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-03, M-40.
- Problem: No detection of DNS, certificate, edge routing or network-path state.
- Proposal: Probes for the edge path (the request reaches the router and not the old system), DNS resolution and TTL, TLS certificate validity and expiry, and a TCP connect from each named source host on a schedule. Results are recorded per capability.
- Acceptance: Each probe returns ready or not ready with the observed value. A wrong DNS target in a staging test is reported not ready. A failed connect names the host and port.
- Merged from: S2-06, S3-05.

### M-08 Protocol handshake probes
- Lands in: Migration service. Horizon: Later. Size: L. Depends on: M-07.
- Problem: A TCP connect does not show that the old system answers correctly.
- Proposal: One probe module per protocol: XWB sign-on, MLLP test message with an expected ACK, 3270 logon screen check. Each module is an external program on the probe contract.
- Acceptance: Each module returns the protocol-level reply within the stated time against a test fixture. A module fails closed when the reply is absent.
- Merged from: S2-07.

### M-09 Backup and restore-drill readiness
- Lands in: Migration service. Horizon: Now. Size: S. Depends on: M-03.
- Problem: No record links a backup to a capability's freeze, and no check finds an untested backup. The GitLab 2017 case shows a backup that failed without an alert.
- Proposal: Read the latest restorable time from the backup service, or the newest manifest for a self-managed database. Read the date of the last successful restore drill on a copy. Report both against the RPO (5 minutes proposed for CUTOVER) and the restore-drill age (30 days proposed).
- Acceptance: No freeze starts without a backup newer than the window start and a restore test on record. The check turns red when the newest backup is older than the RPO, and when the last restore drill is older than the configured age.
- Merged from: S3-06, S5-06.

### M-10 Outbox backlog check
- Lands in: Migration service. Horizon: Later. Size: S. Depends on: M-02.
- Problem: A growing outbox signals a relay fault the service cannot see.
- Proposal: Read the outbox count and the oldest message age per capability.
- Acceptance: An age beyond the bound reports not ready, with the capability and the age.
- Merged from: S3-13.

### M-11 Last-caller detection from router and flow logs
- Lands in: Migration service. Horizon: Later. Size: M. Depends on: M-03, M-40.
- Problem: Router logs show front-door callers only. Callers that bypass the router are visible only in network flow logs. No exit condition reads either source.
- Proposal: A probe that takes a route list and a window, reads the router's last-request log, and passes only when every route has zero requests in the window. A per-cloud adapter that reads flow logs for the old system's address ranges and returns the source addresses seen. An unexpected source produces a named finding. Both are declared as graduated exit conditions for the read-only stage.
- Acceptance: The router probe fails on a fixture log with a request inside the window and passes on a log with none. The flow adapter returns the source set from a recorded flow-log sample. An unexpected source produces a named finding. Either result blocks READY_TO_SHIP until it passes.
- Merged from: S6-01, S6-02. Note: S6-01 names S6-05 as its dependency. S6-05 is a legal-hold sign-off, so the dependency here is M-40 instead (Section 8.3 of the study).

### M-12 Scheduled-job and consumer inventory
- Lands in: Migration service. Horizon: Later. Size: M. Depends on: none.
- Problem: Batch jobs and reports that read the old database are not listed when a window is set.
- Proposal: Read the customer's scheduler definitions and list each entry that references the old hosts or schema, with an owner and a disposition (moved, retired, or kept with a reason). Read the report recipient list in the same way.
- Acceptance: A fixture scheduler export with one undispositioned job reports not ready. A job with a disposition and an owner reports ready.
- Merged from: S6-09.

### M-13 Service-account and credential revocation check
- Lands in: Migration service. Horizon: Later. Size: S. Depends on: M-11.
- Problem: Credentials for the old system stay enabled after the capability has moved.
- Proposal: Query the identity provider and secrets store for the accounts and keys named in the inventory, and report any still enabled or used inside the window.
- Acceptance: A test directory with one enabled account reports not ready. With all revoked, it reports ready. Archive signing keys are kept and listed as retained.
- Merged from: S6-08.

### M-14 Canary analysis loop
- Lands in: Migration service. Horizon: Next. Size: L. Depends on: M-01, M-04, M-82, M-26.
- Problem: The traffic step has no analysis gate. A canary that passes on HTTP errors can still return wrong data. Missing data can pass by default.
- Proposal: At each canary weight, run analysis on each interval over error rate, latency and a data-parity metric (diff count between old and new for the canary cohort). Failure moves to rollback without a human step. An inconclusive result pauses the step. A step where more than a stated share of metrics has no data pauses and never passes. Each step records its minimum request count and its population size.
- Acceptance: A failed analysis rolls back without a human step. An inconclusive result pauses. A test with half the metrics missing pauses and records the reason. A planted data divergence in the canary cohort is reported red. Each analysis result is in the evidence record.
- Merged from: S7-07, S7-08, S5-11. The weights themselves come from M-30 (Akka platform).

### M-15 Cohort mapping with one owner
- Lands in: Migration service. Horizon: Next. Size: S. Depends on: M-01.
- Problem: Cohort-to-target mapping is not recorded anywhere a check can read. Requests without a cohort key use a default route silently.
- Proposal: A cohort table with an owner, a default route, and a count of requests without a cohort key. Mapping changes are audited.
- Acceptance: A missing cohort key is counted and reported. A mapping change without an audit record is refused.
- Merged from: S2-11.

### M-16 Licence and cost ledger
- Lands in: Migration service. Horizon: Later. Size: S. Depends on: none.
- Problem: Cost lines for the old system are not tied to the decommission step that stops them. A licence billed after the last user leaves is the most common gap.
- Proposal: A ledger of cost lines, each with the step that stops it, the contract end date and a stopped date entered by finance. The service shows the open lines per phase.
- Acceptance: An open line past its contract end reports not ready for the RETIRED state.
- Merged from: S6-11.

### M-17 Stale-capability report
- Lands in: Migration service. Horizon: Later. Size: M. Depends on: M-11, M-16.
- Problem: Systems with no meaningful traffic and no open decommission item are not listed. Replacement projects often leave the old application running.
- Proposal: A monthly report of each old system with its owner, last meaningful request, last write, cost and decommission state. It flags any system with no request for N days and no open item.
- Acceptance: A fixture inventory with one stale system and no open item flags exactly that system.
- Merged from: S6-12.

### M-18 Drill cadence record
- Lands in: Migration service. Horizon: Next. Size: S. Depends on: M-78.
- Problem: No record shows when each capability was last drilled, or whether the drill ran on the current versions.
- Proposal: Date, result, operator and code versions of each rollback drill per capability. A warning when the age exceeds the interval (90 days proposed) or when a proxy or router change has happened since.
- Acceptance: A drill older than the interval shows amber. A drill with a version mismatch shows red.
- Merged from: S5-14.

### M-19 Roles, two-approver rule and automatic route-flip rule
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-01.
- Problem: No control says who may start a rollback for a capability, or when an automatic route flip is allowed.
- Proposal: A role that may start a rollback per capability. A second distinct approver for any rollback that moves authority from a system that has accepted writes. An automatic route flip only when the zero-writes or zero-lag condition holds (file 5, section 2.12). The roles in `study.html` Section 2.5 are part of this item.
- Acceptance: A user without the role is refused. A rollback with new-system writes and no completed reverse sync requires two distinct approvers. The automatic flip is refused when neither condition holds.
- Merged from: S5-08; the control table in file 7, section 6, which has no identifier.

### M-20 Row validation summary as readiness evidence
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-03.
- Problem: The replication tool reports validation states, and no tool turns them into a readiness result.
- Proposal: Read a validation-state summary (validated, mismatched, suspended, no primary key) from the replication tool. Treat mismatched and suspended rows as not ready unless each has a recorded disposition. Record tables the tool cannot validate as named gaps.
- Acceptance: A table in the no-primary-key state appears as a named gap, not as validated. A mismatched row without a disposition reports not ready.
- Merged from: S7-09.

### M-21 Freeze-window check
- Lands in: Migration service. Horizon: Next. Size: S. Depends on: M-03.
- Problem: No check reads a freeze window as a readiness input.
- Proposal: Read the freeze calendar through its API where one exists. Otherwise use an attestation with expiry (M-43).
- Acceptance: A scheduled step that overlaps a freeze window reports not ready. An emergency rollback is marked as one and is not blocked by the freeze.
- Merged from: S7-11; file 2 R2-11 (readiness signal, no identifier).

### M-22 Scheduled re-check of ready results
- Lands in: Migration service. Horizon: Next. Size: S. Depends on: M-03.
- Problem: A check that passed can stop passing while a capability waits for its next transition.
- Proposal: Re-run checks on a schedule while a capability waits. A failed re-check moves the status back to not ready and records the change.
- Acceptance: A failed scheduled check moves the capability to not ready, and the record names the check that failed.
- Merged from: S7-05.

### M-23 Slice-ordering record with coupling check
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-69.
- Problem: The order of slices is not recorded with its inputs.
- Proposal: Each capability holds risk, value and coupling scores with their basis and date. A coupling check flags any slice that writes a dataset shared with a later slice.
- Acceptance: The plan lists the order. The coupling check is green, or each violation is waived with a reason.
- Merged from: S1-03.

### M-24 Dependency graph from call and data edges
- Lands in: Migration service. Horizon: Later. Size: L. Depends on: M-23.
- Problem: Slices are chosen from code reading, not from observed edges.
- Proposal: Import call logs and dataset access logs into an edge list per capability, with the edge type (call or data). Edges can attach to the discover station's findings.
- Acceptance: Each capability reports inbound and outbound edge counts from a stated period.
- Merged from: S1-04.

### M-25 Wave plan with pause rule
- Lands in: Migration service. Horizon: Next. Size: M. Depends on: M-69.
- Problem: A cohort rollout that stalls after a few waves has no defined end to its pause.
- Proposal: Each wave records entry and exit criteria, a pause trigger and a named decision owner.
- Acceptance: A wave cannot start without entry criteria. A pause without an end condition is flagged.
- Merged from: S1-05.

### M-26 Reconciliation runner with drift and wave block
- Lands in: Migration service. Horizon: Next. Size: L. Depends on: M-38.
- Problem: No reconciliation job exists. Exit conditions check a command but do not record drift over time. A divergent dataset does not block the next wave.
- Proposal: A job, executed in the customer environment, that computes row counts, per-table checksums and per-entity hashes over the ID mapping, and records the drift rate per run. A mismatch is re-checked once before it counts. A dataset with divergence above zero blocks the next wave.
- Acceptance: A run reports counts, checksums and drift rate. A mismatch is re-checked once before it counts. Results are stored per run. A dataset with divergence above zero blocks the next wave.
- Merged from: S3-07, S1-08.

### M-27 Transitional component register
- Lands in: Migration service. Horizon: Later. Size: S. Depends on: M-73.
- Problem: Transitional code (adapters, mimics, flags, interceptors) is added and not removed.
- Proposal: Register each transitional component with an owner and a removal condition. List them in the decommission stage.
- Acceptance: A register entry older than its stated period is flagged.
- Merged from: S1-09.

### M-28 Trace validation of the router's transition log
- Lands in: Migration service (checker). Horizon: Later. Size: L. Depends on: M-89.
- Problem: The router's mode transitions are not checked against the protocol model after the fact.
- Proposal: The router writes a structured transition log (mode, package, event, timestamp, store counts). A checker replays the log as a trace against the generated model and reports any transition the model does not allow. Trace validation is a check on the trace. A passing trace does not prove the implementation has no other behaviour.
- Acceptance: A seeded illegal transition in a log is reported. A conforming log passes.
- Merged from: S4-09.

## Akka platform

### M-29 Measure and publish route change propagation time
- Lands in: Akka platform. Horizon: Now. Size: S. Depends on: none.
- Problem: The time from a route update to the first request served by the new rule is not documented (unverified in the pages read). Cutover timing depends on it.
- Proposal: Measure per region and publish a p95 figure. State whether an in-flight stream keeps the old rule. Also state the DNS change time, which a search snippet gives as up to 24 hours (unverified).
- Acceptance: A documentation page states the p95 for each region and the stream behaviour, with the measurement method.
- Merged from: S0-02.

### M-30 Weighted route rules at ingress
- Lands in: Akka platform. Horizon: Next. Size: L. Depends on: none.
- Problem: A route rule sends to one service. A percentage or cohort split between old and new code cannot be done at ingress. The route descriptor has no weight field (verified).
- Proposal: A route rule may name two services with weights, with the same prefix and name fields. Weights are per rule. The model-traffic canary outcome (verified, inference gateway) is the existing precedent for a percentage split.
- Acceptance: Over 10,000 requests, a 5 percent weight routes between 4.5 and 5.5 percent to the second service. A canary on a test project moves the stated share.
- Merged from: S0-01, and the weights part of S2-09 (a proposal recorded in file 2 as "not verified as planned by Akka").

### M-31 Mirror route rule
- Lands in: Akka platform. Horizon: Later. Size: L. Depends on: M-30.
- Problem: Shadow comparison needs a second copy of each request. Today the Akka service must make the second call itself.
- Proposal: A route rule with a mirror target that receives a copy of each request. The primary response goes to the client. The mirror response is discarded.
- Acceptance: The mirror receives every request the primary receives, and its response is never returned. A mirror failure does not change the primary response or latency beyond a stated bound.
- Merged from: S0-03, and the mirror part of S2-09.

### M-32 Per-route metrics
- Lands in: Akka platform. Horizon: Next. Size: M. Depends on: none.
- Problem: HTTP metrics show the path template, not the route rule name or the destination service. Per-route traffic cannot be read.
- Proposal: Add the route rule name and destination service as attributes on HTTP server metrics.
- Acceptance: A request count per route rule and destination service is exported through OTLP and readable in the console.
- Merged from: S0-04.

### M-33 Read API for migration state
- Lands in: Akka platform. Horizon: Next. Size: M. Depends on: none.
- Problem: A dashboard needs routes, rollout status, image tag, instance readiness and replication lag from one API. A metrics query API was not found (unverified).
- Proposal: Expose those fields through the Platform API (gRPC and REST) and the Akka CLI with JSON output.
- Acceptance: One call per service returns image tag, instances ready per region, rollout state and route rules. One call per project returns replication lag per component type.
- Merged from: S0-05.

### M-34 Service-level fence
- Lands in: Akka platform. Horizon: Next. Size: M. Depends on: none.
- Problem: The none primary-selection mode is regional for replicated components. A rollback fence needs to reject writes to a whole service in one step, with a visible state. No service-level read-only mode exists (verified).
- Proposal: A command that puts the service in a mode rejecting non-read commands with 503, reports it in status, and clears with a matching command.
- Acceptance: After a fence, every write command returns 503 in every region. A read returns the last committed state. Status shows fenced. Unfence restores writes.
- Merged from: S0-06.

### M-35 Mode and fence persistence in the capability entity
- Lands in: Akka platform. Horizon: Next. Size: S. Depends on: M-100.
- Problem: The reference implementation holds mode in memory and resets it on restart. Mode state must survive a restart.
- Proposal: The mode and the fence are event-sourced state of the capability, read at startup. A service refuses to route traffic to the old system when the persisted mode says CUTOVER.
- Acceptance: A restart during CUTOVER keeps the mode. A restart during FENCING resumes the drain or stays fenced.
- Merged from: S5-09.

### M-36 Durable reverse-sync workflow with fenced drain
- Lands in: Akka platform. Horizon: Next. Size: L. Depends on: M-34, M-38, M-98.
- Problem: No feature replays new-system writes into an old system idempotently, reports lag, or fences writes during the drain. The reference drain returns to CUTOVER on failure and flips on a non-zero diff.
- Proposal: A durable workflow that reads new-system writes for a capability after a cursor, writes them to the old system through a customer-provided adapter with a deduplication token, records the cursor, and reports the backlog and oldest age. The drain runs to a recorded high-water mark. The switch back requires backlog zero and a passing reconciliation. A failed drain stays fenced in ROLLBACK_FAILED. A write in flight when the fence is set is either awaited or rejected, with a barrier before the authoritative read.
- Acceptance: A run on a copy with 1,000 synthetic writes ends with zero missing and zero duplicate records. Killing the workflow mid-run and restarting it produces the same end state. The switch back is refused while the backlog is non-zero. The mode flip is refused when the post-drain diff is non-zero. A test forces the in-flight race and passes.
- Merged from: S5-03, S3-10.

### M-37 Event-history import for event-sourced entities
- Lands in: Akka platform. Horizon: Later. Size: L. Depends on: M-38.
- Problem: Replaying the old system's history as events needs an import that preserves order and sequence and does not re-run business validation. Whether an entity accepts historical events with old timestamps was not verified.
- Proposal: A one-time import command that persists historical events in their original order and marks them as imported. Requires a feasibility check against the event-sourced entity API.
- Acceptance: An imported entity's state equals the old system's state for a sample under reconciliation. The import is repeatable under the same mapping.
- Merged from: S3-11.

### M-38 ID mapping table
- Lands in: Akka platform. Horizon: Next. Size: M. Depends on: none.
- Problem: Reconciliation and reverse sync need old-to-new and new-to-old identifiers for every entity. The reference drain dedupes by the old identifier only.
- Proposal: A mapping written in the same transaction as the first write for each entity, immutable, queryable both ways. A collision check at write time, for systems that each allocate identifiers.
- Acceptance: No entity exists without a mapping. An unmapped record fails reconciliation. The mapping does not change on re-run.
- Merged from: S3-08, and the ID-mapping part of S5-02.

### M-39 External-effect ledger and compensation register
- Lands in: Akka platform. Horizon: Next. Size: M. Depends on: none.
- Problem: Rollback cannot be planned without knowing which external effects the new system has sent. A compensation undoes database state, not an external effect.
- Proposal: A ledger of external effects (payments, messages, prescriptions, filings) with a type of compensable, idempotent or irreversible. A compensation register for the compensable ones. A send of an irreversible type requires a recorded approval first.
- Acceptance: Each effect type has a type value. A send of an irreversible type without a recorded approval is refused. The ledger count matches the external party's count in a test.
- Merged from: S5-10.

## akka/cli

### M-40 Readiness probe kind and probe contract
- Lands in: akka/cli. Horizon: Now. Size: M. Depends on: none.
- Problem: Probes speak HTTP only and check a declared copy. Prerequisites such as CDC lag, grants and certificates need a readiness probe that returns a pass or fail with evidence. Probes that write to the old system are not refused today.
- Proposal: A readiness probe kind that calls a declared endpoint or reads a topic heartbeat, records the reading with a timestamp, and reports ready or not ready against a threshold. The probe contract is JSON on stdin and stdout (verified). A probe that writes to the old system is rejected when the probe loads.
- Acceptance: A probe run writes a record with the reading, threshold and timestamp. A failing reading produces NOT_READY for the linked condition. A probe that declares a write is rejected at load.
- Merged from: S0-09, S7-03.

### M-41 Statistical gate on mismatch rate
- Lands in: akka/cli. Horizon: Now. Size: S. Depends on: M-42.
- Problem: Exit conditions pass or fail on a command's result, with no interval. A zero-mismatch count does not bound the rate.
- Proposal: A gate kind that takes a count, a total, a clustering unit and a threshold, and passes only when the Clopper-Pearson upper bound is below the threshold.
- Acceptance: Zero mismatches in 2,995 comparisons passes at 0.1 percent. Zero in 2,994 fails at the same threshold. One mismatch in 3,000 fails at 0.1 percent. The unit test covers each boundary. The acceptance example in file 4 (zero of 2,999 fails) is corrected here.
- Merged from: S4-02.

### M-42 Per-capability parity record with per-output-type comparison
- Lands in: akka/cli. Horizon: Now. Size: M. Depends on: none.
- Problem: Parity results are free text or per-run files, so the service cannot gate on them. The comparison record for parallel runs has no normalization rules, mismatch budget or exception classes.
- Proposal: A JSON record with the fields in `study.html` Section 4.5, written by the comparison probes and the router. For a parallel run, one record per output type with its normalization rules, mismatch budget, classified exceptions and run window.
- Acceptance: A record for a capability validates against the schema. The service reads it and reports a stage input. A parallel-run gate passes only when the mismatch count is within budget and every exception has a class.
- Merged from: S4-01, S1-06.

### M-43 Attestation with expiry
- Lands in: akka/cli. Horizon: Now. Size: S. Depends on: none.
- Problem: Attest and signoff exist without an expiry or a re-check. Customer prerequisites change after they are signed.
- Proposal: Add an expiry to attestations, and a status that moves to not ready when an attestation expires.
- Acceptance: An expired attestation shows as not ready. An attestation without an expiry is refused for a migration exit condition.
- Merged from: S7-13.

### M-44 Stage-transition exit-condition gate
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: M-40, M-33, M-01.
- Problem: The cutover-plan gate is a review gate. A stage transition needs a machine-checked gate that reads the migration service's state.
- Proposal: A gate kind stage-transition with an argument naming the capability and target stage. It is green when the service reports that stage's entry criteria met and a sign-off is recorded.
- Acceptance: The gate is NOT_READY until both conditions hold. A waived gate is recorded in the ledger with the waiver.
- Merged from: S0-10.

### M-45 Stage argument on ship
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: M-44, M-01.
- Problem: Ship has review and release tiers and no notion of a stage. A stage change should run its own declared steps and be recorded as a stage.
- Proposal: `akka specify ship stage <capability> <shadow|canary|cutover|rollback|decommission>` runs the auditors for that stage and then the organization's steps for that stage. Dry run by default, as today. The ship record carries the stage.
- Acceptance: A stage ship refuses when the prior stage is not the recorded one. `--execute` runs only the steps for that stage. The record includes capability, stage and steps run.
- Merged from: S0-11.

### M-46 Canary-step exit-condition kind
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: M-82.
- Problem: The plan has a Rollback field but no canary step gate. The gate needs error rate, latency and diff rate per target.
- Proposal: An exit-condition kind canary-step that reads error rate, latency and diff rate per target, with a minimum request count per step. It passes or fails against stated thresholds.
- Acceptance: The condition fails when new-side error rate exceeds the threshold and passes at the threshold. It fails with fewer than the minimum request count.
- Merged from: S2-05.

### M-47 Data cutover gate
- Lands in: akka/cli. Horizon: Next. Size: S. Depends on: M-05, M-26.
- Problem: No cutover criteria exist for data.
- Proposal: A gate that passes only when the latest reconciliation passed, lag is below threshold, and the fence (if any) is in place.
- Acceptance: The gate refuses cutover with any of the three unmet. Each refusal names the unmet condition.
- Merged from: S3-15.

### M-48 Parity readiness reads conform output
- Lands in: akka/cli. Horizon: Next. Size: S. Depends on: M-03.
- Problem: The service's parity check must read the same result Specify conforms against.
- Proposal: The parity check reads conform output for the capability's exit conditions and fails when it reports NOT_READY.
- Acceptance: A stale or NOT_READY conform result shows as not ready in the service. A READY_TO_SHIP result for the build shows as ready and names the build.
- Merged from: S7-04.

### M-49 Graduated conditions carry stage and retention
- Lands in: akka/cli. Horizon: Next. Size: S. Depends on: none.
- Problem: Graduated parity conditions have no defined end and no stated retention, so their evidence has no owner after the original is off.
- Proposal: `conditions graduate` records the stage and a retention period on each graduated condition, shown by conform.
- Acceptance: A graduated condition shows its stage and retention in the conform manifest. A condition past its retention date is reported.
- Merged from: S6-03.

### M-50 Fixture metadata for old-system version and configuration
- Lands in: akka/cli. Horizon: Next. Size: S. Depends on: none.
- Problem: Frozen fixtures record requests and responses without the version of the old system that produced them, so an audit question cannot be placed in time.
- Proposal: `fixtures freeze` writes a metadata file with the old system's version, a configuration hash and the capture time, supplied by the probe or the operator.
- Acceptance: Freeze output includes the metadata. Replay refuses a set with no metadata.
- Merged from: S6-07.

### M-51 Held-out split with visibility log
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: none.
- Problem: The build agent can read the full fixture set, so held-out results measure memorization. Specify has no held-out split. A held-out result is not shown beside the full result.
- Proposal: `fixtures freeze --holdout <pct>` splits a fixture set with a recorded seed, freezes the held-out part separately, and reports the held-out result on its own line beside the full result. The split is off by default. A held-out set is never used by the traffic probe to create a fixture. A log records every read of the held-out set, and a build step that reads a held-out fixture fails the check. The agent-side read restriction is a plugin change, so this item spans two places.
- Acceptance: The split is reproducible from the recorded seed. The report shows the held-out pass rate beside the full pass rate. A build step that reads a held-out fixture fails. The held-out gate reports the number of reads.
- Merged from: S4-03, D-14.

### M-52 Versioned normalization rules and diff classes
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: none.
- Problem: Normalization is ad hoc, and rules are added without a record of the diffs they cover.
- Proposal: A rules file with a version. Each rule lists the diff identifiers it covers. The class vocabulary is class A (behaviour, blocks), class B (noise removed, counted), class C (non-deterministic, a range), class D (old-system defect, sign-off) and unclassified (blocks). A rule addition requires a reviewer. The vocabulary is a proposal (file 4, section 3.6).
- Acceptance: A comparison run reports the rule-set version. A rule with no covering diff is rejected.
- Merged from: S4-04.

### M-53 Noise baseline run
- Lands in: akka/cli. Horizon: Next. Size: S. Depends on: M-52.
- Problem: The comparison does not separate noise from change.
- Proposal: Run the old system against a second instance of itself on the same inputs. Record the mismatch rate as the noise baseline. Report new-system diffs above that baseline.
- Acceptance: A run with an identical old-versus-old pair reports zero class A diffs.
- Merged from: S4-05.

### M-54 Golden-file characterization with approval record
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: none.
- Problem: Recorded responses are stored without an approval step, so a changed golden file can be regenerated without review.
- Proposal: The traffic probe writes approved golden files per entry point. A change in a golden file requires an approval record with reviewer and reason.
- Acceptance: A changed golden file without an approval fails the parity auditor.
- Merged from: S4-06.

### M-55 Coverage tags on fixtures
- Lands in: akka/cli. Horizon: Next. Size: S. Depends on: none.
- Problem: Coverage is counted per entry point only. High-risk paths (error handling, rare options, date boundaries) are not counted.
- Proposal: Tag each recorded case with entry point, data state and error class. Report coverage across the three.
- Acceptance: The coverage report lists each tag and its count. A missing error class is reported.
- Merged from: S4-15.

### M-56 Mutation run against the router
- Lands in: akka/cli. Horizon: Next. Size: S. Depends on: none.
- Problem: The mutation probe targets the new system's code, not the router, where the mode logic lives.
- Proposal: Run the mutation operators against the router's mode code and confirm the parity suite fails on each class of surviving mutant.
- Acceptance: A mutation score is reported for the router. Survivors are dispositioned.
- Merged from: S4-14.

### M-57 Fault-injection parity run
- Lands in: akka/cli. Horizon: Later. Size: M. Depends on: M-54.
- Problem: The adverse probe covers categories but not partial-write or database-outage cases on the old side.
- Proposal: A runbook of the faults to inject, executed against a copy of the old system. Results are compared with the new system's behaviour. Fault points in the old system are customer work.
- Acceptance: Each fault has a recorded result on both sides with the same error class.
- Merged from: S4-13.

### M-58 Seeded deterministic replay of the new system
- Lands in: akka/cli. Horizon: Later. Size: M. Depends on: the existing determinism probe; an SDK design decision.
- Problem: Non-determinism in the new system makes differential failures hard to reproduce.
- Proposal: The probe runs the new system with a seeded clock and ID source and records the seed. A failing comparison replays from the seed. The injectable clock and ID generator is an SDK change that needs its own design review.
- Acceptance: Two runs with one seed produce identical output. A failure replays with the recorded seed.
- Merged from: S4-11.

### M-59 Unrecognised source files reported as gaps
- Lands in: akka/cli. Horizon: Now. Size: S. Depends on: none.
- Problem: A .m or .cbl file yields no element and no gap, so a run reads as complete.
- Proposal: Count files whose extension has no adapter, group them by extension, and add one gap line per extension with the first path.
- Acceptance: A fixture with .m and .cbl files produces two gap lines naming the extension and count. The existing corpus test reports the same element counts as before. A file with an adapter produces no gap.
- Merged from: D-01.

### M-60 Picker names the required flag
- Lands in: akka/cli. Horizon: Now. Size: S. Depends on: none.
- Problem: "needs source" reads as a property of the system, not as a missing flag.
- Proposal: Map each capability to its flag (source to `--source <path>`; http and declared to `--target <url>`; database to `--database-var <NAME>`; traffic to `--traffic-file <path>`) and print that.
- Acceptance: With no source flag, the picker reads `needs --source <path>`. A golden test covers each capability.
- Merged from: D-02.

### M-61 Plan and estimate before probes run
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: M-62.
- Problem: The person cannot see what a run will cost before it starts.
- Proposal: `probes run` prints the selected probes, the open question each answers, the request count for live probes, and a time estimate from the last run with the same source hash. It asks for confirmation unless a yes flag is given.
- Acceptance: A run with no prior record prints "no prior run" and the request count. A run with a prior record prints a time figure from that record. The yes flag runs with no prompt. A non-interactive run without it exits without running probes.
- Merged from: D-03.

### M-62 Passive probe caching by source-tree hash
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: none.
- Problem: Every run re-walks the source tree.
- Proposal: Key each passive result (surface, size, schema, dependencies) by a hash of the source tree and the probe version. Reuse when both match. A flag bypasses the cache. Live probes are not cached.
- Acceptance: A second run with an unchanged tree reports each reused result and does not re-read the files (a test counts file reads). A changed file invalidates only the results that read it. The bypass flag re-runs all. A cached result records its hash in the run record.
- Merged from: D-05.

### M-63 Question-driven probe selection
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: M-68, M-71.
- Problem: The picker lists all 19 probes whatever the question.
- Proposal: Each probe declares the question kinds it answers. A recommend listing returns the probes that answer the open Unknowns named in the record, capped at five by default.
- Acceptance: With one open Unknown about routes, the recommendation returns surface and not sequence. With no open Unknowns it returns none and says so. An all flag restores the full list.
- Merged from: D-04.

### M-64 Read-only production target kind
- Lands in: akka/cli. Horizon: Next. Size: M. Depends on: none.
- Problem: Targets are copy-only. The production kind exists only in the design document.
- Proposal: Add a production kind that resolves only passive and read capabilities. A change probe needs a copy.
- Acceptance: A run against a production target runs surface and schema and withholds sequence, with the reason "needs copy: the target is declared production". The traffic probe imports a log file and refuses to proxy to a production target. Both outcomes are recorded in the run record.
- Merged from: D-10.

### M-65 Fold size into surface and determinism into mutation
- Lands in: akka/cli. Horizon: Later. Size: M. Depends on: none.
- Problem: Nineteen probes, two of which add a pick and no evidence of their own.
- Proposal: Surface output carries per-element counts. Mutation runs determinism when selected. Keep the old names as aliases so existing commands and records still work. The catalogue becomes 17 probes.
- Acceptance: The probe list shows 17 probes. The old size and determinism flags still run and produce the same result files. The corpus count test is unchanged.
- Merged from: D-09.

### M-66 Pack contract for legacy extensions
- Lands in: akka/cli. Horizon: Later. Size: M. Depends on: M-59.
- Problem: The design says COBOL and RPG are gap-only, with no path for a pack.
- Proposal: Specify the manifest (markers, extensions, probes with effects tags, inventory), the load rule (a pack loads only when a marker matches), and the inventory import format.
- Acceptance: A fixture pack with a .m marker loads for a MUMPS tree and not for a Python tree. A pack with an inventory file contributes its elements to the surface output with the pack named as the source. Default corpus counts are unchanged.
- Merged from: D-12.

### M-67 Sign probe packs
- Lands in: akka/cli. Horizon: Later. Size: L. Depends on: M-66.
- Problem: Company and project probes carry a SHA-256 digest, which detects change but does not authenticate the publisher. A changed program is detected only by re-approval.
- Proposal: A detached signature over the manifest and program digest, verified at approval. The key process is not described in the files and is an open question.
- Acceptance: A pack with a tampered program fails approval. A pack signed by an unknown key is refused with the key name. An unsigned pack is listed as unsigned in the picker.
- Merged from: D-11.

## akka/ai-marketplace plugin

### M-68 Discovery weight per topic
- Lands in: akka/ai-marketplace plugin (discover.md; topic.md schema). Horizon: Now. Size: M. Depends on: none.
- Problem: Discovery scales with the system, not the change. A one-line change gets the same questions and picker as a whole service.
- Proposal: A `weight:` field in topic.md with skip, scoped, targeted and full, chosen from the track and a scope question. The system step runs only the work the weight allows. A skip writes one reason line. Defaults: ideation and no-change modernization skip; modernization targeted; cutover full diff.
- Acceptance: An ideation topic records `weight: skip` with no probe step. A modernization topic defaults to targeted. A downgrade from full requires a recorded reason. A skipped topic cannot cite a probe in a finding.
- Merged from: D-06.

### M-69 Replacement strategy field per capability
- Lands in: akka/ai-marketplace plugin (plan step). Horizon: Now. Size: M. Depends on: none.
- Problem: The plan has delivery phases but no record of the replacement strategy for each capability.
- Proposal: A capability record in the plan with fields for strategy (from the eight in file 1), R value (retain, retire, rehost, relocate, repurchase, replatform, refactor, and the Azure and Google variants), owner, and the reason for the choice.
- Acceptance: A plan for a modernization fails the review gate if a capability has no strategy.
- Merged from: S1-01.

### M-70 Scoped passive probes to a slice
- Lands in: akka/ai-marketplace plugin (discover.md), with akka/cli probes. Horizon: Next. Size: M. Depends on: M-68.
- Problem: The slice file exists for the size probe only.
- Proposal: Surface, schema and dependencies read discovery/slice.json when present and report the slice in their output.
- Acceptance: With a slice naming two files, surface returns elements only from those files and records the slice. With no slice, the output is unchanged. A finding citing a slice-scoped result states the slice.
- Merged from: D-07.

### M-71 Each Unknown names its probe
- Lands in: akka/ai-marketplace plugin (system step). Horizon: Next. Size: S. Depends on: M-63.
- Problem: The system step chooses probes by reading the command, not the question.
- Proposal: An Unknown line names the probe that would answer it, or "no probe".
- Acceptance: Each Unknown created in the system step names a probe from the catalogue or says "no probe". A confirm item cannot close an Unknown that names an unrun probe.
- Merged from: D-08.

### M-72 Strategy-alternatives review gate
- Lands in: akka/ai-marketplace plugin (review-gate kind). Horizon: Next. Size: S. Depends on: M-69.
- Problem: The TSB review found the big-bang choice was never weighed against alternatives.
- Proposal: A review-gate kind that requires at least two strategies considered for any big-bang capability, with the reason for rejecting each.
- Acceptance: A big-bang capability cannot be planned without the alternatives field.
- Merged from: S1-02.

### M-73 Facade removal condition
- Lands in: akka/ai-marketplace plugin (plan). Horizon: Next. Size: S. Depends on: M-69.
- Problem: A facade or anti-corruption layer is permanent by default.
- Proposal: The plan names the removal condition (for example, zero calls to the old endpoint for a stated period), recorded as an exit condition.
- Acceptance: A facade with no removal condition cannot pass the plan review.
- Merged from: S1-07.

### M-74 Plan phases for shadow, canary, drain and decommission
- Lands in: akka/ai-marketplace plugin (plan template). Horizon: Now. Size: S. Depends on: none.
- Problem: The plan has a Rollback field per phase but no shadow window, canary schedule, drain timeout, or field for the end of the old system.
- Proposal: A plan section per capability with the shadow window, canary steps, drain timeout, rollback path, and a decommission phase carrying the state, the exit criteria from Section 4 of file 6, and the archive owner. The file 2 landing was akka/cli; the plan template is in the plugin, so the plugin is the landing here.
- Acceptance: A modernization plan without these fields fails the review gate. A decommission phase is required for a modernization.
- Merged from: S2-15, S6-10.

### M-75 Cutover-plan gate requires route-flip result and runbook link
- Lands in: akka/ai-marketplace plugin (cutover-plan gate). Horizon: Next. Size: S. Depends on: M-03, M-78.
- Problem: The cutover gate does not require a tested route flip or a runbook.
- Proposal: The cutover-plan gate requires a passing route-flip result on the current build and a link from the rollback field to a runbook. The runbook template has a trigger, role, preconditions, steps, stop conditions and an owner per step (file 5, section 2.14).
- Acceptance: A cutover plan with no passing route-flip result is not ready. A rollback field with no runbook link fails the gate. Each runbook step has a named owner.
- Merged from: S7-10, S5-13.

### M-76 Retention schedule declared in the plan
- Lands in: akka/ai-marketplace plugin (plan template). Horizon: Later. Size: M. Depends on: M-74.
- Problem: Plans do not state how long each dataset must be kept, so the archive has no rule to apply.
- Proposal: Each dataset in a decommission phase declares its retention period, trigger, regulatory basis and approver. The review gate checks that each dataset has all four. Regulatory periods are confirmed by the customer's records team; the study does not set them.
- Acceptance: A plan with a missing retention basis fails the review gate. A complete plan passes.
- Merged from: S6-06.

### M-77 Rollback ship target
- Lands in: akka/ai-marketplace plugin (ship target declaration); the steps run on the Akka platform. Horizon: Next. Size: M. Depends on: M-36, M-19.
- Problem: /akka:ship runs review and release targets. It has no rollback target with a dry run and approval for rollback steps.
- Proposal: A rollback target that the organization declares with its steps (set the mode, flip the route). It follows the existing dry run, then an execute flag after a yes. It requires the readiness rows in the service to be evidenced before the dry run starts.
- Acceptance: A rollback ship run refuses to execute when any required readiness row is not green. The run record names the actor and the evidence.
- Merged from: S5-01.

### M-78 Rollback drill exit condition on a copy
- Lands in: akka/ai-marketplace plugin (exit-condition library, command check). Horizon: Next. Size: M. Depends on: M-36 (or a stub that uses the reference proxy).
- Problem: A drill that passes on live data cannot be run safely by a team on production. The reference drill ran on a live container.
- Proposal: A built-in exit condition that runs the rollback on a copy. It forward-cuts to the copy, writes a known set of synthetic records, runs the fenced rollback, checks zero diff and zero new writes on a second run, and reports the drill date. A guard checks that the target is a copy. The drill is also the evidence for the readiness check in M-18.
- Acceptance: The condition fails when the target is not a copy. It passes on the reference data set. It records a dated result. A second run writes zero records.
- Merged from: S5-04, S4-10.

### M-79 Expand-and-contract gate
- Lands in: akka/ai-marketplace plugin (exit condition), with Akka SDK documentation. Horizon: Next. Size: S. Depends on: M-78.
- Problem: The contract step removes the old shape irreversibly and has no gate.
- Proposal: A built-in exit condition that the old shape has no readers and no records (count zero after backfill) before a contract change ships. A rollback drill runs with the previous code version against data written by the new code.
- Acceptance: The condition fails while a record in the old shape exists. It passes after backfill. The drill runs on a copy.
- Merged from: S5-12.

### M-80 Rollback model extension
- Lands in: akka/ai-marketplace plugin (Specify check, TLC run as exit condition). Horizon: Next. Size: M. Depends on: none.
- Problem: The reference model does not cover a failed drain, in-flight writes, a proxy restart or a bypass write.
- Proposal: Extend the reference module with a failed drain (fence stays), an in-flight write step before the fence, a restart step that resets volatile state, and a bypass write. Add invariants that a failed drain keeps writes refused and that a restart does not change the mode.
- Acceptance: TLC passes the extended model with the production config. It fails on a negative-control config that lets the mode flip on a failed drain.
- Merged from: S5-15.

### M-81 Outbound suppression in shadow
- Lands in: akka/ai-marketplace plugin (generated outbound adapters, with a counter). Horizon: Next. Size: M. Depends on: none.
- Problem: Nothing in Specify prevents a shadow write from sending mail, payment or EDI. The reference shadow path does not suppress writes on the code read so far (Section 4.2 of the study).
- Proposal: Every outbound adapter in the new system accepts a shadow flag that records the call and does not send. A counter reports suppressed calls.
- Acceptance: The exit condition "zero outbound calls from the shadow path" passes in a shadow run. A test counts outbound calls with the flag set.
- Merged from: S2-03.

### M-82 Diff classification store
- Lands in: akka/ai-marketplace plugin (store); console view in M-95. Horizon: Next. Size: M. Depends on: M-81.
- Problem: Diffs are logged but not classified. The reference proxy keeps diff events in memory, capped at 200, and persists none.
- Proposal: A diff record with key, class and reason, stored per capability. Every diff in a shadow window carries a class.
- Acceptance: Every diff in a shadow window has a class. The unclassified count is zero before canary.
- Merged from: S2-04.

### M-83 Router contract for modes
- Lands in: akka/ai-marketplace plugin (generated router code, with akka/cli checks). Horizon: Next. Size: M. Depends on: M-01.
- Problem: The reference proxy's per-package modes and the reference model's single global mode disagree.
- Proposal: A router contract listing the modes, the per-capability keys and a mode endpoint, generated from the spec.
- Acceptance: The exit condition "router reports one mode per capability matching the record" passes against the reference implementation.
- Merged from: S2-02.

### M-84 Facade service template
- Lands in: akka/ai-marketplace plugin. Horizon: Later. Size: L. Depends on: M-97, M-83, M-81.
- Problem: A facade that routes per capability to the old system or a new Akka service is written again for each migration.
- Proposal: A template with per-capability mode, cohort key and shadow hooks, generated from the migration spec.
- Acceptance: The template passes conform with mode and shadow exit conditions.
- Merged from: S2-10.

### M-85 Feature-flag adapter with LEGACY default
- Lands in: akka/ai-marketplace plugin. Horizon: Later. Size: M. Depends on: M-15.
- Problem: No standard way exists to gate a new path by a flag in generated code. Flag status is a proposal, not a feature.
- Proposal: An OpenFeature provider configuration with a default of LEGACY and an evaluation context of capability and cohort.
- Acceptance: A flag service outage returns LEGACY for every capability in a test.
- Merged from: S2-14.

### M-86 Attestation conditions for customer traffic steps
- Lands in: akka/ai-marketplace plugin (sign-off exit condition kind). Horizon: Next. Size: S. Depends on: none.
- Problem: Traffic changes at the customer edge are not recorded as sign-off items.
- Proposal: Sign-off conditions "customer confirms edge switch for capability X" and "customer confirms the rollback path was tested", recorded with the person and time.
- Acceptance: Conform reports NOT_READY until both are signed.
- Merged from: S2-13.

### M-87 Archive verification exit condition
- Lands in: akka/ai-marketplace plugin (exit-condition kind), with checks run by the customer's command. Horizon: Later. Size: S. Depends on: none.
- Problem: Archive verification is a manual step that leaves no record conform can read.
- Proposal: An exit-condition kind that passes when a checksum manifest matches the archive contents and a sampled read-back passes. The sample and the reader are customer-supplied programs.
- Acceptance: The condition fails when a single byte changes in a fixture archive. It passes on the unchanged archive.
- Merged from: S6-04.

### M-88 Legal-hold sign-off exit condition
- Lands in: akka/ai-marketplace plugin (uses existing attest and signoff). Horizon: Later. Size: S. Depends on: none.
- Problem: Disposal can run without a hold check on record.
- Proposal: A sign-off exit condition on the disposal step that requires a named approver and a date, and that fails when the hold register entry is older than the disposal date.
- Acceptance: The disposal step reports NOT_READY when no sign-off exists, and READY_TO_SHIP after an attested sign-off.
- Merged from: S6-05.

### M-89 Generated cutover model with negative control
- Lands in: akka/ai-marketplace plugin (generated condition). Horizon: Later. Size: L. Depends on: TLC available in the build environment.
- Problem: Each capability's cutover protocol is written by hand, and no model is checked as an exit condition.
- Proposal: Generate a TLA+ module and configs from a template based on the reference module, with the capability's modes and write-set size, plus a negative-control config. Run TLC as an exit condition. Record the model hash and TLC version.
- Acceptance: The generated positive config passes. The negative config fails on the seeded bug. Both results are recorded with the model hash.
- Merged from: S4-07.

### M-90 Liveness properties for generated models
- Lands in: akka/ai-marketplace plugin (template in M-89). Horizon: Later. Size: M. Depends on: M-89.
- Problem: The reference model checks safety only, so a rollback that never completes passes.
- Proposal: Add weak-fairness liveness properties for promotion and fenced completion, and include the outage toggle in the fenced drain.
- Acceptance: The generated model checks the liveness property and fails on a seeded deadlock.
- Merged from: S4-08.

### M-91 Property tests from confirmed old-system runs
- Lands in: akka/ai-marketplace plugin. Horizon: Later. Size: L. Depends on: fixtures (M-54).
- Problem: Properties of the old system (idempotency, commutation) are not checked on the new one.
- Proposal: Derive candidate properties from recorded runs. Confirm each against the old system before use. Generate property tests from the confirmed set.
- Acceptance: Each generated property is confirmed on the old system before use. A seeded violation is found.
- Merged from: S4-12.

### M-92 Data inventory finding type
- Lands in: akka/ai-marketplace plugin (discovery finding type). Horizon: Next. Size: S. Depends on: none.
- Problem: Decisions about what not to migrate are implicit.
- Proposal: A discovery finding per data set with a decision (migrate, derive, archive, delete) and an owner. The service counts archived and migrated records per capability.
- Acceptance: Every data set in the inventory has a decision and an owner. Migrate decisions have a row count.
- Merged from: S3-14.

### M-93 Schema translation round-trip tests
- Lands in: akka/ai-marketplace plugin (generated fixtures), run by the migration service. Horizon: Later. Size: M. Depends on: M-38.
- Problem: Translation rules are verified only by hand.
- Proposal: Round-trip tests for each translated record type: old to new to old, compared field by field.
- Acceptance: Round trip is identity for the sampled records of each type. A field dropped in translation fails the test.
- Merged from: S3-12.

### M-94 Migration service scaffold from the plan
- Lands in: akka/ai-marketplace plugin (plan and specify commands). Horizon: Later. Size: L. Depends on: M-44, M-45.
- Problem: A migration service has the same components for every project, and writing it by hand repeats the work.
- Proposal: When the track is modernization, the plan phase emits a service spec with one capability entity, workflow, timer, view and endpoint per capability, and the exit conditions for each stage.
- Acceptance: A generated spec for two capabilities compiles, passes its unit tests, and lists one stage gate per transition.
- Merged from: S0-12.

## Local console

### M-95 Migration page
- Lands in: Local console (akka/cli internal/companion/specify). Horizon: Next. Size: M. Depends on: M-03, M-33, M-04.
- Problem: The console shows conditions and gates but no per-capability stage view. No view shows the mode, canary percent, mirror rate and diff rate together.
- Proposal: A page listing each capability with its current stage, readiness per prerequisite, the last transition, the mode and canary state, diff rates from M-82, and the evidence link. Each row links to its gate and evidence.
- Acceptance: The page renders from the migration service's API. Each row links to its gate and evidence. The page renders at 1280 by 720 without horizontal scrolling.
- Merged from: S0-13, S2-12, S7-12.

### M-96 Gap list and plan in the console
- Lands in: Local console. Horizon: Next. Size: S to M. Depends on: M-59, M-60, M-61.
- Problem: The console shows probe availability without the reason, and shows no gap list. The console repository was not read, so this is a proposal.
- Proposal: Show the gap list from M-59 with extension and count, the reason from M-60, and the plan from M-61 before a run starts.
- Acceptance: A run with .cbl files shows a gap line in the system map. A pick that needs source shows the flag name. A console run shows the plan and waits for confirmation.
- Merged from: D-13.

## Akka SDK samples and docs

### M-97 Migration router sample
- Lands in: Akka SDK samples and docs. Horizon: Next. Size: M. Depends on: M-31 (or the shadow is implemented in code).
- Problem: No sample shows a per-capability router that forwards to a legacy URL or a new service by mode.
- Proposal: A sample with an HTTP endpoint and a capability entity holding the mode, forwarding to an external HTTP target through the HTTP client provider and to an Akka service through the component client, with a sticky canary keyed on a conversation or request identifier.
- Acceptance: The sample passes integration tests for LEGACY, SHADOW and CANARY modes. The canary split holds within a stated tolerance over 1,000 requests.
- Merged from: S0-07.

### M-98 Idempotent consumer with sequence tracking
- Lands in: Akka SDK samples and docs. Horizon: Next. Size: M. Depends on: none.
- Problem: Akka delivery is at-least-once and does not deduplicate automatically (verified).
- Proposal: A reference consumer that records the last processed sequence per source entity in the same transaction as its effect, with a test that delivers each event twice.
- Acceptance: A duplicated delivery produces one effect. The duplicate-skip count is observable.
- Merged from: S3-09.

### M-99 Reverse-sync workflow sample
- Lands in: Akka SDK samples and docs. Horizon: Next. Size: M. Depends on: M-98, M-38.
- Problem: Reverse sync needs idempotent replay, dedupe keys and a stall policy. No sample exists.
- Proposal: A workflow that consumes new-system events through a consumer, writes to the old system with a deduplication token, records progress, and marks a failing record for review rather than blocking the consumer.
- Acceptance: Replaying the same event three times writes once. A record that fails five times is parked and does not stall later records.
- Merged from: S0-08.

### M-100 Fence and drain template for Akka services
- Lands in: Akka SDK samples and docs (a template; a generator is possible later). Horizon: Next. Size: L. Depends on: none.
- Problem: The reference fence has eleven limits (study, Stage 5). Each team that builds a fenced drain would re-derive them.
- Proposal: A template for a fence and drain in an Akka service: persisted per-capability mode and fence, a write barrier, a drain that stays fenced on failure, a flip only on zero diff, and a per-record ID mapping table.
- Acceptance: A test kills the process mid-drain and restarts it with the fence still active. A test raises a write during the drain and sees it refused. A test shows a non-zero diff does not flip the mode.
- Merged from: S5-02 (fence and drain part; the ID mapping part is in M-38).

### M-101 Session pinning for capabilities that move
- Lands in: Akka SDK samples and docs (router code in the new system). Horizon: Next. Size: M. Depends on: none.
- Problem: No session affinity exists for capabilities that move. A session started on the old system can continue on the new one with missing state.
- Proposal: A session map keyed by session identifier that pins open sessions to their starting target. New sessions follow the mode. A drain timeout is set in the plan.
- Acceptance: A session started on LEGACY stays on LEGACY across a mode change until it ends or the drain timeout passes.
- Merged from: S2-08.

### M-102 Fence token, per-package lock and idempotency keys
- Lands in: Akka SDK samples and docs (new-system write code). Horizon: Next. Size: S. Depends on: M-83.
- Problem: The reference fence is a single state with no token or lock, and the allergy writeback is not idempotent.
- Proposal: A fence token per rollback, a lock per package, and request-derived idempotency keys on every write.
- Acceptance: Two concurrent rollback requests on one package result in one fence. A repeated writeback with the same key creates one record.
- Merged from: S2-16.

## Counts by landing and horizon

| Lands in | Now | Next | Later | Total |
|---|---|---|---|---|
| Migration service | 3 | 15 | 10 | 28 |
| Akka platform | 1 | 8 | 2 | 11 |
| akka/cli | 6 | 17 | 5 | 28 |
| akka/ai-marketplace plugin | 3 | 14 | 10 | 27 |
| Local console | 0 | 2 | 0 | 2 |
| Akka SDK samples and docs | 0 | 6 | 0 | 6 |
| **Total** | **13** | **62** | **27** | **102** |

Now items: M-01, M-03, M-09 (migration service); M-29 (Akka platform); M-40, M-41, M-42, M-43, M-59, M-60 (akka/cli); M-68, M-69, M-74 (plugin).

## Mapping of original research IDs

Each of the 122 identifiers in the nine files appears once. Where one original item was split across two consolidated items, both are listed.

| Original ID | File | M ID |
|---|---|---|
| S0-01 | 0 | M-30 |
| S0-02 | 0 | M-29 |
| S0-03 | 0 | M-31 |
| S0-04 | 0 | M-32 |
| S0-05 | 0 | M-33 |
| S0-06 | 0 | M-34 |
| S0-07 | 0 | M-97 |
| S0-08 | 0 | M-99 |
| S0-09 | 0 | M-40 |
| S0-10 | 0 | M-44 |
| S0-11 | 0 | M-45 |
| S0-12 | 0 | M-94 |
| S0-13 | 0 | M-95 |
| S1-01 | 1 | M-69 |
| S1-02 | 1 | M-72 |
| S1-03 | 1 | M-23 |
| S1-04 | 1 | M-24 |
| S1-05 | 1 | M-25 |
| S1-06 | 1 | M-42 |
| S1-07 | 1 | M-73 |
| S1-08 | 1 | M-26 |
| S1-09 | 1 | M-27 |
| S2-01 | 2 | M-01 |
| S2-02 | 2 | M-83 |
| S2-03 | 2 | M-81 |
| S2-04 | 2 | M-82 |
| S2-05 | 2 | M-46 |
| S2-06 | 2 | M-07 |
| S2-07 | 2 | M-08 |
| S2-08 | 2 | M-101 |
| S2-09 | 2 | M-30, M-31 |
| S2-10 | 2 | M-84 |
| S2-11 | 2 | M-15 |
| S2-12 | 2 | M-95 |
| S2-13 | 2 | M-86 |
| S2-14 | 2 | M-85 |
| S2-15 | 2 | M-74 |
| S2-16 | 2 | M-102 |
| S3-01 | 3 | M-02 |
| S3-02 | 3 | M-05 |
| S3-03 | 3 | M-05 |
| S3-04 | 3 | M-06 |
| S3-05 | 3 | M-07 |
| S3-06 | 3 | M-09 |
| S3-07 | 3 | M-26 |
| S3-08 | 3 | M-38 |
| S3-09 | 3 | M-98 |
| S3-10 | 3 | M-36 |
| S3-11 | 3 | M-37 |
| S3-12 | 3 | M-93 |
| S3-13 | 3 | M-10 |
| S3-14 | 3 | M-92 |
| S3-15 | 3 | M-47 |
| S4-01 | 4 | M-42 |
| S4-02 | 4 | M-41 |
| S4-03 | 4 | M-51 |
| S4-04 | 4 | M-52 |
| S4-05 | 4 | M-53 |
| S4-06 | 4 | M-54 |
| S4-07 | 4 | M-89 |
| S4-08 | 4 | M-90 |
| S4-09 | 4 | M-28 |
| S4-10 | 4 | M-78 |
| S4-11 | 4 | M-58 |
| S4-12 | 4 | M-91 |
| S4-13 | 4 | M-57 |
| S4-14 | 4 | M-56 |
| S4-15 | 4 | M-55 |
| S5-01 | 5 | M-77 |
| S5-02 | 5 | M-38, M-100 |
| S5-03 | 5 | M-36 |
| S5-04 | 5 | M-78 |
| S5-05 | 5 | M-06 |
| S5-06 | 5 | M-09 |
| S5-07 | 5 | M-01 |
| S5-08 | 5 | M-19 |
| S5-09 | 5 | M-35 |
| S5-10 | 5 | M-39 |
| S5-11 | 5 | M-14 |
| S5-12 | 5 | M-79 |
| S5-13 | 5 | M-75 |
| S5-14 | 5 | M-18 |
| S5-15 | 5 | M-80 |
| S6-01 | 6 | M-11 |
| S6-02 | 6 | M-11 |
| S6-03 | 6 | M-49 |
| S6-04 | 6 | M-87 |
| S6-05 | 6 | M-88 |
| S6-06 | 6 | M-76 |
| S6-07 | 6 | M-50 |
| S6-08 | 6 | M-13 |
| S6-09 | 6 | M-12 |
| S6-10 | 6 | M-74 |
| S6-11 | 6 | M-16 |
| S6-12 | 6 | M-17 |
| S7-01 | 7 | M-01 |
| S7-02 | 7 | M-03 |
| S7-03 | 7 | M-40 |
| S7-04 | 7 | M-48 |
| S7-05 | 7 | M-22 |
| S7-06 | 7 | M-04 |
| S7-07 | 7 | M-14 |
| S7-08 | 7 | M-14 |
| S7-09 | 7 | M-20 |
| S7-10 | 7 | M-75 |
| S7-11 | 7 | M-21 |
| S7-12 | 7 | M-95 |
| S7-13 | 7 | M-43 |
| D-01 | 8 | M-59 |
| D-02 | 8 | M-60 |
| D-03 | 8 | M-61 |
| D-04 | 8 | M-63 |
| D-05 | 8 | M-62 |
| D-06 | 8 | M-68 |
| D-07 | 8 | M-70 |
| D-08 | 8 | M-71 |
| D-09 | 8 | M-65 |
| D-10 | 8 | M-64 |
| D-11 | 8 | M-67 |
| D-12 | 8 | M-66 |
| D-13 | 8 | M-96 |
| D-14 | 8 | M-51 |

Total original identifiers mapped: 122 (files 0 to 8: 13, 9, 16, 15, 15, 15, 12, 13, 14).

## Items with no identifier in the files

These items have no research identifier. Each is covered by a consolidated item.

- File 0, section 4 (proposed architecture): the components map to M-01 (CapabilityEntity), M-36 (CutoverWorkflow), M-05 (CdcHeartbeatConsumer), M-14 (EvidenceConsumer), M-95 (StageView) and M-33 (MigrationEndpoint). The timed action (ReadinessTimer) is part of M-03.
- File 1, section 8 (states DEFERRED, RETAINED): M-01.
- File 2, readiness signals R2-01 to R2-13: R2-01 is RC-04; R2-02 is RC-10; R2-03 and R2-04 are RC-11; R2-05 is RC-02; R2-06 is RC-12; R2-07 is RC-13; R2-08 is RC-05; R2-09 is RC-15; R2-10 is RC-19; R2-11 is RC-40; R2-12 is RC-06; R2-13 is RC-30. All are in the study catalogue (Section 2.3).
- File 3, section 4 (readiness signals): M-05, M-06, M-09, M-10, M-47.
- File 4, section 5 (readiness signals) and section 6 (parity record): RC-27 to RC-34; M-42.
- File 5, section 3 (readiness signals): RC-14, RC-22, RC-23, RC-25, RC-26, RC-37 to RC-39; M-35.
- File 6, section 3 (readiness signals): RC-44 to RC-53; M-11, M-12, M-13, M-16, M-87, M-88.
- File 7, section 6 (control table): M-19. Section 7 (audit record): M-04. Section 5 (dashboard): M-95. Section 3 (readiness signals): RC-09 to RC-11, RC-24, RC-36, RC-41, RC-42.
- File 8, section 4 (competitor patterns) and section 5.10 (caching): M-62.
