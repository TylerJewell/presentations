# Your roadmap, accelerated: storyboard for the executive platform overview

Draft of 2026-12-05, fourth revision (the third is kept as `storyboard-v3.md`). Internal: it names customers, so it
lives in the gitignored `_internal/`, and the deck built from it stays out of the public repo. The talk track under each
slide is a draft in Tyler's voice for him to reword.

## The message

Akka accelerates the replatforming, modernization and AI-driven transformation of a company's entire roadmap: the
ideation roadmap of new ideas and the brownfield roadmap of existing systems. The talk opens on Tyler's question and
closes on its answer:

> What happens when you can compress your 2027 roadmap by 75% and pull forward your 2028 roadmap?

The 75% is Tyler's scenario. The customer results show single systems compressed further than that (96 hours to a
pre-production system for an 895-program mainframe system). The presenter sets the figure for each audience.

## The spine

Two pictures stay on the stage for the whole talk:

- **The estate:** the company's systems and ideas, drawn as a field of about 120 hairline squares and dots across the
  upper two-thirds of the stage.
- **The roadmap:** a strip along the bottom of the stage, 2026 to 2029, holding the company's projects as small cards,
  each one tied to a system or an idea in the estate above it.

Every action in the talk changes both. When a system is rebuilt, its square fills yellow and its card on the roadmap
moves earlier. When an idea ships, its dot becomes a square and its card moves earlier. By the close, the 2027 cards sit
in the first quarter of 2027, and the 2028 cards have moved into 2027.

## Parts of the talk

1. The question, and proof that it is already happening.
2. What changed: the cost of building collapsed, and the cost of keeping legacy rose.
3. Four decisions a company now makes differently.
4. Akka Specify, the factory that carries every idea and every legacy system from intent to production.
5. Akka as an agentic platform: the components every system is built from, and the runtime under them.
6. Akka Verify governs every AI system.
7. Akka Optimize keeps the AI economical.
8. What customers measured.
9. The answer to the question, and how a company starts.

## Format

- A keynote deck on the governance keynote's engine (`website/demo/talk/lib`, `website/demo/mock/lib`), loaded by
  relative path: click to advance, presenter view on the second screen with the talk track for each click, and the
  slide strip. The HTML presentation is the only deliverable; there is no PDF or print variant (Tyler, 2026-12-05).
- Two lengths from one deck: a 30-minute executive path and a 42-minute full path. The presenter view marks the slides
  each path skips.
- A customer filter: before each meeting the presenter sets which customer names may be shown. A name that is not
  cleared shows as the company's rank and industry.
- An appendix per executive (CFO, CISO, CIO, CRO and board) that the presenter jumps to when the question comes up.
- Leave-behind: later, a narrated film of the executive path.

## Design

The deck follows the akka.io language: pure black, one yellow `#FFCE4A`, Instrument Sans 700 tracked tight, the faint
48 px yellow dot grid, and hairlines.

### 1. One world, never a slide change

The estate and the roadmap never leave the stage. Slides compose over them; they dim to 25% under a headline and come
back to full when the story returns to them. The camera never moves; framing changes by dissolve only, and the elements
move. The first and last slides show the same estate and roadmap, before and after.

The estate's vocabulary:

- A legacy system is a grey hairline square, its age shown as a faint fill that thickens with years.
- A rebuilt system fills yellow from the bottom up when it conforms to the original.
- A new idea is a yellow dot in open space, the dot of the IdeAItion film, and grows into a square when it ships.
- The Akka runtime is a hairline floor under the estate, drawn across two regions.
- An agent is a small cyan dot; its call to a system is a dashed hairline with work moving along it.
- A control is a hairline ring around the system it governs.
- A model request is a short yellow stroke leaving a system toward a row of model labels at the top of the stage.

### 2. The proof card

Every customer result uses one layout: the customer's name as a wordmark in Instrument Sans 700 at 40 px (no logos
unless cleared), one measured figure at 240 px counting up once, one sentence of 30 px, and the source and date at 20 px
along the bottom edge. The card sits on the right third of the stage. When it appears, one square in the estate lights
and takes the customer's name, and that system's card on the roadmap moves earlier.

### 3. Numbers set as typography

A measured figure is the largest element on its slide, at 240 to 280 px in tabular figures, with a 26 px label naming
the measure and the source. One slide holds at most three figures. The main path has no charts with axes.

### 4. The product, pixel for pixel

Console screens are photographed at the exact size they are shown and placed pixel for pixel
(`website/demo/modernize-console/v5/capture/lib.mjs --native`), under a hairline lens with the rest dimmed to 40%.

### 5. Film inserts as moments

Short muted clips from the existing films, with Tyler speaking over them: the field of ideas (IdeAItion), the stations
and the parity run (modernize v5), the trace and the evidence store (Verify commercial), and the spend view (Every AI
dollar).

### 6. Restraint and plain speech

Headlines are complete sentences of 8 words or fewer, except the opening question, which is Tyler's. The main path
averages under 25 words on screen per slide. Every spoken line is something an executive would say about their own
company. Status colours appear only for status.

### 7. Motion with meaning

Things rise in, lines draw, numbers count, and work travels the connector being spoken about. Motion is slow and even,
and each beat holds still at its end.

## Storyboard

Slides marked **EX** are in the executive path.

### The question

**1. Title and greeting (0:30) EX**
- Visual: the estate fades up dim and grey; the roadmap strip draws in along the bottom, crowded with cards in 2027,
  2028 and 2029.
- Said: a personal greeting to the named executives, written per meeting.

**2. What happens when you compress 2027 by 75%? (1:00) EX**
- On screen, Tyler's question in full: "What happens when you can compress your 2027 roadmap by 75% and pull forward your
  2028 roadmap?"
- Visual: the 2027 cards on the roadmap slide together into the first quarter of 2027. The 2028 cards follow them into
  2027. The movement then reverses and the roadmap returns to today, so the question stays open.
- Said: "I want to start with a question for your own plan. What happens when you can compress your 2027 roadmap by 75%
  and pull your 2028 roadmap forward into next year? Everything I show you today is about how that happens, and the
  customers who are already doing it."

**3. A mainframe replacement reached pre-production in 96 hours. (1:30) EX**
- Visual: one dense grey block in the estate breaks into 895 tiny tiles (programs), 1,109 (copybooks) and 309 (jobs).
  The tiles stream into one square, which fills yellow and takes the name John Hancock; its card on the roadmap slides
  from 2028 into the first weeks of 2027. Three figures count up: 24 hours, 96 hours, 200 hours.
- Said: "This is already happening. John Hancock, part of Manulife, used Akka on its licensing and compensation system:
  a mainframe system of 895 COBOL programs, 1,109 copybooks and 309 batch jobs. A working replacement existed in about
  24 hours. Its first pre-production system was running 96 hours after the work began. People spent about 200 hours on
  it in total."

**4. Akka accelerates your ideation and brownfield roadmap. (1:00) EX**
- Visual: the grey squares (the brownfield roadmap) and the yellow idea dots (the ideation roadmap) both travel down
  onto the runtime floor and rise again as yellow squares, and both kinds of card move earlier on the roadmap. The canon
  sentence sets in under the headline at 34 px.
- Said: "Your roadmap has two halves: the new ideas you want to build, many of them with AI, and the existing systems
  you need to replatform or modernize. Akka accelerates both. Akka can turn any idea or any existing system into a
  system that is ready for production, and keeps it trustworthy once it runs. We provide a platform for scaling AI,
  efficiently."

### What changed

**5. Rebuilding now costs thousands of dollars in tokens. (1:30) EX**
- Visual: three figures. About $18,000: the tokens for John Hancock's three mainframe systems, rebuilt in a couple of
  weeks (Tyler, 2026-12-05).
  About $167: the median token cost of rebuilding a full open-source system of 9,000 to 63,000 lines, at Claude Sonnet
  5.5 list prices. 99.1%: the share of the 9.4 billion tokens across 65 open-source ports that were cache reads.
- Said: "Here is the part that surprises people most. John Hancock rebuilt three mainframe systems in a couple of
  weeks, and the tokens for all three cost about $18,000. Smaller systems cost hundreds of dollars. We rebuilt ten open-source
  systems in full, and the median token bill was about $170 at today's list prices. Almost every token is a cached
  read of the specification and the source, which providers charge at a tenth or less of the normal price."
- Source: the modernize film; akka.io/blog, September 2026; the economics article's pricing table (list prices read
  2026-11-25).

**6. You know the token bill before you start. (1:15)**
- Visual: the ten rebuilds as ten points across a band: systems from 8,898 to 63,053 lines, all between 0.49 and 2.15
  billion tokens. Then the console's runs and cost screen, with a run's forecast reaching its spending limit and
  pausing.
- Said: "The size of a system barely changes the token bill: the largest system we rebuilt used about the same tokens as
  one a seventh of its size. Each task runs on the model it needs, routine work on the lower-cost models and the hard
  reasoning on the most capable ones. Every run has a forecast and a spending limit, so the bill is known before the
  work starts and cannot run away."
- Source: the economics article, figures 15 and 27.

**7. A rebuild takes a few hundred hours of people's time. (1:00) EX**
- Visual: two figures. About 200 hours of people's time on John Hancock's mainframe system. 99.3 hours of agent time for
  65 open-source ports.
- Said: "With tokens that cheap, the real cost of a rebuild is people's time, and that has collapsed too: about 200
  hours for the John Hancock system. None of these figures includes data migration, cutover or switching the old system
  off, and those still take calendar time."

**8. Attackers now exploit flaws before the patch exists. (1:15)**
- Visual: a timeline of average days from disclosure to exploitation: 63, 44, 32, 5, then minus 7. A red-orange dot
  moves left across a hairline marked "patch". Under it: 92% of audited codebases contain components four or more years
  out of date.
- Said: "The cost of keeping old software is going the other way. In 2018 an attacker took about two months to exploit
  a published flaw. Mandiant now estimates the average at seven days before the patch is even released. And 92% of the
  codebases Black Duck audited this year carry components four or more years out of date."
- Source: Google Threat Intelligence, 2024-10-15; Mandiant M-Trends 2026; Black Duck OSSRA 2026 (vendor sample).

**9. Legacy systems slow down every project that touches them. (1:00)**
- Visual: four project cards (a new product, a regulatory change, an AI agent program, a security fix) move toward one
  grey square in the estate and stop in a queue in front of it; their dates slide later on the roadmap.
- Said: "Most of you have a list of projects that are late for the same reason. A new product, a new regulation, an AI
  program: each one needs a change to a system that is twenty or thirty years old. Few people still know that code,
  every change is risky, so the change takes months, and the project waits. That delay never shows up as a line in the
  budget, and it costs more than running the system."

### Four decisions

Each decision is one slide: the decision in the eyebrow (PATCH OR REBUILD), what changes in the headline, and a proof
card.

**10. Rebuilding can now cost less than patching. (1:30) EX**
- Visual: a two-row ledger in hairlines. Row one, "Rebuild, measured": tokens plus people's hours, from slides 5 and 7.
  Row two, "Patching and support, per year": left blank, with "your figure" in grey. Proof card: Coupang, a 20-year-old
  .NET application rebuilt with Akka in 6 months, matching the old system from the first day.
- Said: "You know what a system costs you each year to patch and support. We know what a rebuild costs. Put the two side
  by side and the decision is a number. Coupang made that decision about a twenty-year-old .NET application. They
  rebuilt it with Akka in six months, and it matched the old system from the first day. They then ran the two side by
  side for six months so their own teams could see that for themselves."

**11. Work planned for 2028 can ship in 2027. (1:15) EX**
- Visual: 2028 and 2029 cards slide left into 2027, and new cards appear that were never planned. Proof card: Dojo.
- Said: "When a rebuild takes days, your 2028 projects can be delivered in 2027, and the team that does them does not
  have to be your most senior one. At Dojo, college graduates with no prior enterprise experience modernized merchant
  onboarding and had it in production in a few weeks."

**12. Each retired system ends its obligations. (1:15)**
- Visual: lines for a licence, a lease, a support contract and an extended-support fee stop at a yellow retirement
  marker; one grey square goes dark. Proof card: Verizon.
- Said: "Every legacy system carries a licence, a lease, a support contract, and often an extended-support fee. All of
  them end the day the system is switched off. Verizon replaced a decade-old Oracle commerce platform and cut its total
  cost of ownership about in half."

**13. Rebuilt capabilities become services agents can call. (1:15) EX**
- Visual: cyan agent dots call a grey mainframe square and its peak-load line rises; one capability lifts out as a
  yellow service with HTTP, gRPC and MCP ports, and the agents' lines move to it. Proof card: Capital One.
- Said: "Your AI program wants agents that read from and act on your core systems. A rebuilt capability is a service any
  application or agent can call, under the same controls as everything else. Capital One turned a loan decision that ran
  as a two-day batch process into one that takes under 200 milliseconds."

### Akka Specify: the factory for every idea and every legacy system

**14. Every idea moves through the same nine stations. (1:30) EX**
- Visual: film insert from modernize v5: one idea's timeline in the console, then the nine stations drawn as a line
  across the stage: Discover, Specify, Clarify, Plan, Tasks, Implement, Review, Conform, Ship. Each station lights as it
  is named, with the record it hands to the next.
- Said: "Akka Specify is the factory. Every change, a new idea or the replacement of an old system, moves through the
  same nine stations. AI coding assistants do the work at each station, people check it, and each station hands a
  versioned record to the next. It runs inside the tools your engineers already use."

**15. Every idea in the company is in one portfolio. (1:00)**
- Visual: the console's Ideas screen, native capture: every idea, its owner, its station and its cost so far, under the
  lens.
- Said: "Every idea, new or brownfield, sits in one portfolio. You can see where each one is, who owns it, and what it
  has cost, and you decide which ones go forward."

**16. Discovery studies the existing system first. (1:15) EX**
- Visual: probes reach a grey system through its existing interfaces (files, batch jobs, the database, the API),
  cheapest first, and findings with their evidence collect beside it. Article figure 23.
- Said: "Before anything is written, discovery studies what exists. Probes examine the old system through the
  interfaces it already has, even when nobody left can explain the code, and every finding carries its evidence. A probe
  touches only a copy of the system set up for testing, and a person approves any new probe before it runs."

**17. Your people decide what the specification leaves open. (1:00)**
- Visual: the Clarify station: open questions turn into decisions, each with the name of the owner who made it.
- Said: "Where the specification leaves something open, the AI does not guess. It asks, and the owner decides. Every
  decision is recorded with the name of the person who made it."

**18. Plans pass your enterprise reviews before code exists. (1:15) EX**
- Visual: architecture, security, privacy and risk reviews appear as checks on the plan, then the plan breaks into
  tasks, each tagged with the model it will run on.
- Said: "Your architecture, security, privacy and risk standards are written once, as exit conditions, and every plan is
  checked against them before code exists. The plan then breaks into tasks, and each task runs on the model it needs."

**19. The original system guarantees the replacement is correct. (1:45) EX**
- Visual: film insert of the parity run turning green. Then three proof cards in turn: Manulife's underwriting
  calculator, 2,000 of 2,000 cases; the eighth-largest global bank's cheque-deposit system, rebuilt as a prototype in one
  working day at 99.4% parity; Coupang's six-month parallel run.
- Said: "We use the original system to ensure conformity and to guarantee correctness. Every build runs against the
  original, the migration tooling runs both systems side by side on the same inputs, and the replacement serves users
  only once it gives the same answers. Manulife's underwriting calculator matched on all 2,000 test cases. The
  eighth-largest global bank's cheque-deposit system was rebuilt in one working day at 99.4% parity, with every
  difference explained. Coupang's system matched the old one from the first day, and six months side by side gave its own teams confidence in that."

**20. A machine checks the definition of done. (1:15)**
- Visual: the console's conformance receipt, native capture; the lens moves from the READY_TO_SHIP verdict to the
  conditions met, the conditions open and the waivers with the person who granted each.
- Said: "At the end, a machine checks every exit condition, and the change ships with a receipt: what was verified, what
  remains open, and who granted any waiver. Your teams can tighten those conditions and cannot loosen them."

**21. Many systems move through the factory at once. (0:45)**
- Visual: dozens of ideas and systems move through the stations together, and their roadmap cards move earlier in a
  wave. Figure: 65 open-source projects ported in 99.3 hours of agent time.
- Said: "Because every system goes through the same factory, you run many at once. That is how a whole roadmap
  compresses."

### Akka, the agentic platform

**22. Every system is built from Akka's agentic components. (1:45) EX**
- Visual: one system assembles on the stage from its components, each labelled and each shown doing its job: an
  endpoint receives a request; a workflow orchestrates the steps; agents reason and call tools; entities hold durable
  state; views answer queries; timers schedule work; streams carry events. The rebuilt systems and new ideas in the
  estate are all built this way.
- Said: "Everything the factory builds is an agentic system on Akka. Workflows orchestrate the steps. Agents reason and
  call tools, with their memory kept durably. Entities hold the system's state, views answer its queries, and endpoints
  expose it over HTTP, gRPC and MCP. Each system is its own design, composed from these components."

**23. Agents call tools and other agents under one governance. (1:15)**
- Visual: cyan agents in the estate call rebuilt services as MCP tools and call each other agent to agent; every call is
  checked for identity and recorded.
- Said: "Every rebuilt capability can be offered to agents as a tool, and agents can work with other agents. Each call
  carries an identity and is recorded, so your agent program runs on your core systems under control."

**24. Every system inherits six nines of availability. (1:30) EX**
- Visual: the estate stands on the runtime floor across two regions; chips light along the floor (identity,
  durability, replication, failover, scaling, sharding, circuit breakers, caching, backpressure). One region goes dark in
  red-orange; traffic moves without a pause; three figures count up: 99.9999%, under one minute, zero bytes lost.
- Said: "Companies kept their mainframes because they do not go down. The rebuilt estate keeps that standard. The Akka
  runtime runs active-active across regions, recovers in under a minute, and loses no data. The availability is six
  nines, contractual, and backed by indemnities. The AI wrote none of that code. Every system inherits it from the
  runtime, which is why the AI has so much less to write."

**25. Systems scale without being redesigned. (1:30) EX**
- Visual: a load line rises under one yellow square while its state spreads across more nodes and the response-time
  line stays flat. Proof cards: Coupang, over 1 million transactions a second; Verizon, 1,600 to 12,000 orders a minute;
  Swiggy, P99 144 ms to 71 ms; Manulife's agents, 30% to 50% faster after moving from Python. The floor is relabelled in
  turn: your data centre, your cloud account, a sovereign cloud.
- Said: "The same runtime runs on a laptop and in production, so a system reaches production without being
  re-architected, and it scales by adding nodes. The Coupang system now handles more than a million transactions a
  second. Verizon went from 1,600 to 12,000 orders a minute. Swiggy halved its P99 latency. Manulife's agents ran 30 to
  50% faster when they moved from Python to Akka. And it all runs where you need it: your data centre, your cloud, or a
  sovereign cloud."

### Akka Verify governs every AI system

**26. Risk teams apply any control to any AI system. (1:15) EX**
- Visual: rings draw around the agents in the estate and around the AI working in the factory's stations.
- Said: "Akka Verify applies any control to any AI system and guarantees its enforcement. One governance covers the AI
  that builds your systems and every AI system they run. Your risk team changes a control without waiting for an
  engineering release."

**27. Every AI interaction is traced, end to end. (1:15) EX**
- Visual: film insert from the Verify commercial: one trace from an end user through an agent to its tools and models,
  ending in the evidence store.
- Said: "Akka Verify traces every AI interaction, from the end user through to the tools and the models, and keeps a
  tamper-resistant store of evidence for every control execution, for compliance, audit and legal holds."

**28. New risks are tested every week. (0:45)**
- Visual: a weekly strip: each week a new security issue or model configuration arrives, a test campaign runs, and the
  verdicts settle.
- Said: "At the pace AI is moving, there are new security issues and model configurations to test every week. Each one
  is tested against every AI system you run."

### Akka Optimize keeps the AI economical

**29. Each request goes to the best model for the task. (1:00) EX**
- Visual: film insert from Every AI dollar, ending on the spend view; model-request strokes sort to different models.
- Said: "Akka Optimize puts each request on the best model for the task and shows the spend for every use case, the
  factory's own runs included."

**30. Smaller models trained on your data handle routine work. (1:00)**
- Visual: strokes move from a frontier model to a smaller model labelled "trained on your data", and the spend falls.
  Proof card: CCS Medical.
- Said: "As the AI workload grows, routine requests move to smaller models trained on your own data. CCS Medical runs
  its models and its small-model training on Akka Optimize; we migrated both from AdaptiveML in three months."

### What customers measured

**31. Our customers measured these results. (1:30) EX**
- Visual: the estate lit, a customer name on each lit square, and a thin table over the right half:

  | Customer | What changed | Measure |
  |---|---|---|
  | John Hancock (Manulife) | Mainframe licensing and compensation system rebuilt | 96 hours to a pre-production system; about 200 people-hours |
  | Manulife | Underwriting calculator rebuilt | 2,000 of 2,000 cases matched |
  | Manulife | Python agents moved to Akka | 30% to 50% faster; up to 300% more concurrency |
  | Coupang | 20-year-old .NET application rebuilt | 6 months to build, matching from day one; over 1M transactions a second |
  | The eighth-largest global bank | Cheque-deposit system rebuilt as a prototype | One working day; 99.4% parity |
  | Dojo | Merchant onboarding modernized by college graduates | In production in a few weeks |
  | CCS Medical | Models and small-model training moved from AdaptiveML | 3 months |
  | Verizon | Oracle commerce platform replaced | 7.5x orders a minute; TCO about 50% lower |
  | Capital One | Batch loan decisions made real time | Two days to under 200 ms |
  | Swiggy | Prediction service | P99 144 ms to 71 ms |

- Said: Tyler speaks to the three rows closest to the audience's industry.

### The answer

**32. Your 2028 roadmap starts in 2027. (2:00) EX**
- Visual: the roadmap answers slide 2. The 2027 cards compress into the first quarter of 2027, the 2028 cards move into
  2027, and three consequences set in above the strip: products reach customers a year earlier; legacy costs end a year
  earlier; the 2027 budget funds work planned for 2028.
- Said: "So, back to the question. When your 2027 roadmap takes a quarter of the time, three things happen. The products
  and AI programs you planned reach your customers a year earlier. The licences, support contracts and risk of the
  systems you retire end a year earlier. And the budget you set for 2027 pays for work you had planned for 2028. The
  limit on what you deliver stops being engineering capacity, and becomes how fast you can decide."

**33. Returns show on the roadmap and the estate. (1:30) EX**
- Visual: two columns over the estate. "Roadmap compression": the projects planned for later years delivered this year.
  "Legacy liability reduction": the obligations ended by retirement. Below, the worked example: about $44,000 to rebuild
  a 300-MIPS mainframe application against about $975,000 a year to run it.
- Said: "We measure the return two ways. Roadmap compression: how many of the projects scheduled for 2028 and 2029 you
  deliver in 2027, and what that saves. Legacy liability reduction: the technical debt, the unsupported software, the
  mainframe, and the licences and support that end when each system is retired. For a typical mainframe application,
  the rebuild costs a few weeks of what the application costs to run."

### How a company starts

**34. One system and one week give your numbers. (1:00) EX**
- Visual: one grey square under the lens, labelled with the customer's chosen system; its roadmap card glows.
- Said: "Pick one system you depend on and cannot change without risk. For one week your engineers run Akka on it with
  ours beside them. We record the tokens and people's hours from the first day and compare them with what the system
  costs you to run and patch. At the end of the week you have your own numbers."

**35. Close (0:30) EX**
- Visual: the same estate and roadmap as slide 1, now lit and compressed; Tyler's question returns in grey above it.

The full path runs about 42 minutes. The executive path (EX) runs about 30 minutes; for a 20-minute slot, slides 7,
13, 16, 18 and 25 drop.

## Appendix, by executive

| Slide | For | Content |
|---|---|---|
| A1 | CFO | The token pricing table: ten rebuilds priced on six models, and why cache reads set the bill |
| A2 | CFO | Run-cost reduction after switch-off: 20% to 60%, vendor-reported |
| A3 | CFO | Forrester Total Economic Impact study of Akka (June 2021, commissioned by Lightbend): 139% ROI, payback under 6 months |
| A4 | CISO | The Cyber Resilience Act timeline: reporting from 2026-09-11, main obligations from 2027-12-11 |
| A5 | CISO | AI-found vulnerabilities: 5,087 disclosed across 680 projects, 629 patched (Anthropic, 2026-11-02) |
| A6 | CIO | The order of work and the parallel run (article figures 16 and 22) |
| A7 | CIO | Runtime detail: actor concurrency, durable sharded in-memory state, brokerless streaming, with the fact sheet's figures |
| A8 | CIO | Doctolib runs its messaging backend with two engineers at six nines; Judopay writes 50% less code |
| A9 | CRO, board | The policy floor: the organization's policy sets it, a project can tighten it and cannot loosen it |
| A10 | CRO, board | Where it runs: self-managed, BYOC, BYOK8s and sovereign cloud; certifications at trust.akka.io |
| A11 | All | Where the coding and modernization vendors stop, as their own pages state, dated |
| A12 | All | Objections and answers (`strategist-take.md` section 6) |

## Facts settled (Tyler, 2026-12-05)

- Manulife and John Hancock may be named. The 96 hours runs from the start of the work to the first pre-production
  system.
- Manulife's Akka Verify rollout is not mentioned. The Asian bank and the grocer are left out.
- The cheque-deposit prototype's bank is an opportunity and is never named; the deck calls it the eighth-largest global
  bank.
- Coupang rebuilt a 20-year-old .NET application with Akka in 6 months. It conformed to the old system from the start;
  the 6 months side by side were for building internal confidence that it conformed. It now handles over 1 million
  transactions a second.
- John Hancock's three mainframe systems were rebuilt in a couple of weeks for about $18,000 in tokens.
- Dojo: college graduates with no prior enterprise experience modernized merchant onboarding and had it in production
  in a few weeks.
- CCS Medical is an Akka Optimize customer; its models and small-model training systems were migrated from AdaptiveML in
  3 months.
- Manulife's Python-agent figures come from akka.io (2026-05-15). The ROI film's "99% drop in error rates" and "a global
  bank ported a payments mainframe in a few months" have no source and are left out.
- Token figures come from the economics article (`website/demo/economics-of-modernization/draft.md`, "A company can
  estimate the model usage of a rebuild before it starts"), at list prices read on 2026-11-25.

## How it is built

1. A sample treatment of the opening (slides 1 to 5) and one proof card (slide 10) for Tyler's review of the look.
2. Then the deck is built on the talk engine, with the estate, the roadmap and the proof card as shared modules, and
   the customer filter as one setting per meeting.
3. Console screens are captured natively and film inserts are cut from the existing masters.
4. Every beat is rendered to a still and checked before Tyler sees it. The deck opens from disk in Edge.
