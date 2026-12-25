# Akka positioning and content plan

Prepared for Tyler on 2026-12-10. Internal, and kept in the gitignored `_internal/positioning/2026-12-corporate-positioning/`.
Two strategists wrote independent recommendations from the same research: one on Opus (`plan-draft-mine.md`) and one on
Fable (`strategist-take.md`). This plan merges them. Every line marked (draft) is proposed wording for Tyler to reword.
Lines in quotation marks without that mark are Tyler's, from the deck, his essay or approved canon.

## 1. The recommendation

1. The home line stays: "We provide a platform for scaling AI, efficiently."
2. "Your roadmap, accelerated." becomes the public promise under it, on the overview hero and at the top of every sales
   deck.
3. The deck supplies the measures the home line lacks. Scaling is the time each idea and each existing system takes to
   reach production. Efficiently is what each one costs in tokens. Those two figures sit under the line wherever it
   appears.
4. Slide 3's eight obligations become the problem frame for the whole site. The overview answers every row, and each
   solution page opens on the rows it answers. Comparison pages and battlecards score each rival on the same rows.
5. The overview is rebuilt as the deck for a reader with no presenter, in the deck's order. Each solution page takes
   its hero from slide 4 and its sections from that solution's slides.
6. Pages open on the claims no competitor makes:
   - whole systems reach production in days and hours, by name;
   - the runtime is known before any code is generated, so AI writes less;
   - a rebuild has a cost in dollars;
   - one platform builds, proves, ships, runs and governs the same system, and shows what it costs.
7. No page or section opens on a crowded claim. The crowded claims are governance, runtime enforcement, cost visibility,
   model routing, "control plane", "months, not years", continuous modernization and a bare "software factory".
8. The category noun stays "AI platform". Gartner's new AI software factory research is where analysts should meet Akka
   Specify, and Akka never uses a bare "AI factory".
9. One offer closes every page and deck: "We can help you modernize any legacy system in under a week."
10. Work starts with the sources of truth (the fact sheet and the canonical llms block), then the five product pages,
    then the rest in ten waves. Every page gets a storyboard and Tyler's words before it is built.

## 2. Why the deck works

| Mechanism | In the deck | What carries to the web |
|---|---|---|
| The title names the buyer's own plan | "Your roadmap, accelerated." No vendor in the research uses roadmap, backlog or "every idea" as a claim. | The overview hero, and the opening of every sales deck |
| Results come before any claim about Akka | Slide 2 draws ten projects on a year line while the unit falls from years to hours. | The overview opens on the year line, and each claim carries its figure beside it |
| The problem is the buyer's obligations | Slide 3 states eight obligations in the nouns a risk or architecture committee uses. Rivals open on "AI chaos" and "agent sprawl". | One shared list of obligations that every page answers by name |
| Every obligation is answered and counted back | Slides 5 to 13 answer named rows, and slide 14 returns the eight rows with the answering part of Akka. | The overview closes on the answered table, each row linked to its section |
| The home line arrives as the answer | Slide 4 says what Akka is after the results and the obligations. | The line sits under the promise, with the stack and the environments below it |
| Depth comes in two steps | Slide 5 shows the factory whole; slide 6 opens the same picture into its phases. | The overview shows step one for each solution; the solution page shows step two |
| One picture, one sentence | Each slide settles on one frame under a complete-sentence headline of 8 words or fewer. | Each section has one picture, one headline sentence and one subtitle |
| Money in plain figures | A rebuild in hours for under $10,000 in tokens. No rival publishes a dollar cost to rebuild. | The figure appears beside the claim with its basis |
| One concrete close | "We can help you modernize any legacy system in under a week." | The same offer on every page |

## 3. What the market research found

The research read about 60 vendors' own pages on 2026-12-10, plus the 2026 analyst research and buyer surveys. The
research files are `research/01` to `research/05`.

**Claims no competitor page makes.**
- One product takes a system from an idea or an existing system to production and keeps running and governing it. The
  path covers equivalence with the original and a migration plan. Every rival stops earlier:
  - at a pull request: Claude Code, Cursor, Codex, Kiro, Factory, Tessl, Spec Kit;
  - at verified generated code: AWS Transform, IBM, Mechanical Orchard;
  - at a hosted app: Replit, v0;
  - at retirement of the legacy system: Google Dual Run;
  - at go-live, with services staff after it: Cognizant.
- A whole system rebuilt in days or hours, with a named customer. The fastest rival case is AWS Transform's seven
  months. AWS, Cognition, Cognizant and Kyndryl all say "months, not years".
- A rebuild cost in dollars. Rivals give percentages. No rival uses lines of code as a measure, against the airline's
  210,000 lines becoming 9,000.
- A runtime with a stated throughput. No agent platform states one, and none uses the word "durable".
- Guaranteed enforcement and tamper-resistant evidence. No governance page read claims either. Five rival pages could not
  be read (AWS AgentCore Policy, Microsoft Purview, ServiceNow, Google Model Armor, Guardrails AI), so this is a candidate.
- Build-time and production token spend in one record with the governance verdict, and a ledger of estimated against
  realized savings.

**Claims that are crowded.**

| Claim | Who makes it |
|---|---|
| Governance of any AI system | IBM ("Govern any AI, anywhere"), ServiceNow, Holistic AI, OneTrust, Arthur |
| Enforcement at runtime | Fiddler, Noma, OneTrust, Holistic AI, Arthur, Cisco, Kong, Lakera, Zenity |
| Cost visibility and attribution | CloudZero, Vantage, Finout, Datadog, Kong, LiteLLM, Databricks |
| Routing, caching, small models on your data | Not Diamond, Databricks, Fireworks, Together, CoreWeave, Predibase |
| Governance and cost in one product | Fiddler, Arthur, Kong, Databricks, Datadog, Prisma AIRS |
| "Software factory" as a noun | Factory and Tessl (headlines), Microsoft Foundry ("The AI app and agent factory"), Gartner (category, 2026-12-01) |
| Continuous modernization | AWS Transform ("Get modern. Stay modern."), Kyndryl |
| "Control plane" | IBM, Microsoft Agent 365, Snowflake, ServiceNow, Fiddler, Palo Alto Networks, CloudZero |
| "Every AI dollar" | CloudZero's hero and a Finout heading; also the Optimize commercial's working title |
| "Optimize" and "Verify" as names | Salesforce and Microsoft ship an "Agent Optimizer"; IBM uses "Verify" |

**Analysts.** No 2026 Gartner, Forrester or IDC placement retrieved names Akka. Three categories fit parts of the
story:
- IDC's agentic AI platforms MarketScape (October 2026) and Forrester's AI Platforms Wave (Q3 2026) fit the runtime and
  Verify.
- Gartner's AI software factory research (Innovation Insight 2026-09-17; Market Overview 2026-12-01) fits Akka Specify.
  Its definition is scoped to software engineering.
- Gartner's AI-Augmented Code Modernization Tools Magic Quadrant (2026-08-03) evaluates conversion tools, and it would
  set Akka beside BMC and Rocket.

**Buyers.** The 2026 surveys count production as a measured state, and they name governance and token cost as the gaps:
- 13% of CIOs report significant value from AI (Gartner, 2026-10-19).
- 25% of organizations have moved 40% or more of their pilots into production (Deloitte 2026).
- 57% of infrastructure leaders call their AI governance weak (Gartner, 2026-11-16).
- About 20% say token and operating costs constrained their use of AI (McKinsey 2026).

The Gartner figures come from search snippets, and each one is read in full before it is used in public.

## 4. Core positioning

| Level | Line | Status |
|---|---|---|
| What Akka is | "We provide a platform for scaling AI, efficiently." | Fixed. Third person for llms files and battlecards. |
| What the company gets | "Your roadmap, accelerated." | Deck title, proposed as the public promise |
| The story in one sentence | "Akka takes every idea and every existing system on your roadmap to production, and runs it there." (draft) | Built from the slide 4 talk. The alternative is the essay sentence with existing systems added (see section 9). |
| The problem | "People, process, culture and technology slow every rollout." | Slide 3 |
| Why it is possible | "Because the target runtime is known before any code is generated, AI writes less and reviewers need to review less." | Tyler's essay |
| The answer | "Akka removes what slows every rollout." | Slide 14 |
| The economics | "Rebuilding can now cost less than patching." (draft wording of slide 15) "Your limits become the ideas you capture and your token budget." | Slides 15 and 16 |
| The direction | "Anyone, anywhere can start an idea. Every idea gets its own software factory." | Slide 17 |
| The offer | "We can help you modernize any legacy system in under a week." | Slide 18 |

**The problem frame.** Each row is an obligation the enterprise must meet, and each has one answer and one page.

| Group | Obligation | Answer (slide 14) | Page with the depth |
|---|---|---|---|
| People | Scarce experts | Discovery captures how each system works | Specify |
| People | Limited capacity | Every idea gets its own software factory | Specify |
| Process | Policy reviews | Every system is built to your policies | Specify, SDK |
| Process | Integration | Akka duplicates integration dependencies so that testing starts early | Specify |
| Process | Production readiness | Parity, a migration plan and HA/DR | Specify, SDK |
| Culture | Oversight of AI | Apply any control to any AI system | Verify, Specify |
| Technology | Where it runs | Any hyperscaler or Kubernetes, sovereign or air-gapped | SDK |
| Technology | Token cost | Token spend is visible, and it comes down | Optimize |

**Category.** "AI platform" stays the category noun, because it is the only candidate that covers building, running,
governing and costing a system. "Software factory" describes what Akka Specify runs and always carries its qualifier
("for every idea", "for each project"). Modernization is the first purchase and the public offer, never the category.
"Agentic" stays in the product name and appears in no headline.

**The alternatives a buyer weighs.** Akka is positioned against three alternatives: keeping and patching each system, a
rewrite by a services firm, and an assembly of tools the buyer joins. A comparison with one tool compares one part of Akka
with that tool, and installed base decides it.

| Alternative | Where its own page stops | Obligations left with the buyer |
|---|---|---|
| Keep, patch, staff a few projects a year | Nowhere | Every row |
| A services-firm rewrite (Accenture, Infosys, Kyndryl, Cognizant) | Operation by services staff | Scarce experts and capacity move to the firm's people |
| A modernization tool (AWS Transform, IBM, Mechanical Orchard, Google Dual Run) | Verified code, or retirement of the old system | Operation, oversight in production, where it runs, token cost |
| Coding assistants and factory tools | A pull request | Integration, production readiness, oversight in production, where it runs |
| A hyperscaler or SaaS agent platform | Agents built and governed on that platform | Experts, capacity, integration, parity, the migration plan |
| A governance product, or a gateway and FinOps tool | Controls or cost on the path it occupies | Building and running the system, and the cost of each idea while it is built |

**Audiences.**

| Executive | Obligations they own | What they hear first | The measure they check |
|---|---|---|---|
| CEO and board | The whole roadmap | "Your roadmap, accelerated." Results from named peers | Ideas and systems reaching production this year |
| CIO | Experts, capacity, integration, readiness, where it runs | "Akka removes what slows every rollout." | Time from idea to production; conformance results |
| CFO | Token cost | What every idea and system costs; rebuilding against patching | Cost of each idea by station; savings estimated against realized |
| CRO and CISO | Policy reviews, oversight, where it runs | "Apply any control to any AI system." with its subtitle | A verdict for every control on every run |
| Chief AI officer | Oversight, token cost, capacity | One platform builds and runs each AI system, applies its controls and shows its cost | AI systems in production; spend per use case |
| Engineering leaders | Readiness, policy reviews | "AI writes less, and reviewers review less." | Lines written and reviewed; exit conditions passed |

## 5. The four depth stories

| Solution | The story its page tells | Obligations | Contrast that holds |
|---|---|---|---|
| Akka Specify | An idea or an existing system moves through nine stations to a production system. Discovery and probes resolve ambiguity before code. Mocks let work start before access is granted. Tasks run in parallel within a token allowance. AI writes less because the runtime is known. Every system passes conformance testing against your policies, and against the original system when there is one. Ship plans the migration. Anyone can start an idea, and AI then keeps each system current from its specification. | Experts, capacity, policy reviews, integration, readiness, oversight while building, token allowance | Rivals end at a pull request or at verified code, in months. Specify ends at a system in production, in days, with a dollar cost. |
| Akka SDK and runtime | Every system is composed from the same components. The runtime provides identity, durability, replication, failover, scaling, sharding, circuit breakers, caching and backpressure. It keeps every system durable and resilient at over 5M transactions a second, inside your environment. Multi-region active-active across clouds is the option that gives six nines. The laptop runtime is the production runtime. | Readiness (HA/DR), where it runs, policy reviews (committees review the runtime once) | No rival states a throughput or uses "durable". "Akka constrains the parts, not the design." (Tyler) |
| Akka Verify | Risk teams choose controls of five kinds. AI creates, validates and tests each control. Each control is enforced by tests and red-teaming in staging, and inside every running AI system, including AI bought or built elsewhere. Every conversation is kept and every run traced, and every control's verdict is recorded as tamper-resistant evidence mapped to the regulations. A new control reaches every system at once. | Oversight in production, policy reviews | Guaranteed enforcement and tamper-resistant evidence (candidates). Governance of AI while it builds and while it runs, from one platform. |
| Akka Optimize | It shows what every idea costs, by station, from its first prompt to production, and what every system costs in production. Every budget has an owner, a forecast and thresholds. It then removes avoidable cost and moves routine requests to small models trained on your data. Each move is an experiment at 5, 25, 50 and 100 percent of traffic, and a ledger sets estimated against realized savings. | Token cost | The cost of each idea while it is built, and the ledger. Visibility, routing and small models alone are crowded. |

## 6. Product pages

**Rules shared by the five pages.**
- Each solution page's hero is its job from slide 4. A thin table under the hero names the obligations the page answers,
  each row linked to its section.
- Each section has one picture that builds once and settles, a sentence headline and one subtitle.
- The overview uses the deck's drawn pictures. The solution pages keep console screens, one at a time under tabs.
- A figure appears beside its claim. There is no "proof" or "evidence" section, no code and no price.
- "An integrated platform." precedes the close. Every page closes on the offer and the install line.

### Overview: the deck as a page

| # | Headline | Shows | Slide |
|---|---|---|---|
| 1 | "Your roadmap, accelerated." Subtitle: the home line | One customer result at a time (decision 3) | 1 |
| 2 | "AI (with Akka) is accelerating time to production." | The year line, public names only | 2 |
| 3 | "People, process, culture and technology slow every rollout." | The eight obligations | 3 |
| 4 | "An integrated platform." | The stack with each solution's job, and the environments band | 4 |
| 5 | "Akka Specify builds production systems with AI." | Idea and existing system, nine stations, a production system | 5 |
| 6 | "AI writes less, and reviewers review less." | What AI writes beside what the runtime provides | 8 |
| 7 | "Every system Akka builds is durable, resilient and kept current." | The runtime, with the active-active option, or the live reliability tester | 10 |
| 8 | "Apply any control to any AI system." Approved subtitle | Your controls, Akka Verify, your AI systems | 11 |
| 9 | "Akka Optimize shows what every idea and every system costs." | Ideas and systems with cost by station | 12, 13 |
| 10 | "Akka removes what slows every rollout." | The eight rows answered, linked to their sections | 14 |
| 11 | "Rebuilding can now cost less than patching." (draft) | The two columns of slide 15 | 15 |
| 12 | "Every idea gets its own software factory." | The plain of the IdeAItion film | 16, 17 |
| 13 | "We can help you modernize any legacy system in under a week." | The research tiles and the install line | 18 |

Moves to other pages: the component cards and "An entire AI system in one binary." go to the SDK page, the gateway view
goes to Optimize, and the fully loaded bill goes to /efficiency. Three sections are removed:
- "Efficiency decides which enterprises scale AI.", which carries an unsourced 10x figure;
- "Deploy into any cloud.", whose first option is hosted;
- the active-active default.

### Akka Specify

| # | Headline | Shows | Slide |
|---|---|---|---|
| 1 | "A software factory for every idea." Subtitle: the definition | The obligations it answers | 17 |
| 2 | "Akka Specify builds production systems with AI." | Nine stations; rows for AI, specifications, your people, your policies | 5 |
| 3 | "Akka Specify discovers, plans, tests and ships every system." | The four panels, exit conditions, the migration plan | 6 |
| 4 | "Akka Specify can start a modernization without full access to the legacy system." | Mocks that become connections as access arrives | 7 |
| 5 | "AI writes less, and reviewers review less." | Slide 8's picture | 8 |
| 6 | "Every system passes conformance testing before it reaches production." Subtitle: "We use the original system to ensure conformity and to guarantee correctness." | Cases through both systems; Integration, Evals, Adversarial screens | 9 |
| 7 | "Works with the toolchain you already have." | Assistants, repositories, CI/CD, scanners, exit conditions | (live) |
| 8 | "Rebuilding can now cost less than patching." (draft) | Slide 15 | 15 |
| 9 | "Watch one idea go from a sentence to production." | The walkthrough film | (live) |
| 10 | Close: the offer | The install line | 18 |

Removed: "answer key" and "case for case"; the five-stage diagram; "a release candidate" as the end state; "active in
two regions"; "including off Akka" and "keep your own deployment system", which set Specify apart from the runtime.

### Akka SDK and runtime

| # | Headline | Shows | Slide |
|---|---|---|---|
| 1 | "Akka SDK" with the definition | Behaviour, state, endpoints; the obligations answered | 4 |
| 2 | "AI writes less, and reviewers review less." | Business logic beside the nine runtime requirements | 8 |
| 3 | "Build any enterprise system from composable parts." | The component graph and per-component panels (live) | 4 |
| 4 | "An entire AI system in one binary." | Start, scale, recover (live) | — |
| 5 | "Every system Akka builds is durable, resilient and kept current." | Resilience, the active-active option, rolling updates, patching | 10 |
| 6 | "Your review committees check the runtime once." (draft) | The nine requirements reviewed once, new systems arriving | essay |
| 7 | "Every system runs inside your own environment." (draft) | AWS, Azure, Google Cloud, Alibaba Cloud, your Kubernetes, sovereign, air-gapped | 4 |
| 8 | "We've been building distributed systems since 2009." | Actors, durable sharded state, backpressure (live) | — |
| 9 | Close: the offer | The install line | 18 |

Decision: "If it compiles, it's production-ready." Opus would retire it, because it reads as skipping the conformance
gate on slide 9 and "production-ready" is worn. Fable would keep it, because its subtitle is about the runtime. No sentence on the
page states or implies that the SDK lowers a cost.

### Akka Verify

| # | Headline | Shows | Slide |
|---|---|---|---|
| 1 | "Apply any control to any AI system." Approved subtitle | Controls, Activity, Human, Evidence | 11 |
| 2 | "AI reaches production only when every decision it makes can be observed, understood and controlled." | Your controls, Akka Verify, your AI systems, on Akka or elsewhere | 11 |
| 3 | "The cost of getting governance wrong." | The three tiles, unchanged | (live) |
| 4 | "Define policies based upon your risk profile." | The Controls board with the five kinds | 11 |
| 5 | "A new control reaches every AI system at once." (draft) | One control added, every system marked | 11 |
| 6 | "Akka Verify records every decision an AI system makes." (draft) | Conversations, Traces, Evidence | 11 |
| 7 | "Something has to stop it when it goes wrong." | Human: waiting, halts, officers (live) | 11 |
| 8 | "A record an auditor or regulator will accept." | Evidence by regulation, evidence packs (live) | 11 |
| 9 | "Oversight covers AI while it builds software and while it runs in production." (draft) | Specify while AI builds; Verify while AI runs | 3, 5 |
| 10 | Close | The install line | — |

Removed: "Evaluation runs where the agent runs.", including its sentence that third-party agents are evaluated from logs,
which narrows what the hero guarantees (decision 12). Also removed: the "Evaluations observe" against "Guardrails act
inline" split, and the close "AI, under control.", which shares the crowded control noun.

### Akka Optimize

| # | Headline | Shows | Slide |
|---|---|---|---|
| 1 | "Akka Optimize oversees and lowers token spend." (draft, from slide 4) | Cost, Inference, Training; the obligation answered | 4 |
| 2 | "Akka Optimize shows what every idea and every system costs." | Ideas and systems, cost by station, above the Cost screens | 12 |
| 3 | "Every budget has an owner and a forecast." (draft) Subtitle: "The owner sets its thresholds in advance: notify, reroute, or block." | Budgets | 12 |
| 4 | "Akka Optimize then lowers the token spend." | Large and small model split; avoidable-cost kinds | 13 |
| 5 | "Route to the best model, from any vendor." | The live gateway view, rulesets, model registry | 13 |
| 6 | "Prove every model change on live traffic." | Stages at 5, 25, 50 and 100 percent; the savings ledger | 13 |
| 7 | "Build intelligence from your own data." | Training screens; a major healthcare provider, unnamed (decision 3) | 13 |
| 8 | Close: the offer | The install line | 18 |

Removed:
- "Own Your Intelligence." (Fireworks and Databricks use the same idea).
- The open-weight chart, which reports Adaptive ML's results. CCS Medical moved to Akka Optimize from AdaptiveML.
- "Quality stays protected" and the quality gate, until R&D confirms an experiment has a quality limit.
- The 90-day Optimization Assessment, a second offer.

## 7. Everything else, in waves

| Wave | What | Size | Notes |
|---|---|---|---|
| 0 | Sources of truth: `_internal/akka-facts.md`, the canonical llms block, `akka-specify-modernization-positioning.md` | 3 files | The fact sheet is out of date on eight points: it says 18 years, six nines for every deployment, active-active by default, 4 to 6 weeks to a first slice, and 1.4M transactions a second. It also bars Dojo, carries July corpus counts and lists no Alibaba, T-Systems or air-gapped. Everything else copies from these. |
| 1 | The five product pages, the shared platform block, header and footer navigation | 5 pages, chrome | The mega menu lists only the platform and Specify under offerings; the footer links a missing Insurance page. |
| 2 | Home bands under the hero (the hero line stays) | 4 bands | The time-to-production line and the economics band; film tiles. |
| 3 | /efficiency, /roi, /modernize, capabilities | 4 pages | /efficiency carries a $1.67M against $8.09M comparison that breaks the pricing rule; capabilities is mechanism-first. |
| 4 | Comparisons and battlecards | 14 pages, 15 cards | Score each rival on the eight obligations; qualify six nines (on every card); remove flat-fee lines; rewrite the service-tiers card, which sells Specify at "one fixed price". |
| 5 | Sales decks | 5 decks | The sales overview and Specify decks are rebuilt from "Your roadmap, accelerated". The Specify deck says "AI, delivered.", "Managed by ours." and "One fixed price." The Gartner deck says "since 2007" and "174 regulatory frameworks". |
| 6 | Guides | 44 pages | Two rewritten (prove a rebuild, what discovery finds: "answer key"); counts and contrasts revised in about 15. |
| 7 | Case studies and industries | 17 and 6 | The case-study rules file permits invented ROI figures and comes first. Thirteen closings say "delivered and operated through Akka Specify". |
| 8 | Films | 3 live | The IdeAItion film says "testbed and answer key" and "as little as a day"; the ROI film says "answer key", names Dojo, and states a flat fee. Lines are re-voiced at the next cut, with Tyler's go-ahead. |
| 9 | llms files, akka.ai, partners, enablement | about 60 files | Regenerated from wave 0. Partner cards say "10 million transactions per second" and "3x on a third of the compute". |
| 10 | Blog | 133 posts | 22 posts with "Akka's", 8 with prices, 4 with unqualified six nines, and the Manulife governance post (the Verify rollout is not to be mentioned). |

Corrections that are rule breaches today and need no positioning decision: "answer key" on at least six surfaces;
"since 2007" and "18 years"; four regulation counts (241, 190, 174, 189) pending a recount; prices on /efficiency,
14 comparison pages and 8 posts; "Akka's" across the site; "one offering" in the enablement files.

## 8. How the work is done

- **One storyboard per page, approved before code.** Each page gets the deck treatment: headline, subtitle, what the
  picture shows, the source of every line. The storyboards for the five product pages come first, as one review.
- **Models.** Fable drafts the page storyboards and the copy, from Tyler's words first. Opus builds the pages and
  pictures, and audits each page against the rules and the fact sheet. An independent reviewer agent checks each
  page cold before Tyler sees it. Every line Tyler did not write stays marked as a draft.
- **Look at every frame.** Every section is rendered at desktop and phone widths and inspected before review.
- **Publish by wave, on Tyler's word.** Each wave is built locally, reviewed on the :8711 local site, then published with
  the existing port scripts. A rollback copy of every live page is kept before it changes.

## 9. Decisions for Tyler

| # | Decision | Recommendation |
|---|---|---|
| 1 | "Your roadmap, accelerated." as the public promise | Yes, on the overview hero and every sales deck, with no percentage and no year |
| 2 | The story sentence | Both strategists propose one. Fable: "Akka takes every idea and every existing system on your roadmap to production, and runs it there." (draft). Opus: your essay sentence with existing systems added, "Akka can turn any idea or any existing system into a system that is ready for production, and keeps it trustworthy once it runs." Fable's names the runtime and ends at production; "trustworthy" names no property. Recommendation: Fable's, in your words. |
| 3 | Customer results on product pages | You said in October you are not a fan. Fable recommends one-line proof cards (name, one figure, one sentence) on the overview, Specify, SDK and Optimize, and none on Verify. Opus recommends the year line on the overview only. Recommendation: the year line on the overview, and a proof card on a solution page only where the customer's own source names that capability. |
| 4 | Order of work | Wave 0, then the overview, Specify, Optimize, SDK, Verify |
| 5 | Definitions | Three approved definitions no longer match the deck. Proposals, for your wording: Specify drops "every enterprise review already passed" (it is an approval claim) for "built to your risk, identity, security, architecture and privacy policies"; SDK becomes "the component model for building any enterprise system, including agentic systems"; Optimize adds "shows what every idea and every system costs in tokens and lowers that spend". |
| 6 | Optimize hero | Retire "Own Your Intelligence." for slide 4's "Oversees and lowers token spend." |
| 7 | One offer | Slide 18's sentence closes every page; the 90-day assessment goes. Whether a second sentence says the customer's team runs Akka Specify that week, so the offer is not read as a service. |
| 8 | Public cost figures | "Under $10,000 in tokens, on average" goes public with its derivation and what it leaves out. The $18,000 stays in meetings. The patching headline keeps "can". |
| 9 | "If it compiles, it's production-ready." | Opus would retire it, and Fable would keep it (section 6) |
| 10 | Akka Specify and the runtime | "Including off Akka" and "keep your own deployment system" come out; the page says the specification, tests and code stay in the customer's repository |
| 11 | Akka Verify coverage | Product states what "guaranteed to be enforced" covers for AI built elsewhere, before the page is rewritten |
| 12 | The hosted option | The deck says everything runs inside the customer's environment; the overview lists the Akka Cloud first. Whether the hosted platform stays on the pages, and in what place. |
| 13 | "Every AI dollar" | The Optimize commercial's working title matches CloudZero's hero; choose another before it is published |
| 14 | Analyst relations | Ask whether Akka is in, or should brief, IDC's agentic AI platforms research and Gartner's AI software factory research |

## 10. Facts to confirm before anything goes public

- The source of "over 5M transactions a second". The fact sheet has 1.4M and the partner pages 10M.
- The start and end of every time on slide 2. The airline is 36 hours on slide 2 and 72 on slide 8. Dojo is 3 months,
  12 weeks and "a few weeks". John Hancock's 96 hours ends at pre-production.
- Public clearance for Coupang, Verizon, Swiggy, Dojo, Capital One and the airline. CCS Medical is not cleared to be named; public copy calls it "a major healthcare provider". Swiggy no longer
  actively uses Akka, and Google Cloud's Dojo story credits Gemini. "Eighth-largest global bank" and "Top-5 North American
  bank" must never appear together, because together they identify the bank.
- The derivation of "under $10,000 on average", and what it leaves out (people's time, data migration, cutover).
- Whether an Optimize experiment has a quality limit. The research records cost and failed-share limits only.
- What "guaranteed to be enforced" covers for a system not built with Akka, and whether the evidence is tamper-evident.
- The five rival governance pages that could not be read, before the Verify candidate claims are used.
- The regulation and exit-condition counts, recounted from the repositories at publish.
- Every rival quotation against the live page. Several pages were read as model summaries.
- "Recover in under a minute and no data is lost". doc.akka.io describes asynchronous replication and manual failover.

## Sources in this folder

- `research/01-enterprise-platforms.md`: AWS, Microsoft, Google, Databricks, Snowflake, Palantir, ServiceNow, Salesforce,
  IBM.
- `research/02-modernization-and-factories.md`: modernization tools, services firms, coding agents and software factories.
- `research/03-governance-and-cost.md`: 13 governance and 11 cost and gateway vendors.
- `research/04-analysts-and-buyers.md`: analyst categories, 2026 surveys, buyer language, naming risks.
- `research/05-content-inventory.md`: every akka.io surface against the deck, with line references.
- `strategist-take.md` (Fable) and `plan-draft-mine.md` (Opus): the two independent recommendations.
