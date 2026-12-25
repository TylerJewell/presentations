# The economics of modernization with AI: storyboard

Draft of 2026-11-25, second structure. Every headline, subtitle and line below is draft wording for Tyler to rewrite.

## The piece

- **Title:** The economics of modernization with AI
- **Subtitle:** The cost and time to replace a legacy system have fallen far enough to change how a company plans,
  funds and runs its systems.
- **Readers:** a CIO first, then the CFO and CEO the CIO shares it with.
- **Form:** a post on the Akka blog of 10,000 to 12,000 words, one animated figure per section, ported with
  `tools/blog-technical/port.py`. A companion technical post carries the mainframe access architecture in detail.
- **Outputs from one set of scenes:**
  - The blog post. `port.py` strips scripts from the post body, so each scene is rendered on the film renderer to a
    silent MP4 that plays `autoplay muted loop playsinline` with a poster frame, the form the human oversight patterns
    post uses. The poster is the scene's final frame, so print and a blocked video still show the figure.
  - Presentation mode, where PageDown steps one beat at a time on the talk deck engine, for Tyler to present.
  - A narrated cut on the film renderer, embedded at the top of the post.

## Sourcing

- Every figure carries a numbered footnote at the foot of its section. Each footnote names the source's class and
  the source itself:
  - **Public data:** publisher, title and date.
  - **Customer data:** the customer by rank and industry, never by name. The text says these figures are Akka's own
    record of the work.
  - **Akka programs:** the 65-port program and its published post, or the recorded walkthrough and its film.
- The savings analysis carries a note under its first figure: "These estimates are Akka's analysis of the most recent
  public data, customer data and Akka's own modernization programs. Each footnote names its source and date."
- Publicly checkable evidence leads each claim, and customer evidence follows it.
- No heading carries a percentage or a count. The article never announces that evidence is coming.
- Research notes behind the estimates are in `research/`, one file per cost dimension.

## The spine

The company's legacy estate is the plain of bulbs from the commercial. The article opens on the estate as it is and on
one system rebuilt in days. It then shows what the company can now plan and what it saves, the record behind the
cost, and how each step is done. It closes on the estate lit.

Each scene's headline is its section heading. Figures count up inside the drawings and never become a headline.

## What the picture means

The commercial's marks keep their meanings. This piece adds four.

| Mark | Meaning |
|---|---|
| A bulb lit white | An existing system |
| A bulb lit yellow | A system modernized and in production |
| A hairline across the ground | A station that every system's line crosses |
| A point of light on a line | Where that system is on its way to production |
| A short bar left at a station | The versioned record that station passed on |
| A person mark beside a waiting light | A decision a person has to sign |
| The band at the horizon | The Akka runtime, seen close |
| A line across the plain at a height | The cost at which modernizing a system pays for itself, drawn from the worked examples (new) |
| The roadmap strip above the horizon | The company's initiatives from 2026 to 2029, each a bar (new) |
| A stacked bar beside a system | The system's yearly run cost: capacity, licences, people (new) |
| A cost bar beside a line | The cost of modernizing that system: model usage, people's hours, the parallel run (new) |

## The look

The commercial's rules hold: sharp marks at full colour, hairlines for light, no glow, haze, blur or grain, and one
headline at a time in the black above the horizon. One drawing at a time, large. The camera changes scale three
times: the whole estate, one system's line, and a console screen. Console screens follow the film rules: the camera
holds still, framing changes by dissolve, and table screens are recorded at 1280×720 with spotlights and lenses. The
Akka Specify commands panel docks on the left through the technique scenes.

## Scenes

### A legacy system can now be rebuilt in days

1. **A company's legacy estate holds decades of business rules that nobody wrote down.**
   - The camera settles over the plain. Most bulbs are white. A handful are yellow.
   - One white bulb carries its counts: 895 COBOL programs, 1,109 copybooks, 309 jobs. The label names neither the
     system nor the customer.
   - Footnote: customer data, a Fortune Global 500 insurer's mainframe system.
2. **Rebuilding a system and checking it against the original now takes days, and its cost is model usage plus
   people's hours.**
   - A white bulb travels its line. The point of light reaches the release-ready station and waits there while
     parity is tested. It does not reach the horizon, which means production.
   - Its cost bar draws beside the line and resolves into its parts: model usage, people's hours, the parallel run.
   - Public evidence first: ten open-source systems fully rebuilt at a median of 8.5 hours of agent time each, 95.1
     hours in all (akka.io/blog/we-ported-65-oss-projects; `../roi/research/roi-1-specify.md:7, :20`). A recorded
     rebuild of a loan-servicing system used $94.84 of model usage across 15 runs and 168.2M tokens
     (`../modernize-console/storyboard.md:160`).
   - Customer evidence after it: the insurer's mainframe system reached an MVP in about 24 hours, with about 200
     hours of people's time in total.
   - Agent time is stated as agent time. People's hours are stated separately once logged.

### Modernization now fits in the annual plan

3. **The largest cost of a legacy system is the change the company cannot make to it.**
   - A white bulb turns opaque: no source, no one left who can explain it. A request to change it waits beside it
     while the initiatives that need the change stall on the roadmap strip.
   - Then the probes reach the same bulb from outside, through the interfaces it already has, and it opens into
     its specification.
   - Footnotes: in 2020, state unemployment insurance systems were 7 to about 50 years old and most states lacked
     staff with the expertise to change them (GAO-23-105478); federal COBOL systems depend on a dwindling number of
     people (GAO-25-107795); a bank's failed core platform migration in 2018 cost £330.2 million afterwards (TSB,
     2019-02-01). Sources in `worked-examples.md`, scene 3.

4. **Most of the portfolio is now worth modernizing.**
   - The threshold line hangs high over the plain. It falls to the level the worked examples in scenes 11 to 13 set,
     and the bulbs below it light one after another.
   - The caption says the portfolio is drawn and the threshold comes from the worked examples.
5. **Agent access to a legacy estate belongs inside a modernization plan.**
   - Agents connect to a white bulb and its run-cost bar grows: capacity charges rise with load, and the licence
     layer rises with them. With a plan beside it, capabilities leave one at a time and the bar shortens.
   - Text: Tyler's argument. Each new consumer adds load, support cost and licence cost, and widens what a later move
     has to change. The capacity-pricing mechanism is footnoted from `research/mainframe-run-cost.md`.
6. **Modernization moves from a multi-year program into the annual plan.**
   - The roadmap strip's long program bars fold into short projects running side by side. The 2028 initiatives that
     waited on legacy changes move into 2027.
   - Footnote: the duration of traditional programs, from `research/modernization-program-cost.md`.
7. **Program risk falls when each step is small, reversible and checked against the original.**
   - A line of short steps, each gaining a check against the original and a path back.
   - Footnotes: public-sector IT projects take 24% longer than planned and about 18% overrun cost by more than 25%
     (Flyvbjerg and Budzier); four of six completed federal modernization projects that expected savings have not
     met them (GAO-26-107737). The mechanism is in scene 19.
8. **The company's own teams maintain the modernized systems, and each system keeps its specification beside its
   code.**
   - A white bulb opens into its specification, decisions and tests. A later change runs through the same stations,
     so the modernized system does not drift back into an undocumented one.
   - Footnotes: legacy skills supply and maintenance share from `research/legacy-workforce-cost.md`; the settled
     positioning that the customer keeps the factory (`../../../akka-specify-modernization-positioning.md:18-21, :58-62`).
9. **Fewer internal platforms remain, and core services are reused across initiatives.**
   - Separate platform bands merge into one. One modernized capability feeds three initiatives' lines.
   - Open: no source yet. The section is cut if no source is found before the draft.

### The savings come from the legacy run cost, the program cost and the people who maintain both

10. **Savings come from capacity, licences, people and the program itself, less the cost of the parallel run.**
   - A legacy system's stacked run-cost bar beside a modernization cost bar. Each layer is named as the text reaches
     it.
   - Text, one paragraph per dimension, each with its footnoted estimate:
     - Capacity: the yearly cost of mainframe capacity per MIPS or MSU, and how it scales with peak load.
     - Licences: the monthly licence charges and the independent tools on the platform. A replacement measured in
       days lets a renewal be weighed against leaving.
     - People: wages and contractor rates for scarce legacy skills, and the share of budget spent maintaining
       existing systems.
     - The program: the traditional cost per line and duration, set against model usage plus people's hours.
     - The parallel run: both systems run until production traffic agrees, so the old run cost continues for a
       bounded period.
     - The platform fee: the text states that one exists. Its amount is not given, under the rule against prices in
       positioning copy.
   - The note on sourcing sits under this scene's first figure.
11. **A worked example: one 21,000-line service.**
    - Two bars: a traditional rewrite and a rebuild with Akka Specify, each split into its inputs.
    - Inputs and range in `worked-examples.md`, example 1: $389,000 to $778,000 for a traditional rewrite against
      $16,000 to $62,000 for the rebuild, 84% to 98% lower; 38% to 69% lower if people's hours are four times the
      assumption. The text shows the range and the inputs and never one point.
12. **A worked example: one mainframe application.**
    - The application's yearly run cost as stacked layers, then the modernization cost, then the month the savings
      pass the cost.
    - Inputs in `worked-examples.md`, example 2: a 300-MIPS application with 500,000 lines of COBOL and 3 people
      costs $645,000 to $2.1M a year to run. Its modernization costs $29,000 to $60,000 before the platform fee,
      using the insurer's measured 200 hours of people's time: about one week to one month of its run cost. The
      run cost falls by $129,000 to $1.25M a year after decommissioning, so the time to decommission, 8 to 18
      months, sets when the savings arrive.
13. **A worked example: a portfolio of legacy applications.**
    - GAO's 11 federal legacy systems drawn as bulbs with their combined run cost of $754 million a year, and the
      $151 million to $452 million a year that a 20% to 60% reduction removes. Then the share of the IT budget spent
      operating existing systems, about 80%, as the budget a lower modernization cost releases.
    - Source: `worked-examples.md`, example 3 (GAO-25-107795, 2025-07-17).
14. **Data migration and the cutover of stateful systems still take calendar time.**
    - The segmentation order: read-only capabilities first, rules-heavy capabilities with little state next,
      stateful capabilities last. The stateful bars stay longest on the roadmap strip.
    - Text: what the cost model leaves out, stated as fact. Data migration, cutover and decommissioning are outside
      the build cost.

### Akka has measured the cost on open-source systems and on customer systems

15. **The cost fell because the design space is fixed before code is generated and the runtime supplies the
    system's resilience.**
    - The factory line from the commercial: the specification, the components a system may be built from, and the
      runtime band with durability, replication, failover and scaling.
    - Source: `../../../_internal/positioning/2026-11-platform-narrative/the-argument.md:24-34`. The subject of every
      cost sentence is the platform, never the Akka SDK.
16. **Sixty-five open-source systems were ported, and ten were rebuilt in full.**
    - A grid of 65 ports filling; ten of them expand to full rebuilds.
    - Figures: 65 ports in 99.3 hours; ten full rebuilds in 95.1 hours, 280,837 source lines to 147,173; parity of
      15,282 of 15,308 cases, measured against cases the porting program chose.
    - Source: akka.io/blog/we-ported-65-oss-projects; `../roi/research/roi-1-specify.md:20-21`.
17. **A recorded rebuild of a loan-servicing system cost $94.84 in model usage.**
    - The console's Runs and cost screen with the figure under a lens, then the parity run's cases.
    - Figures: 15 runs, 168.2M tokens; the first conform run returned 18 met, 4 failed and 9 open of 31, and 28 met
      and 3 open after the fixes (`../modernize-console/storyboard.md:159-160`). The film is on akka.io/modernize.
18. **A Fortune Global 500 insurer rebuilt two separate systems.**
    - Two bulbs, drawn as separate pieces of work.
    - An underwriting calculator rebuilt from spreadsheets and a workflow platform: 2,000 of 2,000 cases matched,
      492,000 values.
    - A mainframe system: 895 COBOL programs, 1,109 copybooks, 309 jobs, an MVP in about 24 hours, and the parity
      result.
    - The text says the figures are Akka's record of the work and says who ran Akka Specify. No delivery wording.

### Each step is proven against the legacy system

19. **Each step is small, reversible, and checked against the system it replaces.**
    - Inputs are mirrored to the old and new systems. Users see the old system's outputs. The share served by the new
      system grows, and the old system dims into a recovery copy.
    - Text: observe, build, parallel run, canary, then retire the old system or keep it for recovery. The four ways
      to move load: repoint a queue alias, route by capability at a gateway, replace a job step with identical
      outputs, serve reads from replicated data.
20. **Probes reach a mainframe through its existing interfaces, cheapest first.**
    - The architecture view: the mainframe as one tall block holding CICS, IMS, Db2, MQ, the batch scheduler with its
      JCL jobs, and the 3270 terminal screens; the probe band; the discovery record and the new system on the Akka
      runtime. The access paths draw from left to right in order of preference, and the cost per interaction rises
      toward screen interpretation.
    - Each path takes its mark: passive, read or change. Writes in operation pass an approval and are audited.
    - Text: the six paths in order, the probe catalogue, probes written in any language, and the screen technique
      described without naming its author or product. The companion post carries each path in detail.
21. **Akka Specify builds the replacement from the system's observed behaviour, with the original as the answer
    key.**
    - The commands panel gathers `/akka:specify`, `/akka:plan`, `/akka:tasks`, `/akka:implement` and
      `/akka:conform`. A finding opens to its evidence, a person mark becomes a signed bar, and the parity run turns
      its cells green.
    - Figure: the catalogue of 1,210 exit conditions (`../../product-pages/specify.html:362`).
22. **The runtime carries the new system through the parallel run and after cutover.**
    - Two conflicting writes queue at one entity and post once. The runtime band shows replication and failover.
23. **The modernization runs under a budget, a spending limit and approvals.**
    - The Runs and cost screen, then the Cost by task grid under a lens. A forecast line reaches the spending limit
      and the run pauses until a person resumes it.
    - Source: `ai-console/docs/plans/ideas-ux/contract.md` and `docs/plans/specify-redesign/changes-page.md`.

### A company measures its modernization by reach, parity, legacy load and time to parity

24. **A company measures its modernization by reach, parity, legacy load and time to parity.**
    - The camera rises over the plain. Most bulbs are yellow.
    - The measures settle in the black above: the share of capabilities reachable through the platform, parity rate,
      mainframe load, and time to parity, as Tyler's note lists them. Cost per release-ready capability is proposed as
      a fifth.

## Companion technical post: mainframe access paths

Each path plays the same architecture in three states, named in the black above: **Observe** (discovery writes the
specification from the system's behaviour), **Compare** (the same input goes to both systems and the answers are
matched), and **Carry** (the access point moves live load to the new system).

- **Existing services and middleware are the first path.** The mainframe's transactions are already exposed as REST
  or SOAP services through an API layer. Observe: the traffic probe records requests and responses in a test
  environment, or imports production logs, and the service definitions give the inventory. Compare: the same request
  goes to both systems. Carry: a gateway routes each capability to the new system as it passes parity.
- **MQ request and reply is the second path.** A mainframe program reads a request queue and writes to the reply-to
  queue, and a correlation identifier pairs the two. Copybooks give each message's layout. Observe: the probe puts
  test requests on a test queue manager and reads the replies. Compare: the replies from both systems are matched by
  correlation identifier. Carry: the queue alias is repointed to the new system.
- **CICS and IMS transactions through their gateways are the third path.** The probe calls a CICS transaction
  through its transaction gateway, with the COMMAREA or channel the copybook describes, and an IMS transaction
  through IMS Connect. Observe: the probe submits inputs at the edge of each business rule and records each answer.
  Compare: the same inputs go to both systems. Carry: callers move to the new service one transaction at a time.
- **Database reads and change capture to a stream are the fourth path.** The schema probe reads the Db2 catalogue.
  Change capture streams every insert, update and delete, so each transaction's effect on stored data is recorded.
  Compare: after the same inputs, the new system's state is matched against the replicated state. Carry: reads are
  served by the new system from the replicated copies.
- **Files and batch jobs, with the file as the contract, are the fifth path.** A JCL job's steps read input datasets
  and write output datasets in layouts the copybooks define. Observe: the probe supplies input files, runs the job in
  a test environment and collects every output. Compare: outputs are matched record by record. Carry: one job step is
  replaced and its outputs stay identical. The insurer's mainframe port used this path.
- **Screen interpretation is the last path, used when no other exists.** The probe receives each 3270 screen with its
  field positions through the terminal protocol. A screen seen before is read from its field map with no model call.
  A model reads a new screen and chooses the next keystrokes, and that screen's map is kept. Each new screen needs a
  model call, so this path costs the most per interaction, and the share of screens a model must read falls as the
  maps accumulate.
- **Every probe declares what it does to the system it reaches.** Each path takes a mark: passive, read or change.
  Discovery runs against test copies. Production is observed only through imported logs, which keep status, header
  names, body shapes and hashes and drop bodies.

## Open items

- The insurer's mainframe parity result, due the week of 2026-11-23, before publication.
- Who ran Akka Specify on each insurer system, for scene 18.
- The research files in `research/` and the arithmetic in `worked-examples.md` are complete for scenes 3, 5, 7
  and 10 to 13. Snippet-only items flagged in the research files need a check against the source before publication: the
  IBM licence-charge wording, the BLS ECEC tables, and the OpenAI and Google price rows.
- The mainframe run-cost figures per MIPS are vendor-only, and the low end of the 20% to 60% reduction is a
  managed-services contract. A customer's own run cost would replace both.
- A source for scene 9, or the scene is cut.
- Tyler's approval of the fifth measure in scene 24.
- Engineering confirmation of the mainframe access architecture: the gateways for CICS and IMS, and how change
  capture is taken from Db2. The discovery design lists COBOL and RPG as gaps (`cli-discovery/docs/design-legacy-discovery.md:47`).
- The Fortune Global 500 rank, checked against the current list before publication.
- The insurer seeing the descriptors and figures before publication.
- `akka-specify-modernization-positioning.md:64-65` still says not to describe how discovery is done. Tyler's decision
  to show the technique supersedes it, and the file is his to update.
- The 65-ports post date: 2026-09-03 in one research file and 2026-08-26 in another. The live post decides.
