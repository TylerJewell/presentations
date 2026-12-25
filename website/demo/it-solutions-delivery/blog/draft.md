# The transformation of IT solutions delivery with AI

AI can free IT from funding cycles, scarce experts, hand-offs and gated reviews.

Tyler Jewell

## TL;DR

- AI with Akka transforms IT solutions delivery, the work of taking a system from an idea to production.
- A company plans a system, budgets for it, allocates people to it, builds it, tests it, reviews it and releases it,
  in that order. Funding cycles, scarce experts, hand-offs and gated reviews keep the stages in series.
- Agile, DevOps and cloud changed how code is built and deployed. AI coding tools helped developers write code faster, and reviewers had more code to check.
- Akka automates every stage of IT solutions delivery. An Akka customer project took 2 years to reach production in 2018, and
  customer projects in 2026 reached pre-production, a system that is built and tested, in 12 hours to 12 weeks.
- Modernization and the transformation of IT solutions delivery are the highest-impact, lowest-cost uses of AI now.
  The chief AI officer is responsible for the efficiency a company gets from AI and needs to champion this approach.

## AI with Akka transforms IT solutions delivery

AI with Akka transforms IT solutions delivery. IT solutions delivery is the work of taking a system from an idea to
production. A company plans the system, budgets for it, allocates people to it, builds it, tests it, reviews it and
releases it, in that order.

> **Figure 1** **AI with Akka transforms IT solutions delivery.**
> One road is drawn twice, with a lane for each stage from plan to release. In the first drawing the stages stand one
> after another into the distance, held in place by funding cycles, scarce experts, hand-offs and gated reviews, and
> production is a line at the far end. In the second drawing the stages stand side by side at the near edge, and the
> production line is just behind them.
> *Source: Akka.[@stagelengths]*

Every stage is work that a team does. Each stage starts when the stage before it has finished. Funding cycles, scarce
experts, hand-offs and gated reviews keep the stages in that order:

- **Funding cycles:** a company releases money for new systems once a year, one project at a time.
- **Scarce experts:** a few people know how each core system works, and every project that touches the system needs
  their time.
- **Hand-offs:** the work passes to a different team at the end of each stage.
- **Gated reviews:** the security, architecture and risk teams review a system after it has been built.

Akka automates every stage, so a system can go through all of them in hours. The build can start before the team has access to the existing systems.
Testing and the review teams' checks happen during the build. Release is the longest stage that remains, because data
migration and cutover still take calendar time.

A Fortune 500 telecommunications company took 2 years to put a commerce platform into production with Akka in 2018.
In 2026, Akka customer projects reached pre-production in 12 hours to 12 weeks.[@customers]

## Today a different team manages each stage of IT solutions delivery

> **Figure 2** **Each stage of IT solutions delivery has its own team.**
> *Source: Akka.*

The stages run in series because each stage uses what the stage before it produced. The budget is set from the plan.
People and vendors are engaged once the money is released. The build starts when the people, the access and the
requirements are in place, and the review teams examine a finished system.

Bain puts writing and testing code at about 25% to 35% of the time from an initial idea to a product launch.[@bain]
Everything else takes the other 65% to 75%.

Procurement alone takes months. Gartner surveyed 1,120 executives, and at least
48% said their buying cycle for technology averaged about six to seven months.[@buying]

Plans and budgets are based on estimates made before any work starts. Flyvbjerg and Budzier studied 1,471 IT
projects. The average cost overrun was 27%, and one project in six overran its cost by 200% on average and its
schedule by almost 70%.[@flyvbjerg]

MuleSoft surveyed 1,050 enterprise IT leaders. The share of their projects not delivered on time rose from 26% in 2023
to 29% in 2024.[@mulesoft]

Reviews by people outside the team slow delivery. DORA, a Google Cloud research program on software delivery, found that a "heavyweight" change process run by people outside the team lowers software delivery performance. DORA found no
evidence that a more formal external review was associated with fewer failed changes.[@dorachange]

For the largest systems the whole cycle takes years. Bain puts the average time to implement a new core banking system
and launch products on it at 4.7 years.[@corebanking]

## Agile, DevOps and cloud changed how teams build and deploy code

Agile made teams deliver code in short iterations. DevOps automated the path from a commit to a deployment. Cloud made
servers available on demand. Planning and budgeting work the way they did before.

> **Figure 3** **Agile, DevOps, cloud and AI coding tools changed how code is built, tested and deployed.**
> *Sources: DORA, note @dora; Forrester, note @forrester; Faros AI, note @faros.*

DORA defines change lead time as "the amount of time it takes for a change to go from committed to version control to
deployed in production".[@dora] That clock starts when code is committed. Planning, budgeting and staffing all happen before then.

Forrester described water-Scrum-fall in 2011: a company plans the project up front, builds it in Scrum iterations and
releases it on a controlled, infrequent cycle.[@forrester]

## AI coding tools helped developers write code faster, and reviewers had more code to check

AI coding tools helped developers write code faster, and reviewers had more code to check. Faros AI analyzed telemetry from more
than 10,000 developers on 1,255 teams in 2025.

A pull request is a set of code changes that a developer submits for review. Developers on teams with high AI adoption
completed 21% more tasks and merged 98% more pull requests, and the time their pull requests spent in review rose
91%.[@faros]

> **Figure 4** **Teams with high AI adoption merged more pull requests and spent longer in review.**
> *Source: Faros AI, note @faros. Each bar is the change on teams with high AI adoption.*

The gains for individual teams did not show up in company results. Faros found "no significant correlation between AI adoption and
improvements at the company level".[@faros] The 2025 DORA report surveyed nearly 5,000 technology professionals. The
report found that AI adoption has a positive relationship with software delivery throughput and "a negative
relationship with software delivery stability".[@dora2025]

Accenture wrote in July 2026: "AI sped up execution, not delivery."[@accenture] AI coding tools only help with the build. Their code still has to go through testing, review and release, and those teams now have more of it to handle.

## The chief AI officer is responsible for the efficiency a company gets from AI

The chief AI officer is responsible for the efficiency a company gets from AI. A chief AI officer is the executive in
charge of a company's AI strategy and what it delivers. IBM's 2026 study of the role found that the
outcomes chief AI officers are accountable for "often depend on decisions made by others".[@ibm]

Companies are spending more on AI each year. BCG surveyed nearly 2,400 executives for its AI Radar 2026. Their
companies expect to double AI spending in 2026, from 0.8% to about 1.7% of revenues.[@bcgradar]

Few companies have seen a large return so far. Gartner surveyed 2,002 CIOs and technology executives in 2026, and 13% of
CIOs said their organization had realized significant or transformational value from AI.[@gartner] In CIO.com's 2026
State of the CIO survey, 19% of respondents said their AI initiatives had met or exceeded business goals.[@cio] BCG
found that 5% of the 1,250 companies in its 2025 study generate measurable value from AI at scale.[@bcgtech]

> **Figure 5** **Surveys of executives find that few companies have realized large value from AI.**
> *Sources: Gartner, note @gartner; CIO.com, note @cio; BCG, note @bcgtech.*

Few chief AI officers make the final decision on AI investment. Verdantix
interviewed 306 senior leaders responsible for corporate AI strategy in 2026. The CEO is the final decision-maker for
major AI investments at 40% of their organizations, the CIO or head of IT at 23%, and the chief AI officer at
4%.[@verdantix] IBM found that 18% of the chief AI officers it surveyed have full control over AI investment
decisions.[@ibm]

> **Figure 6** **The CEO or the CIO makes the final decision on major AI investments at most organizations surveyed.**
> *Source: Verdantix, note @verdantix. Verdantix reports no share for any other role.*

At most organizations the CEO or the CIO approves the money for AI. A chief AI officer gets that approval by choosing uses of AI whose return they can measure.

## Modernization and the transformation of IT solutions delivery are the highest-impact, lowest-cost uses of AI now

Modernization and the transformation of IT solutions delivery are the highest-impact, lowest-cost uses of AI available
to a company now.

Existing systems take most of the IT budget at US federal agencies. The US Government Accountability Office reports
that agencies spend about 80% of their IT funds on operating and maintaining existing systems.[@gao] Every old system a company replaces and shuts down frees money for new work.

The technology function is a growing source of the value companies get from AI. BCG's 2025 study found that the
technology function produced 13% of that value, up from 7% a year earlier. BCG names legacy technology modernization
as an emerging source of value.[@bcgtech]

Faster delivery helps every system a company builds, because every new system goes through the same stages.

The cost is low because AI keeps getting cheaper. A token is the unit of text a model reads and
writes, and providers charge by the million tokens.

Andreessen Horowitz compared the cheapest model that reached one benchmark score in November 2021 and in November
2024. The price fell from $60 to $0.06 per million tokens, a tenfold fall each year.[@a16z] Epoch AI measured the cost
of a given level of AI performance on five benchmarks and found a fall of about 47% a quarter since 2023.[@epoch]

> **Figure 7** **The price of a fixed level of AI capability has fallen about tenfold a year.**
> The price per million tokens of the cheapest model that reaches one benchmark score fell from $60 in November 2021
> to $0.06 in November 2024, drawn as a straight line on a log axis.
> *Sources: Andreessen Horowitz, note @a16z; Epoch AI, note @epoch.*

We rebuilt ten open-source systems in full with Akka Specify, and each rebuild used between 0.49 billion and 2.15
billion tokens.[@economics] The section
["A company can estimate the model usage of a rebuild before it starts"](https://akka.io/blog/the-economics-of-modernization-with-ai#a-company-can-estimate-the-model-usage-of-a-rebuild-before-it-starts)
in "The economics of modernization with AI" prices those rebuilds at each provider's list prices. A worked example in
the same article puts the modernization of one mainframe application at about $44,000 in model usage and people's
hours, against $975,000 a year to operate the original.[@economics]

A company can measure the return on a modernization before it funds the migration. The original system has a known
run cost, and the rebuild has a metered token cost. Running the same test cases through both systems
shows whether the replacement gives the same answers.

The chief AI officer needs to champion this approach for IT to get the most from AI. Each stage of IT solutions
delivery has a different owner. If AI only speeds up the build, planning, budgeting, staffing and review stay as slow as they were.

## Akka automates every stage of IT solutions delivery

Akka automates every stage of IT solutions delivery, from plan to release.

Akka Specify is the solution within the Akka Agentic AI Platform that builds and modernizes software. Akka Specify
takes an idea or an existing system through a fixed sequence of steps. Akka Specify studies the request or the system,
writes a specification, builds the software, tests it and checks it against the company's rules. Engineers run Akka Specify
from the coding tools they already use, and business owners answer its questions in the Akka console.

Akka Optimize and Akka Verify are solutions within the same platform. Akka Optimize records what AI costs and enforces
budgets. Akka Verify applies controls inside running AI systems. Every system that Akka Specify builds runs on
the Akka runtime, which supplies durability, replication, failover and scaling.

> **Figure 8** **Each stage of IT solutions delivery changes with AI and Akka.**
> *Source: Akka.*

### Plan: a planning committee can choose from systems already built, with their cost known

A planning committee selects projects from estimates of cost and benefit. With Akka Specify, a team can start an idea
before it is a funded project. Akka Specify researches the idea, writes its
specification and builds it. The committee can then select from built systems, and each one carries the tokens and the
hours it took to build.[@planbudget]

### Budget: each idea gets its own token budget, with an owner, a forecast and limits

A token budget caps how much AI model usage one idea can use. Akka Optimize records what each idea costs in
tokens at every step. Every budget has an owner, a forecast and thresholds, and at each threshold Akka Optimize
notifies the owner, reroutes the work to another model or blocks it.

The CFO still sets the total budget. A token budget covers model usage, and people's hours, data migration and the
parallel run are budgeted as they are now.

### Allocate: the build starts while access is being granted

A team needs access to every system the new one connects to, and each system's owner grants access on its own
schedule. Akka Specify builds a stub for each connection, a stand-in that answers the way the existing system answers.
Testing starts against the stubs, and each connection moves to the existing system when its access arrives.

AI also does work that used to need scarce experts. Akka Specify records how an existing system behaves through the
interfaces the system already has, so the work depends less on the few people who know the system. College graduates
and product managers built Dojo's merchant onboarding system, and it reached production in 3 months.[@customers]

### Build: AI builds each system from a fixed set of parts

Akka Specify generates code only from the components of the Akka SDK: agents, workflows, entities, views, consumers,
timers and endpoints. The set of components is fixed before any code is generated. The Akka runtime supplies
durability, replication, failover and scaling, so the code AI writes is only the business logic.

We rewrote 65 open-source projects with Akka Specify in 99.3 hours of agent time. Ten were rebuilt in full, from
280,837 lines of source to 147,173 lines.[@ports] The section
["What we have measured"](https://akka.io/blog/the-economics-of-modernization-with-ai#what-we-have-measured) in the
economics article reports the tokens, the lines and the test results of each program.

### Test: every test case runs through the original system and the replacement

An exit condition is a condition a release must meet or an outcome it must never produce. A company chooses its exit
conditions from a catalog of 1,210 before the build starts.[@catalog] In a modernization, every test case is submitted
to the original system and to the replacement, and the two answers are compared.

A Fortune Global 500 insurer's underwriting calculator matched the original on all 2,000 test cases.[@insurer] The
ten open-source rebuilds gave the same answers as the originals on 15,282 of 15,308 cases.[@ports]

### Review: review teams write their rules once, and every system is checked against them as it is built

Each rule the review teams write is an exit condition. Company rules apply to every project, and a project can add stricter ones. Akka Specify checks every build against the rules in scope and returns a verdict of
ready or not ready. Each release records the rules it met and any rule a person waived.

In a GitLab survey of 3,266 DevSecOps professionals, 76% said more compliance issues are discovered after deployment
than during development.[@gitlab] A rule that is checked during the build finds the issue during development.

Every system is composed from the same components on the same runtime. An architecture team can review the runtime
once and apply that review to each new system. Akka Verify applies controls inside running AI systems and records each
verdict, so the rules keep applying after release.

### Release: the system moves over one piece at a time, and each step can be undone

A traditional release moves a whole system in one cutover. Akka Specify writes a migration plan that moves one
capability at a time and names the cutover and the rollback for each step. Read-only capabilities move first, and
parts that hold a lot of data move last.

Akka Specify plans the migration, and the company's own teams carry out each step on their change calendar. Data
migration and the cutover of a system with a lot of state still take calendar time. The section
["Data migration and cutover still take calendar time"](https://akka.io/blog/the-economics-of-modernization-with-ai#data-migration-and-cutover-still-take-calendar-time)
in the economics article describes the order of the move.

## Akka customer projects took years in 2018 and hours in 2026

Akka customer projects took years in 2018 and hours in 2026.[@customers]

> **Figure 9** **The time from the start of an Akka customer project to a tested system fell from years to hours.**
> Nine Akka customer projects are plotted on a log axis of time. Four reached production: 2 years in 2018, 1.5 years
> in 2021, 9 months in 2024 and 3 months in 2025. Five reached pre-production in 2026: 12 weeks, 4 days, 3 days, 36
> hours and 12 hours.
> *Source: customer data, note @customers. Customers other than Coupang and Dojo are described by rank and industry.*

The projects from 2018 to 2025 are measured to production:

- A Fortune 500 telecommunications company put a commerce platform into production in 2 years, in 2018.
- A food delivery company put an AI routing system into production in 1.5 years, in 2021.
- Coupang rebuilt a 20-year-old .NET application in 6 months and had it in production at 9 months, in 2024. The system
  handles more than 1 million transactions a second.
- Dojo had its merchant onboarding system in production in 3 months, in 2025.

The 2026 projects are measured to pre-production, a system that is built and tested:[@preprod]

- A top-5 North American bank rewrote a payments system in 12 weeks.
- A Fortune Global 500 insurer rebuilt its underwriting calculator in 4 days, its licensing and compensation mainframe
  system in 3 days and an illustration system in 12 hours.
- A major airline built a chat application with more than 100,000 rules in 36 hours.

Senior engineers built the systems of 2018 and 2021. College graduates and product managers built Dojo's system and
the insurer's mainframe system.

## People still choose which ideas to build and how much to spend

People still choose which ideas to build and how much to spend, and data migration still takes calendar time.

> **Figure 10** **The decisions about each system stay with people.**
> *Source: Akka.*

Akka gives each decision-maker the facts they need: the built system, its measured cost, its test results and the rules
it met. The people who made each decision before still make it.

Data migration and cutover follow the calendar of the business: month ends, batch windows and regulatory reporting
dates.

## A company measures IT solutions delivery by lead time, token cost, whether the new system gives the same answers as the old one, and rules met

A company measures IT solutions delivery by lead time, token cost, whether the new system gives the same answers as the old one, and rules met. Akka records each of these numbers as the work happens. In CIO.com's 2026 survey, 47% of respondents had established formal metrics for
AI.[@cio]

> **Figure 11** **Akka records every measure as the work happens.**
> *Source: Akka.*

A chief AI officer can report the efficiency a company gets from AI by comparing the lead time and token cost of each
idea with the time and cost of earlier projects.

## Where to start

Choose one legacy system the company depends on, and record what it costs to run. Rebuild it with Akka Specify, and
record the tokens and the people's hours from the first day. Ask the security, architecture and risk teams to write
their rules for that system as exit conditions.

Take the rebuilt system, its measured cost and its test results to the next planning decision. Plan the order of the
remaining systems from those measurements.

The chief AI officer can sponsor the first system and report its measures as a return on AI.

We can help you modernize any legacy system in under a week.

**[Contact Akka](https://akka.io/contact-us)**

## Notes

- @stagelengths: Akka. The stage lengths in Figure 1 are drawn to show the order of the work, and the automated stages take 5% of their length in series. The 5% reflects the customer projects in Figure 9.
- @planbudget: Akka. The changes to planning, budgeting and allocation follow from the other stages and from Akka customers' experience, including Dojo's.
- @preprod: Customer data. Each figure runs from the start of the work to production or pre-production. The pre-production figures exclude data migration and cutover, which a company's own teams carry out on their change calendar.
- @customers: Customer data: Akka customer projects, 2018 to 2026, described by rank and industry except Coupang and
  Dojo. Time from the start of the work to production: a Fortune 500 telecommunications company, 2 years (2018); a
  food delivery company, 1.5 years (2021); Coupang, 9 months (2024); Dojo, 3 months (2025). Time from the start of the
  work to a pre-production system, 2026: a top-5 North American bank, 12 weeks; a Fortune Global 500 insurer, 4 days,
  3 days and 12 hours for three systems; a major airline, 36 hours.
- @bain: Bain & Company, "From Pilots to Payoff: Generative AI in Software Development", Technology Report 2025, 23
  September 2025. The share of the time from initial idea to product launch taken by writing and testing code. Bain
  does not state its method.
- @buying: Gartner, survey of 1,120 executives on technology buying, as reported by CIO.com, "Government tech
  procurement takes three times longer than average", 7 September 2022. The share of respondents whose buying cycle
  for technology averaged about six to seven months.
- @flyvbjerg: Bent Flyvbjerg and Alexander Budzier, "Why Your IT Project Might Be Riskier Than You Think", Harvard
  Business Review, September 2011 (arxiv.org/abs/1304.0265). Cost and schedule overruns in a sample of 1,471 IT
  projects.
- @mulesoft: MuleSoft, Connectivity Benchmark Report, announced by Salesforce, 29 January 2025. A survey of 1,050
  enterprise IT leaders: the share of projects not delivered on time in 2023 and 2024.
- @dorachange: DORA, "Streamlining change approval", dora.dev, citing the 2019 State of DevOps Report. The effect of a
  heavyweight external change process on software delivery performance and on change fail rates.
- @corebanking: Bain & Company, "Disruption from Within: De-risking Banking Transformations at Speed", March 2024. The
  average time to implement a new core banking system and launch products with a traditional approach. Bain cites no
  source for the figure.
- @dora: DORA, "DORA's software delivery performance metrics", dora.dev, updated 5 January 2026. The definition of
  change lead time.
- @forrester: Forrester, "Water-Scrum-Fall Is the Reality of Agile for Most Organizations Today", July 2011, as
  described by InfoQ, "Have the Pragmatists Won? Water-Scrum-Fall Is the Norm", 16 December 2011. The planning, build
  and release parts of water-Scrum-fall.
- @faros: Faros AI, "The AI Productivity Paradox Report 2025", 23 July 2025. Telemetry from more than 10,000
  developers on 1,255 teams: tasks completed, pull requests merged and pull request review time on teams with high AI
  adoption. Faros AI is a software vendor.
- @dora2025: Google Cloud, "Announcing the 2025 DORA Report: State of AI-Assisted Software Development", 23 September
  2025. A survey of nearly 5,000 technology professionals: the relationship of AI adoption to software delivery
  throughput and stability.
- @accenture: Accenture, Ram Ramalingam and Rajeev Kaul, "AI makes coding faster. Your delivery model slows it down.",
  10 July 2026.
- @ibm: IBM Institute for Business Value, "Chief AI Officers See Where AI Creates Value, but Few Control Investment
  Decisions", press release, 17 November 2026. A survey of 1,667 senior executives with Oxford Economics: the share of
  chief AI officers with full control over AI investment decisions.
- @bcgradar: BCG, "As AI Investments Surge, CEOs Take the Lead", AI Radar 2026, 15 January 2026. A survey of nearly
  2,400 executives: AI spending as a share of revenues, expected for 2026.
- @gartner: Gartner, 2027 CIO and Technology Executive Agenda survey of 2,002 CIOs and technology executives, May to
  July 2026, as reported by eWeek, "Only 13% of CIOs See Major AI Value, Gartner Finds", 22 October 2026. The share of
  CIOs whose organizations have realized significant or transformational value from AI.
- @cio: CIO.com, "State of the CIO, 2026: CIOs set the course for AI ROI", 1 June 2026. A survey of 662 IT leaders and
  249 line-of-business users: the share whose AI initiatives met or exceeded business goals, and the share with formal
  metrics.
- @bcgtech: BCG, "How AI Is Paying Off in the Tech Function", 6 January 2026. A study of 1,250 companies in the second
  quarter of 2025: the share generating measurable value from AI at scale, the technology function's share of AI value
  in 2024 and 2025, and legacy technology modernization as a use case.
- @verdantix: Verdantix, "Too many stakeholders are spoiling the AI broth: key insights from the 2026 Verdantix AI
  global survey", 10 September 2026. Interviews with 306 senior leaders responsible for corporate AI strategies: the
  final decision-maker for major AI investments.
- @gao: US Government Accountability Office, GAO-25-107795, "Agencies Need to Plan for Modernizing Critical
  Decades-Old Legacy Systems", 17 July 2025. The share of federal IT spending that goes to operating and maintaining
  existing IT.
- @a16z: Andreessen Horowitz, Guido Appenzeller, "Welcome to LLMflation: LLM inference cost is going down fast", 12
  November 2024. The price per million tokens of the cheapest model scoring 42 on the MMLU benchmark: GPT-3 in
  November 2021 and Llama 3.2 3B in November 2024.
- @epoch: Epoch AI, Luke Emberson and David Roodman, "The plunging price of thought", 22 September 2026. The fall in
  the cost of a given level of AI performance since 2023, and the slower fall two years after a level is first
  reached.
- @economics: Akka, "The economics of modernization with AI", akka.io/blog, 2 December 2026. The tokens used by ten
  full rebuilds, and the worked example of one mainframe application: a modernization of about $44,000 in model usage
  and people's hours, before the platform fee, against an operating cost of $975,000 a year.
- @ports: Akka, "We Ported 65 OSS Projects With AI", akka.io/blog, September 2026. Agent time, line counts and parity
  cases from the 65 ports and the ten full rebuilds.
- @catalog: Akka Specify, exit condition catalog, akka.io/platform/specify.
- @insurer: Customer data: a Fortune Global 500 insurer's underwriting calculator, November 2026: 2,000 of 2,000 test
  cases matched.
- @gitlab: GitLab and The Harris Poll, "GitLab Survey Reveals the AI Paradox", 10 November 2025. A survey of 3,266
  DevSecOps professionals: the share who find that more compliance issues are discovered after deployment than during
  development. GitLab is a software vendor.
