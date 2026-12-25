# F2: Fleet management interface precedents for Akka Specify

Confidential. Internal research. Prepared 2026-12-10.

Scope: interface and interaction precedents for managing fleets of ideas in Akka Specify at three scopes: one system, many systems, and a whole organization. Implementation is out of scope.

Source key: each claim carries a bracketed source ID such as [S3]. The full list with URLs and access dates is in section 10. Claims marked **Inference** are this document's reasoning, not a statement in a source.

---

## 1. Summary

1. Every product reviewed organizes fleet views around a default summary, a list of items with a status and a health signal, and a drill-down from scope to item. [S1, S9, S13, S15, S18]
2. Uber's factory publishes per-team dashboards of success metrics for each SDLC stage, with a guardrail beside each metric. Teams choose their own targets. [S1]
3. Uber ranks AI review findings by severity. It dropped a per-finding confidence score that engineers disputed. [S1]
4. Uber assigns cost tiers in two budget pools and a risk score to each change. The green lane sends low-risk changes through and routes the rest to a person. [S1]
5. Coding-agent consoles separate two surfaces. One is a session or task list for the individual developer. The other is an administrator control plane for policy, permitted agents, models and usage. [S4, S5, S7, S18, S19, S20]
6. Scorecard products (Port, Cortex) show standards per service, and an initiative adds a rule set, a deadline and owner reminders. [S11, S12]
7. Engineering-intelligence products report team-level and developer-level data, and warn against using aggregate numbers to rank people. [S3, S14, S23]
8. Management by exception is a design principle supported by the literature and visible in product defaults (health columns, outlier lists). Its primary source text could not be read in this run. [S24, S26]
9. Recommended scope model for Specify: the same five-part pattern at each scope (summary, exceptions, cohorts, drill-down, change controls), with the change controls differing by scope. Section 7 states the requirements.
10. Open questions in section 8 need a decision before the interface is designed. The largest is whether a fleet manager's cost view is per idea, per team or per model.

---

## 2. Method and coverage

Reads were web-only. The research did not sign into any product, did not run any product, and did not contact any vendor.

What was read in full or in substance:

- Uber's LinkedIn article by Adam Huda, published 2026-12-09 [S1].
- GitHub's Enterprise AI Controls changelog and Copilot usage metrics pages (search snippets and changelog entries) [S4, S5, S6].
- Devin billing and usage-policy docs (search snippets) [S7, S8].
- Sourcegraph Batch Changes docs (partial) [S9].
- Cursor team dashboard and analytics docs (search snippets) [S18].
- Codex cloud docs (search snippets) [S17].
- Factory enterprise docs (search snippets) [S20].
- Moderne mass-run docs (search snippets) [S19].
- Jules task and plan review docs (search snippets) [S21].
- Linear initiatives docs [S13].
- DORA five-metric guide [S14].
- GitLab value stream analytics docs (search snippets) [S15].
- Port and Cortex scorecard and initiative pages (search snippets) [S11, S12].
- Backstage software catalog docs [S10].
- Langfuse custom dashboard docs (search snippets) [S16].
- Buildkite cluster insights (search snippets) [S22].
- Jellyfish, LinearB and Swarmia comparison pages (vendor-authored) [S23].
- NN/g progressive disclosure article [S24].

What could not be read. These gaps matter and are listed again in section 9.

- The Uber PortCon deck returned only its title. Dashboard and ranking details come from the article alone [S2].
- Few's "Why Most Dashboards Fail" returned binary PDF metadata, with no readable body text [S26]. Few claims in section 4 rest on secondary descriptions.
- The GitHub Agent HQ launch post redirects to a host the fetch did not follow in this run. Agent HQ details rest on search snippets [S4].
- The GKE fleet management page returned 404 on both URLs tried [S27].
- The Sourcegraph Batch Changes list view and the Backstage Soundcheck page were not reached. Soundcheck is not on the Backstage catalog page that was read [S10].
- The Devin Session Insights page and the session list were not reached [S7].
- The Codex task list status states were not found [S17].
- Atlassian Compass and Jira Align, Swarmia's own product pages, Rancher, LangSmith, Arize, Amp and Tufte's writing were not read.

Conclusions that depend on a gap are marked as such.

---

## 3. Product precedents

Each entry gives the default view, the groupings, the drill-down, the controls a manager can change, how agents are shown, and how scope is chosen. Where the source does not say, the entry says so.

### 3.1 Uber software factory

Source: [S1] (article), [S2] (deck, unreadable).

**Default view and metrics.** Each team has a dashboard of its success metrics for each SDLC stage. Each metric has a guardrail beside it. The article's example asks whether, as more pull requests come from agents, "is the revert rate still going the right way?" [S1]. Teams choose their own targets [S1]. The article does not list the metrics or their values.

**Groupings.** The unit of grouping is the team. Each team has an AI champion, a product engineer embedded in the team who helps run the factory [S1].

**Risk and approval.** The green lane scores each change's risk from signals including blast radius, team-specific rules, and whether earlier validation loops passed. Low-risk, high-confidence changes proceed. A person reviews everything else. The article does not explain how the risk score is computed [S1].

**Learning loops.** Two loops feed the factory's rules.

- The paper-cut loop logs problems the factory meets, such as timeouts and inaccessible data. An agent proposes a fix, and an eval runs before and after. Humans triage. Teams collect several samples of a problem before fixing it, to check that the fix generalizes [S1].
- The review-rule loop seeds each team's review rules from past incidents and bugs. A bug that gets through becomes a candidate review rule. An adversary tests each rule change, and the rule is tuned to avoid overfitting [S1].

**Cost tiers.** Two budget pools exist: one for interactive agents and one for the managed factory. Each engineer has a default interactive tier. Moving up takes a one-line request and manager approval. The managed factory is a paved path, so teams do not choose models or orchestrate validation [S1].

**Findings ranking.** The AI reviewer showed a confidence score per finding, and people disputed the scores. The article says the reviewer now "ranks findings by severity" [S1].

**Agent display.** The article describes no agent console. Agents appear through the per-team dashboards and the approval lane.

**Scope selection.** Team, then stage. The article does not describe a whole-organization rollup.

**Status of the program.** The review-rule loop is in labs, dogfooding and a small beta [S1].

### 3.2 Coding-agent consoles

#### GitHub Copilot coding agent, Agent HQ and enterprise AI controls

Sources: [S4] (Agent HQ coverage), [S5] (changelog, enterprise controls GA), [S6] (metrics).

**Default view.** Mission Control is one dashboard for a developer's agents across GitHub, VS Code, the Copilot CLI and the mobile app. It shows active sessions, lets the developer start new ones, and lists finished work [S4].

**Administrator control plane.** Administrators set security policies, enable audit logging, and decide which agents and models are permitted [S4]. Custom agents created in an organization can be restricted by who may create them, which models they may use, and whether an administrator must approve each one [S4]. The control plane reached general availability in a 2026-02-26 changelog [S5]. The MCP allow lists were in public preview at that time, according to the secondary coverage [S4].

**Metrics.** GitHub's usage metrics dashboard shows 28-day trends. The docs describe API access at enterprise, organization, repository and user levels [S6]. Coverage disagrees on whether the dashboard reports at organization level or only at enterprise level [S6]. Organization-level fields added in February 2026 include pull requests created by the Copilot coding agent, the number of those merged, and the median time to merge [S6]. A later changelog adds a daily, per-repository breakdown [S6]. One review notes that the dashboard does not show return on investment for agent usage [S4]. That note is one reviewer's view.

**Groupings and drill-down.** Enterprise, organization, repository and user. Each level has its own API endpoint [S6].

**Scope selection.** Enterprise, organization, repository, user. The scope is part of the API path, not a filter in a single view [S6].

**Agent display.** Sessions are shown by session status in Mission Control. The status vocabulary was not read.

#### Devin

Sources: [S7] (billing, enterprise), [S8] (usage policies).

**Cost view.** Enterprise admins see ACU consumption under Enterprise Settings, Consumption, broken down by organization. Organization admins see consumption by user in Consumption Analytics [S7].

**Controls.** Enterprise admins set per-organization ACU limits. Usage policies cap each member's monthly ACU use. A session is blocked when either the per-user or the organization limit is reached [S7, S8]. Per-user limits are in beta and need enablement from the account team [S7].

**Session-level cost.** A Japanese-language billing page says members can check the ACU cost of a session in Session Insights. The English Session Insights page was not read [S7]. **Inference:** a session-level cost view exists, but its design is not confirmed.

**API.** A v3 enterprise consumption endpoint returns ACU use per user and per organization. It can feed a custom dashboard [S7].

**Scope selection.** Enterprise, organization, user. The billing day boundary is midnight PST [S7]. Any custom dashboard must use the same boundary to match the product's figures [S7].

**Groupings.** The session list for a team was not found in this run.

#### Cursor

Sources: [S18].

**Admin view.** Admins can watch background agents running in their workspace, and check each agent's status, logs and resource usage [S18].

**Controls.** Admins set team spend limits, per-member limits and overrides. They can restrict who may change usage settings [S18]. Cloud-agent toggles include whether members may send follow-ups to agents created by others, and whether agents may run for extended durations [S18].

**Analytics.** A recent changelog says admins can filter usage by user, or break it down by product surface, including Cloud Agents [S18]. The changelog's exact wording is from a search snippet.

**Caveat.** A forum post reports that members lost access to their own spending page when the admin-only usage setting was on [S18]. It is a user report, not a vendor statement.

#### OpenAI Codex cloud

Sources: [S17].

**Task model.** Each cloud task runs in its own isolated workspace, with its own working files and changes. Tasks continue while the user's computer sleeps [S17].

**Review.** The help center tells users to review changes and test results before use. A diff is a set of Git file changes for inspection. The desktop app has a Review pane [S17].

**Gap.** The web task list, its status states and any team view were not found in this run [S17].

#### Google Jules

Sources: [S21].

**Dashboard.** Lists authorized repositories and lets the user start a task from a prompt. Shows task progress, and lets the user pause or resume active tasks [S21].

**Plan approval.** Jules writes a plan before it changes code. The user approves the plan or gives feedback. If the user navigates away, the plan is auto-approved on a timer [S21].

**Suggested tasks.** The dashboard shows suggestion cards. Each card shows its context and rationale, and a Start control [S21].

**Scope.** One user's repositories. No team or organization view was found [S21].

#### Factory

Sources: [S20].

**Controls.** Enterprise Controls govern models, tools, safety policies, network restrictions, retention, plugin marketplaces, service accounts and feature defaults. They apply across laptops, CI, VMs and air-gapped environments [S20].

**Policy hierarchy.** Organization admins set hard policy. Projects and users customize only where the policy allows. Users may opt into stricter controls and may not loosen them [S20].

**Per-organization.** Enterprise admins open Enterprise Controls per organization and tune each one without changing the others [S20].

**Monitoring.** The docs list continuous monitoring through OpenTelemetry and audit logs. An API returns a paginated list of enterprise control setting changes [S20]. No live view of running droid sessions was found [S20]. **Inference:** monitoring of running sessions is external to the product's console.

#### Sourcegraph Batch Changes

Sources: [S9].

**Model.** A batch change applies one spec across many repositories. Running the spec executes its scripts and publishes nothing [S9].

**Preview.** The workspaces preview lists the repositories the spec will touch, before a run. The operator confirms the list [S9].

**Per-changeset states.** Each changeset is saved as unpublished until applied. Its check state reads "Unknown" until published. After publication the page tracks reviews, CI checks and merge status [S9].

**Failures.** A failed step appears in the run results. Publishing errors appear on the affected changeset with the code host's message [S9]. The docs do not describe a cross-repository failure summary on the cited page.

**Scope selection.** The `on` field in the spec selects repositories. The preview confirms the match [S9].

**Relevance to Specify.** A batch change is a fleet of one change across many targets, with a preview gate before the run. Specify's fleet is many ideas, each with its own stations. The preview gate is a precedent for a scope check before a fleet-wide change.

#### Moderne

Sources: [S19].

**Mass runs.** Moderne runs a recipe across an organization. Use cases listed include search recipes for org-wide insights and generating reports and DevCenter dashboards [S19].

**Delivery.** The commit mutation accepts one strategy: direct push, fork, pull request, or fork and pull request [S19].

**Exports.** Results export as data tables [S19].

**Gap.** No fleet dashboard tracking pull request status across repositories was found [S19].

### 3.3 Engineering intelligence and portfolio views

#### DORA metrics

Source: [S14].

The current guide lists five metrics in two groups. Throughput: change lead time, deployment frequency, failed deployment recovery time. Instability: change fail rate, deployment rework rate [S14].

The guide says the metrics apply "at the application or service level". It warns against comparing unlike systems, and it says isolating teams with specific metrics "can lead to friction and finger-pointing". Its stated goal is "to improve your team's performance over time, not to compete against other teams or organizations" [S14].

**Inference for Specify.** DORA is a stated precedent for keeping the unit of measure at a service or idea type, and for not ranking teams.

#### GitLab value stream analytics

Source: [S15].

Each stage has a start event and an end event. Stage time is the end time minus the start time, and only items that reached the end event count. When an item moves back and forth, only the final start and stop events are used [S15].

The dashboard shows medians, not averages, for each stage [S15]. Lead time is the median from issue creation to close. Cycle time is the median from first commit to close [S15].

**Relevance.** Stage-by-stage medians with explicit start and end events are a direct precedent for stations in Specify. The median-only rule is a precedent for keeping outliers visible in another view.

#### Linear initiatives

Source: [S13].

An initiative groups projects under one objective. All initiatives appear in one Initiatives view at workspace level [S13].

Each initiative has a status with five values: Proposed, Planned, Active, Completed, Canceled. It also has priority, labels, one owner, a lead team and a target date [S13].

Two columns show health. "Initiative Health" reflects the latest initiative update, marked on track, at risk or off track. "Active Projects" rolls up each project's latest update, colored green, yellow, red, or gray for no current update [S13].

A graph shows the rate of completed issues per project, as one curve each [S13].

**Relevance.** Health comes from a dated, human-written update, not a computed score. The gray "no current update" state makes a stale signal visible.

#### Jellyfish, LinearB and Swarmia

Source: [S23]. All three descriptions are vendor-authored comparison pages, so each claim is the vendor's framing.

- Jellyfish is positioned for company-wide investment and AI-budget reporting. It offers effort by investment category, and it groups developers by AI usage level [S23].
- Swarmia is positioned for team-level flow and habits. It tracks AI license use and unused seats, and AI spend against adoption [S23].
- LinearB is positioned for workflow automation and AI code review, with metrics "at every level" of the organization [S23].
- A Jellyfish article argues that team- and developer-level reporting exposes variation that an organization-wide average hides [S23].

### 3.4 Scorecards and catalogs

#### Port

Sources: [S11].

**Model.** A scorecard is a set of rules evaluated against each catalog entity. An initiative groups scorecard rules for one quality dimension, such as reliability [S11].

**Default views.** Port's guidance is a bird's-eye dashboard of all scorecards grouped by team, plus a separate initiative dashboard for a specific push [S11]. Premade dashboards exist for both, per Port's roadmap [S11].

**Metadata.** Scorecards 2.0 lets an owner attach owners, categories and due dates to scorecards and rules. Permissions control who may manage shared standards [S11].

**Scope.** Team grouping in the default dashboard. Per-entity drill-down is implied by the scorecard model. The drill-down UI was not read.

#### Cortex

Sources: [S12].

**Model.** Scorecards measure each service against standards continuously. An initiative takes one or more scorecard rules and adds a deadline. Cortex tracks each service's progress against those rules and sends reminders to service owners [S12].

**Use cases listed.** Tool swaps, framework upgrades, platform adoptions, end-of-life dependency removal [S12].

**Reports.** Reports track scorecard progress and drill down by team or service [S12].

**Authoring.** Scorecards can be managed in the UI, as code through GitOps, or through the API [S12].

**Relevance.** The initiative object, a set of rules plus a deadline plus owner reminders, is a close precedent for a fleet-wide policy rollout.

#### Backstage

Source: [S10].

The software catalog page describes an "Unprocessed Entities" view for finding and diagnosing entities that fail to process [S10]. Soundcheck, the standards product, was not on the page read. It is unverified in this run.

### 3.5 Operations at fleet scale

#### Buildkite

Source: [S22].

Cluster insights (Enterprise plan) show queue wait time, queued jobs waiting, agent utilization and job pass rate. The guide recommends measuring success rate by pipeline, branch and time period [S22].

No native per-team grouping was found. The guide points to exporting data to external tools [S22].

**Relevance.** A CI fleet view that lacks a team grouping is a precedent for a gap that Specify's per-team view would need to fill itself, or export.

#### Langfuse

Source: [S16].

Custom dashboards choose a data source (traces, observations, or scores), metrics (count, latency, cost, scores), and dimensions (user, model, time, trace name). Filters include metadata, time, user property, model parameter and tag [S16].

Curated dashboards cover latency across models and user segments, cost and token use over time, and usage [S16].

Session-level analysis is supported through the same query engine [S16].

**Relevance.** Cost by model, by user and by session is a dimension set. Specify's cost per idea needs the same dimensions, plus the station.

#### GKE fleet management

Source: [S27]. Not read. Both URLs returned 404 in this run. The GKE fleet console was not verified.

---

## 4. Design principles

Each principle is listed with the source that states it. Where the source could not be read, the principle is marked.

**P-D1. Overview first, then zoom, filter and detail on demand.** Shneiderman's visual information-seeking mantra, cited in a secondary deck on dashboard design. The primary text was not read [S25]. The sequence matches the scope drill-down in sections 3.2 through 3.4.

**P-D2. Progressive disclosure: show a few important items first.** NN/g says show users "only a few of the most important options" first, and reveal secondary options on request [S24]. The same article sets limits:

- Frequently needed items must stay on the first screen [S24].
- The first list should not be crowded [S24].
- Designs beyond two disclosure levels "typically have low usability" [S24].
- Multiple routes to the same secondary option are "rarely a good idea" [S24].

**Inference for Specify.** A fleet manager needs at most two levels from the summary to an item: scope to exception list to item. A third level is a risk.

**P-D3. Single-screen summary with exception emphasis.** Few's argument is that a dashboard must fit on one screen, and that it should show only what is needed [S26, via secondary description]. The full text was not readable, so Few's specific principles are not quoted here.

**P-D4. Bullet graphs for a measure against a target and bands.** Few designed bullet graphs to replace gauges, which take space and add decoration. A bullet graph shows one measure, a comparison marker such as a target, and qualitative bands [S28, Wikipedia; S29, Tableau]. Tableau notes that viewers may need training to read them [S29].

**P-D5. Guardrail beside metric.** Uber pairs each stage metric with a guardrail [S1]. This is the same principle as a target paired with a limit, and it keeps a single metric from being optimized alone.

**P-D6. Trend versus snapshot.** The sources in this run describe trend views for cost (Langfuse 28-day cost; GitHub 28-day trends) [S6, S16]. The principle that a trend answers "is it getting worse" and a snapshot answers "is it bad now" is inference from these products, not a cited statement.

**P-D7. Medians for durations.** GitLab uses medians and states the reason only as a method [S15]. Medians are less distorted by one long item than means. This is standard statistics, not a sourced design claim.

**P-D8. Show data age and confidence.** Linear marks a project gray when it has no current update [S13]. This is a precedent for showing staleness. The literature on confidence display was not read in this run.

---

## 5. Patterns

Each pattern recurs in two or more sources. Each is stated with its examples.

**Pattern 1. Health as a dated human update, with a stale state.**
Linear's initiative health is set from the latest update, and a project with no current update is gray [S13]. Port attaches owners and due dates to rules [S11]. Cortex sends owner reminders against a deadline [S12]. The pattern pairs a status with a human owner and a date.

**Pattern 2. Scope as the URL or hierarchy, not a filter.**
GitHub exposes enterprise, organization, repository and user as distinct API levels [S6]. Devin and Factory apply limits and policies per organization within an enterprise [S7, S20]. The scope is a structural level. A filter that can be cleared lets a manager look at the wrong population without knowing it.

**Pattern 3. Change preview before a fleet-wide run.**
Sourcegraph shows the repositories a spec will touch before a run, and publishes nothing on run [S9]. Moderne's commit mutation picks one delivery strategy per run [S19]. The preview confirms the population, and the publish step is separate.

**Pattern 4. Two surfaces: the individual's session list and the administrator's control plane.**
GitHub separates Mission Control (developer) from the enterprise control plane (administrator) [S4]. Cursor puts agent status on the team dashboard and the spend limits in admin settings [S18]. Jules shows one user's tasks only [S21].

**Pattern 5. Policy hierarchy with stricter-only override.**
Factory lets organization admins set hard policy, and lets users opt into stricter controls only [S20]. Uber's cost tiers move up by request and approval [S1]. The pattern is a default that a lower scope can tighten and cannot loosen.

**Pattern 6. Rule plus deadline plus reminder as a rollout object.**
Cortex initiatives take scorecard rules, a deadline and reminders [S12]. Port initiatives group rules for one quality dimension [S11]. Uber seeds review rules from past incidents and tests each rule change [S1].

**Pattern 7. Stage medians with explicit start and end events.**
GitLab defines each stage by two events and reports medians [S15]. This makes a stage time auditable.

**Pattern 8. Exception-first with a guardrail on each metric.**
Uber asks each team to set a guardrail beside each stage metric [S1]. Sourcegraph lists failures per changeset [S9]. NN/g's "few most important first" limit applies [S24].

**Pattern 9. Spend in tiers and pools.**
Uber has two pools and per-engineer tiers [S1]. Devin caps per-user and per-organization ACU use, and blocks at either limit [S7, S8]. Budgets are set at more than one scope, and a session is blocked by the tighter one.

**Pattern 10. Human triage on a learning queue.**
Uber's paper-cut loop collects several samples before a fix, and runs an eval before and after [S1]. Rule changes go through an adversary before they take effect [S1].

---

## 6. Anti-patterns

Each anti-pattern is stated with the reason, and with the source that names it where one does.

**Anti-pattern A1. Vanity metrics.** A count of agent sessions, tokens or pull requests with no outcome beside it. A factory that reports activity can report growth while it fails. Uber's guardrail design asks whether a metric is moving the right way, not how large it is [S1]. **Inference:** an activity count with no outcome is the failure this design avoids.

**Anti-pattern A2. Leaderboards of people.** DORA says the metrics are not for competing between teams and warns of "friction and finger-pointing" [S14]. Jellyfish's own article argues for team-level, not individual, reporting [S23]. Individual leaderboards for agent use invite gaming and produce no decision a manager can take.

**Anti-pattern A3. Metrics without guardrails.** Uber pairs each metric with a guardrail [S1]. A throughput metric alone rewards faster merges of worse work. The guardrail is the cost of the metric.

**Anti-pattern A4. Scores people argue with.** Uber's confidence scores were disputed, and Uber moved to severity ranking [S1]. A score that cannot be traced to a rule invites argument over the number rather than the work.

**Anti-pattern A5. Aggregate averages that hide variation.** Jellyfish argues that organization averages hide team variation [S23]. An org-wide median that looks healthy can hide one failing team.

**Anti-pattern A6. Gauges for one measure.** Few replaced gauges with bullet graphs because they take space and add decoration [S28, S29]. Single-measure dials spend screen area on a value with no context.

**Anti-pattern A7. Deep nesting of disclosure.** NN/g states that designs beyond two disclosure levels have low usability [S24]. A fleet console with four levels from org to step to log line loses the manager.

**Anti-pattern A8. Two routes to one secondary view.** NN/g says multiple routes to secondary options are rarely a good idea [S24].

**Anti-pattern A9. Silent staleness.** A status that stays green after its update lapses. Linear's gray state exists to prevent this [S13]. A fleet status without an age is a status a manager may trust past its validity.

**Anti-pattern A10. Score without exception list.** A fleet average with no list of the items that failed the threshold. Management by exception needs the list, and the average alone does not show it.

---

## 7. Interface requirements for Specify fleet management

Each requirement has an ID, a scope, a statement, its source precedent, and a label. TS marks table stakes: a fleet manager would find the product incomplete without it, and most precedents have it. D marks a differentiating requirement: a precedent exists for part of it, and the combination is specific to a factory of ideas.

Stations are the nine stages named in the goal: Discover, Specify, Clarify, Plan, Tasks, Implement, Review, Conform, Ship.

### 7.1 One system (one service, repository or product)

- **R1-1 (TS).** The default view lists every idea in the system with its current station, its status and its age in the station. Precedent: Linear initiatives, status and owner columns [S13]; GitLab stage view [S15].
- **R1-2 (TS).** Each station shows a median and a 90th percentile duration. Precedent: GitLab median per stage [S15]. The percentile is inference: a median alone hides long tails.
- **R1-3 (TS).** Ideas waiting at a checkpoint are listed in a separate queue with the wait time. Precedent: Uber green lane routes changes to a person [S1]. The queue is inference from the lane design.
- **R1-4 (TS).** A station's exit-condition result is shown per idea, with pass, fail and not-run. Precedent: Cortex scorecard per-service status [S12].
- **R1-5 (D).** The system view shows each idea's cost and tokens by station, so a cost hotspot is visible in the station where it occurs. Precedent: Langfuse cost by dimension [S16]. The station dimension is the Specify-specific addition.
- **R1-6 (TS).** Each decision (agent or person) is listed with its checkpoint, decider and timestamp. Precedent: Jules plan approval with its feedback record [S21]; Uber review loop [S1].
- **R1-7 (TS).** An idea that has missed a budget or a deadline is marked on the list, with the cause. Precedent: Cortex initiative deadline and reminders [S12].
- **R1-8 (D).** The system view shows the change controls active for this system: policies, budgets, default checks, approval thresholds and model choice, each with its scope of origin. Precedent: Factory's per-organization control view shows where a setting comes from [S20]. The origin display is inference from the hierarchy.
- **R1-9 (TS).** A change to a system-level policy shows a preview of the ideas it affects before it applies. Precedent: Sourcegraph preview before run [S9].
- **R1-10 (TS).** Each metric shows its data age, the time of the last update included. Precedent: Linear health update date [S13].

### 7.2 Many systems (a group of services or repositories, a portfolio of products)

- **R2-1 (TS).** The default fleet view is a grid or table of systems by station, showing where ideas wait. Precedent: Port scorecard dashboard grouped by team [S11]; Cortex reports by team or service [S12].
- **R2-2 (TS).** Systems are grouped by team, product line or label, and the grouping is switchable. Precedent: Linear labels as groupings [S13]; Port by team [S11].
- **R2-3 (TS).** Drill-down goes from the group to the system, then to the idea, in no more than three levels. Precedent: NN/g two-level limit [S24]; Cortex team and service drill [S12].
- **R2-4 (TS).** Outliers are listed by name: the systems whose median station time or failure rate is furthest from the group. Precedent: management by exception in section 4 [S24, S26]. The outlier list is inference from the principle.
- **R2-5 (D).** A rollout view shows one initiative across systems: which systems have the new rule, which are behind, and which have an exception. Precedent: Port initiative dashboard [S11]; Cortex initiative progress against rules [S12]. The exception state is inference.
- **R2-6 (TS).** Every exception carries an owner, a reason and an expiry. Precedent: Port scorecard metadata with owners and due dates [S11].
- **R2-7 (D).** Cost is shown by system and by model, so a manager can see which model choice drives cost in which system. Precedent: Langfuse dimensions [S16]; Devin cost by organization [S7].
- **R2-8 (TS).** Cohort comparison is allowed between two groups of systems on the same metric, shown with their sizes. Precedent: DORA warns against unlike comparison [S14], which sets the constraint that the cohorts must match.
- **R2-9 (TS).** A change to a rule that applies to many systems shows the affected systems and their current state. Precedent: Sourcegraph preview [S9]; Moderne mass-run scope [S19].
- **R2-10 (D).** Staged rollout by cohort: a policy applies to one group, the group's results are reviewed, then it widens. Precedent: none found in the reviewed products. Inference from Uber's test-then-tune loop [S1].

### 7.3 Organization (all teams, all products, enterprise scope)

- **R3-1 (TS).** An organization summary shows four to six measures, each with a trend and a target, and no more. Precedent: NN/g "few most important first" [S24]. The four-to-six count is from a secondary source's recommendation, not from NN/g, and is marked as such in section 8.
- **R3-2 (TS).** The organization view lists the exceptions: systems and teams outside their target on any summary measure. Precedent: management by exception [S24, S26].
- **R3-3 (TS).** Each organization measure has a guardrail beside it. Precedent: Uber per-team guardrail [S1].
- **R3-4 (TS).** Organization-wide spend is shown by budget pool, with the pool's limit and its consumption. Precedent: Uber two pools [S1]; Devin per-organization ACU limits [S7].
- **R3-5 (TS).** The organization can set a default limit at each scope, and a lower scope can tighten the limit but not loosen it. Precedent: Factory hierarchy [S20]; Devin per-user and per-organization caps [S8].
- **R3-6 (TS).** Approval thresholds are set by risk class at organization level, with team-level rules layered on top. Precedent: Uber risk score with team-specific rules [S1]; GitHub custom-agent approval setting [S4].
- **R3-7 (D).** Model choice is set per station or per system, with a view of cost and failure rate by model. Precedent: Langfuse model dimension [S16]; Factory models controls [S20]. The per-station setting is inference.
- **R3-8 (TS).** An audit log of changes to organization policy, with who changed it and when. Precedent: Factory control-change API [S20]; GitHub audit logging [S4].
- **R3-9 (TS).** Each agent or automation in a fleet view is labelled as agent or person, with its model and its scope. Precedent: GitHub custom agents with model and admin-approval terms [S4]; Cursor cloud agent status [S18].
- **R3-10 (D).** The organization view shows the cost of the factory against the throughput it delivers, per idea shipped. Precedent: none found that shows cost per shipped idea. Inference from the Devin cost view and the Moderne delivery view [S7, S19]. This is the largest differentiating requirement and carries the open question in section 8, Q4.

---

## 8. Open interface questions

Each question states the options and a recommendation. The recommendation is this document's inference.

**Q1. What is the unit a fleet manager ranks or filters by: the idea, the system or the team?**
- Option A: rank ideas. Matches agent-consoles' per-task lists [S5, S18]. Risk: an idea-level ranking invites comparison of work of different size.
- Option B: rank systems. Matches Port and Cortex scorecards [S11, S12]. Risk: hides the idea that is stuck.
- Option C: rank stations across systems. Matches GitLab stage medians [S15]. Risk: a station can be slow for good reasons, such as a human checkpoint.
- **Recommendation.** Rank systems in the default view, and list ideas as the drill-down under the system. Show stations as the columns that explain the rank. Rationale: the DORA guidance keeps the unit at the system [S14], and the manager's decision is about a system's factory.

**Q2. Does a manager see individual people's activity?**
- Option A: show each person's agent usage. Risk: DORA and Jellyfish both warn against team and person comparison [S14, S23].
- Option B: show usage by team only, with person detail behind an audit role. Risk: lower visibility for a manager who needs to coach.
- Option C: show no person-level view.
- **Recommendation.** Option B. Show team-level usage in every view. Person-level data is for an access-controlled audit view, and no default view ranks people.

**Q3. How are exceptions ranked: by severity, by age, or by a combined score?**
- Option A: severity, as Uber does [S1]. Requires a severity definition per exit condition.
- Option B: age in state, as Linear's stale-update state does [S13]. Simple to explain.
- Option C: a numeric risk score. Uber's experience with confidence scores argues against it [S1].
- **Recommendation.** Option A for the exception list, with each exception's age shown beside it. Do not show a computed score that a person cannot trace to a rule.

**Q4. Where is cost shown: per idea, per station, per team or per model?**
- Option A: per idea, with station drill-down. Matches Langfuse session-level cost [S16] and Devin session cost [S7].
- Option B: per model, with the cost of each station per model. Matches Langfuse model dimension [S16].
- Option C: per team, against the budget pool. Matches Uber's pools [S1].
- **Recommendation.** Show cost per idea and per team in every view, with the budget pool as the limit. Put the per-model view under the change controls, where a manager changes model choice. Cost per shipped idea (R3-10) is inference and needs a measured definition before it is shown.

**Q5. How much history does the default view show?**
- Option A: current state only, with a data-age stamp. Simple and matches the status-first precedents [S13].
- Option B: a 28-day trend, as GitHub and Langfuse use [S6, S16].
- Option C: trend and snapshot side by side.
- **Recommendation.** Option C for the four to six organization measures, and Option A for the station queue. A queue is a snapshot, and a cost or duration is a trend.

**Q6. Where do policies and budgets get changed?**
- Option A: in the same console as the fleet view. Risk: the manager changes a policy while reading a dashboard, with no preview.
- Option B: in a separate control plane, as GitHub and Factory do [S4, S20]. Risk: two surfaces to keep in step.
- Option C: in the fleet view, with a preview step (Sourcegraph pattern [S9]) before apply.
- **Recommendation.** Option C. Keep the change and its preview in one place, and keep the control plane's audit log separate. This keeps the preview requirement (R1-9, R2-9) on every change.

**Q7. What does a fleet manager see for an agent or automation that is not a person?**
- Option A: a row in the same list as ideas, labelled as agent.
- Option B: a separate agent list, as GitHub's Mission Control and Cursor's dashboard separate sessions [S4, S18].
- **Recommendation.** Option A for the idea list, with the agent or person label on each decision (R3-9). The fleet manager sees the factory's decisions in the same place as the factory's output.

**Q8. Are the stations fixed or per team?**
- Option A: nine fixed stations for every idea. Gives comparable medians (R1-2, R2-1).
- Option B: per-team station sets. Matches the team-owned rules in Uber's design [S1]. Breaks cross-team medians.
- **Recommendation.** Option A for the fixed nine, with per-team exit conditions and checks layered on top. Comparable medians need fixed station boundaries, as GitLab's start and end events show [S15].

---

## 9. Gaps and what they affect

- Uber PortCon deck not read [S2]. The article is the only Uber source for the dashboard and risk design. Any statement about Uber's per-stage metric names or values is not verified.
- Few's text not read [S26]. Few claims rest on secondary description. Before the claim goes into published copy, read the original.
- Shneiderman 1996 not read. The overview-zoom-detail sequence is cited from a secondary deck [S25].
- GitHub Agent HQ launch post not read directly [S4]. The Mission Control description rests on search snippets.
- GKE fleet console not read [S27]. The fleet-config rollout pattern in GKE is not verified.
- Backstage Soundcheck not read [S10].
- Devin Session Insights and the session list not read [S7].
- Codex task list and status states not read [S17].
- Sourcegraph list view and failure summary not read [S9].
- Atlassian Compass and Jira Align not read. Portfolio-level planning in those products is absent from this document.
- Rancher, LangSmith and Arize not read. Operations-at-scale coverage is therefore thin.
- Amp not read.
- Tufte not read. The data-ink and small-multiples arguments in section 4 are not included.
- Vendor comparisons (Jellyfish, LinearB, Swarmia) [S23] are vendor-authored and each is positioned by its own author.

Effect of the gaps on the requirements. R2-10 (staged cohort rollout) and R3-10 (cost per shipped idea) have no precedent in the reviewed products. They are the requirements most likely to change once the unread sources are read.

---

## 10. Sources

Access date for every source: 2026-12-10. Where a source was read through a search snippet rather than the full page, the entry says so.

- [S1] Adam Huda, "The Infinite Improbability of Factory Engineering at Uber," LinkedIn Pulse, published 2026-12-09. https://www.linkedin.com/pulse/infinite-improbability-factory-engineering-uber-adam-huda-n2lwc (read in full through the fetch summary).
- [S2] Uber, PortCon 2026 deck, "The Infinite Improbability of Factory Engineering at Uber." https://eng.uber.com/slides/portcon/deck.html (title only; content truncated).
- [S3] DORA, Four Keys and the current five-metric guide. https://dora.dev/guides/dora-metrics-four-keys/ (read in substance).
- [S4] GitHub, "Introducing Agent HQ: Any agent, any way you work." https://github.blog/news-insights/company-news/welcome-home-agents/ (redirected; coverage via search results and secondary reports from Directions on Microsoft and SD Times, not read in full).
- [S5] GitHub changelog, "Enterprise AI Controls & agent control plane now generally available," 2026-02-26. https://github.blog/changelog/2026-02-26-enterprise-ai-controls-agent-control-plane-now-generally-available/ (search result).
- [S6] GitHub Docs, "About Copilot usage metrics." https://docs.github.com/en/copilot/concepts/copilot-usage-metrics/copilot-metrics (search snippet). Changelogs: https://github.blog/changelog/2026-02-19-pull-request-throughput-and-time-to-merge-available-in-copilot-usage-metrics-api/ (search snippet).
- [S7] Devin Docs, enterprise billing. https://docs.devin.ai/admin/billing/enterprise (search snippet, and the Japanese-language version of the same page as quoted in the snippet).
- [S8] Devin Docs, usage policies. https://docs.devin.ai/enterprise/features/usage-policies (search snippet).
- [S9] Sourcegraph Docs, Batch Changes. https://sourcegraph.com/docs/batch_changes (read in part; redirected from docs.sourcegraph.com).
- [S10] Backstage, Software Catalog. https://backstage.io/docs/features/software-catalog/ (read in substance; Soundcheck not on this page).
- [S11] Port, standards and scorecards. https://docs.port.io/solutions/engineering-intelligence/use-cases/standards-and-scorecards/ and https://getport.io/product/scorecards-and-initiatives (search snippets). Roadmap for premade dashboards: https://roadmap.getport.io/ideas/p/scorecard-dashboard (search snippet).
- [S12] Cortex, scorecards and initiatives. https://docs.cortex.io/scorecards/create and https://www.cortex.io/operations/initiatives (search snippets).
- [S13] Linear Docs, initiatives. https://linear.app/docs/initiatives (read in substance).
- [S14] DORA, metrics guidance. https://dora.dev/guides/dora-metrics-four-keys/ (read in substance). Duplicate of [S3] as a source for guidance text; both are the same page.
- [S15] GitLab Docs, value stream analytics. https://docs.gitlab.com/user/group/value_stream_analytics (search snippet).
- [S16] Langfuse Docs, custom dashboards and metrics. https://langfuse.com/docs/metrics/features/custom-dashboards and https://langfuse.com/docs/metrics/overview (search snippets).
- [S17] OpenAI, Codex cloud. https://developers.openai.com/codex/cloud and https://help.openai.com/en/articles/20001545 (search snippets).
- [S18] Cursor Docs, team dashboard and analytics. https://docs.cursor.com/account/teams/dashboard and https://cursor.com/docs/account/teams/analytics (search snippets). Cloud agent settings: https://cursor.com/docs/cloud-agent/settings (search snippet).
- [S19] Moderne Docs, mass run and commit strategies. https://docs.moderne.io/administrator-documentation/moderne-dx/how-to-guides/mass-run-dx and https://docs.moderne.io/user-documentation/moderne-platform/how-to-guides/recipe-execution-and-commits-with-graphql (search snippets).
- [S20] Factory Docs, enterprise controls and admin console. https://docs.factory.ai/docs/enterprise/hierarchical-settings-and-org-control and https://docs.factory.ai/enterprise/enterprise-admin-console (search snippets).
- [S21] Google Jules, docs. https://jules.google/docs/tasks-repos and https://jules.google/docs/review-plan/ (search snippets).
- [S22] Buildkite Docs, cluster insights. https://buildkite.com/docs/pipelines/insights/clusters and https://buildkite.com/docs/pipelines/best-practices/monitoring-and-observability (search snippets).
- [S23] Jellyfish, "Jellyfish vs. Swarmia," https://jellyfish.co/library/jellyfish-vs-swarmia/; LinearB, "Swarmia vs. LinearB," https://linearb.io/compare/swarmia-vs-linearb (vendor-authored; search snippets).
- [S24] Nielsen Norman Group, "Progressive Disclosure." https://www.nngroup.com/articles/progressive-disclosure/ (read in substance).
- [S25] Shneiderman, visual information-seeking mantra (1996), as cited in a secondary dashboard-design deck found by search. Primary not read.
- [S26] Stephen Few, "Why Most Dashboards Fail," Perceptual Edge, 2007. https://blogs.ischool.berkeley.edu/i247s13/files/2013/02/WhyMostDashboardsFail.pdf (PDF returned metadata only; text not extracted). The Perceptual Edge source listing is https://www.perceptualedge.com/articles/Whitepapers/Dashboard_Principles.pdf (returned 404).
- [S27] Google Cloud, GKE fleet management. https://cloud.google.com/kubernetes-engine/docs/concepts/fleet-management (redirected to https://docs.cloud.google.com/kubernetes-engine/docs/concepts/fleet-management, which returned 404 in this run).
- [S28] Wikipedia, "Bullet graph." https://en.wikipedia.org/wiki/Bullet_graph (search snippet).
- [S29] Tableau, "Bullet Graphs." https://www.tableau.com/en-gb/chart/what-is-bullet-graph (search snippet).

Figures in this document come from the cited sources. No figure was estimated. The "four to six" count in R3-1 comes from a secondary dashboard guide found by search, not from NN/g, and is marked as that guide's recommendation where it is used.
