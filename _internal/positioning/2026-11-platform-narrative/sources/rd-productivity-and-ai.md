# R&D productivity and AI: how Linear and the measurement vendors frame it, and where Akka fits

Research date: 2026-11-17. Public sources only. Figures published by a vendor about its own product or market are
marked as vendor-reported. Items that could not be confirmed against a primary source are marked "unverified".

## Summary

Every company reviewed measures software work at or before the merged pull request, and the measurement vendors have
converged on one model: adoption (who uses AI), impact (time saved, PR throughput, cycle time) and cost (spend per
engineer, cost per PR). Linear frames agents as workspace members that take issues and argues that judgment, not
execution, is now the constraint. GitHub, GitLab, Atlassian, Cursor, Cognition and Factory sell agents that turn an
issue into a pull request. Harness and GitLab are the only vendors whose stated thesis is that the bottleneck has moved
to everything after the code: review, testing, security, deployment. The evidence supports that thesis. DORA 2025
found that AI adoption now correlates with higher throughput and still correlates with higher delivery instability; DX's
Q3 2026 data shows more AI code waiting longer for review and only a one-point rise in the share of time spent on new
capability; Faros, LinearB and Jellyfish report more PRs without a matching change in delivered outcomes. No company
reviewed claims that its output passes risk, compliance, security and architecture review, or that it runs resiliently
at scale; GitLab's Security Analyst agent and Harness's governed pipelines come closest. That gap is real and is where
Akka's position sits. The phrase "software factory" is not unclaimed: Jellyfish already reports "Software Factory PRs"
(agents that take work from specification to pull request), which puts Akka's term inside a measurement category that
ends at the PR. Akka's claim is differentiated only if it reports measures past the merge (time from specification to a
passing review verdict, first-pass conformance, waivers, change failure and recovery in production) and if those
verdicts are shown to be accepted by the reviewers they replace.

## Comparison table

| Company | What it measures or manages | AI framing | AI features and dates | Where its view stops |
|---|---|---|---|---|
| Linear | Issues, projects, triage, roadmaps | Agents are workspace members; "issue tracking is dead"; the bottleneck shifts to judgment; Linear "turns context into execution" | Linear for Agents (2025-05-20); Product/Triage Intelligence preview (2025-08-14); Linear Agent public beta (2026-03-24); Diffs code review (2026-05-27); coding sessions with Claude Code and Codex (2026-06-11) | Issue to PR and PR review. No deployment, compliance or runtime view |
| DX (Atlassian since 2025-11-10) | Core 4 (speed, effectiveness, quality, impact), DXI survey, AI Measurement Framework (utilization, impact, cost) | Agents are extensions of the developers who direct them; measure system capacity, not coding speed | AI Measurement Framework (2025); quarterly State of AI Impact reports (Q2 2026, Q3 2026-10-14) | Developer and team throughput, sentiment, change failure. No view of whether a change is approvable or how it behaves in production beyond change failure |
| Jellyfish | Allocation, delivery, PR flow, AI Impact (adoption, agent PRs, cost per PR) | AI-native SDLC; agents measured as contributors; "software factory agent" category | AI Impact platform; Cursor support (2025-06); autonomous agent insights; AI Engineering Trends (2026-10) | Merged PRs and spend. Quality metrics are defined but few values are published |
| LinearB | DORA-style flow metrics, benchmarks, workflow automation | AI PRs judged by acceptance and review delay | 2026 Benchmarks Report (8.1M PRs); agent-steering product (unverified name "Agentic Studio") | PR acceptance and merge |
| Swarmia | Flow, DORA, investment balance, AI tools | Learning-first; AI acceptance rates and lines of code are poor metrics | Cursor adoption (2025-07-07); Coding agents view (2026-02-02); AI impact ROI pages | PR creation, review and cycle time |
| Faros AI | Cross-tool telemetry, DORA, AI impact | "AI Productivity Paradox": more output, flat company productivity | Paradox report (2025-07, 10,000+ devs); "Acceleration Whiplash" (2026, 22K devs) | Delivery metrics; does not judge approvability |
| Waydev | Git and delivery analytics, AI ROI | System of record for human and agent work | "New Waydev" (2026-04-20); Waydev Agent (2026-05-05) | Code attribution and ROI |
| Uplevel | Engineering intelligence plus advisory program | Measurement crisis: leaders believe AI works but cannot prove it | 2024 Copilot study; 2026 leadership survey (2026-11-10) | Throughput, bugs, burnout |
| Haystack | DORA metrics, PR flow | No AI reporting found on its own site (unverified) | None confirmed | PR flow |
| Flow (Appfire, formerly Pluralsight) | Software engineering intelligence | No distinct AI framing found | Sold to Appfire 2025-02-05 | Git and ticket flow |
| Code Climate Velocity | Engineering metrics | Not found | Status unclear; competitors say it no longer takes new customers (unverified) | n/a |
| Sleuth | Originally DORA and deployment tracking | Moved toward governing AI use (agent skills and MCP registry) per secondary sources (unverified) | Sleuth 2.0 (2025-01); "Sleuth Skills" (date unverified) | Governance of AI tooling, not of delivered systems |
| Allstacks | Value stream intelligence, forecasting, cost capitalisation | Agentic platform for engineering operations | Delivery Risk Agent, Deep Research agents (dates unverified) | Delivery risk and forecasts |
| Hatica | Engineering analytics | Generative AI insights on dashboards | No dated AI launch found | Activity analytics |
| Span | AI code detection and engineering intelligence | Measure AI-assisted code regardless of tool | AI code detector, span-detect-1 (2025-09-16, vendor claims 95%+ accuracy); $25M raise (2025-11-17) | Line-level attribution; defect comparison announced as future work |
| Atlassian (Rovo, Jira, DX) | Work management plus DX metrics | Measure system capacity; connected context, central orchestration, event-driven agents | Rovo GA (2024-10-09); Rovo Dev GA (2025-10-08); DX acquisition closed (2025-11-10) | Work item to merge-ready PR, plus DX measurement |
| GitHub | Copilot usage metrics, coding agent PR metrics | Agents assigned issues; measure adoption cohorts and PR throughput | Coding agent preview (2025-05-19), GA (2025-09-25); usage metrics GA (2026-02-27); PR throughput in API (2026-02-19); repo-level metrics (2026-07-17); impact dashboard (2026-07-21) | Merged PRs and time to merge |
| GitLab | DevSecOps platform | "Intelligent orchestration"; bottleneck is everything after writing code | Duo Agent Platform beta (2025-07-17), GA in 18.8 (2026-01-15); Security Analyst agent GA (2026-01-15); 19.0 (reported 2026-05-21) | Furthest of the platforms: security scanning, SBOM, pipeline repair. Does not claim architecture or compliance approval or runtime resilience |
| Harness | CI/CD, feature flags, SRE, security testing | "AI for everything after code"; AI Velocity Paradox | Harness AI; Human-Aware Change Agent (2026-01); Autonomous Worker Agents (2026-06); Agent DLC (2026-07) | Pipeline, deployment, incident. Does not generate or architect the system |
| Factory | Autonomous coding agents (Droids) | "Agent-native development" | Droids GA with Series B (2025-09-25); Series C $150M at $1.5B (2026-04-16) | Code, tests, PR review; "enterprise-grade governance" stated as a future focus |
| Cognition (Devin, Windsurf) | Autonomous agent plus IDE | Engineers become architects; agents take whole tasks | Windsurf acquired (2025-07-14); $400M+ at $10.2B (2025-09-08) | Task to PR |
| Cursor (Anysphere) | Agentic IDE, cloud agents, Bugbot review | Agent as default mode of coding | Cursor 2.0 and Composer (2025-10-29); productivity study post (2025-11-11); $2.3B at $29.3B (2025-11-13) | Code and PR review |
| Amp (spun out of Sourcegraph) | Coding agent | Frontier coding agent | Public 2025-05; spun out 2025-12-02 | Code |

## Per-company notes

### Linear

- **What it manages.** Issues, projects, triage queues, roadmaps and, since 2026, code review. Linear does not sell a
  productivity metrics product; its analytics are project and cycle views.
- **AI framing.** Karri Saarinen's post "Issue tracking is dead" (2026-03-24) argues that issue tracking "was built for a
  handoff model of software development", that "agents are not mind readers. They become useful through context", and
  that the next system "is designed around context and agents." The Linear Agent launch post says "As execution
  accelerates, the bottleneck in product development shifts toward judgment."
- **Features and dates.** Linear for Agents (2025-05-20) made agents first-class users that can be assigned issues and
  @mentioned; launch partners were Devin, ChatPRD and Codegen. Delegating to an agent leaves ownership with a human.
  Product Intelligence previewed 2025-08-14 and was renamed Triage Intelligence. A Linear agent for Intercom, Zendesk and
  Gong followed (2025-12-11). Linear Agent entered public beta 2026-03-24, with skills, triage automations and Code
  Intelligence (Business and Enterprise). Linear Diffs added native PR review (2026-05-27), coding sessions using Claude
  Code and Codex followed (2026-06-11), and mobile diffs arrived 2026-11-04. GitHub's Copilot cloud agent for Linear
  became GA 2026-07-23.
- **Published data.** Linear reports coding agents installed in more than 75% of its enterprise workspaces, a fivefold
  rise in work completed by agents over three months, and agents authoring nearly 25% of new issues (2026-03-24). These
  are usage figures, not productivity effects.
- **Where it stops.** Context in, PR out, review in Linear. There is no view of deployment, compliance review or runtime
  behaviour.

### DX (part of Atlassian)

- **Ownership.** Atlassian agreed to buy DX for about US$1 billion in cash and restricted stock on 2025-09-18 and closed
  on 2025-11-10. Some outlets reported A$1.5 billion, which is the same price in Australian dollars.
- **What it measures.** The DX Core 4 (speed, effectiveness, quality, impact) combines DORA, SPACE and DevEx. The AI
  Measurement Framework adds utilization (daily and weekly active users, share of AI-assisted PRs, share of AI-authored
  code), impact (hours saved per week, Core 4 changes) and cost (spend per developer, net time gained).
- **AI framing.** DX recommends treating agents "as extensions of the developers and teams that oversee their work" and
  counting agent PRs under the team that directed them.
- **Published data (vendor-reported, 500+ organisations).** Q2 2026: heavy users save about 6 hours a week (6.1 hours
  versus 3 hours in Q3 2025, per a DX blog); over half of merged code is AI-authored, per a DX podcast and Waydev's
  summary (unverified against the PDF); time saved is "not currently converting into increased capacity for creating new
  value." Atlassian's 2026-11-03 summary of DX data adds: median PR throughput doubled; time to a new engineer's tenth PR
  fell from about 70 to 30 days; median PR size grew from about 40 to over 70 lines; change confidence fell; the
  innovation ratio moved about one percentage point. Q3 2026 (published 2026-10-14): total AI spend grew 106% quarter on
  quarter; the Core 4 composite grew 19.0%, below a 20 to 22% band held for a year; organisations with the most AI code
  waited 105% longer for first review; PR size up 122% year on year; AI sessions were about 33% maintenance, 23% fixes and
  11% new capability. A DX press release states 94% of token usage is re-reading existing context.
- **Where it stops.** DX measures how fast and how well teams produce and change code and how developers feel. Change
  failure rate is the only measure that reaches production.

### Atlassian (Rovo, Rovo Dev, Jira)

- Rovo became GA on 2024-10-09. Rovo Dev became GA on 2025-10-08 (CLI, Bitbucket Cloud, GitHub), later in VS Code, and
  is available inside Jira, where it runs sessions from a work item to a merge-ready PR.
- Atlassian's State of Developer Experience 2025 (3,500 respondents) reported that 68% of developers save more than 10
  hours a week with AI, while 50% lose more than 10 hours a week to organisational friction, and that developers spend
  about 16% of their time coding. Coverage of the 2026 edition says about a quarter now report saving more than 10 hours
  and up to 72% report as much or more friction than before AI (secondary source).
- Atlassian's 2026-11-03 post recommends measuring system capacity, value stream flow from idea to production, quality
  and change health, and allocation between running and changing the business.
- **Where it stops.** Work item to PR, plus measurement. The "idea to production" layer is a measurement
  recommendation, not a delivery guarantee.

### Jellyfish

- Measures engineering allocation, delivery and, through AI Impact, adoption, agent activity and cost.
- Defines a "software factory agent" as "an autonomous system that takes work from specification to pull request
  without an engineer driving the tool", and reports Software Factory PRs as a share of merged PRs. Agentic-merged PRs are
  PRs merged with no human review.
- AI Engineering Trends (2026-10; 294K engineers, 110M PRs, 1,300+ companies, vendor-reported): Software Factory PRs
  reach 9.4% at leading companies, and fewer than one company in ten merges any; median company has 28% of merged PRs
  with agent involvement (58% at leaders); agentic-merged PRs are 0.5% at the median and 9% at leaders; a tenfold
  increase in tokens yields about 2.2 times the merged PRs (correlational); median cost per merged PR fell from $1,202 to
  $820, with about $18 of the average from AI spend; spend per engineer rose 3.8 times from Q1 to Q3 2026 while headcount
  ended at 98%.
- June 2025 data (Copilot users): PR cycle time 16% faster for heavy AI users (95.5 to 83.8 hours).
- **Where it stops.** Merged PRs and their cost. No quality values were published on the trends page.

### LinearB

- 2026 Software Engineering Benchmarks Report (8.1M+ PRs, 4,800 teams, 42 countries): AI-generated PRs are accepted
  (merged within 30 days) 32.7% of the time against 84.4% for manual PRs; AI PRs wait 4.6 times longer before review and
  are reviewed twice as fast once picked up. Vendor-reported.
- **Where it stops.** PR acceptance and flow.

### Swarmia

- Tracks adoption of Copilot, Cursor (from 2025-07-07), Claude Code and Codex; a Coding agents view (2026-02-02) shows
  agent-only PRs and batch sizes; ROI pages weigh tool and engineering cost against stories, PRs and code shipped.
- Its 2025 essay argues that lines of AI code and completion acceptance rates are poor measures and recommends
  segmenting DORA metrics by AI involvement.
- **Where it stops.** PR flow and DORA metrics.

### Faros AI

- AI Productivity Paradox report (2025-07; 10,000+ developers, 1,255 teams): high-adoption teams completed 21% more tasks
  and merged 98% more PRs, review time rose 91%, and company-level delivery was flat. The 2026 "Acceleration Whiplash"
  report (22K developers, 4K teams) says individual acceleration does not automatically improve quality or delivery
  speed. Vendor telemetry.

### Waydev, Uplevel, Haystack, Flow, Code Climate Velocity, Sleuth, Allstacks, Hatica, Span

- **Waydev** relaunched around AI adoption, impact and ROI (2026-04-20) and launched Waydev Agent (2026-05-05). It
  describes itself as a system of record for human and agent work.
- **Uplevel** published the 2024 Copilot study (about 800 developers, three months): no change in PR cycle time or
  throughput and a 41% higher bug rate for developers with Copilot access. The study measured access, not use. Its
  2026-11-10 survey reports 96% of leaders believe AI helps, 40% use controlled comparisons and 29% judge AI by business
  outcomes.
- **Haystack** appears in competitor comparisons as a DORA and PR-flow tool without AI reporting; this could not be
  confirmed on its own site.
- **Flow** was sold by Pluralsight to Appfire on 2025-02-05 and runs as a standalone SEI product.
- **Code Climate Velocity**: a help article on ending "Velocity for Teams" exists and competitors say the product no
  longer takes new customers. No primary sunset notice was found (unverified).
- **Sleuth** shipped Sleuth 2.0 metrics (2025-01) and, per secondary sources, moved toward governing AI tooling (agent
  skills and MCP servers). Unverified on Sleuth's own site.
- **Allstacks** describes itself as an agentic platform with delivery-risk and research agents and cost capitalisation.
- **Hatica** is an engineering analytics platform; no dated AI launch was found.
- **Span** launched an AI code detector (2025-09-16) that it says identifies AI-assisted code with over 95% accuracy
  across tools (vendor claim, no independent benchmark found), and raised $25M (2025-11-17). It announced defect-rate
  comparison of AI and human code as future work.

### GitHub (Copilot)

- Copilot coding agent: public preview 2025-05-19, GA 2025-09-25 for paid plans; work is assigned by assigning an issue
  to Copilot.
- Metrics: usage metrics GA 2026-02-27; PR throughput and time to merge for coding agent PRs added to the API
  2026-02-19 and to the org-level API 2026-02-25; Copilot code review merge metrics 2026-04-08; repository-level metrics
  GA 2026-07-17; an impact dashboard grouping users into adoption cohorts 2026-07-21.
- Research: the 2022 controlled experiment (Peng et al., 95 developers, one HTTP server task) found the Copilot group
  finished 55.8% faster. The Microsoft, Accenture and Fortune 100 field experiments (Cui, Demirer et al., 4,867
  developers) estimated a 26.08% increase in weekly completed tasks with a 10.3% standard error, concentrated in junior
  developers.
- **Where it stops.** Issue to merged PR; metrics end at time to merge.

### GitLab (Duo)

- Duo Agent Platform public beta 2025-07-17; GA in GitLab 18.8 on 2026-01-15, with Planner and Security Analyst agents
  (Security Analyst limited to Ultimate) and flows such as issue to merge request and fix CI/CD pipeline.
- GitLab 19.0 (reported 2026-05-21) calls its approach "intelligent orchestration" and names the "AI paradox": coding is
  faster while reviews, pipelines, security scans and deployments remain manual. It added SBOM-based dependency scanning,
  group-level review instructions and credit-based cost caps.
- **Where it stops.** The furthest of the platforms toward security review. It does not claim architecture or regulatory
  approval, and it does not run the system.

### Harness

- Tagline "AI for everything after code." Its State of AI in Software Engineering 2025 survey (900 respondents in four
  countries) reports that 63% ship faster since adopting AI, 45% of deployments involving AI code lead to problems, 72%
  had at least one production incident tied to AI code, only 6% have fully automated continuous delivery, and 41% are
  fully confident their governance catches issues before production. Vendor survey.
- 2026 releases: Human-Aware Change Agent in AI SRE (2026-01), Autonomous Worker Agents running under existing pipeline
  controls (2026-06), and an "AI Agent Development Lifecycle" extension (2026-07).
- **Where it stops.** Harness governs and deploys what others build. It does not generate the system or constrain its
  architecture.

### Factory

- Droids GA with a $50M Series B (2025-09-25); $150M Series C at $1.5B (2026-04-16); a later $200M round at $5B is noted
  on Factory's page without detail (unverified). Frames itself as "the definitive platform for agent-native development"
  and names Nvidia, Adobe, EY, Palo Alto Networks and Adyen as customers.
- No quantified productivity results; benchmark leadership is claimed without naming the benchmark. "Advanced
  enterprise-grade governance" is listed as a future focus.

### Cognition (Devin, Windsurf)

- Acquired Windsurf (2025-07-14) and raised more than $400M at $10.2B (2025-09-08). Frames engineers as architects who
  delegate to agents. Reports Devin ARR growth from $1M (2024-09) to $73M (2025-06). Names Goldman Sachs, Citi, Nubank and
  others as customers. No quantified customer productivity results in its own post; a "3 to 4 times" Goldman figure
  appears only in secondary coverage (unverified).

### Cursor (Anysphere)

- Cursor 2.0 and its Composer model (2025-10-29) introduced parallel agents and renamed background agents to cloud
  agents; Bugbot reviews PRs. Raised $2.3B at $29.3B (2025-11-13).
- A study by Suproteem Sarkar (University of Chicago), published on Cursor's blog 2025-11-11, found merged PRs rose 39%
  relative to non-Cursor organisations after Agent became the default, with no significant change in revert rate and a
  slight drop in bugfix rate. The post calls these proxies and early findings; the vendor published it.

### Amp

- Released publicly in 2025-05 inside Sourcegraph and spun out as its own company on 2025-12-02 under Quinn Slack and
  Beyang Liu. No productivity data found.

## Evidence on AI and developer productivity

| Source | Design | Finding | Caveats |
|---|---|---|---|
| GitHub, Peng et al. (2023) | RCT, 95 developers, one task | 55.8% faster | Single greenfield task |
| Google, Paradis et al. (2024-10) | RCT, 96 Google engineers | About 21% less time on task | Wide confidence interval; internal tools |
| Cui, Demirer et al. (2024-25) | Three field experiments, 4,867 developers | +26.08% weekly completed tasks (SE 10.3%); juniors +27 to 39%, seniors +8 to 13% | Imprecise; Copilot era |
| DORA 2024 | Survey, about 3,000 | A 25% rise in AI adoption is associated with -1.5% throughput and -7.2% stability; +3.4% code quality, +3.1% review speed | Correlational |
| DORA 2025 (2025-09-23) | Survey, about 5,000, plus 100+ hours qualitative | 90% use AI; over 80% report higher productivity; 30% have little or no trust in AI code; AI now correlates with higher throughput and still with higher instability; AI amplifies existing strengths and weaknesses; seven-capability AI Capabilities Model including a quality internal platform | Correlational; capability labels vary across summaries |
| METR (2025-07) | RCT, 16 experienced OSS developers, 246 tasks | 19% slower with AI; developers believed they were 20% faster | Small sample; early-2025 tools |
| METR update (2026-02-24) | Larger follow-up | Point estimates of 18% speedup (returning developers, CI -38% to +9%) and 4% (new developers); METR calls the signal unreliable because developers declined to work without AI | Selection bias |
| Stanford, Denisov-Blanch (2025) | Telemetry, ~100,000 engineers | Gains highest for low-complexity greenfield work (about 30 to 40%), about 0 to 10% for high-complexity brownfield | Talk, no paper found; ranges vary by write-up |
| Uplevel (2024-09) | About 800 developers | No throughput change; 41% higher bug rate | Access, not use |
| Faros (2025-07) | Telemetry, 10,000+ developers | +98% PRs, +91% review time, flat company delivery | Vendor |
| LinearB 2026 | 8.1M PRs | AI PR acceptance 32.7% against 84.4% manual | Vendor; AI PR definition varies |
| Jellyfish 2026-10 | 110M PRs | Agent involvement in 28% of merged PRs at the median; cost per PR down about a third | Vendor; correlational |
| DX Q2 and Q3 2026 | 500+ organisations | About 6 hours a week saved; Core 4 up about 19 to 22% a quarter; review waits up 105% at high AI volume; innovation ratio up about one point | Vendor |
| Atlassian DevEx 2025 | Survey, 3,500 | 68% save 10+ hours, 50% lose 10+ hours to friction | Self-report |
| Harness 2025 | Survey, 900 | 45% of deployments with AI code have problems; 72% had an AI-linked incident | Vendor survey |
| GitClear 2025 | 211M changed lines, 2020-2024 | Copy-pasted lines exceeded moved (refactored) lines for the first time in 2024; duplicated blocks up eightfold in 2024 | Not attributable line by line to AI |

The evidence agrees on four points. Controlled studies of individual tasks show gains of roughly 20 to 55%, smallest for
experienced developers in large existing codebases. Telemetry shows large increases in PRs and code volume. The gains
do not reach delivered outcomes in proportion, because review, testing, security and deployment absorb them. Stability,
trust and code-health measures move the wrong way or not at all. Self-reported speedups are not reliable on their own.

## Implications for Akka

### Which framings are closest

- **Jellyfish's "software factory agent"** uses Akka's own term for spec-to-PR autonomy. A buyer who reads Jellyfish will
  hear "software factory" as a category that ends at the PR and that fewer than one company in ten uses.
- **Factory** ("agent-native development") and **Cognition** ("software abundance", engineers as architects) share the
  ambition of turning intent into software and stop at code.
- **Linear** ("turns context into execution") shares the premise that specification and context drive agents; it stops
  at PR review.
- **Harness** ("everything after code") and **GitLab** ("intelligent orchestration", Security Analyst agent) share the
  premise that the bottleneck is after the code. They govern delivery of code they did not shape and do not supply a
  runtime.
- **Atlassian with DX** is closest as a combined offer: work items, agents, and a measurement layer that recommends
  measuring idea to production. It does not constrain architecture or run the system.

### Claims Akka can make that the others cannot, and the evidence each needs

| Claim | Why the others cannot make it | Evidence Akka would need |
|---|---|---|
| Output passes defined risk, compliance, security and architecture conditions before it ships | The others stop at merge (GitHub, Linear, Cursor, Cognition, Factory) or check code they did not shape (GitLab, Harness) | Exit-condition verdicts per change, with the evidence each one cites; a record that customer reviewers (security, architecture, risk) accepted those verdicts in place of their own review; cases where NOT_READY stopped a defect |
| The system it produces is resilient and scalable by construction | No other company supplies the runtime | Production availability, recovery time and scaling records for Akka systems built through Specify, and fault-injection results (the reliability tooling) |
| Delivery is measured from idea to running system, not to PR | The measurement vendors stop at PR or change failure | Lead time from specification to READY_TO_SHIP and to first deployment, for a set of real projects |
| The factory applies to any idea, not only the existing SDLC | Others automate steps of an existing lifecycle | Projects built from specification in different domains, with their verdicts and production records |

Two of these depend on evidence Akka does not yet publish: reviewer acceptance of exit-condition verdicts, and
production outcomes of systems built through Specify.

### Measures a productivity buyer will expect

- **DORA keys:** deployment frequency, lead time for changes, change failure rate, failed deployment recovery time, and
  rework rate (added by DORA in 2024; verify current naming against dora.dev).
- **DX Core 4 and AI framework:** PR or diff throughput, developer experience index, change failure rate, share of time
  on new capability, AI utilisation, time saved, spend per developer.
- **Jellyfish and GitHub:** share of PRs from agents, agentic-merged PRs, cost per merged PR, time to merge.

### Measures Akka can report natively from Specify

From the run records (plan in `docs/plans/specify-redesign/run-records.md`), exit conditions and evidence:

- Lead time per specification: specification to plan, tasks, implementation, conformance verdict and ship target.
- Runs per specification and tasks ticked per run; converge cycles (tasks appended after assessment) as a rework rate.
- Tokens and cost per specification, per task and per model, from Akka's gateway (grayed without it).
- First-pass conformance rate: share of changes that reach READY_TO_SHIP on the first conform run.
- Exit-condition outcomes: open, passed and waived conditions per change, by family; waivers and approvals with their
  approvers; evidence attached to each verdict.
- Verdict changes after release on the bundle in force (drift), and inconclusive verdicts.
- For deployed systems on Akka: availability, recovery time and scaling events from the runtime.

Measures Akka cannot report natively: developer experience, time saved against a baseline, or comparison with work done
outside Akka. Buyers will ask for a baseline; Akka would need either a customer's DORA history or a controlled comparison.

### Risks and objections

- **The term "software factory" is taken.** Jellyfish uses it for a spec-to-PR agent category, and others use it in
  marketing. Akka's meaning differs (to a running, reviewed system) and needs a definition that states the difference.
- **Self-grading.** The exit conditions are checked by Akka's own auditors. A risk or security reviewer will ask why an
  automated verdict from the vendor that generated the code should replace their review. Independent attestation, or
  reviewer sign-off recorded as evidence, answers this; a claim alone does not.
- **Greenfield bias.** The Stanford data shows AI gains are largest on new, simple work. Turning a new idea into a new
  system is greenfield by definition, so buyers may discount results unless Akka also shows changes to existing systems.
- **Platform commitment.** The production guarantees come from building on the Akka SDK and runtime. Buyers with an
  existing stack will see that as lock-in; the measurement vendors and agents are tool-agnostic.
- **Scope of measurement.** A productivity buyer measures the whole organisation across every tool. Akka's records cover
  Akka projects only and do not replace DX, Jellyfish or Swarmia; they could feed them.
- **Review bottleneck.** DX and LinearB show AI output waits longer for human review. If Akka's process still ends in
  human approvals, it must show those approvals are faster or fewer, not only that verdicts exist.
- **Stability evidence.** DORA ties AI adoption to instability. The resilience claim is the direct answer, but only with
  production data on change failure and recovery for Akka-built systems.
- **Unproven at portfolio scale.** "Automates delivery of every idea at scale" needs counts: how many specifications,
  how many reached production, and how many were stopped by a verdict.

## Sources

All accessed 2026-11-17.

Linear
- https://linear.app/changelog/2025-05-20-linear-for-agents
- https://linear.app/enablement/guide/ai-agents
- https://linear.app/changelog/2025-08-14-product-intelligence-technology-preview
- https://linear.app/docs/triage-intelligence
- https://linear.app/changelog/2025-12-11-linear-agent-for-intercom-zendesk-gong
- https://linear.app/changelog/2026-03-24-introducing-linear-agent
- https://linear.app/next
- https://linear.app/changelog/2026-05-27-linear-diffs
- https://linear.app/changelog/2026-06-11-coding-sessions
- https://linear.app/changelog/2026-11-04-mobile-diffs
- https://github.blog/changelog/2026-07-23-copilot-cloud-agent-for-linear-is-now-generally-available/
- https://www.devclass.com/development/2026/03/27/linear-moves-sideways-to-agentic-ai-as-ceo-declares-issue-tracking-dead/5211661

DX and Atlassian
- https://siliconangle.com/2025/09/18/atlassian-acquires-developer-productivity-startup-dx-1b/
- https://www.businesswire.com/news/home/20251110683591/en/Atlassian-Completes-Acquisition-of-DX-Advancing-Engineering-Intelligence-for-Enterprises/
- https://getdx.com/ai-measurement-framework/
- https://getdx.com/research/measuring-ai-code-assistants-and-agents/
- https://getdx.com/blog/the-state-of-ai-impact-in-engineering-q2-2026/
- https://getdx.com/news/dx-releases-q2-2026-state-of-ai-impact-in-engineering-report/
- https://getdx.com/blog/the-gap-between-code-velocity-and-trust-is-growing/
- https://getdx.com/news/new-dx-data-finds-94-of-ai-token-usage-is-re-reading-existing-context/
- https://waydev.co/?p=23099
- https://www.atlassian.com/blog/ai-at-work/measuring-and-orchestrating-ai-across-the-full-engineering-lifecycle
- https://www.atlassian.com/blog/developer/developer-experience-report-2025
- https://www.itpro.com/software/development/speeding-up-coding-alone-wont-translate-into-business-outcomes-developers-are-shipping-software-at-record-pace-with-ai-but-time-savings-are-being-squandered
- https://techcrunch.com/2024/10/09/atlassians-rovo-ai-is-now-generally-available/
- https://siliconangle.com/?p=714967
- https://www.atlassian.com/blog/company-news/rovo-dev-in-jira

Measurement vendors
- https://jellyfish.co/ai-engineering-trends/
- https://jellyfish.co/blog/ai-impact-data-june-2025/
- https://jellyfish.co/blog/2025-ai-metrics-in-review/
- https://linearb.io/resources/engineering-benchmarks-report
- https://www.swarmia.com/changelog/2026-02-02-ai-agent-metrics
- https://www.swarmia.com/changelog/2025-07-07-cursor
- https://www.swarmia.com/blog/measuring-ai-impact-like-1995/
- https://www.faros.ai/blog/ai-productivity-paradox-report-2025
- https://www.faros.ai/research/ai-acceleration-whiplash
- https://www.producthunt.com/products/waydev/launches/waydev-agent
- https://waydev.co/how-to-measure-ai-roi-on-your-engineering-team/
- https://www.cio.com/article/3540579/devs-gaining-little-if-anything-from-ai-coding-assistants.html
- https://www.webull.com/news/15899660240077824
- https://appfire.com/newsroom/appfire-acquires-flow
- https://docs.velocity.codeclimate.com/en/articles/8719212-ending-support-for-velocity-for-teams
- https://www.minware.com/comparison/code-climate
- https://www.sleuth.io/post/sleuth-2.0-pulse/
- https://yespress.io/sleuth
- https://allstacks.com/
- https://hatica.io/
- https://www.businesswire.com/news/home/20251105703479/en/Span-Raises-%2425M-to-Bring-Clarity-to-Engineering-Teams-Navigating-AI-Transformation
- https://hn.svelte.dev/item/45265831

Platforms and agents
- https://github.blog/changelog/2025-05-19-github-copilot-coding-agent-in-public-preview/
- https://github.blog/changelog/2025-09-25-copilot-coding-agent-is-now-generally-available/
- https://github.blog/changelog/2026-02-27-copilot-metrics-is-now-generally-available
- https://github.blog/changelog/2026-02-19-pull-request-throughput-and-time-to-merge-available-in-copilot-usage-metrics-api/
- https://github.blog/changelog/2026-04-08-copilot-reviewed-pull-request-merge-metrics-now-in-the-usage-metrics-api
- https://github.blog/changelog/2026-07-17-repository-level-github-copilot-usage-metrics-generally-available/
- https://github.blog/changelog/2026-07-21-new-copilot-usage-metrics-impact-dashboard
- https://about.gitlab.com/press/releases/2026-01-15-gitlab-announces-duo-agent-platform-general-availability/
- https://docs.gitlab.com/releases/18/gitlab-18-8-released/
- https://thenextweb.com/news/gitlab-19-intelligent-orchestration-agentic-devops
- https://harness.io/
- https://www.harness.io/press-and-news/harness-report-reveals-ai-velocity-paradox-productivity-gains-undone-by-downstream-bottlenecks
- https://thenewstack.io/harness-ai-tackles-software-developments-real-bottleneck/
- https://www.harness.io/blog-category/harness-ai
- https://factory.com/news/series-c
- https://www.businesswire.com/news/home/20250925993478/en/Factory-Unleashes-the-Droids-Raises-%2450-Million-Series-B-from-NEA-Sequoia-Capital-NVIDIA-and-J.P.-Morgan
- https://cognition.com/blog/funding-growth-and-the-next-frontier-of-ai-coding-agents
- https://www.techcrunch.com/2025/07/14/cognition-maker-of-the-ai-coding-agent-devin-acquires-windsurf/
- https://cursor.com/blog/2-0
- https://cursor.com/blog/productivity
- https://aibusiness.com/generative-ai/cursor-raises-billions-continued-momentum
- https://sourcegraph.com/blog/why-sourcegraph-and-amp-are-becoming-independent-companies

Research
- https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report
- https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf
- https://cloud.google.com/resources/content/2025-dora-ai-capabilities-model-report
- https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report
- https://redmonk.com/rstephens/?p=861
- https://arxiv.org/abs/2507.09089
- https://metr.org/blog/2026-02-24-uplift-update/
- https://arxiv.org/abs/2302.06590
- https://arxiv.org/abs/2410.12944
- https://papers.ssrn.com/abstract=4945566
- https://mitsloan.mit.edu/ideas-made-to-matter/how-generative-ai-affects-highly-skilled-workers
- https://ai.engineer/talks/ai-developer-productivity
- https://www.devclass.com/ai-ml/2025/02/20/ai-is-eroding-code-quality-states-new-in-depth-report/1626250
