# Positioning and content plan: first strategist's draft (2026-12-10)

Written before reading the independent strategist's take, from the deck, Tyler's essay, the research files 01 to 05 and
the standing rules. Every sentence proposed as copy is marked (draft).

## 1. Why the deck works

| Mechanism | How the deck does it | What carries to the web |
|---|---|---|
| Proof before claim | Slide 2 shows ten customer results on a time line before Akka says what it is. The audience sees the trend and draws the conclusion. | Open the overview on the measured result, and say what Akka is after it. |
| The problem is the buyer's own | Slide 3 names eight obligations in the words a risk, security or architecture committee uses. Nothing in it is a feature. | One shared list of obligations that every page answers by name. |
| Every claim is answered, then counted back | Slides 5 to 13 each answer named obligations; slide 14 brings the eight rows back with the part of Akka that answers each. | Each product page states which obligations it answers, and the overview closes on the answered table. |
| One sentence of what Akka is | Slide 4 says the home line once, builds the stack, and says where it runs. | The home line stays; the stack and the environments sit under it. |
| Money in plain figures | Slide 15 sets a rebuild in dollars of tokens beside a patching bill the customer supplies. | A cost-to-rebuild figure with its basis, which no competitor publishes. |
| Plain speech | Complete sentences an executive would say about their own company. No feature names in headlines. | Same rules on every page. |
| A concrete close | "We can help you modernize any legacy system in under a week." | One offer, the same everywhere. |

## 2. What the market research changes

Claims the deck makes that no competitor read on 2026-12-10 makes (files 01 to 03):

- One product carries a system from an idea or an existing system through equivalence with the original, a migration
  plan, production, and governance of the running system. Every rival stops earlier: at a pull request, at verified
  generated code, at a hosted app, or at cutover with services staff.
- A whole-system rebuild measured in days and hours with named customers. The best rival case is AWS Transform's seven
  months.
- A rebuild cost in dollars. Rivals give percentages.
- A runtime with a stated throughput (more than 5 million transactions a second).
- Enforcement that is guaranteed, and evidence that is tamper-resistant (no page read claims either; four rival pages
  were blocked, so this is a candidate).
- Build-time and production token spend, and the governance verdict, in one record.

Claims that are now crowded and must not lead a page: governance by itself, runtime enforcement, "any AI system" as a
phrase by itself, cost visibility, routing to the cheapest model, small models trained on your data, human oversight,
continuous modernization (AWS Transform uses it), "modernize in months, not years", "software factory" as a bare term
(Factory and Tessl headline it; Gartner opened an AI software factory category on 2026-12-01), "every AI dollar"
(CloudZero's headline), "agentic", "AI-ready", "control plane".

Analysts: Akka is in none of the 2026 placements retrieved. The two categories that fit are IDC's and Forrester's agentic
AI platform research (the runtime and Verify) and Gartner's new AI software factory research (Specify).

## 3. Core positioning

| Layer | Recommendation | Source |
|---|---|---|
| The line | "We provide a platform for scaling AI, efficiently." Unchanged. | Tyler, home page |
| The promise | "Your roadmap, accelerated." | Tyler, deck title |
| The statement | "Akka can turn any idea or any existing system into a system that is ready for production, and keeps it trustworthy once it runs." | Tyler's essay, with "or any existing system" added (the 2026-12-05 memo's candidate) |
| The problem | People, process, culture and technology slow every rollout: scarce experts, limited capacity, policy reviews, integration, production readiness, oversight of AI, where it runs, token cost. | Deck slide 3 |
| The proof | Time to production, years to hours (slide 2); the rebuild cost in tokens (slide 15); the runtime's throughput (slide 10). | Deck |
| How | Akka Specify, the Akka SDK and runtime, Akka Verify, Akka Optimize: one definition each, each answering named obligations. | Canon |
| Where | Inside the customer's own environment on every major cloud, sovereign and air-gapped. | Deck slide 4 |
| The offer | "We can help you modernize any legacy system in under a week." | Tyler, deck slide 18 |

The measure the research says "efficiently" lacks is supplied by the proof layer: time to production and cost per
rebuild sit directly under the line wherever the line appears.

**Category.** For buyers, "AI platform", as today. For analysts, the agentic AI platform category for the platform as a
whole, and Gartner's AI software factory research for Akka Specify, with a brief showing that Specify covers existing
systems and production as well as code. Never "AI factory" bare (NVIDIA). Keep "A software factory for every idea." as
the Specify hero: the qualifier separates it from Factory and Tessl, whose factories build code.

**Alternatives a buyer weighs** (the comparison each page has to win):
1. Wait: the project stays in the backlog and the legacy system is patched each year.
2. A multi-year rewrite run by a systems integrator.
3. Coding agents, which stop at a pull request and leave production readiness to the team.
4. Conversion tools (AWS Transform, IBM, Mechanical Orchard), which stop at verified code on infrastructure the tool picked.
5. A hyperscaler or SaaS agent platform, whose governance and cost views cover its own platform.

**Audiences.**

| Executive | Their question | The part of the story that answers it |
|---|---|---|
| CEO and board | How much of the roadmap can move forward? | Time to production; roadmap compression |
| CIO | Which systems can we replace, and how safely? | Specify phase by phase; conformance; migration plan; the runtime |
| CFO | What does it cost, and what do we stop paying? | Rebuild cost against the patching bill; Optimize |
| CRO, CISO | Can we observe, understand and control every AI decision? | Verify; the policies as exit conditions |
| Chief AI officer | How do pilots reach production and stay governed and affordable? | The whole platform, in order |
| Engineering leaders | What does my team do, and what does the platform guarantee? | SDK and runtime; Specify's stations |

## 4. The four depth stories

| Solution | The story its page tells | Obligations answered | Sharpest contrast |
|---|---|---|---|
| Akka Specify | An idea or an existing system goes through nine stations to a production system. Discovery and probes resolve ambiguity before code; mocks let work start before access; AI writes less because the runtime is known; every system passes conformance testing against your policies and, for a modernization, against the original; Ship plans the migration. Anyone can start an idea. | Scarce experts, limited capacity, policy reviews, integration, production readiness, oversight while building | Rivals stop at a PR or at verified code; Specify ends at a production system with equivalence shown and a migration plan |
| Akka SDK and runtime | Every system is composed from the same components and runs on a runtime that is durable and resilient at more than 5 million transactions a second, in your environment; multi-region active-active is the option that gives six nines. | Production readiness, where it runs | No rival states a runtime throughput; rival agent runtimes describe long-running work as a feature |
| Akka Verify | Risk officers describe controls; AI creates, validates and tests each one; each is enforced by tests and red-teaming in staging and inside the running system; AI not built on Akka is covered; every result is kept as tamper-resistant evidence mapped to the regulations. | Oversight of AI in production, policy reviews | Guaranteed enforcement and tamper-resistant evidence; build-time and run-time governance in one record |
| Akka Optimize | It shows what every idea and every system costs, at every station of the factory and in production, then lowers it: routing, smaller models trained on your data, experiments on live traffic. | Token cost | Build-time and production spend in one record with the governance verdict; an estimate-against-realized ledger |

## 5. Product pages

The overview becomes the deck as a page, in the deck's order. Each solution page tells its depth story and states, near
the top, which obligations it answers.

| Page | Recommended order | Deck slides | Keep | Remove or fix |
|---|---|---|---|---|
| Overview | Time to production; what slows every rollout; what Akka is (line, stack, where it runs); the four answers in one row each; rebuilding costs less than patching; every obligation answered; the offer | 2, 3, 4, 14, 15, 17, 18 | The line; the architecture graph; the gateway capture | "Efficiency decides which enterprises scale AI" (unsourced 10×); the fully-loaded-cost section's unsupported breadth; "The Akka Cloud" as the first deployment tab; active-active as the default |
| Specify | Hero; what slows a rollout that Specify answers; the nine stations (slide 5); phase by phase (slide 6); start before access (slide 7); AI writes less (slide 8); conformance (slide 9); the walkthrough film; the factory per idea and the 65 ports | 5 to 9, 16, 17 | Hero; walkthrough film; test captures; toolchain lists | The five-stage diagram; "answer key"; "including off Akka"; "active in two regions"; "a release candidate" as the end state |
| SDK and runtime | Hero; components; durable and resilient at 5M+ tx/s; where it runs (seven environments); kept current | 4, 8, 10 | Component graph and per-component diagrams; "since 2009" | "If it compiles, it's production-ready" conflicts with the conformance gate (decision) |
| Verify | Hero (approved line); five kinds of control; tested before release; enforced in production; AI you already run; evidence | 11 | Approved hero and subtitle; captures | "Evaluations observe" against "Guardrails act inline"; third-party agents "from logs only"; "will accept"; the mixed cost tile set (the 79% tile stays) |
| Optimize | What every idea and system costs; budgets and owners; then lowering it: routing, small models on your data, experiments; the record shared with Verify | 12, 13 | Gateway and spend captures | "Own Your Intelligence" (decision); the open-weight model chart; the 90-day assessment as a second offer |

Customer proof on product pages is a decision for Tyler (he has said he is not a fan). Recommendation: the overview
carries the time-to-production line with the customers cleared for public use; the four solution pages carry product
facts only.

## 6. The rest of the content, in waves

1. **Sources of truth first.** Update `_internal/akka-facts.md` and the canonical block in `llms/` (statement, definitions,
   throughput, where it runs, six nines as an option, the offer, the regulation recount). Everything else copies from them.
2. **Product pages** (section 5), with the shared platform block and the header and footer navigation.
3. **Home bands below the hero**: the time-to-production line, the economics band, and the film tiles. The hero line stays.
4. **Capabilities, /efficiency, /roi, /modernize**: /efficiency carries dollar comparisons that breach the pricing rule.
5. **Comparisons (14) and battlecards (15)**: one revised contrast table per page from the December research; six nines
   qualified; the flat-fee line; the service-tiers card rewritten as tooling.
6. **Guides (44)**: two rewritten (prove a rebuild, what discovery finds), counts and contrasts revised in about 15.
7. **Industries (6) and case studies (17)**: the case-study rules file first, because it permits invented figures.
8. **Decks**: the sales overview and Specify decks rebuilt from "Your roadmap, accelerated"; Gartner deck revised.
9. **Films**: the IdeAItion and ROI films carry "answer key" and need re-voiced lines; the About Akka film's names.
10. **llms files and akka.ai**, regenerated from wave 1; the blog last (22 possessives, 8 posts with prices, 4 with six nines).
