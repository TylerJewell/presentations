# Akka positioning and site plan, version 2

- **Prepared:** 2026-12-12, for Tyler. Internal, in the gitignored `_internal/positioning/2026-12-corporate-positioning/v2/`.
- **Replaces:** `../plan.md` of 2026-12-10. `changes-from-v1.md` lists each decision that changed and the reason.
- **Sources:** the 20-slide deck "Your roadmap, accelerated" (`../slide-drafts/integrated/deck.html`), the IT solutions delivery research (`../../2026-12-it-delivery-cycle/`), the article draft (`website/demo/it-solutions-delivery/blog/draft.md`), the site inventory (`website/README.md`) and the standing rules.
- **Marks:** (deck 3) is a line on slide 3 of the deck, word for word. (live) is on akka.io today. (draft) is proposed wording for Tyler to reword. No line comes from the deck's talk track.

## 1. The story the site tells

The story in two sentences (draft):

> Akka automates every stage of IT solutions delivery, so an idea or an existing system reaches production in days or hours, inside a token budget the company sets. Every page tells that story in the deck's order: the promise, the customer times, IT solutions delivery before and after Akka, what Akka is, what each solution does, the economics and one offer.

| Order | The reader learns | Line | Status | Pages |
|---|---|---|---|---|
| 1 | The promise | "Your roadmap, accelerated." | (deck 1) | Overview hero |
| 2 | The result | "AI (with Akka) is accelerating time to production." | (deck 2) | Overview, article |
| 3 | What changes | "AI with Akka transforms IT solutions delivery." Subtitle: "IT can be freed from funding cycles, scarce experts, hand-offs and gated reviews." | (deck 3), settled | Overview, article |
| 4 | What Akka is | "We provide a platform for scaling AI, efficiently." | (deck 4), (live) | Home hero, overview |
| 5 | What modernization is | "Modernization replatforms and migrates legacy systems." Subtitle: "Akka specifies what a system does, rebuilds it on a modern architecture, and then adds new features." | (deck 5) | /modernize, Akka Specify |
| 6 | How a system is built | "Akka Specify builds production systems with AI." and the headlines of slides 7 to 10 | (deck 6 to 10) | Akka Specify |
| 7 | How a system runs | "Every system Akka builds is durable, resilient and kept current." | (deck 11) | Akka SDK |
| 8 | How AI is controlled | "Apply AI controls to any system." | (deck 12) | Akka Verify (decision 1) |
| 9 | What AI costs | "Akka Optimize shows what every idea and every system costs." "Akka Optimize then lowers the token spend." | (deck 13, 14) | Akka Optimize |
| 10 | What Akka does to IT solutions delivery | "Akka automates every stage of IT solutions delivery." with the lines "One pass through every stage", "Built to your policies", "AI captures how systems work" and "A token budget per idea" | (deck 15), settled | Overview, Akka Specify, article |
| 11 | The economics | "Rebuilding costs less than patching." "Akka gets cheaper with every system." | (deck 16, 17) | Overview, /modernize, /efficiency |
| 12 | Where it leads | "Token budget and ideas are your only limits to innovation." "Continuous ideAItion for the enterprise." | (deck 18, 19) | Overview, home film band |
| 13 | The offer | "We can help you modernize any legacy system in under a week." | (deck 20) | The close of every page |

Slide 3 draws plan, budget, allocate, build, test, review and release in series, with funding cycles, scarce experts, hand-offs and gated reviews holding them there. Slide 15 draws the same stages released, and under each constraint it prints one line that says what Akka does. A page that states the problem uses slide 3's words. A page that states the answer uses slide 15's words.

The category noun is still "AI platform", and the home line is unchanged. Modernization is still the first purchase and the public offer.

## 2. IT solutions delivery on the site

IT solutions delivery is the work of taking a system from an idea to production (draft, from the article). Its stages are plan, budget, allocate, build, test, review and release (Tyler, 2026-12-12).

| Constraint (deck 3) | What it holds in the slide's picture | What Akka does (deck 15) | Page with the depth |
|---|---|---|---|
| Funding cycles | Budget | "A token budget per idea" | Akka Optimize |
| Scarce experts | Allocate and build | "AI captures how systems work" | Akka Specify |
| Hand-offs | The join between each stage and the next | "One pass through every stage" | Akka Specify |
| Gated reviews | Review and release | "Built to your policies" | Akka Specify. Akka SDK and Akka Verify by a draft placement (decision 6). |

The slide's words are settled. Which stage each constraint holds comes from the slide's picture and is not among the settled words.

**Wording rules.**

- "IT solutions delivery" is written in full every time. "IT delivery" and "delivery cycle" never appear alone.
- IT owns IT solutions delivery, and Akka automates its stages. No sentence says Akka delivers a system, so the rule that Akka Specify is tooling is unaffected.
- No sentence says Akka removes waiting, queues or idle time. Each stage is work a team does, and the stages run in series.
- A before-and-after picture shows the stages as work in series, and then the same stages shortened and side by side. Release keeps a longer tail, because data migration and cutover take calendar time.
- The slide 3 section says what IT can be freed from and gives no times. The time-to-production section before it gives the times.
- Approvals are never stated. Tyler rejected "each stage ends at an approval" on 2026-12-12.
- "Tokenized automation" is on no slide. Page copy uses the slide's words, "a token budget per idea".
- Article copy is plain-spoken. The six most recent akka.io posts are read before any article is drafted.

**Evidence by stage** (research of 2026-12-12, `report.md` section 4).

| Stage | Evidence today |
|---|---|
| Build, test | Measured: 65 open-source ports, and an insurer's calculator that matched on 2,000 of 2,000 cases |
| Review | Built. No customer's review board has changed its procedure yet. |
| Budget | Built. No customer has replaced project funding with token budgets yet. |
| Release | Planned. The migration plan is being added to Akka Specify. |
| Plan, allocate | Argued. Dojo's team of college graduates supports allocate. |

Tyler accepted argument and anecdote for plan, budget and allocate on 2026-12-12. The customer times on slide 2 are the end-to-end proof. Product pages state slide 15's claim without a figure. The article states the evidence for each stage. The article also states that people still choose which ideas to build and how much to spend, and that data migration and cutover still take calendar time.

## 3. Audiences

| Executive | Part of IT solutions delivery they own | What they hear first | The measure they check |
|---|---|---|---|
| Chief AI officer | The efficiency the company gets from AI | "Modernization and the transformation of IT solutions delivery are the highest-impact, lowest-cost uses of AI now." (draft heading in the article; the claim is Tyler's, 2026-12-12) | Lead time and token cost of each idea, against earlier projects |
| CIO | Every stage, and the legacy estate | "AI with Akka transforms IT solutions delivery." (deck 3) | Time from an idea to production |
| CFO | Budget | "A token budget per idea" (deck 15) and "Rebuilding costs less than patching." (deck 16) | Cost of each idea by station |
| CRO and CISO | Review | "Built to your policies" (deck 15) and the Akka Verify line (decision 1) | A verdict for every control on every run |
| CEO and board | The roadmap | "Your roadmap, accelerated." (deck 1) | Ideas and systems reaching production this year |
| Engineering leaders | Build and test | "AI writes less, and reviewers review less." (deck 9) | Lines written and reviewed, and exit conditions passed |

The chief AI officer is responsible for the efficiency a company gets from AI and champions this approach, so that IT gets the most from AI. No copy presents the story as the CIO and the chief AI officer working together.

## 4. Changes by page

**Rules shared by every page.**

- A section opens on its headline. The yellow accent phrase is the second line of the deck's headline. No section has a barred label above it.
- A section has one picture, which builds once and settles.
- Product pages show no code, no price and no customer story. A figure appears beside its claim with a primary public source. No section announces proof.
- The platform is named in full: the Akka Agentic AI Platform. Akka never takes a possessive.
- "An integrated platform." (live) precedes the close on each solution page. Every page closes on the offer and the install line.

### 4.1 Home (`/`)

Today the home page runs: hero, IdeAItion film band, Manulife, Deloitte, the console tour band, Dojo, About Akka film band, Swiggy, the cost band, John Deere, Tubi, the content shelf and the blog band.

The home page keeps its layout, its bands and their order. Its changes are light edits to the words inside existing bands.

| Band | Change |
|---|---|
| Hero | None |
| IdeAItion film band | None |
| Customer stories, console tour, About Akka film, cost band | Wording edits only where a band breaks a current rule, such as a customer that is no longer named |
| Content shelf | The new article takes a tile when it is published (decision 16) |
| Blog band | No edit. The band shows the new article once it is the lead post |

The IT solutions delivery story reaches the home page through the blog band and the shelf, and is told in full on the overview and the article.

The home page gains no button and no call to action.

### 4.2 Platform overview (`/platform/overview`)

Today the page opens on the h1 "Akka", and its sections run from "An integrated platform." to the close "Scale AI, efficiently." The page becomes the deck for a reader with no presenter.

| # | Headline and subtitle | Status | Picture | Change from the live page |
|---|---|---|---|---|
| 1 | "Your roadmap, accelerated." Subtitle: "We provide a platform for scaling AI, efficiently." | (deck 1), (live) | One customer result at a time, as on the title slide (decision 11) | Replaces the h1 "Akka" (decision 4) |
| 2 | "AI (with Akka) is accelerating time to production." | (deck 2) | The year line from 2018 to 2026 | New |
| 3 | "AI with Akka transforms IT solutions delivery." Subtitle: "IT can be freed from funding cycles, scarce experts, hand-offs and gated reviews." | (deck 3) | Plan to release in series, held by funding cycles, scarce experts, hand-offs and gated reviews, then released | New |
| 4 | "An integrated platform." Subtitle: "The platform uses smart shared abstractions to make every AI system as efficient as possible." | (live) | Slide 4's stack: each solution with its line, the runtime, the models and the environments | Headline kept, picture replaced |
| 5 | "Akka Specify builds production systems with AI." | (deck 6) | An idea or an existing system, Akka Specify, a production system | Replaces "A software factory for every idea." on this page |
| 6 | "AI writes less, and reviewers review less." | (deck 9) | What AI writes beside what Akka provides | Replaces "Create agentic systems from composable parts." and "An entire AI system in one binary." The Akka SDK page keeps both subjects. |
| 7 | "Every system Akka builds is durable, resilient and kept current." | (deck 11) | Two regions on two clouds, with slide 11's lines for resilience, active-active, rolling updates, multi-tenancy and instant patching | Replaces "A platform that guarantees resilience and scalability." |
| 8 | "Apply AI controls to any system." Subtitle: "Your system reaches production only when every decision can be observed, understood and controlled." | (deck 12) | Your controls, Akka Verify, your systems | Decision 1 |
| 9 | "Akka Optimize shows what every idea and every system costs." | (deck 13) | Ideas and systems, with where each one is, its tokens and its cost to date | Replaces "Route to the best model, from any vendor." The Akka Optimize page keeps that section. |
| 10 | "Akka automates every stage of IT solutions delivery." | (deck 15) | Slide 3's picture again, released. The line under each constraint links to its page. | New |
| 11 | "Rebuilding costs less than patching." | (deck 16) | Keeping a legacy system beside rebuilding it | New (decision 10) |
| 12 | "Akka gets cheaper with every system." Subtitle: "Every system operates on shared memory and compute." | (deck 17) | Cost per system against the count of systems on the runtime | Replaces "Efficiency decides which enterprises scale AI." The fully loaded bill moves to /efficiency (decision 9). |
| 13 | "Token budget and ideas are your only limits to innovation." Subtitle: "Every idea gets its own factory, and the time to production shrinks every year." | (deck 18) | The plain of ideas from the IdeAItion film | New |
| 14 | "We can help you modernize any legacy system in under a week." | (deck 20) | The research tiles and the install line | Replaces the close "Scale AI, efficiently." |

"Deploy into any cloud." is removed, and the environments appear in section 4's picture (decision 14). Slide 19 has no section of its own. Its picture is the IdeAItion film, which is on the home page, and its subtitle is decision 2.

### 4.3 Akka Specify (`/platform/specify`)

The page changes from five stages that end at "a release candidate" to the deck's nine stations, which end at a production system.

| # | Headline and subtitle | Status | Picture | Change from the live page |
|---|---|---|---|---|
| 1 | "A software factory for every idea." Subtitle: the definition (decision 13) | (live) | | Hero kept |
| 2 | "Akka automates every stage of IT solutions delivery." | (deck 15) | Plan to release, with "Akka Specify" bracketed under all of them and the line under each constraint | New. Replaces "Every behaviour checked, every review passed." |
| 3 | "Akka Specify builds production systems with AI." | (deck 6) | The nine stations, with the slide's rows for AI, specifications, your people and your policies | Replaces "From an idea or an existing system to a release candidate." and the five-stage diagram (decision 6) |
| 4 | "Akka Specify discovers, plans, tests and ships every system." | (deck 7) | The four panels, the exit conditions and the migration plan | Replaces "Specifications and systems that never drift.", whose exit conditions are shown here |
| 5 | "Modernization replatforms and migrates legacy systems." Subtitle: "Akka specifies what a system does, rebuilds it on a modern architecture, and then adds new features." | (deck 5) | Your legacy system, its specification, your modern system | Replaces "An existing system, rebuilt and checked case for case." |
| 6 | "Akka Specify starts building before access is granted." Subtitle: "Stubs are used as dependencies until access to real systems is available." | (deck 8) | Each stub becoming a tested connection to a real system | New |
| 7 | "AI writes less, and reviewers review less." | (deck 9) | What AI writes beside what Akka provides | Replaces "Compose any enterprise system from Akka components." |
| 8 | "Every system passes conformance testing before it reaches production." Subtitle: "We use the original system to ensure conformity and to guarantee correctness." | (deck 10) | Test cases through the original system and the replacement | Replaces "Test, evaluate and red-team before release." and every "answer key" |
| 9 | "Works with the toolchain you already have." | (live) | | None |
| 10 | "Rebuilding costs less than patching." | (deck 16) | Slide 16's two columns | New (decision 10) |
| 11 | "Watch one idea go from a sentence to production." | (live) | The walkthrough film | None |
| 12 | "We can help you modernize any legacy system in under a week." | (deck 20) | The install line | Replaces "Modernize how you build software, and keep it modern." |

Removed from the page: the section "Your software factory, modernized.", and the phrases "answer key", "case for case", "a release candidate", "active in two regions", "including off Akka" and "keep your own deployment system".

### 4.4 Akka SDK (`/platform/sdk`)

| # | Headline and subtitle | Status | Picture | Change from the live page |
|---|---|---|---|---|
| 1 | "Akka SDK" with the definition (decision 13) | (live) | Behaviour, state and endpoints | None |
| 2 | "AI writes less, and reviewers review less." | (deck 9) | Business logic beside what the runtime provides | Replaces "An SDK that models entire AI systems." |
| 3 | "Build any enterprise system from composable parts." | (live) | The component graph | None |
| 4 | "An entire AI system in one binary." | (live) | Start, scale, recover | None |
| 5 | "Every system Akka builds is durable, resilient and kept current." | (deck 11) | Resilience, the active-active option, rolling updates and instant patching | New |
| 6 | "Your review committees check the runtime once." | (draft, from Tyler's essay) | What the runtime provides, reviewed once, with new systems arriving | New. This section answers gated reviews with "Built to your policies" (deck 15). |
| 7 | "Every system runs inside your own environment." | (draft) | AWS, Microsoft Azure, Google Cloud, Alibaba Cloud, your Kubernetes, a sovereign cloud, air-gapped | New (decision 14) |
| 8 | "We've been building distributed systems since 2009." | (live) | | None |
| 9 | "We can help you modernize any legacy system in under a week." | (deck 20) | The install line | Replaces "Everything an agentic system needs." |

"Akka gets cheaper with every system." and slide 11's multi-tenancy line stay off this page, because no sentence here may say the SDK lowers a cost (decision 9). "If it compiles, it's production-ready." is decision 17.

### 4.5 Akka Verify (`/platform/verify`)

| # | Headline and subtitle | Status | Picture | Change from the live page |
|---|---|---|---|---|
| 1 | "Apply AI controls to any system." Subtitle: "Your system reaches production only when every decision can be observed, understood and controlled." | (deck 12) | Slide 12's picture: your controls, Akka Verify, your systems | Replaces "Apply any control to any AI system." and its subtitle (decision 1) |
| 2 | "The cost of getting governance wrong." | (live) | The three tiles | None |
| 3 | "Define policies based upon your risk profile." | (live) | The Controls board | None |
| 4 | "A new control reaches every AI system at once." | (draft) | One control added, every system marked | New |
| 5 | "Akka Verify records every decision an AI system makes." | (draft) | Conversations, traces and evidence, with slide 12's line for each | New |
| 6 | "Something has to stop it when it goes wrong." | (live) | Human escalations and halts | None |
| 7 | "A record an auditor or regulator will accept." | (live) | Evidence by regulation | None |
| 8 | "Oversight covers AI while it builds software and while it runs in production." | (draft) | Akka Specify while AI builds, Akka Verify while AI runs | New. This section answers gated reviews (decision 6). |
| 9 | "We can help you modernize any legacy system in under a week." | (deck 20) | The install line | Replaces "AI, under control." |

Removed from the page: "A working agent is a long way from a production-ready one.", "Evaluation runs where the agent runs." and the split between evaluations that observe and guardrails that act.

### 4.6 Akka Optimize (`/platform/optimize`)

| # | Headline and subtitle | Status | Picture | Change from the live page |
|---|---|---|---|---|
| 1 | "Akka Optimize oversees and lowers token spend." | (draft, from slide 4's "Oversees and lowers token spend.") | Cost, Inference, Training | Replaces "Own Your Intelligence." |
| 2 | "Akka Optimize shows what every idea and every system costs." | (deck 13) | Ideas and systems, with cost by station | Replaces "Full control over what your AI costs." |
| 3 | "Every idea has a token budget." | (draft, from slide 15's "A token budget per idea") | A budget with its owner, its forecast and its thresholds | New. This section answers funding cycles. |
| 4 | "Akka Optimize then lowers the token spend." Subtitle: "It routes every task to the right model, and trains small models on your data for repetitive work." | (deck 14) | Large, mid-size and small models, and your model | Replaces "One loop that keeps making your AI better." |
| 5 | "Route to the best model, from any vendor." | (live) | The gateway view | None |
| 6 | "Prove every model change on live traffic." | (draft, carried from v1) | Stages at 5, 25, 50 and 100 percent of traffic | New |
| 7 | "Build intelligence from your own data." | (live) | The Training screens | None |
| 8 | "We can help you modernize any legacy system in under a week." | (deck 20) | The install line | Replaces the close "Own Your Intelligence." |

Removed from the page: "The models to build your own intelligence are here.", the open-weight chart, "Quality stays protected" and the 90-day Optimization Assessment. Slide 14 names CCS Medical. The page says "a major healthcare provider", or carries no customer.

### 4.7 Modernize (`/modernize`)

Today the page is the 10:22 film "Modernizing with Akka Specify", its chapters and one note. The page becomes the place the offer leads to (decision 5).

| # | Headline and subtitle | Status | Picture |
|---|---|---|---|
| 1 | "Modernization replatforms and migrates legacy systems." Subtitle: "Akka specifies what a system does, rebuilds it on a modern architecture, and then adds new features." | (deck 5) | Your legacy system, its specification, your modern system |
| 2 | The film, with its chapters | (live) | "Modernizing with Akka Specify" |
| 3 | "Akka Specify starts building before access is granted." Subtitle: "Stubs are used as dependencies until access to real systems is available." | (deck 8) | Each stub becoming a tested connection |
| 4 | "Every system passes conformance testing before it reaches production." Subtitle: "We use the original system to ensure conformity and to guarantee correctness." | (deck 10) | Test cases through both systems |
| 5 | "Rebuilding costs less than patching." | (deck 16) | Slide 16's two columns, with a link to the economics article |
| 6 | "We can help you modernize any legacy system in under a week." | (deck 20) | A link to akka.io/contact-us, as the article's close has |

The close of every other page links here.

### 4.8 Blog

| Piece | State | Change |
|---|---|---|
| "The transformation of IT solutions delivery with AI" (draft title). Subtitle: the slide 3 subtitle. | A 412-line draft and a built page in `website/demo/it-solutions-delivery/blog/` | New. One piece for the CIO and the chief AI officer. It is the link target for every IT solutions delivery band and section. |
| "The economics of modernization with AI" | Linked from the home blog band | The two articles link to each other at named sections. One heading says "answer key" and several passages say a project "waits" (decision 15). |
| Home shelf and blog band | (live) | Section 4.1 |
| The other 133 posts | (live) | v1's cleanup is unchanged and stays last: "Akka's" in 22 posts, prices in 8, unqualified six nines in 4. |

The new article names Coupang and Dojo. It describes every other customer by rank and industry.

## 5. Retired

**Lines.**

- "People, process, culture and technology slow every rollout." and "Akka removes what slows every rollout.", with the eight obligation rows and the obligation table v1 put under each product-page hero.
- v1's draft story sentence, "Akka takes every idea and every existing system on your roadmap to production, and runs it there." Slide 15's headline says it in Tyler's words.
- "Rebuilding can now cost less than patching." The slide now reads "Rebuilding costs less than patching."
- "Akka Specify can start a modernization without full access to the legacy system." The slide now reads "Akka Specify starts building before access is granted."
- "Your limits become the ideas you capture and your token budget." and "Anyone, anywhere can start an idea. Every idea gets its own software factory." Slides 18 and 19 replaced both.
- "IT delivery" alone, "delivery cycle" alone, and "waiting", "queues" or "idle" in any time-to-production copy.
- On the live pages: "answer key", "case for case", "Every behaviour checked, every review passed.", "a release candidate", "including off Akka", "Own Your Intelligence.", "AI, under control.", "Efficiency decides which enterprises scale AI.", "Evaluation runs where the agent runs." and the 90-day Optimization Assessment.

**Files.**

- `../llms-draft.txt`. It is written from the words of the 18-slide deck, and it uses the eight obligations.
- `../mocks/`. The five product-page mocks of 2026-12-10 show the eight obligations on the overview.
- `../plan.md` sections 4 and 6, and the scoring in its wave 4.

## 6. The rest of the site

| Wave in v1 | Change in v2 |
|---|---|
| 0. Sources of truth | The fact sheet and the canonical llms block take the vocabulary of section 2. The llms block is written from on-slide words. |
| 3. /efficiency, /roi, capabilities | /efficiency opens on "Akka gets cheaper with every system." (deck 17) in place of "Efficiency decides which enterprises scale AI." /modernize moves forward, to step 6 of the order of work. |
| 4. Comparisons and battlecards | Each rival is shown against plan, budget, allocate, build, test, review and release, by what its own page claims. The rival lifecycle claims read on 2026-12-12 start at requirements and end at deployment. v1 scored the eight obligations (decision 8). |
| 5. Sales decks | The sales overview and Specify decks are rebuilt from the 20-slide deck. |
| 8. Films | The fifth cut of the modernize film replaces the cut on /modernize when Tyler approves it. |
| 10. Blog | Section 4.8 |

Waves 1 and 2 are sections 4.1 to 4.6. Waves 6, 7 and 9 keep v1's scope.

## 7. Order of work

1. Tyler rules on decisions 1 to 6, which set the wording and the layout of the pages in steps 4 to 7.
2. The fact sheet, the canonical llms block and the Specify positioning file take the vocabulary of section 2.
3. The article is finished, its quotations are checked against the live pages, and it is published on Tyler's word.
4. The overview is storyboarded for review.
5. The overview is built and published, with the light home edits.
6. Akka Specify and /modernize are storyboarded and built together, from slides 5 to 10.
7. Akka Optimize, Akka SDK and Akka Verify follow, in that order.
8. v1's waves 3 to 10 follow, with the changes in section 6.

Each page gets a storyboard that Tyler approves before any code. Every line Tyler did not write stays marked as a draft. Each section is rendered at desktop and phone widths and looked at, with reduced motion off. A page is published on Tyler's word, and a rollback copy of the live page is kept first.

## 8. Open decisions for Tyler

1. **The Akka Verify line.** The deck says "Apply AI controls to any system." with "Your system reaches production only when every decision can be observed, understood and controlled." The live line is "Apply any control to any AI system.", approved on 2026-10-26, and its subtitle says "without waiting on its developers" and "guaranteed to be enforced". Recommendation: the deck's pair, on the Akka Verify page, the overview, the 14 comparison pages and the llms files.
2. **"No idea waits, and no system grows old."** Slide 19's subtitle says an idea waits, which the rule of 2026-12-12 excludes. Recommendation: reword it in the deck, and keep it off the site until then.
3. **The home page.** Settled 2026-12-12: the layout and the order of the bands stay as they are; only light wording edits.
4. **"Your roadmap, accelerated." in public.** Carried from v1. Recommendation: the overview hero and every sales deck, with no percentage and no year.
5. **/modernize.** The page is a film today. This plan makes it the page the offer leads to, with slide 5's definition above the film. Recommendation: yes.
6. **Stages and stations.** The Akka Specify page shows plan to release (deck 15) and the nine stations from Discover to Ship (deck 6). A sentence in Tyler's words has to relate the two. The same decision covers whether the Akka SDK and Akka Verify pages each answer gated reviews. Only the talk track connects them to that constraint today.
7. **The chief AI officer.** The article is the only piece written for the chief AI officer. Recommendation: no separate page, a shelf tile for the article, and the claim "highest-impact, lowest-cost uses of AI now" stays inside the article.
8. **Comparison pages and battlecards.** This plan shows which stages of IT solutions delivery each rival's own page covers. Recommendation: battlecards first, and one public comparison page for Tyler to read before the other 13 change.
9. **"Akka gets cheaper with every system."** Slide 17's headline and slide 11's multi-tenancy line both say the shared runtime lowers cost. Recommendation: the overview and /efficiency carry them, and the Akka SDK page does not.
10. **Public cost figures.** Slide 16 says "<$10K" in tokens, on average, to re-platform an enterprise system, and "7x" as many vulnerabilities published in 2026 as in 2020. Recommendation: both go public with a source line, and the $10K states what it leaves out.
11. **Customer names.** The deck's title slide and slide 2 name Verizon, Swiggy, Coupang, Dojo, CCS Medical, Manulife, John Hancock and Capital One. The article names Coupang and Dojo only. The standing rule keeps customer stories off all five product pages. Recommendation: the public year line follows the article, and Tyler grants the overview an exception for it.
12. **What a 2026 time ends at.** Slide 2's headline says time to production. The article says the 2026 projects reached pre-production, a system that is built and tested. Recommendation: the public year line says what each time ends at, as the article does.
13. **Solution definitions.** Slide 4 gives Akka Specify, Akka Verify and Akka Optimize one line each: "Builds production systems with AI.", "Applies AI controls to any system." and "Oversees and lowers token spend." It shows the Akka SDK as its components. The approved definitions of 2026-10-26 and 2026-11-14 differ: Akka Verify "guarantees its enforcement", Akka Optimize "puts each request on the best model for the task", and Akka Specify ends on "every enterprise review already passed". Recommendation: slide 4's lines in the platform block on every product page, and Tyler's wording for the llms files.
14. **The hosted option.** Carried from v1. Slide 4 says "Your environment". The live overview lists the Akka cloud first.
15. **The economics article.** One heading says "answer key" and several passages say "waits". Recommendation: fix both at the next edit of that article.
16. **The home shelf.** Slide 20 shows the economics article where the live shelf has the guides tile. The new article needs a tile too, and Tyler chooses the tile that leaves.
17. **Carried from v1, unchanged.** "If it compiles, it's production-ready."; "including off Akka" on the Akka Specify page; what "guaranteed to be enforced" covers for AI built elsewhere; "Every AI dollar" as the Optimize commercial's title; analyst briefings with IDC and Gartner.

## 9. Facts to confirm before anything is public

- **The bank.** Slides 1 and 10 say "The eighth-largest global bank". Slide 2 says "Top-5 North American bank". The two descriptions together identify the bank, and the deck now shows both.
- **CCS Medical.** Slides 1, 2 and 14 name it. It is not cleared to be named in public.
- **Swiggy.** Slide 2 and a home band name it. Swiggy no longer actively uses Akka.
- **The $10K.** The slide source gives the basis as Tyler's figure of 2026-12-06, from the 65 open-source rebuilds and the token spend of the largest AI customers. A public line needs the derivation and what it leaves out: people's hours, data migration and cutover.
- **The 7x.** The slide source gives 109,348 vulnerabilities published in 2026 to date against 14,287 in 2020, from Epoch AI's sums of the CVE List. The count is taken again at publish.
- **Slide 17's card.** The Manulife figures for concurrency, latency and sales agent errors are Tyler's of 2026-12-09, and no public source is recorded for them. The card stays in the deck.
- **"Durable at 5M+ transactions a second."** The fact sheet says 1.4M and the partner pages say 10M.
- **"In under a week."** The 2026 customer times end at a built and tested system. Data migration and cutover take calendar time after it.
- **The article's quotations.** The research read several pages through a summarising tool. Each quotation is checked against the live page.
- **The economics article.** The home blog band links to akka.io/blog/the-economics-of-modernization-with-ai. This plan did not check the live page, and `website/README.md` has no row for the band.
- **Carried from v1 section 10.** The regulation and exit-condition counts, "recover in under a minute and no data is lost", the Optimize quality limit, and the five rival governance pages that could not be read.

## Sources

- `../slide-drafts/integrated/deck.html`: the 20-slide deck of 2026-12-12. `G:\My Drive\tyler\work\your-roadmap-accelerated.html` has the earlier slides 3 and 15.
- `../../2026-12-it-delivery-cycle/`: `report.md`, `stages.md`, `article-plan.md` and `sources.md`.
- `website/demo/it-solutions-delivery/`: the article's storyboard and draft.
- `../plan.md` and `../research/01` to `05`: v1 and its market research, which v2 does not repeat.
- `../../2026-11-platform-narrative/`: Tyler's essay of 2026-11-18 and the November research.
