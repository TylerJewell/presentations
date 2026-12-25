# Migration control and readiness products: landscape

Research file 7 for the migration-strategy study. Scope: how existing products track a migration's lifecycle, detect readiness, gate a change, record evidence and roll back, and what each cannot see. The result feeds the design of the migration management service.

## 1. Summary

Most products in this landscape control one kind of step and report the rest. Progressive-delivery tools (Argo Rollouts, Flagger, Kargo, LaunchDarkly, Harness, Spinnaker) control traffic weight and promotion, and they gate on metrics of one deployment. Cloud migration programs (AWS Application Migration Service, Azure Catalyst, Google Migration Center) track server and workload state and run replication and cutover actions, but they do not check whether the replacement behaves like the original. Dual Run and AWS DMS validation come closest to comparing old and new behavior, and each covers one narrow surface: batch or online outputs for Dual Run, table rows for DMS. Drift tools (HCP Terraform, CloudFormation) detect out-of-band change on a schedule and report it without remediation, which is the model for detecting customer-side prerequisites. Readiness scorecards (Backstage Soundcheck, Google's production readiness review) grade a service against a checklist, but they do not gate a traffic step. AWS Migration Hub, its Refactor Spaces strangler routing, and AWS Mainframe Modernization self-managed and managed runtime are closed to new customers as of November 7, 2025, and AWS names AWS Transform as the successor. No product read for this file combines a per-capability stage model, external prerequisite detection, parity evidence from the old system and a gate on the traffic step. That combination is the open design space for the migration management service. The backlog has 13 items (S7-01 to S7-13).

## 2. Products and techniques

Each section gives the lifecycle or stage model, readiness checks and how they are detected, gating and approvals, evidence and audit, rollback, and what the product cannot see. Where a page did not describe an item, the section says so.

### 2.1 Cloud migration programs

**AWS Migration Hub and Refactor Spaces.** The Migration Hub availability page states: "AWS Migration Hub has stopped accepting new customers as of November 7, 2025." It adds that "we will not be adding new features to the service" and names AWS Transform as "our recommended solution" (source 1). The Migration Hub overview page carries the banner "AWS Migration Hub is no longer open to new customers as of November 7, 2025." (source 3). The Refactor Spaces page states: "AWS Migration Hub Refactor Spaces is no longer open to new customers as of November 7, 2025." (source 2).

Orchestrator is not closed by its own notice. The availability page lists it among the features that "are available in AWS Transform with improved functionality," in the same sentence as Strategy Recommendations (source 1). The Migration Hub overview describes Orchestrator as a service "to run and track your migrations" with predefined templates (source 3). This file previously grouped Orchestrator with the closed services; that grouping was wrong. Its page describes the strangler-fig pattern directly: a Refactor Spaces application "orchestrates Amazon API Gateway, Network Load Balancer, and resource-based AWS Identity and Access Management (IAM) policies so that you can transparently add new services to an external HTTP endpoint," and it routes traffic to new services by URI path, with a default route to the existing system (source 2). The Refactor Spaces page does not give an end-of-support date. Lifecycle model in Migration Hub: migration status per server and application, updated by tools that report into it (source 3). Migration Hub tracks status; it does not gate a step. Controls: none on the old or new system. Rollback: the routing change is the only rollback, and the Refactor Spaces page does not describe one beyond reconfiguring routes (source 2, unverified in detail). Cannot see: whether the new service answers correctly, and any prerequisite outside AWS.

**AWS Transform MGN (formerly AWS Application Migration Service).** MGN publishes a migration lifecycle per source server: Not ready, Ready for testing, Test in progress, Ready for cutover, Cutover in progress, Cutover complete (source 4). Data replication status is Initial sync, Healthy, Lagging or Stalled, and the server stays Not ready until initial sync completes (source 4). Groups of servers form applications, and applications form waves; launch, cutover and archival run at server, application or wave level (source 4). Readiness detection is continuous block-level replication by an agent. Gating: a person starts each test or cutover launch, and finalizing cutover "stops data replication, discards all replicated data, terminates the AWS resources used for data replication, and uninstalls the AWS Replication Agent" (source 4). Evidence: lifecycle state and replication status. Rollback: the source server stays in place until finalize, which the page describes as the point where replication is discarded. Cannot see: application behavior after launch, and any dependency outside the replicated servers.

**AWS DMS data validation.** DMS compares each source row with its target row after a full load and, for CDC tasks, as changes occur (source 5). Table state values include Not enabled, Pending records, Mismatched records, Suspended records, No primary key, Table error, Validated and Pending revalidation. Counters report ValidationPending, ValidationSuspended and ValidationFailed (source 5). Failures are written to an `awsdms_control.awsdms_validation_failures_v1` table with the key and the differing column values (source 5). Gating: none. DMS reports; the operator decides. A validation-only task can run at a chosen moment, for example before a production cutover (source 5). Limits stated on the page: a table needs a primary key or unique index; validation stops after 10,000 failed or suspended records; rows modified during validation cannot be validated; views are not validated; columns under a masking transformation are skipped; a table whose primary key is masked shows "No primary key" (source 5). Rollback: none. Cannot see: business meaning of a difference, and anything outside the replicated tables.

**Azure Catalyst (formerly Azure Migrate).** Microsoft's page states: "Azure Catalyst (formerly Azure Migrate) is a service that helps you decide on, plan, and execute your migration to Azure." It says the service helps "assess for Azure readiness" and migrate "with minimal downtime and risk" (source 6). The dependency analysis is listed as a planning feature (source 6). The integrated Migration and modernization tool replicates VMs and web apps, and the page lists Movere as retired (source 6). Readiness detection is an assessment run against discovered inventory. The page describes no gate on cutover and no rollback control. Cannot see: the application's behavior on the target.

**Google Migration Center.** The overview lists discovery (automatic scanning plus manual upload), assessment (TCO, dependency identification, product-fit suggestions) and planning (source 7). The page says the tools operate "without making changes to your applications or workloads." It documents no status or stage model for an asset or a migration, and no orchestration (source 7). Cost estimation is labeled Preview. Cannot see: anything after planning.

### 2.2 Mainframe modernization

**Google Dual Run.** Dual Run runs the mainframe and the Google Cloud application at the same time "so you can compare their behavior before going live" (source 8). Batch workloads compare outputs such as daily reports and database snapshots. Online transactions compare outputs produced when live production events are replayed onto the new application; the online part is in preview (source 8). The comparison covers correctness, completeness and performance (source 8). The page describes a switchover in which the new environment becomes production and the mainframe is decommissioned after equivalence is confirmed (source 8). Search results cite a white paper that names a "Single Output Hub" which stops the parallel instance from sending duplicate responses (source 9, search snippet only, not fetched). The current product documentation lists two workload types, "Batch workloads" and "Online transactions (preview)," and marks only the online type as preview (source 33). The page links one sub-page, the batch architecture guide, and no setup or reporting pages (source 33). The cloud.google.com product page was not read. Gating: the operator decides when equivalence is sufficient. Cannot see: the page gives no detail on dashboards or thresholds, and no limitations list.

**AWS Mainframe Modernization (M2).** The page states: "AWS Mainframe Modernization self-managed experience is no longer open to new customers." It also states: "AWS Mainframe Modernization Service (Managed Runtime Environment experience) is no longer open to new customers." It points to AWS Transform for mainframe refactor and to vendor-direct offerings (source 10). The availability-change page it links was not read. The page describes two patterns: automated refactoring (via AWS Transform for mainframe) and replatforming (via Rocket Software, formerly Micro Focus) (source 10). It describes no dual-run or parallel-run capability and no stage model for a migration (source 10). Cannot see: behavior equivalence, which the page does not address.

**IBM Z software migration.** The page sets out four steps: assessment, planning, migration and skills transfer. It states: "We begin with a comprehensive analysis to evaluate feasibility, define scope, and establish a timeline." The migration step states: "AI-powered tools assist in converting data and business rules, resolving translation issues, performing testing, and ensuring a seamless production cutover" (source 34). The page names no product for those steps in its text. Its image alt text attaches IBM Manta Data Lineage, IBM Turbonomic and watsonx Orchestrate to individual steps, and the text does not confirm that use (source 34). It describes no parallel run, no coexistence and no rollback (source 34). A search result names IBM Test Accelerator for Z as a companion testing tool (source 35, search snippet, not fetched). Status: partly verified. The cutover mechanism is not documented.

**Rocket Software (Micro Focus).** No Rocket product page was read. The AWS replatform pattern runs on Rocket Enterprise tooling (source 10). A Rocket brochure describes a field-developed solution using Pentaho Data Integration for test automation in mainframe migration (source 36, search snippet, not fetched). An AWS blog on Rocket replatform practices returned navigation only, with the body truncated (source 37). Search found no Rocket parallel-run or dual-run product. Status: unverified for a dual-run or cutover capability.

**Kyndryl.** The Modernize IT services page states: "Human-led governance and coexistence strategies help protect business continuity while transformation progresses" (source 38). The fetch tool paraphrased the rest of the page: current and modernized environments can run side by side while their behavior is checked, Kyndryl experts check decisions before they move to production, and Kyndryl operates the transformed environment afterwards (source 38, paraphrase). The page names no standalone cutover product, gate or evidence record. Status: verified as service description only; no control mechanism verified.

### 2.3 Progressive delivery and release control

**Argo Rollouts.** An AnalysisRun decides whether a rollout continues, aborts or pauses. Each metric has a `successCondition` and a `failureCondition`, a `failureLimit` sets how many failed measurements are tolerated, and `consecutiveSuccessLimit` can require consecutive passes (source 11). Background analysis runs alongside the canary steps; inline analysis blocks the rollout until the run completes (source 11). On a background failure the canary weight returns to zero and the Rollout is Degraded. An inconclusive result pauses the rollout until a person resumes or aborts it. A metric with no conditions yields an inconclusive run (source 11). Blue-green adds a preview service and a pre-promotion analysis that blocks the selector switch; a manual promotion step is available (`autoPromotionEnabled: false`); a failed post-promotion analysis switches traffic back to the previous stable ReplicaSet (source 12). Evidence: AnalysisRun objects. Cannot see: anything the configured provider does not return, and it accepts no new metric integrations in the core controller (source 11).

**Flagger.** Traffic rises by `stepWeight` per interval up to `maxWeight`. Each metric has a `thresholdRange`. A failed check increments a counter, and rollback starts when the count reaches the `threshold` (source 13). Webhooks support conformance, load testing and manual gating (source 13). `progressDeadlineSeconds` rolls back a canary that makes no progress. The `Promoted` condition reports Initialized, Waiting, Progressing, WaitingPromotion, Promoting, Finalising, Succeeded or Failed. `suspend: true` pauses reconciliation without changing weights (source 13). Cannot see: anything outside the configured metrics and webhooks.

**Kargo.** Kargo models stages across environments and promotes freight from one stage to the next (source 14, search-result detail). A stage with `spec.verification.analysisTemplates` runs an AnalysisRun after a successful promotion. Freight is marked verified in that stage only if the AnalysisRun succeeds. Freight that has not passed verification in an upstream stage is blocked from moving downstream (source 15). Manual approval marks freight available without upstream verification; it needs the same permission as a promotion and cannot be done through kubectl, which cannot update status subresources (source 15). `requiredSoakTime` blocks automated and manual promotions until the soak time is met (source 15). Promotion windows use allow and deny schedules (source 16). Evidence: freight and promotion status in the cluster. The audit trail of who approved what was not read from a source page and is not confirmed here. Cannot see: anything outside the stage's verification analysis.

**LaunchDarkly guarded rollouts.** A guarded rollout raises traffic to a new variation while monitoring metrics attached to the flag, using sequential testing. A regression is "a statistically significant negative effect" measured as an absolute difference (source 17). The rollout can pause and notify, or with automatic rollback enabled, roll back (source 17). If a variation is not evaluated by enough contexts at a step, LaunchDarkly rolls the change back; the page gives no minimum (source 17). Limits from the page: only attached metrics are monitored; early steps have little data; a guarded rollout cannot be created on a migration flag (source 17). The page notes that migration flags are a separate construct, which this file did not read.

**Harness.** Harness describes canary and blue-green strategies with traffic splitting, metric thresholds and "health-gates," and continuous verification that measures each canary "against your baseline (error rates, latency, etc)" (source 18). Automatic rollback is available; a human-in-the-loop option notifies an engineer who directs the rollback (source 18). The sample pipeline includes an approval stage that requires a ServiceNow change request (source 18). Verification thresholds and approval configuration are not described on the page.

**Spinnaker automated canary analysis.** The default judge, NetflixACAJudge, compares baseline and canary metrics with a Mann-Whitney U test and flags a metric only when it is 98 percent confident of a real difference (source 19). Each group scores pass count over total count, excluding Nodata metrics, and a weighted average gives the summary score. The score is forced to 0 when a critical metric is High or Low beyond the critical effect size, or when half or more of metrics are Nodata (source 19). Outcomes are Pass, Marginal and Fail (source 19). Manual judgment is not part of the page.

**Octopus Deploy.** A release is a snapshot of the deployment process, scripts, package references and variables at the time it was created, and later edits do not change it (source 20). Lifecycles, manual intervention, deployment history and rollback are not described on the page read (source 20).

### 2.4 Readiness and change management

**ServiceNow change management.** Search results confirm the three ITIL change types, standard, normal and emergency, and that a normal change requires assessment and CAB authorization (source 21, search snippet). The docs page that was read for approval workflow and backout fields returned only navigation (source 22). The search did not find an official ServiceNow requirement for a backout plan. A ServiceNow page is therefore not a source for a backout-plan rule in this file. Gating: the change record's approval steps. Evidence: the change record. Cannot see: the technical state of the systems the change touches, unless an integration writes that state into the record.

**Google production readiness review (PRR).** The SRE book describes a PRR as "a process that identifies the reliability needs of a service" and says it verifies that "a service meets accepted standards of production setup and operational readiness" (source 23). The analysis phase works from a service-specific checklist. Example items include "Do updates to the service impact an unreasonably large percentage of the system at once?" and "Are all user-visible request failures well instrumented and monitored, with suitable alerting configured?" (source 23). The PRR is a prerequisite for SRE to accept production responsibility; the chapter does not describe it as a launch gate (source 23). Detection: manual review against the checklist.

**Backstage Soundcheck.** Soundcheck grades a component against checks. Results are pass or fail. Checks group into levels within a track, and passing all checks in a level is a certification (source 24). The page does not describe how checks are authored, whether they gate anything, or how results appear per entity beyond pass and fail (source 24). Search results confirm a dry-run feature for testing checks in version 1.30.0 (source 25, search snippet).

**Cortex scorecards.** Cortex evaluates every entity a scorecard applies to after the scorecard is saved, and it re-evaluates on a window that "defaults to every four hours." A changed definition starts a new evaluation (source 42). Users with permission can run "Evaluate now," and a running evaluation can be cancelled, which logs a Cancelled status (source 42). Results show pass or fail for each rule per entity, with a summary of how many entities sit at each level. If a rule cannot be evaluated in the latest run, the entity shows a warning with the previous result, or an error when no previous result exists (source 42). Rules can read Cortex metadata or pull live data from integrations (source 43, search snippet). Enforcement: the page "doesn't describe automatic gating or enforcement." The closest mechanisms are exemptions, which authorised users request and approve, and Initiatives, which set deadlines and notify owners (source 42). Status: verified.

**OpsLevel rubric.** A rubric arranges checks in a grid. Levels are columns and categories are rows. "Each level is broken down into categories of checks, which must all be passed before the level is achieved" (source 41). A component's level comes from passing every check in a column, and passing a higher level requires passing the lower ones (source 41). Components are graded against the checks automatically, and results appear in a Maturity Report tab (source 41). The page does not describe evaluation timing, filter behavior or how a disabled check is graded, and it points to a separate Checks and Filters page that was not read (source 41). Gating: none documented. Status: verified for the rubric model.

**PagerDuty Runbook Automation (formerly Rundeck).** The product page states: "It provides role & context-based access control to manage who can build and execute automation." It also states: "Built-in logging provides an audit trail of all job runs and outcomes" (source 39). The FAQ says role-based access control and approval workflows ensure that only approved automations can be used. The fetch tool did not return that sentence in full, so the approval configuration is not documented here (source 39). On the self-hosted Rundeck product, the execution record holds the job, its options, its status and a link to the output messages (source 40, search snippet). Lifecycle or stage model: none; the product runs jobs. Rollback: not described. Cannot see: the state of the systems a job touches, unless the job checks that state. Status: partly verified.

**Drift detection as a model for out-of-band change.** This is the most direct model for the customer-side prerequisites.

- HCP Terraform health assessments run drift detection on a schedule. The page gives a 24-hour cadence as an example and says that the next assessment is scheduled "a set period of time out from the more recent of last apply or assessment" (source 26). Drift detection finds configuration drift, meaning external changes that conflict with the configuration. It does not detect state drift. It proposes changes and does not revert them on its own (source 26). Continuous validation runs check blocks and postconditions after apply, reports results, and "will not modify your infrastructure" (source 26). The page warns of false positives when a data source changed since the last run (source 26).
- CloudFormation drift detection is on demand. `detect-stack-drift` returns an ID, and `describe-stack-drift-detection-status` reports `DRIFTED` or in-sync status. `describe-stack-resource-drifts` lists each resource as MODIFIED or DELETED with expected and actual property values. The console shows a last-drift-check time that the operator must compare with the result time to avoid stale data (source 27).
- Terraform plan refreshes state from real infrastructure before it compares configuration. `-refresh=false` and `-minimal-refresh` skip some of that refresh, and the page says that skipping it can produce an incomplete plan (source 28).

Pattern: each tool compares observed state with the declared state, records the comparison with a timestamp, reports the difference, and leaves the remediation to a person. None of the three gates a traffic or migration step.

### 2.5 Data migration control

**Airbyte.** Each sync or refresh appears on a connection timeline with a job status: Succeeded, Incomplete (an error that should resolve itself), Failed (needs intervention), Cancelled, Running or Queued (source 29). Each event shows extracted records (read from the source) and loaded records (confirmed by the destination). Failed attempts retry automatically, and logs are kept per attempt (source 29). A Succeeded status means every source record reached the destination, even after retries (source 29). The page's count of extracted records can exceed loaded records after an attempt failed during extraction (source 29).

**Fivetran.** Not verified. The docs page redirected to a host that did not resolve to content in this session.

**Debezium.** The upstream monitoring page describes JMX access and per-connector metrics, and it does not define the streaming metrics (source 30). Secondary sources define `MilliSecondsBehindSource` as the lag between the timestamp of the last change event and the time the connector processes it, and they note that the timestamp uses the database server's timezone (source 31, secondary, not the upstream page). Snapshot metrics exist only while a snapshot is active or after one has run since the last start (source 31, secondary). Detection: JMX or Prometheus scraping. Gating: none.

**Datafold data diff.** Data diff compares two tables value by value, across databases, using primary key, composite key, or other supported key types. It reports row-by-row column differences, which can be exported, explored in a UI, accessed through an API and kept as history, and it can alert on discrepancies or run on a schedule (source 32). The page does not describe its comparison method beyond the key types, and it lists no limitations (source 32). Gating: none.

## 3. Readiness signals for the migration management service

Each prerequisite below is configured outside Akka. The detection method is a proposal unless a source is named. A check is ready when it passes its condition and its last result is no older than its maximum age. Each check has a maximum age because drift tools show that a one-time check goes stale (source 27, 26).

| Prerequisite | Detection method | Ready when |
|---|---|---|
| Traffic edge (load balancer, gateway) routes the capability's path to the router | Active HTTP probe of the path through the edge, with a probe body that names the capability (proposal) | The probe reaches the router and not the old system directly, within the max age |
| DNS record points to the edge, with TTL at or below the cutover window | DNS lookup from the Akka side and a TTL read (proposal) | Resolves to the expected target with TTL at or below the configured value |
| Certificate for the new endpoint is valid and not near expiry | TLS handshake with certificate parse (proposal) | Chain verifies and `notAfter` is beyond the configured threshold |
| Change-data-capture connector is running and its lag is under threshold | Connector status API and lag metric; for Debezium, the connector state and `MilliSecondsBehindSource` (proposal, source 31 for the metric definition) | State is running and lag is under the threshold the migration plan sets |
| Old-system database grant for the capture user exists | Read-only probe query as the capture user; a permission check that records what it found (proposal) | Required privileges return success; the probe writes nothing |
| Old-system write path for reverse sync exists | Probe that opens a transaction, writes a marker row and rolls back, where the old system permits it (proposal; may be refused by the old system) | Probe completes; if it cannot run, the item moves to attestation |
| Data parity for the capability meets its exit condition | Read the Specify comparison result for the capability's frozen fixtures (brief; Specify compares old and new for parity) | The exit condition from Specify passes on the current build |
| Row-level validation shows no unexplained mismatch | Read a validation-state summary in the DMS style (validated, mismatched, suspended, no primary key) from the replication tool (source 5 for the state model) | Zero mismatched or suspended rows, or each one has a recorded disposition |
| Freeze window does not cover the cutover time | Read the change calendar through its API, or an attestation if none exists (ServiceNow change calendar; no source read) | No freeze window overlaps the scheduled step |
| Rollback route flip has been exercised on the current build | Run the route flip in a staging environment and record the result (proposal) | Route flip and return both pass in the last run |
| Old system's operations owner has accepted the cutover | Attestation signed by a named person, with expiry (brief; Specify attest and signoff exist) | Attestation present and unexpired |
| Customer-owned traffic change in front of the old system is done | Attestation, plus a probe where the customer exposes one (brief: customer operations owns this) | Attestation present and unexpired; probe passes where present |
| Old-system incident response contact is named | Attestation with contact field (proposal) | Named contact present |

Detection-only checks report and do not change state on the old system. The service never writes to the old system to make a check pass.

## 4. Stage states and transitions

The stages below are for one capability. The brief names shadow, canary, cutover, rollback and decommission. This file adds the states before and after them that each product in section 2 implies.

| State | Entry | Exit |
|---|---|---|
| Not ready | Capability is registered | All readiness checks for the next step pass |
| Ready for shadow | Shadow-step checks pass (edge, CDC, grants, parity exit condition on frozen fixtures) | Shadow is enabled by a named approver |
| Shadow | Router mirrors requests; old system answers; differences logged | Parity exit conditions pass over the agreed window, or the approver moves back |
| Ready for canary | Canary-step checks pass (adds validation summary, freeze window, rollback flip exercised) | Canary is started by a named approver |
| Canary at N percent | Traffic weight set to N; analysis runs on each interval (Argo or Flagger model) | Analysis passes for the step, moves to next weight; fails, moves to rollback; inconclusive, pauses |
| Cutover | Weight reaches 100 percent; new system is primary; old system stays warm | Cutover window closes with analysis passing; or moves to rollback |
| Rollback | Traffic returned to old system, by route flip, with fenced drain where writes exist | Traffic verified on old system; the record of the failure is kept |
| Decommission ready | Cutover stable for the agreed period; no traffic to old system | Old system read-only; archive and retention checks pass |
| Retired | Archive complete; retention and legal-hold checks clear | Terminal |

Every transition records the actor, the evidence references, and the time. A transition is refused when its entry criteria are not met. The refusal is recorded too.

## 5. Dashboard contents

Each capability shows:

- Current state, the time it entered the state, and the named approver for the next transition.
- The readiness checks for the next transition, each with its result, detection method, last-run time and maximum age. Stale checks are shown as stale.
- The overall answer, "ready" or "not ready to migrate", derived from the checks for the next transition only.
- The analysis for the current traffic weight: metric, threshold, observed value, and the pass, fail or inconclusive result.
- The parity result from Specify for the capability, with the exit-condition id.
- The validation summary from the replication tool, with the count of mismatched, suspended and unvalidated rows.
- Open attestations, with their expiry and owner.
- The evidence record: each transition with actor, time, and references.
- The rollback history for the capability.

## 6. Control actions and permissions

| Action | Permitted role (proposal) | Recorded |
|---|---|---|
| Register a capability and its prerequisites | Migration lead | Actor, time, prerequisite list |
| Run a readiness check | Any member, or the scheduler | Result, detection method, time |
| Attest a customer-owned prerequisite | Old-system operations owner, named | Attestation, signer, expiry |
| Advance a transition | Approver named for that transition, after its checks pass | Actor, checks, evidence references |
| Set a traffic weight | Approver for the canary step | Old and new weight, analysis at the time |
| Pause or resume analysis | Migration lead | Reason |
| Roll back | Migration lead or the on-call owner; no approval needed to stop traffic | Reason, time, the state reached |
| Waive a check | Named owner with a reason and an expiry (Specify waive exists per brief) | Waiver, owner, expiry |

Approval mirrors Kargo's rule that the approval needs the same permission as the promotion itself and cannot be applied out-of-band (source 15). Rollback needs no approval, because stopping traffic to the new system is the safe direction. This matches the Argo Rollouts failure path, which aborts without a human step (source 11).

## 7. Audit record

Each record holds:

- Capability id, state before and after, and the transition's entry criteria with their results.
- The readiness check results used, each with the detection method, the probe input, the output, the timestamp and the maximum age.
- Attestations, with signer and expiry.
- Analysis results at the time of any traffic change.
- Specify exit-condition ids and their results, with the commit or build they ran against.
- The actor for every write, including refusals.

Records are append-only. A corrected record is a new record that references the one it corrects.

## 8. Where Akka could differ

**The spec and its exit conditions drive the gates.** The other products gate on metrics that a person selects. Specify's exit conditions are proved against a copy of the old system and carry their own evidence, so a transition can be gated on the same exit conditions that Specify conforms against. That replaces a hand-picked metric set with a parity definition.

**Parity evidence is part of the stage record.** Dual Run and DMS validation each cover one surface. The migration management service can record parity results per capability, across the fixtures Specify froze, and keep them after the old system is off, through `akka specify conditions graduate` (brief).

**The new system's side is under Akka's control.** Where traffic routing sits in front of an Akka service, the route change is an Akka operation that Specify can carry out after an approval (brief; `/akka:ship` runs organization-declared steps after a dry run). The old system's side stays detection-only, as the brief sets out.

**Attestation with expiry is a first-class check.** Drift tools show that a one-time check goes stale. Expiry on attestations and maximum ages on detected checks prevent a customer prerequisite from staying green after its state changed.

Where Akka should not claim more than the products do: none of the products in this file proves behavioral equivalence for a system it does not own. Specify's parity results cover the fixtures and comparisons it runs. They do not prove the old system's full behavior, and the record should say so.

## 9. Backlog candidates

Where each item lands uses the brief's categories. Proposals are marked as proposals. None of these describes an existing Akka feature.

**S7-01. Per-capability stage model in the migration service**
- Lands in: migration service.
- Problem: No product in section 2 combines the stages a capability passes through, from prerequisite checks to decommission, in one record.
- Proposal: Implement the states in section 4 with entry and exit criteria, and refuse any transition whose criteria fail.
- Acceptance: A transition without passing entry criteria is refused and recorded. Every state has a defined exit. Stage and transition tests cover each state.
- Depends on: none.
- Size: M.

**S7-02. Readiness-check catalogue with detection methods**
- Lands in: migration service.
- Problem: The prerequisites in the brief are not checked by any existing tool in one place.
- Proposal: Implement the checks in section 3, each with a detection method, pass condition and maximum age.
- Acceptance: Each check reports result, detection method, last-run time and staleness. The overall answer is computed from the checks for the next transition only.
- Depends on: S7-01, S7-03.
- Size: M.

**S7-03. Probe contract for external prerequisites**
- Lands in: akka/cli (discovery probe contract) or migration service.
- Problem: Specify's probes run against HTTP targets and are declared as `--kind copy`; they do not check edge, DNS, certificates or grants.
- Proposal: Define a probe contract, JSON on stdin and stdout as Specify's probe contract is, for checks against the edge, DNS, TLS, and old-system read-only queries. A probe must not write to the old system.
- Acceptance: A probe that writes is rejected at load. Probe output is stored with the check result.
- Depends on: none.
- Size: M.

**S7-04. Specify exit conditions gate the parity check**
- Lands in: akka/cli (conform and ship).
- Problem: The readiness parity check must read the same result Specify conforms against.
- Proposal: The parity check reads `conform` output for the capability's exit conditions and fails when it reports NOT_READY.
- Acceptance: A stale or NOT_READY conform result shows as not ready in the service. A READY_TO_SHIP result for the build shows as ready and names the build.
- Depends on: S7-02.
- Size: S.

**S7-05. Periodic re-check after a ready result**
- Lands in: migration service.
- Problem: A check that passed can stop passing. HCP Terraform health assessments and CloudFormation drift detection both run after the initial result (sources 26, 27).
- Proposal: Re-run checks on a schedule while a capability waits for its next transition. A failed re-check moves the status back to not ready and records the change.
- Acceptance: A failed scheduled check moves the capability to not ready, and the record names the check that failed.
- Depends on: S7-02.
- Size: S.

**S7-06. Evidence record per transition**
- Lands in: migration service.
- Problem: No product in section 2 keeps a record that ties a transition to the checks, analysis and attestations behind it.
- Proposal: Store the append-only record in section 7.
- Acceptance: Each transition references its evidence by id. Corrections are new records.
- Depends on: S7-01.
- Size: M.

**S7-07. Analysis-gated traffic steps**
- Lands in: Akka platform (route weights) with migration service (analysis).
- Problem: The traffic step has no analysis gate. Argo Rollouts and Flagger gate on metrics of a deployment. A migration step needs parity and error metrics against the old system.
- Proposal: Each canary weight runs analysis on each interval. Failure moves to rollback. An inconclusive result pauses the step, following Argo Rollouts and the Spinnaker judge (sources 11, 19).
- Acceptance: A failed analysis rolls back without a human step. An inconclusive result pauses the step. The analysis result is in the evidence record.
- Depends on: S7-01, S7-06.
- Size: L.

**S7-08. Nodata and inconclusive handling**
- Lands in: migration service.
- Problem: A metric with too little data passes by default in some tools. Argo Rollouts treats a metric without conditions as inconclusive, and the Spinnaker judge forces a score to 0 when half of metrics are Nodata (sources 11, 19).
- Proposal: A step with Nodata above a configured share pauses. It never passes on missing data.
- Acceptance: A test with half the metrics missing pauses the step and records the reason.
- Depends on: S7-07.
- Size: S.

**S7-09. Read validation states as readiness evidence**
- Lands in: migration service.
- Problem: DMS reports validation states, and no tool turns them into a readiness result.
- Proposal: Read a validation-state summary from the replication tool, and treat mismatched and suspended rows as not ready unless each has a recorded disposition. Record rows the tool cannot validate, such as those with no primary key, as a gap.
- Acceptance: A table in No primary key state appears as a named gap, not as validated.
- Depends on: S7-02.
- Size: M.

**S7-10. Rollback plan fields required before cutover**
- Lands in: akka/cli (plan).
- Problem: The brief notes that Specify's plan has a Rollback field per phase and a cutover-plan review-gate kind. The cutover gate does not yet require a tested route flip.
- Proposal: The cutover-plan gate requires the route-flip check from section 3 to have a passing result on the current build.
- Acceptance: A cutover plan with no passing route-flip result is not ready.
- Depends on: S7-02.
- Size: S.

**S7-11. Freeze-window check against a change calendar**
- Lands in: migration service.
- Problem: No product in section 2 reads a freeze window as a readiness input. ServiceNow change records hold approvals, but this file did not confirm a calendar API.
- Proposal: Read the freeze calendar through its API where one exists; otherwise use an attestation with expiry.
- Acceptance: A scheduled step that overlaps a freeze window is not ready.
- Depends on: S7-02.
- Size: S.

**S7-12. Per-capability dashboard**
- Lands in: local console (preview) and migration service (data).
- Problem: No product in section 2 shows the stage, the next-transition checks, the analysis and the parity result in one view.
- Proposal: Build the view in section 5.
- Acceptance: Each element in section 5 is present for each capability. Stale checks show as stale.
- Depends on: S7-01, S7-02, S7-06.
- Size: M.

**S7-13. Attestation with expiry for customer-owned prerequisites**
- Lands in: akka/cli (attest and signoff) with migration service.
- Problem: Specify's attest and signoff exist (brief), without an expiry or a re-check. Customer prerequisites change after they are signed.
- Proposal: Add an expiry to attestations, and a status that moves to not ready when the attestation expires.
- Acceptance: An expired attestation shows as not ready. An attestation without expiry is refused for a migration exit condition.
- Depends on: none.
- Size: S.

Total: 13 backlog items.

## 10. Sources

Each source was read in this session unless marked otherwise.

1. AWS Migration Hub availability change. https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.html. Closed to new customers November 7, 2025; AWS Transform recommended.
2. AWS Migration Hub Refactor Spaces, what is it. https://docs.aws.amazon.com/migrationhub-refactor-spaces/latest/userguide/what-is-mhub-refactor-spaces.html. Strangler-fig application, API Gateway, NLB, routing; closed to new customers. No end-of-support date given.
3. AWS Migration Hub, what is it. https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html. Migration status tracking across tools; Orchestrator and Strategy Recommendations listed.
4. AWS Transform MGN, what is it. https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html. Migration lifecycle states, replication statuses, waves, finalize cutover.
5. AWS DMS data validation. https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html. Validation states, counters, validation failures table, limitations.
6. Azure Catalyst (formerly Azure Migrate), about. https://learn.microsoft.com/en-us/azure/migrate/migrate-services-overview. Readiness assessment, dependency analysis, migration tool; Movere retired.
7. Google Cloud Migration Center overview. https://docs.cloud.google.com/migration-center/docs/migration-center-overview. Discovery, assessment, planning; no status model; cost estimation in Preview.
8. Google Cloud Dual Run overview. https://docs.cloud.google.com/mainframe-dual-run/docs/dual-run-overview. Batch and online comparison, traffic replay, staged switchover; online in preview.
9. Dual Run white paper (search snippet only, not fetched). https://services.google.com/fh/files/misc/google-cloud-dual-run-white-paper-mainframe-mod.pdf. Names a Single Output Hub component.
10. AWS Mainframe Modernization, what is it. https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html. Self-managed and managed runtime closed to new customers; refactor and replatform patterns.
11. Argo Rollouts, analysis. https://argo-rollouts.readthedocs.io/en/stable/features/analysis/. AnalysisRun gating, background and inline analysis, failure and inconclusive behavior.
12. Argo Rollouts, blue-green. https://argo-rollouts.readthedocs.io/en/stable/features/bluegreen/. Preview service, pre-promotion analysis, manual promotion, post-promotion rollback.
13. Flagger, how it works. https://docs.flagger.app/usage/how-it-works. Step weights, thresholds, webhooks, Promoted reasons, suspend.
14. Kargo documentation (landing and concepts, via search). https://kargo.io/ and https://docs.kargo.io/user-guide/how-to-guides/. Stages and promotion overview; the page read did not describe mechanics.
15. Kargo verification. https://docs.kargo.io/user-guide/how-to-guides/verification. Verification by AnalysisRun, blocking downstream, manual approval, soak time.
16. Kargo stages and promotion windows (via search and how-to index). https://docs.kargo.io/user-guide/how-to-guides/. Promotion windows listed; detail not read.
17. LaunchDarkly guarded rollouts. https://launchdarkly.com/docs/home/releases/guarded-rollouts. Sequential testing, regression definition, pause and rollback, limits.
18. Harness continuous delivery. https://www.harness.io/products/continuous-delivery. Canary, continuous verification, automatic rollback, approval stage sample.
19. Spinnaker automated canary analysis, and default judge. https://spinnaker.io/docs/guides/user/canary/judge/. Mann-Whitney U, 98 percent confidence, scoring, Pass, Marginal, Fail. The landing page https://spinnaker.io/docs/guides/user/canary/ gave the overview only.
20. Octopus Deploy releases. https://octopus.com/docs/releases. Release snapshot model; lifecycles and rollback not covered.
21. ServiceNow change types (search snippet only). https://www.servicenow.com/docs/r/xanadu/it-service-management/change-management/change-types.html. Standard, normal, emergency types.
22. ServiceNow change management (docs page returned navigation only). https://www.servicenow.com/docs/bundle/zurich-it-service-management/page/product/change-management/concept/c_ChangeManagement.html. No backout-plan content read.
23. Google SRE book, evolving SRE engagement model. https://sre.google/sre-book/evolving-sre-engagement-model/. Production readiness review, checklist, gating.
24. Backstage Soundcheck (plugin docs). https://backstage.spotify.com/docs/plugins/soundcheck. Checks, tracks, levels, certification; gating not described.
25. Backstage Soundcheck and scorecard search (search results only). https://backstage.spotify.com/blog/new-soundcheck-features-v1-30-0 and https://docs.cortex.io/scorecards/scorecard-examples. Dry-run feature; Cortex operational readiness check listed, not fetched.
26. HCP Terraform health assessments. https://developer.hashicorp.com/terraform/cloud-docs/workspaces/health. Scheduled drift detection, continuous validation, false positives, no remediation.
27. AWS CloudFormation, detect drift on an entire stack. https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/detect-drift-stack.html. On-demand drift detection, resource statuses, last-check time.
28. Terraform plan. https://developer.hashicorp.com/terraform/cli/commands/plan. Refresh behavior, refresh options, exit codes.
29. Airbyte, review sync summary. https://docs.airbyte.com/platform/cloud/managing-airbyte-cloud/review-sync-summary. Job statuses, extracted and loaded records, retries, logs.
30. Debezium monitoring (upstream). https://debezium.io/documentation/reference/stable/operations/monitoring.html. JMX access; streaming metrics not defined on this page.
31. Debezium metrics definitions (secondary sources, search snippets only). https://docs.redhat.com/ja/documentation/red_hat_build_of_debezium/2.3.4/html/debezium_user_guide/monitoring-debezium-mysql-connector-performance and https://aws.amazon.com/blogs/big-data/export-jmx-metrics-from-kafka-connectors-in-amazon-managed-streaming-for-apache-kafka-connect-with-a-custom-plugin. MilliSecondsBehindSource definition; not the upstream English page.
32. Datafold data diff. https://docs.datafold.com/data_diff/what_is_data_diff. Value-level comparison, key types, reports, alerts, scheduled checks.
33. Google Cloud Dual Run overview (current product documentation). https://docs.cloud.google.com/mainframe-dual-run/docs/dual-run-overview. Workload types; online transactions in preview; batch architecture sub-page. The cloud.google.com product page was not read.
34. IBM Z software migration. https://www.ibm.com/products/z/software-migration. Four steps; cutover and testing named generically; no parallel run described.
35. IBM Test Accelerator for Z (search snippet only, not fetched). Found through https://www.ibm.com/products/z/software-migration search results; a companion testing tool per a secondary IBM community post.
36. Rocket Software file comparison brochure (search snippet only, not fetched). https://www.rocketsoftware.com/sites/default/files/resource_files/file-comparison-brochure.pdf. Field-developed solution for migration test automation.
37. AWS blog, mainframe replatform with Rocket Software (navigation only; body truncated). https://aws.amazon.com/blogs/migration-and-modernization/mainframe-replatform-best-practices-with-rocket-software-on-aws/.
38. Kyndryl Modernize IT. https://www.kyndryl.com/us/en/services/modernize-it. Coexistence sentence quoted; other points paraphrased by the fetch tool.
39. PagerDuty Runbook Automation. https://www.pagerduty.com/platform/automation/runbook/. Role and context-based access control; audit trail of job runs; FAQ on approval workflows (sentence not returned in full).
40. Rundeck activity documentation (search snippet only, not fetched). https://docs.rundeck.com/docs/manual/08-activity.html. Execution record contents for the self-hosted product.
41. OpsLevel, Getting Started with Rubrics. https://docs.opslevel.com/docs/getting-started-with-rubrics. Rubric grid, level determination, Maturity Report.
42. Cortex, evaluate scorecards. https://docs.cortex.io/standardize/scorecards/evaluate. Evaluation window, Evaluate now, cancellation, results per rule, exemptions and Initiatives; no enforcement described.
43. Cortex, scorecards (search snippet only, not fetched). https://docs.cortex.io/standardize/scorecards. Rules read Cortex metadata or integration data.

Not verified, with the reason:

- Fivetran sync status (docs redirected to a host that did not return content).
- Rocket Software dual-run or cutover capability (no product page read; see source 36 and 37).
- Kyndryl control mechanisms (service page only; no product-level documentation read).
- IBM watsonx Code Assistant for Z cutover support (not in the IBM page read; no IBM documentation read).
- Google Dual Run product page on cloud.google.com (the documentation overview was read; the product page was not).
- AWS Refactor Spaces end-of-support date (none found in the pages read).
- Kargo audit trail (not read in a source page).
- Akka and Specify facts in sections 8 and 9 come from the brief, which states they were verified on 2026-12-07. This file did not re-check them against doc.akka.io or the repositories.
