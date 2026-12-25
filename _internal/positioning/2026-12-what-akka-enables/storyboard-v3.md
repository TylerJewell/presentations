# What Akka enables: storyboard for the executive platform overview

Draft of 2026-12-05, third revision. Internal: it names customers, so it lives in the gitignored `_internal/`, and the
deck built from it stays out of the public repo. It tells the narrative in `memo.md` as a click-advanced keynote that
Tyler presents and speaks to. The talk track under each slide is a draft in Tyler's voice for him to reword.

Four of Tyler's decisions from the memo are open, and the storyboard assumes the memo's recommendation for each:

1. The opening sentence. The storyboard uses the candidate "Akka can turn any idea or any existing system into a system
   that is ready for production, and keeps it trustworthy once it runs."
2. "Transformation" does not appear.
3. Four decisions frame the first half of the talk: patch or rebuild, later or now, keep or retire, fence off or
   connect.
4. The one-week offer is said without a price.

## The spine

One company's software estate, followed from the first slide to the last. The audience watches the estate change: old
systems rebuilt, new ideas added, the estate running on the Akka runtime, agents connected, controls applied, and the
cost of every model request measured. Customer results appear where they prove the point being made, each one lighting
a system in the estate with the customer's name on it. By the close, the estate carries the names of the customers who
did each part of it.

The talk moves through five parts:

1. What changed, and the four decisions a company can now make differently.
2. The platform that carries the initiative: Akka Specify rebuilds the systems, the Akka runtime runs them, Akka Verify
   governs every AI system in the estate, and Akka Optimize makes the AI economical.
3. What customers measured.
4. What it returns, in roadmap compression and legacy liability reduction.
5. How a company starts.

## Format

- A keynote deck on the governance keynote's engine (`website/demo/talk/lib`, `website/demo/mock/lib`), loaded by
  relative path: click to advance, presenter view on the second screen with the talk track for each click, the slide
  strip, and a PDF of every hold as the backup.
- Two lengths from one deck: an 18-minute executive path and a 35-minute full path. The presenter view marks the
  slides each path skips.
- A customer filter. Before each meeting the presenter sets which customer names may be shown to that audience. A story
  whose name is not cleared shows the customer by rank and industry instead, from the same slide.
- An appendix per executive (CFO, CISO, CIO, CRO and board) that the presenter jumps to when the question comes up.
- Leave-behinds: the PDF with the names filtered for the audience, and later a narrated three-minute film of the
  executive path in Tyler's voice at 720p for phones.

## Design

The deck follows the akka.io language: pure black, one yellow `#FFCE4A`, Instrument Sans 700 tracked tight, the faint
48 px yellow dot grid, and hairlines. Seven devices make it a designed deck.

### 1. One world, never a slide change

The estate is a persistent layer that never leaves the stage. It is a field of about 120 systems drawn as hairline
squares, arranged in loose rows by business area, each with a small label in 20 px uppercase.

- A legacy system is a grey hairline square. Its age shows as a faint fill that thickens with years.
- A rebuilt system fills yellow from the bottom up when it conforms to the original.
- A new idea appears as a yellow dot in open space, the same dot as the IdeAItion film's field of ideas, and grows
  into a square when it ships.
- The Akka runtime is a hairline floor under the field, drawn across two regions. Rebuilt systems stand on it.
- An agent is a small cyan dot. Its call to a system is a dashed hairline with work moving along it.
- A control is a hairline ring drawn around the system it governs.
- Model requests are short yellow strokes leaving a system toward a row of model labels at the top of the stage.

Slides compose over the field. The field dims to 25% under a headline and comes back to full when the story returns
to it. The camera never moves; framing changes by dissolve only, and the elements move. The first and last slides
show the same field, so the audience sees the difference.

### 2. The proof card

Every customer result uses one layout, so the audience learns to read it once:

- the customer's name as a wordmark set in Instrument Sans 700 at 40 px (no logos unless the customer has cleared its
  logo), or the rank and industry when the name is not cleared for the audience;
- one measured figure at 240 px, counting up once;
- one sentence of 30 px saying what was measured;
- the source and its date at 20 px along the bottom edge.

When the card appears, one square in the estate lights and takes the customer's name. The card sits on the right
third of the stage, and the field stays visible on the left.

### 3. Numbers set as typography

A measured figure is the largest element on its slide, Instrument Sans 700 at 240 to 280 px in tabular figures, with
a 26 px label naming the measure and the source. One slide holds at most three figures. There are no charts with axes
in the main path; a comparison is two bars or a timeline, drawn as hairlines.

### 4. The product, pixel for pixel

Console screens are photographed at the exact size they are shown and placed pixel for pixel
(`website/demo/modernize-console/v5/capture/lib.mjs --native`). The part being spoken about sits under a lens: a sharp
hairline rectangle, with the rest of the screen dimmed to 40%. A zoom has its own photograph at that framing's scale.
Screens sit in a 1-pixel hairline frame with no device chrome.

### 5. Film inserts as moments

Five slides play 8 to 20 seconds cut from the existing films, muted, with Tyler speaking over them: the field of ideas
(IdeAItion), the parity run turning green (modernize v5), the trace from an end user to the models (Verify
commercial), the evidence store (Verify commercial), and the spend view (Every AI dollar). The insert fills the stage
and ends on a held frame that the next click dissolves from.

### 6. Restraint

- Every headline is a complete sentence of 8 words or fewer.
- The main path averages under 25 words on screen per slide. Tyler speaks the rest.
- Status colours appear only for status: red-orange for exploitation and failure, green for conformance, cyan for
  agents and live traffic.

### 7. Motion with meaning

Things rise in, lines draw, numbers count, and work travels the connector being spoken about. Motion is slow and
even, and each beat holds still at its end so the room can read it.

## Storyboard

Timings are for the full path. Slides marked **EX** are in the executive path.

### Opening

**1. Title and greeting (0:30) EX**
- Headline: the customer's name and the meeting's date, then "Akka".
- Visual: the estate field fades up, dim, all grey.
- Said: a personal greeting to the named executives and what we appreciate about working with them, written per
  meeting.

**2. A mainframe replacement reached pre-production in 96 hours. (1:30) EX**
- Visual: one dense grey block in the field breaks into 895 tiny tiles (programs), 1,109 (copybooks) and 309 (jobs).
  The tiles stream into a single square, which fills yellow and takes the name John Hancock. Three figures count up:
  24 hours, 96 hours, 200 hours.
- Said: "I want to start with something that happened this autumn. John Hancock, part of Manulife, used Akka on its
  licensing and compensation system: a mainframe system of 895 COBOL programs, 1,109 copybooks and 309 batch jobs. A
  working replacement existed in about 24 hours. Its first pre-production system was running 96 hours after the work
  began. People spent about 200 hours on it in total."
- Source: customer data (Tyler, 2026-11-25). Manulife and John Hancock may be named (Tyler, 2026-12-05).

**3. Akka turns ideas and existing systems into production systems. (1:00) EX**
- Visual: grey squares on the left and yellow idea dots on the right both travel down onto the runtime floor and rise
  again as yellow squares. The canon sentence sets in under the headline at 34 px.
- Said: "Akka can turn any idea or any existing system into a system that is ready for production, and keeps it
  trustworthy once it runs. We provide a platform for scaling AI, efficiently. For the next thirty minutes I want to
  show you what that lets a company decide differently, how the platform does it, and what our customers have
  measured."

### What changed

**4. A rebuild now costs model usage and people's hours. (1:30) EX**
- Visual: three measured figures. About 200 hours of people's time on the John Hancock system. $94.84 of model usage
  for a recorded loan-servicing rebuild. 65 open-source projects ported in 99.3 hours of agent time.
- Said: "The cost of building software has changed. A rebuild is now model usage plus a few hundred hours of people's
  time. We recorded one loan-servicing rebuild end to end, and the model usage was $94.84. We ported 65 open-source
  projects in 99.3 hours of agent time. None of these figures includes data migration, cutover or switching the old
  system off, and I will come back to those."
- Source: customer data; the modernize film; akka.io/blog, September 2026.

**5. Attackers now exploit flaws before the patch exists. (1:30)**
- Visual: a horizontal timeline of average days from disclosure to exploitation: 63, 44, 32, 5, then minus 7. A
  red-orange dot moves left across a vertical hairline marked "patch". Under it: 92% of audited codebases contain
  components four or more years out of date.
- Said: "The cost of keeping old software is going the other way. In 2018 an attacker took about two months to
  exploit a published flaw. Mandiant now estimates the average at seven days before the patch is released. And 92% of
  the codebases Black Duck audited this year carry components four or more years out of date."
- Source: Google Threat Intelligence, 2024-10-15; Mandiant M-Trends 2026; Black Duck OSSRA 2026 (vendor sample).

**6. Legacy systems slow down every project that touches them. (1:00)**
- Visual: four project cards (a new product, a regulatory change, an AI agent program, a security fix) move toward one
  grey square in the field and stop in a queue in front of it. A date under each card slides later.
- Said: "Most of you have a list of projects that are late for the same reason. A new product, a new regulation, an AI
  program: each one needs a change to a system that is twenty or thirty years old. Few people still know that code,
  every change is risky, so the change takes months, and the project waits. That delay never shows up as a line in the
  budget, and it costs more than running the system."

### The four decisions

Each decision is one slide. The decision is named in the eyebrow (PATCH OR REBUILD), the headline states what changes,
and a proof card shows a customer who made that decision.

**7. Patch or rebuild is now a priced decision. (1:45) EX**
- Visual: a two-row ledger in hairlines. Row one, "Rebuild, measured": model usage plus people's hours, from slide 4.
  Row two, "Patching and support, per year": left blank, with "your figure" in grey. Then the proof card: Coupang, a
  20-year-old .NET application rebuilt with Akka in 6 months, then run alongside the old system for 6 months until it
  conformed.
- Said: "The first decision is patch or rebuild. You know what a system costs you each year to patch and support. We
  know what a rebuild costs, because we have measured it. Put the two side by side for one of your systems and the
  answer is a number, not a judgement. Coupang made that decision about a twenty-year-old .NET application. They
  rebuilt it with Akka in six months, then ran it alongside the old system for another six months until it conformed."
- Source: Tyler, 2026-12-05.

**8. Work planned for 2028 can ship in 2027. (1:45) EX**
- Visual: the roadmap strip 2026 to 2029. Cards from 2028 and 2029 slide left into 2027, and new cards appear that were
  never planned. Article figure 7. Then the proof card: Dojo, college graduates with no prior enterprise experience
  modernized merchant onboarding and had it in production in a few weeks.
- Said: "The second decision is later or now. When a rebuild takes days, the projects you have scheduled for 2028 and
  2029 can be delivered in 2027, and the team that does it does not have to be your most senior one. At Dojo, college
  graduates with no prior enterprise experience modernized merchant onboarding and had it in production in a few
  weeks."
- Source: Tyler, 2026-12-05. Dojo cleared public use on 2026-07-27.

**9. Each retired system ends its obligations. (1:45) EX**
- Visual: horizontal lines for a licence, a lease, a support contract and an extended-support fee run right and stop at
  a vertical yellow retirement marker. In the field, one grey square goes dark. Article figure 9. Then the proof card:
  Verizon replaced a decade-old Oracle commerce platform, with total cost of ownership about 50% lower.
- Said: "The third decision is keep or retire. Every legacy system carries a licence, a lease, a support contract, and
  often an extended-support fee. All of them end on the day the system is switched off. Verizon replaced a
  decade-old Oracle commerce platform and cut its total cost of ownership about in half."
- Source: Verizon, akka.io/customer-stories/verizon (Akka-authored).

**10. Rebuilt capabilities become services agents can call. (1:45) EX**
- Visual: cyan agent dots call a grey mainframe square, and its peak-load line rises. Then one capability lifts out of
  the square as a yellow service with three ports (HTTP, gRPC, MCP), and the agents' dashed lines move to it. Article
  figures 5 and 8. Then the proof card: Capital One, a loan decision in 180 to 200 ms that had been a batch process of
  over two days.
- Said: "The fourth decision is fence off or connect. Your agent program wants to read from and act on your core
  systems. Agent traffic on a mainframe raises its peak load, and the licence bill follows the peak. A capability that
  has been rebuilt is a service that any application or agent can call, under the same controls as everything else.
  Capital One turned a loan decision that ran as a two-day batch process into a decision in under 200 milliseconds."
- Source: Capital One, akka.io/customer-stories/capital-one.

### The platform that carries the initiative

**11. Akka builds, runs, governs and optimizes the estate. (1:30) EX**
- Visual: the field holds still. Four hairline bands set in over it, top to bottom, each with its name and its approved
  one-line definition at 30 px:
  - Akka Specify: turns an idea or an existing system into a production-ready system, with every behaviour checked,
    against the original when there is one, and every enterprise review already passed.
  - The Akka runtime: guarantees the resilience and scalability of every system built on it.
  - Akka Verify: applies any control to any AI system and guarantees its enforcement.
  - Akka Optimize: puts each request on the best model for the task, including smaller models trained on your data.
- Said: "Four parts of the platform carry this. Akka Specify rebuilds the systems. The Akka runtime runs them, with
  guaranteed resilience and scale. Akka Verify governs every AI system in the estate, including the AI doing the
  rebuilding. And Akka Optimize keeps the AI economical. I'll take them in that order."
- Note: the Akka SDK's definition ("the component model for building agentic systems") sits in the runtime band if
  Tyler wants it named here.

### Akka Specify rebuilds the systems

**12. Akka builds for a runtime it already knows. (1:30) EX**
- Visual: three layers stack: the path from an idea to a specification; the pipeline that builds the system and checks
  it; the runtime. Article figures 20 and 21.
- Said: "Akka combines three things: the path from an idea to a specification, the pipeline that builds the system and
  checks it against that specification, and the runtime the system is built for. Because the runtime is known before
  any code is generated, the AI writes only the business behaviour. It writes less, and your reviewers review less."

**13. The original system guarantees the replacement is correct. (2:00) EX**
- Visual: film insert from the modernize v5 parity run, cases turning green. Then two proof cards: Manulife's
  underwriting calculator, 2,000 of 2,000 cases and 492,000 values matching the original; and the eighth-largest
  global bank's cheque-deposit system, rebuilt as a prototype in one working day with 99.4% parity.
- Said: "We use the original system to ensure conformity and to guarantee correctness. Every build runs against the
  original, and the replacement serves users only once it gives the same answers. Manulife's underwriting calculator,
  built in spreadsheets and a workflow platform, was rebuilt and matched the original on all 2,000 test cases, 492,000
  values. For the eighth-largest global bank, we rebuilt its cheque-deposit system as a prototype in one working day,
  at 99.4% parity, with every difference traced and explained."
- Source: customer data; the bank's prototype records (`website/demo/rbc/BRIEF.md`). The bank is never named; it is
  described only as the eighth-largest global bank (Tyler, 2026-12-05).

**14. A machine checks the definition of done. (1:30)**
- Visual: the console's conformance receipt, native capture. The lens moves from the READY_TO_SHIP verdict to the
  conditions met, the conditions open and the waivers, each with the person who granted it. Then many systems move
  through the stations at once (article figure 25).
- Said: "Your architecture, security and risk standards become exit conditions that a machine checks on every change.
  Your teams can tighten them and cannot loosen them. Each change ships with a receipt: what was verified, what remains
  open, and who granted any waiver. And because the process is the same for every system, many systems move through it
  at once."

### The Akka runtime runs the rebuilt estate

**15. Every rebuilt system inherits six nines of availability. (1:45) EX**
- Visual: the field stands on the runtime floor, drawn across two regions. Chips light along the floor in turn:
  identity, durability, replication, failover, scaling, sharding, circuit breakers, caching, backpressure. Then one
  region goes dark in red-orange. Traffic moves to the other region without a pause, and three figures count up:
  99.9999% availability, under one minute to recover, zero bytes of data lost.
- Said: "Companies kept their mainframes because they do not go down. The rebuilt estate keeps that standard. The Akka
  runtime runs active-active across regions, recovers in under a minute, and loses no data. The availability is six
  nines, contractual, and backed by indemnities. The AI wrote none of that code. Every rebuilt system inherits it from
  the runtime."
- Source: `_internal/akka-facts.md`.

**16. The rebuilt system scales without being redesigned. (2:00) EX**
- Visual: a load line rises under one yellow square while its state spreads across more nodes on the floor, and the
  response-time line stays flat. Then three proof cards in turn: Coupang, the rebuilt .NET application now handling
  over 1 million transactions a second; Verizon, 1,600 to 12,000 orders a minute and response time from 6 seconds to
  2.4; Swiggy, P99 latency from 144 ms to 71 ms at over 5,000 predictions a second.
- Said: "The same runtime runs on a laptop and in production, so a system reaches production without being
  re-architected, and it scales by adding nodes. The Coupang application I mentioned now handles more than a million
  transactions a second. Verizon went from 1,600 to 12,000 orders a minute and cut response time from six seconds to
  2.4. Swiggy halved its P99 latency, from 144 to 71 milliseconds, at more than 5,000 predictions a second."
- Source: Coupang, Tyler, 2026-12-05; Verizon, akka.io/customer-stories/verizon; Swiggy, Shrinath Agarwal, Swiggy
  engineering, 2024-02-29.

**17. AI agents run faster on the same runtime. (1:15)**
- Visual: proof card: Manulife moved its Python agents to Akka: 30% to 50% faster processing with the same prompts and
  accuracy, and up to 300% more concurrency. Then the floor is relabelled in turn: your data centre, your cloud account,
  a sovereign cloud.
- Said: "The agents in the estate run on the same runtime. When Manulife moved its Python-based agents to Akka,
  processing ran 30 to 50% faster with the same prompts and the same accuracy, with up to three times more
  concurrency. And all of it runs where you need it: your data centre, your cloud account, or a sovereign cloud."
- Source: akka.io, 2026-05-15 (Akka-authored, no Manulife speaker).

### Akka Verify governs every AI system in the estate

**18. Risk teams apply any control to any AI system. (1:30) EX**
- Visual: rings draw around the systems with agents, and around the agents doing the rebuild in the Specify band. A
  short column of regulations at the left feeds the rings; the count is recounted from the corpus on the day the deck
  is built.
- Said: "Akka Verify applies any control to any AI system and guarantees its enforcement. One governance covers the AI
  that rebuilds your estate and every AI system the estate runs afterwards. Your risk team changes a control without
  waiting for an engineering release."

**19. Every AI interaction is traced, end to end. (1:30) EX**
- Visual: film insert from the Verify commercial: one trace from an end user through an agent to its tools and models.
  It ends on the evidence store: each control execution written to a tamper-resistant record.
- Said: "Akka Verify traces every AI interaction, from the end user through to the tools and the models, and keeps a
  tamper-resistant store of evidence for every control execution. That record serves compliance, audit and legal
  holds."

**20. New risks are tested every week. (1:00)**
- Visual: a weekly calendar strip. Each week a new security issue or model configuration arrives, a test campaign runs
  against the estate's AI systems, and verdicts settle green, with one red-orange verdict that is fixed and turns
  green.
- Said: "At the pace AI is moving, there are new security issues and new model configurations to test every week. Each
  one is tested against every AI system in the estate, and the verdicts are kept as evidence."

### Akka Optimize makes the AI economical

**21. Each request goes to the best model for the task. (1:30) EX**
- Visual: film insert from Every AI dollar, ending on the spend view. Over the field, model-request strokes sort
  themselves to different model labels by task.
- Said: "Modernization and agents both run on model usage. Akka Optimize puts each request on the best model for the
  task and shows the spend for every use case, the rebuild runs included, against the budget you set."

**22. Smaller models trained on your data handle routine work. (1:00)**
- Visual: a share of the strokes moves from a frontier model label to a smaller model labelled "trained on your data",
  and the spend figure falls. Then the proof card: CCS Medical, its models and small-model training moved from
  AdaptiveML to Akka Optimize in 3 months.
- Said: "As the AI workload grows, routine requests move to smaller models trained on your own data, and the cost per
  request falls. CCS Medical runs its models and its small-model training on Akka Optimize. We migrated both from
  AdaptiveML in three months."
- Source: Tyler, 2026-12-05.

### What customers measured

**23. Our customers measured these results. (2:00) EX**
- Visual: the estate field, now lit, with a customer name on each lit square. A thin table rises over the right half,
  hairline rules between rows, one row per customer: the customer, what changed, the measure.

  | Customer | What changed | Measure |
  |---|---|---|
  | Manulife (John Hancock) | Mainframe licensing and compensation system rebuilt | 96 hours from the start of work to a pre-production system; about 200 people-hours |
  | Manulife | Underwriting calculator rebuilt | 2,000 of 2,000 cases matched |
  | Manulife | Python agents moved to Akka | 30% to 50% faster; up to 300% more concurrency |
  | The eighth-largest global bank | Cheque-deposit system rebuilt as a prototype | One working day; 99.4% parity |
  | Coupang | 20-year-old .NET application rebuilt | 6 months to build, 6 months run alongside the original; over 1M transactions a second |
  | Dojo | Merchant onboarding modernized by college graduates | In production in a few weeks |
  | CCS Medical | Models and small-model training moved from AdaptiveML | 3 months |
  | Verizon | Oracle commerce platform replaced | 7.5x orders a minute; TCO about 50% lower |
  | Capital One | Batch loan decisions made real time | Two days to under 200 ms |
  | Swiggy | Prediction service | P99 144 ms to 71 ms |

- Said: Tyler picks the three rows closest to this audience's industry and speaks to them. The rest stay on the
  screen.
- Note: the customer filter swaps names for rank
  and industry.

### What it returns

**24. Returns show on the roadmap and the estate. (1:45) EX**
- Visual: two columns over the field. Left, "Roadmap compression": the projects planned for later years delivered
  this year, with John Hancock's 96 hours and Dojo's few weeks as the examples. Right, "Legacy liability
  reduction": the obligations ended by retirement, with Verizon's halved total cost of
  ownership as the examples.
- Said: "We measure the return two ways. Roadmap compression: how many of the projects you have scheduled for 2028 and
  2029 you deliver in 2027, and what that saves. Legacy liability reduction: the technical debt, the unsupported
  software, the mainframe, and the licences and support contracts that end when each system is retired."

**25. A mainframe rebuild costs weeks of its run cost. (1:45)**
- Visual: worked example 2 from the economics article, set as two figures: about $44,000 to rebuild against about
  $975,000 a year to run. A timeline below shows savings starting at switch-off, 8 to 18 months after the start, and
  the rebuild cost recovered in under two months of savings after that.
- Said: "Here is the arithmetic for a typical mainframe application of 300 MIPS. The rebuild costs about $44,000 in
  model usage and people's time. The application costs about $975,000 a year to run. The savings start when the old
  platform is switched off, which takes 8 to 18 months, and after that the rebuild pays for itself in under two
  months. The platform fee, data migration and cutover are outside these figures."
- Source: `website/demo/economics-of-modernization/worked-examples.md` (vendor run-cost inputs; customer people-hours).

### How a company starts

**26. One system and one week give your numbers. (1:00) EX**
- Visual: the field, with one grey square under the lens, labelled with the customer's chosen system.
- Said: "Pick one system you depend on and cannot change without risk. For one week your engineers run Akka on it with
  ours beside them. We record people's hours and model usage from the first day, and compare them with what that system
  costs you to run and to patch. At the end of the week you have your own numbers."

**27. Close (0:30) EX**
- Visual: the same field as slide 1, now lit, standing on the runtime, ringed by controls, with model strokes moving
  and customer names on the lit squares. A candidate closing line from the vision notes, for Tyler to reword: "An
  enterprise's capacity to build is limited only by its capacity to decide."

The full path runs about 38 minutes. The executive path is slides 1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13, 15, 16, 18,
19, 21, 23, 24, 26 and 27, about 30 minutes as written; for an 18-minute slot, slides 4, 9, 12 and 19 drop and slide
23 is spoken in one minute.

## Appendix, by executive

| Slide | For | Content |
|---|---|---|
| A1 | CFO | Run-cost reduction after switch-off: 20% to 60%, vendor-reported |
| A2 | CFO | Forrester Total Economic Impact study of Akka (June 2021, commissioned by Lightbend): 139% ROI, payback under 6 months, five interviewed organizations, composite model |
| A3 | CISO | The Cyber Resilience Act timeline: reporting from 2026-09-11, main obligations from 2027-12-11 |
| A4 | CISO | AI-found vulnerabilities: 5,087 disclosed across 680 projects, 629 patched (Anthropic, 2026-11-02) |
| A5 | CIO | Probes through the interfaces a system already has, cheapest first (article figure 23) |
| A6 | CIO | The order of work and the parallel run (article figures 16 and 22) |
| A7 | CIO | Runtime detail: actor concurrency, durable sharded in-memory state, brokerless streaming, with the fact sheet's figures |
| A8 | CIO | Doctolib runs its whole messaging backend with two engineers at six nines; Judopay writes 50% less code (named engineers, akka.io) |
| A9 | CRO, board | The policy floor: the organization's policy sets it, a project can tighten it and cannot loosen it |
| A10 | CRO, board | Where it runs: self-managed, BYOC, BYOK8s and sovereign cloud; certifications at trust.akka.io |
| A11 | All | Where the coding and modernization vendors stop, as their own pages state, dated |
| A12 | All | Objections and answers (`strategist-take.md` section 6) |

## Facts settled

Every customer fact in the deck was settled with Tyler on 2026-12-05.

Settled on 2026-12-05 (Tyler):

- Manulife and John Hancock may be named. The 96 hours on the John Hancock mainframe system runs from the start of the
  work to its first pre-production system.
- Manulife's Akka Verify rollout is not mentioned.
- The Asian bank and the grocer are left out.
- The bank behind the cheque-deposit prototype is an opportunity and is never named. The deck calls it the
  eighth-largest global bank. The ROI film's "global bank ported a payments mainframe in a few months" has no source and
  is left out.
- Coupang rebuilt a 20-year-old .NET application with Akka in 6 months, ran it alongside the old system for 6 months
  to reach conformance, and now handles over 1 million transactions a second.
- Dojo: college graduates with no prior enterprise experience modernized merchant onboarding and had it in production
  in a few weeks. The earlier "5,000 onboardings a month" and "regulated AI system" are not used.
- CCS Medical is an Akka Optimize customer. Its models and small-model training systems were migrated from AdaptiveML
  in 3 months.
- Manulife's Python-agent figures come from akka.io (2026-05-15). The ROI film's "99% drop in error rates" has no source
  and is left out.

## How it is built

1. Five key frames are designed as stills first, for Tyler's approval of the look: slides 2, 9 (a decision with its
   proof card), 15, 23 and 27.
2. Then the deck is built on the talk engine, with the estate field and the proof card as shared modules every slide
   reads, and the customer filter as one setting per meeting.
3. The console screens are captured natively and the film inserts are cut from the existing masters.
4. Every beat is rendered and checked, and the PDF is the backup. The deck opens from disk in Edge.
