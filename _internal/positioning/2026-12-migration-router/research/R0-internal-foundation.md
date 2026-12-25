# R0: Internal evidence foundation for the migration router

Status: draft for Tyler. Date: 2026-12-10.
Confidential: new IP, internal to Akka. Not for publication.

## Scope

This file states what the existing internal research establishes for the migration router. The router is a new infrastructure component. It carries traffic and data between an old system and its replacement, one capability at a time. It manages the step-by-step transition and the rollback, and it stays in place until the old system is decommissioned. It is deployed inside the Akka platform's infrastructure and security domain, with its own IP and its own lifecycle. Akka Optimize's gateway router is an inspiration only, and this file assumes no shared code.

This file does not design the router. It sets out the evidence the design and the three external studies start from.

Three phases frame the file. Phase 1 is migration planning, in the Plan station of Akka Specify. Phase 2 is migration observability, which shows state only. Phase 3 manages the active parts of a migration, and the router's first release belongs to phase 3.

## 1. Summary

The research establishes that no Akka platform surface moves a percentage of traffic, copies a request to a second service, or fences a whole service for a migration. Ingress routes match a host and a path prefix and send to one service (R0 §2.1; R2 §3). The router supplies the traffic, shadow, canary and fence mechanisms that the platform lacks.

The research also records the failure modes that the router must close. The reference build's fenced rollback returns the package to CUTOVER when a drain fails, flips the mode when the post-rollback diff is not zero, keeps its modes in process memory, and does not wait for writes that were admitted before the fence (R5 §2.2, limits 1, 2, 3 and 5). The router becomes the one component that writes to the old system during reverse sync. The research rule that the migration service never writes to the old system applies to the migration service, and it does not extend to the router (R5 §3; OR5 §2.3).

The capability state splits into two variables. One is the stage that Specify records, and the other is the mode that the router enforces. Phase 1 planning has to capture routes, data keys, protocols, network reach and grants before the router can run a step. Design decision 7 and the design's rule against buttons must change before phase 3 starts (DES §2, §6).

The external studies have three open questions that the internal research cannot settle. The first is whether an Akka service can open a non-HTTP TCP session to a customer host. The second is how to define a high-water mark across a capability's entities when Akka orders events per source instance and not globally. The third is how the router keeps its mode and fence consistent under a network partition. The research also does not measure route propagation time, and it does not confirm that the reference shadow path suppresses writes.

## 2. Source key and citation form

Citations give the file and the section. Paths are relative to `C:\Users\tyler\competition\_internal\positioning\`.

| Key | File |
|---|---|
| BRIEF | `2026-12-migration-strategies/research/_brief.md` |
| R0 to R8 | `2026-12-migration-strategies/research/0-akka-platform.md` through `8-discovery-and-probes-market.md`. R1 is replacement, R2 traffic, R3 data, R4 proof, R5 rollback, R6 decommission, R7 control landscape |
| BL | `2026-12-migration-strategies/backlog.md`, items M-01 to M-102 |
| SJ | `2026-12-migration-strategies/study.html`, cited by section number as it appears in the plain text |
| DES | `2026-12-migration-observability/design.md`, decisions 1 to 11 in §2 |
| ST | `2026-12-migration-observability/stories.md`, cited by story ID |
| OR1 to OR5 | `2026-12-migration-observability/research/1-product-landscape.md` through `5-active-management.md` |
| CLI | akka/cli at `origin/main` 38365c4, read 2026-12-10 through `git show`. The research cites earlier commits (see §8) |
| OPT | `C:\Users\tyler\go\pkg\mod\github.com\akka\akka-optimize@v0.13.0\docs\gateway-router.md`, read directly |

The reference build (`ahayden04/vista-akka`) is cited only as the research describes it. The research read its source through a summarizing fetch (R2 §2.9) and through the GitHub API (R3 §2.10, R5 §2.2). This file did not open the repository.

Each fact carries one of three marks. "Verified" means the source the research cites was read in that research, or the CLI or Optimize source was read in this pass. "Research" means the research file states the fact and this pass did not re-check it. "Unconfirmed" means the research flags the fact as unresolved.

## 3. What the research establishes, by plane

### 3.1 Traffic plane

- **T1. Ingress matches a prefix and sends to one service.** The route descriptor has `name`, `prefix`, `route.service` and `allowStreaming`. It has no weight, header, method, mirror or session-affinity field. Verified (R0 §2.1; R2 §3; DES §3.1).
- **T2. Streaming timeout.** A request or stream ends after 60 seconds unless its rule sets `allowStreaming`, which raises the limit to 30 minutes. Verified (R0 §2.1; R2 §3).
- **T3. The one percentage split is for model calls.** The Optimize routing ruleset has a `canary` outcome with `candidatePercent` from 0 to 100, two decimals. It keeps one conversation on one arm. It applies to model calls through the inference gateway and does not route a service. Verified (R0 §2.6; OPT, "Running a canary", line 659).
- **T4. Route propagation time is undocumented.** The time from a route change to the first request on the new rule is not in the pages read. Measurement is M-29. Research (R0 §2.1; BL M-29).
- **T5. Akka routes do not reach a URL outside Akka.** An old system outside Akka is reached only through an Akka service that makes an HTTP call with `HttpClientProvider`, or through an edge outside Akka. Research (R0 §2.1, "Hostname-to-service mapping").
- **T5a. The egress policy names ports and protocols.** The CLI egress rule accepts ports with `TCP`, `UDP` or `SCTP` and CIDR peers. An `akka-service` port option also exists. Verified (CLI `cmd/akka/network_policy.go`, `networkPolicyPortHelp` and `add egress-rule`). The policy layer therefore admits a TCP destination. Whether a service can speak a non-HTTP protocol over that TCP connection is not established (see §7.1, Q1).
- **T6. Probes speak HTTP only.** Live probes make HTTP calls against a declared copy, and no other target kind exists on the main branch. Verified (R0 §2.5; R8 §2.2; OR3 §1b). This limits the Specify side of the parity checks. It does not limit the router's own protocol adapters.
- **T7. Mirroring is standard in proxies and absent from Akka.** Envoy `request_mirror_policies` takes a `runtime_fraction`, and an unset fraction mirrors every request. Istio `mirror` and `mirrorPercentage` fire and forget, and they discard the mirror response. Verified from the Envoy and Istio references (R2 §2.3). Akka has no mirror field (R2 §3).
- **T8. Two shadow tools block writes by default.** Diffy ignores POST, PUT and DELETE unless `-allowHttpSideEffects=true` is set. Scientist is documented as "only safe for wrapping methods that aren't changing data." Verified from both READMEs (R2 §2.3; R2 §2.9).
- **T9. The research names six protocol families, each with its own divert point.** HTTP divert at a route or proxy. The VistA `[XWB]` broker is binary RPC on TCP 9435 in the reference, and it needs a decoder that reads the RPC name from each frame (R2 §2.8). HL7 v2 over MLLP uses the framing bytes `0x0B` for start and `0x1C 0x0D` for end, verified from the `hl7v2` crate source (R2 §2.8). Message queues divert by topic, and two live consumers on one queue split its messages (R2 §2.8, research note). 3270 screen flows divert at a terminal front end or a web front end (R2 §2.8). Batch files divert at the file landing point (R2 §2.8, unverified).
- **T10. MLLP shadow ACK.** Under shadow, the new system's HL7 ACK must not reach the sending system, or the sender counts two acknowledgments. The ACK and NAK semantics that the router must preserve were not read from a primary source (R2 §2.8).
- **T11. Shadow suppression in the reference is unconfirmed.** The research reports that the SHADOW read path calls both systems, that the writeback endpoint has no mode check, and that the `/akka/` proxy forwards without consulting the mode (R2 §2.9). That read used a summarizing fetch. R5 read the rollback handler through the GitHub API and treats the claim as unconfirmed (SJ §8.3, "SHADOW write claim"). Unconfirmed.
- **T12. The topology decides who controls a switch.** Four placements appear in the research: customer edge, Akka in front, sidecar, and in-process. Customer edge is controlled by customer operations. Akka in front is controlled by whoever operates the Akka service (R2 §4). The deciding factor is whether customer traffic reaches Akka first (BRIEF, "Three levels of control"; R0 §1; SJ §3).
- **T13. Session affinity.** The platform has no session affinity field (R0 §2.1; R2 §3). The research proposes a session map at the router keyed by session ID, with a drain timeout set in the plan (R2 §2.10; BL M-101). A 3270 session cannot switch mid-flow, so the switch takes effect at the next transaction start (R2 §2.10).
- **T14. Mirror cost is unmeasured.** The sources give no latency or capacity figures for buffering a request body to copy it (R2 §2.11).
- **T15. Analysis semantics.** Argo Rollouts aborts on a background failure and pauses on an inconclusive run. A metric with no conditions yields an inconclusive run (R7 §2.3; OR5 §3). The Spinnaker judge forces the score to 0 when half or more metrics have no data (R7 §2.3; OR5 §3). The Google SRE canarying chapter gives the response to a bad canary as "pause and roll back the deployment, or perhaps contact a human" (R5 §2.9).

### 3.2 Data plane

- **D1. Reverse sync is the path back to the old system.** Once the new system has accepted writes that the old system lacks, a route flip alone loses or forks data. A fenced drain with reverse sync is the required path (R5 §1, §2.1, §2.2).
- **D2. Bidirectional replication is not a substitute.** AWS DMS documents that its bidirectional replication "isn't intended as a full multi-master solution" and has no conflict detection. It applies only where each row is written on one side (R3 §2.9, S-7).
- **D3. The reference fenced drain runs in seven steps.** Entry accepts only three packages and the modes SHADOW or LEGACY as targets. The fence is set under a mutex. The authoritative read comes next. A fresh snapshot of the old site follows. Replay is idempotent by IEN. The post-replay snapshot is diffed. The mode flips and the fence clears (R3 §2.10; R5 §2.2). A drill on live data reported zero double writes for three packages (R5 §2.2, drill report).
- **D4. Reference limits on the drain.** Research lists nine code-level limits (R5 §2.2). They are: (1) a failed drain releases the fence and returns the package to CUTOVER; (2) the mode flips whether or not the diff is zero; (3) writes admitted before the fence are not drained before the authoritative read; (4) the fence covers one path; (5) the mode map is in memory and starts at LEGACY; (6) replay is keyed by IEN, so two allocators can collide; (7) replay is not atomic; (8) only three packages have a rollback path; (9) the drill ran on live data. Limit 4 is the bypass gap. Limit 3 is the in-flight gap. Both are required in the router's design.
- **D5. Consumer delivery.** Akka consumers deliver at least once. A consumer whose handler throws redelivers the same message and stalls until the fault is fixed. `ignore()` skips a message (R3 §2.11; R0 §2.3). Verified in the consuming-and-producing docs as cited by R3.
- **D6. Ordering is per source instance.** Akka documents that events "are ordered per source instance, not globally across every entity." Per-entity order on the broker holds only when the producer sets the CloudEvents subject to the entity ID (R3 §2.11; R3 §3). A capability spans many entities. The platform therefore gives no single sequence that marks the end of a capability's writes. A fence high-water mark has to be built from per-entity positions (derived from D6; see §7.2, Q2).
- **D7. Idempotency.** The receiver must make repeated processing safe. Akka offers idempotent updates or sequence tracking. External calls need a deduplication token that the destination enforces. An in-memory set in a consumer does not deduplicate across instances or regions (R3 §2.11).
- **D8. The ID mapping is a single table.** The mapping is written in the same transaction as the first write for an entity. It is immutable, and it is queryable in both directions. An unmapped record is a reconciliation failure, not a skipped row (R3 §2.12; BL M-38). The reference keys replay on IEN, which the research names as a collision risk (R5 §2.2, limit 6).
- **D9. Reconciliation metrics.** Row count, checksum, per-entity hash, drift rate, repair count and time to consistent. A mismatch is re-checked once before it counts. The comparison runs on entities unchanged for the lag window (R3 §2.13; BL M-26).
- **D10. Change-capture precedents.** gh-ost cuts over with a sentry table, and a timeout leaves the original table in place (R3 §2.15, S-6). Ghostferry's inline verifier computes row fingerprints during the copy and at cutover (R3 §2.13, S-21).
- **D11. Source-side risks.** A PostgreSQL logical slot that is not consumed holds WAL and can fill the source disk. If the connector is down longer than log retention, a re-snapshot is needed (R3 §2.2). These risks sit on the customer's database.
- **D12. The router writes into a legacy schema.** The reference writes replayed records into FileMan globals and their cross-references (R3 §2.10 step 5; R5 §2.2 step 4). The research calls Akka-side replay into the old system a customer-owned adapter with a grant (R5 S5-03). Translation is code and tests, verified by parity (R3 §2.14).
- **D13. Event history import is unverified.** Whether an event-sourced entity accepts historical events with old timestamps and sequence numbers is not verified (R3 §3; BL M-37).
- **D14. Reverse-sync readiness.** Backlog and lag are proposed as RC-22 and RC-23. The source is an Akka consumer offset or a journal query, which the research names as a proposal (SJ §2.3; R5 §3).

### 3.3 Control plane

- **C1. Two sets of states exist.** The design lists five stages: Not started, Shadow, Canary, New system and Retired (DES §3.1). The study merges six state sets into one lifecycle (SJ §2.2). The reference router uses four modes: LEGACY, SHADOW, CUTOVER and ROLLBACK_FENCE (R2 §2.2; BRIEF).
- **C2. Modes live in memory.** The reference keeps per-package modes in a map guarded by a mutex. Every package starts at LEGACY, so a restart returns every package to LEGACY (R2 §2.2; R5 §2.2, limit 5). The TLA+ model uses one global mode, while the proxy uses one per package (R2 §2.2; R4 §2.1).
- **C3. The fence has no token and no lock.** The fence is one boolean-style state per package, with no lock and no token. Two concurrent rollbacks on one package are not guarded (R2 §2.2; OR5 §3, reference row).
- **C4. Permissions on Optimize actions.** An experiment action needs `optimize.routing.experiments.control`. Setting or lifting the routing lock needs `optimize.routing.lock.control`. The token's `sub` is recorded as the author. Optimize has no second approver (OPT, "Locking routing changes", lines 1591 and 2444; OR5 §4.3).
- **C5. Optimize actions run one at a time.** The actions are start, advance, hold, resume, roll-back, promote and release. While one action is unfinished, another is refused with `action-in-progress`. A failed promote blocks other actions until a roll-back or a resend (OPT, "Actions", line 1265, and "One action at a time", line 1471; OR5 §3, §5 O4).
- **C6. Optimize limits act on a timer.** `onCrossed` takes `notify` as its default, and `hold` and `roll-back` are opt-in. The check runs hourly and at most one action takes effect per window (OPT, "Checking the limits", line 1354; OR5 §2.1).
- **C7. The Optimize routing lock keeps no history.** The lock refuses routing writes for the whole gateway, and its documentation says it keeps no history (OPT, line 1547; OR5 §2.1, §5 O5).
- **C8. Specify's control verbs.** `akka specify ship` has review and release tiers. It runs organization-declared steps only after a dry run and `--execute`. Exit conditions have three forms, command, test and sign-off, with autonomy values `auto`, `human-signoff` and `attested` (CLI `cmd/akka/sdd.go`, `ship` command; R0 §2.5). The gate kinds include `cutover-plan` (CLI `internal/record/gates.go`, line 49 at 38365c4, verified).
- **C9. Specify has no stage verb.** The ship command has no stage concept. A `stage` argument is proposed as BL M-45 (R0 §2.5; OR5 §2.1).
- **C10. Approval is recorded only inside Specify.** A gate approval records the digest of the version approved (CLI `internal/record/gates.go`, lines 22 to 38, as cited in OR5 §2.1). The sources read do not establish how the console or the CLI identify the person who acts (OR5 §8, item 1).
- **C11. Customer steps are requests with a read-back.** The stage changes only when a read-back check passes, or when the named owner records an attestation with an expiry. The request itself never changes the stage (OR5 §4.2, steps 1 to 5).
- **C12. Approval needs the same permission as the action.** Kargo requires a manual approval to carry the same permission as the promotion (R7 §2.3, §6; OR5 §3.1, point 4).
- **C13. Stopping traffic needs no second approval in the precedents.** Argo Rollouts aborts without a human step. Optimize gates hold and resume on the control permission (R7 §6; OR5 §3.1, point 1; OR5 §4.3).
- **C14. Drift tools report and do not remediate.** HCP Terraform, CloudFormation and Terraform plan each compare observed state with declared state, timestamp the result, and leave the fix to a person (R7 §2.4; OR5 §3.1, point 7).

### 3.4 Evidence plane

- **E1. The parity result has three counts.** Matched, mismatched and ignored, with a window (OR3 §1b; ST P2-11; R4 §6).
- **E2. Parity results are not stored today.** `akka specify fixtures replay` prints one line per fixture and a count, and it writes no report to disk (OR3 §1b, G5; DES §3, "Parity"). The approved run-event design is `events.jsonl` (OR3 §1f).
- **E3. The zero-mismatch bound.** A one-sided 95 percent bound on the mismatch rate, from zero mismatches in n independent comparisons, is 1 minus 0.05 to the power 1/n. At n equal to 2,995 the bound is 0.09997 percent, and at n equal to 2,994 it is 0.10001 percent. So 2,995 is the smallest sample that passes a 0.1 percent threshold. This pass recomputed the figure. Verified (R4 §3.13; SJ §4.3; BL M-41).
- **E4. Reference figures.** 2,424 of 2,437 deterministic read RPCs are zero diff (99.5 percent). 2,424 of 2,482 live-callable RPCs are zero diff (97.7 percent). 230 of 252 held-out scenarios are zero diff (91.3 percent). The data files were read through the GitHub API (R4 §2.4; SJ §4.2). The split of the held-out set is not described in the file. The brief's phrase "unseen patients" is unverified (R4 §2.4).
- **E5. The reference diff store.** Diff events are kept in memory, capped at 200, and none is persisted (BL M-82, citing a code read in R2 §2.4). Unconfirmed at line level.
- **E6. Counters at the edge and the router.** The migration service compares the router's request counter with the edge counter over five minutes, and it accepts a ratio within an agreed tolerance (R4 §5; SJ RC-08).
- **E7. Diff store currency.** The last diff timestamp and count per capability, with an interval set for each capability (SJ RC-07; R4 §5).
- **E8. Evidence per transition.** Each transition is an append-only record with the actor, the entry criteria with results, the readings used with their detection method and age, attestations with expiry, and refusals (R7 §7; DES §2.6; OR5 O1; BL M-04).
- **E9. The rollback drill is evidence.** The drill record holds the date, the code versions, the diff result and the second-run result. A drill older than its interval reads as stale. The interval is 90 days as proposed, and a router change resets it (R5 §2.13; BL M-18, M-78).
- **E10. Stale is not zero.** A result older than its maximum age counts as not ready, and an unknown reading is shown as "No reading since" (DES §2 decision 6; R7 §3; OR2 §12).
- **E11. The brief's 132-state figure is unverified.** The TLA+ module was read in full. The state count and the claim that TLC catches the negative control were not reproduced (R4 §2.1, §2.2).

### 3.5 Lifecycle plane

- **L1. The router sits in the request path for the old system.** If the router fails, traffic for both systems fails. Research records this as "a facade outage stops both systems" (OR5 §7; R2 §2.1, failure modes).
- **L2. Rolling updates run old and new side by side.** Calls by service name can reach an instance on an older version. A new instance is not ready until its `onStartup` completes (R0 §2.2).
- **L3. Service operations.** `akka services pause` scales to zero and keeps data. `restore` recovers a service deleted within two weeks. No command rolls a service back to a prior image, and the only path is a redeploy of an older image (R0 §2.2, §3).
- **L4. Region primary changes.** Primary selection is `request-region` or `pinned-region`. A change to the primary needs `none` first, which makes the regional state read-only (R0 §2.2).
- **L5. The old system stays warm until decommission.** Its write path is tested on a schedule. Its certificates and credentials are renewed. Its schema must read the records the new system writes (R5 §2.5).
- **L6. Decommission order.** Last-caller evidence comes from three sources: the router's request log, database sessions, and network flows. Then the old system goes read-only, its archive is verified, its security items are removed, and it is retired (R6 §2.1, §2.2, §2.6, §4).
- **L7. Transitional components.** Adapters, mimics, flags and interceptors are transitional. Each one needs a removal condition and a register entry (R1 §2.3, "Transitional Architecture"; BL M-27). A facade's removal condition is zero calls to the old endpoint for a stated period (BL M-73; R1 §9, S1-07). The router is transitional by this rule.
- **L8. Router state survives a restart.** A restart during CUTOVER keeps the mode, and a restart during FENCING resumes the drain or stays fenced (R5 S5-09; BL M-35).
- **L9. Versions appear in every drill record.** The drill records the code versions of the new system, the proxy and the old system, and a router change makes the drill stale (R5 §3, row "Reverse-sync path tested within N days"; R5 §5, S5-14).

### 3.6 Security plane

- **S1. Route-level controls.** Route TLS takes a client validation CA and a server certificate. Route validation takes client-certificate subject matches and HTTP basic. Service ACLs are set with `@Acl`. Endpoints take a token (R0 §2.1, §2.3; SJ §2.7).
- **S2. Service identity and secrets.** The service descriptor has `workloadIdentity` and an `env` entry can take a `valueFrom.secretKeyRef` (R0 §2.2).
- **S3. Egress is a network policy.** Egress rules name ports, protocols and CIDR peers (CLI `network_policy.go`, verified). Research notes the platform's egress reach is HTTP for services (R0 §2.1).
- **S4. Role-gated mode changes.** The reference mode endpoint is `POST /api/modes/` and needs a JWT with the role `STRANGLER_OPERATOR`. The rollback endpoint checks the same role. The rollback drill checks that an unauthenticated call returns 401 and a clinician-role call returns 403 (R2 §2.2; R5 §2.2).
- **S5. The migration service never writes to the old system.** The only write it may make is an approved probe write to a reserved record (R5 §3; R7 §3; OR5 §2.3; R7 S7-03). This rule governs the migration service. The router must write to the old system during reverse sync, so the research rule does not cover it (see §8).
- **S6. Least-privilege capture.** A dedicated replication user is recommended over a superuser. The grant check looks for the privileges the connector needs and flags a superuser (R3 §2.2, §4; SJ RC-19).
- **S7. Shadow suppression.** Each outbound adapter has a shadow mode that records the call and does not send it. A counter reports the suppressed calls (R2 §2.9; BL M-81; SJ RC-06).
- **S8. External effects.** Each external effect type is compensable, idempotent or irreversible. A send of an irreversible type needs a recorded approval first (R5 §2.11; BL M-39).
- **S9. Credential retirement.** Revoke grants, disable the account, then delete it after the audit retention period. Keep the archive signing keys (R6 §2.6; BL M-13).
- **S10. Audit trails in regulated archives.** The SEC rule for broker-dealers allows either WORM storage or an audit-trail system with a complete timestamped log of changes and deletions (R6 §2.3, S-4). Binding text was not read.
- **S11. Actor identity.** Optimize records the token subject for every action. Specify's actor identity for the console and CLI is open (C4; OR5 §8, item 1).

## 4. Backlog items the router absorbs

Terms used in the table:

- **Router does work**: the router runs, enforces, stores or serves the item's mechanism.
- **Supplies a reading**: the router produces a reading that a Specify item or a platform item consumes. The item itself does not move into the router.
- **Stays a Specify item**: whether the item's record, gate or screen remains in Specify. "Yes" means it stays in full. "Partly" means its mechanism moves in part. "No" means the item lands in the router or on the platform.

### 4.1 Items the router does work on

| ID | Title | Plane | What the router does | Stays a Specify item |
|---|---|---|---|---|
| M-01 | Per-capability lifecycle state machine | Lifecycle | Holds the mode, the fence and the hold flag for each capability. Refuses a mode change that is out of order. | Partly. Specify keeps the stage record and its history (DES §2 decision 3). |
| M-02 | Data-track state variable | Data | Holds the fence and the reverse-sync state that the data track reads. | Partly. Other data states come from customer and platform sources. |
| M-06 | Old-system grant and reverse-sync write-path check | Security | Runs the write-path check through its own adapter. The grants stay with the customer. | Partly. The readiness record stays in Specify. |
| M-07 | Edge, DNS, TLS and network probes | Traffic | Probes its own path to the old system (SJ RC-12) and the edge path to itself (SJ RC-09). DNS and customer certificates stay with the customer. | Partly. |
| M-08 | Protocol handshake probes | Traffic | Implements the handshake in each protocol adapter (XWB sign-on, MLLP test message with ACK, 3270 logon) and reports the reply. | Partly. The probe contract stays in akka/cli. |
| M-11 | Last-caller detection from router and flow logs | Evidence | Keeps the last request per old route for every call that passes the router. Flow logs stay with the customer. | Partly. |
| M-14 | Canary analysis loop | Traffic | Applies the canary share and keeps the per-target error, latency and diff counts. | Partly. The analysis and the pause rule stay in Specify (OR5 §4.4). |
| M-15 | Cohort mapping with one owner | Traffic | Enforces the cohort map and counts requests that carry no cohort key. | Partly. The owner and the change audit stay in Specify. |
| M-18 | Drill cadence record | Evidence | Runs the rollback drill on a copy and emits the drill record with code versions. | Partly. |
| M-19 | Roles, two-approver rule and automatic route-flip rule | Control | Requires the role on each mode and fence action, as the reference does for `STRANGLER_OPERATOR`. | Partly. Approvals are recorded in Specify. |
| M-25 | Wave plan with pause rule | Lifecycle | Enforces a pause as a hold on the capability's mode. | Partly. |
| M-26 | Reconciliation runner with drift and wave block | Data | Runs reconciliation over the ID mapping during reverse sync and at cutover, through its own adapter. | Partly. The wave block stays in Specify. |
| M-28 | Trace validation of the router's transition log | Evidence | Writes the structured transition log that the checker reads. | Partly. The checker stays in Specify. |
| M-29 | Route change propagation time | Traffic | Measures the router's own mode-flip time, which replaces route propagation as the rollback time for migration traffic. | No. The platform measurement stays for ordinary routes. |
| M-30 | Weighted route rules at ingress | Traffic | Provides the weighted split for migration traffic. | No. Superseded for migration traffic. |
| M-31 | Mirror route rule | Traffic | Provides the shadow copy and returns the primary response. | No. Superseded for migration traffic. |
| M-32 | Per-route metrics | Evidence | Emits request counts per capability and destination. | Partly. Platform metrics stay with the platform. |
| M-33 | Read API for migration state | Control | Serves the mode, fence, hold and counters. | Partly. Rollout status still needs the platform read API. |
| M-34 | Service-level fence | Lifecycle | Fences writes that pass the router. | Partly. Writes that bypass the router still need a service fence (R5 §2.2, limit 4). |
| M-35 | Mode and fence persistence in the capability entity | Control | Persists the mode and the fence and reads them at start. | No. Router item. |
| M-36 | Durable reverse-sync workflow with fenced drain | Data | Runs the reverse-sync workflow and the fenced drain, with a barrier before the authoritative read. | No. Router item. |
| M-37 | Event-history import for event-sourced entities | Data | Runs the import as a data-path job under the ID mapping. | Partly. Feasibility is open (R3 §3). |
| M-38 | ID mapping table | Data | Holds the mapping in both directions and checks for collisions at write time. | No. Router item. |
| M-42 | Per-capability parity record | Evidence | Writes per-request comparison results into the diff store. | Partly. The record schema and the gate stay in Specify. |
| M-44 | Stage-transition exit-condition gate | Control | Refuses a mode change that has no recorded stage transition (proposal, see §5.4). | Partly. The gate stays in Specify. |
| M-45 | Stage argument on ship | Control | Carries out the stage's Akka-side steps through the router's API, after the dry run. | Partly. The ship verb stays in Specify. |
| M-52 | Versioned normalization rules and diff classes | Evidence | Applies the rule version at comparison time and stores the version with each diff. | Partly. The rules and the class vocabulary stay in Specify. |
| M-55 | Coverage tags on fixtures | Evidence | Tags live requests with entry point and error class. | Partly. |
| M-73 | Facade removal condition | Lifecycle | The router is the facade, so its removal is the condition. | Partly. The condition stays in the plan. |
| M-75 | Cutover-plan gate requires route-flip result and runbook link | Traffic | Runs the route flip and its return on a copy and reports the result. | Partly. The gate stays in Specify. |
| M-77 | Rollback ship target | Control | Carries out the rollback steps when `akka specify ship` invokes them. | Partly. |
| M-78 | Rollback drill exit condition on a copy | Evidence | Runs the fenced rollback on a copy and records the diff. | Partly. The exit condition stays in Specify. |
| M-81 | Outbound suppression in shadow | Security | Marks shadow requests with the shadow flag and counts those that reach an adapter. Suppression itself lives in the new system's adapters. | Partly. |
| M-82 | Diff classification store | Evidence | Writes each diff with its key and reason. | Partly. The classes stay in Specify. |
| M-83 | Router contract for modes | Control | Implements the contract. | Partly. The contract is defined in Specify. |
| M-85 | Feature-flag adapter with LEGACY default | Traffic | Fails closed to LEGACY at the router when a flag is unreadable. | Partly. Flags for new code stay in Specify. |
| M-97 | Migration router sample | SDK | Superseded. The router is a separate product, not an SDK sample. | No. |
| M-98 | Idempotent consumer with sequence tracking | Data | Uses the same pattern for reverse sync. | Partly. The SDK sample stays with Akka. |
| M-99 | Reverse-sync workflow sample | Data | Is the router's reverse-sync workflow. | No. |
| M-100 | Fence and drain template for Akka services | Lifecycle | Is the fence and drain. | No. The router is the template. |
| M-101 | Session pinning for capabilities that move | Traffic | Pins open sessions to their starting target, through a session map with a drain timeout. | No. |
| M-102 | Fence token, per-package lock and idempotency keys | Control | Issues a fence token, one lock per capability, and an idempotency key on each router action. | No. |
| M-84 | Facade service template | Traffic | Superseded. The router is the facade. | No. |

### 4.2 Items where the router supplies a reading

These items stay where they are. The router produces one reading for each.

| ID | Title | Reading the router supplies |
|---|---|---|
| M-03 | Readiness catalogue and overall answer | RC-04 (mode per capability), RC-07 (diff store currency), RC-08 (counter ratio), RC-09 (requests arriving at the router, so the edge path is visible), RC-22 and RC-23 (reverse-sync backlog and lag), RC-37 (persisted fence). |
| M-04 | Evidence record per transition | The transition log written under M-28. |
| M-17 | Stale-capability report | Last request per old route, from M-11. |
| M-23 | Slice-ordering record with coupling check | The route-to-table map, read from the route table. |
| M-24 | Dependency graph from call and data edges | Call edges seen at the router, and data edges from reverse sync. |
| M-40 | Readiness probe kind and probe contract | Router-side probe results, in the probe contract's format. |
| M-41 | Statistical gate on mismatch rate | The comparison counts that feed the Clopper-Pearson bound. |
| M-46 | Canary-step exit-condition kind | Error rate, latency and diff rate per target. |
| M-47 | Data cutover gate | Lag and fence state. |
| M-86 | Attestation conditions for customer traffic steps | The router's reading that replaces the edge attestation after the edge switch. |

### 4.3 Items that stay outside the router

These items have no router mechanism. Each stays where the source document places it.

- **Discovery and probe catalogue (Specify, akka/cli and the plugin).** M-59, M-60, M-61, M-62, M-63, M-64, M-65, M-66, M-67, M-68, M-69, M-70, M-71. Pack contracts (M-66) share the protocol decoders with the router's adapters, which is a reuse question (§7.1, Q6).
- **Plan templates and gates (Specify, plugin).** M-72, M-74, M-76, M-79, M-94. The router supplies the parameters, such as the drain timeout and the shadow window. The templates and gates stay in Specify.
- **Verification and model checks (Specify, plugin).** M-48, M-49, M-50, M-51, M-53, M-54, M-56, M-57, M-58, M-80, M-89, M-90, M-91, M-93. The router is a target of these checks, and it is not the place where they run.
- **Customer-owned readiness and records (customer operations; Specify records the result).** M-05 (change-data-capture detectors), M-09 (backup and restore drill), M-10 (outbox backlog, which is an Akka relay), M-12 (scheduler inventory), M-13 (credential revocation), M-16 (licence ledger), M-20 (row validation summary), M-21 (freeze window), M-22 (scheduled re-check), M-87 (archive verification), M-88 (legal hold sign-off), M-92 (data inventory). The router does not hold any of these.
- **Decision and approval records (Specify).** M-19 approval half, M-43 attestation with expiry. Approval is recorded only in Specify (C10).
- **Outbound effects of the new system (Akka service code).** M-39. The router sees only the calls that pass through it. The effects the new system sends from its own adapters do not pass the router (R5 §2.11).
- **Console (Specify).** M-95 (migration page) and M-96 (gap list). The router supplies data, and the screens stay in Specify.
- **Platform read API for rollout status (Akka platform).** The router's read API (M-33) covers migration state only. The platform API for service rollout remains a platform item.
- **Router as a register entry (Specify).** M-27. The router is listed in the transitional component register, and the register stays in Specify.

## 5. Capability state model

### 5.1 Stage and state names in the design and the study

The design shows five stages and four states (DES §3.1, §3.2). The study defines a lifecycle with nine forward states and five rollback states, and a separate data track (SJ §2.2.1, §2.2.3; R3 §5). The two sets are not the same, and a single mapping is needed before the router's states can be displayed.

| Design stage | Study state (SJ §2.2.1) | Router mode, reference (R2 §2.2) | Notes |
|---|---|---|---|
| Not started | PLANNED, then CHARACTERIZED | LEGACY | The design shows "Not started" for both. The study separates strategy set from fixtures recorded. |
| Shadow | SHADOW | SHADOW | The old system answers and the new system receives a copy. The design and the reference agree. |
| Canary n% | CANARY(n) | No canary mode in the reference | The router needs a CANARY(n) mode. R2 §6 names it. |
| New system | CUTOVER | CUTOVER | The design says "New system" and the study says CUTOVER. The name needs one choice. |
| (no design stage) | CALLER_DRAIN, READ_ONLY | Not a mode | The design collapses both into "Retired" with a no-traffic window (DES §3.1, Retired row). |
| Retired | ARCHIVED, RETIRED | Not a mode | The design's "Retired" covers the archive. |
| Shadow or Not started after rollback | ROLLED_BACK | LEGACY | The design says a rolled-back capability returns to Shadow or Not started (DES §3.1). |
| (no design stage) | FENCING, DRAINING | ROLLBACK_FENCE | The design has no fence stage. |
| (no design stage) | ROLLBACK_FAILED | ROLLBACK_FENCE, held | The reference releases the fence on failure. The study keeps writes refused. |
| (no design stage) | FIXING_FORWARD | CUTOVER | Forward fix while the new system keeps writes. |

Two rollback states that appear in the research are not carried into the study. ROUTE_RESTORED_UNSYNCED (R5 §4) is allowed only with zero new-system writes, and its name says the opposite. ROLLBACK_READY (R5 §4) is derived from checks. The study drops the first and derives the second (SJ §2.2.1, last paragraph).

### 5.2 Data track

The data track is a second state variable for each capability. Its states are DATA_NOT_STARTED, BACKFILLING, CDC_CATCHING_UP, IN_SYNC, DUAL_WRITE (optional), FENCED, REVERSE_SYNC_ACTIVE, DATA_CUTOVER_COMPLETE, DATA_RETIRING and DATA_RETIRED (R3 §5; SJ §2.2.3). The router owns FENCED and REVERSE_SYNC_ACTIVE. The customer owns the CDC states. The study does not say whether SHADOW requires a data state (SJ §8.1, "Data state for SHADOW").

Design decision 3 says a row shows a state word only when the capability needs attention, and that two words never compete on one row (DES §2 decision 3). The data track is a separate value on the row, and story P2-22 shows it as a second column (ST P2-22, rule 3).

### 5.3 Router modes and holds are separate variables

The router needs three variables per capability. Each is set by one party and read by another.

1. **Mode.** LEGACY, SHADOW, CANARY(n), CUTOVER, ROLLBACK_FENCE. The router sets it. It decides which system answers. The router reports it.
2. **Fence.** None, FENCING, DRAINING, or ROLLBACK_FAILED. The router sets it. Writes are refused while the fence is set, and the fence persists across restarts.
3. **Hold.** A flag that the router keeps beside the mode. A hold stops any advance and leaves traffic where it is (DES §3.2, Holding; OR5 §4.1, phase 3a). The router keeps a held capability in its mode and refuses an advance while the hold is set.

Stage, as Specify records it, is a fourth value. It is derived from the mode, the fence and the hold, and it is confirmed by a read-back from the router (OR5 §4.2, step 3). The stage never changes because of a request (OR5 §4.2, step 4).

### 5.4 Changes the router needs in its state model

These changes come from the research. Each one closes a gap named in the research.

- **Failed drain stays fenced.** A failed drain moves to ROLLBACK_FAILED and refuses writes. It does not return to CUTOVER (R5 §2.2, limit 1; R5 §4; BL M-36).
- **Flip only at zero diff.** The mode changes to the rollback target only when the post-rollback diff is zero. A non-zero diff is recorded and needs an operator decision (R5 §2.2, limit 2).
- **Barrier before the authoritative read.** Writes admitted before the fence finish before the drain reads the authoritative state. A write that passes the fence check after the read is refused (R5 §2.2, limit 3; R5 §4, FENCING to DRAINING).
- **Fence on every path the router can see.** The fence checks each write route the router carries. Writes that bypass the router need a fence at the data layer or at the service (R5 §2.2, limit 4; BL M-34).
- **Persisted state.** Mode, fence and hold are persisted and read at start. A router that starts in a mode that disagrees with its stored record refuses to route (R5 §2.2, limit 5; BL M-35).
- **Fence token and lock.** Each fence has a token. Each capability has a lock that serializes mode and fence actions. Two concurrent rollbacks yield one fence (R2 §2.2; BL M-102).
- **Idempotent actions.** Each action carries an identifier. A repeated send with the same identifier runs once. An action whose outcome is unknown blocks the next action until a read-back confirms it (OR5 §5 O4; BL M-102).
- **Hold enforcement.** The hold is checked on every advance. An advance during a hold is refused and recorded (OR5 §4.1, phase 3a).
- **Incident lock with history.** A lock per capability refuses every action on that capability and records who set and who lifted it. Optimize's lock is gateway-wide and keeps no history (OR5 §5 O5; OPT line 1547).
- **Transition token from Specify.** Each mode change carries the identifier of a recorded stage transition. The router refuses a change without one. This is a proposal (OR5 §4.1; BL M-44). The router reports the applied mode, and Specify compares it with its record (SJ RC-04).
- **Session map.** Open sessions stay with the target that started them. New sessions follow the mode. A drain timeout closes the map (R2 §2.10; BL M-101).
- **Shadow marking.** Each shadow request carries a shadow flag that the new system's adapters read. The router counts the requests that reach an adapter with the flag set (R2 §2.9; BL M-81).
- **Transition log.** Each mode change, fence change and hold is written with its actor, time and the counts at that moment. The log is append-only (OR5 §7; BL M-28).
- **Unmapped requests.** A request whose key maps to no capability goes to LEGACY, and the router counts it. The research flags that an unmapped key falls through to a default target and that detection requires a count (R2 §2.2, failure modes).

### 5.5 Source conflicts in the state model

- The design says a "Retired" capability has its old side read-only or archived (DES §3.1). The study separates CALLER_DRAIN, READ_ONLY, ARCHIVED and RETIRED (SJ §2.2.1). This file uses the study's names and maps the design's "Retired" to the study's end state.
- Research 6 names the caller-drain state "draining" (R6 §4). The study renames it CALLER_DRAIN to keep it apart from the rollback DRAINING (SJ §8.3, "Fence states").
- Research 3 names the fence FENCED, research 5 names it FENCING and DRAINING, and research 0 names it fenced (SJ §8.3). This file uses FENCING and DRAINING.

## 6. Changes in phases 1 and 2

### 6.1 Stories that gain a measured source from the router

The table lists each story whose text or source changes once the router exists. The source label follows DES §2 decision 10. The router is deployed in the platform's infrastructure, so its readings fit the label "Measured by the Akka platform". The label for a router reading is an open decision (§7.4, Q3).

| Story | Current text or source | Change with the router | Router reading needed |
|---|---|---|---|
| P1-01 | Facts the plan rests on; probes run before a choice. | The router's reach probe to the old system and its protocol handshake become facts, with a source and an age. | Reach and handshake results per capability (M-07, M-08). |
| P1-03 | Capability split from route-to-table coupling. | The route keys of each capability are the router's route table. The split is checked against the route table. | Route table (M-23). |
| P1-06 | Each need shows its source. | Router readings appear as a source. | Any router reading in the chosen approach's needs. |
| P1-12 | Deferred migration step. | The router is a build-time component. A deferral must say whether a router is deployed. | Deployment state (§7.4, Q5). |
| P1-15 | Rollback text per capability. | The flip time reads "not yet measured" until the router measures it (OR5 O9). | Flip time (M-29). |
| P1-16 | Readiness checks with owner, evidence and age. | RC-04, RC-07, RC-08, RC-09, RC-12, RC-22, RC-23 and RC-37 are read from the router. | Mode, diff store, counters, edge reach, backlog, lag and fence (M-03). |
| P1-17 | Cutover-plan gate approval. | The gate also needs a drill passed on a copy. | Drill record (M-78). |
| P2-04 | Capability rows with stage, next step, waits-on and evidence age. | Evidence age for a routed capability is the router's reading age. | Last reading time per capability. |
| P2-05 | Stage recorded by `akka specify`, shown as attested. | The row also shows the applied mode, with its time, from the router's read-back. | Applied mode and time (M-33). |
| P2-06 | Traffic share, or "Not measured: traffic does not reach Akka first for this capability". | The share is measured for each routed capability, with its unit and age. The unmeasured text changes to "Not measured: the edge does not send this capability to the router yet." | Share of callers per target (M-14, M-32). |
| P2-10 | Next step and "safe to take" with the checks it rests on. | Parity, error and latency come from the router's counters and diff store. | Diff store, counters (M-42, M-82). |
| P2-11 | Parity panel with matched, mismatched and ignored counts. | Counts come from the router's diff store. Shadow must run in the router first (phase 3c). | Per-request comparison counts (M-42). |
| P2-12 | Ignored mismatch with reason, owner and expiry. | Each ignored mismatch links to the diff record the router keeps. | Diff identifiers (M-82). |
| P2-15 | Retirement block with the no-traffic window. | Calls to old routes come from the router's last-request log, which answers the open question in ST §4 Q4. Flow logs stay with the customer. | Last request per old route (M-11). |
| P2-17 | Every signal shows how it is known. | Router readings carry "Measured by the Akka platform" with their age. | Reading time. |
| P2-18 | Stale results count as not ready. | The router's reading age applies the maximum age. | Reading time. |
| P2-22 | Data state column. | Reverse-sync and fence states come from the router. CDC states remain customer readings. | Fence and reverse-sync backlog (M-02, M-36). |
| P2-23 | Reconciliation drift per run. | Drift comes from the router's reconciliation runner when it reaches the old database (M-26). | Drift per run (M-26). |
| P2-24 | Rollback readiness with the age of its evidence. | The drill record, the write-path check and the reverse-sync lag come from the router. | Drill date, write-path probe, lag (M-06, M-18, M-36). |
| P2-13 | Rollback text, with no button. | Text stays. The flip time reads "not yet measured" until M-29 reports. | Flip time (M-29). |

Stories whose text does not change with the router: P1-02, P1-04, P1-05, P1-07, P1-08, P1-09, P1-10, P1-11, P1-13, P1-14, P1-18, P1-19, P1-20, P2-01, P2-02, P2-03, P2-07, P2-08, P2-09, P2-14, P2-16, P2-19, P2-20, P2-21, P2-25, P2-26, P2-27, P2-28, P2-29, P2-30, P2-31. Story P2-32 is amended in §6.2.

### 6.2 Design decisions and rules to amend

- **Design decision 7** (DES §2): "The first release shows state only. The console starts, advances, rolls back and retires nothing, and has no buttons for these." Phase 3 needs named router actions. OR5 §4.1 recommends the order: hold, then roll back without new-system writes, then shadow, canary and promote, then fenced rollback. Each action needs its approval and its evidence. OR5 O10 proposes this amendment, and Tyler approves it.
- **Design §6, "Rules out"** (DES §6): "A button in the first release: it shows state only." This rule reaches phase 3 and must name the phase.
- **Design §4.1** (DES §4.1): "There is no start button in the first release." The phase 3 release adds the start actions in the order above.
- **Design §4.2** (DES §4.2): the top of the first screen states that a decision is made outside Specify. Phase 3 adds a Hold action and an approval request on each row (OR5 §6).
- **Design §4.3** (DES §4.3): "A rollback returns callers to the old system in seconds." The phrase must read "not yet measured" until M-29 reports a value (OR5 O9; ST §4 Q10).
- **Design §5** (DES §5): "Traffic share from the platform (G9)" is missing. The router supplies a read for routed capabilities.
- **Design decision 10** (DES §2): the source labels. A router reading needs a label. The label is one of the five existing labels or a new one (§7.4, Q3).
- **Design §3.1 stages** (DES §3.1): the "Retired" stage hides the study's CALLER_DRAIN and READ_ONLY. The router's read-only mode for the old side is a stage detail. The design needs the sub-steps, or a rule for showing them.
- **SJ §8.1, placement** (SJ §8.1; R0 §4): Option A (same project) and Option B (separate project) describe a service the customer's project hosts. The router is platform infrastructure with its own IP and lifecycle, so both options are superseded. R0 §4 and SJ §8.1 need a new placement question.
- **SJ §8.1, platform request** (SJ §8.1): the request for weighted and mirrored route rules (M-30, M-31) is superseded for migration traffic. Tyler decides whether the request stays for other uses (§7.4, Q4).
- **SJ §8.1, traffic first** (SJ §8.1): "Whether customer traffic reaches Akka first" becomes one customer step per capability, the edge switch. This is the change in §6.3 and §3.1 (T12).
- **OR5 §4.1 and §4.2** (OR5 §4): the recommended carrier is ship steps and customer requests, and the precondition is a facade. The router is the facade, so the carrier question changes. A router action is a ship step, a direct router call, or both (§7.4, Q6).
- **BL M-100 and M-36** (BL): M-100 says "eleven limits". The router's design relies on the nine limits in R5 §2.2 (see §8).

### 6.3 What phase 1 planning captures for the router

Phase 1 records what the router needs before it can run a step. Each field is one the plan does not capture today.

- **Route keys per capability.** The URL prefixes, RPC names, MLLP message types, queue or topic names, batch file paths and tenant identifiers that name each capability. The router maps each request to exactly one capability, and an unmapped key is counted (§5.4). Source: discovery findings, and the route list (ST P1-03).
- **Routing key type per route.** Stateless, or stateful with a session. Stateful routes need the session rule and the drain timeout (R2 §2.10; BL M-101).
- **Cohort key source.** The attribute that carries the cohort (tenant, site or user), where it is read, and the default when it is missing (R2 §2.7; BL M-15).
- **Data ownership per capability.** The tables or datasets each capability reads and writes, and the owner of each. A table written by two capabilities forces them into one (ST P1-03, rule 2; R1 §4).
- **ID mapping rule.** The old key, the new key, and the rule that creates the mapping. Include the allocator on each side, because two allocators can collide (R3 §2.12; R5 §2.2, limit 6).
- **Protocol per route.** One of HTTP, binary RPC, HL7 over MLLP, 3270, queue, batch file or other. Each needs a named adapter, or a named inventory import (R2 §2.8; R8 §6.2).
- **Network reach to the old system.** Host, port, protocol, the side that initiates the connection, and the egress rule that permits it. The reach must be a fact, verified by a probe (R2 §5, R2-06; CLI egress rule).
- **Grants.** The capture user, the reverse-sync account and its write privileges, and the approval that a probe write needs (R3 §4; R5 §3; OR5 §2.3).
- **Idempotency key per write.** The old system's record identifier plus its version or transaction sequence, where the old system provides one (R3 §2.11).
- **Outbound effect types.** Each effect the new system sends is compensable, idempotent or irreversible. Each one has its shadow-suppression rule (R5 §2.11; BL M-39, M-81).
- **Fence scope.** Which write paths are fenced: the edge, the router, and the new system's own routes (R5 §2.2, limit 4).
- **Drain timeout.** The time an open session may run after the mode changes (R2 §2.10).
- **Thresholds per capability and stage.** The parity bound, the error threshold and the latency threshold. The study assigns the values to the customer's risk owner, and Specify ships no defaults (SJ §4.3; OR5 §4.4).
- **Drill copy.** Where the copy of the old system is, and how it is isolated (R5 §2.13; BL M-78).
- **Old-system acceptance of replay.** Whether the old system accepts a replayed record, and the test that shows it (R5 §3, first row; R5 §2.2, step 5).
- **Hold authority.** Who may hold a capability. OR5 §4.3 recommends that any holder of the migration-lead role may hold, with no approval.
- **Freeze windows.** The change calendar source or the attestation that covers them (SJ RC-40; BL M-21).
- **Rollback runbook.** The trigger, role, preconditions, steps, stop conditions and owner for each rollback type (R5 §2.14; BL M-75).

### 6.4 Sequencing: router reads before phase 3

Phase 2 shows state only, and its measured values in §6.1 need router readings. The router's first release is phase 3 (§1). The sequencing conflict has three resolutions.

1. **Passive observer first.** A read-only observer takes a copy of the traffic for the old system's routes, and it has no effect on the callers. The research names a packet-level option (R2 §2.3, VPC Traffic Mirroring) and flow logs (R6 §2.1). The observer reads last-request times and counts, and it cannot change a mode. It does not decode protocols.
2. **In-path router with actuation disabled.** The router sits in the request path with every mode fixed to LEGACY. It reads counts and serves the read API. This needs the edge switch for each capability before any reading exists.
3. **No measured values in phase 2.** The stories in §6.1 show "Not measured" until phase 3 ships the router.

Option 1 supplies P2-15 and P2-17 and part of P2-06. It does not supply parity, which needs the diff store. Option 2 supplies all of §6.1 and needs the edge switch. This file recommends that Tyler choose between 1 and 2, since each has a different customer step (§7.4, Q2).

## 7. Gaps for the external studies

Three external studies are running on the traffic, data and control planes. Each list below names the questions that the internal research does not answer. The questions are written so that each has an answer the study can cite.

### 7.1 Traffic plane

- **Q1. Protocol reach from an Akka service.** Can an Akka service open a raw TCP session to a customer host, and send XWB or MLLP frames over it? The egress policy admits TCP ports (T5a). The SDK client surface that the research reviewed is HTTP (T5, T6). What is the verified runtime capability?
- **Q2. Layer-7 cohort and header steering.** How do Envoy, NGINX, Traefik and the Kubernetes Gateway API split traffic by header or cohort across two backends, and what sticky-session behaviour do they give? Which of them can handle a session that spans a mode change?
- **Q3. Mirror at the proxy.** What do production proxies do with a mirror that fails or is slow? Is the primary latency bound documented? The research has no measured figure (T14).
- **Q4. Shadow side effects.** What is the documented practice for suppressing outbound effects from a mirrored write, outside Diffy and Scientist? Is there a published classification of side-effecting requests that a router can use?
- **Q5. Edge switch cost.** For a customer's load balancer or DNS, how long does a switch take to take effect for open connections, and how do long-lived connections and connection pools hold the old target? The research records DNS TTL as a precondition and does not measure it (R5 §2.1; R0 T4).
- **Q6. Protocol decoders.** Which open-source or commercial codecs exist for XWB, MLLP v2, 3270 data streams and MQ, and which ones give the RPC name or message type without a full parse? The pack contract (BL M-66) and the router's adapters need the same decoders.
- **Q7. ACK and NAK semantics under shadow.** What ACK behaviour does an HL7 v2 sender expect when two receivers see one message, and how do MLLP implementations handle a second ACK?
- **Q8. Session drain for 3270 and queues.** How do terminal and queue systems end an in-flight unit of work at a mode change, and how do they resume it on the other side?
- **Q9. Placement behind a customer edge.** When customer traffic first reaches an Akka-hosted component, which edge changes are one-time, and which ones repeat per capability?

### 7.2 Data plane

- **Q1. Reverse sync at scale.** Which products replay new-system writes into a legacy relational or hierarchical store, with idempotency and loop prevention? What are their documented failure modes under sustained load? The research names AWS DMS as a non-solution for multi-master use (D2).
- **Q2. High-water mark without global order.** How do systems define a consistent cut across many entities that have no global sequence? The platform orders events per source instance (D6). What is the practice for a drain mark over many partitions?
- **Q3. Write barrier.** What is the standard pattern for admitting no new writes and waiting for in-flight writes, in a system that acknowledges writes before they are durable everywhere? The reference does not drain in-flight writes (D4, limit 3).
- **Q4. Drain completeness check.** How is a drain proven complete: by a count, a checksum, a per-entity hash, or a log position? What does each check miss? The research lists count and checksum limits (R3 §2.13).
- **Q5. Loop prevention.** How do bidirectional pipelines mark replayed records so that they are not captured again? DMS documents loopback prevention (R3 §2.9). Which other pipelines document it?
- **Q6. Legacy change capture for write-back.** Which mainframe and MUMPS products capture changes and also write back? The research names Precisely, Qlik and IBM Classic CDC for capture (R3 §2.2, S-11 to S-13). Their write-back support is not established.
- **Q7. Idempotency in legacy writers.** Can a legacy writer accept a deduplication token or a record version? If not, what key does the replay use (D7, R3 §2.11)?
- **Q8. Replication slot and log retention.** How long can a reverse sync or a capture stop before the source must be re-snapshot? What are the disk and retention figures in production? The research gives the risk, not the limit (D11).
- **Q9. Reconciliation at volume.** What are the methods for comparing billions of rows during live writes, and what do they cost? The research gives the metrics and not the method's scale (D9, R3 §2.15).
- **Q10. ID mapping at volume.** How do large systems hold a bidirectional ID map, and what does a collision check cost at write time (D8)?
- **Q11. Schema translation.** Which tools translate FileMan dictionaries, COBOL copybooks with OCCURS DEPENDING ON, or IMS segment trees into a relational model? The research gives the source rules and no tooling (D12).
- **Q12. Event history import.** Can an event-sourced store accept history with its original sequence and timestamps, and what validation does it skip? The research marks this unverified (D13).
- **Q13. Ordered outbox from an event journal.** Does any event-sourced platform expose an outbox or a per-entity change log that a relay can read in order? The research did not find one in the docs read (R3 §2.6).

### 7.3 Control plane

- **Q1. Consistent mode across replicas.** How does a router with replicas, or with regions, hold one mode and one fence? What does it do during a partition? The research's TLA+ model uses one global mode, and the reference uses one process (C2).
- **Q2. Fencing tokens.** What are the standard fencing-token designs that protect a resource from a stale holder of a lock, and how do they map to a mode change? The reference fence has no token (C3).
- **Q3. Two-person approval.** How do production systems enforce two approvals from two people who are neither requester nor each other, and record both? Optimize has no second approver (C4). Kargo requires the same permission for approval (C12).
- **Q4. Hold semantics.** What is the documented behaviour of a hold that persists after its owner leaves? What is a safe default for a hold with no owner?
- **Q5. Lock with history.** How do systems keep an incident lock that records who set it and who lifted it, and that refuses every action except the lifting action? Optimize's lock keeps no history (C7).
- **Q6. Actions in flight.** What do controllers do with an action whose outcome is unknown? Optimize blocks the next action (C5). Which other controllers do the same, and which ones retry?
- **Q7. Stale readings and unknowns.** What rule turns a reading into "stale" or "unknown" without turning it into zero or healthy? The research gives the rule (E10) and no production example.
- **Q8. Rollback when writes exist.** How does a control plane prove that the old system has missed no writes before it returns traffic? The research gives the zero-write condition and the reverse-sync lag (R5 §2.12). What does a control plane accept as that proof?
- **Q9. Router upgrades.** How does a mode-holding component upgrade without changing modes? The research says nothing about it (L2 covers the platform only).
- **Q10. Audit records.** Which tamper-evident log designs satisfy an audit trail with timestamped change and deletion records (S10)?
- **Q11. Separation of configuration from state.** Which controllers separate the desired mode from the applied mode, and how do they show the gap? Research 7 names drift tools as the model (C14). Their pattern is detect and report.
- **Q12. Authorization for an action on a copy.** How do drill systems prove that a target is a copy before a rollback runs on it (BL M-78)?

### 7.4 Questions for Tyler (internal)

These questions do not go to the external studies. They need a decision from Tyler.

1. **Operator and security domain.** Who operates the router within the platform: the platform team, or a separate team? Which trust boundary does the router cross when it writes to the old system? The research's rule that the migration service never writes (S5) names one writer, and the router is a second.
2. **Phase 2 reads.** Choose the sequencing option in §6.4: passive observer, in-path router with actuation disabled, or no measured values in phase 2.
3. **Source label.** Is a router reading "Measured by the Akka platform", or does the design need a sixth label for a product that runs in the platform?
4. **Platform request.** Does the request for weighted and mirrored route rules (SJ §8.1; BL M-30, M-31) stay, given that the router covers migration traffic?
5. **Deployment timing.** When is the router deployed: at Plan, at Build, at Ship, or at the edge switch? The answer decides whether P1-12 (deferral) allows a router.
6. **Action carrier.** Are router actions carried by `akka specify ship` steps, by direct calls from Specify, or by both (OR5 §4.2)?
7. **Phase 3 order.** Does the router's first release follow the order in OR5 §4.1, with hold first and fenced rollback last? The router removes the facade precondition that OR5 §4.1 assumed.
8. **Design decision 7.** Approve the amendment that allows named router actions in phase 3, with the approvals in OR5 §4.3.
9. **Two approvers.** OR5 §4.3 requires two approvals from people other than the requester for fenced rollback. BL M-19 requires "a second distinct approver". Which reading applies (OR5 §8, item 5)?
10. **Product line.** Is the router a Specify item, an Akka platform item, or a separate product with its own roadmap? The brief and the study treat it as a service that Specify and the platform carry out. The router's IP and lifecycle, as stated, make it separate.
11. **Edge switch as a customer step.** Does the router's one-time edge switch count as a customer attestation under DES decision 10, or as a read-back from the router?

## 8. Source conflicts and corrections found in this pass

- **Limit count.** The reference rollback has nine limits in R5 §2.2 and in SJ §1 ("nine code-level gaps"). R5 backlog item S5-02 says "seven limits". BL M-100 says "eleven limits". This file uses the nine that R5 §2.2 lists.
- **Commit drift in the CLI.** R0, OR3 and OR5 cite akka/cli at 2515f9c and 401a48b. At 38365c4 (origin/main, read 2026-12-10), `internal/discovery/events.go`, `events_log.go`, `plan.go` and `passive_cache.go` exist. OR3 §1f says `events.go` was absent at its commit. This file read only the presence of these files, not their behaviour. BL M-62 (passive caching) and M-61 (estimate before a run) may have partly landed.
- **Attestation expiry.** BL M-43 and OR5 §2.1 say attestations have no expiry. At 38365c4, `internal/companion/programs/attestations.go` has `expiring` and `expired` states. This pass did not confirm that the exit-condition attestation path carries an expiry.
- **Line numbers.** OR5 cites `cmd/akka/service.go:410` and `:429` for pause and resume. At 38365c4 the same calls are near lines 1378 and 1408. The line numbers do not carry across commits, and this file cites by function where it can.
- **Egress.** R0 §2.1 says an old system is reached by an HTTP call through `HttpClientProvider`. The CLI egress rule admits TCP, UDP and SCTP ports (T5a). This is a difference between the policy layer and the runtime that the research does not resolve (Q1, §7.1).
- **SHADOW suppression.** R2 §2.9 states that the reference SHADOW path does not suppress writes. The claim rests on a summarizing fetch. R5 treats it as unconfirmed (SJ §8.3). This file keeps it as unconfirmed (T11).
- **Migration service and writes.** R3 §3, R5 §3, OR5 §2.3 and R7 S7-03 state that the migration service never writes to the old system except for an approved probe. The router must write during reverse sync (D1, D12). The research does not address the router's write rule. This file records the gap (S5, §7.4 Q1).
- **Parity denominators.** The brief calls 97.7 percent "raw". The data file's key is a combined zero-diff figure (SJ §4.2). This file uses the data file's denominators.
- **"Unseen patients".** The brief describes the held-out set as unseen patients. The data file has no split description (R4 §2.4). This file does not use the phrase.
- **Stage names.** The design's stages and the study's states differ (§5.1). The study's CUTOVER is the design's "New system". The study's PLANNED is the design's "Not started". The study's CALLER_DRAIN is not a design stage.
- **Rollback time.** DES §4.3 says "in seconds". No source measures the route-level flip or the router flip (T4; OR5 O9).
- **M-41 arithmetic.** BL M-41 says zero mismatches in 2,995 comparisons passes at 0.1 percent, and that zero in 2,994 fails. This pass recomputed the bound and agrees (E3).
- **Held-out interval.** R4 §2.4 and SJ §4.2 compute a Wilson interval for 22 failures in 252 scenarios, from 5.8 to 12.9 percent. This pass did not recompute it.
- **Brief figure for the Lean proofs.** R4 §2.3 says the Lean file proves four theorems, and that they are not one result. The brief's statement that the proof covers any number of writes is a restatement of one theorem. This file does not rely on the Lean result for any router fact.
- **Optimize line numbers.** OR5 cites `docs/gateway-router.md` at lines 1265, 1354 and 1547. In the installed v0.13.0 copy those lines are the headings "Actions", "Checking the limits" and "Locking routing changes". The citations hold for that version.

Facts marked "Research" in §3 are restated from the research files and are not independently verified in this pass.
