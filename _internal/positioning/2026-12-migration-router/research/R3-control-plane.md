# R3: Control plane, safety and operations for the migration router

Research file R3 for the migration router. Date: 2026-12-10. Confidential new IP: internal research, not for posting or sharing.
Scope: how real control planes make risky, stepwise infrastructure changes safe, and what the migration router's control plane must do as a result.
Scope boundary: the lifecycle and stage model belong to the migration-strategy study (M-01 to M-04). This file covers actions, safety, human control, automatic actions, the controller's own lifecycle, and evidence.

Citation keys: [S1] to [S25] are web sources (section 13 lists each one with its access method; S13 was not read and is listed there with the others). [I-1] to [I-6] are internal files. [I-n] are internal files, listed in section 13. A claim marked "(inference)" is this file's reasoning, not a source's statement. A claim marked "(search summary)" rests on a search-result excerpt or a fetch summary, not on the full page text.

---

## 1. Summary

Real control planes make stepwise changes safe through four mechanisms: a stop action that needs no approval, an analysis step that halts on failure and pauses on missing data, a state record that refuses transitions whose guards fail, and a human approval bound to a named actor who is not the requester. The strongest published precedents for the first two are Argo Rollouts, AWS Builders Library deployment guidance and Meta's deployment health checks [S9, S10, I-1]. The strongest for the last two are AWS Route 53 Application Recovery Controller (ARC) safety rules and Vitess MoveTables, which gives a reverse-replication rollback that must be armed before writes move [S2, S15].

Three gaps recur across the sources. No read product enforces a two-person rule on the platform side for a traffic change, since GitHub environment protection is satisfied by any one of up to six reviewers [S16]. No read product keeps a fencing token that the receiving system checks on every write [S14]. No read product keeps an audit record that survives the tool that wrote it, except as a regulatory requirement on the customer [S21].

For the migration router, the recommended control plane is a per-migration controller with one persisted state record per capability. Every action passes through a single transition machine (section 11). Stop actions take no second approval. Forward actions take one approval from a distinct person. A fenced rollback with new-system writes takes two. Missing or stale data never passes a step. An unknown outcome blocks the capability until a read-back settles it.

---

## 2. Verification status

Read in full or by fetch: ARC routing control overview, ARC safety rules, ARC override, AWS FIS stop conditions, Google SRE Workbook canarying, Azure safe deployment summary, AWS Builders Library deployment guidance (after one redirect), Meta health-check paper (HTML, via fetch summary), Vitess MoveTables, GitHub environment protection, Kubernetes Leases, Kleppmann on fencing, 21 CFR 11.10 (via Cornell LII).

Read as search excerpts only: ARC cluster size (five endpoints), Azure safe deployment landing page, Meta SOSP 2015 and AutoCanary talk, AWS formal methods (CACM 2015 and the 2014 technical report), P language, the trace-validation paper, ITIL change types, SOX ITGC guidance, NIST CM-3 and CM-5 summaries, Uber's 2025 deployment-safety posts.

Not read: Netflix Kayenta blog (returned HTTP 403), Azure Well-Architected page at its first URL (HTTP 404), Builders Library "control planes and data planes" (HTTP 404), the AWS formal-methods PDF (binary, unreadable through the fetch tool), NIST SP 800-53 Rev. 5 primary text, the ARC readiness-check documentation.

Not found: the Uber "green lane" risk-scored approval post by Adam Huda (LinkedIn, 2026-12-09). Web searches on the author's name and on the terms "green lane", "risk-scored approval" and "deployment factory" returned no matching Uber page, and no LinkedIn page was reached. The post is not confirmed. Section 9 records the nearest Uber sources that were found, and no design requirement cites the green lane.

---

## 3. Safety controllers

### 3.1 Comparison

| Product | What it gates | Halt or rollback | Approval | Missing or inconclusive data | What it cannot see | Source |
|---|---|---|---|---|---|---|
| Route 53 ARC, routing controls | On/Off switches that drive Route 53 health checks, which steer DNS | A routing control change is applied only when every safety rule passes, unless the rule is overridden | Override with a named safety rule ARN, in a "break glass" case | Not stated for assertion rules beyond "the criteria ... is met, or else the routing control states aren't changed" | Routing controls do not monitor endpoint health; they are on/off switches [S1] | [S1, S2, S3] |
| ARC assertion rule | A set of routing controls in one control panel; enforces that at least one control stays On | Blocks the state change. The change is refused, not partly applied | Overridable per call | Not stated | Anything outside the rule's controls | [S2] |
| ARC gating rule | A set of target controls, gated by one gating control set On or Off | Blocks manual and automated updates to the targets while the gate is Off | Overridable per call | Not stated | The gate is a manual or automated switch; it does not measure | [S2] |
| AWS FIS stop condition | An experiment, through a CloudWatch alarm | Stops the experiment. A stopped experiment cannot be resumed | Not stated | A CloudWatch alarm decides; missing data follows CloudWatch alarm semantics, which this file did not read | Anything without a CloudWatch metric | [S5] |
| Argo Rollouts analysis | A canary weight, through AnalysisRun conditions | Background failure returns the canary weight to zero; inconclusive pauses; no-conditions yields inconclusive | Manual promotion when `autoPromotionEnabled` is false; abort needs no approval | Inconclusive pauses, never passes | Metrics the provider does not return [I-1 section 2.3, source 11] | [I-1] |
| Flagger | A canary, by step weight and thresholds | Rollback when the failure counter reaches `threshold`; `suspend: true` pauses without changing weights | Webhooks gate manually | Blind to metrics outside its set [I-1] | Metrics outside its configured set | [I-1, source 13] |
| Kargo verification | Promotion of freight from one stage to the next | Failed freight cannot move downstream; `requiredSoakTime` and allow and deny windows apply | Manual approval needs the same permission as the promotion | Not stated | Audit of approvals not read [I-1] | [I-1, source 15] |
| Spinnaker canary judge | Baseline against canary, per metric | Score forced to 0 when a critical metric is beyond effect size, or when half or more metrics are Nodata | Not part of the page | Nodata counts against the score | Metrics not configured | [I-1, source 19] |
| Meta Service Health Checker (SHC) | Every change entering production passes SHC as a mandatory gate | An SLI regression alone halts a rollout; the response is policy-defined per deployment system, rollback or pause-and-escalate | Not stated in the paper text read | Each threshold carries "a policy for the absent-data case"; no default outcome is given | Regressions below threshold; the paper reports no catch count [S10] | [S10] |
| Meta Configerator canary (search summary) | Config changes, tested on a subset of production machines | AutoCanary blocks rollout when any canary shows a regression | The canary spec is inferred from the changed config | Not stated | The inference of which spec applies [S11, S12] | [S11, S12] |
| AWS Builders Library, deployment guidance | Each production stage, with bake time | Automatic rollback to the previous immutable, checksum-verified package when a high-severity alarm fires; one-box regressions roll back the change and skip later stages | Hands-off by design; code review is the last manual step | Bake time requires volume, such as "at least 100 requests" before promotion | Issues that do not trip the service-wide alarm in a one-box, which need box-scoped metrics [S9] | [S9] |
| Azure safe deployment practices | Progression through integration, canary regions, pilot and multi-region waves | Automatic actions and alerts on degradation; the rollout continues only while no negative signals appear; automatic rollback is described as ongoing work | Policies are defined centrally; emergency acceleration is allowed and is described as "very rare" | Continues while no negative signal appears, which passes on silence (see section 6.1) | Who may approve acceleration is not stated [S7, S8] | [S7, S8] |
| GitHub environment protection | Deployment jobs to a named environment | Not a gate on health; a gate on approval and timing | Up to six reviewers; "Only one of the required reviewers needs to approve" | Not applicable | Health of the target [S16] | [S16] |
| Vitess MoveTables | Switching a keyspace's traffic forward, tablet type by tablet type | `ReverseTraffic` switches back; reverse replication runs by default | Not stated | Not stated | No formal state machine is described [S15] | [S15] |

### 3.2 What the set shows

ARC is the only read product where the safety check runs inside the change call. An assertion rule refuses the state change; nothing is applied and the error names the rule ARN [S2, S3]. That property is the one the migration router's stop and advance actions need. Argo Rollouts and Flagger act on the workload after it is running, and they do not refuse a change before it is applied [I-1].

Azure and AWS disagree on the default outcome of a bad signal. Azure's policy halts and rolls back only on a negative signal, and AWS's guidance rolls back on an alarm and blocks new deployments while an aggregate alarm is active [S8, S9]. Both are automatic. Neither reads silence as a failure.

---

## 4. Route 53 ARC, in detail

ARC routing controls are on/off switches. Each one drives a Route 53 health check. A routing control "is a simple on-off switch that controls a health check"; it does not measure the endpoint [S1]. A control changes state only through a cluster endpoint, and the documentation tells the caller to try each endpoint in rotation, because endpoints "are cycled through available and unavailable states for regular maintenance and updates" [S1]. The overview says the cluster has five Regional endpoints (search summary) [S4].

Safety rules belong to one control panel, and their names are unique inside that panel [S2]. The documentation describes two types (section 3.1). ARC documents a "break glass" override: the CLI's `--safety-rules-to-override` parameter bypasses named rules for a failover, and a blocked call returns the ARN of the rule that blocked it, so the operator can name it [S3]. The override is not documented as recorded or approved. Multiple rules can block one call, so the operator adds ARNs until the call succeeds [S3].

Not verified: the ARC readiness-check feature (a separate capability from safety rules), the control plane's Region layout beyond the endpoint count, and the update path during a cluster outage.

Relevance to the router (inference): the override pattern shows that an emergency action needs a named exception path that names the rule it bypasses. An unnamed bypass hides which guard was crossed. The migration router's stop path has no guard to bypass (section 11), so it needs no override. Its forward path does, and each forward guard needs the same named-exception form.

---

## 5. Human control

### 5.1 Approvals and separation of duties

| Source | What it establishes | Note |
|---|---|---|
| GitHub environment protection [S16] | Required reviewers; "Only one of the required reviewers needs to approve the job"; "Prevent self-review" stops a user approving a run they triggered; wait timer in minutes; deployment branch restrictions; each job creates a deployment object readable through REST and GraphQL | The default satisfies one approval from any of up to six reviewers. Two-person control requires another mechanism. |
| Kargo [I-1 source 15] | Manual approval needs the same permission as the promotion; kubectl cannot apply it | Approval bound to permission, not to a separate person |
| Optimize (akka-optimize v0.13.0) [I-4 section 3] | Control permission authorizes actions; the token's `sub` is recorded; no second approver | Read in the observability study |
| AWS ARC override [S3] | Named rules bypassed by ARN | No approver step documented |
| Azure [S8] | Acceleration allowed in emergency; "very rare"; approver not stated | |
| AWS Builders Library [S9] | "These deployment blockers can be overridden by developers" when needed to recover from a high-severity issue | Override by the team, with "a high level of scrutiny" on urgent bake-time shortening, reviewed by Principal Engineers |
| ITIL change types (vendor summaries) [S22] | Normal changes need assessment and authorization by a CAB; emergency changes go to an ECAB, which may treat a proposed emergency change as normal if the risks of expediting outweigh the benefits; a retrospective review follows | Vendor blogs, not the ITIL publication |
| University change policy (search summary) [S22] | "An Emergency change CANNOT be a Normal change that needs to be expedited because it was not submitted in time for CAB review." | One institution's rule |

### 5.2 Break-glass and emergency stop

Two sources agree that an emergency path exists and that it is audited after the fact. ARC documents the override as the path for disaster recovery [S3]. The ITIL vendor summaries require a retrospective review [S22]. The SOX guidance says that a break-glass request is documented, and that the approver may give verbal or chat approval which is then recorded [S23].

The sources do not give one rule for a stop that needs no approval. Argo Rollouts aborts without a human step [I-1]. Optimize gates hold and resume with the control permission [I-4]. The migration research already recommends that stopping traffic to the new system needs no approval [I-1 section 6, I-4 section 4.3]. This file adopts that rule (R3-01).

### 5.3 Controls on the system that records approvals

NIST CM-3 requires changes to be formally proposed, evaluated, approved and documented. CM-5 requires physical and logical access restrictions on changes, and enhancement CM-5(5) limits privileges for changes inside production (search summary, vendor and catalog copies) [S24]. The primary NIST text was not read, so the exact wording is not confirmed here.

KPMG's ICFR guidance says that material weaknesses often come from weak system access controls at change time, and it names the lack of segregation between development and production access as a common cause (search summary) [S23]. A compensating detective control is accepted where separation is impractical, if the control is tested (search summary) [S23].

---

## 6. Automatic actions

### 6.1 Missing and inconclusive data

The sources split into three positions.

| Position | Source | Effect |
|---|---|---|
| Pause, never pass | Argo Rollouts: inconclusive run pauses; no conditions yields inconclusive [I-1] | A step stops without moving |
| Score to zero | Spinnaker judge: score forced to 0 when half or more metrics are Nodata [I-1] | A step fails when data is thin |
| Policy per threshold, no default | Meta SHC: each threshold carries "a policy for the absent-data case"; the paper gives no default [S10] | Operator chooses; the tool does not decide |
| Minimum volume before promotion | Builders Library: bake time waits for "at least 100 requests" [S9] | Silence before volume is not a result |
| Continue while no negative signal | Azure: the rollout "continues only while no negative signals appear" (summary) [S8] | Silence passes the step |

The Azure position is the weakest for a migration. A canary that receives no requests raises no negative signal and so advances. The migration router's rule is the Argo and Spinnaker position (R3-12). The Meta position is the one to copy for threshold-level policy, with no default outcome, and the migration router requires the lead to state the policy for each threshold (R3-12, section 11).

### 6.2 Hysteresis and flapping

The sources give counts and consecutive-pass rules, not time-based hysteresis for halt and resume.

| Mechanism | Source | Effect |
|---|---|---|
| `failureLimit` and `consecutiveSuccessLimit` | Argo Rollouts [I-1] | A failure count sets the halt; consecutive passes can be required |
| `threshold` counter | Flagger [I-1] | Rollback starts when the failure count reaches the threshold |
| False-positive rate tracked per check | Meta SHC: the rate fell "from 12.1% to 2.7%" over a year; 500 failures sampled, 0.5% underreporting [S10] | Measured tuning, not a hysteresis rule |
| Alert fatigue | Meta SHC: noise makes owners stop investigating [S10] | A reason to tune thresholds |

Not found in the sources read: a time-based cool-down between a halt and the next advance. The migration router needs one (inference). A halt that clears on the first passing reading would flap on a noisy metric. The recommended rule is that a resume requires a fresh reading younger than the max age and a named approval (R3-11).

### 6.3 Blast radius and ordering

| Mechanism | Source |
|---|---|
| One-box before regional waves, one box at a time | [S9] |
| Azure integration, canary regions, pilot, then multi-region by availability zone, with bake times between stages | [S8] |
| "We strongly advise running only one canary deployment at a time" | [S6] |
| Ring rollout where an unhealthy ring halts later rings | [S7] (search summary) |
| Staged weights with `stepWeight` and `maxWeight` | [I-1] |

The one-canary rule is the clearest published statement of concurrency control for a canary, and the router adopts it per capability (R3-04).

### 6.4 Freeze windows

| Mechanism | Source |
|---|---|
| Deployments blocked while the aggregate alarm is active; "the pipeline prevents the change from moving forward" | [S9] |
| Promotion windows with allow and deny schedules | [I-1, Kargo] |
| ARC: no freeze concept; safety rules are the only pre-change check | [S2] |

Freeze windows block advances and leave rollbacks open. The Builders Library behaviour blocks new deployments and does not block the rollback of a deployment in progress (inference from [S9], which describes the rollback path as automatic). The migration research already takes this position (I-1 section 4.4, I-5 section 4.4).

---

## 7. State machines and correctness

### 7.1 How the sources model transitions

| Product | Model | Source |
|---|---|---|
| Argo Rollouts | AnalysisRun outcome (Successful, Failed, Inconclusive) decides continue, abort or pause | [I-1, source 11] |
| Flagger | `Promoted` condition values: Initialized, Waiting, Progressing, WaitingPromotion, Promoting, Finalising, Succeeded, Failed | [I-1, source 13] |
| Kargo | Freight verified per stage; downstream blocked until verified; soak time | [I-1, source 15] |
| AWS FIS | Experiment stops on stop condition; cannot resume | [S5] |
| Vitess MoveTables | Create, status, VDiff, SwitchTraffic, complete; `cancel` only before any traffic switch; `complete` is destructive and drops source tables unless kept; no formal state machine described | [S15] |
| ARC | Routing control On/Off; state change applied only if safety rules pass | [S2] |
| Kubernetes | Lease holder renews `spec.renewTime`; one instance active at a time | [S17] |

### 7.2 Vitess as the closest published precedent for a reversible traffic switch

Vitess is the one read source where the rollback is armed by the forward action. By default, `SwitchTraffic` for primary tablets starts reverse replication from the new target to the original source, and `ReverseTraffic` returns traffic. The docs state that with reverse replication disabled, "you will not be able to rollback once you have switched write traffic over to the target" [S15]. The primary switch makes the source read-only and waits for the target to catch up, and writes "will pause or error out" during the wait, bounded by `--timeout` (default 30 seconds) [S15]. The router's fenced rollback follows this shape (R3-16).

Vitess does not give a formal state machine, and it does not state what a controller does after a crash mid-switch. Its `cancel` is refused after traffic moves [S15]. That refusal is a guard, and it is the one the router adopts: a cancel stops the action before writes move, and after writes move the only path is reverse.

### 7.3 Formal methods used for such controllers

| Method | What is established | Source |
|---|---|---|
| TLA+ at AWS | TLA+ used on S3, DynamoDB, EBS and an internal lock manager. The 2014 technical report lists a 939-line specification of DynamoDB replication and group membership that found three bugs, some needing traces of 35 steps (search summary). The CACM 2015 article reports the same effort (search summary). | [S19] |
| P language at AWS | Modelling systems as communicating state machines, in use on products including S3 and DynamoDB since 2019 (search summary) | [S20] |
| Trace validation | Instrument the implementation, record a trace, and check it against the TLA+ spec with the TLC model checker. The authors "report finding discrepancies between specifications and implementations in every program they tested" (search summary). | [S18] |
| Fencing tokens | A monotonically increasing token per lock acquisition; the storage server rejects a write with a lower token. The article says this "requires the storage server to take an active role in checking tokens." | [S14] |
| Leases | `coordination.k8s.io` Lease objects let "only one instance of a component" be active; the page does not state strict mutual exclusion or the stall case | [S17] |

Two facts follow. First, a lease does not protect a write from a holder that pauses after the lease expires (Kleppmann's case) [S14], so the receiving system needs a token check. Second, TLA+ found bugs in the exact protocol class the router builds: multi-step replication with failover. The router's TLA+ model should be generated from its state machine, following the brief's M-89 and M-90 (I-2 section 9).

### 7.4 When the controller fails mid-transition

The sources cover this case in pieces.

| Case | Source | Rule the sources support |
|---|---|---|
| Action in flight, outcome unknown | Optimize: a failed promote blocks other actions until a roll back or a resend [I-4 section 3] | Block further actions on the capability |
| Repeated send of the same action | Optimize refuses a second action while one runs; repeated sends are idempotent [I-5 section 4.2 and O4] | Idempotency key per action |
| Reverse replication armed before writes | Vitess [S15] | Rollback exists before the forward action |
| In-memory mode resets on restart | Vista-akka reference: mode in memory, resets on restart [I-4 section 3] | Persist the mode in the entity |
| Fence released after failed drain | Vista-akka limit 1, fence has no token or lock [I-4 section 3] | A failed drain keeps the fence |

The migration research records the vista-akka mode reset as a known defect in the reference [I-4 section 3]. The router must persist the mode before each side effect (R3-15).

---

## 8. Lifecycle of a temporary control plane

### 8.1 Tenancy

| Option | Sources | Assessment |
|---|---|---|
| One controller per migration | Brief: the router is provisioned when a migration starts and removed when the old system is decommissioned [I-5 section 1] | Isolated blast radius; the controller's removal is part of decommission; matches the lifecycle |
| Shared controller across migrations | Optimize routing lock applies per gateway, and lifting it needs the setting permission [I-4 section 2.1] | Shared state raises blast radius; one incident stops every migration |
| Per-capability state inside a per-migration controller | Recommended; matches the capability as the unit [I-5 decision 2] | One record per capability, one writer per migration |

Recommendation: one controller per migration, with one state record per capability inside it (R3-19).

### 8.2 Availability relative to what it fronts

ARC separates the change path from the traffic path. A routing control change goes through a cluster; the traffic itself moves through DNS health checks that ARC updates [S1]. The change path can be unavailable while the traffic path keeps its last state, and the documentation directs the operator to retry other endpoints [S1].

The router's control plane affects traffic only through its state. Recommendation (R3-20): the data path reads a persisted mode and does not call the controller per request. A controller outage then leaves each capability in its last mode, and the router reports the outage. This is an inference from the ARC pattern. The Builders Library control-plane and data-plane page, which states the general rule, returned HTTP 404 and was not read.

### 8.3 Upgrades while a migration is in flight

No source read gives an upgrade rule for a stateful controller during an active migration. The sources on rollout (Argo, Flagger, Azure, AWS) govern workloads, not the controller that drives them. Recommendation (inference): pin the controller version per migration. Allow an upgrade only when no capability is in Executing, Unknown or Held, and record the version in each transition record.

### 8.4 Decommissioning the controller

The decommission study sets the rule that evidence must outlive the tool [I-2 section 2.3, 2.4, S6-07]. Vitess `complete` drops source tables unless they are kept, and the docs describe it as destructive [S15]. The router's own retirement must export the evidence record to the customer's archive before the controller is removed (R3-17). The archive needs a checksum manifest and a sampled read-back, as the decommission study specifies [I-2 section 2.3].

---

## 9. Uber's risk-scored approval

The LinkedIn post cited in the brief could not be found, and its claims are not verified. Two Uber posts were found in search. Neither describes a green lane, a factory or risk-scored approval of each step.

| Source | What it says (search summary) | Use here |
|---|---|---|
| Uber, "Raising the bar on ML model deployment safety" (October 2025) [S25] | A deployment-readiness score with a shadow-deployment coverage metric; high-risk cases can block promotion until resolved; rollouts driven by health measurements that trigger alerts, gates and rollbacks | A scored readiness gate on promotion, comparable to R3-10 |
| Uber, "Controlling the rollout of large scale monorepo changes" [S25] | Automated deployments advance only when soak time, deployment windows and alert status are satisfied; an alert on a service blocks its deployment | Soak and window guards as automatic blocks |

The green-lane idea, routing each step by a risk score to a lane with a different approval path, is not verified by any source read. R3-10 uses the same two inputs (a measured score and the step's class) without relying on the unverified post. If the post is found, it should be read before section 10 is revised.

---

## 10. Design requirements for the migration router's control plane

Each requirement cites its source. Requirements marked "table stakes" appear in at least two read products. Requirements marked "no read product does this" appear in none.

### 10.1 Table stakes

| ID | Requirement | Source |
|---|---|---|
| R3-01 | A stop action (hold, or rollback with no new-system writes) takes effect without a second approval, and the reason is recorded. | Argo abort [I-1]; Optimize hold and roll back [I-4]; migration research [I-1 section 6] |
| R3-02 | A failed analysis halts or rolls back the step automatically. | Argo [I-1]; Flagger [I-1]; Meta "an SLI regression is enough on its own to halt a rollout" [S10]; AWS alarm rollback [S9] |
| R3-03 | Each automatic stop names its signal source, the value that crossed the threshold, and the reading's age. | AWS FIS stop condition is a named CloudWatch alarm [S5]; migration research [I-5 section 4.4] |
| R3-04 | One action is in flight per capability. | SRE "only one canary deployment at a time" [S6]; Optimize `action-in-progress` [I-5 O4] |
| R3-05 | A step requires a minimum data volume before its result counts. | Builders Library "at least 100 requests" [S9]; Argo and Spinnaker data rules [I-1] |
| R3-06 | Blast radius grows in stages with bake time between them. | Builders Library one-box [S9]; Azure waves with mandatory bake [S8] |
| R3-07 | New advances are blocked while a stop signal is active; a rollback is not blocked. | Builders Library blocker [S9]; migration research freeze rule [I-5 section 4.4] |
| R3-08 | Each rollback target is a pinned, immutable version of the route and the facade. | Builders Library: rollback restores "the previously deployed package, which is immutable and checksum-verified" [S9] |
| R3-09 | An emergency bypass names the guard it bypasses and records who used it. | ARC override by ARN [S3]; ITIL retrospective review [S22] |
| R3-10 | A forward action carries one approval from a person who is not the requester. | GitHub prevent self-review [S16]; Kargo same-permission rule [I-1]; migration research [I-5 section 4.3] |
| R3-11 | A resume after a hold needs a fresh reading inside its max age and one approval. | Migration research [I-5 section 4.4]; Argo consecutive-success rule [I-1] |
| R3-12 | A missing or inconclusive result pauses the step and never passes it. The threshold records its absent-data policy, and no default is shipped. | Argo inconclusive [I-1]; Spinnaker Nodata rule [I-1]; Meta per-threshold policy [S10] |
| R3-13 | Each audit record is computer-generated and time-stamped, and it does not overwrite a prior entry. Records are kept as long as the record they describe. | 21 CFR 11.10(e) [S21]; SEC 17a-4 audit trail [I-2 section 2.3, S-4] |
| R3-14 | Each transition records its actor, the checks and their ages, and the refusal reasons. | Migration research [I-1 section 7]; Optimize history [I-4] |

### 10.2 No read product does this in full

| ID | Requirement | Gap | Source |
|---|---|---|---|
| R3-15 | The controller persists intent before each side effect and resumes from the record after a crash. An action whose outcome is unknown blocks the capability until a read-back settles it. | Vitess does not describe crash behaviour; vista-akka resets in memory [I-4] | [S15, I-4, I-5 O4] |
| R3-16 | A fenced rollback with new-system writes requires reverse replication armed before the forward write switch. A failed drain keeps the fence. | Vitess arms reverse replication, but it covers one database, not the application's writes to two systems | [S15, I-4 section 3] |
| R3-17 | Retirement exports the evidence record to the customer's archive before the controller is removed. | No read product does this; Vitess drops tables on complete | [S15, I-2 section 2.3] |
| R3-18 | Each write to the old or new system carries a monotonically increasing epoch, and the receiving side rejects an older epoch. | Fencing token pattern exists for locks; no read product applies it across a routing switch | [S14] |
| R3-19 | One controller per migration; one state record per capability inside it. | Shared controllers are the read pattern (Optimize) | [I-4 section 2.1, I-5 decision 2] |
| R3-20 | The traffic path reads a persisted mode and does not call the controller per request. A controller outage leaves each capability in its last mode, and the router reports the outage. | ARC pattern on the change path [S1]; the general control-plane rule was not read | [S1] (inference) |
| R3-21 | A two-person approval is enforced by the platform for a fenced rollback. The approvers differ from each other and from the requester. | GitHub's default is one of up to six reviewers [S16]; Optimize has no second approver [I-4] | [S16, I-5 section 4.3] |
| R3-22 | The stop path runs through an endpoint that does not depend on Specify's console. | No source states this; ARC's override is a CLI call against the cluster, not a console [S3] | (inference) |

---

## 11. Proposed state machine for one capability action

This machine governs one action on one capability. The lifecycle of the capability (stage and state, M-01) is separate and is not restated here. The machine gives the TLA+ model its transitions.

### 11.1 States

| State | Meaning | Who may enter | Recorded |
|---|---|---|---|
| Proposed | An action has been requested with its kind, its capability, its from and to values, its reason and an idempotency key | Migration lead, engineer, on-call owner, or the scheduler for a detected stop | Actor, time, action, idempotency key |
| Refused | Entry guards failed, or the approval was rejected or expired | The controller | The failing guard, its value and its age |
| AwaitingApproval | Guards passed; a forward action needs one approval, a fenced rollback needs two | The controller | Guards at request time |
| Executing | The action has been sent to the facade, the route or the customer's edge | The controller, single in flight per capability | Epoch, time sent |
| ReadBack | The action returned; the controller reads the result back | The controller | Read-back value and age |
| Succeeded | The read-back matches the expected value | The controller | Read-back, expected value |
| Failed | The read-back shows the action was not applied, or the rollback did not complete | The controller | Read-back, error |
| Unknown | No response, a timeout, or a crash after the send | The controller | Epoch, time, last known value |
| Held (overlay) | A stop signal is active, or a person paused the capability | Automatic on a stale or missing reading, a freeze overlap, or a parity or error breach; or a lead | Trigger, value, age, resume action |
| Paused (overlay) | Analysis is inconclusive or missing | Automatic | Reason, data counts |

### 11.2 Transitions

| From | To | Guard | Trigger | Approval |
|---|---|---|---|---|
| (new) | Proposed | Capability exists; action kind valid | Person or scheduler | None |
| Proposed | Refused | A guard fails (stale reading, freeze overlap for a forward action, another action in flight, missing threshold) | Automatic | None |
| Proposed | Executing | Action is a stop (hold, or rollback with no new-system writes) | Automatic or person | None; reason recorded |
| Proposed | AwaitingApproval | Action is forward; guards pass | Automatic | Awaiting |
| AwaitingApproval | Executing | One approver for a forward action, or two for a fenced rollback; approver differs from requester; guards re-checked at approval time | Person | Required |
| AwaitingApproval | Refused | Rejected with a reason, or timed out | Person or timer | None |
| Executing | ReadBack | Facade or edge returned | Automatic | None |
| Executing | Unknown | Timeout or crash; epoch sent without a response | Automatic | None |
| Unknown | ReadBack | Read-back obtained | Automatic on reconcile | None |
| Unknown | Unknown | Read-back not obtained | Automatic; alert | None; blocks the capability |
| ReadBack | Succeeded | Read-back equals expected | Automatic | None |
| ReadBack | Failed | Read-back differs | Automatic | None |
| Failed | Refused | A rollback did not complete and the fence holds | Automatic | None; alert |
| Any non-terminal | Held | Stop signal active | Automatic | None |
| Held | Proposed (resume) | Fresh reading within max age, plus resume action | Person | One approval, distinct from requester |
| Any | Paused | Analysis inconclusive or missing above the configured share | Automatic | None |
| Paused | Proposed (resume) | Data available or disposition recorded | Person | One approval |

### 11.3 Automatic triggers

| Trigger | Automatic response | Limit |
|---|---|---|
| Analysis failed on a canary, no new-system writes, drill passed | Propose rollback, which runs without approval | Only after the route flip has been drilled on a copy (R3-16) |
| Analysis failed, new-system writes exist | Hold, and page the two approvers | No automatic flip; the fence needs a person (R3-16) |
| Reading older than max age | Hold | No traffic change |
| Missing or inconclusive data | Pause | Never passes (R3-12) |
| Freeze overlap on an advance | Refuse the advance | Rollback still allowed |
| Read-back differs from expected | Failed | Unknown is not inferred from a failed read-back |

### 11.4 What each transition records

Every transition writes one record: action id, idempotency key, capability id, state before and after, actor, approver (if any), guards with values and ages, epoch, read-back value, reason, and evidence references. A refusal writes a record with the failing guard. The record is append-only and is also written to the customer's store (R3-13, R3-17).

### 11.5 Properties for the TLA+ model

Safety, checked in every reachable state:

| ID | Property |
|---|---|
| P1 | A share increase enters Executing only after an approval by a person other than the requester. |
| P2 | At most one action per capability is in Executing or Unknown at any time. |
| P3 | No rollback to the old system enters Executing while new-system writes lack reverse replication, unless a fence holds the writes. |
| P4 | A Failed fenced drain leaves the fence set. |
| P5 | A step does not pass on missing or inconclusive data. |
| P6 | A capability with an Unknown action enters no other Executing state. |
| P7 | An accepted epoch never decreases; an older epoch is rejected. |
| P8 | Every approval in the record names an approver different from the requester. |
| P9 | A stop action is enabled in every non-terminal state. |

Liveness, under weak fairness of the controller's own actions:

| ID | Property |
|---|---|
| L1 | Every Proposed action reaches Refused, Succeeded, Failed or Unknown. |
| L2 | Every Unknown reaches ReadBack or raises an alert. |
| L3 | Every Paused or Held capability eventually reaches Proposed (resume) or an alert, if a person acts. |
| L4 | Every fenced rollback reaches Succeeded or stays fenced with an alert. This is the completion property M-90 names. |

Negative controls, one seeded bug each, which the model must fail:

| Seeded bug | Property it must violate |
|---|---|
| Fence released after a failed drain | P4 |
| Missing data counted as a pass | P5 |
| Approver equals requester | P8 |
| Crash after Executing with no Unknown record | P6 and L2 |
| Older epoch accepted | P7 |
| Rollback enters Executing with unreplayed writes | P3 |

---

## 12. Open design questions

### Q1. Does a canary failure roll back automatically or hold?

Options:
- (a) Roll back automatically on any failed analysis. Argo and Flagger do this [I-1].
- (b) Hold, and let a person choose the rollback. Matches the migration research's default [I-5 section 4.4].
- (c) Roll back automatically only for capabilities with no new-system writes, and hold otherwise.

Recommendation: (c). A rollback with writes is refused by design (R3-16). Option (c) lets automation act where the rollback is armed and drilled, and it holds where it is not. This matches the migration research's recommended trigger table [I-5 section 4.4].

### Q2. How is the two-person rule implemented?

Options:
- (a) One approval from any reviewer, as GitHub's default works [S16].
- (b) N of M with a threshold set per action.
- (c) Two distinct named approvers per action class, with the requester excluded.

Recommendation: (c), for two classes only: fenced rollback and any change of authority. One approval, distinct from the requester, for forward share increases. No approval for stop actions (R3-01, R3-10, R3-21). The reading of the migration backlog item M-19 is Tyler's to decide [I-5 section 8, item 5].

### Q3. What enforces single writer?

Options:
- (a) A lease in the controller's own store, as Kubernetes does [S17].
- (b) A fencing token on each write, checked by the receiving side [S14].
- (c) Both.

Recommendation: (c). A lease alone does not protect against a paused holder [S14], and the router's old-system side is customer-owned, so the check has to sit on the facade or the new system. Where the old system cannot check a token, the facade checks it before the write (inference). This is the shape of R3-18.

### Q4. Where does the controller run?

Options:
- (a) Inside the Akka platform project as an Akka service [I-5 section 4.2, Akka placement].
- (b) In the customer's network as a process.
- (c) Both, with the state in the Akka service and an executor in the customer's network.

Recommendation: (c), in the form the migration study already names as a customer-run executor [I-5 section 4.2, option C]. The controller holds state in the Akka service and carries out customer-side steps through a process that holds the customer's credentials (inference). Specify does not hold edge credentials [I-5 section 4.2, option B rejected].

### Q5. How is the stop path kept available during an incident?

Options:
- (a) Stop through Specify's console.
- (b) Stop through a CLI command and a direct router endpoint, each with a token.
- (c) Both, with (b) as the only path during a Specify outage.

Recommendation: (c). A console outage should not remove the stop. ARC's override is a CLI call against the cluster [S3], which is the pattern for (b). (inference)

### Q6. Where is evidence kept?

Options:
- (a) In the router's own store only.
- (b) In the router's store, and exported to the customer's archive at each transition.
- (c) In the customer's archive only.

Recommendation: (b). The evidence must outlive the controller [I-2 section 2.4], and the regulated retention rule keeps the audit trail for as long as the record [S21]. An append-only export at each transition is the only option that survives the controller's removal (R3-17).

### Q7. Is the controller upgraded during a migration?

Options:
- (a) Pin the version until retirement.
- (b) Upgrade at any time.
- (c) Upgrade only in a quiescent state, with the version recorded per transition.

Recommendation: (c), with (a) as the default. No source read addresses this. The recommendation follows from R3-08, which pins the rollback target, and from the state machine in section 11, which has no safe point for an upgrade while an action is Unknown.

### Q8. Does a freeze window stop a rollback?

Options:
- (a) Yes, freezes stop every action.
- (b) No, freezes stop advances only.

Recommendation: (b). The Builders Library blocker stops new deployments and not the recovery path [S9]. The migration research reached the same rule [I-5 section 4.4] and ARC's override pattern treats recovery as a named exception [S3].

---

## 13. Sources

Every source was read on 2026-12-10 unless marked otherwise.

Web sources (S = read this session):

- [S1] AWS, "About routing control", Amazon Application Recovery Controller Developer Guide. https://docs.aws.amazon.com/r53recovery/latest/dg/routing-control.about.html. Fetched 2026-12-10.
- [S2] AWS, "Creating safety rules for routing control". https://docs.aws.amazon.com/r53recovery/latest/dg/routing-control.safety-rules.html. Fetched 2026-12-10.
- [S3] AWS, "Overriding safety rules to reroute traffic". https://docs.aws.amazon.com/r53recovery/latest/dg/routing-control.override-safety-rule.html. Fetched 2026-12-10.
- [S4] AWS, "Routing control components" (search summary of the cluster's five endpoints). https://docs.aws.amazon.com/r53recovery/latest/dg/introduction-components-routing.html. Search summary, 2026-12-10.
- [S5] AWS, "Stop conditions for AWS FIS", AWS Fault Injection Service User Guide. https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html. Fetched 2026-12-10.
- [S6] Google, "Canarying Releases", The Site Reliability Workbook. https://sre.google/workbook/canarying-releases/. Fetched 2026-12-10.
- [S7] Microsoft, "Recommendations for safe deployment practices", Azure Well-Architected Framework (search summary). https://learn.microsoft.com/azure/well-architected/operational-excellence/safe-deployments. Search summary, 2026-12-10. The URL with the path `safe-deployment-practices` returned HTTP 404 and was not used.
- [S8] Microsoft, "Advancing safe deployment practices", Azure blog. https://azure.microsoft.com/en-us/blog/advancing-safe-deployment-practices/. Fetched 2026-12-10 (fetch summary).
- [S9] Amazon, "Automating safe, hands-off deployments", Builders' Library, served at builder.aws.com after a redirect from aws.amazon.com/builders-library. https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments. Fetched 2026-12-10 (fetch summary).
- [S10] Meta, "Making Deployments Safe at Meta: Health Checks for Continuous Change-Safety", arXiv:2608.20513. https://arxiv.org/abs/2608.20513 (abstract) and https://arxiv.org/html/2608.20513v1 (full text, fetch summary). Fetched 2026-12-10.
- [S11] Tang et al., "Holistic Configuration Management at Facebook", SOSP 2015, DOI 10.1145/2815400.2815401. Read through a search summary and a secondary commentary: https://blog.acolyer.org/2015/10/16/holistic-configuration-management-at-facebook/. Search summary, 2026-12-10.
- [S12] Meta, "Reliably Changing Configuration @ Scale", @Scale talk abstract (AutoCanary). https://atscaleconference.com/?p=76100. Search summary, 2026-12-10.
- [S14] Kleppmann, M., "How to do distributed locking", 2016. https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html. Fetched 2026-12-10 (fetch summary).
- [S15] Vitess, "MoveTables", Vitess documentation. https://vitess.io/docs/reference/vreplication/movetables/. Fetched 2026-12-10 (fetch summary).
- [S16] GitHub, "Managing environments for deployment". https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments. Fetched 2026-12-10 (fetch summary).
- [S17] Kubernetes, "Leases". https://kubernetes.io/docs/concepts/architecture/leases/. Fetched 2026-12-10 (fetch summary).
- [S18] Cirstea, H., Kuppe, M. A., Loillier, B., Merz, S., "Validating Traces of Distributed Programs Against TLA+ Specifications", arXiv:2404.16075. https://arxiv.org/abs/2404.16075. Search summary, 2026-12-10.
- [S19] Newcombe, C. et al., "How Amazon Web Services Uses Formal Methods", Communications of the ACM, 2015. https://cacm.acm.org/magazines/2015/4/184701-how-amazon-web-services-uses-formal-methods/fulltext. Search summary, 2026-12-10. The article was paywalled in the results; the bug counts come from the 2014 technical report, which the search summary described.
- [S20] Brooker, M. and Desai, A., ACM Queue article on lightweight formal methods at AWS (P language). https://queue.acm.org/detail.cfm?id=3712057. Search summary, 2026-12-10.
- [S21] 21 CFR 11.10, Electronic records; electronic signatures, Cornell Legal Information Institute. https://www.law.cornell.edu/cfr/text/21/11.10. Fetched 2026-12-10. Paragraphs (d) and (e) quoted through the fetch. The rule applies to FDA-regulated records; applicability to a bank or a health system is an inference.
- [S22] ITIL change types and emergency change, vendor summaries: https://blog.invgate.com/emergency-change-control-process; https://blogs.bmc.com/changes-types-standard-vs-normal-vs-emergency-change; and University of Central Florida IT change policy (search summary): https://it.ucf.edu/wp-content/uploads/sites/3/2017/03/UCF-IT-Change-Management-Policy-Procedure_Excluding-Standard-Change-Pr....pdf. Search summaries, 2026-12-10. The ITIL 4 publication was not read.
- [S23] KPMG, "IT controls and ICFR", 2024. https://kpmg.com/us/en/articles/2024/it-controls-and-icfr.html. Search summary, 2026-12-10. Secondary sources on SOX ITGCs; primary PCAOB and COSO guidance were not read.
- [S24] NIST SP 800-53 Rev. 5, controls CM-3, CM-5, through the csf.tools reference (search summary): https://csf.tools/reference/nist-sp-800-53/r5/cm/. Primary catalog: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final, not read. Search summary, 2026-12-10.
- [S25] Uber Engineering, "Raising the bar on ML model deployment safety" (October 2025), and "Controlling the rollout of large scale monorepo changes". https://www.uber.com/gb/en/blog/raising-the-bar-on-ml-model-deployment-safety and https://www.uber.com/blog/controlling-the-rollout-of-large-scale-monorepo-changes. Search summaries, 2026-12-10.

Not read, cited only for their existence: [S13] the Netflix Kayenta blog, https://netflixtechblog.com/automated-canary-analysis-at-netflix-with-kayenta-3260bc7acc69 (HTTP 403; the Kayenta judge is described through [I-1] instead); the Builders Library control-plane and data-plane page (HTTP 404), the AWS formal-methods PDF (binary, unreadable through the fetch tool; a copy at https://6826.csail.mit.edu/2019/papers/formal-methods-amazon.pdf), and the ARC readiness-check documentation.

Internal (I = read in this session):

- [I-1] C:\Users\tyler\competition\_internal\positioning\2026-12-migration-strategies\research\7-migration-control-landscape.md. Read in full, including its sources 11 to 19 and 15 (Kargo), and section 6 (control actions).
- [I-2] C:\Users\tyler\competition\_internal\positioning\2026-12-migration-strategies\research\6-decommission.md. Read in full.
- [I-3] C:\Users\tyler\competition\_internal\positioning\2026-12-migration-strategies\research\5-rollback.md. Searched for control terms only (fence, rollback, approval, freeze, stop); the file is 515 lines and was not read in full. The search returned the vista-akka route-flip and fence sections, which section 7.4 cites through I-4.
- [I-4] C:\Users\tyler\competition\_internal\positioning\2026-12-migration-observability\research\5-active-management.md. Read in full, including the precedent table (section 3), the action table (section 2.1), and decisions (section 4).
- [I-5] C:\Users\tyler\competition\_internal\positioning\2026-12-migration-observability\design.md. Read in full.
- [I-6] C:\Users\tyler\competition\_internal\positioning\2026-12-migration-strategies\backlog.md. Read by the entries for M-01, M-03, M-04, M-14, M-19, M-21, M-25, M-28, M-89 and M-90 and the nearby items M-02, M-15, M-20 and M-22.

Note on the internal references in this file: "I-1 section 2.3" refers to the 2.3 heading in I-1 (Progressive delivery). "I-4 section 3" refers to the precedent table in I-4, section 3. "I-5 section 4.x" refers to the design decisions in I-5 or the phase-3 decisions in the observability study, as named in each row.

---

## 14. Note on the decisions this file defers to Tyler

1. The reading of backlog M-19: one distinct approver, or two (I-5 section 8, item 5). R3-21 and Q2 assume two for fenced rollback.
2. Whether the Uber green-lane post exists in the form described. This file treats the claim as unverified.
3. Whether the controller runs in the Akka project or in the customer network (Q4). The answer changes which credentials the controller holds.
4. Whether automatic rollback runs for no-writes capabilities (Q1). Tyler decides the automatic actions in the first release.
