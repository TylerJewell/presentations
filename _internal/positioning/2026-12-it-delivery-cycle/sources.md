# Sources for the IT solutions delivery cycle research

- Research date: 2026-12-12. Internal.
- READ: a fetch tool retrieved the page and reported the words. The tool summarizes pages, so each quotation needs a check against the live page before public use.
- SNIPPET: the words were seen only in a search result or search summary.
- SECONDARY: a third party reports the primary source. The page read is named.
- INTERNAL: an Akka file in this repository or the deck on the work drive.
- The thread notes `research/01` to `research/04` hold longer registers, including sources that returned errors and items recalled from memory and left unconfirmed.

## Frameworks and definitions

| Source | Date | URL | Figure or wording used | Status |
|---|---|---|---|---|
| Stage-Gate International, "The Stage-Gate Model: An Overview" | Undated | https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/ | A stage is "a prescribed set of parallel, cross-functional tasks". A gate is "a go/kill and resource-allocation decision point". "logical, linear and sequential". "there is much iteration and circling around" | READ |
| AWS Well-Architected, "Change enablement in ITIL 4", quoting the ITIL 4 Change Enablement Practice Guide | Undated | https://docs.aws.amazon.com/wellarchitected/latest/change-enablement-in-the-cloud/change-enablement-in-itil4.html | Purpose of change enablement: "to maximize the number of successful service and product changes by properly assessing risks, authorizing changes to proceed, and managing the change schedule" | READ (secondary to ITIL) |
| ITIL 4 change types, change authority, CAB, early life support | 2019 edition | Vendor summaries, for example https://www.givainc.com/resources/itil/release-and-deployment-management/ | Standard, normal and emergency changes. Deployment management owns early life support | SNIPPET |
| The Open Group, TOGAF Standard, ADM Phase G | Undated | https://pubs.opengroup.org/togaf-standard/adm/chap11.html | Implementation Governance, compliance reviews, dispensations. The page redirects to a login | SNIPPET |
| Scaled Agile, Lean Portfolio Management | Undated | https://framework.scaledagile.com/lean-portfolio-management/ | "strategy and investment funding, Agile portfolio operations, and governance" | READ |
| DORA, metrics guide | Updated 2026-01-05 | https://dora.dev/guides/dora-metrics/ | Change lead time: "The amount of time it takes for a change to go from committed to version control to deployed in production." | READ |
| DORA, "Streamlining change approval" | 2019 research | https://dora.dev/capabilities/streamlining-change-approval/ | External approval approaches "have a negative impact on software delivery performance". No evidence that formal external review lowers change fail rates | READ |
| Flow Framework (Kersten) | Undated | https://flowframework.org/?p=346 | Flow time, flow efficiency, flow velocity, flow load | SNIPPET |
| Regulation (EU) 2022/2554, Article 9(4)(e) | 2022 | https://www.digital-operational-resilience-act.com/Article_9.html | ICT changes "recorded, tested, assessed, approved, implemented and verified in a controlled manner". "approved by appropriate lines of management". EUR-Lex returned an empty page | SECONDARY |
| Federal Reserve, SR 26-2 | 2026-04-17 | https://federalreserve.gov/supervisionreg/srletters/SR2602.htm | "supersedes and replaces SR letter 11-7" | READ |
| NIST SP 800-37 Rev. 2 | 2018-12 | https://csrc.nist.gov/pubs/sp/800/37/r2/final | Title and year. The Authorize step was not read | READ |
| Wikipedia, "Concurrent engineering", citing Winner et al., IDA Report R-338 (December 1988) | Read 2026-12-12 | https://en.wikipedia.org/wiki/Concurrent_engineering | "a systematic approach to the integrated, concurrent design of products". It "replaces the more traditional sequential design flow" | READ (tertiary) |
| Takeuchi and Nonaka, "The New New Product Development Game", Harvard Business Review | 1986-01 | https://hbr.org/1986/01/the-new-new-product-development-game | Sequential "relay race" against overlapping phases. The page returned the date and no body text | SNIPPET |
| PMI PMBOK Guide; ISACA COBIT 2019; FFIEC DA&M booklet | Various | pmi.org; isaca.org; ithandbook.ffiec.gov | Not read. PMI and FFIEC returned errors. ISACA's page describes COBIT 7 | Not read |

## Durations, overruns and budget shares

| Source | Date | URL | Figure or wording used | Status |
|---|---|---|---|---|
| Bain, "From Pilots to Payoff: Generative AI in Software Development", Technology Report 2025 | 2025-09-23 | https://www.bain.com/insights/from-pilots-to-payoff-generative-ai-in-software-development-technology-report-2025/ | "writing and testing code only accounts for about 25% to 35% of the time from initial idea to product launch". "Speeding up these steps does little to reduce time to market if others remain bottlenecked." Method not stated | READ |
| Flyvbjerg and Budzier, "Why Your IT Project May Be Riskier Than You Think", HBR | 2011-09 | https://arxiv.org/abs/1304.0265 | 1,471 IT projects. "the average cost overrun was 27%". One in six had "a cost overrun of 200%, on average, and a schedule overrun of almost 70%" | READ (arXiv copy) |
| BCG, "Most Large-Scale Tech Programs Fail. Here's How to Succeed" | 2024-11-13 | https://www.bcg.com/publications/2024/most-large-scale-tech-programs-fail-how-to-succeed | 30% "fully meet expectations for timeline, budget, and scope". 35% "fail to deliver across all criteria". More than 1,000 executives | READ |
| McKinsey and University of Oxford, "Delivering large-scale IT projects on time, on budget, and on value" | 2012 | https://www.mckinsey.com/capabilities/transformation/our-insights/delivering-large-scale-it-projects-on-time-on-budget-and-on-value | More than 5,400 projects. 45% over budget, 7% over time, 56% less value. Fetches timed out twice | SNIPPET |
| Flyvbjerg et al., "The Empirical Reality of IT Project Cost Overruns", JMIS | 2022 | https://arxiv.org/abs/2210.01573 | 5,392 IT projects. Overruns follow a power-law distribution | SNIPPET |
| MuleSoft Connectivity Benchmark Report, Salesforce announcement | 2025-01-29 | https://www.salesforce.com/news/stories/connectivity-report-announcement-2025/ | Projects not delivered on time rose "to 29% in 2024" from 26%. 1,050 IT leaders. 18% more projects expected in 2025 | READ, vendor survey |
| APQC, through CFO.com, "Cycle Time to Complete the Annual Budget" | 2021-11 | https://www.cfo.com/corporate-finance/2021/11/cycle-time-to-complete-the-annual-budget-metric-of-the-month/ | Top performers finish in 25 days or less. About 3,900 organizations. The process can start in June or earlier | SNIPPET |
| Gartner CIO agenda | 2026 | https://www.gartner.com/en/articles/cio-agenda | "only 18% of CIOs embrace dynamic, off-cycle reprioritization today". "only 48% of digital initiatives meet or exceed business targets" | SNIPPET |
| Gartner survey of technology buying, through CIO.com | 2022-09-07 | https://www.cio.com/article/406456/government-tech-procurement-takes-three-times-longer-than-average.html | Government buying cycle averages 22 months. "at least 48% of all respondents" reported about six to seven months. 1,120 executives. The Gartner release returned an error | SECONDARY, READ |
| DORA 2024 performance clusters, through Octopus Deploy | 2024 | https://octopus.com/blog/2024-devops-performance-clusters | Change lead time: elite less than a day, high one day to one week, medium one week to one month, low one to six months. Elite is less than 20% of organizations | SECONDARY, READ |
| GitLab DevSecOps survey | 2020-05 | https://about.gitlab.com/blog/what-blocks-faster-code-release/ | 47% named testing as the top cause of release delays | SNIPPET |
| Capgemini World Quality Report series | 2014 to 2019 | Secondary summaries | Testing at 23% to 35% of IT budgets across editions | SECONDARY |
| 18F, "Taking the ATO process from 6 months to 30 days" | 2018-07-19 | https://18f.gsa.gov/2018/07/19/taking-the-ato-process-from-6-months-to-30-days | Authorizations across government "have traditionally taken 6-18 months". The site did not resolve on 2026-12-12 | SNIPPET |
| Defense One, Navy CIO statement | 2023-02 | https://www.defenseone.com/technology/2023/02/can-new-information-security-approach-save-navy-1b-year/382984/ | Authority to operate "takes an average of 17 months" | SNIPPET |
| MeriTalk, USDA associate CIO statement | Undated | https://www.meritalk.com/?p=206157 | Federal average authorization time of 210 days | SECONDARY |
| GitLab and Harris Poll, "GitLab Survey Reveals the AI Paradox" | 2025-11-10 | https://about.gitlab.com/press/releases/2025-11-10-gitlab-survey-reveals-the-ai-paradox/ | 3,266 respondents. "76% find that currently, more compliance issues are discovered after deployment than during the development process". 7 hours a week lost | READ, vendor survey |
| The Pragmatic Engineer, "Code freezes" | 2023-01-03 | https://newsletter.pragmaticengineer.com/p/code-freezes | Freezes of one to two weeks around Black Friday and one to two weeks at the year end. More than 100 responses from large technology companies | READ |
| Bain, "Disruption from Within: De-risking Banking Transformations at Speed" | 2024-03 | https://bain.com/how-we-help/disruption-from-within-de-risking-banking-transformation-at-speed | "the average 4.7 years to implement a new core banking system". Bain cites no source | READ |
| McKinsey, "Core systems strategy for banks" | Undated | https://www.mckinsey.com/industries/financial-services/our-insights/banking-matters/core-systems-strategy-for-banks | Core banking projects run two to three years. The fetch timed out | SNIPPET |
| GAO-25-107795 | 2025-07-17 | https://www.gao.gov/products/gao-25-107795 | "about 80 percent on operations and maintenance of existing IT". 69 systems reviewed. Eleven selected systems aged 23 to 60 | READ |
| GAO-19-471 | 2019-06-11 | https://www.gao.gov/products/gao-19-471 | Ten most critical legacy systems "8 to 51 years old" | READ |
| McKinsey, "Tech debt: Reclaiming tech equity" | 2020 survey of 50 CIOs | https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/tech-debt-reclaiming-tech-equity | 10% to 20% of the new-product technology budget diverted to technical debt. Debt at 20% to 40% of the technology estate. The fetch timed out | SNIPPET |
| Standish CHAOS 2020; Planview flow efficiency | 2020; 2023 | Secondary posts; unreadable PDF | Not used. Secondary sources disagree, and the Planview PDF could not be read | Not used |

## Earlier waves and AI coding tools

| Source | Date | URL | Figure or wording used | Status |
|---|---|---|---|---|
| Forrester (West), "Water-Scrum-Fall Is the Reality of Agile for Most Organizations Today" | 2011-07-26 | https://www.infoq.com/news/2011/12/water-scrum-fall-is-the-norm | The pattern's name. The report is paywalled | SECONDARY |
| Redgate, database DevOps survey | 2024 | https://www.red-gate.com/blog/database-devops/discover-the-real-state-of-database-devops-in-financial-services-in-redgates-latest-report | 38% require CAB approval for database deployments | SNIPPET |
| Cloud provisioning case studies (Kinetic Data, CloudBolt) | 2021 and undated | See `research/03` | Three weeks to 30 minutes; 11 days to 30 minutes | SNIPPET, vendor |
| DORA 2024 report, platform engineering and AI findings | 2024-10 | https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report | Throughput about 8% lower for platform users. AI adoption: throughput down about 1.5%, stability down about 7.2% | SNIPPET |
| Peng et al., GitHub Copilot experiment, arXiv 2302.06590 | 2023-02 | https://arxiv.org/abs/2302.06590 | 55.8% faster on one task, 95 developers | SNIPPET |
| Cui et al., Management Science | 2025 | https://pubsonline.informs.org/doi/10.1287/mnsc.2025.00535 | 26.08% more completed tasks, 4,867 developers | SNIPPET |
| Paradis et al., Google, arXiv 2410.12944 | 2024-10 | https://arxiv.org/abs/2410.12944 | About 21% faster, 96 engineers | SNIPPET |
| METR, early-2025 developer productivity study | 2025-07-10 | https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ | 16 developers, 246 tasks, 19% longer with AI. Expected 24% faster | READ |
| METR update | 2026-02-24 | https://metr.org/blog/2026-02-24-uplift-update/ | Developers are likely faster now. The estimate is a poor proxy | SNIPPET |
| Faros AI, "The AI Productivity Paradox Report 2025" | 2025 | https://www.faros.ai/blog/ai-productivity-paradox-report-2025 | More than 10,000 developers. 21% more tasks, 98% more pull requests, review time up 91%. "no significant correlation between AI adoption and improvements at the company level" | READ (vendor blog) |
| Google Cloud, 2025 DORA report announcement | 2025-09 | https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report | "a positive relationship" with throughput. "a negative relationship with software delivery stability" | READ |
| Accenture, "AI makes coding faster. Your delivery model slows it down." | 2026-07-10 | https://www.accenture.com/us-en/blogs/cloud/ai-native-software-delivery | "AI sped up execution, not delivery." "Most enterprises remain locked into processes that were designed for humans—reviews, approvals, handoffs, meetings". 60% to 75% shorter delivery, no method given. Term: "AI-native SDLC" | READ |
| Bain, "The Rise of the AI Development Life Cycle" | 2026-06-04 | https://www.bain.com/insights/the-rise-of-the-ai-development-life-cycle/ | "In 2024, we observed gains in the range of 10% to 15%". "Today, those benchmarks already feel outdated." 53% see faster release cycles | READ |
| Thoughtworks, Looking Glass 2026 | 2026 | https://www.thoughtworks.com/en-us/insights/looking-glass/looking-glass-2026/AI-and-software-delivery | "a typical uplift of up to 15%" | READ |
| Gartner, "Innovation Insight: AI Software Factories" | 2026-09-17 | https://www.gartner.com/en/documents/8397881 | Agents "trapped inside a slow, human-coordinated SDLC that caps their performance". The page returned an error | SNIPPET |
| McKinsey, "Unlocking the value of AI in software development" | Undated | https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/unlocking-the-value-of-ai-in-software-development | 16% to 30% gains among leading adopters | SNIPPET |
| Amazon Q Developer; Google migrations (arXiv 2501.06972); Morgan Stanley DevGen.AI | 2024 to 2026 | See `research/03` | 50 days to hours; about 50% less migration time; 280,000 hours | SNIPPET, self-reported |

## Language

| Source | Date read | URL | Wording used | Status |
|---|---|---|---|---|
| AWS, AI-DLC | 2026-12-12 | https://aws.amazon.com/lp/ai-dlc/ | "The AWS methodology for building software with AI." Phases "Inception", "Construction", "Operations" | READ |
| AWS Transform | 2026-12-12 | https://aws.amazon.com/transform/ | "Accelerate enterprise modernization with agentic AI" | READ |
| Microsoft Azure, "Agentic DevOps" | 2026-12-12 | https://azure.microsoft.com/en-us/blog/agentic-devops/ | "agentic DevOps—the next evolution of DevOps". "every stage of the software lifecycle" | READ |
| GitLab Duo Agent Platform | 2026-12-12 | https://about.gitlab.com/gitlab-duo-agent-platform/ | "AI orchestration across the entire software lifecycle". "Coding agents get you to the MR." | READ |
| Atlassian Rovo Dev | 2026-12-12 | https://www.atlassian.com/software/rovo-dev | "the AI-native SDLC for every software team". "from idea to deployment" | READ |
| Harness | 2026-12-12 | https://www.harness.io/ | "Your software factory from idea to production" | READ |
| IBM Bob | 2026-04-28 | https://www.ibm.com/new/announcements/shifting-from-ai-assisted-coding-to-ai-assisted-delivery-with-ibm-bob | "AI-assisted delivery" (title) | SNIPPET |
| McKinsey, "Beyond the copilot" | 2026 | https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/beyond-the-copilot-scaling-the-agentic-product-development-life-cycle | "agentic product development life cycle (PDLC)" | SNIPPET |
| Gartner CIO survey release | 2026-10-19 | https://www.gartner.com/en/newsroom/press-releases/2026-10-19-gartner-survey-finds-only-13-percent-of-cios-say-their-enterprise-has-realized-significant-or-transformational-value-from-ai | 13% of CIOs report significant value from AI. 51% expect AI to raise total cost of ownership | SNIPPET |
| Deloitte, State of AI in the Enterprise 2026 | 2026 | https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html | 25% have moved 40% or more of pilots into production | SNIPPET |
| Search for "IT solutions delivery cycle" | 2026-12-12 | Search results | Results use "software delivery", "SDLC" and "development life cycle". No vendor use of "IT solutions delivery cycle" appeared | SNIPPET |
| Search for "tokenized automation" | 2026-12-12 | Search results | The phrase did not appear. "Tokenomics" appears at Deloitte, Accenture (offering launched 2026-07-29), ServiceNow, BCG, Infosys and Fujitsu | SNIPPET |
| ABA Banking Journal and others on tokenized deposits | 2026 | https://bankingjournal.aba.com/2026/03/tokenized-deposits-the-future-of-tokenized-money-for-financial-market-settlement/ | In banking, "tokenized" describes deposits and assets recorded on a distributed ledger | SNIPPET |
| Akka research of 2026-12-10 on about 60 vendor pages | 2026-12-10 | `_internal/positioning/2026-12-corporate-positioning/research/01` to `04` | "months, not years" at AWS, Cognition, Cognizant, Kyndryl. "software factory" at Factory and Tessl. Gartner AI software factory category | INTERNAL |

## Akka sources

| File | Used for |
|---|---|
| `G:\My Drive\tyler\work\your-roadmap-accelerated.html` | Slide titles and slide words for slides 2 to 17. Talk-track facts, marked as such |
| `_internal/positioning/2026-12-corporate-positioning/plan.md` | The eight obligations, crowded claims, facts awaiting confirmation (section 10) |
| `_internal/positioning/2026-11-platform-narrative/the-argument.md`, `vision.md`, `what-akka-does-today.md` | Tyler's argument, the runtime reviewed once, exit conditions, the conformance receipt |
| `website/demo/economics-of-modernization/storyboard.md`, `worked-examples.md`, `research/modernization-program-cost.md` | Rebuild cost examples, the 65 ports, the insurer's figures, TSB, the 8 to 18 months to switch-off |
| `_internal/positioning/2026-12-migration-strategies/research/_brief.md`, `0-akka-platform.md` | What Akka Specify plans and what it carries out in a migration, verified 2026-12-07 |
| `akka-specify-modernization-positioning.md` | Akka Specify as tooling; the Dojo and bank examples |
| `_internal/akka-facts.md` | Read for context. `plan.md` records eight points on which it is out of date |
| `_internal/positioning/2026-12-corporate-positioning/slide-drafts/` | Earlier slide drafts c01 to c15 and t1 to t3 |
