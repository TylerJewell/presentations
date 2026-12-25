# AI with Akka and the IT solutions delivery cycle: article plan

Research date 2026-12-12 (Fable). Internal. Wording marked (draft) is proposed for Tyler to reword. Status marks: READ, SECONDARY, SNIPPET.

## 1. Positioning

**Thesis (draft).** The IT solutions delivery cycle is the serial sequence enterprise IT uses for every system: plan, budget, allocate, build, test, review and release. Each stage has its own owner and ends at an approval. Agile, DevOps, cloud and AI coding tools each shortened one stage. Writing and testing code takes 25% to 35% of the time from idea to launch (Bain, 2025). AI with Akka runs the stages as one metered process. Akka Specify builds and tests each system against the company's exit conditions while access is granted and policies are checked. Akka Optimize records what each idea costs in tokens at every station. Lead time falls because the stages overlap and fewer hand-offs remain. People keep every decision, and data migration keeps its calendar time. Modernization is the first use, because the original system gives each rebuild a result to check and a run cost to compare.

**CIO and CAIO as joint readers.**
- The CIO owns the cycle, the legacy estate and the budget for both. The CAIO answers for the return on AI.
- 18% of CAIOs have full control over AI investment decisions (IBM, 2026-11-17).
- Final decision-maker for major AI investments: CAIO 4%, CIO 23%, CEO 40% (Verdantix, 2026-09-10).
- 13% of CIOs report significant or transformational value from AI (Gartner, 2026-10-19, secondary).
- 24% of CIOs are "uncertain about which department is responsible for meeting AI goals or ROI expectations" (CIO.com, 2026).
- 61% of organizations paused, delayed, scaled back or abandoned modernization in the past 24 months (Ensono via CIO.com, 2026-09-24).

**The CAIO claim the evidence supports.** No survey read ranks modernization or IT solutions delivery as the highest-return use of AI. McKinsey 2026 respondents report cost reductions most in supply chain, service operations and manufacturing (snippet). MIT NANDA found the highest return in back-office automation (secondary). BCG: the technology function's share of AI value rose from 7% (2024) to 13% (2025). Supportable claim (draft): a modernization is an AI investment whose return can be measured before it is funded, because it has a known run cost, a metered token cost and an original system to check against.

**Relation to "The economics of modernization with AI".**

| | Economics article | This piece |
|---|---|---|
| Unit | One legacy system, then a portfolio | The cycle every system passes through |
| Variable | Cost | Lead time and hand-offs |
| Questions | What a rebuild costs and saves, how cost is estimated, how Akka Specify does it | Which stages change, who owns each change, what stays, where AI budget goes first |
| First reader | CIO, then CFO and CEO | CIO and CAIO, then CFO and risk |

- Reading order: CAIO or CEO reads this piece first; a CIO with a legacy estate reads the economics article first.
- Links out: §4 to "A company can estimate the model usage of a rebuild before it starts"; §5.4–5.5 to "What we have measured"; §7 to "Data migration and cutover still take calendar time".
- Links back (Tyler to place): from "Modernization fits in the annual plan" and "Modernization accelerates the innovation roadmap".
- Reprints none of the price table, worked examples or probe technique.

**Form.** Blog post, 5,000–6,000 words (~20 min; economics runs 41). Same form as economics: TL;DR, one figure per section, numbered notes, "Limits of the evidence", MP4 loops with posters. Ungated. A white paper in the AAO skin fits once one customer's cycle is measured intake to release. No PDF copy.

**Titles (draft).** 1. "The transformation of IT solutions delivery with AI" (pairs with the economics title). 2. "AI with Akka transforms IT solutions delivery". 3. "The IT solutions delivery cycle with AI". 4. "An IT solutions delivery cycle for every idea". 5. "IT solutions delivery as one metered process". 6. "Modernization and IT solutions delivery are measurable uses of AI". Subtitle: Tyler's slide subtitle, or "The stages IT has run in series for decades can run together, at a cost counted in tokens." (draft)

## 2. Outline

| § | Heading (draft) | Evidence (status) | Akka strength |
|---|---|---|---|
| 1 | Enterprise IT delivers every system through one serial cycle | Stage-Gate (READ); ITIL 4 (SECONDARY); EU 2022/2554 Art. 9(4)(e) (SECONDARY); `stages.md` | None claimed |
| 1.1 | No public source measures the time from idea to production | Bain 25–35% (READ, no method); buying cycle 6–7 months (Gartner 2022, SECONDARY); core banking 4.7 years (Bain 2024, READ) | None |
| 2 | Each earlier method shortened one stage | Forrester "water-Scrum-fall" (SECONDARY); DORA lead time starts at commit (READ) | None |
| 2.1 | AI coding tools shortened the build and added review work | Faros 2025 98% PRs, +91% review (READ, vendor); DORA 2025, Accenture 2026, METR (READ) | None |
| 3 | Few companies have measured a large return on AI | Gartner 13% (SECONDARY); CIO.com 19% (READ); BCG 5% (READ); McKinsey 37% (SNIPPET) | None |
| 3.1 | Few chief AI officers control AI investment decisions | IBM 18% (READ, press); Verdantix 4/23/40% (READ); OMB M-25-21 (READ); Wharton 58% vs 8% (READ) | None |
| 3.2 | The technology function's share of measured AI value is growing | BCG 7%→13% (READ); Menlo coding $34.0B of $77.3B (READ, investor); Anthropic Economic Index 35% (READ). Counter: McKinsey by function (SNIPPET) | Argued (ranking) |
| 4 | A modernization has a known baseline, a metered cost and a checkable result | GAO-25-107795 ~80% O&M (READ); by link: 65 ports, 99.1% cache reads, $0.14–$0.61/M, $94.84; BCG discovery 7,500 hours to ~100 (READ) | Measured for build and test; customer bill an estimate (note 25) |
| 4.1 | The price of a given AI capability has fallen about tenfold a year | a16z (READ); Epoch 47%/quarter, slowing (READ); Anthropic cache multipliers (READ) | n/a |
| 4.2 | A company's token bill depends on volume and mix as well as price | Ramp via TechCrunch (SECONDARY); Gartner 51% higher TCO (SECONDARY); McKinsey ~20% constrained (SNIPPET) | Built (Optimize budgets) |
| 5 | With AI and Akka, the stages run as one metered process | Deck slides 5–13; `stages.md` | Per stage |
| 5.1 | Plan: a committee can select from built systems that carry a measured cost | Inference | Argued |
| 5.2 | Budget: each idea runs inside a token allowance with an owner, forecast and thresholds | Optimize; slide 12 | Built |
| 5.3 | Allocate: the build starts on stubs before access is granted | Slides 5, 7; Dojo | Built; argued for staffing |
| 5.4 | Build: AI composes each system on a runtime known before code is generated | 65 ports; ten rebuilds median 8.5 agent-hours; insurer 200 people-hours | Measured |
| 5.5 | Test: every test case runs through the original and the replacement | 15,282 of 15,308; 2,000 of 2,000 | Measured, chosen cases |
| 5.6 | Review: each release records which policies passed and which were waived | `conform`, `ship` receipt, Akka Verify | Built |
| 5.7 | Release: each capability moves in its own reversible step | Migration plan; research 2026-12-07 | Planned; `ship` has no stage model |
| 6 | No measurement yet covers the whole cycle | Slide 2 times for Coupang, Dojo, CCS Medical; unnamed insurer, airline, bank | Build and test only |
| 7 | AI with Akka leaves the decisions, the sign-offs and the migration calendar unchanged | `report.md` §4 | Stated limits |
| 8 | The CIO and the chief AI officer can read one cycle from the same measures | Thoughtworks 89% (READ); CIO.com 47% (READ); OMB "track AI spending" (READ) | Argued; built (records) |

TL;DR opens; "Limits of the evidence" and "Where to start" close.

## 3. Visuals plan

| # | Caption (draft) | Data | Type | MP4 | Deck |
|---|---|---|---|---|---|
| 1 | The stages of the IT solutions delivery cycle run together. | Stage names; no scale | Animated, from slide draft P1: seven lanes on the plain, production as yellow line, Migrate keeps length | Yes | The slide |
| 2 | Each stage has an owner and ends at an approval. | `report.md` §1 | Thin table | No | No |
| 3 | Each earlier method shortened one stage. | SECONDARY; equal segments | Strips per method, shortened segment yellow | Yes | Candidate |
| 4 | Teams with high AI adoption merged more pull requests and spent longer in review. | Faros 21/98/91% | Three bars | No | No |
| 5 | Few executives report a large return on AI. | Needs Gartner, McKinsey in full | Thin table with question wording | No | No |
| 6 | The CEO or the CIO makes the final AI investment decision at most companies surveyed. | Verdantix | Horizontal bars | No | No |
| 7 | Coding is the largest category of enterprise AI application spending. | Menlo | Ranked bars | No | No |
| 8 | The price of a fixed level of AI capability has fallen about tenfold a year. | Epoch series, licence | Log line over the plain | Yes | Slide 16 candidate |
| 9 | Almost every token in a rebuild is a cache read. | Economics notes 23–24 | One 100% bar | Yes | No |
| 10 | Token use rose, the price fell and total spend stayed flat. | Ramp series | Three indexed lines | No | No |
| 11 | One idea crosses every station in one pass. | Deck slides 5–6 | Animated: bulb line, stations, runtime band | Yes | Slides 5–6 |
| 12 | The evidence differs for each stage. | `report.md` §4 | Thin table, filled/half/outline marks | No | T2 variant |
| 13 | Each owner sets a rule once, and every system is built under it. | Argued | Animated: owners above stations | Yes | Second beat |
| 14 | Time to production fell from years to hours across Akka customer projects. | Customer definitions, clearances | Dot plot, log time axis | Yes | Slide 2 |
| 15 | The CIO and the chief AI officer read the same measures. | Argued | Thin table | No | No |

## 4. Data gaps that block publication

1. No Akka measurement covers intake to release; the insurer's approval, access and release dates would give one.
2. Plan, Budget and Allocate rest on argument.
3. No customer board has reviewed the runtime once.
4. The customer mainframe token bill is an estimate without cache reads; "under $10,000 on average" has no confirmed derivation.
5. Year-line times lack start and end definitions; the airline is 36 hours on one slide and 72 on another.
6. `plan.md` §10 says CCS Medical is not cleared to be named; the brief says it is.
7. No primary idea-to-production duration.
8. The CAIO ranking claim has no source; use the measured-before-funded wording.
9. Unread in full: Gartner 2026-10-19, McKinsey 2026, MIT NANDA PDF, IBM 2026 CAIO report, Stanford AI Index 2026, Ramp, Faros.
10. CAIO prevalence disagrees: ~11% Fortune/S&P 500 (Crist Kolder), ~48% (Verdantix), 76% (IBM).
11. Anthropic cache reads now 0.025× input on the newest tier; re-read the economics article's "a tenth to a twentieth".
12. Accounting treatment of token spend is unstated.
13. "IT solutions delivery cycle" has one search behind it; services firms use "solution delivery" (SNIPPET).
14. Quotations read through a summarising tool need checking against live pages.

## 5. Open questions for Tyler

1. Does the title keep "transforms"?
2. "Funding cycles" and "gated reviews" in the subtitle against "the CFO sets the total and people sign every approval".
3. The settled stage list: build/test/review/release, or execute/migrate.
4. CAIO claim: "highest-impact, lowest-cost" or measured-before-funded.
5. One piece for both readers, or a short CAIO companion.
6. How far the Plan, Budget and Allocate headings go.
7. Whether MIT's 95% figure appears.
8. Which token figure goes public: $94.84 measured, $69–$1,302 at list, or "under $10,000 on average".
9. The year line with three named customers and others by rank and industry.
10. "Tokenized automation" defined in one clause, or "token budget" for bank readers.
11. Close on the offer sentence or no call to action.
12. Whether figure 13 runs with no customer board behind it.
13. The economics draft has "answer key" in one heading and "waits" in several passages, against standing rules.

## Sources added

| Source | Date | URL | Figure | Status |
|---|---|---|---|---|
| OMB M-25-21 | 2025-04-03 | whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf | Replaces M-24-10; CAIO within 60 days, may be the CIO; "provide guidance on AI investments to the agency head and agency CFO" | READ |
| IBM IBV CEO study | 2026-05-04 | newsroom.ibm.com/2026-05-04-ibm-study-ceos-are-reshaping-c-suite-roles-for-the-ai-era | 76% have a CAIO in 2026, up from 26% | READ |
| IBM IBV CAIO study | 2026-11-17 | technode.global/prnasia/ibm-study-chief-ai-officers-see-where-ai-creates-value-but-few-control-investment-decisions/ | 18% full control; 75% say governance, risk or compliance delays AI-driven action | READ (press) |
| Verdantix | 2026-09-10 | verdantix.com/insights/blog/too-many-stakeholders-are-spoiling-the-ai-broth--key-insights-from-the-2026-verdantix-ai-global-survey | CAIO 4%, CEO 40%, CIO 23% | READ |
| Wharton and GBK | 2026-10-13 | knowledge.wharton.upenn.edu/special-report/2026-ai-adoption-report/ | 58% with a new CAIO report strongly positive ROI vs 8% | READ |
| Gartner 2027 CIO Agenda | 2026-10-19 | eweek.com/news/gartner-cio-ai-value-rules/ | 13% value; 58% cost pressure; 51% higher TCO | SECONDARY |
| CIO.com State of the CIO 2026 | 2026-06-01; 2026-04-24 | cio.com/article/4178006/... ; cio.com/article/4162949/... | 19% met goals; 47% formal metrics; 24% uncertain | READ |
| Thoughtworks Global CIO Survey | 2026-10 | thoughtworks.com/insights/reports/global-cio-survey-2026 | 89% redesigning workflows | READ |
| BCG AI Radar 2026 | 2026-01-15 | bcg.com/publications/2026/as-ai-investments-surge-ceos-take-the-lead | 72% CEOs main decision maker; spend 0.8%→1.7% of revenue | READ |
| BCG tech function | 2026-01-06 | web-assets.bcg.com/pdf-src/prod-live/how-ai-is-paying-off-in-the-tech-function.pdf | 7%→13%; 5% at scale; modernization a seventh use case | READ |
| McKinsey State of AI 2026 | 2026-08 | mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai | 37% some EBIT; 32% declined to buy; ~20% constrained by operating costs | SNIPPET |
| MIT NANDA via Fortune | 2025-07 | fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/ | 95% failure rate | SECONDARY |
| Menlo Ventures 2026 | 2026-11-03 | menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf | $77.3B apps; coding $34.0B, 7.7× | READ |
| Anthropic Economic Index | 2026-03-24 | anthropic.com/research/economic-index-march-2026-report | Coding most common; 35% | READ |
| CIO.com on modernization budgets | 2026-09-24 | cio.com/article/4225165/ai-spending-puts-the-squeeze-on-it-modernization-risking-roi.html | 61% paused or cut | SECONDARY |
| a16z LLMflation | 2024-11-12 | a16z.com/llmflation-llm-inference-cost/ | 10× a year; $60 to $0.06/M | READ |
| Epoch AI | 2026-09-22 | epoch.ai/publications/the-plunging-price-of-thought | ~47%/quarter; 32% two years after debut | READ |
| Anthropic pricing | read 2026-12-12 | platform.claude.com/docs/en/about-claude/pricing | Cache reads 0.1×, 0.05×, 0.025× input | READ |
| Ramp/Citadel via TechCrunch | 2026-12-09 | techcrunch.com/2026/12/09/ais-jevons-paradox-may-be-losing-steam/ | Consumption +89%, price −47%, spend flat | SECONDARY |

## 6. Tyler's decisions (2026-12-12)

- Proof: deck slide 2 (`collapse`) measures the end-to-end cycle for each customer project. Pieces are missing on each, but they are the proof points.
- Plan, Budget and Allocate rest on argument; anecdotal evidence is plentiful and acceptable.
- CCS Medical is not cleared to be named.
- The CAIO claim is "highest impact, lowest cost".
- One single piece for CIO and CAIO; no companion.
- Stages: plan, budget, allocate, build, test, review, release.
