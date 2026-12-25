# Akka Specify page: plan

- **Version 1, 2026-12-13.** Internal, in the gitignored `_internal/positioning/2026-12-specify-page/`. Not published.
- **Page.** akka.io/platform/specify, in the format of the approved Akka Verify draft (`../2026-12-verify-page/verify.html`).
- **Marks.** A headline in quotation marks is on a slide of "Your roadmap, accelerated" or on akka.io today. Every other line of page copy is a draft for Tyler to reword, and that includes the labels inside the new drawings.
- **Source keys.** DECK, OV, LIVE, POS, BLOG, SB, CLI, MKT and TOUR are files, listed in the last section.

## 1. Page narrative

The page follows one idea through Akka Specify, from the first study of an existing system to a system that stays current after release. It opens on slide 6 of the deck: an idea or an existing system goes in, nine stations work on it, and a production system comes out. Discovery is next: research for a new idea, probes for an existing system, and a finding for every fact. The build starts against stubs while access to the surrounding systems is granted. The specification follows, with each requirement tied to a finding and each open question answered by the system's owner. Tasks then run in parallel within a token budget, and AI composes the system from Akka components. The middle of the page is the checking: every test case through both systems, and every build against the company's policies as exit conditions. The migration plan moves one capability at a time. The last three sections cover adoption and impact: the toolchain a company keeps, the seven stages of IT solutions delivery, and the cost of rebuilding against the cost of patching. The page closes on the offer from slide 20.

## 2. Format of every section

A section is a headline of eight words or fewer with a yellow accent phrase and no subtitle, a drawing, and a copy box. The drawing is a slide in the deck's format on a 1920 x 1080 stage. `overview-stage.js` plays it when the section pins under the header. `overview-box.js` then moves the drawing aside and shows the box in the column it leaves, and holds the page on the section until the box has shown.

The box has a title at 24px and weight 600 in white, one paragraph at 17px in Soft Grey, and one outlined River Blue button. Box copy states what the capability is, how it is engineered and what the customer gains.

Five sections carry a supporting list under the box: a bold name and one short grey line for each item, in columns. The page has no table.

Below 900px a phone figure takes the slide's place: the same picture redrawn tall, with the box below it. Without scripts a static figure shows the same labels. No rule reads `prefers-reduced-motion`.

Yellow outlines mark a part of Akka. White pills mark a company's own things. Electric Green marks a check that passed, Fire Red a failed condition or a conflict, and River Blue a question that is with a person.

The page carries the live akka.io header, menu and footer. It names no customer, prints no source line, shows no code and states no price for Akka.

## 3. Section list

| # | id | Headline | Headline status | Drawing | Supporting list |
|---|---|---|---|---|---|
| 1 | `specify` | "Akka Specify builds production systems with AI." | Deck slide 6 | Deck slide `factory` | |
| 2 | `discover` | Discovery captures how your existing systems work. | Draft, from slide 15's "AI captures how systems work" | New | Research and probes |
| 3 | `stubs` | "Akka Specify starts building before access is granted." | Deck slide 8 | Deck slide `integrate` | |
| 4 | `spec` | "Every requirement cites the finding it rests on." | Live page | New | |
| 5 | `build` | Each task runs on the cheapest suitable model. | Draft, from slide 7's caption | New | |
| 6 | `components` | AI writes only the business logic. | Draft, from BLOG | Deck slide `less` | |
| 7 | `parity` | Every test case runs through both systems. | Draft, from BLOG | New, from deck slide `correctness` | |
| 8 | `exit` | Every build is checked against your policies. | Draft, from slide 15's "Built to your policies" | New | What an exit condition gives you |
| 9 | `migrate` | Every migration step can be undone. | Draft, from BLOG | New | The six parts of a migration plan |
| 10 | `toolchain` | Akka Specify works with the toolchain you have. | Draft, from the live page | New | The five places it works |
| 11 | `automates` | "Akka automates every stage of IT solutions delivery." | Deck slide 15, settled 2026-12-12 | Deck slide `answered2` | The seven stages |
| 12 | `rebuild` | "Rebuilding costs less than patching." | Deck slide 16 | New, from slide 16's figures | |
| | `contact` | "We can help you modernize any legacy system in under a week." | Deck slide 20 | None | |

Capabilities that ship shortly are stated as shipping: discovery probes, the migration plan, mocks with "Show what is new", and token budgets for an idea.

## 4. Sections

### 1. "Akka Specify builds production systems with AI."

- **Drawing.** Deck slide `factory`, as the overview plays it (`data-crop="150 380 1620 625"`, `data-to="8"`). "An idea" and "An existing system" join into the Akka Specify box, whose rail crosses nine stations: Discover, Specify, Clarify, Plan, Tasks, Implement, Review, Conform, Ship. A yellow line leads to "A production system". Four rows under the picture: AI, Specifications, Your people, Your policies. Ideas travel the rail on the live clock.
- **Phone.** The overview's phone figure `specify`.
- **Box.** The overview's box with a new button.

> **Turn an idea or an existing system into a production system.**
>
> Akka Specify takes each request through nine stations, from discovery to ship, and produces tested software that meets your rules. Engineers run it from the coding tools they already use.
>
> [Tour Akka Specify](https://akka.io/platform/tour#specs)

- **Sources.** DECK slide `factory`, on-slide words. OV section `#specify`.

### 2. Discovery captures how your existing systems work.

- **Drawing.** New. Five white pills stand under "What you provide": Documents, Source code, A read-only database, A test copy of the system, People who know. Lines run from them into a yellow box, "Discovery", which holds Research and the five types of probe: Interface, Behaviour, Comparison, Confidence, Appearance. A card on the right, "Findings", fills with five rows, each a finding and its source.
- **Motion.** The lines draw and points travel them. Research lights and the first findings arrive. The probes light in turn, the one running in yellow. One finding arrives marked Conflict in red, turns to "With the owner" in River Blue and then to Decided in green.
- **Phone.** The pills in two rows, the box, then the findings as stacked rows.
- **Box.**

> **Start from what your existing system does today.**
>
> Discovery reads the documents, source code and data you provide, and probes a test copy of the existing system. Each finding is recorded with its source, and the system's owner settles every conflict between sources. The work depends less on the few people who know how the system works.
>
> [Watch a modernization](https://akka.io/modernize)

- **Supporting list.** Two groups. Research, for a new idea: Competitors, Alternatives, Substitutes, Inspiration, Status quo. Probes, for an existing system: Interface, Behaviour, Comparison, Confidence, Appearance. Each has one grey line.
- **Sources.** DECK slide `phases`, the Discover panel's ten labels. SB scenes 7 to 17 for materials, probes on a copy, findings with sources, the conflict and the owner's decision. CLI for what each probe group answers. MKT for the four kinds of option in the landscape. BLOG, Allocate, for "depends less on the few people who know the system".
- **Check.** POS section 5 says not to describe how discovery is done. The deck and the live page both name probes since then, so this section follows the deck. It names no discovery tool and no partner.

### 3. "Akka Specify starts building before access is granted."

- **Drawing.** Deck slide `integrate`, reused whole (`data-crop="150 388 1620 548"`, `data-to="11"`). "Your new system" on the left connects to four systems behind a dashed boundary, "Your environment": Core banking, CRM, Payments network, Data warehouse. A stub stands in front of each. Connections reach the stubs and are marked Tested. Access then arrives one system at a time, and each connection runs on to the real system and is tested again. Two rows under the picture: Resilience, Access.
- **Phone.** New: the new system, then four rows, each a stub and the system behind it, with the Tested and Real system marks.
- **Box.**

> **Build and test while access is being granted.**
>
> Akka Specify builds a stub for each system the new one connects to. A stub is a stand-in with the same interface that answers the way the existing system answers. Each connection moves to the existing system when its access arrives, and the same tests run against it.
>
> [See integration tests](https://akka.io/platform/tour#integration)

- **Sources.** DECK slide `integrate`, on-slide words. BLOG, Allocate.

### 4. "Every requirement cites the finding it rests on."

- **Drawing.** New. Three columns. Findings on the left. The specification in the middle, with four requirements; a hairline runs from each requirement to the finding it cites. On the right, three open questions and under them a screen mock over "Your style guide".
- **Motion.** The requirements are written one after another, each with its line. The questions appear with River Blue points, marked "With the owner", and each turns to a green tick as it is answered. The mock takes the style guide's colours and is marked Accepted.
- **Phone.** The specification's requirements, each with the finding it cites under it, then the questions, then the mock.
- **Box.**

> **A specification anyone on the team can read.**
>
> Akka Specify writes the stories people need and the requirements the system must meet, in plain words. Each open question goes to the system's owner with a recommended answer, and each answer is recorded as a decision. Mocks of each screen follow your style and experience guidelines.
>
> [Read about spec-driven development](https://doc.akka.io/sdk/spec-driven-development.html)

- **Sources.** LIVE for the headline. SB scenes 15a to 21. DECK slide `phases`, the Specify and Clarify panel, for the mock and "Your style guide".

### 5. Each task runs on the cheapest suitable model.

- **Drawing.** New, from the Plan, Tasks and Implement panel of deck slide `phases`. Nine tasks stand in four phases; the second and fourth phases run their tasks in parallel. A thick bar is a task on a large model and a thin bar a task on a small model, with a legend under the tasks. A token budget meter runs under them with a tick at 85%. On the right, a card lists what happens at a budget threshold (Notify the owner, Reroute to another model, Block the work), and three chips under it say what every budget has: an owner, a forecast and thresholds.
- **Motion.** The phases fill in order, a parallel phase's tasks together. The meter follows the work. Past the 85% tick the work still running continues as a thinner bar, and "Reroute to another model" lights.
- **Phone.** The four phases stacked, then the meter, the threshold card and the three chips.
- **Box.**

> **Every idea is built within its own token budget.**
>
> Akka Specify breaks the plan into tasks and runs the tasks that do not depend on each other in parallel. Each task runs on the cheapest model suited to it. Akka Optimize gives each idea a token budget with an owner, and work that reaches 85% of its budget continues on a smaller model.
>
> [See a token budget](https://akka.io/platform/tour#budgets)

- **Sources.** DECK slide `phases`: "85%: a smaller model", "Token allowance", the caption. DECK slide 15: "A token budget per idea". BLOG, Budget. SB scenes 30 to 33.

### 6. AI writes only the business logic.

- **Drawing.** Deck slide `less`, as the overview plays it without the customer figure (`data-crop="150 330 1620 585"`, `data-from="2.5"`, `data-to="15.5"`). One bright plane holds the component architecture: Endpoint, Workflow, Agent, Memory, View, Entity, Consumer. Nine quiet planes stand under it: Identity, Durability, Replication, Failover, Scaling, Sharding, Circuit breakers, Caching, Backpressure.
- **Phone.** The overview's phone figure `less`.
- **Box.**

> **Your architecture team reviews the runtime once.**
>
> Akka Specify generates code only from the components of the Akka SDK: agents, workflows, entities, views, consumers, timers and endpoints. The Akka runtime supplies durability, replication, failover and scaling. An architecture review of the runtime applies to every system built on it.
>
> [Explore the Akka SDK](https://akka.io/platform/sdk)

- **Sources.** DECK slide `less`, on-slide words. BLOG, Build and Review.

### 7. Every test case runs through both systems.

- **Drawing.** New, built on the picture of deck slide `correctness` without its customer table. Test cases leave a white pill on the left and pass through "Original system" and "Replacement, built with Akka". Each pair of answers meets at a comparison point. Three trays stand beside it: Matched, Explained and Unexplained. Four checks stand under the picture: Parity with the original, Integration tests, Evaluation runs, Adversarial red-teaming.
- **Motion.** Pairs stream on the live clock and turn green at the comparison point. The Matched tray fills. One pair goes to Explained with the tag "Owner's decision". Unexplained stays empty. The four checks fill green and the verdict reads Ready to ship.
- **Phone.** The two systems, the three trays and the four checks, stacked.
- **Box.**

> **The replacement is checked against the original on every build.**
>
> Akka Specify uses the original system to ensure conformity and to guarantee correctness. Every test case is submitted to the original and to the replacement, and the two answers are compared. Integration tests, evaluation runs and adversarial red-teaming run on the same build, and a release goes ahead only when no difference is unexplained.
>
> [See a red-team run](https://akka.io/platform/tour#adversarial-run)

- **Sources.** DECK slide `correctness`, labels and the four checks. Tyler's wording of 2026-12-05 for the first sentence. SB scenes M3 and M4 for Matched, Explained and Unexplained.

### 8. Every build is checked against your policies.

- **Drawing.** New. Five white pills stand under "Your policies": Risk, Identity, Security, Architecture, Privacy. Lines run into a yellow box, "Exit conditions", with three sources: the Akka catalog with the figure 1,210, your company, and this project. A card on the right, "This build", holds a grid of forty conditions and a verdict.
- **Motion.** The figure counts up. Run 1 checks the grid: thirty-six conditions turn green and four turn red, and the verdict reads Not ready. The four go back to the build. Run 2 turns them green and the verdict reads Ready to ship.
- **Phone.** The pills in a row, the box, then the grid and the verdict.
- **Box.**

> **Security, architecture and risk reviews happen during the build.**
>
> An exit condition is a condition a release must meet or an outcome it must never produce. Your review teams write their policies once as exit conditions, or choose from a catalog of 1,210. Akka Specify checks every build against the conditions in scope and returns a verdict of ready or not ready.
>
> [See exit conditions](https://akka.io/platform/tour#exit-conditions)

- **Supporting list.** Six items: A catalog to start from, Company and project conditions, Prohibitions, A verdict on every build, Waivers on the record, Met by the platform.
- **Sources.** BLOG, Test and Review. LIVE for the catalog of 1,210 in 18 families and the three conditions the platform covers. SB scenes 40 and 41 for the two runs. DECK slide 6 for the five policies.

### 9. Every migration step can be undone.

- **Drawing.** New. A yellow card on the left, "Migration plan", lists the six parts from deck slide 7, each with one strategy chosen: Replacement strategy, Strangler fig; Traffic movement, Canary; Data movement, Change capture; Proof of equivalence, Differential; Rollback, Route flip; Decommission, Read-only. On the right stand "Original system" and "Replacement" with four capabilities between them, and a traffic bar under them.
- **Motion.** The six parts light in order. The capabilities then cross from the original to the replacement one at a time, the read-only one first and the data-heavy one last, and the traffic bar follows. The original is marked Read-only at the end.
- **Phone.** The plan, then the two systems one above the other with the capabilities between them.
- **Box.**

> **Move to the new system one capability at a time.**
>
> Akka Specify writes a migration plan that moves one capability at a time and names the cutover and the rollback for each step. Read-only capabilities move first, and capabilities that hold a lot of data move last. Your own teams carry out each step on their change calendar.
>
> [Read how a migration is ordered](https://akka.io/blog/the-economics-of-modernization-with-ai#data-migration-and-cutover-still-take-calendar-time)

- **Supporting list.** The six parts of the plan, each with one line that names its strategies.
- **Sources.** DECK slide `phases`, the migration plan's parts and strategies. BLOG, Release.

### 10. Akka Specify works with the toolchain you have.

- **Drawing.** New. Five white pills stand on one line under "Your toolchain": AI coding assistant, Repository, CI pipeline, Security scanners, Deployment. A yellow Akka Specify box runs under them, with a connector up to each pill and a line saying what Akka Specify does there.
- **Motion.** The connectors draw in turn and each pill takes a green tick. A change travels the line from the assistant to deployment and keeps travelling.
- **Phone.** The five pills down the left of a vertical line, each with its line of text.
- **Box.**

> **Your teams keep the tools they already use.**
>
> Akka Specify runs inside your AI coding assistant, your repositories, your CI pipeline, your security scanners and your deployment system. Everything Akka Specify produces is versioned beside the code it describes. Nobody changes how they write software.
>
> [Get started](https://doc.akka.io/getting-started/index.html)

- **Supporting list.** Five items, from the live page: AI assistants, Repositories, CI/CD, Security scanning, Deployment.
- **Sources.** LIVE, "Works with the toolchain you already have". POS section 10.

### 11. "Akka automates every stage of IT solutions delivery."

- **Drawing.** Deck slide `answered2`, as the overview plays it (`class="stage bleed"`, `data-crop="150 380 1620 500"`, `data-from="1.6"`, `data-to="12.8"`).
- **Phone.** The overview's phone figure `automates`.
- **Box.**

> **One pass takes a system from plan to pre-production.**
>
> A company plans a system, budgets for it, allocates people to it, builds it, tests it, reviews it and releases it, in that order. With Akka Specify, a system goes through the first six stages in one pass, in hours. Release keeps its length, because data migration and cutover follow the calendar of the business.
>
> [Read the article](https://akka.io/blog/the-transformation-of-it-solutions-delivery-with-ai)

- **Supporting list.** The seven stages, each with the article's line on what changes.
- **Sources.** DECK slide 15. BLOG, the seven stage headings.

### 12. "Rebuilding costs less than patching."

- **Drawing.** New, from the figures of deck slide 16. On the left, "Keeping a legacy system": one block for 2020 and seven for 2026, the figure 7x, and the slide's line. On the right, "Rebuilding it": the figure <$10K with the slide's line, and under it a specification that sends patches to the running system.
- **Motion.** The 2026 column grows block by block as the figure counts from 1x to 7x. The right side sets in, and patches travel from the specification to the system on the live clock.
- **Phone.** The two sides stacked.
- **Box.**

> **Each rebuilt system stays current.**
>
> Akka Specify keeps each system's specification beside its code, so anyone new to the system can change it. AI works from the specification to patch the system and keep it current. A change that departs from the specification fails a check before it ships, so technical debt does not build up.
>
> [Read the economics](https://akka.io/blog/the-economics-of-modernization-with-ai)

- **Sources.** DECK slide 16, every figure and line. OV section `#rebuild`, decision 3: both figures are public. POS sections 1 and 2. LIVE, "Your software factory, modernized".

### Close

The overview draft's close: "We can help you modernize any legacy system in under a week.", the install line, a link to the platform overview and a link to contact Akka.

## 5. Questions for Tyler

1. Section 2 names the five probe types and says discovery probes a test copy. POS section 5 said not to describe how discovery is done. The deck and the live page name probes, and the page follows them.
2. Section 12 prints "7x" and "<$10K in tokens" from slide 16 with no source line, under the rule that web pages carry no source lines.
3. Section 8 prints the catalog count 1,210 and "18 families" from the live page. Both need a recount at publish.
4. Section 6 lists the seven component kinds as the article does (with timers). The slide's plane draws Memory where the article lists timers.
5. Sections 5 and 8 name Akka Optimize and the platform inside Akka Specify copy.
6. Seven headlines are drafts: sections 2, 5, 6, 7, 8, 9 and 10.

## 6. Files

- **DECK** `../2026-12-corporate-positioning/slide-drafts/integrated/deck.html`
- **OV** `../2026-12-corporate-positioning/v3/overview.html`
- **LIVE** `website/product-pages/specify.html` and akka.io/platform/specify
- **POS** `akka-specify-modernization-positioning.md`
- **BLOG** `website/demo/it-solutions-delivery/blog/draft.md`
- **SB** `website/demo/modernize-console/storyboard-v5.md`
- **CLI** `akka-cli/internal/discovery/probe.go`, the 2026-12-04 integration checkout
- **MKT** `ai-marketplace/plugins/akka/templates/landscape-template.md`
- **TOUR** `website/console-tour/tour.js`

Build: `py -3 build_deck.py` writes `assets/specify-deck.*` and `assets/specify-phone.*`; `py -3 build_single.py` writes `akka-specify-draft.html`.
