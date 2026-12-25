# The enterprise IT solutions delivery cycle and what AI with Akka changes

- Research date: 2026-12-12. Internal, in the gitignored `_internal/positioning/2026-12-it-delivery-cycle/`.
- Use: the before/after slide in "Your roadmap, accelerated" and the akka.io positioning.
- Companion files: `stages.md` (one row per stage), `sources.md` (every source with its status), `research/01` to `research/04` (thread notes).
- Wording marked (draft) is proposed for Tyler to reword. Wording in quotation marks is a source's own.

## Executive summary

- The enterprise IT solutions delivery cycle is a gated sequence: portfolio selection, business case, annual funding, staffing and procurement, requirements, architecture review, build, test, security and risk review, change approval, cutover, operation and decommission. Each stage has its own owner and ends at an approval.
- Stage-Gate calls a gate "a go/kill and resource-allocation decision point". ITIL 4 change enablement authorizes each change. EU law requires every ICT change at a financial firm to be "recorded, tested, assessed, approved, implemented and verified".
- No primary source measures the average time from idea to production in an enterprise.
- Writing and testing code takes "about 25% to 35% of the time from initial idea to product launch" (Bain, 2025).
- Agile, DevOps, cloud, low-code and platform engineering each shortened one stage.
- AI coding tools speed the build and add work to the stages after it: teams with high AI adoption merged 98% more pull requests, and review time rose 91% (Faros, 2025). Accenture, July 2026: "AI sped up execution, not delivery."
- AWS, Microsoft, Accenture, Atlassian, GitLab, Harness and IBM claim the software lifecycle, requirements to deployment. No claim read covers portfolio selection, budgeting, allocation or migration.
- Akka evidence: measured for Execute and Test; built without a customer measurement for Review, Budget and Migrate; argued for Plan and Allocate.
- People still select ideas, set budgets, grant access, sign acceptance and approve releases. Data migration and stateful cutover keep calendar time.
- "Delivery cycle" and "tokenized automation" appear on no vendor page read. In banking, "tokenized" also describes ledger-based deposits and assets.

## 1. Stages, owners and gates

| Tyler's stage | Stages inside it | Owner | Gate that ends it |
|---|---|---|---|
| Plan | Demand intake, portfolio planning, business case | CIO, PMO, investment committee | Investment decision |
| Budget | Annual budgeting, funding gates | CFO, FP&A | Annual approval, then stage funding |
| Allocate | Staffing, vendor procurement, access, environments | PMO, procurement, system and data owners | Contract signature, access approval |
| Execute | Requirements, architecture and design review, build | Product owner, architecture board, engineering | Sign-off, compliance review, merge |
| Test | Integration, QA, performance, UAT | QA, business owner | Test exit, UAT sign-off |
| Review | Security, risk and compliance review, change approval, release | CISO, second-line risk, CAB | Risk acceptance, change authorization |
| Migrate | Deployment, data migration, cutover, hypercare, operation, decommission | Operations, data owners, service owner | Go or no-go, handover |

Frameworks: Stage-Gate ("logical, linear and sequential"); ITIL 4 change enablement and standard (pre-approved) changes; TOGAF Phase G compliance reviews (search summaries only); SAFe Lean Portfolio Management; DORA change lead time (starts at commit); Flow Framework; DORA Article 9(4)(e); Fed SR 26-2; NIST SP 800-37; SOX separation of duties. PMBOK and COBIT were not read.

## 2. Why the cycle is long and serial

Annual funding; gates that need the previous stage's finished output; hand-offs between owners; scarce expertise; access and procurement; risk and regulatory evidence on a finished system; change calendars, freezes and parallel runs.

| Stage | Figure | Source | Status |
|---|---|---|---|
| Whole cycle | Code is "about 25% to 35% of the time from initial idea to product launch" | Bain 2025 | Read |
| Whole cycle | 29% of IT projects not delivered on time in 2024 | MuleSoft 2025 | Read, vendor survey |
| Plan | 27% average cost overrun across 1,471 projects; one in six overran cost 200% and schedule ~70% | Flyvbjerg and Budzier, HBR 2011 | Read |
| Plan | 30% of large programs meet timeline, budget and scope | BCG 2024 | Read |
| Plan | 45% over budget, 7% over time, 56% less value | McKinsey/Oxford 2012 | Snippet |
| Budget | Top performers finish the annual budget in ≤25 days | APQC via CFO.com 2021 | Snippet |
| Allocate | 48% report a 6–7 month technology buying cycle; government 22 months | Gartner 2022 via CIO.com | Secondary |
| Build | Commit to production <1 day (elite) to 1–6 months (low) | DORA 2024 via Octopus | Secondary |
| Test | 47% name testing as top cause of release delays | GitLab 2020 | Snippet |
| Review | Federal ATO 6–18 months; Navy averaged 17 | 18F 2018; Defense One 2023 | Snippet |
| Review | External change approval has "a negative impact on software delivery performance" | DORA | Read |
| Review | 76% find more compliance issues after deployment | GitLab/Harris 2025 | Read, vendor survey |
| Review | Code freezes 1–2 weeks around Black Friday and year end | Pragmatic Engineer 2023 | Read |
| Migrate | New core banking takes 4.7 years on average | Bain 2024 | Read, no method |
| Migrate | Failed core migration cost a UK bank £330.2M | TSB 2019 | Primary |
| Operate | ~80% of US federal IT spend is O&M | GAO-25-107795 | Read |
| Operate | 10–20% of new-product tech budget diverted to tech debt | McKinsey 2020 | Snippet |
| Decommission | GAO's 11 critical legacy systems are 23–60 years old | GAO-25-107795 | Read |

Gaps: no average idea-to-production time; Bain's share has no stated method; no flow-efficiency figure; no CAB, commercial security review or bank model-validation durations; Standish omitted.

## 3. Each earlier wave shortened one stage

| Wave | Shortened | Left as it was |
|---|---|---|
| Agile | Build iteration | Planning, funding, release ("water-Scrum-fall", Forrester 2011) |
| DevOps, CI/CD | Commit to deploy | Everything before commit; CAB where kept |
| Cloud | Provisioning | Funding, approval, testing, compliance |
| Low-code | Departmental apps | Core systems |
| Product operating model | Funding and teams where adopted | Annual budgeting where finance kept it |
| Platform engineering | Environment self-service | Approval, release, compliance |
| AI coding assistants | Coding tasks | All other stages; review and release got more work |

Task-level gains: Copilot 55.8% (snippet), Cui et al. 26% (snippet), Google ~21% (snippet), METR −19% (read; revised view Feb 2026, snippet). Company level: Bain 2025 ("Speeding up these steps does little to reduce time to market if others remain bottlenecked"); Faros 2025 (+21% tasks, +98% PRs, +91% review time, "no significant correlation… at the company level"); DORA 2025 (positive for throughput, negative for stability); GitLab 2025; Accenture 2026 ("Most enterprises remain locked into processes that were designed for humans—reviews, approvals, handoffs, meetings"); Thoughtworks 2026 (up to 15%); Gartner 2026 (agents "trapped inside a slow, human-coordinated SDLC", snippet).

Correction to the thesis (draft): AI coding tools shorten the build and add load to review, test and release. Bain said in June 2026 its 10–15% figure "already feel[s] outdated"; a slide that names which stages each approach shortens stays accurate. AI modernization results (Amazon, Google, Morgan Stanley) measure code conversion only.

## 4. What AI with Akka changes, stage by stage

| Stage | Today | With Akka | Kind of change | Unchanged |
|---|---|---|---|---|
| Plan | Committee selects a few projects a year from estimates | Anyone starts an idea; Specify researches, specifies and builds it; committee selects from built systems with measured cost | Selection moves after the build | People choose what reaches production |
| Budget | Annual estimate per project | Token allowance per idea; Optimize records cost per station; budgets with owner, forecast, thresholds | Estimate becomes metered limit | CFO sets total; people's hours, data migration, parallel run, platform fee outside tokens |
| Allocate | Staff, experts, vendor, access requests | AI does station work; discovery and probes; stubs until access | Build runs while access is granted | Access grants keep their duration |
| Execute | Requirements, design, review, build in series | Nine stations in one pass; runtime supplies durability, replication, failover, scaling | Four activities become one run | Team answers questions, approves mocks |
| Test | After build, sample of cases | Exit conditions first; every case through original and replacement; stubs from day one | Earlier, full coverage | UAT sign-off |
| Review | Boards review each finished system | Policies as exit conditions at every station; runtime reviewed once; `ship` receipt; Verify controls in running systems | End gate becomes continuous condition | People sign; Akka supplies evidence |
| Migrate | One cutover after long parallel run | Phase cutover and rollback in the plan; optional migration plan; reversible capability steps | One cutover becomes many small steps | Data migration and stateful cutover take calendar time |

Stages collapse (ten OSS systems at a median 8.5 agent-hours; airline 36 hrs on slide 2, 72 on slide 8). Stages run concurrently (many ideas at once; build on stubs during access; policy checks during build). Stages move earlier (compliance, parity, architecture review; build before funding is this research's inference). Units change (budget in tokens, capacity in ideas; slide 16).

| Stage | Evidence |
|---|---|
| Execute, Test | Measured: 65 OSS ports; insurer 2,000 of 2,000; 200 logged hours on one mainframe port |
| Review | Built; no customer board procedure change shown |
| Migrate | Planned; `ship` has no stage model; no percentage split or mirroring in ingress |
| Budget | Built; no customer replaced project funding |
| Plan, Allocate | Argued; Dojo supports Allocate |

No Akka measurement covers intake to decommission. An Asian bank budgeted three years and reached parity in two months (unconfirmed, unnamed).

Akka changes nothing in: which ideas are funded and the total; access grant time; legally assigned sign-offs; change calendars; data migration, stateful cutover, parallel run and switch-off (8–18 months in vendor cases); the first purchase of Akka; each owner's procedure.

## 5. Language

Buyers describe delivery by results (value, pilots to production, reprioritization), not lead time (Gartner, Deloitte snippets). CIO: roadmap, backlog, productivity, modernization, technical debt, SDLC. CFO: budget, forecast, TCO, ROI, business case. Board: value from AI, risk, governance.

Owned or crowded: AI-DLC (AWS), agentic DevOps (Microsoft), AI-native SDLC (Accenture, Atlassian), "software factory from idea to production" (Harness), "AI orchestration across the entire software lifecycle" (GitLab), AI-assisted delivery (IBM), agentic PDLC (McKinsey), AI development life cycle (Bain), AI software factory / dark factory / agentic SDLC, spec-driven development, continuous modernization, "months, not years". Every lifecycle claim starts at requirements and ends at deployment.

"Delivery cycle" is unclaimed and wider than SDLC. "Tokenized automation" is unclaimed; "tokenomics" is current at Deloitte, Accenture (offering launched 2026-07-29), ServiceNow, BCG, Infosys; banks may hear the ledger meaning. "Transformation" invites a services comparison; earlier research retired "AI transformation" for lacking a unit, and the drawn stages give it one. "Delivery" needs the customer as owner ("how IT delivers", "your delivery cycle"). The manufacturing precedent is concurrent engineering (IDA 1988; Takeuchi and Nonaka 1986, "relay race").

Candidate names (draft): "your delivery cycle" with seven stages named; "tokenized automation" (define in one clause); "a delivery cycle for every idea"; "concurrent delivery"; "idea to production" (Harness's headline); "continuous" anything (collides).

## 6. Before/after pictures

- **A. The stages run together (top three).** Seven bars end to end become seven overlapping bars in a short span; Migrate keeps a tail. Risk: no sourced total length.
- **B. Each owner decides once (top three).** Owners act once per project in turn, then each sets one thing once (token budget, reviewed runtime, exit conditions and controls, release rule) that every idea passes under. Beat line (draft): "Each owner decides once, and every system inherits it." Risk: no customer board works this way yet; keep every owner on the slide.
- **C. The build comes before the funding decision (top three).** Estimate first, evidence last becomes built system, parity and measured cost before the decision. Beat line (draft): "You decide on a working system and its measured cost." Risk: inference.
- **D.** Thin table of seven stages before and with Akka. Safest, least new, word budget tight.
- **E.** Three states: today, AI coding tools (Execute shortens, Test and Review lengthen), Akka (all seven shorten). Bain's 25–35% sets Execute's width; the only sourced proportion.
- **F.** One cycle a year becomes a cycle for every idea.
- **G.** The limits change (belongs on slide 16).
- **H.** Gates become exit conditions (Review only).

Recommended: A as the slide, with B as its second beat for risk and finance rooms, or C for CIO and CFO rooms.

## 7. Subtitle candidates for "AI with Akka changes how IT delivers systems." (draft)

| # | Subtitle (draft) | Words | Finding |
|---|---|---|---|
| 1 | "Tokenized automation transforms the IT solutions delivery cycle itself." | 8 | Tyler's; "delivery cycle" unclaimed |
| 2 | "The IT solutions delivery cycle becomes tokenized automation." | 7 | Tyler's; overstates Review |
| 3 | "Tokenized automation now runs every stage of the delivery cycle." | 10 | Earlier waves shortened one stage; code is 25–35% (Bain) |
| 4 | "Tokenized automation runs the delivery cycle from plan to migration." | 10 | Rival claims run requirements to deployment |
| 5 | "Tokenized automation transforms planning, funding, building, testing, review and migration." | 10 | Buyer's nouns; omits Allocate |
| 6 | "Tokenized automation makes the serial delivery cycle concurrent." | 8 | Stage-Gate "linear and sequential"; concurrent engineering |
| 7 | "The stages of the delivery cycle run together, on tokens." | 10 | Plain form of 6; matches picture A |
| 8 | "Token budgets replace headcount as the delivery cycle's limit." | 9 | Slide 16; tokenomics current |
| 9 | "Tokenized automation runs the cycle, and people keep every decision." | 10 | What Akka does not change |
| 10 | "The delivery cycle itself becomes automation you fund in tokens." | 10 | Defines "tokenized" for banks |

Recommendation: 4 or 3 with picture A; 9 for risk and audit rooms; 1 is closest to Tyler's wording without 2's overstatement.

## 8. Open questions for Tyler

1. Replace slide 3 or add a slide (slide 14 answers slide 3's rows; plan.md uses them site-wide).
2. Seven stages, or add Operate and Decommission.
3. Define "tokenized automation" for bank rooms.
4. How far to claim Plan, Budget and Allocate without a customer measurement.
5. The before picture's scale: none, sourced stage figures, or one customer's planned duration.
6. Migrate: shorter, or small reversible steps with a calendar tail.
7. CFO questions on tokens: capitalization, approver, place in the annual budget.
8. Evidence for "decides once" from any customer board.
9. Customer names: insurer, airline and bank stay unnamed; Coupang, Dojo and CCS Medical are cleared.

## Method and limits

Four research threads plus a gap pass on 2026-12-12; Akka files read directly. "Read" pages came back as tool summaries; check every quotation against the live page before public use. Snippet-only: all Gartner, McKinsey, APQC, 18F and Navy, DORA 2024, and task-level AI studies other than METR. Unreadable: Gartner, McKinsey, PMI, The Open Group, FFIEC, EUR-Lex, APQC, 18F. Not researched: outsourcing, Beyond Budgeting, hiring lead times, model validation times, most services firms. Akka figures carry the open checks in `plan.md` §10.
