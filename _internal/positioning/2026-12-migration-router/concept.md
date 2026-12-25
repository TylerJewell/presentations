# Migration router: concept

Confidential. New intellectual property. Internal to Akka. Not for public issues, pull requests, copy or customer material until Tyler decides how to disclose it.

Status: draft for Tyler. Date: 2026-12-10.
Companion document: `design.md` in this folder.
Phase context: phase 1 (migration planning) and phase 2 (migration observability) are in `../2026-12-migration-observability/`. The router is phase 3 (managing an active migration).

Citation keys. R0, R1, R2 and R3 are the four router studies in `research/`, cited by section and by requirement ID. DES is `../2026-12-migration-observability/design.md`. ST is `../2026-12-migration-observability/stories.md`. OR5 is `../2026-12-migration-observability/research/5-active-management.md`. R7 is `../2026-12-migration-strategies/research/7-migration-control-landscape.md`. (inference) marks a statement this work derives from sources and no source states. (unconfirmed) marks a statement the sources flag as unresolved.

---

## 1. Summary

A migration moves a part of an old system to its replacement. Each move changes two things: which system answers a request, and which system holds the newest data. The platform has no mechanism for either change at the granularity a migration needs (R0 section 3.1, T1 to T4).

The migration router is an infrastructure router and gateway whose only purpose is managing a migration from an old system to a system built on Akka. It carries requests and data between the two systems for one capability at a time. It runs each step of the transition and each step of a rollback. It runs in the Akka platform's infrastructure and security domain, with its own IP address and its own lifecycle. It is provisioned when a migration starts and removed after the old system is decommissioned.

The router has four planes: traffic, data, control and evidence. The control plane holds one state record per capability and admits each change only when its guards pass. Every admitted change leaves a record that is exported to the customer's archive.

Akka Specify plans the migration and records each stage. In phase 3, Specify's controls send requests to the router. The router checks each guard and performs the action. The old system stays under the customer's operation throughout.

---

## 2. The problem

### 2.1 A migration changes two things at different times

A capability move changes where callers are served and where the authoritative data lives. The two changes can happen at different times. The gap between them is where writes are lost or forked. R2 section 1 lists the five jobs a data path must do, and the first is to keep one authoritative side per capability at a time (R2 DR-01).

Published migration systems stop writes on the old side during the switch. They also keep a reverse path running after the switch. Vitess enables reverse replication by default, and its documentation states that with reverse replication disabled, "write traffic cannot be rolled back" (R2 section 3.1, MoveTables row). PlanetScale states that a revert "can be done without data loss or downtime" when the reverse workflow exists (R2 section 3.1).

### 2.2 Published migrations failed at these points

| Case | What failed | Source | What the router requires |
|---|---|---|---|
| Knight Capital, 2012 | Code deployed to some servers. No rollback path was designed. The firm could not verify the deployment was complete. | 5-active-management.md section 3, precedent table (prior research, not re-read in this pass) | A verified deployment record and a designed rollback path before each step (R3-16). |
| TSB, 2018 | A single-event cutover with offline-only testing. | Same table (press reporting, not the review text) | No single-event cutover. Traffic moves by capability and by share (R3 section 6.3). |
| CrowdStrike, 2024 | A content update reached every host at once. | Same table (RCA excerpts) | Each step has a bounded blast radius and a stop (R3-06). |
| Reference build (vista-akka) | A failed drain returned the package to CUTOVER with a partial replay. The mode flipped on a non-zero diff. The mode was held in memory and reset on restart. The fence had no token and no lock. | R0 section 3.2, D4 (limits 1, 2, 3, 4, 5); R0 section 3.3, C2 and C3 | Each limit has a router rule (design.md section 2). |
| Source database removed after cutover | Writes were missing from the new database. The remedy was a check that replication was live and had caught up. | R2 section 3.13 (vendor postmortem, search excerpt) | Refuse source retirement until a comparison record exists (R2 DR-29). |
| Spanner fallback | Records that failed conversion never reached the rollback database. The severe-error counter never decreases. | R2 section 3.1 (Spanner row) | Any unmapped or severe record is a blocking item, not a warning (R2 section 3.13). |
| AWS DMS validation | Rows changing during validation cannot be validated. Validation stops after 10,000 failed or suspended records. | R2 section 3.2 | Quiesce a capability before its zero-difference gate (R2 DR-09). |

### 2.3 What the platform does not provide

- An ingress route maps one host and one path prefix to one service. It has no weight, header match, mirror or session affinity (R0 T1; R1 section 2.3).
- The platform's one percentage split applies to model calls through the Optimize gateway. It does not route a service (R0 T3).
- An Akka route cannot reach a URL outside Akka. An old system outside Akka is reached through an outbound call from an Akka service or through an edge outside Akka (R0 T5).
- Route change propagation time is not documented, so no switch time can be stated from the platform (R0 T4).
- The platform has no fence for a service. Pausing a service scales it to zero and keeps its data, and it stops every capability in the service (R0 section 4.1, M-34; R0 L3).
- `akka specify ship` has no stage concept (R0 C9).

### 2.4 What existing tools cover

| Need | Tools | What they do not cover |
|---|---|---|
| Split and mirror at the HTTP level | Envoy weighted clusters and request mirror; Istio mirror (R1 section 2.1) | They record nothing about a migration. A mirror response is discarded, and no migration state exists. |
| Shadow comparison | Scientist, Diffy, Google Dual Run (R1 section 2.2) | Scientist is "only safe for wrapping methods that aren't changing data." Diffy blocks POST, PUT and DELETE by default and is archived. Dual Run's Single Output Hub blocks secondary writes for MQ endpoints only. |
| Strangler routing by path | AWS Migration Hub Refactor Spaces; Azure strangler-fig guidance (R1 section 2.3) | Refactor Spaces closed to new customers on 2025-11-07. Azure's guidance states that the façade "must not become a single point of failure." It specifies no routing mechanism. |
| Reverse replication and fallback | Vitess MoveTables, PlanetScale imports, Spanner fallback to MySQL, CockroachDB failback (R2 section 3.1) | Each fences its own source database. None fences a writer the vendor does not control (R2 section 3.1, inference). |
| Data validation | AWS DMS validation; Datafold data diff; Dual Run batch comparison (R2 section 3.2; R7 section 2.5) | DMS reports and does not decide. It suspends rows that change during validation. |
| Progressive-delivery analysis | Argo Rollouts, Flagger, Kargo, Spinnaker judge (R3 section 3.1) | They gate a deployment's own workload. They hold no migration state and no fence. |
| Refusal before a change applies | AWS Route 53 Application Recovery Controller safety rules (R3 sections 3.2 and 4) | Routing controls are on and off switches. They do not measure endpoint health. |
| Drift detection | HCP Terraform, CloudFormation drift (R7 section 2.4) | They detect and report, and they leave remediation to a person. |
| Readiness scoring | Cortex scorecards, OpsLevel rubrics (R7 section 2.4) | They grade each entity pass or fail. They describe no gating. |

### 2.5 Why the steps need one control plane

Each tool above covers one step. The router's steps depend on each other. A fenced rollback needs reverse sync armed before the forward write switch (R3-16, following Vitess in R3 section 7.2). A share increase needs a passing analysis and a drill of the route flip on a copy (R3 section 11.3; R1 R16). A missing reading pauses a step and never passes it (R3-12). Those rules need one record that holds each capability's mode, fence, hold and evidence. R3 section 8.1 recommends one controller per migration, with one state record per capability inside it.

---

## 3. What the router is

The router is an infrastructure router and gateway. It carries requests and data between an old system and its replacement for one capability at a time. It manages each step of the transition and of a rollback. Its only purpose is that migration (Tyler, 2026-12-10).

A capability is a set of old-system routes plus the data those routes read and write, switched on its own (DES section 2, decision 2).

### 3.1 The router does

- Holds the mode of each capability: which system serves callers, which system receives a shadow copy, and what share of callers the new system serves.
- Enforces the fence on its own request path, and directs the customer-run writer that applies the fence on the old side and replays new-side writes into it (design.md section 1).
- Measures what it can measure on its own path: request counts, shadow comparison results, last request per old route, and the reverse-sync backlog and lag (R0 section 4.2).
- Records each transition in an append-only log with its actor, its guards, the value and age of each guard reading, and its refusals (R3 section 11.4).
- Exports each record to the customer's archive when the record is written (R3-17).

### 3.2 The router does not

- It is not a general API gateway, and it carries no traffic for systems outside the migration.
- It is not the new system. The business logic stays in the Akka services.
- It is not Optimize's gateway router. The Optimize router is inspiration only, and no code is shared (Tyler, 2026-12-10).
- It does not decide whether parity is acceptable. Specify's exit conditions and the customer's risk owner decide. The router reports the counts that those decisions read (R0 section 6.3, thresholds).
- It does not read database logs in its first release. A customer-operated capture tool reads them, under a contract the router defines (R2 Q-01 and DR-04).
- It does not retire the old system. Retirement is the customer's act. Specify records it (DES section 4.3).
- It does not carry non-HTTP protocols in its first release (design.md decision D-04).

---

## 4. The four planes

| Plane | What it does | What it holds | Requirements |
|---|---|---|---|
| Traffic | Sends each request to the system that serves its capability's current mode. Writes the canary assignment and the session pin. | The route map from request key to capability, the cohort map, the session map, the share per capability, the shadow flag. | R1 R1 (one key to one capability), R1 R4 (shadow response discarded), R1 R7 (stable assignment), R1 R8 (sessions finish on their starting target), R1 R9 (weights recorded). |
| Data | Moves writes into the new system's authority and back into the old system during a rollback. | The capture contract for each source, the reverse-sync workflow and its cursor, the ID map, the fence state, the comparison method and its result. | R2 DR-01 to DR-29. |
| Control | Admits or refuses each change to a capability's mode, fence or hold. Holds the stop and resume rules. | One state record per capability: mode, fence, hold, pause, data-track reading. The action state machine for each request to change them. | R3-01 to R3-22; design.md section 2. |
| Evidence | Writes the transition log, comparison results, drill records and readings with their ages. Exports them to the customer's archive. | Append-only records. Export manifests with checksums. | R3-13, R3-14, R3-17; R0 E8 and E9; R2 DR-28. |

The traffic plane is the router's only path for callers. The data plane is the only path for new-side writes to reach the old system. The control plane decides which of the two may change. The evidence plane records every decision made on either path.

---

## 5. Lifecycle

### 5.1 Stages and modes

Specify shows a capability at one of five stages: Not started, Shadow, Canary n%, New system, Retired (DES section 3.1). The router enforces one of five modes behind those stages: LEGACY, SHADOW, CANARY(n), CUTOVER and ROLLBACK_FENCE. A fence value and a hold flag sit beside the mode (design.md section 2.1). Specify's stage is a reading of the router's mode and fence, confirmed by a read-back from the router (OR5 section 4.2, step 3).

Retired is the one stage the router does not enforce. The customer's old side goes read-only or archived under the customer's procedure, and Specify records the result as an attestation (R0 section 6.1, P2-15).

### 5.2 Provisioning to removal

| Step | What happens | Router state | Evidence written |
|---|---|---|---|
| 1. Provisioning | The router is deployed when the migration's start is approved. No traffic moves. | Every capability in LEGACY. Fence none. Hold none. | Provisioning record with the deployed versions of the router. |
| 2. Preparation | The customer switches the capability's prefix to the router (a one-time edge step per capability, design.md D-01). The customer's capture tool connects. The ID map is established. | LEGACY. | Read-back of the edge switch. Capture-contract check. Reach probe. |
| 3. Shadow, canary, cutover | Each forward step passes its guards and its approval. Each stop passes without approval (design.md section 2). | SHADOW, CANARY(n), CUTOVER. | One transition record per step. |
| 4. Rollback | A stop returns callers to the old system when no new-side writes exist. A fenced rollback returns callers after a verified replay. | LEGACY, or ROLLBACK_FENCE then LEGACY, or ROLLBACK_FAILED with the fence held. | Transition records, comparison result, reverse-sync count, drill identifier. |
| 5. Retirement readiness | The old side is read-only under the customer's procedure. Last-caller evidence accumulates. | CUTOVER, stable. | Last-request log per old route (R0 M-11). |
| 6. Removal | When every capability's old side is retired and last-caller evidence from three sources shows no calls (R0 L6), the evidence is exported and verified. Then the router and its state are removed. | Removed. | Export manifest with checksums and a sampled read-back (R3 section 8.4). |

The removal condition is written at provisioning (R0 section 3.5, L7; backlog M-73). It is "zero calls to the old endpoint for a stated period." The period is a plan parameter.

### 5.3 Where the evidence goes after removal

The evidence leaves the router at each transition, not at removal (R3 Q6, recommendation b). The archive is the customer's. The export is append-only, carries a checksum manifest, and is read back on a sample (R3 section 8.4, from the decommission study in `../2026-12-migration-strategies/research/6-decommission.md`). Retention follows the customer's schedule. Whether a given regulation applies to a given customer is unconfirmed (R3 S21, inference).

---

## 6. Deployment and security model

### 6.1 Placement

The router runs in the Akka platform's infrastructure and security domain. It has its own IP address, its own release train and its own lifecycle, separate from the new system and from the platform (Tyler, 2026-12-10). The new system's services are Akka services in the same domain, reached by name.

The customer's old system stays in the customer's network. The router reaches it through one of two paths. The first is an HTTP call from the router to an endpoint the customer exposes. The second is a customer-operated executor, a process in the customer network that performs reverse-sync writes and fence grants (design.md D-02). Whether an Akka service can open a raw TCP session to a customer host is unverified (R0 section 7.1, Q1). The first release does not depend on that answer.

### 6.2 Trust boundaries

| Boundary | Crossed by | Control |
|---|---|---|
| Customer edge to router | Callers on a migrating prefix, after the one-time edge switch. | Edge configuration read back by the router's reach probe (R0 section 6.1). |
| Router to new system | Forward requests and shadow copies. | Platform service identity (`workloadIdentity`, R0 S2). Shadow copies carry a shadow flag that the new system's outbound adapters read (R0 S7). |
| Router to executor | Reverse-sync writes, fence instructions, read-back queries. | Workload identity. The executor accepts instructions only for capabilities the customer has registered. |
| Executor to old system | Grant changes and replay writes. | The customer's database grants. The executor's role is narrower than the application's (R3 section 5.3). |
| Specify to router | Action requests from Specify's controls and from `akka specify`. | Platform token. Each action carries the actor's `sub` (R0 C4 and S11). |

### 6.3 Identity and permissions

Each router action carries the platform token of the person who sent it. The router reads the subject and the permissions from that token. It refuses a forward action without a token (design.md decision D-08). Permission names are proposals. The router's names are chosen to parallel Optimize's routing permission names (R0 C4), and they are not shared code.

Customer attestations carry a named person as text, with a date and an expiry (DES section 2, decision 10). The router does not verify those identities. Specify shows them as attested.

### 6.4 What the router writes to the old system

The router writes to the old system in four cases. No other write is made.

1. Fence grants that revoke the application's write privilege on the migrating tables (design.md section 3.4).
2. Reverse-sync writes that replay new-side changes in the legacy format.
3. Approved probe writes to a reserved record, for the write-path check (R5 section 3, as cited in R0 S5).
4. Nothing else.

The research rule that the migration service never writes to the old system (R0 S5) governs Specify. The router writes in the cases above, and the router does not write itself. The executor writes. The router directs the executor and records each write (design.md section 1.2).

### 6.5 Failure behaviour

The router sits in the request path for each migrating route (R0 L1). If it fails, callers on those routes fail unless the customer's edge can send them to the old system. Fail-toward-old-system is therefore a property of the edge, not of the router. The design states the failure rule per mode (design.md section 5). Where new-side writes exist that the old side has not received, failing toward the old system serves stale data, and the design fails closed instead.

---

## 7. How Specify and the router divide the work

| Phase | Specify does | Router does | Customer does | Evidence |
|---|---|---|---|---|
| 1. Planning | Authors the strategy in the Plan station with the agent. Probes the facts. Proposes the capability split. Approves the migration step through the cutover-plan gate. | Nothing. The plan records what the router will need (R0 section 6.3). | Grants reads. Attests what no probe can measure. | The approved plan and its version. |
| 2. Observability (state only) | Records each stage through `akka specify`, shown as attested. Shows readings with their source and age. | Nothing, until it is in the request path (design.md decision D-05). | Makes the edge switch if phase 2 includes the router in path. | Stage record. Readings with age. |
| 3. Managing an active part | Sends requests from its controls (hold, request a share, promote, roll back, resume). Records approvals with the approver's digest. Runs a dry run before each request. Shows the router's reply. | Enforces each guard. Changes the mode. Runs the fence, the barrier and the replay through the executor. Measures and records. | Makes edge and DNS changes. Revokes or restores grants through the executor. Sets freeze windows. Retires the old side. Reads back. | The router's transition log. Specify's approval record with the digest of the approved version. |

The division has one rule. Specify decides what to request and records the decision. The router decides whether a guard passes and performs the action. A stage changes only after the router's read-back confirms the mode (OR5 section 4.2).

### 7.1 Approvals and checkpoints

An approval belongs to one action. A forward action takes one approval from a person who is not the requester (R3-10). A fenced rollback takes two approvals, from two people who are neither the requester nor each other (R3-21). A stop takes no approval and records its reason (R3-01).

Each share increase is a checkpoint. The router re-checks its guards when the approver acts, so a change in the readings between request and approval is caught (R3 section 11.2). The reading of the two-person rule in the migration backlog (M-19) is open (design.md decision D-07).

Uber's software factory describes risk-scored approval. Adam Huda, "The Infinite Improbability of Factory Engineering at Uber," LinkedIn, 2026-12-09 (https://www.linkedin.com/pulse/infinite-improbability-factory-engineering-uber-adam-huda-n2lwc), was read in full on 2026-12-10. The article describes a green lane that scores each change's risk from signals such as blast radius, team rules, and whether earlier loops are green. Low-risk, high-confidence changes go through, and a person still reviews everything else. The article expects approval to become several checkpoints: the plan, some pull requests, a validated feature before deploy, and partway through a rollout. Some checkpoints are people and some are agents. The article gives no figures. The design adopts the checkpoint pattern and the risk inputs as proposals (design.md decision D-36).

---

## 8. What is new

The table compares the router's capabilities with the products in the landscape. "Yes" means the source states the capability. "Partly" means the source states part of it. "No" means the source states no such capability. "Not stated" means the sources read do not say.

Columns:
- A. Persisted mode per capability, with history.
- B. Stable assignment per entity or cohort.
- C. Shadow copy with writes suppressed.
- D. Parity result per decision.
- E. Fence the old writer cannot bypass.
- F. Rollback refused while writes are unreconciled.
- G. Two approvers bound to platform identity.
- H. Evidence kept after the tool is removed.
- I. Guard refuses a change before it applies.

| Product | A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|---|
| Envoy and Istio mirror and split (R1 2.1) | No | Partly: hash policy, options not read | Partly: mirror discards response, no suppression | No | No | No | No | No | No |
| Scientist and Diffy (R1 2.2) | No | No | Partly: Diffy blocks methods, Scientist unsafe for writes | No | No | No | No | No | No |
| Google Dual Run (R1 2.2) | Not stated | Not stated | Partly: SOH blocks MQ writes only | Partly: transactions and comparison recorded | No | No | No | Not stated | No |
| Argo Rollouts and Flagger (R3 3.1) | No | No | No | Partly: AnalysisRun records | No | No | No: abort needs no approval | Partly: AnalysisRun objects | No: acts after the workload runs |
| Kargo (R3 3.1; R7 2.3) | No | No | No | No | No | No | Partly: same permission as promotion | Not verified | Partly: verification blocks downstream |
| AWS Refactor Spaces (R1 2.3) | No | No | No | No | No | No | No | No | No |
| Azure strangler-fig guidance (R1 2.3) | No | No | No | No | No | Partly: rollback only while legacy objects exist | No | No | No |
| Vitess MoveTables (R2 3.1; R3 7.2) | Partly: routing rules in topo, no state machine | No | No | Partly: VDiff | No | Partly: reverse stream armed, cancel refused after switch | No | No | Partly: cancel refused after switch |
| AWS DMS validation (R2 3.2) | No | No | No | Partly: failure table per row | No | No | No | Partly: failure table | No |
| Optimize gateway router (R0 C4 to C7; R1 2.4) | Partly: per experiment, model calls | Yes for conversations | No | Partly: decision evidence log | No | Partly: `sub` recorded | Partly: control permission, no second approver | Partly: lock keeps no history | Partly: limits on a timer |
| AWS Route 53 ARC (R3 3.1; 4) | No | No | No | No | No | No | Partly: named override by ARN | No | Yes: safety rule refuses the change |
| Reference build, vista-akka (R0 3.2 and 3.3) | Partly: in memory, resets on restart | Not stated | Partly: shadow flag, suppression unconfirmed | Partly: diff store, capped | Partly: process-local, no token | No: failed drain returns to CUTOVER | Partly: role check only | No | Partly: flip after zero diff |
| GitHub environment protection (R3 3.1) | No | No | No | No | No | No | No: one of up to six reviewers | Partly: deployment record | No |

The router is new in the combination. Each column appears in some product above. No product read combines columns E, F and G with the migration's protocols, and none applies them to a writer the vendor does not control (R1 section 4, requirements no product meets; R2 DR-12; R3 section 10.2).

Two parts are not new, and the router reuses their pattern. Reverse replication with a rollback path is Vitess's pattern (R2 section 3.1). Analysis that pauses on missing data is Argo Rollouts' pattern (R3 section 6.1). Refusal inside the change call is ARC's pattern (R3 section 3.2). The router applies these across HTTP, database and protocol writes under one state record.

---

## 9. Risks that would sink the product

1. **Protocol reach is unknown.** An Akka service may not open a raw TCP session to a customer host (R0 Q1, T5a). If it cannot, the mainframe and queue capabilities need customer-run adapters. The first release avoids the question (design.md decision D-04).
2. **The customer will not allow the fence.** The fence on the old writer requires a grant change on the migrating tables (R2 Q-03). Without it, the fence covers only paths through the router. R5 limit 4 names that gap (R0 section 3.2, D4).
3. **Zero difference cannot be shown at volume.** A full comparison at the fence is the only gate that passes at zero (R2 DR-06). If the comparison is too slow for the customer's window, cutover waits. No source gives a measured comparison rate (R2 section 7).
4. **Event-sourced history is lost.** An imported snapshot does not carry the legacy history, and a reverse projection does not carry the new side's intermediate events (R2 section 3.10 and 3.11, DR-20). Customers whose audit requirements need the history will refuse the import.
5. **The router is in the request path.** An outage of the router stops both systems on the routes it carries (R0 L1). The design needs an edge fallback, which is a customer step (design.md decision D-03).
6. **Platform features may narrow the scope.** Weighted and mirrored route rules are Next in the backlog (R0 M-30, M-31). If ingress gains them, the traffic plane narrows to the migration checks. This changes scope and does not stop the product.
7. **Two stage records can disagree.** Specify's stage and the router's mode are separate records. The router refuses to route when the stored mode disagrees with the applied mode (R5 limit 5, R0 section 5.4). Operators who ignore the refusal lose the guarantee.
8. **Risk scoring can weaken the checkpoints.** A risk score that lowers the approvals for a fenced rollback removes the two-person rule from the path that needs it most (inference, design.md decision D-36).
9. **Time figures are published before measurement.** No source measures route change time, mirror latency, or reverse-sync rate (R1 Q10 and Q14; R2 Q-10; R0 T4). The screens state "not yet measured" until a value exists (R0 section 6.2, O9).
10. **Vendor closure.** AWS closed Migration Hub Refactor Spaces to new customers on 2025-11-07 (R1 section 1, point 8; R7 section 2.1). The router has no dependency on a vendor's migration service, and it depends on the platform's route descriptor only for ingress (R0 T1).
11. **Retention rules may not fit.** The audit trail rules cited in R3 (21 CFR 11.10 and the SEC rule for broker-dealers) may or may not apply to a given customer (R3 S21; R0 S10). Applicability is unconfirmed.
12. **Log retention on the customer's source.** A capture source with less retention than the agreed outage cannot resume without a re-snapshot (R2 DR-05; R2 section 3.2 names 24 hours as the usual minimum for RDS).

---

## 10. Open decisions

The design lists every open question from R0 section 7.4, R1 section 5, R2 section 5 and R3 sections 12 and 14, consolidated and deduplicated, in design.md section 6. Five decisions change the product's shape most:

1. Where traffic enters the router (design.md D-01).
2. Who writes to the old system, and how the old side is fenced (D-02).
3. The failure rule and the availability target when the router is in the request path (D-03).
4. The protocols in the first release (D-04).
5. Which phase 2 readings the router supplies, and when it enters the request path (D-05).

Each of the five must be decided before the phase 3 stories and mocks are written. Section 6 of the design states which other decisions carry the same condition.
