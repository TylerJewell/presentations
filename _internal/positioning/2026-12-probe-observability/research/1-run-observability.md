# Run observability: watching long parallel runs, and after they finish

Research for the Discover station's probe runs. Scope: observing runs while they happen and after they end.
Plan context: `concepts.md` and `build-plan.md` in the parent `research` folder. Nothing below repeats the
plan's waterfall, per-probe bars, counters, signals, event log, stop controls, thoughts, bottom bar, `events.jsonl`,
passive cache, answers, board or replay.

## How to read this note

- Each capability names a product, a source URL and the date the source was read (2026-12-07).
- "Fetched" means the page was read in full. "Snippet" means only search-result text was read. The source
  line says which.
- Sources older than 2024 are flagged. None were found for the claims below; the oldest is the Airflow UI
  page, which is undated and marked as the stable version.
- Value and size use the brief's scale: value high, medium or low to a person running discovery; size S, M or L.
- Where a product's documentation was not reachable, the note says so and does not fill the gap.

## Coverage gaps

- Braintrust docs: redirect followed to docs.braintrust.dev, then not read. Not covered.
- Nx Cloud: the cited feature page returned 404. Not covered.
- Develocity: the docs home redirected to docs.develocity.ai and the fetched text was marketing-level. Build
  comparison and predictive test selection come from the glossary and admin pages in search snippets.
- OpenTelemetry GenAI: the opentelemetry.io pages have moved to the `semantic-conventions-genai` repository. Attribute
  names below come from vendor pages and the OpenTelemetry attributes registry as quoted in search snippets. They
  must be checked against the repository before any build.
- GitHub Actions: search returned only re-run documentation. No job-duration history or flaky-job feature was found.
- Claude Research (claude.ai): no official description of the in-chat progress view was found. The progress view
  described below belongs to Claude Code's `/deep-research` command, a different product.
- Gemini and OpenAI deep research: described from help pages and launch posts in search snippets, not from full
  fetches of the current UI.

---

## Part 1: What the products do

### 1.1 Temporal (workflow orchestration)

**Event history and views.** The Web UI shows an event history with Timeline, All, Compact and JSON views.
The page lists about 40 event types. Each execution shows start, close, duration, Run ID and task queue.
A full history can be downloaded as JSON or imported into a local development server.
Source: https://docs.temporal.io/web-ui (fetched 2026-12-07).

**Pending activities.** A summary lists recently active and pending activity executions, with a tab for details.
Source: https://docs.temporal.io/web-ui (fetched 2026-12-07).

**Task Failures saved view.** The UI lists running workflows with a workflow-task failure. A workflow is flagged
after five consecutive task failures or timeouts by default. The flag clears when a task succeeds. The threshold
is set through dynamic config.
Source: https://docs.temporal.io/web-ui (fetched 2026-12-07).

**Heartbeats and timeouts.** A heartbeat is a progress ping from the worker. The heartbeat timeout is the largest
allowed gap between pings. A missed heartbeat fails the attempt, and the retry policy then applies. The timeout is
capped at the start-to-close timeout. A heartbeat can carry a progress payload, and the next attempt can read it to
resume from a checkpoint. Temporal does not stop the running code when an attempt times out. The old attempt keeps
its task slot, and its late results are discarded. Retries can therefore overlap with the old attempt.
Source: https://docs.temporal.io/encyclopedia/detecting-activity-failures (fetched 2026-12-07).

**Schedule-to-start timeout.** This limits how long a task can wait in a queue for a worker. Temporal recommends
monitoring the `temporal_activity_schedule_to_start_latency` metric for worker shortage.
Source: https://docs.temporal.io/encyclopedia/detecting-activity-failures (fetched 2026-12-07).

**Search and saved views.** Workflows can be filtered by status, ID, type, time, and custom search attributes.
Saved views are kept in the browser, up to 20, and can be shared as a URL.
Source: https://docs.temporal.io/web-ui (fetched 2026-12-07).

### 1.2 Dagster (data orchestration)

**Freshness policies.** A freshness policy sets a time window after which an asset is stale. It can set a
warn window and a fail window. Freshness policies are imported from a preview module, so the API may change.
Source: https://dagster.io/docs/concepts/assets/software-defined-assets (fetched redirect, page text
covered code versions only); freshness detail from search snippet of https://docs.dagster.io/guides/labs/freshness
and https://docs.dagster.io/examples/best-practices/asset-health-monitoring (2026-12-07).

**Asset health.** In Dagster+ each asset has one health status. It combines the latest materialization, freshness
and asset checks, and takes the most severe of the three. Health currently ignores observations. Freshness status has
no built-in history in open source. The docs suggest a scheduled aggregate asset to keep history.
Source: search snippets of https://docs.dagster.io/guides/observe/asset-health-status and
https://docs.dagster.io/examples/best-practices/asset-health-monitoring (2026-12-07). Not fetched in full.

**Alerts.** Dagster+ alerts can fire on a health change or a freshness violation.
Source: search snippet, same pages (2026-12-07).

### 1.3 Airflow (workflow orchestration)

**Grid and Graph views.** Grid shows tasks as rows and runs as columns, with state colour and tooltips.
Graph shows dependencies and can switch between runs.
**Task Instances tab.** Each row shows state, start, end, try number, operator and duration. Each row has a
mini Gantt-style bar for duration.
**Task Instance view.** Logs, rendered templates, XCom, events and details.
**Dag List.** A bar chart of recent runs per DAG.
Source: https://airflow.apache.org/docs/apache-airflow/stable/ui.html (fetched 2026-12-07). The page is undated and
describes the stable release. It has no standalone Gantt or task-duration page. The UI text is not a current release
note.

### 1.4 Prefect (workflow orchestration)

**Unresponsive run detection.** Prefect Cloud has a managed automation that marks a flow run as Crashed after missed
heartbeats. The default window is 9 minutes. Heartbeats default to a 180-second frequency on clients 3.6.22 and later.
Self-hosted users can build the same rule from heartbeat events. Community threads report false positives when the
trigger anchors on heartbeats, and a changelog entry records a race where a heartbeat after completion fired the rule.
Source: search snippets of https://docs.prefect.io/v3/advanced/detect-zombie-flows and
https://docs.prefect.io/v3/api-ref/python/prefect-server-services-late_runs (2026-12-07). Not fetched in full.

**Late and SLA states.** The Late state marks runs that start late. A Time to Completion SLA triggers when a run
takes longer than a set duration. Source: search snippet of https://docs.prefect.io/v3/concepts/slas (2026-12-07).

### 1.5 CI and test observability

**Buildkite Test Engine.** Detects flaky tests and quarantines them so they stop blocking builds. The bktec client
can skip and mute flaky tests. Shows slowest and least reliable tests per suite, with seven-day charts. Splits tests
across parallel jobs. Test data is kept 120 days. Exposes REST, an MCP server and webhooks.
Source: https://buildkite.com/docs/test-engine (fetched 2026-12-07). The page does not describe automatic retries,
run comparison or failure grouping. This is a vendor product page.

**CircleCI Insights.** Source URL https://circleci.com/docs/insights/ returned no content on the read. Not covered.

**Gradle Develocity.** Build Scan shows execution detail for debugging and performance. Build Comparison is defined in
the glossary as a side-by-side view of two builds that shows differences in task inputs, environment, dependency
versions and custom values behind a performance gap. Dashboards show summaries, charts and drill-down over time.
Predictive Test Selection runs only the tests likely to give useful feedback. Its model updates with each uploaded
build scan. It has three presets (Conservative, Standard, Fast) and always selects recently flaky tests.
Sources: https://docs.gradle.com/develocity/2026.1/miscellaneous/glossary/ (snippet, 2026-12-07);
https://docs.gradle.com/develocity/2026.2/administration/build-acceleration/predictive-test-selection/index.md
(snippet, 2026-12-07). The Develocity page on Build Scan is marketing-level text (https://docs.develocity.ai/, fetched).

**GitHub Actions.** Re-run failed jobs re-runs the failed jobs and their dependants. Jobs not re-run keep the outputs
of the previous attempt. A run can be re-run up to 50 times. Source:
https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs (snippet, 2026-12-07).
No job-duration history was found in the search results.

### 1.6 LLM and agent run tracing

**LangSmith experiment comparison.** Select two or more experiments and click Compare. Compact view shows each
example's result. Full view shows input, output and reference. Diff view shows text differences between two
experiments. Runs that regressed on any feedback key against the source experiment are red. Runs that improved are
green. Each feedback column shows counts of runs that did better or worse. Filter to only regressed or improved runs.
The source experiment can be changed. Higher-is-better is set per feedback key. A per-example panel shows scores,
input, output and traces side by side.
Source: https://docs.langchain.com/langsmith/compare-experiment-results (fetched 2026-12-07).

**Langfuse.** Traces record prompt, response, token usage, latency and tool or retrieval steps. SDKs send data in
batches. Cost tracking is a listed feature with a guide. Native OpenTelemetry ingestion is documented. The v4 endpoint
needs the header `x-langfuse-ingestion-version: 4` for real-time ingestion. Without it, direct OTel spans can take up
to 10 minutes to appear. Filters and aggregations run across observations, so attributes must sit on each span.
Sources: https://langfuse.com/docs/observability/overview (fetched 2026-12-07);
https://langfuse.com/docs/opentelemetry/introduction (snippet, 2026-12-07). Alert and budget features are described only
on a competitor's comparison page (grafana.com) and a third-party guide. Not confirmed in Langfuse's own docs.

**Arize Phoenix.** Built on OpenTelemetry and OpenInference. Accepts OTLP. Shows each step of a run, including model
calls, retrieval, tools and custom logic. Traces can be scored by LLM evaluators, code checks or human labels. Datasets
can be replayed through a new application version, and results compared on the same inputs. Span Replay re-runs an LLM
call with different inputs. Source: https://arize.com/docs/phoenix (fetched 2026-12-07). Sessions and agent views are
not described on that page.

**Weights & Biases Weave.** The Agents view totals tokens and cost over a time window. It shows charts over time and
breakdowns by tool, agent, model and provider. Summary cards cover spans, conversations, tokens, cost, error rate and
agents. Each agent card shows conversation count, span count, cost, average latency and error rate. A cost cell shows a
dash when pricing is unknown. Weave treats sessions, turns, steps, tools and sub-agents as first-class items.
Source: https://docs.wandb.ai/weave/guides/tracking/view-agent-activity (snippet, 2026-12-07). The evaluation docs were
not reached.

**OpenTelemetry GenAI conventions.** The conventions cover spans, metrics and events for GenAI clients, MCP and provider
specifics. The span spec is in Development status. Agent spans are defined as `invoke_agent` (client span for remote
agents, internal span for same-process agents). Tool calls are `execute_tool` spans with `gen_ai.tool.name`,
`gen_ai.tool.call.id` and `gen_ai.tool.type`. Agent attributes listed by vendors are `gen_ai.agent.name`,
`gen_ai.agent.id` and `gen_ai.agent.version`. Token usage uses `gen_ai.usage.input_tokens` and
`gen_ai.usage.output_tokens`.
Sources: https://github.com/open-telemetry/semantic-conventions-genai (fetched 2026-12-07, scope only);
https://docs.honeycomb.io/send-data/agents (snippet, 2026-12-07); https://www.dash0.com/knowledge/opentelemetry-genai-semantic-conventions-explained
(snippet, 2026-12-07, vendor). Verify each name against the repository before use.

### 1.7 Deep research products (what they show while researching)

**OpenAI Deep Research.** At launch (February 2025), a sidebar summarised the steps taken and the sources used. The Help
Center says a finished task includes a sources list and an activity history. Users can edit the research plan before
the run, see progress in real time, interrupt to change focus, and change which sources are allowed.
Sources: https://openai.com/index/introducing-deep-research/ (snippet, 2026-12-07; launch post, vendor marketing);
https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt (snippet, 2026-12-07).

**Gemini Deep Research.** The plan is generated first. The user can edit it, add or remove steps, and then start the
research. Progress is shown in real time, and the user can open sources while the run is still going. Help text gives
5 to 10 minutes for a report. The Gemini API Deep Research agent can return a plan for review before it runs; the docs
label it preview.
Sources: https://support.google.com/gemini/answer/15719111 (snippet, 2026-12-07); https://ai.google.dev/gemini-api/docs/deep-research
(snippet, 2026-12-07).

**Claude Research.** Anthropic's engineering write-up describes an orchestrator that plans, starts parallel subagents,
and then cites sources in a separate pass. Each subagent receives an objective, an output format, tool guidance and task
boundaries. The lead cannot coordinate with subagents while they run. Source:
https://www.anthropic.com/engineering/multi-agent-research-system (snippet, 2026-12-07). No official description of the
chat progress view was found. The `/deep-research` view in Claude Code shows each phase with agent counts, token usage
and elapsed time. That view is a command-line workflow, not the chat feature.

---

## Part 2: Capabilities that apply to the plan

Each entry: what it is, who does it, how it works, how it applies to inward (I) and outward (O) probes, value
(high, medium, low) and size (S, M, L). Conflicts with the plan are listed under each entry where they exist.

### C-01 Liveness and stuck detection per probe

- **What.** A probe must report a heartbeat while it works. A probe that goes silent past a set window is marked
  stuck, and the run says so.
- **Who.** Temporal heartbeat timeout (fetched 2026-12-07, https://docs.temporal.io/encyclopedia/detecting-activity-failures).
  Prefect unresponsive run detection (snippet, 2026-12-07).
- **How.** Each probe writes a `heartbeat` event on a timer. The run view flags a probe with no event inside the window.
  The window is capped by the probe's own timeout, as in Temporal.
- **Applies.** I: a live probe waiting on a slow system. O: an agent waiting on a slow source fetch.
- **Value** high. **Size** S.
- **Conflicts.** The plan has no heartbeat, and its signals only check results. A stuck probe currently looks like a
  running one. Temporal's note that timed-out work keeps running argues for an explicit end event that says the
  process was not confirmed stopped.

### C-02 Budget caps that stop a probe

- **What.** A probe has a limit on requests, tokens or time. Reaching a limit stops the probe and records why.
- **Who.** Temporal start-to-close and schedule-to-close timeouts (fetched 2026-12-07). Weave's Agents view reports
  token totals per agent (snippet, 2026-12-07). Prefect's time-to-completion SLA (snippet, 2026-12-07).
- **How.** The plan's estimate becomes a default cap at 1.5 times the estimate. The probe checks the cap before each
  unit. A breach writes `signal` with rule `budget` and then `end` with reason `budget`.
- **Applies.** I: request count on a live target. O: token count on an agent.
- **Value** high. **Size** S.
- **Conflicts.** The plan forbids dollars. Caps should count requests and tokens only. Weave and Langfuse track cost
  in dollars, which the plan does not show.

### C-03 Run-to-run diff of answers

- **What.** Two runs of the same probe set are compared item by item. Each item shows whether it got better, got worse,
  or changed without a score change.
- **Who.** LangSmith compare experiments, with regressions in red and improvements in green (fetched 2026-12-07,
  https://docs.langchain.com/langsmith/compare-experiment-results). Phoenix compares evaluation results on the same
  inputs (fetched 2026-12-07, https://arize.com/docs/phoenix). Develocity Build Comparison (glossary snippet).
- **How.** Items are keyed by question and source hash. A diff view shows the old and new answer text for each item. Counts
  of regressed and improved items sit at the top. The source run can be changed.
- **Applies.** O: the most valuable case. A competitor answer that changed between runs is a finding to check. I: a
  live answer that changed after a system change.
- **Value** high. **Size** M.
- **Conflicts.** The plan's replay shows one concluded run. Diff is a new view across two runs. The plan has no
  scoring of answers, so the first version compares text and status, not quality.

### C-04 Build Comparison: what differed between two runs

- **What.** Two runs are set side by side, and the view lists what changed in the inputs: source hash, probe version,
  model, host, requests, and the plan's settings.
- **Who.** Develocity Build Comparison (glossary snippet, 2026-12-07).
- **How.** Each run records a fixed set of input fields at start. The diff lists the fields that differ before the
  results are compared.
- **Applies.** I and O. It explains why a probe's answer moved. Example: a changed source hash explains a changed
  inward answer.
- **Value** medium. **Size** S.
- **Conflicts.** None with the plan. It adds one `start` field set, which the event schema can carry.

### C-05 Editable plan and source allowlist before a run starts

- **What.** The person edits the plan's steps and the allowed sources before any probe starts. The run starts only on
  confirmation.
- **Who.** Gemini Deep Research shows an editable plan and a start button (help snippet, 2026-12-07). OpenAI Deep
  Research allows plan edits and source limits (help snippet, 2026-12-07).
- **How.** The plan is already a document before the run. Add a step list and a source list that the outward probes read
  from.
- **Applies.** O: the person limits which sites, registers and reports an outward probe reads. I: the person removes a
  live target.
- **Value** high. **Size** S to M.
- **Conflicts.** The plan's confirm button runs the plan as written. This adds an edit step between the plan and the
  confirm. The plan's rule that the plan is the program still holds, so an edited plan is re-approved.

### C-06 Freshness windows on outward findings

- **What.** Each outward finding carries its read date. After a warn window the finding is marked stale. After a fail
  window the finding is marked expired and the probe re-reads it on the next run.
- **Who.** Dagster freshness policies with warn and fail windows (search snippet, 2026-12-07, preview API).
- **How.** The read date is already in the plan's record. Compare it against the window at display time.
- **Applies.** O only. Competitor pages and regulation text change. A finding read eight months ago should say so.
- **Value** high. **Size** S.
- **Conflicts.** The plan's passive cache keys on source hash, which does not cover outward web sources. Freshness
  adds a time key for outward results. The two keys must be kept apart.

### C-07 Answer stability check

- **What.** A probe is run twice on the same input before a conclusion is trusted. If the two answers differ, the result
  is flagged as unstable.
- **Who.** Buildkite Test Engine detects flaky tests and quarantines them (fetched 2026-12-07). Develocity marks recently
  flaky tests for selection (admin snippet, 2026-12-07).
- **How.** A sample of outward probes is run again. A disagreement writes `signal` with rule `unstable`.
- **Applies.** O: LLM answers vary between runs. I: a live probe that returns different results on the same request.
- **Value** medium. **Size** S.
- **Conflicts.** Doubles the cost of the sample. The plan's estimate must count the repeats. Use a fixed sample size.

### C-08 Consecutive-failure flag

- **What.** A probe with a set number of consecutive failed units is flagged at the top of the run view, even while the
  run continues.
- **Who.** Temporal Task Failures view flags a workflow after five consecutive task failures or timeouts, and the flag
  clears on success (fetched 2026-12-07).
- **How.** Count failures in a row per probe. Show the flag with the last error. Clear it on the next success.
- **Applies.** I and O.
- **Value** medium. **Size** S.
- **Conflicts.** Overlaps with the plan's "every answer is the same error" signal. This one counts a run of failures and
  does not need every answer to match. It is a separate rule.

### C-09 OpenTelemetry export of run events

- **What.** Each run exports its events as OpenTelemetry spans. A run is one trace. A probe is a span. Each request,
  file read, source fetch or model call is a child span. Outward agent calls use `invoke_agent` and `execute_tool`.
- **Who.** Langfuse OpenTelemetry ingestion (fetched 2026-12-07). Phoenix over OTLP with OpenInference (fetched
  2026-12-07). GenAI conventions (scope fetched 2026-12-07; attribute names from snippets).
- **How.** The `events.jsonl` file maps to spans. A local exporter writes OTLP to a file, or to a collector the person
  names. Export is off by default.
- **Applies.** O most directly, because agent calls already fit the GenAI conventions. I through child spans.
- **Value** medium. **Size** M.
- **Conflicts.** The plan says probes run on a developer's machine. An exporter must not send run contents off the
  machine without a choice. Prompt and response bodies must be off by default. The conventions are in Development status.

### C-10 Checkpoint and resume for live probes

- **What.** A live probe writes a progress payload with each heartbeat (the last file or sequence it finished). A rerun
  starts from that point.
- **Who.** Temporal heartbeat progress payload, read by the next attempt (fetched 2026-12-07).
- **How.** Store the payload in the run folder. A resume option on the plan reads it. The plan's cache does not cover
  live probes, so resume is separate.
- **Applies.** I, for live traffic probes that send many requests. O, for a long source-reading job.
- **Value** medium. **Size** M.
- **Conflicts.** The plan says a stopped probe ends its process and records the stop. Resume requires that the stopped
  run is kept. It also requires that requests are safe to repeat, as Temporal's advice on idempotent activities
  states. Live probes that change state need a guard.

### C-11 Duration history and a percentile estimate

- **What.** The estimate uses the spread of past durations for the probe on the same source hash, not one last run. It
  shows a range.
- **Who.** Airflow Grid and Dag List show run duration history (fetched 2026-12-07, undated page). Airflow Task Instance
  rows show duration per run.
- **How.** Keep the last N durations per probe. Show the median and the 90th percentile. Say "no prior run" when N is 0.
- **Applies.** I and O.
- **Value** medium. **Size** S.
- **Conflicts.** The plan's estimate takes time from the last run. The range replaces one number and needs the plan's
  copy to change. The plan's rule that a total is never a guessed bar still holds: the range shows as a range.

### C-12 Predictive probe selection

- **What.** The plan picks the probes most likely to answer open questions from past runs, instead of the first five.
- **Who.** Develocity Predictive Test Selection learns from each uploaded build scan and runs likely-useful tests first
  (admin snippet, 2026-12-07). Presets are Conservative, Standard and Fast.
- **How.** Record which probes answered which question in past runs. Rank probes for a new topic by that record.
  Show the ranking in the plan.
- **Applies.** O mostly. Analogue and competitor probes repeat across topics.
- **Value** low to medium. **Size** L.
- **Conflicts.** The plan's default of five probes is a fixed rule. A learned ranking is speculative until enough runs
  exist. Build it after C-03 and C-11 have run for a while.

---

## Part 3: Ranked list of the 10 capabilities to build first

1. **C-03 Run-to-run diff of answers.** Shows which probe answers changed between runs; the single highest-value view for
   outward findings. Size M.
2. **C-01 Liveness and stuck detection.** Replaces a silent wait with a named stuck state. Size S.
3. **C-02 Budget caps that stop a probe.** Stops a runaway probe at the request or token limit and records why. Size S.
4. **C-05 Editable plan and source allowlist.** Lets the person remove a source or step before the run starts. Size S to M.
5. **C-06 Freshness windows on outward findings.** Marks competitor and regulation answers that are too old to trust. Size S.
6. **C-09 OpenTelemetry export.** Makes runs readable in standard tools, with agent calls already in the GenAI shape. Size M.
7. **C-07 Answer stability check.** Flags an LLM probe whose two runs disagree on the same input. Size S.
8. **C-08 Consecutive-failure flag.** Surfaces a probe that keeps failing before the run ends. Size S.
9. **C-10 Checkpoint and resume.** Lets a long live run restart where it stopped. Size M.
10. **C-11 Duration history with a range.** Gives a range for time estimates from past runs. Size S.

## Conflicts with the plan, in one place

- The plan forbids dollars. Weave and Langfuse show cost. C-02 counts requests and tokens only.
- The plan says a stopped probe's process ends. Temporal's documentation says timed-out work can keep running. The
  run must record the stop as unconfirmed when the process cannot be confirmed as ended.
- The plan's passive cache keys on source hash. Outward web sources need a time key too (C-06).
- The plan's estimate uses one prior run. C-11 changes it to a range.
- The plan's replay is read-only. Phoenix's Span Replay re-runs a model call with new inputs. That is a change effect
  and would need a copy target, under the plan's rule for `change` probes.
- The plan puts no edit step between the plan and the confirm button. C-05 adds one, and an edited plan needs
  re-approval.
