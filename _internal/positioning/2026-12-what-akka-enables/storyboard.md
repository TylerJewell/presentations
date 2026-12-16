# Your roadmap, accelerated: storyboard for the executive platform overview

Draft of 2026-12-15, ninth revision: the story told in 21 slides with no appendix (the fourth revision, 36 slides, is
kept as `storyboard-v4.md`). Internal: it names customers, so it lives in the gitignored `_internal/`, and the deck built
from it stays out of the public repo. The talk track under each slide is a draft in Tyler's voice for him to reword.

## The message

Akka accelerates the replatforming, modernization and AI-driven transformation of a company's entire roadmap: the
ideation roadmap of new ideas and the brownfield roadmap of existing systems.

The talk opens on how fast customer projects now reach production, then on IT solutions delivery: the stages from plan to release run in series, held by funding cycles,
scarce experts, hand-offs and gated reviews (slide 3). Slide 4 defines an AI platform by the teams it serves and the parts it needs, and slide 5
shows Akka as that platform. The rest of the talk shows how Akka shortens each stage, with customer results. The close is the offer. Tyler's question below was the close until 2026-12-06, when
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
| IT solutions delivery: seven stages held by four constraints, then freed | 3 | 2 |
| What Akka is: what defines an AI platform, then the Akka platform | 4 and 5 | 4.5 |
| What modernization is: a legacy system specified, then rebuilt as a modern system | 6 | 1.5 |
| Akka Specify: the factory, inside it phase by phase, integration before access, why AI writes less, and conformance testing | 7 to 11 | 7 |
| Running the systems: the runtime, Akka Verify, what every idea and system costs, and lowering it | 12 to 15 | 7 |
| The close: every stage of IT solutions delivery automated, rebuilding instead of patching now that a re-platform costs under $10,000, Akka getting cheaper with every system, what is left to limit you, every idea gets its own factory, then the offer and the research on akka.io | 16 to 21 | 5 |

| What holds IT solutions delivery (slide 3) | The line under it on slide 16 |
|---|---|
| Funding cycles | A token budget per idea |
| Scarce experts | AI captures how systems work |
| Hand-offs | One pass through every stage |
| Gated reviews | Built to your policies |

Slide 16 returns to the road of slide 3, with Akka Specify under every stage. The eight challenges of the eighth
revision, and the slide that answered them, left the deck on 2026-12-12.

The talk runs about 30 minutes.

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
  96 hours), Coupang (over a million transactions a second), Manulife (an
  underwriting calculator rebuilt in four days; agents 30 to 50% faster), Capital One (a two-day batch became a 200-millisecond decision), Dojo
  (production in a few weeks), Verizon (1,600 to 12,000 orders a minute), the eighth-largest global bank (a prototype
  in one working day), CCS Medical (moved in two months), Global airline (a RAG chat application rewritten in 36 hours)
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
  The year line draws down faster and faster, and the rows and then 2027 arrive one at a time as the line reaches
  each: the wait from Years to Months is the longest, and each wait after it shortens by a growing margin, so Hours follows Days almost at once (Tyler, 2026-12-08). The 2027 line is then written out letter by letter
  from left to right, still speeding up, then a lit bulb appears at its end and the trailing rule draws
  out from it; the bulb glows softly and ideas leave it one after another along the rule for as long as the slide is
  up (Tyler, 2026-12-08).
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

**3. AI with Akka transforms IT solutions delivery.** (Headline and subtitle settled, Tyler, 2026-12-12; the slide
replaces "People, process, culture and technology slow every rollout.")
- Subtitle: IT can be freed from funding cycles, scarce experts, hand-offs and gated reviews.
- Shows: a road seen from high up that runs away from the viewer, with seven lanes: Plan, Budget, Allocate, Build,
  Test, Review and Release. Each stage is four white slabs and starts where the stage before it ended, so the stages step away
  into the distance to a yellow production line. Four named anchors stand beside the road, and a taut
  cable runs from each to what it holds. Funding cycles holds Budget. Scarce experts holds Allocate and Build. Gated
  reviews holds Review and Release. Hand-offs, at the left, holds the link between each pair of consecutive stages.
  On the second beat the cables draw back into their anchors, nearest first, and the anchors turn grey. Each stage
  slides down its lane, closes into one slab and turns yellow. The stages before Release come to rest side by side at the
  near edge, and Release keeps a longer tail that ends on the production line. The length of each stage is illustrative,
  and the slide carries no customer figure. `deck/lib/ix.js` draws the road for this slide and for slide 16. Tyler
  chose this treatment from three, 2026-12-12.
- Talk (drafts):
  1. "Time to production covers every stage of IT solutions delivery: plan, budget, allocate, build, test, review, and
     release. Each stage starts when the stage before it ends. Funding cycles set when the budget is approved. Scarce
     experts set when people are allocated, and how fast the build goes. A hand-off moves the work to a new owner at
     the end of every stage. Gated reviews set when a system passes review, and when it is released."
  2. "AI with Akka frees IT solutions delivery from those constraints. Every stage shortens, and the stages run at the
     same time. Release still takes the longest, because data migration and cutover keep calendar time. Your people
     see and control every decision AI makes."

### What Akka is

**4. To scale AI, a platform should serve every team.** (Headline: Tyler, 2026-12-15.)
- Shows: a map of an AI platform that names no Akka product. The roles stand across the top: Engineers, Analysts, AI
  transformation, Executives, Risk officers and Data scientists. Every role's pin ends at the AI SDLC band,
  which names the ways of working: No code, Low code, Pro code and Risk code. The band continues down the left side
  as the rail of its stations. Inside a cyan AI governance boundary sit the AI runtime, AI memory, AI knowledge and AI
  optimization. Under the frame, docks name what the company already runs, each with vendor marks above
  its name: Your tools, Systems of record, Your data, Third-party agents and Your models. The map sets in first. After the map has set in, the slide opens its parts in turn,
  each in place, and closes each again. The AI SDLC sends a
  shipment into production for each way of working, and a control stops at the governance boundary. The AI runtime
  starts work at an endpoint, a consumer or a timer, runs steps in sequence or in parallel, calls agents, and keeps
  the result in a view. Memory and knowledge open together. Optimization takes model calls from agents on the
  runtime and from agents that run elsewhere, counts them against a token budget, routes them to hosted models or
  to the company's own, and trains small models. Governance puts a sanitizer, a guardrail and a human in the loop
  on each call, then records traces, evaluations, verdicts, release gates and evidence. The last beat returns to the
  whole map. (Tyler, 2026-12-13 to 2026-12-15: a drawn architecture with parts placed by dependency; the AI SDLC is
  every role's interface; views, timers and consumers in the runtime; evaluations and release gates in governance;
  vendor marks above each dock's name.) The vendor marks are illustrative picks from the Simple Icons set: Claude,
  Cursor and GitHub Copilot; SAP, Salesforce and Oracle; Snowflake, PostgreSQL and MongoDB; Microsoft, LangChain and
  CrewAI; OpenAI, Anthropic and Google Gemini.
- Talk (drafts):
  1. "An AI platform is defined first by who uses it. Engineers, analysts and data scientists create with it. Risk
     officers secure what it does. Executives and the AI transformation team follow what it delivers. The platform
     also has to work with what the company already runs: its tools, its systems of record, its data, the agents it
     buys, and the models it prefers."
  2. "Every one of those people works through the AI software development lifecycle. It is their direct interface to
     the platform, in no code, low code, pro code, or risk code. What they build ships into production. The runtime
     keeps memory and reads knowledge, its agents call models through optimization, and governance surrounds all of
     it."
  3. "The lifecycle is the same for a person who creates and a person who secures. An idea or a control moves through
     nine stations, from discovery to ship, with the tools your teams already use. Systems ship into the runtime, and
     controls ship into governance."
  4. "Work reaches the runtime as a request at an endpoint, as an event at a consumer, or when a timer fires.
     Orchestration runs the work as steps, in sequence or in parallel, and the steps call agents. Views keep the
     results ready to query."
  5. "Memory keeps every session, the durable state of every agent, and the history of events. Knowledge gives the
     agents retrieval over your documents."
  6. "Optimization sits between the agents and the models. It takes model calls from agents on the runtime and from
     agents that run elsewhere, counts them against a token budget, and routes each call to a model the platform hosts
     or to a model you prefer. It also trains small models on your data."
  7. "Governance acts on every call that crosses the boundary. A sanitizer removes sensitive data, a guardrail checks
     the call, and a human approves it where the policy requires. Every call leaves a trace. Evaluations score it and
     the verdict is recorded. A release gate holds a release until its evaluations pass, and the evidence is kept."
  8. "An AI platform is these parts working together, used by every team and connected to what the company already
     runs."

**5. We provide a platform for scaling AI, efficiently.**
- Shows: the stack builds from the ground up, each solution lighting as it is spoken. Each card is at most two lines:
  Akka Specify, "Builds production systems with AI."; the Akka SDK lists its components in two columns (agents,
  workflows, entities, views, consumers, timed actions, endpoints); Akka Verify, "Applies AI controls to any system."; Akka Optimize, "Oversees and lowers token spend." Akka Specify takes ideas and existing systems in; the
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
     AI controls to any system. For cost, Akka Optimize shows the token spend of every factory and every system,
     and lowers it."
  2. "All of it runs inside your own environment: in your VPC on AWS, Azure, Google Cloud, Alibaba Cloud or
     T-Systems, or in your own data centre. Where data has to stay in one country, Akka runs as a sovereign cloud.
     For the most sensitive systems, it runs fully air-gapped, with no connection outside your network."

### What modernization produces

**6. Modernization replatforms and migrates legacy systems.** (Headline: Tyler, 2026-12-08.)
- Subtitle: Akka specifies what a system does, rebuilds it on a modern architecture, and then adds new features. (Tyler, 2026-12-08; the picture
  shows every original function carried across and new ones added.)
- Shows: three columns that end on one line, all on screen at the end. Left, "Your legacy system": one dark sealed
  block with a lock on its edge, holding five capabilities (Customers, Pricing, Billing, Payments, Reporting), dim
  and tied to one another by crossing lines. Middle, "Its specification": each capability lifts out of the block
  into its own ruled section, in order, and "Fraud agent" is added in yellow, labelled "New" under it
  (Tyler, 2026-12-08: the yellow alone did not say why). Right, "Your modern
  system", drawn as layered planes: an API plane for applications and AI agents on top, one service per capability
  with the same names (Fraud agent in yellow), each with its own data store on the plane beneath, an events plane
  with a dotted stream, and the yellow Akka runtime at the base reading "Scales per service", "Patched per
  service", "Failures contained". It builds in four beats: the legacy system; the five capabilities into the specification; their five services on
  the planes; then, after a short pause, Fraud agent joins the specification and gets its own service (Tyler,
  2026-12-08: build all the old things first, then go back and add the new). Chosen from five concepts by Tyler,
  2026-12-08 (design by Fable). Defines
  modernization before the talk shows how Akka Specify does it; slide 8's research backs the new functions, and
  slide 11's conformance testing backs "every original function".
- Sources (presenter brief, not on the slide): about 80% of US federal IT spending goes to operating and maintaining
  existing systems (GAO-19-471, GAO-25-107795); technical debt is 20 to 40% of the value of a technology estate
  (McKinsey, "Breaking technical debt's vicious cycle"); loosely coupled architecture correlates with delivery and
  recovery performance (DORA 2021, 2022); 84% of 945 CIOs and CTOs cancelled an AI pilot over legacy limits (GFT,
  2025, vendor survey); 89% of large businesses worry about legacy skills (Advanced, via TechRepublic).
- Talk:
  1. "A legacy system holds the capabilities your business runs on: customers, pricing, billing, payments, reporting.
     They are tied together inside one codebase, decades old, so a change to one is a change to all of them."
  2. "Akka starts by specifying what the system does. Each capability is lifted out and specified on its own, in
     plain language your team can read and confirm."
  3. "Then Akka builds the modern system from that specification, in layers. At the top, APIs that your applications
     and AI agents use. Under them, one service for each capability, each with its own data. The services talk over
     events, and everything stands on the Akka runtime, so each service scales and is patched on its own, and a
     failure stays contained."
  4. "Then we go back to the specification and add what the old system never had, such as a fraud agent. It is
     built the same way: one more service, with its own data, on the same runtime."

### Akka Specify

**7. Akka Specify builds production systems with AI.**
- Shows: "An idea" and "An existing system" on the left, each with its icon (deck/lib/icons.js: the unlit bulb of the
  ideation plain, and a server rack of three bays for an existing system; slide 5 uses the same pair), join into a wide Akka Specify box. Inside it a rail crosses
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

**8. Akka Specify discovers, plans, tests and ships every system.** (Headline, captions, labels and talk drafted,
2026-12-07.)
- Shows: the slide opens on slide 6's frame without its table: the inputs, the Akka Specify box with its rail and the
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

**9. Akka Specify starts building before access is granted.** (Headline drafted 2026-12-08; it replaces Tyler's "Akka
Specify can start a modernization without full access to the legacy system", since the slide is about integrations.)
- Subtitle: Stubs are used as dependencies until access to real systems is available. (Tyler's words, 2026-12-08.)
  (Tyler, 2026-12-08: the slide must say what a stub is and why it helps.)
- Shows: on the left, "Your new system", three services, each with an API port and its own data store. On the right,
  behind a dashed boundary, "Your environment", reading "Access pending", the four systems the new one integrates
  with: Core banking, CRM, Payments network, Data warehouse. In front of each sits its stub, a dashed box with the same
  port. On the first beat the new system connects to the four stubs, requests travel the connections, and each gets a
  green "Tested". On the second, access arrives one system at a time: the real system lights, its stub steps down and
  stays in view, the connection runs through to the real port, the tests run again, and a green "Real system" mark
  appears; the boundary then reads "Access granted". Below, a thin table: Resilience ("Akka adds its resilience around every connection."), Access ("Each
  connection works within the rights of the user and the environment."); the picture carries the stubs and the
  conformance tests (Tyler, 2026-12-08). Answers integration. "Stub" names a
  stand-in for an integrated system and "mock" only a screen design (Tyler, 2026-12-08). Design by Fable.
- Talk:
  1. "A new system has to work with the systems around it: core banking, a CRM, a payments network, a data warehouse.
     Access to them is granted slowly. Akka Specify builds a stub for each one: a stand-in with the same interface
     that answers as the real system would. The new system is built and tested against the stubs from the first
     day."
  2. "As access is granted, each connection moves from the stub to the real system through the same interface, and
     the same tests run against the real system. Akka adds its resilience around every connection, and each
     connection works within the rights that system grants to the user and the environment."

**10. AI writes less, and reviewers review less.**
- Shows: one picture in slide 5's perspective-plane style, with no subtitle. On top, a yellow-outlined plane carries
  the component architecture as an architect draws it: Endpoint, Workflow, Agent and Memory on the back row; View,
  Entity and Consumer on the front; the endpoint starts the workflow, which calls the agent with its memory and
  updates the entity, whose events build the view and reach the consumer, and the endpoint queries the view. Beside
  it, "What AI writes". Under it, nine quiet planes stacked downward, one per runtime requirement, each named on its
  edge (identity, durability, replication, failover, scaling, sharding, circuit breakers, caching, backpressure),
  beside them "What Akka provides". It builds top down: the component plane and its architecture first, then the
  nine planes one by one beneath it, then a request crosses the top plane only and the result rises at the right:
  the Global airline pseudo-logo, "RAG chat application" in the same bold face, "210K → 9K" and "lines of code in
  36 hours". Chosen from seven concepts by Tyler, 2026-12-08 (design by Fable): one thin layer you own, on a deep
  stack you do not; agents never call workflows.
- Talk:
  1. "Every system Akka Specify builds is composed from Akka components. An endpoint starts a workflow, the workflow
     calls an agent with its memory and updates an entity, and the entity's events build a view and reach a
     consumer. This is the layer AI writes, and the layer your team reviews."
  2. "Everything under it, Akka provides: identity, durability, replication, failover, scaling, sharding, circuit
     breakers, caching, and backpressure. AI writes none of it, and your team reviews none of it."
  3. "That is why AI writes less, and your reviewers review less. A global airline's RAG chat application went from
     210,000 lines of code to 9,000, and it was built in 36 hours."

**11. Every system passes conformance testing before it reaches production.**
- Subtitle: We use the original system to ensure conformity and to guarantee correctness.
- Shows: test cases feed the original system and the replacement in one continuous stream, and each pair of answers
  meets at a green comparison point. Beside it the conformance tests mark green one after another: Parity with the
  original, Integration tests, Evaluation runs and Adversarial red-teaming. A table fills with two columns, Same answer and
  Different, cause found: Manulife (underwriting calculator) 2,000 / 0, then the eighth-largest global bank (payments
  prototype, built in one working day) 99.4% / 0.6% (Tyler, 2026-12-07: the earlier Explained / Unexplained columns
  confused people). Answers production readiness, with the migration plan on
  slide 6, the migration plan's six stages on slide 7, and active-active on slide 11.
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

**12. Every system Akka builds is durable, resilient and kept current.**
- Shows: Region A on one cloud (solid yellow outline) and Region B on another cloud (solid like Region A, Tyler, 2026-12-08), each holding
  the same 208 places, about 180 filled with still grey shapes (circles, squares, triangles, hexagons, diamonds) in
  the same positions. A calm double helix joins them, labelled "Active-active". Every 2 seconds, alternating
  origin, one entity changes in one region: it turns yellow and grows, turns white, is deleted, or is added, under a
  yellow ring. Two rings pulse outward from it, and a large yellow point with a trail rides a strand through the
  helix, weaving up and down its curve, while the helix turns in the point's direction at a slower pace and rests
  between changes
  (Tyler, 2026-12-08); the point reaches the same entity in the other region 1.2 seconds later, which makes the same change under the same ring. Changes hold on both sides for
  9 seconds, then both return to grey together, so four or five identical ringed changes are always in view (Tyler,
  2026-12-08: one change at a time, so the mirroring reads). The changes alone carry the slide; there is no scan
  line (Tyler, 2026-12-08). Design by Fable. Below, a thin table: Resilience ("The runtime keeps every system durable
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

**13. Apply AI controls to any system.**
- Subtitle: Your system reaches production only when every decision can be observed, understood and controlled.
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
     and evaluations. Akka Verify injects every control into every system you run, agentic or not, the ones built with Akka and
     the ones you bought or built elsewhere, and checks each system again whenever it changes. Every conversation is
     kept in full, every run is traced step by step, and every control that fires records its verdict. That record
     is the evidence your auditors and regulators ask for. When your risk team adds a control, it reaches every
     system at once, without a software release, so a new system does not wait for its controls to be built."

**14. Akka Optimize shows what every idea and every system costs.**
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

**15. Akka Optimize then lowers the token spend.**
- Subtitle: It routes every task to the right model, and trains small models on your data for repetitive work.
- Shows: on the left, "Task plan", a block of 144 small task marks, feeding the yellow-outlined "Akka Optimize" node,
  with "Cost", "Performance" and "Accuracy" under it. On the first beat the tasks leave it on the live clock and sort
  between "Large model", "Mid-size model" and "Small model". On the second, the repetitive tasks in the plan turn
  yellow together, "Your model, trained on your data" appears, its training line fills, and that work moves to it.
  Under the picture, "Akka Optimize handles" Selection, Routing, Training, Inference and Management, each lighting in
  turn. On the third, the CCS Medical card rises: 90% lower latency, on half the GPUs, after the models moved to
  Akka Optimize from AdaptiveML. Tyler, 2026-12-08: two dimensions, routing each task
  in a plan of hundreds to the right model for cost, performance and accuracy, and training smaller models on your
  data for repetitive work, all handled by Akka Optimize. Design by Fable.
- Talk:
  1. "A plan for a single system can hold hundreds of tasks. Akka Optimize looks at each one and routes it to the model
     that suits it, weighing cost, performance and accuracy, so every task runs on the cheapest model that does it
     well."
  2. "For work that repeats, it goes further. Akka Optimize trains a smaller model on your own data and moves that work
     to it, a step at a time, within limits you set. Selection, routing, training, inference and management are all
     handled by Akka Optimize."
  3. "CCS Medical runs its models and its model training on Akka Optimize. We moved both over from AdaptiveML in two
     months, and the models now answer with 90% lower latency on half the GPUs."

**16. Akka automates every stage of IT solutions delivery.** (Headline settled, Tyler, 2026-12-12; the slide replaces
"Akka removes what slows every rollout.")
- Shows: the road of slide 3 again. The slide sets in as the picture slide 3 builds: the stages in series, held by
  the four constraints, with the production line at the far end. On the second beat a bracket draws under the
  stage names and "Akka Specify" rises under it. Every cable lets go at once and draws back to its anchor, and the
  constraints' names turn grey. One line rises under each name: Funding cycles, "A token budget per idea"; Scarce
  experts, "AI captures how systems work"; Hand-offs, "One pass through every stage"; Gated reviews, "Built to your
  policies". The stages slide forward, shorten and turn yellow, as on slide 3. The four lines are drafts.
- Talk (drafts):
  1. "Earlier I showed IT solutions delivery as seven stages in series, held by funding cycles, scarce experts,
     hand-offs and gated reviews."
  2. "Akka Specify automates every stage of IT solutions delivery, from plan to release. A system makes one pass
     through every stage, which removes the hand-offs between stages. Akka Optimize gives each idea a token budget, so
     an idea can start between funding cycles. AI captures how your systems work, so the build no longer depends on a
     few experts. Every system is built to your policies, and Akka Verify applies AI controls to any system. Every
     stage shortens, and the stages run at the same time. Release still takes the longest, because data migration and
     cutover keep calendar time."

**17. Rebuilding costs less than patching.**
- Shows: three columns, each under a hairline, with labels, figures and sentences on shared lines. Keeping a legacy
  system: "7x", counting up from 1x, over a strip of ticks, one tick a patch, that stand seven times closer together
  at the right end than at the left, then "as many vulnerabilities published in 2026 as in 2020. Each one is a patch
  to find, test and release." Rebuilding it: "<$10K" in yellow, "in tokens, on average, to re-platform an enterprise
  system." Token cost to pre-production: a thin table of six rebuilds, each cost in yellow: John Hancock, three
  mainframe systems, $18,000; Manulife, underwriting calculator, $4,700; Akka, loan-servicing system, $95; Redash,
  data dashboards, $244; Uptime Kuma, uptime monitoring, $171; OPAL, policy administration, $301. Redesigned 2026-12-15. The enterprise average of under $10,000 is Tyler's (2026-12-06; under $5,000
  for any system was withdrawn). The slide carries no source line (Tyler, 2026-12-08); the evidence for under
  $10,000 is the 65 open-source projects we rebuilt and the token spend of our largest AI customers, and for the
  vulnerabilities the CVE List as summed by Epoch AI.
- Talk:
  1. "With those constraints removed, the economics of modernization change. A few years ago a system took years to
     reach production. Now an enterprise re-platform takes hours, and on average it costs less than $10,000 in tokens.
     Meanwhile, AI is finding vulnerabilities faster than teams can patch them. More than seven times as many
     vulnerabilities have been published so far this year as in all of 2020. On average, attackers now exploit one a
     week before its patch is released. Every vulnerability in a system you keep is a patch your teams have to find,
     test and release, so keeping a legacy system costs more every year."
  2. "Rebuilding it takes hours and, on average, less than $10,000 in tokens. Each rebuilt system has a
     specification. AI works from that specification to patch the system and keep it current, so technical debt does
     not build up, and the system costs less to maintain than the one it replaced."

**18. Akka gets cheaper with every system.** (Tyler, 2026-12-08: simpler title and subtitle, a chart that explains
itself.)
- Subtitle: Every system operates on shared memory and compute. (Tyler's words, 2026-12-08.)
- Shows: on the left, one chart with no numbers: "Cost per system" up the side, "Systems on the runtime" along the
  bottom. A flat grey line, "Each system on its own", draws first, a dot for each of eight systems; then a yellow line,
  "On Akka", falls and flattens as the systems are added, and the gap between the two widens. No figure is shown,
  because none is measured. On the right, the proof: "Manulife Python → Akka", then "300%" higher concurrency and
  "93%" lower latency, then "0.02%" sales agent errors, from 3.1%, each counting. Answers token cost and the cost to run. Design by Fable.
- Talk:
  1. "Rebuilding is only the first saving. When each system runs on its own, it brings its own servers and memory, so
     the cost per system stays the same however many you run."
  2. "On Akka, every system shares one runtime. Capacity you pay for once serves every system, so the cost per system
     falls with each one you add."
  3. "And the systems themselves run better. Manulife rebuilt its Python systems on Akka, and they reached three
     hundred percent higher concurrency and ninety-three percent lower latency. Manulife's sales agent in Singapore
     went from three point one percent technical errors to two hundredths of a percent."

**19. Token budget and ideas are your only limits to innovation.** (Tyler's words, 2026-12-08; people do not "capture" ideas.)
- Subtitle: Every idea gets its own factory, and the time to production shrinks every year.
- Shows: the plain of slide 20 (website/demo/every-idea/lib/plain.js), seen by the same camera, sets the stage. It
  spreads out from the first idea to the horizon and five ideas take a name: Loan origination, Fraud monitoring,
  Claims processing, Payments ledger and Customer loyalty. Every idea is still unlit. The slide ends on the frame
  slide 20 opens on, so the dissolve between them changes only the words (Tyler, 2026-12-06: the two slides tie
  together). Tyler's idea, 2026-12-06; the wording is drafted.
- Talk, one beat:
  1. "So consider where this goes. If every idea gets its own software factory, and the time to production
     keeps shrinking at this rate, then what limits your innovation and the technical debt you retire is the ideas your
     people bring and your token budget. Every new system and every legacy rebuild starts as an idea. Your token budget
     decides how many of those ideas become systems at once."

**20. Continuous ideAItion for the enterprise.** (The vision statement, Tyler, 2026-12-08: a phrase, not a sentence, for
complex enterprises rather than "anyone, anywhere";
subtitle: "No idea waits, and no system grows old.")
- Shows: the closing picture of the IdeAItion commercial, drawn by the film's own plain
  (website/demo/every-idea/lib/plain.js). Each light bulb is one idea, and the horizon is the Akka runtime. The slide
  opens on the frame slide 19 ends on: the plain spread to the horizon, five ideas named and nothing lit. A white
  circle spreads over the ground and every idea lights white, its code
  written by AI. Each idea then gets its factory: a small building with a sawtooth roof and a chimney, outlined in the
  bulb's colour on the ground to its left, spreading out from the first idea (Tyler, 2026-12-06: the factory has to
  be seen). The runtime draws along the horizon, labelled "Akka runtime, since 2009", and a yellow line runs from
  every column of ideas to it. A yellow circle spreads and every idea turns yellow, in production.
  On the fourth beat it becomes continuous: a white ripple leaves the first idea every five seconds and crosses the
  plain, each idea flashing as it passes, rebuilt from its specification and kept current. The ripples never stop,
  so the picture stays alive behind the close. The subtitle sets in with them. (Tyler, 2026-12-06: tie the close back to the
  opening.) The camera holds still.
- Talk:
  1. "Put all of this together, and anyone in your company, anywhere, can start an idea, and AI writes its code."
  2. "Every idea gets its own software factory, and every system those factories build runs on the Akka runtime."
  3. "Every idea becomes a system in production."
  4. "And it does not stop. At the start I said that in 2027 modernization and ideation become continuous. Every idea
     gets its factory the moment someone has it. Every system is rebuilt from its specification whenever it
     needs to be, so nothing becomes legacy again. Akka is the platform for continuous ideAItion in the enterprise." (Drafted.)

**21. We can help you modernize any legacy system in under a week.**
- Shows: the offer as the headline. Under it, with no label (Tyler, 2026-12-08), the eight tiles from the akka.io home
  page rise in two columns of four, each a picture with its kind and title beside it, every title on one line: Akka ROI, 14 human-in-the-loop patterns for AI agents, 15 techniques to lower the cost of AI,
  We ported 65 OSS projects with AI, The economics of modernization with AI (in place of the agents-in-production guide, Tyler, 2026-12-08), Go slow to go fast, Fast, cheap agent
  decisions, and Modernizing with Akka Specify. Pictures in deck/research/, from the live home page. The two-year
  calendar and the 2028 question were cut on 2026-12-06 as too busy and too open-ended.
- Talk:
  1. "We can help you modernize any legacy system in under a week." (Tyler's words, 2026-12-06.)
  2. "The research behind what I have shown you is published on akka.io. Thank you."

## Facts settled (Tyler, 2026-12-05 and 2026-12-06)

- Manulife's Python systems rebuilt on Akka reached 300% higher concurrency (Tyler, from Manulife, 2026-12-08).
  Slide 18 has shown 93% lower latency since 2026-12-12, in place of 99.5% better latency, and Manulife's sales
  agent in Singapore at 0.02% technical errors, from 3.1%. The source of those two figures is not recorded here.
- Manulife and John Hancock may be named. The 96 hours runs from the start of the work to the first pre-production
  system.
- Token cost to pre-production on slide 17: Manulife's underwriting calculator, $4,700 (Tyler, 2026-12-12); the Akka
  loan-servicing rebuild, $94.84 for 168.2M tokens (economics article, note 2); Redash, 1,740M tokens, Uptime Kuma,
  1,219M tokens, and OPAL, 2,150M tokens, each at $0.14 per million tokens (economics article, model-usage table).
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
- No public source compares patching cost with rebuild cost, so slide 17 leaves the patching bill as the customer's own
  figure and keeps "can" in its headline.
- Air Canada, shown as "Global airline": a chat application built on retrieval-augmented generation was rewritten with Akka in 36 hours (Tyler, 2026-12-08); it
  went from 210,000 lines of code to 9,000, and its evals rose from 60% to 99% (Tyler, 2026-12-06).
- Dojo: college graduates with no prior enterprise experience modernized merchant onboarding and had it in production
  in a few weeks.
- CCS Medical is an Akka Optimize customer; its models and small-model training systems were migrated from AdaptiveML in
  2 months. Slide 15 has shown 90% lower latency on half the GPUs since 2026-12-12. The source of that figure is not
  recorded here.
- Manulife's Python-agent figures come from akka.io (2026-05-15). The ROI film's "99% drop in error rates" and "a global
  bank ported a payments mainframe in a few months" have no source and are left out.
- Token figures come from the economics article (`website/demo/economics-of-modernization/draft.md`, "A company can
  estimate the model usage of a rebuild before it starts"), at list prices read on 2026-11-25.

## How it is built

1. Each slide is one file in `deck/slides/`, a pure function of time; `deck/slides/index.js` sets the order.
2. Every beat is rendered to a still and checked before Tyler sees it. The deck opens from disk in Edge.
