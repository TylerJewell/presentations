# F3: Agents and factory tuning, interface precedents

Status: research input for the fleet interface design. Confidential.
Access date for every web source: 2026-12-10.
Method: web reads only. Most sources are vendor documentation, vendor blogs, or third-party comparisons. Each claim cites a source number in square brackets. Statements marked (inference) are conclusions drawn by the author from the cited facts, not statements made by a source.

Sources are listed at the end as [S1] through [S40], with five "-note" entries [S41-note] to [S45-note] for items read only in part. Where a source was reached only through a search summary and not through a page read, the source entry says so.

## Summary

- Agent-facing context products decide what an agent reads in one of three ways: a file the person writes and the agent loads at start, a curated set the person selects, or a retrieval layer that searches a graph under the reader's permissions. [S6][S7][S13][S18]
- Claude Code, Cursor, Devin and GitHub Copilot store agent context as plain files or short items that a person can open, edit and delete. Auto-written memory exists in Claude Code and Cursor, and Devin proposes items from chat feedback. [S15][S17][S18]
- Uber's published factory is the closest precedent to a fleet. It records skill usage, runs evals on skills, files structured papercut reports, and routes human signals back to skill owners. [S3][S4][S1]
- Uber's skills marketplace uses tiers (domain, core, always-on) and graduation by eval. Uber does not publish cost tiers or cost pools in the sources read. [S4]
- No source read describes an interface that shows a person the before-and-after effect of a change to an agent's context, the way a feature-flag console shows an experiment. Experiment consoles (LaunchDarkly, Statsig) show that effect for product flags. [S22][S25]
- Two products show a per-change evidence path with approvals: LaunchDarkly experiment approvals with an audit log, and GitHub rulesets with an evaluate mode that records what would have passed or failed. [S22][S23][S27]
- LLM gateways (LiteLLM, Portkey, OpenRouter) expose budgets, keys and fallbacks as configuration. Their public material shows spend tracking and budget limits, and it does not show an evidence view for routing changes. [S28]
- Telemetry in these products is designed to exclude prompt text by default. Uber's skill telemetry carries skill name, version and invocation source, with no prompt or file content. Claude Code requires an explicit switch to log prompt content. [S4][S37]
- Developer-productivity research and vendors warn against individual ranking. The SPACE paper treats activity counts as easy to misuse, and Swarmia says it avoids leaderboards. [S38][S40]
- For the fleet, the two audiences need different surfaces. The agent surface is a read path with permissions, provenance and staleness markers. The tuning surface is a change path with a diff, an eval result, an approval and a rollback. [inference]

## Part 1. Agent-facing organizational context

### 1.1 Uber context graph and skills gateway

What the agent reads. Uber reports one linked graph that merges information from 20 to 30 systems, with about 40 million entries across 150 kinds of nodes and edges. The graph covers mobile, backend and data-lake architecture, design docs, Jira, incidents and bugs. [S3]

How it is used. Uber reports that when the same task ran with and without the graph, token use, turns and latency dropped substantially. The article does not give effect sizes. [S3]

Skills. Skills are Markdown files (a SKILL.md with optional scripts and references) in a shared Git repository. Agents load them in three stages: a name and description of about 100 tokens to decide relevance, the body when the skill runs (under 500 lines), and scripts or references only when needed. [S4]

Discovery. A CLI installs skills and plugins across Claude Code, Codex and OpenCode and merges configuration in layers. A find-skills skill ranks skills using evals, run counts and a quality score. [S4]

Gateway. Uber's MCP gateway is the governed entry point for agent tool access. It turns internal APIs into tools with a crawler, and it hosts SaaS tools such as Google, Slack and Jira. Uber reports that a single discovery-and-call tool, compact responses and on-the-fly scripts together cut token use by more than 40 percent, with over 1,000 tools reachable. [S3]

Curation. Skill owners own their skills. Any domain team publishes after one peer approval and a CI check. Core skills get platform-team review on every change. Graduation to a higher tier requires passing evals and usefulness checks. [S4]

Visibility. Skill telemetry, evals and papercuts go to the skill owner. A dashboard groups papercuts by skill. Twelve measures per skill, including usage, retention, cost, latency and errors, appear in Skill Workshop. [S4]

Scale figures and their dates. The sources disagree on scale and the dates differ. The port newsletter reports 2,500 skills and more than 20,000 skill executions a day. [S3] The Uber skills article, dated 2026-11-23, reports more than 5,000 skills one year after October 2025, a marketplace of 5,300+ skills by November 2026, and more than 1 million invocations in one month. [S4] These figures are not reconciled in the sources. Cite the Uber article for the later numbers.

Evidence of effect. Uber reports the graph's token and latency effect without effect sizes. [S3] Uber reports that its skill evals run on real prompts graded on trajectory, with a mix of about 5 percent golden cases, 80 percent real prompts and 15 percent author-judged. [S4] Uber reports ablation tests with a blind judge to check whether a skill, or single words in it, helps. [S4]

### 1.2 GitHub Copilot: custom instructions, Spaces, custom agents

Repository instructions. Repository custom instructions live in .github/copilot-instructions.md and apply to every Copilot interaction in the repository. [S6]

Custom agents. Custom agents are .agent.md files on the default branch, with YAML frontmatter for name, description and tools. A person selects one before starting a session. [S6]

Copilot Spaces. Spaces are created and managed on github.com outside the repository. A space holds curated sources such as files, repositories, pull requests and issues. The docs state that Copilot answers using only the context the person curated. [S6][S8]

Freshness. The Spaces docs tell the person to refresh files, issues and documentation in a space, because out-of-date context can produce inaccurate answers. [S7][S8]

Ordering. A Microsoft Learn module says that leading with the most critical files or instructions improves relevance. This is third-party guidance and no GitHub page confirmed it. [S41-note: search summary only]

Visibility of use. Spaces may link to the sources a response used. [S8] (inference: this is the only per-response citation the sources read show for a Copilot context surface.)

Usage metrics. The dashboard reports at enterprise level. The API returns enterprise-, organization- and user-level records. Export records carry a user identifier and GitHub username. Enterprise reports deduplicate users across organizations and organization reports do not. Access is limited to enterprise owners, billing managers and custom roles with the View Enterprise Copilot Metrics permission. [S9]

Coverage. Metrics come from IDE telemetry only, so users whose IDE telemetry is off are missing. Copilot Chat on GitHub.com and GitHub Mobile are excluded. [S9]

Status. The English docs label usage metrics as public preview. A GitHub changelog dated 2026-02-27 states that Copilot metrics is generally available. The sources conflict on status. [S9][S10]

### 1.3 Sourcegraph context for agents

What the agent reads. Sourcegraph's MCP server exposes code search, navigation, history and Deep Search across the instance's repositories. [S11]

Access. Amp connects with one command. OAuth dynamic client registration is on by default. The docs state that the server is available on Enterprise plans. [S11]

Cody. Cody's agentic context gathering calls MCP tools to pull context into a response. MCP support in Cody is disabled by default and requires an enterprise feature flag. [S12]

Relevance and staleness. The docs read for this brief do not describe a freshness model. Search runs against the live index, so staleness comes from the index, not from a stored snapshot. (inference from the design of a live search tool)

Visibility. Sourcegraph does not describe a per-response record of tool calls in the pages read. Gap noted.

### 1.4 Glean for agents

What the agent reads. Glean builds a knowledge graph over hundreds of applications, mapping people, activity and content. It adds personal graphs of how each employee works. [S13]

Permissions. Connectors import content together with each source application's access rules. Retrieval enforces those permissions, so an answer draws only on what the asking user can already read. [S13]

Citations. Glean says it attaches citations after generating a response so people can check the source. [S13][S14]

Curation. Glean Protect controls who can run, view or edit agents. [S13]

Memory. An MIT AI Agent Index entry says the Glean docs describe long-term memory built on the Enterprise Graph. [S42-note: search summary of index entry]

Status of claims. The sources are Glean's own marketing and blog. Independent evidence was not found. [inference from source mix]

### 1.5 Devin Knowledge

What it is. Knowledge is a library of tips and instructions that Devin recalls across sessions when a trigger description matches. Each item has a trigger description and a short body. [S15]

Creation. A person creates items in the Knowledge tab. Devin also suggests items from chat feedback. A person edits a suggestion before saving or dismisses it. Devin can propose updates to an existing item. [S15]

Organization. Items group into folders and can be pinned to one repository or to all repositories. Devin's docs recommend small items, because Devin can access several at once. [S15]

Promotion. Promoting a user-created item to enterprise scope requires enterprise knowledge management permissions, and it applies only in organizations that belong to an enterprise. [S15][S16]

Roles. The custom-roles page lists a Manage Knowledge permission for creating, editing and deleting organization knowledge. [S16]

Visibility. Users without an enterprise account see only organization knowledge and suggestions. [S15]

Migration. Knowledge is being replaced by Skills, which live in Devin-managed plugins rather than in the repositories. [S15]

Evidence of use. The sources read do not show per-item usage counts or a per-item record of when an item was recalled. Gap noted.

### 1.6 Cursor rules and memories

Rules. Project rules are files in .cursor/rules inside the project and are version-controlled with git. AGENTS.md is a plain-Markdown alternative. [S17]

Memories. Cursor generates memories from chat. A background process or the agent itself creates them, and a person manages them in Cursor Settings. [S17]

Caveat on memories. A third-party course page says memories are not saved automatically and can be reviewed, approved or deleted. This conflicts with the description of background creation. The Cursor memories page was not read because its URL redirected to another domain. [S17][S43-note]

Staleness guidance. The rules docs advise referencing files instead of copying their content, so rules do not drift from the code. A third-party guide says a rule should stay under 500 lines. [S17]

Scope. Rules apply to Agent and Inline Edit and not to Tab completion. [S17]

### 1.7 Claude Code CLAUDE.md and auto memory

Two sources of context. CLAUDE.md files are written by people and load at session start. Auto memory is written by Claude from corrections and preferences and stays on the machine. [S18]

Locations. Project, user and organization CLAUDE.md files load at launch. A managed policy file deployed by IT loads for all users in an organization. Subdirectory CLAUDE.md files load when Claude reads files there. [S18]

Limits. Target under 200 lines for each CLAUDE.md. The first 200 lines or 25KB of the auto-memory index MEMORY.md load at session start. Path-scoped rules load only for matching files. [S18]

Curation. The /memory command lists and opens memory files. Auto memory files are plain Markdown a person can edit or delete. The claudeMdExcludes setting skips ancestor files by path or glob. [S18]

Audit. The /doctor prompt-audit command reports outdated or conflicting instructions and proposes edits. Nothing changes until the person applies them. [S18]

Scope of memory. Auto memory is per repository and is shared across worktrees on one machine. Files are not shared across machines or cloud environments. [S18]

Hooks for must-run rules. The docs say that instructions which must run at a fixed point should be hooks, because hooks run regardless of what the model decides. [S18]

Inspection. An InstructionsLoaded hook logs which files loaded, when and why. [S18]

### 1.8 Factory org memory

Two layers. Factory's memory layer stores facts as User Memory (private) or Organization Memory (shared). Admins edit Organization Memory. The docs say secret scrubbing removes API keys and similar credentials before storage. [S19]

Content. The GA announcement describes org and user memory capturing decisions, docs and run-books. [S19]

Retrieval. Factory's essay argues against loading whole repositories into a prompt. It selects the most relevant context for each model call and criticizes naive vector retrieval for structured codebases. [S21][S20]

Integrations. Native connections include Linear, Jira, Slack, GitHub, Sentry and PagerDuty, and Factory supports MCP. [S19]

Caveat. Factory's performance figures are self-reported, and the 43 percent context-usage figure comes from one demo. [S21]

### 1.9 MCP servers that expose organizational history

Not searched as a category. The brief names this pattern. The Sourcegraph and Uber gateway material in 1.1 and 1.3 is the only evidence read. (gap)

### 1.10 Comparison of Part 1 products

| Product | What the agent reads | Who decides relevance | Staleness handling | Person curates or corrects | Use shown to people |
| --- | --- | --- | --- | --- | --- |
| Uber context graph | Linked graph of 20 to 30 systems [S3] | Not stated | Not stated | Not stated | Token and latency effect reported in the article [S3] |
| Uber skills | SKILL.md loaded in three stages [S4] | Agent by name and description [S4] | Evals and usefulness checks for tier graduation [S4] | Owner, peer approval, platform review for core [S4] | Twelve measures per skill, dashboard by skill [S4] |
| GitHub custom instructions | Repository file, always loaded [S6] | Always on [S6] | Not stated | Edit the file in a pull request [S6] | Not stated in pages read |
| GitHub Spaces | Curated files, repos, PRs, issues [S6][S8] | Curator [S8] | Refresh advised [S7][S8] | Curator adds and removes sources [S8] | Optional source links [S8] |
| Sourcegraph MCP | Live search over the instance [S11] | Agent query [S12] | Live index (inference) | Admin enables MCP [S12] | Not stated |
| Glean | Permission-filtered graph [S13] | Graph ranking and personal graph [S13] | Connector sync (inference) | Glean Protect roles [S13] | Citations [S13][S14] |
| Devin Knowledge | Items matched by trigger description [S15] | Trigger text [S15] | Suggested updates to items [S15] | Create, edit, dismiss, promote [S15][S16] | Not stated in pages read |
| Cursor rules | Files in .cursor/rules [S17] | Glob or always-on, per rule (inference from rule types) | Reference files, not copies [S17] | Edit files in git [S17] | Not stated |
| Cursor memories | Generated from chat [S17] | Agent or background process [S17] | Not stated | Review and delete in settings [S17] | Not stated |
| Claude Code CLAUDE.md | Files loaded at launch and on demand [S18] | Path scope and location [S18] | /doctor prompt-audit [S18] | Edit via /memory, exclude via claudeMdExcludes [S18] | InstructionsLoaded hook [S18] |
| Claude Code auto memory | MEMORY.md first 200 lines or 25KB [S18] | Claude writes, reads at start [S18] | Claude edits and prunes topic files [S18] | Open, edit, delete via /memory [S18] | "Saved N memories" messages [S18] |
| Factory memory | Org and user facts [S19] | Retrieval selects per call [S21] | Not stated | Admins edit org memory [S19] | Not stated |

### 1.11 What the agent-facing products share

- Every product stores context as a file or a short item that a person can open. No read product stores context only in an opaque index. [S6][S15][S17][S18][S19]
- Every product that auto-writes context puts the write behind a review step, or it keeps the write local. Claude Code keeps auto memory per machine, and Cursor shows memories for review. Devin proposes items that a person edits or dismisses. [S15][S17][S18]
- Uber is the only product read that gates an agent-written artifact (a skill) through evals and tiers before the artifact reaches general use. [S4]
- None of the products read describes a way for an agent to learn that a past precedent failed. Devin's suggestions update items after feedback, but the sources do not describe a record of outcomes. (inference from the absence of outcome records in the pages read)

## Part 2. Learning loops that improve an agent factory

### 2.1 Uber paper-cut loop

What is logged. The factory logs problems the agent hits while working, such as a timeout or an inaccessible data source. [S1]

Fix and gate. An agent fixes the problem, and an eval checks the fix before and after. [S1]

Human role. People still triage. [S1]

Sample rule. Before a fix is written, the team collects several samples of a problem so the fix generalizes. [S1]

Papercut records. Agents file structured papercut reports with the always-on log-papercut skill. Reports group by skill on one dashboard. Each papercut is grouped, triaged, root-caused, fixed, evaluated, approved and checked for regressions. Thousands were filed in three months and hundreds were fixed. [S4]

Human signals. PR comments and rejections feed back into skill improvements and the eval set. [S4]

### 2.2 Uber review-rule loop

Start. Each team starts its review rules from past incidents and bugs with a bootstrap skill. [S1]

Continuation. Bugs that still get through are encoded into self-evolving review rules. [S1]

Anti-overfitting. Every rule change is battle-tested by an adversary and tuned to avoid overfitting. [S1] The source states this sentence and does not describe the adversary's method. Treat the mechanism as undisclosed.

Status. The article says the loop started in labs and is moving to dogfooding and beta with a small number of teams. [S1]

Monthly mining. Uber mines incident reviews each month for new maintenance skills. [S3]

Scheduling. Maintenance loops run on Sunday, when CI has spare capacity, and cap how many diffs land on an engineer's Monday. [S3]

### 2.3 Uber review evaluation (uReview)

Golden set. A curated set of commits with annotated issues scores precision, recall and F1. [S5]

Addressed check. The tool re-runs five times on the final commit to decide whether a posted comment was addressed, because the model is stochastic. [S5]

Reported results. Engineers mark 75 percent of comments as useful, and over 65 percent of posted comments are addressed. [S5]

Model choice. Uber periodically re-evaluates newer models on the benchmark and picks the combination with the highest F1. [S5]

Note. The uReview post dates 2025-08-12 and predates the review-rule loop in S1. The two are related by design (inference).

### 2.4 Eval-driven prompt and skill changes

Braintrust. Braintrust connects prompt versions with datasets, scorers and experiment comparisons. Experiment comparison shows score changes and case-level regressions between versions. Its GitHub Action runs experiments and posts results to pull requests. [S29] These claims come from Braintrust's own articles.

Promptfoo. Promptfoo is an open-source CLI for prompt regression tests in CI. Its GitHub Action evaluates prompts that change in a pull request and posts a before-and-after comparison. [S30] The source is a third-party article.

LangSmith. Its strength is tracing. When a regression appears, it shows the step in the chain where the failure happened. [S44-note: search summary only]

Combined pattern. Sources describe running Promptfoo in CI, Braintrust for sign-off and LangSmith for debugging. Version history shows what changed but does not score whether the change helped. [S29][S30]

Gap. The vendor pages on pricing and licensing were not read.

### 2.5 Self-improving agent research with human triage

Rule accumulation from review. One preprint proposes a closed loop where the agent runs a self-review checklist, a human reviewer gives feedback, and accepted comments become rules in a version-controlled instruction file loaded next session. No weights change. [S31] The paper is a preprint dated 2607 and its identifier should be verified before citing.

Eval-gated skill generation in production. Salesforce describes a skill that generates other skills. Modified code passes a three-tier evaluation. Any regression aborts the run. Passing configurations open a draft pull request for human review. Later cycles made smaller refinements until runs aborted for lack of signal, which the post treats as the loop working. [S32]

Governance. An essay argues that self-improvement is release engineering: diff the change, validate it, keep a rollback path and require human review before promotion. Its point is that the agent that wrote a change should not be the only voter on keeping it. [S33]

Evolutionary search. The Darwin Gödel Machine uses evaluation logs to diagnose and propose self-modifications to a coding agent. [S34]

Skill evolution. CODESKILL proposes learning self-evolving skills for coding agents. The abstract was read only through search, and its method was not verified. [S35]

Certified evolution. A paper titled "Certified Long-Horizon Code Agent Evolution via Validation-Gated Skill Optimization" was seen only in a reference list. Its method and results were not verified. [S45-note]

### 2.6 Akka Optimize routing and grading (public claims)

Cost view. Akka's Optimize page describes a view of what each AI call costs, with spend attributed to an owner, and routing of each task to the cheapest capable model within budgets. [S36]

Routing policies. Per-task routing policies are written by the customer. Changing the model for a class of work changes no agent code. [S36]

Grading. Akka says it grades production traffic continuously, so every class carries a measured score for each model that has run it. A model that does not hold its grade is not promoted. [S36]

Cost claims. Akka's page claims token cost cuts of up to 80 percent with small language models. Its efficiency page says the customer-reported figures are not independently published. [S36]

Training. Akka says it tunes an open-weight base of 4 to 12 billion parameters with reinforcement learning, using the customer's evaluations as the grader. [S36]

Gap. No public layout of the Optimize dashboard was read. Akka describes the grading mechanism in prose only.

### 2.7 How products show a change improved something

| Product | Shows effect | Before and after | Gate before rollout | Source |
| --- | --- | --- | --- | --- |
| Uber skills | Twelve measures per skill, eval results [S4] | Eval before and after a fix [S1] | Eval and peer approval, platform review for core [S4] | S1, S4 |
| Uber uReview | Precision, recall, F1 on golden set [S5] | Re-run comparison of models [S5] | Model with highest F1 chosen [S5] | S5 |
| Braintrust | Experiment comparison with case-level regressions [S29] | Yes, between versions [S29] | GitHub Action on pull request [S29] | S29 |
| Promptfoo | Before-and-after comment on pull request [S30] | Yes [S30] | CI check [S30] | S30 |
| Salesforce skill loop | Regression aborts run [S32] | Yes [S32] | Three-tier evaluation, draft pull request [S32] | S32 |
| Akka Optimize | Measured score per model per class [S36] | Not stated | Not promoted below grade [S36] | S36 |
| Claude Code /doctor prompt-audit | Findings with proposed edits [S18] | Not stated | Nothing changes until applied [S18] | S18 |

Observation. Only the eval tools and Uber's skills pipeline show a before-and-after comparison as the unit of evidence. The agent-context products in Part 1 show no such comparison. (inference from the pages read)

## Part 3. Tuning interfaces

### 3.1 LaunchDarkly: approvals and guarded rollouts

Experiment approvals. Reviews can be required before an experiment starts, changes, stops or ships. The audit log records each approval request, decision and application, with the requester and approver. [S22][S23]

Self-approval. Self-approval prevention is optional and an organization must enable it. [S22]

Setup. Experiment approvals work like flag approvals. An admin enables them at the environment level if flag approvals are not already on. [S22]

Guarded rollouts. A guarded rollout compares a new variation with the original using attached metrics. On a regression, LaunchDarkly notifies the maintainer or rolls back. [S24]

Constraints. A flag cannot carry two guarded rollouts, a progressive rollout or an experiment at the same time, and a migration flag cannot take one. [S24]

Audit log. The audit log keeps a running record of flag changes in each environment. [S22]

Gap. The sources do not describe how guarded rollouts interact with approvals.

### 3.2 Statsig: holdouts, layers and impact

Holdouts. Holdouts withhold a feature from a group to measure cumulative impact across launches and experiments. [S25]

Automatic impact. Pulse measures each feature's effect on core, performance and business metrics. [S25]

Layers. Layers keep experiments mutually exclusive and lock once an experiment starts, so results do not contaminate one another. [S25][S26]

Gates. Feature gates are flags, and they can be paired with analytics to segment groups by gate assignment. [S25]

Dashboards. Dashboards gather metrics, experiments and gates in one shared surface. A velocity dashboard tracks experiments and gates shipped over time and exports to PDF. [S25]

Results. Results break down by user property and report aggregated business impact across metrics. [S25]

Caution. A reviewer on AWS Marketplace reports that the interface becomes cluttered when many experiments or gates exist. [S25]

Gap. Statsig's dashboards were read through its marketing pages only.

### 3.3 GitHub rulesets: evaluate mode across an organization

Evaluate mode. A ruleset in evaluate mode produces audit results without blocking merges. The check still runs and is not required to pass. [S27]

Review of effect. Evaluate mode shows what would have passed or failed if the ruleset were active. The same data comes from the rule-suites API, which can filter to evaluate mode. [S27]

Promotion. An admin switches the ruleset from evaluate to active after testing its effect. [S27]

Required workflows. Organization rulesets can require workflows to succeed before merge. The 2023 announcement ties this feature to Enterprise Cloud. [S27]

Caveat. Several of the results were Enterprise Server versions. The bypass and branch behavior may differ by version and were not verified. [S27]

### 3.4 LLM gateways: budgets, keys, routing

LiteLLM. The open-source proxy covers virtual keys, team budgets, spend tracking and fallbacks. It runs as one Docker image with optional Postgres for budget tracking. [S28] A LiteLLM blog post describes spend visibility for an auto router. [S28]

Portkey. The open-source gateway supports fallbacks on specified errors. Virtual keys and budgets sit mainly in the hosted layer, and the control plane is closed. [S28]

OpenRouter. OpenRouter is a hosted API with built-in routing and fallback. Per-key spend limits draw on prepaid credit. It is closed source and accepts only bring-your-own keys. [S28]

Disagreement. Sources disagree on whether Portkey can use OpenRouter as an upstream provider. OpenRouter's own blog says it can. [S28]

Gap. The sources are third-party comparisons, and vendor pricing and licensing claims vary. None of the sources read describes an evidence view for a routing change.

### 3.5 Cost governance tiers

Uber skills tiers. Uber's skill marketplace has three tiers: domain (publish after peer approval and CI), core (platform review on every change) and always-on (about 100 skills enabled for everyone). Moving up a tier requires evals and usefulness checks. [S4]

Uber cost pools. The brief names two cost pools and default tiers. The Uber sources read describe skill tiers and a model gateway, but they do not describe cost pools. Treat cost pools as unverified. [S1][S3][S4]

Uber LLM gateway. All model calls pass through the LLM gateway, which tags each request to a project, user and team for real-time tracing. The gateway handles more than 100 million model requests a day across 800 projects. [S3] Tagging by user is a surveillance-adjacent design. See Part 4.

Uber model choice. A smaller, faster model reviews code on the developer's machine, and a larger, slower model reviews in CI. [S3]

### 3.6 Akka Optimize routing experiments (public)

Public pages describe routing by policy and grading, as in 2.6. [S36] No public routing-experiment interface was read. Gap.

### 3.7 Comparison of tuning surfaces

| Product | Change path | Approval | Rollback | Effect view |
| --- | --- | --- | --- | --- |
| LaunchDarkly | Flag and experiment edit [S22] | Required review, self-approval block [S22] | Guarded rollout auto-rollback [S24] | Experiment results, audit log [S22][S25] |
| Statsig | Gate, layer, experiment [S25] | Not stated in pages read | Gate off [S25] (inference) | Pulse, holdouts, dashboards [S25] |
| GitHub rulesets | Ruleset edit at org level [S27] | Admin [S27] | Switch to evaluate [S27] (inference) | Evaluate results, rule-suites API [S27] |
| LiteLLM, Portkey, OpenRouter | Budget, key, fallback config [S28] | Not stated | Fallback order [S28] | Spend tracking [S28] |
| Akka Optimize | Routing policy by class [S36] | Not stated | Not stated | Score per model per class [S36] |
| Uber skills | Pull request to skill repo [S4] | Peer approval or platform review [S4] | Not stated | Twelve measures per skill [S4] |

## Part 4. Privacy and trust

### 4.1 What leaves a developer's machine

Claude Code. Claude Code exports metrics, events and optional traces through OpenTelemetry. Prompt content is governed by a separate switch, and the guide read lists OTEL_LOG_USER_PROMPTS=1 as the switch that enables it, which implies it is off by default. The default was not confirmed in the page read. [S37]

Managed control. Organization admins deploy managed settings to enforce telemetry and privacy controls across machines. Project settings files cannot turn telemetry on, change its destination or capture content, and the repository's settings files ignore the exporter variables. [S37]

Admin console caveat. The admin console's OpenTelemetry setting applies to Cowork sessions only. [S37]

Uber skill telemetry. Agent hooks send OpenTelemetry events with skill name, version and whether the agent or the user invoked it. The events contain no prompt text and no file contents. [S4]

Uber LLM gateway. The gateway strips more than 20 kinds of personal data and runs a guard of five smaller models under 100 milliseconds. [S3]

Copilot metrics. Per-user records exist in the API and the export. The dashboard shows enterprise aggregates. [S9]

### 4.2 Opt-in and redaction

- Telemetry in Claude Code is controlled by admin-managed settings, not by a repository file. [S37]
- Factory scrubs secrets from stored memory before storage. [S19]
- Glean enforces source permissions at retrieval, so the graph does not widen access. [S13]
- Uber's skill telemetry excludes prompt text by design. [S4]

### 4.3 Anti-ranking positions

- Swarmia says its git analytics show no leaderboards ranking developers or teams. Its blog says the team is the unit that matters. [S38] These are vendor positions.
- DX's co-founder writes that developer productivity means how frictionless work is, not the individual performance of a developer. [S39] The source for this quote is a search summary. The DX policy on per-person views was not found. [S39]
- The SPACE paper calls activity the most ubiquitous productivity measure and often the most misused. It warns that activity can rise while productivity falls during firefighting. [S40]
- The SPACE paper warns that a developer who optimizes only for personal productivity can reduce team productivity. [S40]
- Packt's secondary guide says such measures should never be used to penalize or reward developers. This is the publisher's advice and not a quote from the authors. [S40]
- The SPACE paper recommends multiple dimensions: satisfaction, performance, activity, collaboration and efficiency. [S40]

### 4.4 Guardrails for people who are watched

- Do not show a person a rank. Show a team, a skill or a class of work. (inference from 4.3)
- Show the agent's own cost and outcome per class, not per developer. (inference from 2.6 and 4.1)
- Keep prompt text out of fleet data by default. Uber and Claude Code both separate prompt content from metrics. [S4][S37]

## Part 5. Interface requirements

Two surfaces are required. Requirements carry an identifier, a source, and a label for table stakes (TS) or differentiating (D).

### 5.1 Agent-readable fleet surface

- A1. The read path returns a record with its source, date and owner. (TS. Every Part 1 product stores context as an openable item, so provenance is expected.) [S6][S15][S17][S18]
- A2. The read path filters results by the permissions of the asking user or the asking agent. (TS. Glean enforces permissions at retrieval.) [S13]
- A3. Each record carries a last-verified date and a trigger or scope that says when it applies. (TS. Devin uses trigger descriptions; Cursor scopes rules by file.) [S15][S17]
- A4. Each record carries the number of times it was used and the outcome of those uses. (D. No read product shows outcomes per item.) [S4][S15]
- A5. The agent can cite the record it used, and a person can open the cited record. (TS. Glean and Copilot Spaces both cite.) [S8][S13]
- A6. Only records that passed an eval or an approval reach general reads. (D. Uber gates skills by tier.) [S4]
- A7. A failed precedent is recorded as a failure with the check that failed. (D. Not seen in read products; inference from 1.11.)
- A8. The read path returns short records. Claude Code loads 200 lines and Uber loads skills in stages. (TS. Both products bound context size.) [S4][S18]
- A9. Retrieval is per item and returns a relevance reason, not only a score. (D. Factory argues for selection per call.) [S21]
- A10. Secrets and personal data are removed before a record is stored. (TS.) [S3][S19]
- A11. A person can edit, dismiss, pin or delete a record. (TS. Devin, Claude Code /memory and Cursor settings.) [S15][S18][S17]
- A12. A person can exclude a record from a single run. (TS. claudeMdExcludes.) [S18]
- A13. Auto-written records enter a review queue before general reads. (D. Devin suggestions and Cursor memories are reviewed; Claude Code auto memory is local-only.) [S15][S17][S18]

### 5.2 Factory-tuning surface

- T1. Every change is a diff with before and after values, the author, and the time. (TS. LaunchDarkly audit log, GitHub ruleset history.) [S22][S27]
- T2. A change to a default check, budget, approval threshold or model route can be set to evaluate mode before it binds. (TS. GitHub evaluate mode.) [S27]
- T3. A change carries an eval result on a fixed golden set before promotion. (TS. Uber golden set, Promptfoo CI.) [S5][S30]
- T4. The eval result shows case-level regressions, not only an average. (D. Braintrust case-level comparison.) [S29]
- T5. Approval is required for a change, and the author cannot approve it. (TS. LaunchDarkly self-approval prevention.) [S22]
- T6. A change can be rolled back to a stored prior version. (TS. Guarded rollout rollback.) [S24]
- T7. A guarded change reports its effect on a holdout group, not only on the population. (D. Statsig holdouts.) [S25]
- T8. Layers or namespaces prevent two changes from acting on the same outcome. (D. Statsig layers.) [S25][S26]
- T9. Spend and grade are shown per class of work, per model and per budget owner. (D. Akka Optimize and LiteLLM budgets.) [S36][S28]
- T10. Fleet metrics for individuals are not shown in a ranked list. (TS. Swarmia, SPACE.) [S38][S40]
- T11. A metric that reads an individual is labelled as such and is opt-in. (TS. Copilot per-user records exist only in exports.) [S9][S37]
- T12. Changes that alter prompts or skills run a before-and-after comparison on the eval set. (TS. Braintrust, Promptfoo, uReview.) [S29][S30][S5]
- T13. Self-generated changes are proposed to a person and not applied (D. Salesforce draft pull request, DGM logs.) [S32][S33]
- T14. Maintenance work is scheduled into a window and capped per person. (D. Uber runs maintenance on Sunday and caps diffs per engineer.) [S3]

Table stakes in this list are A1, A2, A3, A5, A8, A10, A11, A12, T1, T2, T3, T5, T6, T10, T11, T12. Differentiating items are A4, A6, A7, A9, A13, T4, T7, T8, T9, T13, T14.

## Part 6. Risks and product guards

| Risk | How products guard against it | Source |
| --- | --- | --- |
| Agent learns from a bad precedent | Eval gate before promotion; Uber adversary against rule changes; Uber ablation with blind judge | [S1][S4] |
| Stale context | Refresh advised; references instead of copies; trigger and staleness metadata | [S7][S17][S15] |
| Self-reinforcing rules | Human review before a generated rule is kept; the agent that wrote a change does not vote on it | [S31][S33] |
| Regression hidden by an average | Case-level comparison; 70 to 90 percent pass suites judged more useful than 100 percent | [S29][S4] |
| Overfitting to a small set | Samples collected before a fix; adversary on rule changes; 5 percent golden cases in the mix | [S1][S4] |
| Silent cost growth | Per-model spend and budgets; per-team tagging | [S28][S36][S3] |
| Surveillance of individuals | Enterprise aggregates on dashboards; per-user only in exports; no prompt content in telemetry | [S9][S4][S37] |
| Ranking developers | No leaderboards; team as unit; activity counts treated as unreliable | [S38][S40] |
| Secrets in memory | Secret scrub before storage | [S19] |
| Permission leakage | Retrieval under the user's permissions | [S13] |
| Prompt injection in stored context | Not addressed in the sources read (gap) | - |
| Feedback loop hides failures | Failed check recorded as a failure (no read product confirms this; inference) | - |

Note on feedback loops. The Uber paper-cut loop and the review-rule loop both feed fixes back into the factory. Neither source reports a measured case where a fix made a later failure worse. (inference from the absence of a reported case)

Note on ranking pressure. Tiered access and per-team tagging can become a ranking of teams. The sources do not address this. (inference)

## Part 7. Open interface questions

### Q1. Does the agent read records directly, or through a search tool?

- Option A: Load a fixed set of records at the start of each run, as Claude Code does with CLAUDE.md. Predictable, bounded in size, and stale between edits. [S18]
- Option B: Search records on demand per step, as Glean and Sourcegraph do. Fresher and more precise, with harder provenance. [S13][S11]
- Option C: Both. Fixed core records plus on-demand search for history.
- Recommendation: Option C. The fixed core holds the few records every run needs, and the search tool serves history, which is large. The agent cites every record it reads. (inference)

### Q2. How does a failed precedent enter the read path?

- Option A: A person writes a record after review, as Devin and Copilot Spaces do. [S15][S8]
- Option B: The factory writes a record automatically when an eval fails, then a person reviews it. [S4][S31]
- Option C: The factory records a failure as an outcome on the original idea, and it becomes a record only after review.
- Recommendation: Option C. Outcome data is per idea, and no read product shows it. Records are reviewed before an agent reads them. (inference)

### Q3. How is staleness shown to the agent?

- Option A: Date stamp only.
- Option B: Date stamp plus last-verified date and a check that re-runs against the current system. Uber re-evaluates skills and the model choice on each release. [S5][S4]
- Option C: Date stamp, and a record that fails its check is hidden from reads until it is re-verified.
- Recommendation: Option B. A check that re-runs is the only staleness signal that does not depend on a person noticing. (inference)

### Q4. Can a person see what an agent read during a run?

- Option A: No. Sources cited in the final answer only.
- Option B: Yes, a list of records read, linked from the run. Copilot Spaces links sources in the answer. [S8]
- Option C: Yes, with the reason each record matched. Factory selects per call, and the reasons are not shown in the pages read. [S21]
- Recommendation: Option B, with the match reason added later. The list is needed to debug a bad answer. (inference)

### Q5. Are tuning changes applied directly or through evaluate mode?

- Option A: Direct apply with an audit log, as LaunchDarkly does without guarded rollout. [S22]
- Option B: Evaluate mode for every change, then promotion, as GitHub rulesets do. [S27]
- Option C: Evaluate mode for changes that affect cost or approval, direct apply for changes to prompt wording with an eval attached.
- Recommendation: Option B for thresholds, budgets and approvals, because a silent change to an approval threshold changes who can ship. Option C for wording. (inference)

### Q6. What counts as evidence that a change helped?

- Option A: The eval score on a fixed golden set. [S5][S29]
- Option B: The eval score plus a live comparison on a holdout group. [S25]
- Option C: Option B with a minimum sample, so one run cannot promote a change.
- Recommendation: Option C. Uber's samples-before-fix rule is the same idea applied to fixes. [S1] The minimum sample size is unknown and needs a decision. (open)

### Q7. Where is the per-person boundary?

- Option A: Per-person data is not collected. Only per-team and per-skill.
- Option B: Per-person data is collected for the person and never shown to a manager. Copilot metrics exports include user records for enterprise owners. [S9]
- Option C: Per-person data is opt-in, visible to the person, and aggregated before any manager sees it.
- Recommendation: Option A for the fleet views, and no per-person data in the tuning surface. The reason is that the SPACE paper and the vendor positions in 4.3 both warn against individual metrics. [S40][S38] (inference)

### Q8. How do budgets and routes get owners?

- Option A: Budget per team, tag per request, as Uber's gateway does. [S3]
- Option B: Budget per idea class, as in Akka Optimize's description of spend per owner. [S36]
- Option C: Budget per fleet scope (system, many systems, organization), with class tags underneath.
- Recommendation: Option C. The three scopes in the brief map to three budget owners, and class tags keep spend readable without ranking people. (inference)

### Q9. Who approves a change to an agent's default check?

- Option A: Owner of the system.
- Option B: Owner plus platform review for org-wide defaults, as Uber does for core skills. [S4]
- Option C: Tiered: system owner for system scope, platform owner for org scope, with one peer approval and a CI check.
- Recommendation: Option C. It mirrors Uber's domain and core tiers. [S4] (inference)

### Q10. Does an auto-written record enter the read path before review?

- Option A: No. Review first, as Devin and Cursor do. [S15][S17]
- Option B: Yes, local only, as Claude Code auto memory does. [S18]
- Recommendation: Option A for fleet records. Option B is suitable only for a person's own notes. (inference)

## Part 8. Gaps and unverified items

- The LinkedIn article fetch did not describe the context graph or the skills gateway in detail. The description of those comes from the port newsletter. [S1][S3]
- The PortCon deck fetch returned only a title. Its slides were not read. [S2]
- The Cursor memories page redirected to another domain on two attempts and was not read. [S43-note]
- Sourcegraph, Glean, Statsig, Factory, LangSmith, Promptfoo, Braintrust and the gateways were read through search summaries or vendor pages, not in full. Claims from them are marked as such.
- The Uber cost pools and default cost tiers are not in the sources read.
- The Uber anti-overfitting adversary is named but not described. [S1]
- DX's policy on individual metrics was not found. [S39]
- No source read gives a measured effect of an agent's context on outcome quality, other than Uber's token and latency figures and the uReview precision and recall figures. [S3][S5]
- The CODESKILL, Certified Evolution and behavioral-rules papers were seen as abstracts or reference lists. Their identifiers look unusual and should be checked before citation. [S31][S35][S45]
- Vendor claims about Akka Optimize, Glean, Statsig and Sourcegraph are vendor statements. No independent verification was found.
- No MCP-server-as-history product was researched as a category. Gap 1.9.
- No source on prompt injection in stored organizational context was read. Gap in Part 6.

## Part 9. Sources

Access date for all entries: 2026-12-10.

- [S1] Adam Huda, "The Infinite Improbability of Factory Engineering at Uber," LinkedIn Pulse, 2026-12-09. https://www.linkedin.com/pulse/infinite-improbability-factory-engineering-uber-adam-huda-n2lwc. Read: page fetch, paper-cut and review-rule loops only.
- [S2] Uber, PortCon 2026 deck. https://eng.uber.com/slides/portcon/deck.html. Read: fetch returned a title only.
- [S3] Port newsletter, "How Uber built a software factory." https://newsletter.port.io/p/how-uber-built-a-software-factory. Read: page fetch.
- [S4] Uber, "Optimizing Uber's agent skills," dated 2026-11-23. https://www.uber.com/blog/optimizing-ubers-agent-skills/. Read: page fetch.
- [S5] Uber, "uReview," dated 2025-08-12. https://www.uber.com/blog/ureview/. Read: search summary; the search summary reports the stated figures.
- [S6] GitHub Docs, "Customize Copilot for your project." https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-copilot-overview. Read: page fetch.
- [S7] GitHub Docs, "Create Copilot Spaces." https://docs.github.com/en/copilot/how-tos/provide-context/use-copilot-spaces/create-copilot-spaces. Read: search summary.
- [S8] GitHub Docs, "Copilot Spaces" (responsible use). https://docs.github.com/en/copilot/responsible-use/copilot-spaces. Read: search summary.
- [S9] GitHub Docs, "About Copilot usage metrics." https://docs.github.com/en/copilot/concepts/billing-and-usage/copilot-usage-metrics/copilot-metrics. Read: search summary.
- [S10] GitHub Changelog, "Copilot metrics is now generally available," 2026-02-27. https://github.blog/changelog/2026-02-27-copilot-metrics-is-now-generally-available. Read: search summary.
- [S11] Sourcegraph, "Sourcegraph MCP Server." https://sourcegraph.com/docs/api/mcp. Read: search summary.
- [S12] Sourcegraph Docs, "Agentic Context Fetching." https://sourcegraph.com/docs/cody/capabilities/agentic-context-fetching. Read: search summary.
- [S13] Glean, "Enterprise Graph." https://www.glean.com/enterprise-context/enterprise-graph. Read: search summary.
- [S14] Glean, "From enterprise search to enterprise context: what AI agents actually need." https://www.glean.com/blog/from-enterprise-search-to-enterprise-context-what-ai-agents-actually-need. Read: search summary.
- [S15] Devin Docs, "Knowledge." https://docs.devin.ai/product-guides/knowledge. Read: search summary.
- [S16] Devin Docs, "Custom roles." https://docs.devin.ai/enterprise/custom-roles. Read: search summary.
- [S17] Cursor Docs, "Rules." https://docs.cursor.com/context/rules. Read: search summary. Memories: https://cursor.com/docs/context/memories, search result only; fetch redirected.
- [S18] Anthropic, Claude Code Docs, "How Claude remembers your project." https://code.claude.com/docs/en/memory. Read: page fetch, with a grep over the saved copy.
- [S19] Factory Docs, "Memory." https://docs.factory.ai/user-guides/memory. Read: search summary.
- [S20] Factory Docs, "Memory as context." https://docs.factory.ai/web/core-concepts/context/memory-as-context. Read: search summary.
- [S21] Factory, "The context window problem." https://www.factory.ai/context-window-problem. Read: search summary.
- [S22] LaunchDarkly, "Introducing experiment approvals." https://launchdarkly.com/blog/introducing-experiment-approvals/. Read: search summary.
- [S23] LaunchDarkly Changelog, "Experiment approvals." https://launchdarkly.com/changelog/experiment-approvals/. Read: search summary.
- [S24] LaunchDarkly Docs, "Guarded rollouts." https://launchdarkly.com/docs/home/releases/guarded-rollouts. Read: search summary.
- [S25] Statsig, "All features." https://statsig.com/features. Read: search summary.
- [S26] Statsig, "Layers UI improvements." https://statsig.com/updates/update/layer_ui_improvement. Read: search summary.
- [S27] GitHub, "Enforcing code reliability by requiring workflows with GitHub repository rules," 2023-10-11. https://github.blog/enterprise-software/ci-cd/enforcing-code-reliability-by-requiring-workflows-with-github-repository-rules/. Also GitHub Docs, "Managing rulesets for repositories in your organization" https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-organization-settings/managing-rulesets-for-repositories-in-your-organization, and REST rule suites https://docs.github.com/en/rest/orgs/rule-suites. Read: search summaries.
- [S28] Gateway comparisons: Geekflare, "LiteLLM" https://geekflare.com/open-source/litellm/; Portkey gateway https://github.com/Portkey-AI/gateway; OpenRouter, "OpenRouter vs Portkey" https://openrouter.ai/blog/insights/openrouter-vs-portkey/; LiteLLM docs, "auto router spend visibility" https://docs.litellm.ai/blog/auto-router-spend-visibility. Read: search summaries. Third-party comparisons carry vendor interest.
- [S29] Braintrust, "How to build a prompt CI/CD pipeline" https://www.braintrust.dev/articles/how-to-build-a-prompt-ci-cd-pipeline; "A/B testing LLM prompts" https://www.braintrust.dev/articles/ab-testing-llm-prompts. Read: search summaries. Vendor material.
- [S30] Alex Rodrigues, "Testing LLM prompts like code: regression evals in CI/CD with promptfoo," Medium. https://medium.com/@alexrodriguesj/testing-llm-prompts-like-code-regression-evals-in-ci-cd-with-promptfoo-5242b4dcb9be. Read: search summary. Third-party.
- [S31] "Self-Improving AI Coding Agents Through Accumulated Behavioral Rules: A Closed-Loop Framework," Hugging Face papers, identifier 2607.13091. https://huggingface.co/papers/2607.13091.md. Read: search summary. Identifier to be verified.
- [S32] Salesforce Engineering, "Closing the loop: how to build self-improving AI systems with automated feedback loops." https://engineering.salesforce.com/closing-the-loop-how-to-build-self-improving-ai-systems-with-automated-feedback-loops/. Read: search summary.
- [S33] Harry Floyd, "Self-Improvement Is Release Engineering," Substack. https://harryfloyd.substack.com/p/self-improvement-is-release-engineering. Read: search summary. Essay.
- [S34] Zhang et al., "Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents," arXiv 2505.22954. https://arxiv.org/pdf/2505.22954. Read: search summary.
- [S35] "CODESKILL: Learning Self-Evolving Skills for Coding Agents," arXiv 2605.25430. https://arxiv.org/pdf/2605.25430. Read: search summary. Identifier to be verified.
- [S36] Akka, "Optimize." https://akka.io/platform/optimize, and https://akka.io/offerings/optimize; "Efficiency." https://akka.io/efficiency. Read: search summaries of Akka pages. Vendor material.
- [S37] Anthropic, Claude Code Docs, "Monitoring usage." https://code.claude.com/docs/en/monitoring-usage. Read: search summary. Plus the grep of the memory page for managed settings.
- [S38] Swarmia, "Your developer productivity metrics might be missing the whole point." https://www.swarmia.com/blog/developer-productivity-metrics-missing-the-point/; Swarmia, "A better alternative to Git analytics tools." https://www.swarmia.com/git-analytics/. Read: search summaries. Vendor material.
- [S39] Abi Noda (DX) statement on developer productivity, as reported in a search summary. No single URL was confirmed. The ACM Queue article https://queue.acm.org/detail.cfm?id=3595878 appeared in results, and its authorship was not confirmed. Read: search summary.
- [S40] Forsgren, Storey et al., "The SPACE of Developer Productivity," ACM Queue, https://queue.acm.org/detail.cfm?id=3454124; CACM https://cacm.acm.org/practice/the-space-of-developer-productivity. Read: search summary. Packt and Pluralsight secondary guides were read as summaries and are marked as secondary where cited.
- [S41-note] Microsoft Learn module on Copilot Spaces, context ordering. Read: search summary only.
- [S42-note] MIT AI Agent Index entry for Glean Agents, https://aiagentindex.mit.edu/2025/glean-agents. Read: search summary only.
- [S43-note] Cursor memories URL https://cursor.com/docs/context/memories. Fetch redirected to a non-Cursor domain on two attempts. Not read.
- [S44-note] LangSmith regression material, search summary only, from the same search as S29 and S30.
- [S45-note] "Certified Long-Horizon Code Agent Evolution via Validation-Gated Skill Optimization," arXiv 2609.32990, https://arxiv.org/pdf/2609.32990. Seen in a reference list only. Identifier to be verified.
