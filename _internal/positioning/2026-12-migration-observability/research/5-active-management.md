# Phase 3: managing the active parts of a migration

Status: draft for Tyler. Date: 2026-12-10.
Builds on: `../design.md` (decisions 1 to 11 and screens in section 4), `../../2026-12-migration-strategies/backlog.md` (M-IDs), and the research files in `../../2026-12-migration-strategies/research/` (files 0 to 8).

## 1. Summary

Phase 3 adds the first actions that move traffic or change migration state. Design decision 7 excludes all such actions from the first release, so phase 3 reverses that decision for named actions and needs Tyler's approval. Akka can move traffic for a capability only when customer traffic reaches Akka first, because an Akka route sends a path prefix to one service and has no weight, mirror or header field. When the customer edge routes first, every traffic action is a customer operation. Specify can request it, read back the result and record it, and it cannot carry it out. The Optimize inference gateway already runs canary, hold, roll-back and promote actions with a caller and a reason on each, and it applies automatic limits, but it acts only on model calls. The precedents agree that stopping traffic needs no second approval, that missing or inconclusive data pauses a step and never passes it, and that a rollback which follows new-system writes needs a fence and a reverse sync. The recommended order puts the stop actions first, then the actions that start a shadow or raise a share, then the fenced rollback. The recommended first release records holds and requests in both topologies, and it executes Akka-side actions only after a facade exists.

## 2. What Akka can actuate today

### 2.1 Platform surfaces

| Surface | What it does today | Granularity | Source |
|---|---|---|---|
| Route descriptor (ingress) | Maps a host and a path prefix to one Akka service. Fields are `name`, `prefix`, `route.service` and `allowStreaming`. No weight, header match, mirror or session affinity. | One prefix to one service | research 0 section 2.1; research 2 section 3 (doc.akka.io route descriptor reference and invoke-service page) |
| `akka routes` create, update, delete, apply | Points a prefix at a different Akka service. Cannot point at a URL outside Akka. | Prefix | research 0 section 2.1 |
| Route change propagation | Not documented. Measurement is M-29. | Not measured | research 0 section 2.1; backlog M-29 |
| `akka services pause`, `resume` | Scales the service to zero and back, and keeps data. | Whole service, every capability in it | akka-cli `cmd/akka/service.go:410`, `:429` |
| `akka services restart`, `expose`, `unexpose` | Rolling restart and hostname exposure. | Service | akka-cli `cmd/akka/service.go:260`, `:346`, `:373` |
| Service descriptor `env` | Sets environment values. Applying a changed descriptor starts a rolling update. | Service version | research 0 section 2.2 |
| Service rollback | No command. Redeploying an older image is the only path. A search of origin/main for rollback in the service and route commands found no match. | Service | research 0 sections 2.2 and 3 |
| Service fence or read-only mode | Missing. `primarySelectionMode: none` is regional state for replicated components. | Region | research 0 section 3; backlog M-34 |
| `akka specify ship` | Lists organization-declared steps. Runs them only with `--execute`, after a dry run. No stage concept. | Organization | akka-cli `cmd/akka/sdd.go:706`, `:728-729`, `:811-813`, `:849` |
| Gate approval | A person approves in the console or at a terminal. The record holds the digest of the approved version. | Gate | akka-cli `internal/record/gates.go:22-38` |
| Exit condition autonomy | `auto`, `human-signoff`, `attested`. Attestations have no expiry. | Condition | akka-cli `internal/exitconditions/audit.go:312-314`; backlog M-43 |
| Probes | Speak HTTP only, against a declared copy. | Target | research 0 section 2.5 |
| Optimize routing rule, canary outcome | `candidatePercent` from 0 to 100 with two decimals. Keeps a conversation on one arm. Applies to model calls. The Gateway Router runs behind agentgateway as an external processor and sets a header that the gateway routes on. | Model call | akka-optimize v0.13.0 `docs/gateway-router.md`, the canary and ruleset sections |
| Optimize experiments | Actions are start, advance, hold, resume, roll back, promote and release. Each action records its caller, time and reason. | Model call | `docs/gateway-router.md:1265` |
| Optimize automatic limits | `onCrossed` is `notify` (default), `hold` or `roll-back`. A check runs hourly over spend and failed share. At most one action takes effect per window. | Experiment | `docs/gateway-router.md:1354` |
| Optimize routing lock | Refuses routing writes for the whole gateway. Lifting the lock needs the same permission that setting it needs. The lock keeps no history. | Gateway | `docs/gateway-router.md:1547` |
| Optimize history | `manifest-deployed`, `manifest-undeployed`, `canary-set`, `canary-removed` and `canary-promoted`, each with the caller. | Deployment | `gateway-router/.../semantics/api/DeploymentApiModel.java:151` |

No Akka surface moves a percentage of traffic between old and new code for a service route. The only surfaces that record a caller and a reason for each traffic action belong to the Optimize gateway, which handles model calls.

### 2.2 Stage actions by control level and topology

The brief sets three levels of control. Specify builds and checks. The Akka platform carries out the new system's side. Customer operations owns the old system's side and the edge.

| Control level | Carries out today | Source |
|---|---|---|
| Specify builds and checks | Ship steps after a dry run and `--execute`. Gate approvals by a person. Exit condition autonomy kinds `auto`, `human-signoff` and `attested`. HTTP probes against a declared copy. Attestations without expiry. | Section 2.1 rows for ship, gates, exit conditions and probes |
| Akka platform carries out the new system's side | Route prefix to a service. Pause and resume of a service. Environment changes through the service descriptor. Model-call canaries and experiments through the Optimize gateway. No capability-scoped traffic action. | Section 2.1 rows for routes, services and the Optimize gateway |
| Customer operations owns the old system and the edge | Load balancer weights, DNS, the old system's grants, freeze windows, retirement. Akka reaches the old system only through a facade's outbound calls. | Research 2 section 4; research 5 section 6 |

The table below gives the carrier of each stage action in the two topologies. The topology decides who can carry out a traffic action, because it decides whether customer traffic reaches Akka first (research 2 section 4).

| Stage action | Traffic reaches Akka first | Customer edge routes first | Status today |
|---|---|---|---|
| Hold a capability | Akka holds it by a facade mode command. Inference: the facade is not built (backlog M-84, M-97). | Customer operations changes nothing until it acts. Specify records the hold and stops its own next step. | Not built |
| Roll back to the old system, no new-system writes | Akka sets the facade mode to the old system. Inference: an Akka route cannot do this alone, because it cannot reach a URL outside Akka. | Customer operations changes the edge or DNS. Specify reads back target health and the DNS answer (RC-10, RC-14). | Not built |
| Roll back with new-system writes (fenced drain) | Needs a fence (service-level fence M-34, or a facade fence M-100), a reverse-sync workflow (M-36), and an ID map (M-38). None is built. | Customer operations changes the edge. Reverse sync writes to the old system through a customer-owned adapter and grant (RC-43). | Not built |
| Start shadow | Akka has no ingress mirror (verified). Inference: the facade makes the second call and must suppress outbound effects (M-81). | Customer operations sets an edge mirror, if one exists. Akka does not own it. Specify records it. | Not built |
| Set a canary share of n percent | Akka has no ingress weight (verified). Inference: the facade holds a percentage in entity state, as sample M-97 proposes. | Customer operations sets a load balancer weight (RC-11). Specify reads it back. | Not built |
| Promote to 100 percent | As for a canary share, plus the data cutover gate (M-47). | As for a canary share. | Not built |
| Retire the old side | Customer operations only. Akka reaches the old system only through the facade's outbound calls. Specify records sign-offs (RC-41, RC-48 to RC-53). | Same as the left column. | Recorded as text only (design section 4.3) |
| Pause a whole service | `akka services pause`, which stops every capability in the service. It is not a capability action. | Not applicable | Built, not scoped to a capability |

Akka actuates the traffic actions in the first column only, and only after a facade exists. Inference: the facade is the only place where a percentage or a mode can change for a service route, so every Akka-side traffic action depends on it.

### 2.3 What Specify can only request or record

For each customer-side step, Specify records a request with an owner, an action, a due time and the readiness check that proves the outcome. Specify reads the outcome back with that check. Where no read-back exists, Specify accepts an attestation from the named owner, with an expiry.

Specify cannot change a load balancer, a DNS record, a grant or a freeze on the old system. The research fixes this rule for the service: it never writes to the old system to make a check pass, and the only write it may make is a probe that needs approval (research 3, research 5 section 3, study section 2.3).

Inference: a customer-run executor, a process in the customer network that holds the customer's credentials and runs approved requests, would let Specify request and read back without holding those credentials. No product in the research uses this for traffic. Backlog M-26 places a reconciliation runner in the customer environment, which is the closest precedent.

## 3. Precedents

| Product | How it structures actions | Approval | Automatic analysis and halt | Failure mode or limit recorded in the research |
|---|---|---|---|---|
| Argo Rollouts (research 7 section 2.3; observability research 1 section 3.1) | Steps set a weight, pause or promote. Abort sets the canary weight to zero. | Manual promotion when `autoPromotionEnabled` is false. Abort needs no approval. | AnalysisRun with `successCondition`, `failureCondition` and `failureLimit`. A background failure aborts. An inconclusive run pauses. A metric with no conditions yields an inconclusive run. | Anything the metric provider does not return is invisible. The core controller takes no new metric integrations. |
| Flagger (research 7 section 2.3) | `stepWeight` per interval up to `maxWeight`. | Webhooks gate manually. `suspend: true` pauses without changing weights. | `thresholdRange` per metric. A failed check increments a counter and rollback starts at `threshold`. `progressDeadlineSeconds` rolls back a canary that makes no progress. | Blind to metrics outside its configured set. |
| Kargo (research 7 section 2.3; observability research 1 section 3.2) | Freight moves stage to stage. | A manual approval needs the same permission as the promotion, and kubectl cannot apply it. | An AnalysisRun verifies freight in a stage, and failed freight cannot move downstream. `requiredSoakTime` and allow and deny promotion windows apply. | The audit trail of approvals was not read from a source page. |
| LaunchDarkly guarded rollouts (research 7 section 2.3) | Raises traffic to a variation in steps. | Not stated. | Sequential testing on attached metrics. A regression is a statistically significant negative effect. Automatic rollback is optional. | Only attached metrics are watched. A variation with too few contexts at a step is rolled back, and the page gives no minimum. |
| Harness (research 7 section 2.3) | Canary and blue-green with traffic splitting. | A sample pipeline has an approval stage that requires a ServiceNow change request. | Continuous verification against the baseline. Automatic rollback is optional. A human can direct the rollback. | Thresholds and approval configuration are not on the page. |
| Spinnaker canary judge (research 7 section 2.3) | Scores each group as Pass, Marginal or Fail. | Not part of the page. | Mann-Whitney test at 98 percent confidence. The score is forced to 0 when half or more of the metrics have no data. | None recorded. |
| Google SRE canarying (research 5 sections 2.5 and 2.9) | A canary runs on a small population for a stated duration. | Not stated. | The response to a bad canary is to "pause and roll back the deployment, or perhaps contact a human." | The chapter does not require automatic rollback. |
| Google error budget policy (research 5 section 2.12) | Halts changes and releases when the four-week budget is exhausted. | Escalation to the CTO for disputes. | The halt follows budget exhaustion. No automation is described. | No routine halt owner is named. |
| AWS MGN (research 7 section 2.1; observability research 1 section 1.2) | One lifecycle state per server. Revert sits in a menu of six actions. Finalize discards replicated data after a confirmation. | A person starts each test and each cutover launch. | None. | Revert is one menu item among several (observability research 1, design implication 9). |
| AWS DMS validation (research 7 section 2.1) | Reports validation states per table. | None. The operator decides. | Reports only. | Stops after 10,000 failed or suspended records. Tables with no primary key are not validated. |
| Google Dual Run (research 7 section 2.2) | Batch and online comparison, then an operator switchover. | The operator decides equivalence. | None. | The online type is in preview. |
| PlanetScale deploy requests (observability research 1 section 2.1, source 14) | Approved requests apply in queue order. | A reviewer approves, and a person clicks Apply. | None. | The revert window is 30 minutes from completion and is stated beside Apply. |
| Unleash migration flags (observability research 1, source 26) | Ramp stages with bake time. | Not stated. | Parallel-run mismatch counts are an impact metric. | Rollback is switching the flag off. |
| HCP Terraform and CloudFormation drift (research 7 section 2.4) | Compares observed state with declared state. | None. | Detects and reports, with a timestamp. | Remediation is left to a person. The tools warn that a last-check time must be compared with the result time. |
| Cortex scorecards (research 7 section 2.4) | Pass or fail per rule per entity. | Exemptions are requested and approved. | "Doesn't describe automatic gating or enforcement." | None gates. |
| Vista-akka reference (research 5 section 2.2; research 2 section 2.2) | Modes LEGACY, SHADOW, CUTOVER and ROLLBACK_FENCE. The rollback endpoint needs a role in the token. | The `STRANGLER_OPERATOR` role. | None. | Failed drain returns the package to CUTOVER. The mode flips when the post-rollback diff is not zero. The mode is in memory and resets on restart. The drill ran on a live container. The fence has no token or lock. |
| Optimize experiments (docs/gateway-router.md, Actions and Checking the limits) | Start, advance, hold, resume, roll back, promote and release. One action at a time. | The control permission. The token's `sub` is the recorded author. No second approver. | `onCrossed` defaults to notify. `hold` and `roll-back` are opt-in. A failed promote blocks other actions until a roll back or a resend. | The routing lock keeps no history. |
| Knight Capital, 2012 (research 5 section 2.16; SEC release 2013) | Code deployed to some servers. | Not applicable. | Not applicable. | No rollback path was designed. The firm could not verify the deployment was complete. |
| GitLab, 2017 (research 5 section 2.3) | Backups ran on a schedule. | Not applicable. | Not applicable. | A backup had failed for an unknown period. The failure alert did not reach anyone. |
| TSB, 2018 (research 5 section 2.17; press reporting) | Single-event cutover. | Not applicable. | Not applicable. | Offline-only testing. Press reporting, not the review text. |
| CrowdStrike, 2024 (research 5 section 2.10; RCA excerpts) | Ring-based promotion. | Not applicable. | Rings stop wider promotion. | A content update reached every host at once. |

### 3.1 What the precedents share

1. Stopping traffic takes no second approval in the precedents that address it. Argo Rollouts aborts without a human step, and research 7 section 6 proposes the same rule. Optimize gates hold and resume with the control permission, the same permission it gates roll back with.
2. Missing or inconclusive data pauses a step, and no tool in the set passes a step on missing data. Argo Rollouts pauses on an inconclusive run. The Spinnaker judge forces a score to 0 when half of the metrics have no data. Backlog M-14 adopts both rules.
3. Argo Rollouts and Flagger revert automatically on failure by default. LaunchDarkly and Harness make automatic reversion optional. Optimize defaults to `notify`, which changes nothing.
4. An approval binds to a permission and to a recorded actor. Kargo requires the same permission as the promotion. Optimize records the caller of every action. Specify's gates record the digest of the version approved.
5. A reversion window is stated next to the control that starts it in PlanetScale, and it sits in a menu in AWS MGN.
6. An action whose outcome is unknown blocks the next action. Optimize's failed promote does this, and the reference fence does not.
7. Drift tools detect and report and never remediate. The research applies this rule to the customer's prerequisites.

## 4. Decisions

### 4.1 Order of the phase 3 actions

| Option | Order | Evidence | Cost |
|---|---|---|---|
| A. Stop actions first (recommended) | Hold, then roll back with no new-system writes, then start shadow, set canary shares and promote, then fenced rollback with writes, then retirement requests. | Stopping needs no second approval (section 3.1, point 1). Each share increase depends on a tested route back: backlog M-75 requires a passing route flip, and RC-35 requires a drill on a copy. Each automatic hold needs a hold action to act on. | Visible progress comes later. |
| B. Forward path first | Start shadow, set canary shares, promote, then the rollbacks. This matches the order of design section 4.0 and the plan template. | The forward path shows progress first. A parity breach then has no action to take until the rollback exists. | A breach during the first canary has no tested route back. |
| C. Fenced rollback first, in one release | All rollback actions, then the forward path. | The reference fence and its drill exist. | Needs the fence, reverse sync, ID map and drill on a copy. Backlog items M-34, M-36, M-38 and M-78 are all Next. |

Recommended phases:

| Phase | Actions | Depends on | Included in the first release |
|---|---|---|---|
| 3a Hold | Hold (reason required), resume (reason and approval), automatic hold on stale readings and freeze overlaps | Specify state (built). For Akka-side execution, a facade mode command. | Yes. Specify records the hold and stops its own next step in both topologies. Akka-side execution waits for a facade. |
| 3b Roll back without new-system writes | Roll back to the old system. Akka-side: facade mode flip. Customer edge: a request and a read-back. | A facade for Akka-side execution. A read of new-system write count (no read path was verified). A drill on a copy for the route flip (M-78). | Customer-edge request and read-back: yes. Akka-side flip: only after the facade and the drill exist. |
| 3c Start shadow | Shadow flag, second call, comparison, outbound suppression | M-81 (suppression), M-82 (diff store), facade, shadow capacity | No |
| 3d Set canary share and promote | Set share, promote, automatic hold on parity breach, error breach, inconclusive analysis and missing data | M-14 (analysis loop), M-42 (parity record), M-30 or facade weights, M-32 or facade counts, M-101 (session pinning) | No |
| 3e Fenced rollback with writes | Fence, barrier, drain, reverse sync, flip only at zero diff. A failed drain stays fenced. | M-34 or M-100 (fence), M-36 (reverse sync), M-38 (ID map), M-78 (drill), two approvals | No |
| 3f Retirement | Recorded request to the old system's operations owner, and an attestation with expiry | RC-44 to RC-53 readiness, M-43 (attestation expiry) | Request and attestation only. Specify does not execute retirement. |

### 4.2 Carrier for each action, and what Specify does when a step is outside Akka

| Option | Description | Evidence | Assessment |
|---|---|---|---|
| A. Akka-side actions as declared ship steps; customer-side steps as requests (recommended) | Akka-side actions run through `akka specify ship stage` (M-45), using steps the organization declares. Customer-side steps become requests that Specify reads back. | `akka specify ship` runs declared steps only after a dry run and `--execute` (akka-cli `sdd.go:706-849`). M-45 is the proposed stage argument. | Least new code. Every Akka-side step has a dry run. |
| B. Specify calls customer systems directly | Specify calls the load balancer, DNS, CDC and grant APIs with credentials the customer grants. | Conflicts with the rule that the service never writes to the old system to make a check pass (research 5 section 3; research 7 S7-03). | Rejected. It gives Specify write credentials for the customer's edge. |
| C. Customer-run executor | A process in the customer network holds the credentials, runs approved requests and reports the read-back. Specify records and reads back. | Matches the reconciliation runner that M-26 places in the customer environment. | Later. It is the route to customer-side execution without shared credentials. |

Specify's behaviour for a customer-side step holds under each option:

1. Specify creates a request with the owner, the action, the due time and the read-back check.
2. The stage does not change. The capability shows the state Blocked, with the request as the blocking item (design section 3.2 already defines Blocked as a check that fails, with its owner).
3. The stage changes when the read-back check passes, for example when RC-11 reads a weight of 25. Without a read-back, the stage changes when the named owner records an attestation with an expiry.
4. The stage never changes because of the request itself.
5. When the due time passes without an outcome, the request moves to Needs you and names the owner.

### 4.3 Who may act, and which actions need a second approver

Facts behind this decision:

- Optimize authorizes experiment actions with `optimize.routing.experiments.control`. The token's `sub` is recorded as the author of each change (docs/gateway-router.md, Authentication, the permission mapping). Optimize has no second approver. A search of the semantics and experiments packages for approval found none.
- Specify gates are approved by a person in the console or at a terminal, and the record holds the digest of the approved version (akka-cli `internal/record/gates.go:22-38`). The research records that no agent approves a gate.
- The sources read do not establish how the local console or the `akka specify` command identifies the person who acts. This is an open item (section 6).
- Customer-side attestations name a person as text (design section 2.3, RC-41).

| Option | Description | Assessment |
|---|---|---|
| A. Named text, no enforcement | Records name the person. Nothing checks the role or the difference between the requester and the approver. | Matches today's gates. Cheapest. Does not stop a single person from doing both steps. |
| B. Enforced roles for Akka-side actions; named attestations for customer-side actions (recommended) | Akka-side actions take their role from the platform token. Customer-side actions record the named owner and an expiry. Specify checks that an approver differs from the requester. | Enforces what a token proves. States the rest as recorded text. |
| C. Enforced roles everywhere | An identity source that Specify reads for the console and the CLI. | No verified identity source for the console. Not available on the evidence read. |

Recommended rules under option B:

| Action | Who may start it | Approval | Second approver |
|---|---|---|---|
| Hold | Any holder of the migration-lead role | None. Stopping traffic is the safe direction. | No |
| Resume | Migration lead | One approval from a holder of the transition's role, distinct from the requester | No |
| Roll back with no new-system writes | Migration lead or on-call owner | None. Research 7 section 6 states that stopping traffic to the new system needs no approval. The reason is recorded. | No |
| Set a canary share, promote | Holder of the transition's role | One approval, distinct from the requester | No |
| Fenced rollback with writes | Holder of the rollback role | Two approvals from two people, neither the requester | Yes |
| Retirement request | The old system's operations owner names it | Attestation by the named owner, plus one Specify approval from a person other than the attester | Not a second approver on Specify's side. The attester and the approver are two people. |

The table applies a stricter rule than backlog M-19, which says "a second distinct approver." The recommendation requires two approvals from people other than the requester. Tyler decides which reading applies.

Approval given outside the tool does not count. An approval is recorded only in Specify.

### 4.4 What halts or reverts a capability automatically

Trigger table:

| Trigger | Basis | Automatic response | Phase | First release |
|---|---|---|---|---|
| Reading older than its maximum age, or no reading | Design section 2.6; backlog M-14; research 7 S7-08 | Hold. No traffic change. | 3a | Yes |
| Freeze window overlaps an advance | RC-40; backlog M-21 | Block the advance. An emergency rollback is marked and is not blocked. | 3a | Yes |
| Parity breach: upper confidence bound above the threshold at the current share | Backlog M-41; research 4 section 4.3 | Hold | 3c, 3d | No |
| Error breach on the canary | Backlog M-46, M-14 | Hold | 3d | No |
| Analysis inconclusive, or below the minimum request count | Backlog M-14; research 7 S7-08 | Hold. Never pass. | 3d | No |
| Breach with no new-system writes, Akka-side, after a drill | Research 5 section 2.12; backlog M-14 | Roll back to the old system by the facade flip | 3d, after 3b | No |
| Replay error, or non-zero diff at the end of a drain | Research 5 section 2.2, limits 1 and 2 | Stay fenced in ROLLBACK_FAILED. Refuse the flip. | 3e | No |

Options for the response to a parity or error breach:

| Option | Response | Evidence |
|---|---|---|
| A. Notify (Optimize's default) | Nothing changes. | Migration steps do not stop on a notification, so this leaves the share in place. |
| B. Hold (recommended) | The step stops and does not advance. Traffic stays where it is. | Matches the design's Holding state ("paused by a person or by a limit", design section 3.2). |
| C. Roll back (Argo Rollouts' default) | Traffic returns to the old system. | Only safe for capabilities with no new-system writes (research 5 section 2.12). |

Recommendation: hold by default, and roll back only in the case the table names.

Options for the first release:

| Option | Scope | Evidence |
|---|---|---|
| A. No automatic action | Breaches appear as Needs you rows. | Simplest. The stale-reading rule in design decision 6 is already a stated principle, and the first release would not enforce it. |
| B. Automatic holds for stale readings and freeze overlaps (recommended) | Both are state conditions. Neither changes traffic. Parity and error holds wait for 3c and 3d. | Holds change no traffic, and the stale rule already exists in design decision 6. |
| C. All automatic holds and reversions | Includes parity, error and route flips. | Needs the analysis loop (M-14), the parity record (M-42) and a drill on a copy (M-78). None is built. |

Thresholds: the plan records one threshold per capability and per stage. Research 4 assigns the values to the customer's risk owner, and the study records the question as open (study section 8.1). Specify ships no default values. A missing threshold blocks the step that needs it.

Any automatic hold states its trigger, the value that crossed the threshold, the reading's age and the action that resumes it.

## 5. Other decisions

| # | Decision | Options | Recommendation | Evidence |
|---|---|---|---|---|
| O1 | Evidence recorded per transition | (a) Stage change only. (b) Append-only record with the inputs, their ages and each refusal. | (b), in the first release. | Research 7 section 7; backlog M-04. Optimize's history records the caller and the reason for each change. |
| O2 | Dry run and preview | (a) Confirmation with a preview in the console. (b) A preview that replays recorded traffic, as Optimize does. (c) A CLI dry run that needs `--execute`. | (a) in the console and (c) in the CLI, as `ship` does. No replay preview in phase 3. | `sdd.go` dry run is the default. Optimize's preview reads recorded exchanges and needs the recording stage (docs/gateway-router.md, Previewing a ruleset change). |
| O3 | Freeze windows | (a) A calendar read. (b) An attestation with expiry. (c) Both. | (b) now (M-21, M-43). Add (a) where the customer exposes a calendar API. Blocks advances and never a rollback. | RC-40; backlog M-21; research 7 S7-11. No calendar API was verified. |
| O4 | Concurrency and unknown outcomes | (a) One action in flight per capability. (b) Parallel actions. | (a). A repeated send names the same action and runs once. An action whose outcome is unknown blocks further actions until a read-back confirms it. | Optimize refuses a second action while one runs (`action-in-progress`) and blocks after a failed promote. Backlog M-102. |
| O5 | Incident lock | (a) None. (b) A lock per capability that keeps no history (Optimize). (c) A lock per capability that keeps a history of who set and lifted it. | (c). The lock refuses every action on the capability and is lifted by the same role that sets it. | Optimize's routing lock (docs/gateway-router.md, Locking routing changes) keeps no history, and the docs say so. |
| O6 | Session pinning before a share change | (a) None. (b) Pin open sessions to the target that started them, with a drain timeout. | (b). The drain timeout is set in the plan. | Research 2 section 2.10; backlog M-101. Optimize keeps a conversation on one arm while a rule is unchanged. |
| O7 | Canary unit | (a) Request. (b) Conversation. (c) Cohort, such as a tenant or a site. | (c) for stateful capabilities. (b) for stateless ones. | Research 2 sections 2.4 and 2.7. |
| O8 | Facade placement | (a) Facade in the same project as the new system. (b) Separate project. | Decide per deployment before 3c. The first release works in either topology because it records and requests. | Research 0 section 4; study section 8.1. Traffic reaching Akka first is a fact of each deployment. |
| O9 | Rollback duration in the design | (a) Keep "returns callers in seconds" (design section 4.3). (b) Show a measured figure, or "not yet measured". | (b). Route propagation is not measured. | Research 0 section 2.1; backlog M-29. |
| O10 | Design amendments | (a) Keep decision 7 and the section 6 rule that a first release has no button. (b) Amend both: the first release records holds and requests, and each traffic action is added in the step that builds it. | (b). Tyler approves the amendment. | Design section 2, decision 7; design section 6. |

## 6. Screens

Phase 3 changes the screens in design section 4 as follows. Each button, confirmation, preview, request and banner appears in one place. Release screens (sections 4.4 and 4.5) have no phase 3 change.

| Design section | Change | Element | Content and rule |
|---|---|---|---|
| 4.0 Strategy (read-only in Ship) | Halt thresholds per stage, shown read-only | Rows | Thresholds are set in the Plan station. |
| 4.1 Ship, Plan | Thresholds and the rollback runbook link per capability stage | Rows. No button. | "Can it start" names a missing threshold as a blocking item. |
| 4.2 Ship, Migration, top | Halt banner above the status sentence when any automatic hold is active | Banner with "Review" and "Resume (needs approval)" | Example text: "Holding: Payment posting. Automatic hold: reading from 14 Dec 09:40 is older than its maximum age." |
| 4.2 Ship, Migration, Needs you items | Action button on each row | "Approve move to 25%" opens an approval request. "Hold" opens the confirmation. | Shown only to holders of the role. The row names the requester. |
| 4.2 Ship, Migration, capability rows | "Hold" on rows in Moving. "Roll back" on rows in Holding or Blocked only. | Text buttons in the action cell | "Roll back" is absent from a row in Moving. The observability research recommended a row-level rollback (its design implication 9). This design places it on Holding rows only, so one click from Moving cannot start a rollback. |
| 4.3 Tray, Next step line | Action buttons: Hold, Set share, Promote, Start shadow, Roll back | Each opens the confirmation | Only the legal next actions appear for the current stage. |
| 4.3 Tray, Rollback paragraph | The rollback time reads "not yet measured" until M-29 is published | Text | Design section 4.3 currently reads "in seconds". |
| 4.3 Tray, Parity block | Names the trigger when a hold came from parity | Text | Names the value, the threshold and the age. |
| 4.3 Tray, History | Each action with requester, approver, times and the evidence identifiers | Rows | Refused actions appear as rows with their refusal reason. |
| New: Confirmation | Shared by every action | Modal with the preview, the reason field and the buttons "Send for approval" or "Hold now", and "Cancel" | The preview gives from and to, the callers the share affects, each check with its age, the carrier (Akka or customer operations), the statement of what cannot be undone, and the approval needed. |
| New: Approval request | Created by "Send for approval" | Row in Now and Needs you (section 4.6): "Approve move to 25%. Requested by R, 12 minutes ago. Approve or reject." | The approver must differ from the requester. Rejection needs a reason. |
| New: Customer request card | Each step carried out outside Akka | Card in the tray: "Waiting on Core operations: set the load balancer weight to 25%. Requested 10 Dec 09:40. Done when the weight reads 25." Buttons "Record attestation" and "Cancel request". | The stage is unchanged until the read-back passes or an unexpired attestation is recorded. |
| 4.6 Now and Needs you | Holds and approval requests as rows | Same item text as the Migration page | No new place to look (design section 4.6). |

## 7. Risks

| Risk | How the action goes wrong | Guard | Status |
|---|---|---|---|
| Traffic returns to the old system after new-system writes it lacks | Writes diverge. The old system reports clean because it never saw the new records (research 5 section 2.1). | A rollback with writes is refused until the fence holds, the drain ends and the diff is zero. Two approvals are required. | Not built (M-36, M-38) |
| A failed drain releases the fence | Writes resume while the old system is partly replayed (reference limit 1). | ROLLBACK_FAILED stays fenced. | Design only |
| The mode flips with a non-zero diff (reference limit 2) | The capability moves with data missing. | The flip is refused unless the diff is zero. | Design only |
| A restart resets the mode (reference limit 5) | A capability silently returns to the old system, or the new system's writes lose their source. | The mode is persisted in the entity (M-35). The Specify poll compares the router's mode with the record (RC-04). | Not built |
| Shadow writes reach outbound systems | Payments, notices or filings are sent twice. | Suppression flag and counter (M-81). Specify refuses the shadow start until RC-06 is green. | Not built. The reference shadow path does not suppress writes (research 2 section 2.9). |
| A stale green result advances a step | An old result stands in for a changed condition. | Maximum age on each check. Stale counts as not ready. Automatic hold. | Partly built (design section 2.6). Hold proposed. |
| Missing data passes a step | A canary with no requests passes. | Inconclusive or missing data pauses the step. A minimum request count applies (M-14). | Not built |
| A canary passes on HTTP metrics while the data is wrong | The error rate is green and the business output is wrong (research 2 section 2.4). | A parity metric in the analysis, from the diff store (M-82). | Not built |
| A stage shows a change the customer did not make | The request is marked done without a read-back. | The stage changes only on read-back or attestation with an expiry (section 4.2). | Proposed |
| An approval is given outside the tool | A reply in a chat counts as an approval. | Approvals are recorded only in Specify. Akka-side approvals use the token's permission. | Partly built (gates record in the CLI) |
| Two actions set two shares | Concurrent sends conflict. | One action in flight per capability. Repeated sends are idempotent (O4). | Proposed. M-102 covers the write side. |
| A session continues on the wrong target after a share change | Missing state on the new system (research 2 section 2.10). | Pin open sessions. Set the drain timeout in the plan (O6). | Not built (M-101) |
| A facade outage stops both systems | Traffic fails on both sides. | The flag default is LEGACY on a flag outage (M-85). Facade placement is decided per deployment (O8). | Proposed |
| The hold is taken to stop traffic when it does not | Specify shows Holding while traffic still flows. | Without a facade, a hold stops only Specify's own next step. The screen says so in the hold's text. | Proposed |
| Retirement runs before callers leave | Old routes or tables are read-only while callers remain. | Gates RC-44 to RC-49. Two approvals. The archive is verified first (RC-51). | Recorded only |
| A rollback time is planned around an unmeasured figure | The operator plans with a time nobody measured. | The design shows "not yet measured" (O9). | Route propagation not measured (M-29) |
| Thresholds set by default | A hold fires on a value nobody chose. | No default values. A missing threshold blocks the step. | Proposed |
| The actor is recorded wrongly | The record names a person who did not act. | Identity required for Akka-side actions. Text labelled as text for customer-side actions. | Open (section 8) |

## 8. Open items and what was not verified

1. How the local console and the `akka specify` command identify the person who acts. The sources read do not say.
2. Whether a read of the new system's write count exists. Research 0 records that no metrics query API was found (unverified). The new system's own event journal is a candidate (inference).
3. Route change propagation time (M-29).
4. Whether the facade is placed in the same project as the new system or in a separate one (O8).
5. The approval reading for backlog M-19 (section 4.3).
6. Whether Optimize's experiment actions reach a migration by any route. Optimize acts on model calls only. Nothing read connects an Optimize experiment to a service route.

## 9. Sources

Read in full: `design.md`; `2026-12-migration-strategies/research/_brief.md`; research files 0 (Akka platform), 2 (traffic movement), 5 (rollback), 7 (control landscape); `backlog.md`.

Read by section or by search for control terms: `study.html` sections 2, 3 and 8 (text extracted from the HTML); research files 1, 3, 4, 6 and 8 (searched for control terms, with the sections the statements cite); observability research files 1 to 4 (the rule sections, the gap sections, and a search for action and approval terms).

Akka source, checked on 2026-12-10:

- akka-cli, `origin/main`: `cmd/akka/service.go`, `cmd/akka/routes.go`, `cmd/akka/sdd.go`, `internal/record/gates.go`, `internal/exitconditions/audit.go`, `cmd/akka/localutil/optimize_api.go` (the experiment action routes at lines 464 and 472).
- akka-optimize v0.13.0 (Go module cache, `github.com/akka/akka-optimize@v0.13.0`): `docs/gateway-router.md` (Experiments, Actions, Checking the limits, Locking routing changes, Previewing a ruleset change, Authentication); `gateway-router/src/main/java/akka/gateway/semantics/api/DeploymentApiModel.java`; `gateway-router/src/main/java/akka/gateway/experiments/api/ExperimentEndpoint.java`.
