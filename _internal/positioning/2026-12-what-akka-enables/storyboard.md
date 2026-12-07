# Your roadmap, accelerated: storyboard for the executive platform overview

Draft of 2026-12-06, seventh revision: the story told in 18 slides with no appendix (the fourth revision, 36 slides, is
kept as `storyboard-v4.md`). Internal: it names customers, so it lives in the gitignored `_internal/`, and the deck built
from it stays out of the public repo. The talk track under each slide is a draft in Tyler's voice for him to reword.

## The message

Akka accelerates the replatforming, modernization and AI-driven transformation of a company's entire roadmap: the
ideation roadmap of new ideas and the brownfield roadmap of existing systems.

The talk opens on how fast customer projects now reach production, then on what slows every rollout: people, process, culture and technology,
in eight challenges (slide 3). Akka meets each, and the rest of the talk shows how, with customer results. The close is the offer. Tyler's question below was the close until 2026-12-06, when
it was cut as too open-ended; it stays here as the question the talk answers:

> What happens when you can compress your 2027 roadmap by 75% and pull forward your 2028 roadmap?

The 75% is Tyler's scenario. The presenter sets the figure for each audience.

## One picture per slide

Each slide is one picture that builds to its final frame and settles there (Tyler, 2026-12-06). Nothing shown during a
slide leaves it, and a slide never changes to a different view: no film inserts, no switch to a console screen, no
second kind of animation. The last frame shows everything the speaker has just talked through, so the presenter can
speak to it.

Each slide draws its own subject directly. No picture is carried from slide to slide as a running abstraction (Tyler,
2026-12-06: an estate grid and a roadmap strip on every slide were too abstract and told too little of the story).

## Parts of the talk

| Part | Slides | Minutes |
|---|---|---|
| The opening: the title, and time to production | 1 and 2 | 3 |
| What slows every rollout | 3 | 3 |
| What Akka is: the platform | 4 | 2 |
| Akka Specify: the factory, inside it phase by phase, integration before access, why AI writes less, and conformance testing | 5 to 9 | 7 |
| Running the systems: the runtime, Akka Verify, what every idea and system costs, and lowering it | 10 to 13 | 7 |
| The close: every challenge answered, rebuilding instead of patching now that a re-platform takes hours and under $10,000, what is left to limit you, every idea gets its own factory, then the offer and the research on akka.io | 14 to 18 | 5 |

| What slows every rollout (slide 3) | Answered on |
|---|---|
| Scarce experts | 5 (probes, specifications and exit conditions), 6 (19 probes study the existing system), 2 (graduates and product managers) |
| Limited capacity | 5, 17 |
| Policy reviews | 5, 8 |
| Integration | 7 |
| Production readiness: parity, a migration plan, HA/DR | 9, 5 (Ship plans the migration), 6 (exit conditions gate the release; the optional migration plan's six parts and their strategies), 10 |
| Oversight of AI | 5 (while it builds), 11 (in production) |
| Where it runs | 4 |
| Token cost | 6 (each task within a token allowance), 12 (what it costs), 13 (lowering it), 15 (a re-platform for under $10,000 on average, so rebuilding costs less than patching) |

Slide 14 brings the eight rows back, each with the part of Akka that answers it.

The talk runs about 27 minutes.

## Format

- A keynote deck on the governance keynote's engine (`website/demo/talk/lib`, `website/demo/mock/lib`), loaded by
  relative path. The HTML presentation is the only deliverable; there is no PDF, print variant or appendix.
- Each slide plays its animations on entry at twice the talk track's pace; `?clicks=1` gives one click per beat.
  Ctrl+Enter opens the talk track and the contents.
- A headline of at most 8 words, one subtitle, and one body group.

## Design

The deck follows the akka.io language: pure black, one yellow `#FFCE4A`, Instrument Sans 700 tracked tight, the faint
48 px yellow dot grid, and hairlines. Yellow is always drawn at full strength, because dimmed yellow reads as brown on
black. The Akka mark sits in the top right corner of every slide after the title.

### The proof card

A customer result names the customer in Instrument Sans 700 at 40 px, gives one measured figure that counts up once and
one sentence. It settles into the slide's picture and stays.

### Numbers set as typography

A measured figure is the largest element on its slide, at 240 to 280 px in tabular figures, with a 26 px label naming
the measure. One slide holds at most three figures. Slides carry no source footnotes; the sources are listed under
Facts settled below (Tyler, 2026-12-06).

### No film inserts or console screens

The slides are drawn. Film clips and console photographs belong to the films, where the narration explains what each
screen does; a slide shows one drawn picture that builds and settles.

### Restraint and plain speech

Headlines are complete sentences of 8 words or fewer, except the opening question, which is Tyler's. The main path
averages under 25 words on screen per slide. Every spoken line is something an executive would say about their own
company. Status colours appear only for status.

### Motion with meaning

Things rise in, lines draw, numbers count, and work travels the connector being spoken about. Motion is slow and even,
and each beat holds still at its end.

## Storyboard

Each slide lists its headline, what the stage shows, and the talk track by beat. Square brackets mark a line the
presenter writes or chooses for each meeting. The talk is direct: each line says what happens in the executive's
company, or what a customer measured, in words an executive would use about their own business.

### The opening

**1. Your roadmap, accelerated.**
- Shows: the Akka mark and Tyler's name and title at the top, the title large on the left, and under it one customer
  result at a time fading in and out, the customer's name over one measured result: John Hancock (pre-production in
  96 hours), Coupang (over a million transactions a second), Manulife (2,000
  of 2,000 test cases; agents 30 to 50% faster), Capital One (a two-day batch became a 200-millisecond decision), Dojo
  (production in a few weeks), Verizon (1,600 to 12,000 orders a minute), the eighth-largest global bank (a prototype
  in one working day), CCS Medical (moved in two months), Global airline (a RAG chat application rewritten in 72 hours)
  and Swiggy (P99 latency halved). Nobody speaks to them.
- Talk:
  1. "[A greeting to the executives by name, written for each meeting.] Thank you for the time today. I want to talk
     about how your company can adopt AI faster."

**2. AI (with Akka) is accelerating time to production.**
- Shows: a year line down the left, one tick per year, the gaps widening from 2018 to 2026; 2026 is drawn in yellow
  with a small tick per month, the month gaps widening too. Beside it the unit words shrink: Years (2018 to 2021),
  Months (2024 to 2025), then Weeks, Days and Hours inside 2026. Each unit holds two systems, a right-aligned time
  before the logo and the use case under it: Verizon 2 yrs, commerce platform; Swiggy 1.5 yrs, 3M TPS
  AI-routing; Coupang 9 mos, 1M TPS .NET replatform; Dojo 3 mos, merchant onboarding; CCS Medical 8 wks, model training;
  Top-5 North American bank (pseudo-logo: a round bank mark and the words) 12 wks, $500B payments system rewrite; Manulife 4 days, underwriting calculator; John Hancock
  3 days, licensing and comp mainframe rewrite; Global airline 36 hrs, RAG chat app with 100K+ rules; John Hancock 12 hrs,
  illustration system rebuild. The line runs on to an open ring at 2027 with one quiet line: "Continuous modernization and
  ideAItion, a factory for every idea" (Tyler's words; "AI" in yellow, as in the ideAItion films). Approved as mock 13 on 2026-12-06, then 2026 restructured.
  The year line draws down at one steady speed, and the rows and then 2027 arrive one at a time as the line reaches
  each, with no pause.
- Talk, one beat:
  1. "Before I talk about AI adoption, I want to show you what we have seen across our own customer projects.
     Verizon's commerce platform took two years to reach production. Swiggy's AI-driven driver routing took a year
     and a half. Senior, experienced engineers built both. In 2024 and 2025 the time fell to months. Coupang's
     .NET application took nine months, and Dojo's merchant onboarding took three. This year, with AI doing the
     work, it fell to weeks and then to days. CCS Medical moved its model training in eight weeks, and a top-five
     North American bank built its payments system in twelve weeks. Manulife rebuilt its underwriting calculator
     in four days, and John Hancock rebuilt its licensing and compensation mainframe in three. Now it takes hours.
     A global airline's RAG chat application, which follows more than 100,000 rules, took 36 hours, and its code went
     from 210,000 lines to 9,000; John Hancock's illustration system took 12. Dojo and John Hancock built theirs
     with college graduates and product managers. And it keeps getting shorter. In 2027, modernization and
     ideation become continuous: a factory for every idea."

**3. People, process, culture and technology slow every rollout.**
- Shows: a thin table of eight rows, grouped by people, process, culture and technology, the group named once on its
  first row. Each row names a challenge in yellow and states it in one sentence on one line. It sets in with the
  headline and does not build. People: Scarce experts ("Only a few people know how each core system works."), Limited
  capacity ("IT staffs a few projects a year, so most ideas are backlogged."). Process: Policy reviews ("Risk, identity,
  security, architecture and privacy reviews slow rollout."), Integration ("Access to existing systems and data is
  granted slowly."), Production readiness ("Parity, conformance, migration planning, and HA/DR testing lengthen rollouts.").
  Culture: Oversight of AI ("Every AI decision must be observed, understood and controlled."). Technology: Where it
  runs ("Residency and sovereignty rules limit where a system can run."), Token cost ("Token spend must be visible
  and managed against budgets."). The headline is a draft for Tyler.
- Talk, one beat:
  1. "Every executive team I meet wants AI running in its core business, and AI can now write the code in hours.
     What slows a system on its way to production is people, process, culture and technology. Only a few people know
     how each core system works, and every change waits for them. IT can staff only a few projects a year, so most
     ideas wait in a backlog. Risk, identity, security, architecture and privacy policies add reviews that slow,
     delay or stop a rollout. Every new system has to work with your existing systems and data, and access to them
     is granted slowly. A core system goes live only after it matches the original, its migration is planned, and it
     can survive the loss of a server or a region. You have to observe, understand and control every decision AI
     makes, while it builds software and while AI agents run in production. Residency and sovereignty rules limit
     where a system can run. And the token spend of every system has to be visible, and it has to come down."

### What Akka is

**4. We provide a platform for scaling AI, efficiently.**
- Shows: the stack builds from the ground up, each solution lighting as it is spoken. Each card is at most two lines:
  Akka Specify, "Builds production systems with AI."; the Akka SDK lists its components in two columns (agents,
  workflows, entities, views, consumers, timed actions, endpoints); Akka Verify, "Applies any control to any AI
  system."; Akka Optimize, "Oversees and lowers token spend." Akka Specify takes ideas and existing systems in; the
  runtime fills with systems; Akka Verify marks each one governed; Akka Optimize sends requests to the models. Then
  the "Your environment" band grows under the platform and names seven environments: AWS, Microsoft Azure, Google
  Cloud, Alibaba Cloud, your Kubernetes, a sovereign cloud and air-gapped. Answers where it runs. The last
  three have hairline icons, each a system (the runtime band's yellow square) in its boundary: the hub of a helm wheel
  for your Kubernetes; inside a dashed territory border with its network nodes for a sovereign cloud, data and network
  isolated to one territory; inside a sealed double wall that an outside line stops short of for air-gapped, an
  embedded or restricted security zone. (Tyler, 2026-12-07.)
- Talk:
  1. "Akka is a platform for scaling AI, efficiently. It takes each system from an idea to production, and runs it
     there. For legacy systems, Akka Specify turns an idea or an existing system into a production-ready system.
     Every system passes its conformance tests and is built to your risk, identity, security, architecture and
     privacy policies. Every system it builds is composed from the Akka SDK and runs on the Akka runtime, which
     keeps it resilient and durable at more than five million transactions a second. For risk, Akka Verify applies
     any control to any AI system. For cost, Akka Optimize shows the token spend of every factory and every system,
     and lowers it."
  2. "All of it runs inside your own environment: in your VPC on AWS, Azure, Google Cloud, Alibaba Cloud or
     T-Systems, or in your own data centre. Where data has to stay in one country, Akka runs as a sovereign cloud.
     For the most sensitive systems, it runs fully air-gapped, with no connection outside your network."

### Akka Specify

**5. Akka Specify builds production systems with AI.**
- Shows: "An idea" and "An existing system" on the left, each with its icon (deck/lib/icons.js: the unlit bulb of the
  ideation plain, and a server rack of three bays for an existing system; slide 4 uses the same pair), join into a wide Akka Specify box. Inside it a rail crosses
  the nine stations of the console's Ideas page: Discover, Specify, Clarify, Plan, Tasks, Implement, Review, Conform
  and Ship; the Ship station plans the migration. Yellow points, the ideas, travel the rail, several at once, and keep
  moving once the slide has settled. Nothing else moves. A yellow line leads to a yellow block, "A production system".
  Below, a thin table of four rows: AI ("AI coding assistants write the specification, the design and the code."),
  Specifications ("Discovery, probes and clarification resolve ambiguity before any code is written."),
  Your people ("Anyone can start an idea. Your team answers questions to remove areas of ambiguity."), Your policies ("Built to
  your risk, identity, security, architecture and privacy policies."). Answers scarce experts, limited capacity,
  policy reviews and oversight of AI while it builds.
- Talk, one beat:
  1. "Akka Specify takes an idea, or an existing system, and builds a production system with AI. Each one moves
     through nine stations: discover, specify, clarify, plan, tasks, implement, review, conform, and ship, where the
     migration is planned. Many ideas move through at once, each at its own station. Before any code is written,
     Akka Specify discovers how the system works, probes it, and asks clarifying questions until the specification
     has no open ambiguity. Akka Specify anchors every system on plain-spoken probes, specifications and exit
     conditions, so anyone in the company can start an idea or contribute to one, and your team answers questions to
     remove areas of ambiguity. Dojo and John Hancock built theirs with college graduates and product managers. AI coding
     assistants write the specification, the design and the code, and your people see and control every decision AI
     makes. Each system is built to your risk, identity, security, architecture and privacy policies, on the Akka
     SDK."

**6. Akka Specify discovers, plans, tests and ships every system.** (Headline, captions, labels and talk drafted,
2026-12-07.)
- Shows: the slide opens on slide 5's frame without its table: the inputs, the Akka Specify box with its rail and the
  ideas travelling it on the same live clock, and the production system. Once the dissolve is over, the inputs and the
  output fade and the box opens out to the gutters and up and down the stage. As it opens, the nine stations regroup
  over four panels, each panel under the stations it shows, and the ideas keep travelling the rail. Each panel builds
  on its beat and holds; while a panel builds, its stations light yellow. Hairlines divide the panels, and a caption
  closes each one.
  - Discover: two thin columns. Research: competitors, alternatives, substitutes, inspiration, status quo. Probes:
    interface, behaviour, comparison, confidence, appearance (the types of built-in probe). Each item lights in turn,
    the one running in yellow. Caption: "Research looks for inspiration. Probes study existing systems." (Tyler,
    2026-12-07: no probe count; research of rivals and inspiration is part of discovery, for any idea.)
  - Specify, Clarify: a screen mock in hairlines, two more behind it. Its wireframe builds, the style guide appears
    under it (a palette and a type specimen, "Your style guide"), and the style wipes onto the mock in full colour; then
    it is approved. Caption: "Mocks follow your style and experience guidelines." (Tyler, 2026-12-07: mocks as their
    own column.)
  - Plan, Tasks, Implement: four lanes of tasks in groups, the parallel groups filling together, over a token meter
    filling toward its allowance; past the 85% mark the work still running continues as a thinner bar, on a smaller
    model. Labels "Token allowance" and "85%: a smaller model". Caption: "Tasks run in parallel, each on the cheapest suitable model." (Tyler,
    2026-12-07.)
  - Review, Conform, Ship: eight exit conditions turn green and the status turns from "Not ready" to "Ready to ship".
    Under them, the migration plan (headed "Migration plan") as a thin table: its six parts numbered in order in one
    column (replacement strategy, traffic movement, data movement, proof of equivalence, rollback, decommission) and
    three strategies each can run in a second, all in one colour (strangler fig, phased, big bang; shadow, canary,
    blue-green; change capture, dual write, outbox; differential, golden master, formal; route flip, fenced drain,
    restore; read-only, archive, retire). The rows light in order, each number turning yellow. A line under the exit conditions: "Exit conditions ensure conformance to risk, security,
    architecture, privacy, and functional requirements." Caption: "An optional migration plan details how traffic
    and data move from an old system to a new one." (Both Tyler, 2026-12-07.) (Tyler, 2026-12-07: the plan is optional and runs a variety of
    strategies.)
- Sources: research and landscape, with competitors, alternatives, substitutes, the status quo and inspiration
  (ai-marketplace commands/discover); the types of built-in probe (akka/cli internal/discovery/probe.go); each task's
  model chosen by what a mistake costs, the fastest for small checkable tasks (commands/plan.md, tasks.md); mocks registered and approved before a user
  interface ships (ai-marketplace commands/discover.md `<topic> mock`, commands/specify.md); phases with an acceptance
  test, a rollback, the cutover, and the step to a smaller model at 85% of the allowance (commands/plan.md); parallel
  tasks (commands/tasks.md, implement.md); exit conditions and READY_TO_SHIP / NOT_READY (akka/cli sdd.go); the six
  parts of the migration plan and their strategies (_internal/positioning/2026-12-migration-strategies/research).
- Talk, four beats:
  1. "Inside Akka Specify, every station does work a coding assistant does not. Discovery starts with research: the
     competitors, the alternatives and substitutes, the products that inspire the idea, and what happens if nothing is
     built. For an existing system, built-in probes run against a copy of it, and each probe asks one question. The
     clock probe finds behaviour that changes with time alone, such as expiry and scheduling. The adverse probe
     withdraws a dependency and records how the system fails. The answers probe asks the old and the new system the
     same question and compares what they return. Every finding records the evidence that settled it."
  2. "For every screen, Akka Specify creates mocks in your style and experience guidelines, and your team approves
     them before any code is written."
  3. "The plan breaks the work into phases, and each phase has an acceptance test and a rollback. For a modernization,
     the plan names the cutover and how traffic returns to the old system. Tasks run in parallel wherever they can,
     and each runs on the cheapest, fastest model suited to it, within a token allowance. When work reaches 85 percent of its allowance, it moves to a smaller model."
  4. "Nothing ships until every exit condition passes. Where a new system replaces an old one, an optional migration
     plan takes each capability through six parts, and each part runs the strategy that suits it: a strangler fig or a
     parallel run to replace the system, shadow traffic or a canary to move its traffic, change data capture or dual
     writes to move its data, then proof that the two systems are equivalent, a rollback path, and the
     decommissioning of the old system."

**7. Akka Specify can start a modernization without full access to the legacy system.** (Headline: Tyler, 2026-12-07.)
- Shows: on the left, the Akka Specify box with its nine stations along a rail, and under them, "Working from", a
  dashed chip for each of the original system, its code base, its dependencies and its integrations, tagged "Mock"
  (the code base "Pending"). On the right, behind a dashed boundary, "Your environment" and "No access yet", the real
  four, dimmed. The work moves along the rail at one steady speed from the start, while nothing on the right is
  reachable. On the second beat access arrives one item at a time: the item lights, a line joins it to its chip, the
  chip turns solid and reads "Connected", points travel the line, and a green "Tested" mark appears; the boundary then
  reads "Access granted". Below, a thin table: Mocks, Conformance, Resilience, Access. Answers integration.
- Talk:
  1. "A modernization usually waits for access: to the system itself, its code base, its dependencies and its
     integrations. Akka Specify starts without it. It mocks every system the new one depends on, so the work begins
     on the first day."
  2. "As access is granted, Akka Specify connects to the real systems and runs the conformance tests against them.
     Akka adds its resilience around every connection, and each connection works within the rights that system
     grants to the user and the environment."

**8. AI writes less, and reviewers review less.**
- Shows: beat 7 of the IdeAItion commercial, with the nine runtime requirements from the four-minute film. No subtitle.
  On the left, under "AI writes", the box "Business logic,
  composed from Akka components" holds a small architecture: Endpoint, Agent, Workflow, Entity and Consumer in a row,
  with Memory under the agent and a View under the entity, and work travelling the row without stopping. Under "The
  runtime provides", the yellow Akka runtime box holds the nine requirements: identity, durability, replication,
  failover, scaling, sharding, circuit breakers, caching and backpressure. On the right, the measure, kept simple: the
  Global airline pseudo-logo (a round plane mark and the words), "210K → 9K" (210K grey, 9K yellow) and "lines of code in 72 hours".
- Talk:
  1. "Every system Akka Specify builds targets the Akka runtime, so the runtime is known before any code is
     generated. The runtime already provides the hardest requirements: identity, durability, replication, failover,
     scaling, sharding, circuit breakers, caching, and backpressure."
  2. "AI writes only the business logic, composed from Akka components: endpoints, agents with their memory,
     workflows, entities, views and consumers. Each component already carries the runtime's capabilities. AI writes
     less, and your reviewers review less."
  3. "That is what compresses the time to production. A global airline's code went from 210,000 lines to 9,000, and the
     system was built in 36 hours."

**9. Every system passes conformance testing before it reaches production.**
- Subtitle: We use the original system to ensure conformity and to guarantee correctness.
- Shows: test cases feed the original system and the replacement in one continuous stream, and each pair of answers
  meets at a green comparison point. Beside it the conformance tests mark green one after another: Parity with the
  original, Integration tests, Evaluation runs and Adversarial red-teaming. A table fills with two columns, Same answer and
  Different, cause found: Manulife (underwriting calculator) 2,000 / 0, then the eighth-largest global bank (payments
  prototype, built in one working day) 99.4% / 0.6% (Tyler, 2026-12-07: the earlier Explained / Unexplained columns
  confused people). Answers production readiness, with the migration plan on
  slide 5, the migration plan's six stages on slide 6, and active-active on slide 10.
- Talk, one beat:
  1. "Before a system reaches production, it passes its conformance tests. We use the original system to ensure
     conformity and to guarantee correctness. The same test cases run through the original system and the
     replacement, and every pair of answers is compared. Integration tests run against your existing systems,
     evaluation runs score the AI the system uses, and adversarial red-teaming attacks it. Manulife rebuilt its
     underwriting calculator this way, and all 2,000 test cases gave the same answer on both systems. The eighth-
     largest global bank had a prototype of the cheque-deposit part of its $500 billion payments system in one
     working day. 99.4% of the answers were identical, and every difference was explained. A system is released only
     when nothing is unexplained."

### Running the systems

**10. Every system Akka builds is durable, resilient and kept current.**
- Shows: Region A on one cloud, holding a grid of systems on one infrastructure, and beside it Region B on another
  cloud, drawn dashed as the option it is, joined by a replication link labelled "Active-active option" with points
  crossing both ways. On the second beat an update sweeps the systems column by column and keeps sweeping, ringing
  each system as it takes the new version. Below, a thin table: Resilience ("The runtime keeps every system durable
  through failures, at over 5M transactions a second."), Active-active ("Run a system across regions and clouds, for
  six nines of availability."), Rolling updates, Multi-tenant, Instant patching. Six nines comes with the multi-region
  option; many customers run one region (Tyler, 2026-12-06).
- Talk:
  1. "Every system Akka builds runs on the Akka runtime, in your environment. The runtime keeps each system's state
     through failures and scales with load, and it runs systems at more than five million transactions a second.
     Many systems run in one region. When a system needs more, you can run it in several regions, across clouds,
     active-active, for six nines of availability. If a region fails, its systems recover in under a minute and no
     data is lost."
  2. "The infrastructure also keeps every system current. Many systems share one operated infrastructure. New
     versions roll out with no downtime, and a security patch reaches every system at once. A rebuilt system stays
     current for as long as it runs."

**11. Apply any control to any AI system.**
- Subtitle: AI reaches production only when every decision it makes can be observed, understood and controlled.
- Shows: one picture that sets in with the headline. Your controls on the left (Guardrails, Human in the loop,
  Sanitizers, Testing gates, Evaluations) run into Akka Verify, which runs out to your AI systems on the right (Claims
  assistant, Lending agent, Customer service agent, Fraud model from a vendor, Policy administration built with Akka),
  each with five green marks. Under it a yellow band in three cells, each with its own picture: Conversations ("Every
  prompt and every answer."), an exchange of messages with the next one being typed; Traces ("Every
  step, model call and tool call of every run."), a waterfall of spans with a playhead crossing it; Evidence ("Every
  control that fired, with its verdict."), a record whose controls are checked green. Lines run down into the band
  from the controls, Akka Verify and the systems, with points flowing on every line.
- Talk, one beat:
  1. "An AI system reaches production only when your risk team can observe, understand and control every decision it
     makes. Your risk team chooses its controls: guardrails, human-in-the-loop reviews, sanitizers, testing gates
     and evaluations. Akka Verify injects every control into every AI system you run, the ones built with Akka and
     the ones you bought or built elsewhere, and checks each system again whenever it changes. Every conversation is
     kept in full, every run is traced step by step, and every control that fires records its verdict. That record
     is the evidence your auditors and regulators ask for. When your risk team adds a control, it reaches every AI
     system at once, without a software release, so a new system does not wait for its controls to be built."

**12. Akka Optimize shows what every idea and every system costs.**
- Shows: one picture that sets in with the headline, with no subtitle. A full-width thin table of ideas and systems
  with where each is, its tokens and its cost to date: Notices modernization (Implement, 324M, $311.91), Claims intake
  (Specify, 46M, $42.80), Fraud review (Clarify, 12M, $11.30), Loan decisions (in production, 2.1B, $1,940), Customer
  service agent (in production, 3.4B, $2,710). Under it, "Cost by station" (Tyler, 2026-12-07): nine columns,
  Discover to Ship, that grow once and add up to $311.91. "Sample figures" at the right. The Notices figures follow
  the console contract sample; the rest are illustrative. Budgets are in the talk only.
- Talk, one beat:
  1. "Every model call your factories and your systems make goes through Akka Optimize, which records its tokens and
     prices them. So every idea and every modernization has a known cost, from its first prompt to production,
     station by station, and every system in production has its cost to date. When a cost changes, Akka Optimize
     explains why: volume, model mix, prompt size, cache use, response size, and price. Every budget has an owner
     and a forecast, and the owner sets its thresholds in advance: notify, reroute, or block."

**13. Akka Optimize then lowers the token spend.**
- Subtitle: It removes avoidable cost and moves routine work to small models.
- Shows: model requests come in on the left, pass through Akka Optimize, and split between a large model ("Hard
  requests. From a model vendor.") and a small model ("Routine requests. Trained on your data."). On the second beat
  the share going to the small model grows, and the "Experiment" row under the picture fills 5%, 25%, 50% and 100%.
  The CCS Medical card rises on the right: two months.
- Talk:
  1. "Akka Optimize then lowers that spend. It finds the avoidable cost: prompts that skip the cache, failed
     attempts, duplicate requests, reasoning above the median, tool definitions that are never called, and answers
     that run long. It also sits between your agents and the models. It sends the hard requests to a large model
     from a vendor, and the routine ones to a small model trained on your own data, which costs less to run."
  2. "Each move to a smaller model is an experiment. It takes five percent of real traffic, then twenty-five, fifty,
     and all of it, within cost and failure limits the owner sets, and the owner decides each step. The ledger keeps
     every estimated saving beside the saving realized."
  3. "CCS Medical runs its models and its model training on Akka Optimize. We moved both over from AdaptiveML in two
     months."

**14. Akka removes what slows every rollout.**
- Shows: the eight rows of slide 3 return in the same order and grouping, each challenge named in white. Beside each,
  the part of Akka that answers it in yellow, and how, in one line; the answers rise in row by row, once. Scarce
  experts, Akka Specify, "Discovery captures how each system works."; Limited capacity, Akka Specify, "Every idea gets
  its own software factory."; Policy reviews, Akka Specify, "Every system is built to your policies."; Integration,
  Akka Specify, "Akka duplicates integration dependencies so that testing starts early." (Tyler, 2026-12-07); Production readiness, Akka platform, "Parity, a
  migration plan and HA/DR come built in."; Oversight of AI, Akka Verify, "Apply any control to any AI system.";
  Where it runs, Akka infrastructure, "Run on any hyperscaler or Kubernetes, sovereign or air-gapped." (Tyler,
  2026-12-06: production readiness comes from the platform and its infrastructure, not Akka Specify); Token cost, Akka Optimize, "Token spend
  is visible, and it comes down." (Tyler asked for the recap, 2026-12-06; the wording is drafted.)
- Talk, one beat:
  1. "Earlier I described what slows a system on its way to production: people, process, culture and technology.
     Akka answers each of them. Akka Specify discovers how each system works, so work no longer waits for a few
     experts, and every idea gets its own software factory, so ideas no longer wait in a backlog. Every system is
     built to your policies, and work starts on mocks before access is granted. The Akka platform gives each system
     parity testing, a migration plan and HA/DR. Akka Verify applies any control to any AI system. The Akka
     infrastructure runs on any hyperscaler or on Kubernetes, with sovereign and air-gapped options. And Akka Optimize makes token spend visible and brings it down."

**15. Rebuilding costs less than patching.**
- Shows: one still slide, no build, in two columns divided by a hairline. Keeping a legacy system: 7x, "as many
  vulnerabilities published in 2026 as in 2020. Each one is a patch to find, test and release." Rebuilding it:
  "<$10K" in yellow, "in tokens, on average, to re-platform an enterprise system in hours.", then "AI then works
  from each system's specification to patch it and keep it current, so technical debt does not build up." The
  enterprise average of under $10,000 is Tyler's (2026-12-06; under $5,000 for any system was withdrawn). It merges
  the slide on the cost to rebuild into this one (Tyler, 2026-12-06). A source line at the foot: "Sources:
  vulnerabilities, the CVE List as summed by Epoch AI. Token cost, the 65 open-source projects we rebuilt and the
  token spend of our largest AI customers." (Tyler, 2026-12-06: those two are the evidence for under $10,000.) No
  customer is named.
- Talk:
  1. "With those challenges answered, the economics of modernization change. A few years ago a system took years to
     reach production. Now an enterprise re-platform takes hours, and on average it costs less than $10,000 in
     tokens. Meanwhile, AI is finding vulnerabilities faster than teams can patch them. More than seven times as
     many vulnerabilities have been published so far this year as in all of 2020. On average, attackers now exploit
     one a week before its patch is released. Every vulnerability in a system you keep is a patch your teams have to
     find, test and release, so keeping a legacy system costs more every year."
  2. "Rebuilding it takes hours and, on average, less than $10,000 in tokens. Each rebuilt system has a
     specification. AI works from that specification to patch the system and keep it current, so technical debt does
     not build up, and the system costs less to maintain than the one it replaced."

**16. Your limits become the ideas you capture and your token budget.**
- Subtitle: Every idea gets its own factory, and each factory gets faster and cheaper every year.
- Shows: the plain of slide 17 (website/demo/every-idea/lib/plain.js), seen by the same camera, sets the stage. It
  spreads out from the first idea to the horizon and five ideas take a name: Loan origination, Fraud monitoring,
  Claims processing, Payments ledger and Customer loyalty. Every idea is still unlit. The slide ends on the frame
  slide 17 opens on, so the dissolve between them changes only the words (Tyler, 2026-12-06: the two slides tie
  together). Tyler's idea, 2026-12-06; the wording is drafted.
- Talk, one beat:
  1. "So consider where this goes. If every idea gets its own software factory, and each factory keeps getting faster
     and cheaper at this rate, then what limits your innovation and the technical debt you retire is the ideas you
     capture and your token budget. Every new system and every legacy rebuild starts as an idea. Your token budget
     decides how many of those ideas become systems at once."

**17. Anyone, anywhere can start an idea. Every idea gets its own software factory.**
- Shows: the closing picture of the IdeAItion commercial, drawn by the film's own plain
  (website/demo/every-idea/lib/plain.js). Each light bulb is one idea, and the horizon is the Akka runtime. The slide
  opens on the frame slide 16 ends on: the plain spread to the horizon, five ideas named and nothing lit. A white
  circle spreads over the ground and every idea lights white, its code
  written by AI. Each idea then gets its factory: a small building with a sawtooth roof and a chimney, outlined in the
  bulb's colour on the ground to its left, spreading out from the first idea (Tyler, 2026-12-06: the factory has to
  be seen). The runtime draws along the horizon, labelled "Akka runtime, since 2009", and a yellow line runs from
  every column of ideas to it. A yellow circle spreads and every idea turns yellow, in production.
  On the fourth beat it becomes continuous: a white ripple leaves the first idea every five seconds and crosses the
  plain, each idea flashing as it passes, rebuilt from its specification and kept current. The ripples never stop,
  so the picture stays alive behind the close. The subtitle sets in with them, the 2027 line of slide 2 word for word:
  "Continuous modernization and ideAItion, a factory for every idea." (Tyler, 2026-12-06: tie the close back to the
  opening.) The camera holds still.
- Talk:
  1. "Put all of this together, and anyone in your company, anywhere, can start an idea, and AI writes its code."
  2. "Every idea gets its own software factory, and every system those factories build runs on the Akka runtime."
  3. "Every idea becomes a system in production."
  4. "And it does not stop. At the start I said that in 2027 modernization and ideation become continuous. Every idea
     gets its factory the moment someone captures it. Every system is rebuilt from its specification whenever it
     needs to be, so nothing becomes legacy again. Akka is the platform for enterprise ideAItion." (Drafted.)

**18. We can help you modernize any legacy system in under a week.**
- Shows: the offer as the headline. Under it, "Our research, on akka.io" and the eight tiles from the akka.io home
  page rise in two columns of four, each a picture with its kind and title beside it, every title on one line: Akka ROI, 14 human-in-the-loop patterns for AI agents, 15 techniques to lower the cost of AI,
  We ported 65 OSS projects with AI, What it takes to run agents in production, Go slow to go fast, Fast, cheap agent
  decisions, and Modernizing with Akka Specify. Pictures in deck/research/, from the live home page. The two-year
  calendar and the 2028 question were cut on 2026-12-06 as too busy and too open-ended.
- Talk:
  1. "We can help you modernize any legacy system in under a week." (Tyler's words, 2026-12-06.)
  2. "The research behind what I have shown you is published on akka.io. Thank you."

## Facts settled (Tyler, 2026-12-05 and 2026-12-06)

- Manulife and John Hancock may be named. The 96 hours runs from the start of the work to the first pre-production
  system.
- Manulife's Akka Verify rollout is not mentioned. The Asian bank and the grocer are left out.
- The payments prototype's bank (the prototype covers cheque deposits, part of a $500B payments system) is an opportunity and is never named; the deck calls it the eighth-largest global
  bank.
- Coupang rebuilt a 20-year-old .NET application with Akka in 6 months, and it now handles over 1 million transactions
  a second. The deck never says that the new system matched the old one: a system does not go live unless it matches
  (Tyler, 2026-12-06).
- John Hancock's three mainframe systems were rebuilt in under a week for about $18,000 in tokens. Manulife's
  underwriting calculator was rebuilt in under a week (Tyler, 2026-12-06).
- Project durations on slide 2 (Tyler, 2026-12-06): Verizon 24 months (2018), Swiggy 14 months (2021), Coupang 6 months
  to build and 9 months to production (2024), Manulife's agents 4 months (2025), Dojo 12 weeks (2025), CCS Medical 2
  months, the eighth-largest global bank in production in a few weeks. The early projects were built by senior
  engineers; Dojo and John Hancock by college graduates and product managers.
- Vulnerabilities published each year (Epoch AI annual sums from the CVE List V5, epoch.ai/data/cve, updated
  2026-12-05): 2020 14,287; 2021 19,862; 2022 24,647; 2023 28,312; 2024 39,718; 2025 47,801; 2026 to date 109,348.
- Days from disclosure to exploit: 63 (2018–19), 44 (2020–21), 32 (2021–22), 5 (2023), from Google Threat
  Intelligence Group (2024-10-15); minus 7 days, the mean time to exploit in Mandiant M-Trends 2026.
- Anthropic had disclosed 5,087 vulnerabilities across 680 open-source projects by 2026-11-02, and 629 were patched
  (its coordinated-disclosure dashboard). Details in research-vulnerabilities-and-rebuild-economics.md.
- No public source compares patching cost with rebuild cost, so slide 15 leaves the patching bill as the customer's own
  figure and keeps "can" in its headline.
- Air Canada, shown as "Global airline": a chat application built on retrieval-augmented generation was rewritten with Akka in 72 hours; it
  went from 210,000 lines of code to 9,000, and its evals rose from 60% to 99% (Tyler, 2026-12-06).
- Dojo: college graduates with no prior enterprise experience modernized merchant onboarding and had it in production
  in a few weeks.
- CCS Medical is an Akka Optimize customer; its models and small-model training systems were migrated from AdaptiveML in
  2 months.
- Manulife's Python-agent figures come from akka.io (2026-05-15). The ROI film's "99% drop in error rates" and "a global
  bank ported a payments mainframe in a few months" have no source and are left out.
- Token figures come from the economics article (`website/demo/economics-of-modernization/draft.md`, "A company can
  estimate the model usage of a rebuild before it starts"), at list prices read on 2026-11-25.

## How it is built

1. Each slide is one file in `deck/slides/`, a pure function of time; `deck/slides/index.js` sets the order.
2. Every beat is rendered to a still and checked before Tyler sees it. The deck opens from disk in Edge.
