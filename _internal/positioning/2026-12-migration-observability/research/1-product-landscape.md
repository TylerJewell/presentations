# Migration and rollout observability: how shipping products show plan, progress and status

Research file 1 for the migration observability study. Scope: the UX of migration and rollout tools, meaning what each puts on its first screen and how it shows plan, progress, health, blockers, evidence, rollback and the operator's next action. Mechanics (routing, replication, dual write) are out of scope.

## Summary

Most products show a migration as a table of units with a state column and a next-step column. The clearest example is AWS Transform MGN, whose Source servers page gives each server one lifecycle state (Not ready, Ready for testing, Test in progress, Ready for cutover, Cutover in progress, Cutover complete) and one "Next step" text. Products that gate a risky step hold it behind an explicit button: PlanetScale holds the final schema switch until a person clicks "Apply changes," and it allows a revert for 30 minutes after completion. The strongest evidence of parity comes from engineering posts, not dashboards. Stripe ran a new read path next to the old one and alerted on differences, and GitHub's Scientist publishes match, mismatch and ignored counts and stores each mismatch with its context for inspection. Percentage headlines appear in DMS (a task-level estimate that some tasks cannot produce), in MGN (replication progress per server), and in Airbnb's public account (75 percent automated in the first run, 97 percent overall), but no product in this file pairs a headline percentage with the list of what remains. Program trackers (Linear, Jira Plans, Cortex) show health and ownership well and show migration units poorly. Progressive-delivery tools show analysis results per step, and they use a Pass, Fail or Inconclusive vocabulary that maps to the migration case. Almost no product shows the age of a green result, a disposition for each ignored mismatch, or a single view that combines the stage, the next-step checks and the parity result for one capability. Those are the gaps for Specify's Ship station.

## Method and limits

- Sources read in this session are listed at the end. Where a page returned a 403 or 404, the file says so and does not fill the gap.
- Several items come from search snippets only. They are marked "snippet."
- The file cites UX descriptions in vendor docs, which describe intent. Screenshots were not visible, so screen layouts are described from text.
- Akka and Specify facts are not restated here. The brief and research file 7 cover them.

## 1. Cloud migration programs

### 1.1 AWS Migration Hub and Orchestrator

- **Availability.** Migration Hub stopped accepting new customers on November 7, 2025, and AWS names AWS Transform as its successor (source 1). Orchestrator is listed among features that "are available in AWS Transform" (source 1). Orchestrator's own docs (snippet) say it "automates the steps in your chosen workflow and displays the status of migration" and works from predefined templates (source 2).
- **First screen.** The Dashboard is the main status view. Status is shown per application, with server-level detail beneath it (snippet, source 2).
- **Plan.** Templates define the steps. Users customize the template before a run (snippet, source 2).
- **Progress.** The API reports a workflow's name, status, status message and step counts, such as completed steps (snippet, source 3).
- **Status and health.** Status reaches Migration Hub only from tools that are connected on the Tools page. The docs warn that unconnected tools send nothing (snippet, source 2).
- **Readiness, blockers, evidence, rollback.** Not described in the pages read.
- **What a person does.** Starts a workflow, and monitors status. No gate on a step was found.
- **Simple or overwhelming.** Simple per application. The closed status and the dependence on connected tools make it a poor model to copy today.

### 1.2 AWS Transform MGN (formerly Application Migration Service)

MGN has the most complete per-unit UX of the cloud tools read. The pages were read in detail.

- **First screen.** The Source servers page. Each row carries a Migration lifecycle column, a Data replication status column, an Alerts column and a Next step column (source 4).
- **Plan.** Servers are grouped into applications, and applications into waves. Bulk actions run at server, application or wave level (source 3, source 4). Templates (replication, launch, post-launch) apply to each new server, and a person can override them per server (source 3).
- **Progress.** Lifecycle states, in order: Not ready, Ready for testing, Test in progress, Ready for cutover, Cutover in progress, Cutover complete. Data replication status shows Initial sync, Healthy, Lagging, Stalled, and Disconnected (source 4).
- **Replication detail.** The Data replication status panel shows replication progress as a percentage, rescan progress, total replicated storage in GiB, lag, backlog in MiB, elapsed time and last-seen time (source 4).
- **Initial sync steps.** A list of named steps shows each one. The step that failed is marked with a red "x," and the page says the operator must fix that step before sync continues (source 4).
- **Status and health.** Color coding: blue for healthy, yellow for temporary issues such as lag or rescan, red for serious issues such as stall or lost connection. The Next actions box explains red states (source 4).
- **Readiness and blockers.** The Next step column names the action in plain text: "Complete testing and mark as 'Ready for cutover'" and "Terminate test instance; Launch cutover instance" (source 4). Readiness is the lifecycle state. No separate checklist is shown.
- **Evidence.** A test launch has a Job ID that opens the job record. Launch status reads Waiting, then Launched. The page links out to EC2 to inspect the test instance. Events go to CloudTrail (source 4).
- **Rollback.** A finalized test can be reverted to "ready for testing." A finalized cutover can be reverted to "ready for cutover." Both are in the Test and cutover menu of the server (source 4). The docs state that finalizing cutover "stops data replication, discards all replicated data," and that the agent uninstalls itself within 10 minutes (source 4). Reverting after finalize is therefore not a full undo of the replicated data.
- **What a person does.** Starts each test and each cutover launch, and marks testing as finalized. Each action is a menu item with a confirmation dialog that asks whether to terminate launched instances. The docs recommend termination, because launched instances incur charges (source 4).
- **Simple or overwhelming.** Simple at the lifecycle level: one state and one next step per server. Overwhelming in the detail. The server details view has a Migration dashboard, an Actions menu, a Replication menu, a Test and cutover menu, post-launch actions, CloudTrail events and launch history, and the same state is repeated in several places.

### 1.3 Azure Catalyst (formerly Azure Migrate)

- **Read.** The overview page only (source 6, from file 7). Assessment readiness, dependency analysis and a migration tool are listed.
- **First screen, progress, gate.** Not described in the pages read. Status UX was not verified. Marked unverified.

### 1.4 Google Cloud Migration Center

- **Read.** The overview and a search result (source 7, snippet).
- **Plan and assess.** Discovery, assessment (TCO, dependency identification) and planning, which includes grouping workloads into waves (source 7, snippet).
- **Progress and status.** The overview documents no status or stage model for an asset or a migration. Wave status screens were found only in the separate Migrate to Compute Engine tool (snippet, source 8). In that tool, a Waves screen shows each wave's phase in a "Last Job" column, refreshes every five seconds, and links to per-job logs (snippet, source 8).
- **Simple or overwhelming.** The planning view is simple. No migration-execution status view was verified for Migration Center itself.

### 1.5 AWS DMS

DMS is the best-documented database migration console in this group.

- **First screen.** The task list. Each task has a status: Creating, Ready, Starting, Running, Running with errors, Stopped, Failed, Error, and others (source 9).
- **Progress.** A task status bar estimates progress. The docs say its quality depends on table statistics, and that for a task with one table and no row estimate, DMS "is unable to provide any kind of percentage complete estimate" (source 9). The docs advise checking the task state and rows loaded instead.
- **Per-table state.** Table states during a task: Before load, Full load, Table completed, Table cancelled, Table error, and Table does not exist. The Table statistics tab shows inserts, deletes and updates per table (source 9).
- **Validation.** Row validation states (Not enabled, Pending records, Mismatched records, Suspended records, No primary key, Validated, Pending revalidation). Validation counters and a validation failures table (source 10, read in file 7).
- **Health.** Latency metrics split into source-side and target-side. The docs tell the operator which side to check first: "if the CDCLatencySource value is nearly the same as the CDCLatencyTarget value, you should first check the source side" (source 9). This is a UX rule for the reader: a metric pair with a decision attached.
- **Evidence and logs.** CloudWatch logs. Context logging writes the connection, SQL statements and stream position each three minutes (source 9). Logs older than 10 days are deleted (source 9).
- **Rollback and gate.** None. DMS reports. The operator decides.
- **Simple or overwhelming.** Simple per task. The metric and log surface is large, and the docs themselves warn about log storage filling up the instance.

## 2. Database and online schema change consoles

### 2.1 PlanetScale deploy requests

- **First screen.** A deploy request, with per-shard progress for sharded keyspaces (snippet, source 11).
- **Plan.** The deploy request is the plan. Approved requests enter a serial queue and apply in queue order (snippet, source 12).
- **Progress and states.** The API lists states including queued, in progress, pending cutover, in progress cutover, complete and complete with error (snippet, source 13). A deploy can stay "in progress" while some tables fail and others copy. A retry restarts only the failed tables (snippet, source 13).
- **Gated deployment.** The gated deployment track each shard and hold the final switch until every shard is ready (source 14).
  - By default a deployment auto-completes once it is ready. Clearing the "Auto-apply" checkbox holds it (source 14).
  - With the hold on, the deployment stages all changes and keeps syncing ongoing data changes in the background. It waits for "Apply changes" (source 14).
  - The article's example is a multi-day ALTER job finished over a weekend and applied the following Monday (source 14).
- **Rollback.** Before completion the deployment can be cancelled. After completion the operator can revert to the previous schema, keeping data written in the interim, within a 30-minute window that starts at completion. Holding the cutover lets the operator choose when that window opens (source 14).
- **Evidence and events.** Webhooks: `deploy_request.in_progress` and `deploy_request.schema_applied` (snippet, source 15).
- **What a person does.** Reviews and approves the request, watches progress, and clicks Apply. The revert decision falls within 30 minutes.
- **Simple or overwhelming.** Simple. The hold-and-apply step is the single human decision, and its consequence (the revert window) is stated next to the button. The per-shard view is not documented with a screenshot in the pages read.

### 2.2 gh-ost (GitHub online schema change)

- **First screen.** A status line the operator requests over a socket or TCP port.
- **Progress.** The status line reports rows copied against the total (example: "Copy: 0/2915 0.0%"), applied events, backlog, elapsed time split into total and copy time, binlog position, replication lag and heartbeat lag, and the current State. ETA appears, and while no rows have copied it reads "ETA: N/A" (source 16).
- **State vocabulary.** The state names the reason for a pause, for example "throttled, flag-file" or "throttled, commanded by user" (source 16).
- **Operator controls.** `throttle`, `no-throttle`, `postpone-cut-over-flag-file=<path>`, `unpostpone`, `panic`, and tuning commands that return the current value when given "?" (source 16).
- **Cut-over.** The operator can postpone cut-over and resume it. The page does not state what cut-over waits for (source 16).
- **Simple or overwhelming.** Simple status text. Overwhelming to a non-operator: about 15 fields and tuning knobs. Its ETA handling is a good pattern: it shows "N/A" until the rate can be estimated.

### 2.3 AWS DMS and Datafold

Covered above under DMS. Datafold's data diff reports row-by-row column differences, exports them, keeps history, and alerts on discrepancies or runs on a schedule (source 17, from file 7). It has no gate.

## 3. Progressive delivery and release control

The UX of these tools was read through docs and snippets. Their mechanics were covered in file 7.

### 3.1 Argo Rollouts

- **First screen.** The dashboard is started with `kubectl argo rollouts dashboard`, serves on port 3100 by default, and is started from the kubectl plugin (source 18). A search result describes its contents as steps (set weight or pause), the current traffic split and revision details, with sections for steps, summary, containers and revisions (snippet, source 19).
- **Plan.** The Rollout spec's steps. The UI shows each step in order (snippet).
- **Progress.** The current step and weight. A "Promote Full" option advances the remaining steps at once (snippet).
- **Evidence.** AnalysisRun objects. One snippet reports a dashboard bug in which an AnalysisRun cannot be opened from the UI, so the CLI is needed for failure detail (snippet, source 19).
- **Rollback.** The dashboard can roll back to the previous stable revision (snippet, source 19).
- **Simple or overwhelming.** Simple per step. The failure detail sits in the CLI.

### 3.2 Kargo (stage verification)

- **First screen.** Stages per environment, each with a Verifications tab (source 20). The page includes a screenshot whose contents are not described in text.
- **States.** A stage enters "Verifying" after a successful promotion, and other promotions to that stage wait (source 20). A failed run shows a status message, for example "assessed Failed due to failed (1) > failureLimit (0)" (source 20).
- **Verified.** Freight is marked verified in that stage and becomes eligible for downstream promotion (source 20).
- **Manual approval.** Bypasses verification and the rest of the pipeline. The page does not describe its screen (source 20).
- **Soak time.** Promotions wait until the soak time passes. The page gives no visible indicator for the countdown (source 20).
- **Simple or overwhelming.** The verification model is simple: pass, fail, blocked downstream. The soak countdown is not shown in the pages read.

### 3.3 Flagger, Harness, Spinnaker, LaunchDarkly guarded rollouts

Mechanics and thresholds are in file 7. The UX evidence in this session is limited.

- **LaunchDarkly guarded rollouts.** Monitors metrics attached to a flag and pauses and notifies, or rolls back when automatic rollback is on (source 21, from file 7). The page's limits are the ones that matter for a UX: only attached metrics are monitored, and early steps have too little data to read (source 21).
- **Spinnaker judge.** Outcomes are Pass, Marginal and Fail, and a score is forced to 0 when half of metrics are Nodata (source 22, from file 7). The Marginal state is a third outcome that a reader must interpret.
- **Harness.** Continuous verification compares each canary to its baseline, and an approval stage can require a ServiceNow change request (source 23, from file 7). The approval configuration and the screen are not described.

### 3.4 LaunchDarkly migration flags

- **Stages.** Two, four or six stages. Off, Dual write, Shadow, Live, Rampdown and Complete. Each stage states which system is read, written and authoritative (source 24). Example: in Shadow, both systems run and "the old system's result is what's returned" (source 24, snippet for the table).
- **Progress.** A percentage rollout within a stage. The guide's example moves a two-stage migration by 10 percent each hour (source 25).
- **Evidence.** The guide says consistency, errors and latency appear under "Migration insights" on the Targeting tab (snippet). The page read did not describe what that view looks like. Marked unverified for layout.
- **Rollback.** Change the flag to an earlier stage "with few or no consequences" (source 25). The unleash guide (below) states a rollback time of "seconds" for its own flag design (source 26).
- **Simple or overwhelming.** The stage list is simple and readable. The page does not describe the progress UI.

## 4. Parity and shadow comparison

### 4.1 GitHub Scientist

- **What it publishes.** Each experiment result reports whether it matched, mismatched or was ignored, the two observations, any context, and durations. A mismatch increments a counter and is stored with its context, both values and execution order (source 27).
- **Inspection.** Mismatch graphs feed from the published data. An engineer examines individual mismatches to find why the paths differ. The post says the usual cause is a bug or missing legacy behavior in the new code, but the legacy code or the data can also be at fault. The experiment runs again "until there are no more mismatches between the two code paths" (source 27).
- **Known differences.** Mismatches can be ignored while the rewrite is in progress. The page does not describe how that is recorded (source 27).
- **Switch decision.** "Production data is the only true test" of correctness. When engineers can "conclude with reasonable confidence" that the paths match, the experiment is disabled and the candidate replaces the original (source 27).
- **UX.** No dashboard is described. Metrics go to the team's metrics system.
- **Simple or overwhelming.** Simple to read: one counter for mismatches and one stored record per mismatch. Ignored mismatches leave no visible disposition in the page.

### 4.2 Stripe online migration

- **Phases and progress.** Lazy copy: data moves when touched. Duplicate writes ramp "keeping a careful eye on operational metrics." Backfill progress is checked by an offline job that lists records still needing copies (source 28).
- **Verification before a step.** Before reads switch, both stores are compared with Scientist. A difference "raise[s] an error alerting our engineers." Old write paths are made to fail loudly so leftover callers show up (source 28).
- **Rollback.** The post does not describe a revert procedure. The old store stays until the removal phase (source 28).
- **UX.** No dashboard is described. The post names phases and alerts only.
- **Simple or overwhelming.** The phase sequence is the clearest part of the post. The post describes engineers, not a screen.

### 4.3 Uber ledger migration (snippet only)

- Shadow validation compared the old system's responses with the new store's responses. The team added offline validation against a data dump because live shadow validation "can't give strong guarantees about rarely-accessed historical data" (snippet, source 29). The fetch of the post returned 404, so this is from the search result alone.

### 4.4 Uber M3DB upgrade (snippet)

- A shadow cluster ran on the old version for weeks to set baselines for CPU, memory and latency, then was upgraded and measured against those baselines (snippet, source 30). The baseline-then-compare pattern is a UX pattern: the reader sees a fixed reference, not a moving one.

## 5. Large in-house migrations with published trackers

Published UX detail is sparse. Most sources describe practice, not screens.

### 5.1 LinkedIn cross-team migration (Jira-based)

- **Tracker.** Jira. The team tracked 600+ requirements and partner dependencies, with dashboards that showed status per use case. The dashboards let the team see which use cases needed its own action, which waited on partner teams, which had recent updates, and which were complete (source 31).
- **Blockers.** Surfaced through the tracking itself and regular status meetings. The authors say that good tracking "surfaces risks early on" (source 31).
- **Simple or overwhelming.** The post favors the per-use-case status buckets. It names no status values and no per-team view.

### 5.2 Airbnb Enzyme-to-RTL test migration (secondary sources)

- The original Airbnb post, and the Medium copy, could not be fetched (HTTP 403). The figures below come from search summaries of the Airbnb post (snippet, source 32).
- 75 percent of target files automated in the first bulk run of about four hours. 97 percent automated overall, with the remainder handled by hand over about a week (snippet, sources 32, 33).
- No dashboard is described in the summaries read. The fact that matters for UX is that the last few percent took as long as the rest of the file set. A headline percentage hides that.

### 5.3 Spotify platform migrations

- **Recommendations.** "Use data and trend graphs to give projections." Metrics and dashboards "will communicate the progress and impact." Delineate the definition of done. Keep the roadmap current. Hold "regular checkpoints during the quarter" to measure speed against goals (source 34).
- **Lagging work.** The post suggests spike weeks, adding engineers, and moving the work to the platform team (source 34).
- **Gap.** The post names no per-service view and no tool (source 34).

### 5.4 Cortex migration scorecards (vendor docs)

- **Migration view.** The Bird's Eye report shows entity scores for a migration scorecard as a heat map. The engineering homepage shows each engineer's failing rules, overdue action items and initiative tasks (source 35).
- **Health and blockers.** Failing scorecard rules appear as attention items and can notify Slack, Teams or email. Blockers are not labeled; the closest signals are failing rules and overdue items (source 35).
- **Ownership.** Owned entities, individual action items, and Initiatives that assign remediation with deadlines (source 35).
- **Simple or overwhelming.** The heat map is simple at a glance and has no counts or percentages. The personal homepage combines several work types.

### 5.5 Shopify, Dropbox, Slack, Stripe, GitHub, Uber, Airbnb

- No Shopify, Dropbox or Slack migration tracker was found. The Shopify search returned a Sourcegraph interview naming a deprecated scoring tool "Wedge" for componentization (snippet, source 36). The details were not read.
- Stripe and GitHub are covered in sections 4.1 and 4.2. Uber is covered in 4.3 and 4.4 from snippets.

## 6. Program views for tracking migrations by hand

### 6.1 Linear project and initiative updates

- **First screen.** The latest update sits on the Project Overview or Initiative Overview page, and earlier updates are under an Updates tab (snippet, source 37).
- **Health.** Each update sets one of three health indicators: On track, At risk, Off track (snippet, source 37).
- **Progress.** A percentage-complete field was not confirmed in the pages found. The Linear docs page returned 404 on fetch.
- **Simple or overwhelming.** The three-state health with a dated written update is simple. Blockers are free text in the update.

### 6.2 Jira Plans (Advanced Roadmaps)

- **Read.** The overview page (source 38).
- **Dependencies.** Plans "show potential blockers, including ones outside the plan," and the page says to take all dependencies into account (source 38).
- **Scenarios.** A person can compare alternative plans before applying changes to work items (source 38).
- **Progress.** The page does not describe a progress bar or a completion view. Marked unverified.

### 6.3 GitHub Projects roadmaps

- The roadmap page returned 404 on fetch. Not verified.

### 6.4 Status pages

- Not read in this session. Not verified.

## 7. Pattern table

| Pattern | Products that use it | Evidence it works | Evidence it fails or is missing |
|---|---|---|---|
| Single headline percentage | DMS task bar (with an explicit "cannot estimate" case); MGN replication progress per server; Airbnb (public figures) | DMS states when no estimate is possible; MGN gives the percent beside the time left and a stall flag | Airbnb's final 3 percent took about a week; the percent alone hides the remainder. DMS warns the estimate depends on table statistics |
| Per-unit lifecycle state with one next step | MGN (lifecycle and Next step columns); PlanetScale (deploy request states); Kargo (stage phases) | MGN: one state and one plain-text next action per row | Not measured. MGN's server details view repeats the state in several places |
| Stage lanes per unit | MGN lifecycle; LaunchDarkly stages (Off to Complete); Flagger Promoted reasons | LaunchDarkly stage table states reads, writes and authority per stage | No product shows many units across lanes in one view in the pages read |
| Timeline of progress | Spotify (trend graphs, checkpoints); Linear (dated updates); Jira Plans (timeline) | Spotify recommends projections from trend data | Jira Plans page does not describe the timeline layout |
| Burn-up of units migrated | Spotify (recommended, not shown); Cortex heat map (not a burn-up) | Spotify reports the approach; no product page read showed the chart | Not verified in any product read |
| Go/no-go hold before a step | PlanetScale (Auto-apply off, Apply changes); MGN (Finalize cutover, Mark as Ready for cutover) | Holding a deployment lets the operator choose the revert window's start | MGN finalize discards replicated data, so the hold does not undo it |
| Checklist of checks with status | Cortex scorecards (pass/fail per rule per entity); OpsLevel rubric (file 7); Backstage Soundcheck (file 7) | Cortex flags failing rules and sends notifications | No check shows its age, and none is a migration gate |
| Mismatch rate or count | Scientist (match, mismatch, ignored counters); LaunchDarkly migration insights (layout not read); Google Dual Run (batch and online comparison, file 7) | Scientist shows the loop: inspect, fix, rerun until no mismatches | Ignored mismatches have no visible disposition |
| Parity against a fixed baseline | Uber M3DB shadow cluster (baseline then compare); Scientist control and candidate | Uber reports a fixed reference for comparison | Not a UI view in the sources read |
| Blockers list | Linear update health with a written update; Cortex failing rules and overdue action items; LinkedIn per-use-case buckets | LinkedIn: buckets that say which items need the team's own action | Blockers are free text in Linear and Jira. No product in the pages read has a typed blocker with an owner |
| Single rollback control | LaunchDarkly (turn the flag off, seconds); Argo Rollouts (promote or abort); MGN (revert, in a menu) | LaunchDarkly names a flag change as the rollback step | MGN revert is one of several menu items with a confirmation dialog |
| Stalled or healthy color state | MGN (blue, yellow, red, plus the failing step marked with a red x) | MGN pairs each color with the next action in plain text | Not measured |
| Status string with reason | gh-ost ("throttled, commanded by user"); Kargo ("failureLimit (0)") | The reason is shown next to the state | Not measured |
| Stale-data timestamp | CloudFormation drift (file 7); MGN "Last seen" | CloudFormation shows last-check time, and the docs warn operators to compare it | Few migration views show the age of a green result |

## 8. Gaps: patterns no product does well

Each gap lists the evidence. Each is a candidate for a Specify design. None of these is an existing Akka feature.

**Gap 1. A green result shows its age.** A passing check that is hours old looks the same as one from a minute ago in every product read. CloudFormation shows the last-check time and warns that the operator must compare it (source 39, from file 7). MGN shows "Last seen" for the agent but not for the readiness state. Scientist publishes counts with no time window. The gap is a per-check age with a maximum age.

**Gap 2. Ignored mismatches have a disposition.** Scientist lets a team ignore a known difference, and the page does not say how that is recorded (source 27). Uber validated a rarely accessed data path offline because live shadow validation "can't give strong guarantees" (snippet, source 29). The gap is an ignored mismatch with a named reason, an owner and an expiry, visible next to the count.

**Gap 3. The remainder is shown with the percentage.** Airbnb reported 75 then 97 percent, and the last segment was manual for about a week (snippet, sources 32, 33). No product read shows the remaining units by name next to the headline.

**Gap 4. A parity result gates a traffic step.** Scientist and Stripe compare old and new before a switch, but the comparison is a human judgment (source 27, source 28). Argo Rollouts and Flagger gate on metrics of one deployment (file 7). No product read connects a comparison result to the step that moves traffic.

**Gap 5. A blocker has an owner and a state.** Linear and Jira hold blockers as text or as dependency links (source 37, source 38). Cortex flags failing rules to the entity owner (source 35). No product read holds a typed blocker that a named person must clear, with a state that updates when the blocker clears.

**Gap 6. The first screen answers "what is next, and is it safe."** MGN's Next step column answers the first half. The second half, whether the next step is safe to take, is spread across lifecycle, replication status and alerts. Kargo's verification and PlanetScale's hold each answer one of the two. No product read answers both on one line.

**Gap 7. Program trackers and execution views are separate.** Linear, Jira and Cortex show ownership and health. MGN, DMS and gh-ost show execution. A migration owner has to read both. No product read puts a migration unit's execution state and its program health in one row.

**Gap 8. Rollback is stated before the step.** PlanetScale states its revert window next to the Apply button (source 14). MGN states that finalize discards data, but its revert appears later, in a menu (source 4). No product read states, before a step, what each rollback option will cost.

## Design implications

1. **The first screen is one row per capability, with a lifecycle state and one next-step sentence.** MGN's Source servers page is the clearest model (source 4). Each row carries one state from a fixed list, the time it entered that state, and the next action in plain text.
2. **Show the remainder, not only the percentage.** The Ship station shows the count of units not yet ready and names the ones blocking the next step. Airbnb's 75 and 97 percent figures show that the last segment can take as long as the rest (sources 32, 33).
3. **Every green result carries its check time and a maximum age.** A result older than its maximum age shows as stale, not as green. CloudFormation's last-check time and the MGN "Last seen" field are the precedent (sources 39, 4).
4. **Ignored mismatches are counted and listed.** The mismatch view shows matched, mismatched and ignored counts, as Scientist does (source 27). Each ignored item carries a reason, an owner and an expiry. No product read records the disposition.
5. **Hold the irreversible step behind one explicit action, and state the revert window beside it.** PlanetScale's Apply changes with a 30-minute revert window is the pattern (source 14). MGN's finalize, which discards replicated data, takes the same treatment.
6. **Show "not estimable" instead of a blank or a guess.** DMS states when it cannot estimate progress (source 9). gh-ost shows "ETA: N/A" until the rate is known (source 16). The Ship station uses the same rule for any estimate.
7. **Use a three-state health vocabulary that matches the decision.** Linear uses On track, At risk and Off track (source 37). Spinnaker adds Marginal (source 22). Use Pass, Fail and Inconclusive for analysis, and treat Inconclusive as a pause, not a pass (file 7, Argo Rollouts behavior). Do not add a fourth state to the first screen.
8. **Stall and failure color states carry the next action beside them.** MGN pairs blue, yellow and red with the Next actions box and marks the failing step with a red x (source 4). Specify's failing exit conditions count as one summary row (brief), and that row names the failing exit condition.
9. **Rollback is one named control, in the place the person is already looking.** LaunchDarkly's flag change is a single step that returns traffic in seconds (source 26). MGN's revert sits in a menu of six actions (source 4). Proposal: Specify puts "Roll back" on the capability row, with its reason field, and does not place it in a menu.
10. **Show the baseline next to the new value.** Uber's shadow baseline and Scientist's control value are both fixed references (sources 30, 27). The parity panel shows the old system's value and the new system's value on one line, with the exit condition id.
11. **Put the trend next to the count.** Spotify recommends trend graphs with projections (source 34). A burn-up of capabilities that have reached each state, with the date of the last change, gives the trend without a separate report.
12. **Keep the detail one click deep.** MGN's server details view has eight tabs and menus (source 4). DMS's table states and log details are useful but large (source 9). The first screen shows the state and the next action; the evidence record is the second screen.
13. **Typed blockers with an owner.** A blocker is a row with an owner, a state (open, cleared) and a date. Linear's free-text update and Jira's dependency links are the nearest precedent, and neither types the blocker (sources 37, 38).
14. **Do not show a progress percentage without its unit.** Every percentage names its unit: units ready out of units in scope, or replicated bytes out of total bytes. DMS and MGN name what they count (sources 9, 4).
15. **Use one vocabulary across the console.** Lifecycle names, health names and rollback names come from one list in Specify. The product names used by the sources (Cutover complete, Ready for testing, Applied, Verifying) are for reference only; Specify uses its own terms.

## Sources

1. AWS Migration Hub availability change. https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.html. Read in file 7. Closed to new customers November 7, 2025; AWS Transform named.
2. AWS Migration Hub Orchestrator, how it works and tracking (search result snippets). https://docs.aws.amazon.com/migrationhub-orchestrator/latest/userguide/how-mho-works.md and https://docs.aws.amazon.com/migrationhub/latest/ug/migrate-wt-track.html. Snippet only. Dashboard per application; templates; tool connection required.
3. AWS Migration Hub Orchestrator API GetWorkflow and MigrationWorkflowSummary (snippet). https://docs.aws.amazon.com/migrationhub-orchestrator/latest/APIReference/API_GetWorkflow.md. Snippet only. Status and step counts.
4. AWS Transform MGN, what is it. https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html. Read in this session. Template model; applications and waves; terminology for finalize cutover, initial sync, test and cutover instances.
5. AWS Transform MGN, migration dashboard. https://docs.aws.amazon.com/mgn/latest/ug/migration-dashboard.html. Read in this session. Lifecycle states and their meaning; data replication panel; Next step column; Actions, Replication, and Test and cutover menus; revert options; color states; post-launch actions. Also cited for "Last seen" and revert dialogs.
6. Azure Catalyst (formerly Azure Migrate), about. https://learn.microsoft.com/en-us/azure/migrate/migrate-services-overview. Read in file 7. No status UX verified.
7. Google Cloud Migration Center overview. https://docs.cloud.google.com/migration-center/docs/migration-center-overview. Read in file 7. Discovery, assessment, planning. No status model.
8. Migrate to Compute Engine, monitoring waves, runbooks and jobs (v4.10 and v4.2 docs, search snippet). https://cloud.google.com/migrate/compute-engine/docs/4.10/how-to/organizing-migrations/monitoring-waves-runbooks-jobs. Snippet only. This is a separate product from Migration Center.
9. AWS DMS, monitoring tasks. https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Monitoring.html. Read in this session. Task status list; task status bar and its estimate limits; table states; table statistics tab; CloudWatch metrics for CDC latency; context logging; log retention.
10. AWS DMS data validation (state model). https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html. Read in file 7.
11. PlanetScale deploy requests (feature page; search snippet). https://planetscale.com/features/deploy-requests. Snippet only. Per-shard progress.
12. PlanetScale deploy requests best practices (search snippet). https://planetscale.com/docs/vitess/best-practices. Snippet only. Serial deploy queue.
13. PlanetScale deploy request CLI and get-deployment API (search snippet). https://planetscale.com/docs/cli/deploy-request and https://planetscale.com/docs/api/reference/get_deployment. Snippet only. States; partial failure and retry of failed tables.
14. PlanetScale, gated deployments. https://planetscale.com/blog/gated-deployments-addressing-the-complexity-of-schema-deployments-at-scale. Read in this session. Auto-apply, hold, Apply changes, per-shard tracking, 30-minute revert window, cancellation.
15. PlanetScale webhook events (search snippet). https://planetscale.com/docs/api/webhook-events.md. Snippet only. deploy_request.in_progress and deploy_request.schema_applied.
16. gh-ost interactive commands. https://github.com/github/gh-ost/blob/master/doc/interactive-commands.md. Read in this session. Status line contents; State values; throttle and postpone commands; "?" for current values.
17. Datafold data diff. https://docs.datafold.com/data_diff/what_is_data_diff. Read in file 7.
18. kubectl argo rollouts dashboard (CLI reference). https://argo-rollouts.readthedocs.io/en/latest/generated/kubectl-argo-rollouts/kubectl-argo-rollouts_dashboard/. Read in this session. Port 3100; root path; the page does not describe dashboard features.
19. Argo Rollouts dashboard and canary UI (search snippets, including a kodekloud demo page). https://notes.kodekloud.com/docs/Prep-Course-Certified-Cloud-Native-Platform-Engineering-CNPE/GitOps-and-Continuous-Delivery/Demo-Progressive-Delivery-with-Argo-Rollouts/page. Snippet only; third-party course notes. Steps, traffic split, Promote Full, the AnalysisRun-click bug.
20. Kargo verification. https://docs.kargo.io/user-guide/how-to-guides/verification. Read in this session. Verifying phase, Verifications tab, failure message, manual approval, soak time with no visible countdown noted.
21. LaunchDarkly guarded rollouts. https://launchdarkly.com/docs/home/releases/guarded-rollouts. Read in file 7.
22. Spinnaker canary judge. https://spinnaker.io/docs/guides/user/canary/judge/. Read in file 7.
23. Harness continuous delivery. https://www.harness.io/products/continuous-delivery. Read in file 7.
24. LaunchDarkly migration flags, stages (guide and SDK table). https://launchdarkly.com/docs/guides/flags/migrations and https://launchdarkly.com/docs/sdk/features/migrations. The guide URL returned 404 on fetch; the stage table in this section comes from the search snippet of the SDK migrations page and an earlier fetch of the migrations guide. Stage names; reads, writes and authority per stage.
25. LaunchDarkly migrations guide (fetched). https://launchdarkly.com/docs/guides/flags/migrations. Read in this session. Percentage rollout per stage; rollback to a previous stage; the Migration insights reference. The Migration insights layout was not described.
26. Unleash, feature flags for migrations. https://docs.getunleash.io/guides/feature-flags-for-migrations.md. Read in this session. Per-flag state; parallel-run mismatch counts as an impact metric; rollback by turning the flag off; stages of ramp with bake time.
27. GitHub Scientist. https://blog.github.com/developer-skills/application-development/scientist/ (redirect from github.blog/engineering/infrastructure/scientist/). Read in this session. Publish hook; match, mismatch and ignored; mismatch counters and storage; inspection loop; known differences; switch decision.
28. Stripe, online migrations at scale. https://stripe.com/blog/online-migrations. Read in this session. Lazy copy; duplicate-write ramp; offline backfill job; Scientist comparison before read switch; loud failure for old write paths. No dashboard described.
29. Uber, migrating a trillion ledger entries from DynamoDB to LedgerStore (search snippet; fetch returned 404). https://eng.uber.com/en-FR/blog/migrating-from-dynamodb-to-ledgerstore/. Snippet only. Shadow validation; offline validation against a data dump.
30. Uber, upgrading M3DB (search snippet). https://www.uber.com/blog/upgrading-m3db. Snippet only. Shadow cluster baselines; comparison after upgrade.
31. LinkedIn, Migration madness: how to navigate the chaos of large cross-team initiatives. https://www.linkedin.com/blog/engineering/developer-experience-productivity/migration-madness-how-to-navigate-the-chaos-of-large-cross-team. Read in this session. Jira dashboards per use case; status meetings; risks surfaced early. The original engineering.linkedin.com URL redirects to this page.
32. Airbnb Tech, large-scale test migration with LLMs (search snippet). https://airbnb.tech/?p=366. Snippet only. First bulk run automated 75 percent of target files in about four hours. The Medium copy returned 403.
33. BuildBetter summary of the Airbnb migration (search snippet). https://blog.buildbetter.ai/how-airbnb-used-llms-to-migrate-3500-test-files/. Snippet only. 97 percent automated; remaining files by hand over about a week. Secondary source.
34. Spotify Engineering, strategies and tools for performing migrations on Platform. https://engineering.atspotify.com/2022/11/strategies-and-tools-for-performing-migrations-on-platform. Read in this session. Trend graphs, checkpoints, definition of done, lagging work, stakeholder visibility. No per-service view or tool named.
35. Cortex, migrations in action. https://docs.cortex.io/solutions/migrations/in-action. Read in this session. Engineering homepage; scorecard failing rules; notifications; Bird's Eye heat map; Initiatives with deadlines. No counts or percentages.
36. Sourcegraph podcast on Shopify monolith decomposition (search snippet). https://sourcegraph.com/podcast/refactoring-shopify-codebase-kirsten-westeinde. Snippet only. Names the deprecated Wedge scoring tool.
37. Linear, initiative and project updates (search snippet). https://linear.app/docs/initiative-and-project-updates. Snippet only. On track, At risk, Off track; latest update on the overview; Updates tab. The linear.app/docs/project-updates page returned 404 on fetch.
38. Atlassian, what is Advanced Roadmaps (Jira Plans). https://support.atlassian.com/jira-software-cloud/docs/what-is-advanced-roadmaps/. Read in this session. Dependencies, scenarios, timelines from capacity. No progress bars described.
39. AWS CloudFormation, detect drift on an entire stack. https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/detect-drift-stack.html. Read in file 7.

Not read or not verified:
- GitHub Projects roadmap page (returned 404 on fetch). Not verified.
- Linear project updates docs page (returned 404 on fetch). Linear progress percentage not verified.
- Airbnb Medium post (returned 403). Figures come from secondary snippets.
- LaunchDarkly migration flag page under /home/flags/ (returned 404). Migration insights layout not verified.
- Flagger, Harness and Spinnaker UX screens: not read beyond file 7.
- Fivetran sync UX: not verified in file 7 either.
- Statsig, Split, Vitess online DDL UI, Dropbox, Slack, GitHub migration trackers: not found in this session.
- Status pages (Statuspage and similar): not read.
