# Prior waves and AI coding tools: evidence on the enterprise IT solutions delivery cycle

Research date: 2026-12-12. Thread scope: how prior waves changed the cycle and which stages each left unchanged, and the evidence on whether AI coding tools shorten only the build stage.

Status key: READ = page or PDF fetched and read. SNIPPET = search-result text only, not fetched. SECONDARY = a secondary page summarises the primary source. Figures marked SNIPPET or SECONDARY must be checked against the primary before publication.

Coverage note: Part 1 was researched for Agile, DevOps, cloud, low-code, product operating model and platform engineering. Outsourcing and systems-integrator factory models were not researched. Several Part 2 items were not reached (see Gaps).

---

## Part 1. Prior waves

| Wave | Years | Stages changed | Measured change, with source | Stages left unchanged | Source |
|---|---|---|---|---|---|
| Agile | 2001 onward | Build iteration. Team-level planning and review inside the sprint. | Forrester (Dave West, 2011) named the pattern "water-Scrum-fall": agile development with waterfall-style upstream planning and downstream release. No quantified before and after was found. Digital.ai 17th State of Agile (January 2024) reports that medium and large organisations still struggle to scale agile. The press release is the only figure reached. | Upstream planning and budgeting (annual or project funding). Downstream release, operations and change control. Per the 2011 Forrester summary, release management and project planning stayed with traditional methods. | Forrester 2011 report, SECONDARY via InfoQ and SD Times. Digital.ai 17th State of Agile, SNIPPET (BusinessWire, 2024-01-16). |
| DevOps and CI/CD | 2009 onward | Commit-to-deploy automation. Lead time for changes, deployment frequency. | DORA lead-time bands are reported as elite under one day in the 2023 and 2024 reports, and under one hour in the 2021 set (SNIPPET, Apache DevLake and Datadog summaries). The metric is measured from commit. The DORA 2019 report found that formal external approval (CAB or senior manager) was associated with lower performance, with respondents 2.6 times more likely to be low performers (SNIPPET, search summary). | Approval and governance for significant changes. Forrester reports that many organisations still send all changes to a CAB regardless of risk, with no correlation to availability (SNIPPET, Forrester blog). | DORA (dora.dev, not fetched). Red Gate database DevOps survey: 38 percent require CAB approval for database deployments, 46 percent in financial services (SNIPPET). |
| Cloud | 2006 onward | Environment provisioning. Hardware procurement removed. | Vendor case studies only. USDA Digital Infrastructure Services Center: server provisioning from three weeks to 30 minutes (SNIPPET, Kinetic Data). State IT agency: 11 days to 30 minutes (SNIPPET, CloudBolt, dated 2021). No peer-reviewed before and after study was found. A practitioner post reports that most customers still measure VM deployment in days or weeks (SNIPPET, Infoblox). | Funding model, approval gates, testing, compliance evidence. No source reached reports a change in these. | Vendor case studies (SNIPPET). |
| Low-code and citizen development | About 2014 onward | Departmental application build. | Gartner forecast (2020): 70 percent of new enterprise applications would use low-code or no-code by 2025, up from under 25 percent in 2020 (SNIPPET, quoted in vendor pages). A later Gartner projection gives 75 percent by 2026 (SECONDARY, InfoWorld). Gartner predicted citizen developers would be at least 80 percent of the low-code user base by 2026 (SECONDARY). | Core systems and enterprise governance. No source reached reports low-code changing core-system change control. | Gartner press releases, SNIPPET. Forecast figures are forecasts, not measured adoption. |
| Product operating model and persistent funding | About 2015 onward | Funding and portfolio planning. Team structure. | McKinsey describes shifting from funding projects to funding persistent portfolios (SNIPPET, McKinsey agile funding article). Gartner survey, cited by a vendor: 85 percent of organisations have adopted or plan to adopt product-centric delivery (SECONDARY, Lucid citing Gartner). Gartner 2019, cited by IBM and Apptio: 40 percent of large enterprise IT organisations would complete product-centric implementation in 2019 (SECONDARY). No current share of enterprises that still fund by annual project was found. | Annual budgeting and project funding in most reported cases. Finance processes still tied to project mentality (Deloitte, SNIPPET). | McKinsey, Gartner and Deloitte pages, SNIPPET. Beyond Budgeting was not researched. |
| Platform engineering | 2022 onward | Environment and pipeline self-service. Developer tooling. | DORA 2024: 89 percent of respondents use an internal developer platform. Individual productivity about 8 percent higher. Organisation performance about 6 percent higher. Throughput about 8 percent lower for platform users. Stability lower, with one secondary source giving 14 percent and the official infographic not confirmed (SNIPPET and SECONDARY, DORA 2024 summaries). Gartner (2023 press release): by 2026, 80 percent of software engineering organisations will establish platform teams (SNIPPET). | Change approval, release scheduling, compliance evidence, and the upstream and downstream stages around the developer loop. | DORA 2024 report (services.google.com PDF, not fetched). Gartner press release 2023-11-28, SNIPPET. |

### Notes on Part 1

1. Each wave changed a stage inside the build loop or the environment that the build uses. None of the sourced results measures a change in funding, approval, or the end-to-end cycle time from idea to production.
2. The DORA lead-time metric starts at commit. Time spent in backlog, planning, and funding before the commit sits outside the measure. This is stated in summaries (SNIPPET) and is consistent with the metric definition.
3. The Forrester water-scrum-fall pattern is the closest prior statement of the hypothesis that this study tests: a faster middle with unchanged ends. The original 2011 report is paywalled. The claim rests on a translated InfoQ summary and the Forrester landing page, so it is SECONDARY.
4. The State of Agile scaling finding is a survey of practitioners. It does not measure the cycle.
5. The DORA lead-time bands differ between editions (under one hour in 2021, under one day in 2023 and 2024 per SNIPPET). The primary DORA reports were not fetched. Verify before citing the bands.
6. The cloud results are vendor case studies. They show provisioning time falling after automation and self-service. They do not show that approval or testing changed.

---

## Part 2. AI coding assistants

### 2a. Task-level speedups

- **GitHub Copilot controlled experiment (Peng, Kalliamvakou, Cihon, Demirer; arXiv 2302.06590; 2022 experiment, published 2023).** 95 professional developers built a JavaScript HTTP server, May 15 to June 20, 2022. The treated group completed the task 55.8 percent faster, 95 percent CI 21 to 89 percent (SNIPPET, arXiv listing; GitHub blog 2023 and 2024 summaries, SECONDARY). Success rate 78 percent versus 70 percent (SECONDARY, GitHub blog). Task is a single greenfield coding task. It does not cover review, testing, or release.
- **Cui, Demirer, Jaffe, Musolff, Peng, Salz; "The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers" (Management Science, DOI 10.1287/mnsc.2025.00535).** Three field experiments at Microsoft, Accenture, and an anonymous Fortune 100 electronics maker, pooled 4,867 developers. Pooled estimate: 26.08 percent more completed tasks, standard error 10.3 percent (SNIPPET, Microsoft Research listing and MIT Sloan summary). Gains were 27 to 39 percent for junior and recent hires and 8 to 13 percent for senior developers (SNIPPET). The Microsoft and Accenture effects were not individually significant in the intent-to-treat analysis (SNIPPET, supplement). Adoption was about 60 percent after one year (SNIPPET).
- **Paradis et al., "How much does AI impact development speed? An enterprise-based randomized controlled trial" (Google; arXiv 2410.12944, October 2024).** 96 Google software engineers, randomly assigned. Best estimate about 21 percent faster, with a large confidence interval (SNIPPET). A later paper reports that the 21 percent was not significant after controlling for proficiency and task familiarity (SNIPPET, unverified source).
- **McKinsey, "Unleashing developer productivity with generative AI" (June 2023).** Lab study with more than 40 McKinsey developers. Tasks up to twice as fast. Time savings below 10 percent on high-complexity tasks. Junior developers in some cases took 7 to 10 percent longer (SNIPPET, McKinsey page). Developers on complex tasks were 25 to 30 percent more likely to finish within the time allotted (SNIPPET). The sources disagree on the refactoring figure (one-third in text, 20 to 30 percent in chart).

### 2b. Counter-evidence at task level

- **METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity" (July 10, 2025; arXiv 2507.09089). READ (METR blog page).** 16 experienced open-source developers, 246 real issues, randomly assigned AI allowed or disallowed. Developers took 19 percent longer with AI allowed. Developers expected a 24 percent speedup before the study and believed they had sped up by 20 percent afterwards. The page gives no confidence interval; clustered standard errors were "forthcoming." Tools: primarily Cursor Pro with Claude 3.5 or 3.7 Sonnet. The page states the sample is small and that results may not generalise.
- **METR update (February 24, 2026). SNIPPET.** The update states that developers are likely more sped up in early 2026 than in early 2025. It states that the central estimate is a poor proxy for real productivity impact, because of selection effects (developers reluctant to work without AI). Secondary summaries give figures (for example, 18 percent speedup, 57 developers) that conflict with each other. Do not cite those secondary figures.
- **METR AI usage survey (May 11, 2026). SNIPPET.** Survey of 349 technical workers, February to April 2026, reports self-reported gains. METR cautions that self-reports overstated time effects in its earlier work.
- **Uplevel Data Labs, September 2024. SNIPPET.** 800 developers at organisations with Copilot access, January 8 to April 7, 2024. No change in PR cycle time or throughput. Bug rate in PRs up 41 percent. Observational, and the study tracked access, not use.
- **GitClear, AI Copilot Code Quality (February 2025). SNIPPET.** 211 million changed lines, 2020 to 2024. Eightfold increase in frequency of five-plus-line duplicated blocks in 2024. Refactoring activity below new duplication for the first time in 2024. GitClear sells code-review analytics. A later GitClear report (623 million changes, 2023 to 2026) reports two-week churn up 15 percent and duplication up 81 percent (SNIPPET).

### 2c. Organisation-level delivery

- **DORA 2024 Accelerate State of DevOps (Google Cloud, October 2024). SNIPPET (Google announcement summary; PDF not fetched).** Estimated effect of higher AI adoption: delivery throughput down about 1.5 percent and delivery stability down about 7.2 percent. RedMonk restates the figures as a per-25-percent change; the 25 percent wording was not found in the official text.
- **DORA 2025 State of AI-assisted Software Development (Google Cloud, September 2025). READ (Google Cloud blog).** Quotes: "AI doesn't fix a team; it amplifies what's already there." "Unlike last year, we observe a positive relationship between AI adoption on both software delivery throughput and product performance." "However, AI adoption does continue to have a negative relationship with software delivery stability." Adoption: "90% of survey respondents report using AI at work." Trust: "30% report little or no trust in the code generated by AI." Secondary summaries add a seven-practice capabilities model and team archetypes; these were not confirmed in the primary.
- **Faros AI, "The AI Productivity Paradox Report 2025." READ (Faros blog page; primary report not fetched).** Telemetry from over 10,000 developers across 1,255 teams. High-adoption teams complete 21 percent more tasks and merge 98 percent more PRs. PR review time up 91 percent. Average PR size up 154 percent (SECONDARY for this figure). Bugs per developer up 9 percent. Quote: "we observed no significant correlation between AI adoption and improvements at the company level." Faros's 2026 "Acceleration Whiplash" report reports median PR review time up about 441 percent (SNIPPET). Faros is a vendor.
- **Bain & Company, "From Pilots to Payoff: Generative AI in Software Development" (Technology Report 2025). READ.** Assistants give "10% to 15% productivity boosts." Pairing gen AI with end-to-end process change gives "25% to 30% productivity boosts." Writing and testing code is "about 25% to 35% of the time from initial idea to product launch." Quote: "Speeding up these steps does little to reduce time to market if others remain bottlenecked."
- **Atlassian, State of Developer Experience 2025 (survey of 3,500 developers and managers, six countries). SNIPPET.** 99 percent report time saved with AI. 68 percent save more than 10 hours a week. 50 percent lose 10 or more hours a week to organisational inefficiencies. Atlassian's summary: saved time and lost time are about equal. A later Atlassian analysis (SECONDARY, Diginomica, December 2026) reports 49 percent of developers spend at least four hours a week managing AI output.
- **Stack Overflow Developer Survey 2025 (published July 2025; blog December 2025 cited). SNIPPET.** AI tool use about 80 percent. Favourability 60 percent, down from 72 percent in 2024. Trust figures conflict across secondary coverage: 46 percent distrust accuracy, 33 percent trust accuracy (SNIPPET, press coverage), 29 percent trust (SECONDARY, Stack Overflow blog summary). Use the primary blog before citing a trust figure.
- **Google, share of code and velocity statements. SNIPPET.** Q3 2024 earnings call: more than a quarter of new code AI-generated. Q1 2025: more than 30 percent. Later blog post (2026, reported by Fast Company): 75 percent of new code AI-generated and approved by engineers. The same report cites a complex migration done six times faster. The "about 10 percent engineering velocity" figure was not found in any source reached.
- **Gartner.** Not researched beyond the low-code and platform items in Part 1.
- **McKinsey 2025 survey, "Unlocking the value of AI in software development" (undated in results). SNIPPET.** Top performers report 16 to 30 percent gains in team productivity, customer experience and time to market, and 31 to 45 percent gains in software quality. McKinsey states that gains need changes to processes, roles and ways of working.
- **MIT Project NANDA, "The GenAI Divide" (August 2025). SNIPPET (secondary coverage only).** Quote from the report: "Just 5% of integrated AI pilots are extracting millions in value, while the vast majority remain stuck with no measurable P&L impact." The "95 percent failure" is an inference from the 5 percent figure, not a direct measure. Sample sizes conflict across secondary coverage (one account: 150 interviews, 350 survey responses, 300 deployments; another: 52 interviews, 153 survey responses, 300-plus initiatives). The study is about generative AI pilots across functions, not coding specifically.
- **Thoughtworks Technology Radar. SNIPPET.** Spec-driven development entered at "Assess" (November 2025). The April 2026 edition (Volume 34) calls the workflows elaborate and prescriptive. It notes that some spec files are hard to review. Specification tools named: GitHub Spec-Kit, OpenSpec, Kiro, Tessl.
- **Forrester, IDC, Harness, GitLab, LinearB downstream-bottleneck surveys.** Not reached in this pass.
- **Amdahl's-law arguments by named analysts.** Not reached in this pass.

### 2d. AI applied to legacy modernisation and migration

- **Amazon, Q Developer Java upgrades (AWS blog and Andy Jassy statement, 2024). SNIPPET.** "We estimate this has saved us the equivalent of 4,500 developer-years of work." Estimate based on Java dependencies migrated. Average upgrade fell from 50 days to a few hours (SNIPPET). Self-reported. Scope: Java version upgrades, stage covered is code transformation.
- **Morgan Stanley DevGen.AI (June 2025 report; February 2026 update). SNIPPET.** About 9 million lines of legacy code processed and about 280,000 developer hours saved (June 2025). About 16 million lines modernised by February 2026. The tool converts code to plain-English specifications. Full translation is less mature, and humans stay involved (SNIPPET). Business Insider reports almost 300,000 hours (SNIPPET).
- **Google, "How is Google using AI for internal code migrations?" (arXiv 2501.06972, January 2025). SNIPPET.** Migration of about 5,359 files and about 149,000 lines (press coverage, SECONDARY). About 80 percent of modified code AI-generated. About 87 percent of AI-generated code committed without change (SECONDARY). Engineers estimated total migration time down about 50 percent (SNIPPET, paper and 2024 Google Research blog). The paper states that review may become a bottleneck and that tooling may be needed to prevent it.
- **Google, arXiv 2504.09691 (2025). SNIPPET.** 32-bit to 64-bit integer migration. Estimated 50 percent reduction in total migration time.
- **Airbnb, Salesforce, Goldman, mainframe COBOL tools.** Not reached in this pass.

In each migration result, the measured stage is code transformation. Testing, parity checks, cutover, and approval are left to people, according to the sources reached. The Google paper names review as a constraint.

### 2e. AI applied outside the build stage

- **Requirements and specification.** Morgan Stanley's DevGen.AI converts legacy code into specifications (SNIPPET). No measured effect on requirements cycle time was found.
- **Code review.** Faros 2025 reports PR review time up 91 percent with high AI adoption (SECONDARY). The 2026 Faros report reports a larger rise (SNIPPET). No source reached measures AI-assisted review improving review time.
- **Test generation.** No measured result reached in this pass.
- **Security review.** No measured result reached in this pass.
- **Compliance evidence and change-risk assessment.** No measured result reached in this pass.
- **Incident response.** No measured result reached in this pass.

Evidence outside the build stage is thin in this pass. The gap is a research gap, not a finding that no evidence exists.

---

## Assessment of the hypothesis

Hypothesis tested: AI coding tools shorten the build stage and leave the remaining stages of the IT solutions delivery cycle as they were.

### Evidence that supports the build-stage part

- Copilot controlled experiment (SNIPPET): 55.8 percent faster on a single greenfield task, CI 21 to 89 percent. Strength: moderate for the narrow task, weak for the cycle. Sample of 95, one task.
- Cui et al. (SNIPPET): 26 percent more completed tasks, pooled, large standard error. Strength: moderate. Field evidence at three enterprises. Individual effects not significant in the early analysis.
- Paradis et al. at Google (SNIPPET): about 21 percent, confidence interval large. Strength: weak to moderate.
- Bain 2025 (READ): coding and testing are 25 to 35 percent of idea-to-launch time. Assistants give 10 to 15 percent productivity gains. This is an argument that the build share is limited. It supports the hypothesis that build stage gains are bounded.
- Migration results (SNIPPET, self-reported): Amazon, Morgan Stanley, Google. Strength: weak as evidence of cycle time, because the measures are developer hours or lines processed, and approval and cutover are excluded.

### Evidence that contradicts the hypothesis

- The hypothesis treats the non-build stages as unchanged. Faros 2025 (READ, vendor telemetry) reports that PR review time rose 91 percent in high-adoption teams, and that PR size rose 154 percent. This is a measured change in a downstream stage. Strength: moderate for the direction, weak for the magnitude, because it is vendor data.
- DORA 2025 (READ) reports AI adoption now positively related to delivery throughput, and negatively related to delivery stability. Stability is a release and operations outcome. This is a measured effect outside the build stage. Strength: strong (large survey, primary report).
- DORA 2024 (SNIPPET) reports throughput down about 1.5 percent and stability down about 7.2 percent with AI adoption. The two DORA editions differ in direction. The contradiction is across years.
- Uplevel (SNIPPET): bug rate up 41 percent, no change in cycle time. A quality effect that falls on test and review. Strength: moderate. Observational.
- GitClear (SNIPPET): duplication and churn rising. Maintenance effect on later stages. Strength: weak to moderate. Vendor.
- Atlassian 2025 (SNIPPET): saved time roughly matched by lost time to organisational inefficiency. Strength: moderate. Self-reported survey.
- Faros 2025 (READ): no significant company-level correlation between AI adoption and improvement. Strength: moderate. Vendor telemetry, but the finding is the reverse of a build-only gain at company level.
- Bain 2025 (READ): "Speeding up these steps does little to reduce time to market if others remain bottlenecked." This is an analyst statement, not a measurement, but it states the same constraint.
- METR 2025 (READ): experienced developers took 19 percent longer on real issues. This is a task-level counter result. Strength: moderate for early 2025 tools, with explicit limits. METR's 2026 update says the central estimate is a poor proxy and that speedups are likely larger now (SNIPPET). The task-level sign is therefore not settled.
- McKinsey 2025 (SNIPPET): gains follow operating-model change. This is consistent with the hypothesis that the other stages stay as they were unless changed.

### Balance

The build-stage speedup is measured in several studies and is consistent in direction. Its size is uncertain, from roughly 20 to 55 percent on single tasks, and the METR counter result runs the other way. The evidence that the other stages stayed the same is weaker than the evidence that they changed. Review load, bug rate, stability, and time lost to organisation are reported as changed in several sources, with the strongest source (DORA 2025) saying stability is worse. The hypothesis therefore holds for the narrow claim that build-stage tools speed the build. It does not hold for the stronger claim that the remaining stages are unchanged. A version that fits the evidence says that AI tools change the build stage and create load in review, testing, and release, and that the measured net effect at organisation level is small or uncertain.

Evidence reached on AI in requirements, testing, security, compliance, and change-risk is thin. This thread did not establish whether those stages are changed or unchanged by AI.

---

## Gaps and limits of this pass

- Outsourcing and systems-integrator factory models: not researched.
- Beyond Budgeting: not researched.
- Current DORA lead-time bands: primary not fetched.
- DORA 2024 full report: primary not fetched. Figures are SNIPPET.
- Cui et al. paper: primary not fetched. Figures are SNIPPET.
- Faros 2025 primary report: not fetched. Figures are READ only from the Faros blog page, which states them.
- Gartner statements on AI and software engineering productivity: not reached.
- Forrester and IDC SDLC share data: not reached.
- Harness, GitLab, LinearB bottleneck surveys: not reached.
- Amdahl's-law arguments by named analysts: not reached.
- Airbnb, Salesforce, Goldman, COBOL tool migrations: not reached.

---

## Unconfirmed recollections

- The "about 10 percent engineering velocity" figure attributed to Google or Microsoft. Not found in any fetched or snippet source.
- A "seven practices" DORA AI capabilities model. Secondary summary only.
- "Elite under one hour" as a current DORA band. Older edition only, per SNIPPET summaries.
- The 25 percent wording for DORA 2024 estimates. Attributed to RedMonk interpretation, not found in the official text.
- The 14 percent stability figure for internal developer platforms in DORA 2024. Not confirmed.

---

## Source register

| Publisher | Title | Date | URL | Exact figure or quote | Status |
|---|---|---|---|---|---|
| METR | Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity (blog) | 2025-07-10 | https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ | 16 developers, 246 tasks, 19 percent longer with AI; expected 24 percent faster, believed 20 percent faster | READ |
| METR | arXiv 2507.09089 | 2025-07 | https://arxiv.org/abs/2507.09089 | Same study | SNIPPET |
| METR | Update on early 2026 uplift study | 2026-02-24 | https://metr.org/blog/2026-02-24-uplift-update/ | Central estimate a poor proxy; developers likely more sped up now | SNIPPET |
| METR | AI usage survey | 2026-05-11 | https://metr.org/blog/2026-05-11-ai-usage-survey/ | 349 technical workers surveyed Feb to Apr 2026 | SNIPPET |
| Google Cloud | Announcing the 2025 DORA report (State of AI-assisted Software Development) | 2025 | https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report | "AI doesn't fix a team; it amplifies what's already there."; "positive relationship between AI adoption on both software delivery throughput and product performance"; "negative relationship with software delivery stability"; 90 percent use AI; 30 percent little or no trust | READ |
| Google Cloud | Announcing the 2024 DORA report | 2024-10 | https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report | Throughput down about 1.5 percent, stability down about 7.2 percent per AI adoption increase | SNIPPET |
| Google | 2024 DORA Accelerate State of DevOps report (PDF) | 2024 | https://services.google.com/fh/files/misc/2024_final_dora_report.pdf | Not fetched; platform figures in SNIPPET | SNIPPET |
| Faros AI | The AI Productivity Paradox Report 2025 | 2025 | https://www.faros.ai/blog/ai-productivity-paradox-report-2025 | Over 10,000 developers, 1,255 teams; 21 percent more tasks; 98 percent more PRs merged; PR review time up 91 percent; PR size up 154 percent; bugs per developer up 9 percent; "no significant correlation between AI adoption and improvements at the company level" | READ (blog page) |
| Bain & Company | From Pilots to Payoff: Generative AI in Software Development | 2025 | https://www.bain.com/insights/from-pilots-to-payoff-generative-ai-in-software-development-technology-report-2025/ | 10 to 15 percent gains; 25 to 30 percent with process change; coding and testing 25 to 35 percent of idea-to-launch; "Speeding up these steps does little to reduce time to market if others remain bottlenecked." | READ |
| Cui, Demirer, Jaffe, Musolff, Peng, Salz | The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers (Management Science) | 2025 publication; field data 2023 | https://pubsonline.informs.org/doi/10.1287/mnsc.2025.00535 | 26.08 percent more completed tasks, SE 10.3 percent; 4,867 developers | SNIPPET (Microsoft Research and MIT Sloan listings) |
| Peng, Kalliamvakou, Cihon, Demirer | The Impact of AI on Developer Productivity: Evidence from GitHub Copilot | 2023-02 (arXiv 2302.06590) | https://arxiv.org/abs/2302.06590 | 55.8 percent faster, CI 21 to 89 percent | SNIPPET |
| GitHub | Research: quantifying GitHub Copilot's impact on developer productivity and happiness | 2024-06-12 (blog) | https://github.blog/2024-06-12-research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/ | 95 developers; 78 percent vs 70 percent completion | SECONDARY |
| Paradis et al. (Google) | How much does AI impact development speed? An enterprise-based randomized controlled trial | 2024-10 | https://arxiv.org/abs/2410.12944 | 96 engineers; about 21 percent faster, large CI | SNIPPET |
| McKinsey | Unleashing developer productivity with generative AI | 2023-06 | https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/unleashing-developer-productivity-with-generative-ai | Up to twice as fast; under 10 percent on complex tasks; junior developers 7 to 10 percent slower in some cases | SNIPPET |
| Uplevel Data Labs | Copilot productivity study | 2024-09 | https://static.simonwillison.net/static/2025/uplevel-genai-productivity.pdf | 800 developers; 41 percent higher bug rate; no cycle time change | SNIPPET (PDF URL in search results; not fetched) |
| GitClear | AI Copilot Code Quality 2025 | 2025-02 | https://www.gitclear.com/ai_assistant_code_quality_2025_research | 211 million lines; eightfold duplication rise; refactoring below duplication in 2024 | SNIPPET |
| GitClear | Write-Only Mode / Maintainability Gap (2026) | 2026 | https://www.gitclear.com/the_ai_code_quality_maintainability_gap | 623 million changes; churn up 15 percent; duplication up 81 percent | SNIPPET |
| Atlassian | State of Developer Experience 2025 | 2025 | https://www.atlassian.com/blog/developer/developer-experience-report-2025 | 99 percent save time; 50 percent lose 10 or more hours a week to inefficiency | SNIPPET |
| Stack Overflow | 2025 Developer Survey results | 2025-07-29 (blog) | https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here | 80 percent use AI; favourability 60 percent; trust figures conflict in coverage | SNIPPET |
| Google | Code migrations with AI (arXiv 2501.06972) | 2025-01 | https://arxiv.org/abs/2501.06972 | About 50 percent reduction in estimated migration time; 87 percent of AI code committed unchanged (press) | SNIPPET |
| Amazon / AWS | Amazon Q Developer Java upgrades | 2024 | https://aws.amazon.com/blogs/devops/accelerate-application-upgrades-with-amazon-q-developer-agent-for-code-transformation | "4,500 developer-years" (Jassy); 50 days to hours | SNIPPET |
| Morgan Stanley | DevGen.AI (press coverage) | 2025-06; 2026-02 | https://www.businessinsider.nl/a-team-of-engineers-saved-morgan-stanley-more-than-280000-hours-this-year-the-bank-says-their-tool-wont-take-jobs/ | 9 million lines; 280,000 hours (June 2025); 16 million lines (Feb 2026) | SECONDARY |
| McKinsey | Unlocking the value of AI in software development | undated | https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/unlocking-the-value-of-ai-in-software-development | Top performers 16 to 30 percent productivity; 31 to 45 percent quality | SNIPPET |
| MIT Project NANDA | The GenAI Divide: State of AI in Business 2025 | 2025-08 | https://www.campustechnology.com/articles/2025/08/26/mit-report-most-organizations-see-no-business-return-on-gen-ai-investments.aspx | "Just 5% of integrated AI pilots are extracting millions in value, while the vast majority remain stuck with no measurable P&L impact." | SECONDARY |
| Thoughtworks | Technology Radar: spec-driven development | 2025-11; Vol 34 2026-04 | https://www.thoughtworks.com/radar/techniques/spec-driven-development | Assess (Nov 2025); workflows elaborate and prescriptive | SNIPPET |
| Digital.ai | 17th State of Agile Report | 2024-01-16 | https://www.businesswire.com/news/home/20240116199385/en/17th-State-of-Agile-Report | Medium and larger organisations continue to struggle to scale agile; 788 developers surveyed | SNIPPET |
| Forrester (Dave West) | Water-Scrum-Fall Is the Reality of Agile for Most Organizations Today | 2011-07-26 | https://www.forrester.com/report/water-scrum-fall-is-the-reality-of-agile-for-most-organizations-today/RES60109 | Pattern named; original paywalled | SECONDARY (InfoQ https://www.infoq.com/news/2011/12/water-scrum-fall-is-the-norm) |
| Gartner | Hype Cycle press release (platform teams) | 2023-11-28 | https://www.gartner.com/en/newsroom/press-releases/2023-11-28-gartner-hype-cycle-shows-ai-practices-and-platform-engineering-will-reach-mainstream-adoption-in-software-engineering-in-two-to-five-years | By 2026, 80 percent of software engineering organisations establish platform teams | SNIPPET |
| Gartner | Low-code forecast press release (2022) | 2022-12-13 | https://www.gartner.com/en/newsroom/press-releases/2022-12-13-gartner-forecasts-worldwide-low-code-development-technologies-market-to-grow-20-percent-in-2023 | Market growth forecast; 70 percent by 2025 quoted in vendor pages | SNIPPET |
| DORA (Google) | DORA 2019 State of DevOps (formal approval) | 2019 | https://dora.dev/capabilities/streamlining-change-approval/ | Formal approval associated with lower performance; 2.6 times more likely low performer | SNIPPET (search summary; not fetched) |
| Red Gate | Database DevOps survey | 2024 | https://www.red-gate.com/blog/database-devops/discover-the-real-state-of-database-devops-in-financial-services-in-redgates-latest-report | 38 percent CAB approval; 46 percent financial services | SNIPPET |
| Kinetic Data (USDA case) | Cuts server provisioning from 3 weeks to 30 minutes | undated | https://www.casestudies.com/company/kinetic-dataa/case-study/usda-digital-infrastructure-services-center-cuts-server-provisioning-from-3-weeks-to-30-minutes-with-kinetic-data | 3 weeks to 30 minutes | SNIPPET (vendor) |
| CloudBolt (state IT case) | State IT agency reduces provisioning from 11 days to 30 minutes | 2021-11 | https://www.cloudbolt.io/wp-content/uploads/state-it-agency-reduces-infrastructure-provisioning-from-11-days-to-30-minutes-using-cloudbolt-1.pdf | 11 days to 30 minutes | SNIPPET (vendor) |
| Fast Company (Google 75 percent claim) | Google CEO says 75 percent of company's code is AI generated | 2026 | https://fastcompany.com/91531519/google-ceo-says-75-of-the-companys-code-is-ai-generated | 75 percent of new code AI-generated (per Pichai blog, as reported) | SECONDARY |
</content>
