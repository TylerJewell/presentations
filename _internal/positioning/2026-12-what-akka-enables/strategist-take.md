# What Akka enables: strategist's recommendation (2026-12-05)

Independent recommendation for Tyler before the executive meetings. Candidate statements and talk-track lines are
proposals for Tyler to reword. Sources are the files named in the brief, and each figure keeps the source and class
given there. Customers are described by rank and industry.

## Recommendation in brief

- "AI platform" stays as the category noun, and the canon sentence stays word for word: "We provide a platform for
  scaling AI, efficiently."
- Each executive meeting opens on what a company can do with Akka, followed by one measurement. The canon sentence
  comes third.
- The recommended opening is Tyler's essay sentence with existing systems added: "Akka can turn any idea or any
  existing system into a system that is ready for production, and keeps it trustworthy once it runs."
- The word "transformation" should be dropped. AWS uses the word as a product name. Services firms use the word for
  programs their people deliver. The word has no unit of measure.
- The AI capabilities are the controls and the cost line of the work: who may act, on which model, at what cost, with
  what record. The same controls apply to the AI that rebuilds a system and to the AI that runs inside it.
- The rebuild cost is stated as measured, and each company is asked for its own patch cost. No public source compares
  the cost of patching with the cost of rebuilding.

## 1. Open on what a company can do with Akka, and keep "AI platform" as the category

Tyler asked whether Akka is "an AI platform" or "a platform for driving your AI-driven transformation". I recommend
neither phrase as the opening line of an executive meeting. "AI platform" remains the category that buyers, analysts
and procurement teams place Akka in, and the canon sentence remains the definition. The opening line states what a
company can do with Akka.

Tyler's essay of 2026-11-18 already contains the opening line: "Akka can turn any idea into a system that is ready for
production, and keeps it trustworthy once it runs." On 2026-11-19 Tyler asked for the existing-system claim to be
stated outright. The recommended opening joins the two statements. The first three sentences of an executive meeting
are the result, the measurement and the definition:

1. "Akka can turn any idea or any existing system into a system that is ready for production, and keeps it trustworthy
   once it runs."
2. "A Fortune Global 500 insurer's mainframe system of 895 COBOL programs reached a working replacement in about 24
   hours and passed its readiness check in 96 hours, with about 200 hours of people's time."
3. "We provide a platform for scaling AI, efficiently."

### The comparison each opening line produces

| Opening line | Whom the buyer compares Akka with | The buyer's first question | Outcome for Akka |
|---|---|---|---|
| "AI platform" | Palantir AIP, ServiceNow, Salesforce Agentforce, Databricks, Snowflake, Google Gemini Enterprise, AWS Bedrock AgentCore, Azure AI Foundry | Which agent platform has the most features and the largest installed base | An architecture team scores the comparison on a feature grid. The larger vendors score highest on installed base, data already held and existing contracts. Akka scores highest on runtime guarantees and deployment choice. |
| "Platform for AI-driven transformation" | Accenture, Infosys, Kyndryl, IBM and AWS Transform | Who delivers the program, with how many people, at what price | The buyer is asking for a delivery team, and Akka Specify is tooling the customer runs. Akka loses this comparison. |
| "Modernization tool" | AWS Transform for mainframe, IBM watsonx Code Assistant for Z, Mechanical Orchard | Which converter handles this codebase | Akka has the advantage on measured time and on parity. The purchase ends at cutover, and Akka SDK, Akka Verify and Akka Optimize are outside it. |
| What a company can do, with a measurement (recommended) | The company's own alternatives: keep running and patching the system, fund a multi-year rewrite by a services firm, or convert the code and operate the result on infrastructure the tool selected | How long the work takes, what it costs, how the result is checked, and who runs it afterwards | Akka has a measurement for each part of the question. No vendor page in the research claims to modernize a system, run it and govern it. Akka wins this comparison. |

### The result-first opening gives Akka the comparison it wins

- **The comparison is with the company's own alternatives.** April Dunford's method starts positioning from the
  alternatives the buyer would use. A modernization buyer's alternatives are keeping the legacy estate running and a
  multi-year rewrite by a services firm.
- **Akka has measurements for the buyer's questions.** The insurer's mainframe licensing and compensation system (895
  COBOL programs, 1,109 copybooks, 309 jobs) reached a working replacement in about 24 hours and passed its readiness
  check in 96 hours, with about 200 hours of people's time. The insurer's underwriting calculator matched the original
  on all 2,000 test cases. Akka ported 65 open-source projects in 99.3 hours of agent time.
- **No vendor page in the research claims the full scope.** No vendor page read on 2026-12-05 claims to modernize the
  legacy estate, run it and govern it with AI. The AWS Transform page describes no operation after migration.
  ServiceNow, Google Cloud, Salesforce, Snowflake and Databricks claim agents and governance and make no modernization
  claim.
- **The modernization budget is growing and the AI budget is under review.** Gartner research from August to October
  2026, read second-hand, reports that 73% of respondents plan to increase modernization investment over two years.
  Gartner reported on 2026-10-19, also second-hand, that 13% of 2,002 CIOs say their enterprise has realized
  significant or transformational value from AI. Gartner predicted on 2025-06-25 that over 40% of agentic AI projects
  will be canceled by the end of 2027.
- **AI value depends on the systems being modernized.** BCG's 2025 survey of 1,250 executives attributes 70% of AI
  value to core business functions. In a large bank or insurer the core functions run on the oldest systems. The
  statement about banks and insurers is my inference and has no source in the research files.

### The word "transformation" works against Akka

- AWS Transform uses the word as a product name, so the phrase starts the AWS comparison in the first sentence.
- Accenture, Infosys and Kyndryl use the word for programs their people deliver. A buyer who hears "transformation"
  expects a statement of work, and Akka Specify is tooling the customer runs.
- "Transformation" has no unit of measure. "Hours of people's time", "cases matched" and "days to a readiness check"
  are units an executive can check.

### The canon sentence already covers modernization

In a large company, AI builds and rebuilds the systems, and AI runs inside them. Akka Specify puts AI to work as the
builder. In a rebuild, AI does the engineering work even when the rebuilt system contains no AI. "Scaling AI" then
includes every system AI builds, and "efficiently" is the cost of each rebuilt system and the cost of each request.
Read with AI as the builder, the canon sentence covers Akka Specify on any system, AI-driven or otherwise, and needs no
change.

### Financial-services legacy estates are the starting segment

The customer measurements come from an insurer. The EU Digital Operational Resilience Act says "financial entities
should maintain updated ICT systems that are reliable and capable" (recital 48). Geoffrey Moore's method has mainstream
buyers commit to a whole product, starting from one segment. The capability applies to any system, and the meetings should
name the systems that were measured: a mainframe system, an underwriting calculator built in spreadsheets and a
workflow platform, a loan-servicing system and 65 open-source projects. For any other system, the answer is the
one-week run on the executive's own system that the article draft offers.

The first rebuilt system demonstrates the method, and the company keeps the factory, the runtime and the governance.
Every statement of the position names an idea and an existing system as starting points, so that no buyer classes Akka
as a migration tool.

## 2. The AI capabilities govern and price the AI that builds a system and the AI that runs inside it

A rebuild with Akka Specify is an AI workload. Agents study the existing system, build the replacement and run the
checks. Each run has an owner, a spending limit and a record. The article draft states the link: "a modernization is
governed the way an AI agent is governed." Each capability Tyler lists therefore appears in one story twice: during the
rebuild and in the running system.

| Capability | During the rebuild | In the running system | Measure an executive sees |
|---|---|---|---|
| Autonomous agents | Agents study the existing system, build the replacement and run the checks. A human is asked to provide clarifications needed to eliminate each ambiguity. | Agents are an Akka SDK component type, so a rebuilt system can include agents in its next change. | People's hours per rebuilt system: about 200 for the insurer's mainframe system |
| Governance (Akka Verify) | The company sets who may start a run, which access paths a probe may use, which writes need an approval, what is logged and who may stop the work. | Risk teams apply any control to any AI system, and every control they apply is guaranteed to be enforced. Every model and tool call is logged. | Conformance receipt for each change; verdict changes on the running system and the time to restore them |
| A2A and MCP | Probes use the connections an agent would use, through one governed access point. | Each rebuilt capability has HTTP, gRPC and MCP endpoints. An agent calls the capability as a tool, with its identity checked and each call recorded. | Reach: the share of the legacy estate's capabilities that agents and services can reach through the platform |
| Model routing (Akka Optimize) | Each task carries the model and effort level it runs at. In the 65 ports, Sonnet ran about twice as fast per port as Opus, and Opus used about 40% fewer tokens per port. | Each request goes to the best model for the task. | Agent time and model usage per rebuilt system; cost per request |
| Tokenomics | Akka Specify records the tokens, requests and dollar cost of every run and task, forecasts the cost at completion and pauses a run at its spending limit. | The platform captures the cost of each running system's execution. | Model usage per rebuild: $94.84 for the recorded loan-servicing rebuild |
| SLM training (Akka Optimize) | The sources read give SLM training no role in a rebuild. | Smaller models trained on the company's data serve the requests that suit them. A rebuilt system records every change to an entity as an event that AI models can subscribe to. | Cost per request |

### The capabilities are stated to an executive as controls, cost and record

In an executive meeting, the capabilities are stated as who may act, on which model, at what cost and with what record.
The terms A2A, MCP, routing and SLM belong in the CIO's follow-up meeting.

### The agent program acts on the rebuilt estate

Many companies want their AI agents to read from and act on their legacy systems. Agent traffic that raises a
mainframe's peak load raises its license bill, because the IBM monthly license charge follows the peak rolling
four-hour average of capacity used. Every agent built against a legacy interface is rewritten when that interface goes
away. A capability that has left the legacy system is a service an agent calls as a governed tool. A company's agent
program and its modernization are therefore one plan, and the AI capabilities are the second half of the modernization
story.

The AI capabilities have a fixed place in the talk track: the cost line in beat 4 and the whole of beat 5. A separate
segment that begins "we also have an AI platform" returns the meeting to the feature comparison.

## 3. Candidate positioning statements

**Statement 1 (recommended opening).** "Akka can turn any idea or any existing system into a system that is ready for
production, and keeps it trustworthy once it runs."
Statement 1 is Tyler's essay sentence with "or any existing system" added, and it covers new systems, existing systems
and the period after go-live. Statement 1 contains no category noun, so the canon sentence has to follow it. An
executive will test the word "any" against the most difficult system that executive owns.

**Statement 2 (category line for decks and pages).** "The Akka Agentic AI Platform builds, rebuilds, runs, governs and
optimizes a company's systems."
Statement 2 is the approved comparison-page frame with "rebuilds" added, and it names the category and the full scope.
Statement 2 gives no measurement, so it reads as a feature list unless the insurer's figures follow it.

**Statement 3 (canon with the starting point attached).** "We provide a platform for scaling AI, efficiently, and
companies start with the systems they could not afford to change."
Statement 3 keeps the canon words and adds the starting point, and it alters a sentence Tyler set word for word. The
phrase "start with" excludes the buyer who comes for a new agentic system.

**Statement 4 (the CFO's sentence).** "Akka lowers the cost of replacing a system to model usage plus a few hundred
hours of people's time."
Statement 4 is supported by the 100 to 300 hours recorded in the 2026 modernization programs and the insurer's 200
hours. Statement 4 says nothing about running or governing the system, and it leaves out data migration, cutover and
the platform fee, which the next sentence has to state.

**Statement 5 (continuous modernization, for the CISO and the board).** "With Akka, a company keeps each system current
by rebuilding it from its specification when the business, the technology or a vulnerability requires it."
Statement 5 follows the settled Akka Specify positioning that software stays free of technical and knowledge debt as it
ages. The sources contain no measured second rebuild or major upgrade of a system already under Akka Specify. Statement
5 should wait for that measurement (section 7, evidence item 6).

## 4. The executive talk track

The planned length is 11.5 minutes. The quoted lines are the sentences each beat has to contain, and the rest of each
beat's time goes to what is shown.

### Beat 1 (1.5 minutes). A company can now replace a system it depends on in days.

- **Said:** "Akka can turn any idea or any existing system into a system that is ready for production, and keeps it
  trustworthy once it runs. A Fortune Global 500 insurer used Akka Specify on its mainframe licensing and compensation
  system, which has 895 COBOL programs, 1,109 copybooks and 309 jobs. A working replacement existed in about 24 hours.
  The replacement passed its readiness check in 96 hours, with about 200 hours of people's time."
- **Shown:** One screen shows the system's size and the 24-hour, 96-hour and 200-hour figures, with the customer
  described by rank and industry.

### Beat 2 (1.5 minutes). The largest cost of a legacy system is the change a company cannot make to it.

- **Said:** "The run cost of a legacy system appears in the budget every year. The cost of the change a company cannot
  make to that system appears in no budget. Roadmap initiatives, AI agents and security fixes all wait on that change."
- **Shown:** In 2020 the US states' unemployment insurance systems were 7 to about 50 years old, and most states lacked
  staff who could change them (GAO-23-105478). BCG attributes 70% of AI value to core business functions. Black Duck's
  2026 audit found components four or more years out of date in 92% of the codebases it audited (vendor sample).

### Beat 3 (2 minutes). Akka builds for a runtime it already knows and checks the result against the original.

- **Said:** "Akka combines the path from an idea to a specification, the pipeline that builds the system and checks it
  against that specification, and the runtime the system is built for. Because the target runtime is known before any
  code is generated, AI writes less and reviewers need to review less. Akka rebuilds an existing system to functional
  and behavioral parity with the original, using the original system to ensure conformity and guarantee correctness. A machine checks
  the definition of done, and the conformance receipt lists what was verified, what remains open and any waivers."
- **Shown:** The insurer's underwriting calculator matched the original on 2,000 of 2,000 test cases, 492,000 values in
  all. Ten open-source systems rebuilt in full gave the same answers as the originals on 15,282 of 15,308 cases. The
  console shows a conformance receipt. The 2026-11-17 research table shows the coding vendors stopping at a pull
  request.

### Beat 4 (2 minutes). A modernization now fits inside the annual plan.

- **Said:** "The cost of a rebuild is model usage plus people's hours. In our worked example of a 300-MIPS mainframe
  application, the rebuild costs about $44,000 and the application costs about $975,000 a year to operate. The savings
  start when the old platform is switched off, which took 8 to 18 months in vendor-reported cases. The example leaves
  out data migration, cutover and the platform fee."
- **Shown:** Worked example 2 is shown with the source of each input. The recorded loan-servicing rebuild used $94.84
  of model usage across 15 runs. The console's runs and cost screen shows a run paused at its spending limit.

### Beat 5 (2 minutes). The rebuilt system is ready for AI agents and governed from its first day.

- **Said:** "Each capability that leaves the legacy system becomes a service that applications and AI agents can call.
  An agent calls the capability as a governed tool, with its identity checked and each call recorded. Risk teams apply
  any control to any AI system, and every control they apply is guaranteed to be enforced. Each model request goes to
  the best model for the task, including smaller models trained on the company's own data."
- **Shown:** The console shows a rebuilt capability's endpoints and its interaction log, an Akka Verify verdict and the
  Akka Optimize spend view. The same console shows the controls that governed the rebuild: who may start a run, the
  spending limit and the record.

### Beat 6 (1.5 minutes). The company keeps the factory and measures the result on its roadmap and its obligations.

- **Said:** "The company's own teams run Akka Specify inside the repositories, CI, scanners and AI coding assistants
  they already use. Roadmap compression counts the projects planned for 2028 that are delivered in 2027. Legacy
  liability reduction counts the licenses, leases, support contracts and unsupported software that end when each
  system is retired."
- **Shown:** The roadmap strip from 2026 to 2029 (article figure 7) is shown first. The obligations timeline with a
  retirement marker (article figure 9) follows it.

### Beat 7 (1 minute). One system and one week give the company its own numbers.

- **Said:** "Choose one system the company depends on and cannot change without risk. In one week, on the company's
  premises and at no cost, the company's engineers and Akka run a full modernization of that system with Akka Specify.
  People's hours and model usage are recorded from the first day and compared with the system's run cost and its
  yearly patching cost."
- **Shown:** The closing screen lists the measures the company will track: reach, parity, legacy load and time to
  parity.

The article draft words the offer as "Akka will run a full modernization of one of your systems at no cost, in one
week, on your premises." An executive hears "Akka will run" as a service. The week is proof of tooling only when the
company's engineers operate the factory and their hours are logged.

## 5. Each executive's question and the measure Akka offers

| Executive | The executive's question | Measure Akka offers | How the story changes |
|---|---|---|---|
| CEO | How many of the plans this company has postponed can it now carry out, and how soon | Roadmap compression (the projects scheduled for 2028 that are delivered in 2027); time from an approved specification to a READY_TO_SHIP verdict | Beats 1, 2 and 6 fill the meeting. Beats 3 and 4 shrink to one sentence each. The vision sentence closes the meeting: "An enterprise's capacity to build is limited only by its capacity to decide." |
| CFO | What the work costs, when the savings arrive, and which commitments end | Rebuild cost beside one year of the system's run cost; months from switch-off to recovery of the rebuild cost (under two months in worked example 2's middle case); licenses, leases, support and outsourcing commitments that end at each retirement date; tokens and cost per delivered change | Beats 4 and 6 expand. The CFO hears in the first minute that savings start at switch-off, 8 to 18 months after the start in vendor-reported cases. The run-cost reduction is shown as the 20% to 60% vendor-reported range. The 98% figure stays out of the meeting because it comes from one state agency's mainframe unit, which fell from $25,500 to $350 a month. |
| CIO | Whether the replacement gives the same answers, whether the CIO's teams can run the factory, and what happens to the existing toolchain | Parity, reach, legacy load and time to parity; first-pass conformance (the share of changes that pass every exit condition on the first run); people's hours per rebuilt system | Beat 3 expands: probes through the interfaces the system already has, the order of work (read-only capabilities first, rules-heavy capabilities next, capabilities with a lot of state last) and the parallel run. Akka Specify works inside the repositories, CI, scanners and AI coding assistants the company already has. |
| CISO | Whether the rebuild lowers exposure, and whether AI-written code adds exposure | Unsupported components retired with each system; component count, component age and known vulnerabilities before and after the rebuild; time from a dependency change to a passing readiness check; the log of every model and tool call | Beat 2 opens on exploit timing and unsupported components. Mandiant's M-Trends 2026 estimates the mean time to exploit at minus 7 days. By 2026-11-02 Anthropic had disclosed 5,087 vulnerabilities across 680 open-source projects, and 629 had been patched. CVE volume stays out of the opening, because FIRST reports that the share of CVEs needing fast action is small and steady. The before-and-after figures do not exist yet (section 7, evidence items 5 and 6). |
| CRO or board | Who is accountable, what record exists, and what happens when something fails | One conformance receipt for each change (what was verified, what remains open, each waiver and the person who granted it); verdict changes on the running system and the time to restore them; the contractual availability commitment for the deployment model in use | Beats 3 and 5 fill the meeting. The original system serves users until the replacement gives the same answers, and each step can be reversed. One policy is enforced by the build pipeline and by the runtime. The board is told what the insurer's figures cover and what they leave out. |

## 6. Objections and answers

**"Everyone has a platform."**
The coding and measurement vendors in the 2026-11-17 research stop at a pull request. The vendors that reach production
state no resilience guarantees for the system the AI built. Akka combines the path from an idea to a specification, the
pipeline that builds and checks the system, and the runtime the system is built for. The runtime satisfies identity,
durability, replication, failover and scaling, so the AI generates less code and reviewers check less.

**"How is this different from AWS Transform, IBM or Accenture?"**
AWS Transform for mainframe converts and re-architects an application and deploys it to AWS for testing, and AWS states
that it produces audit-ready evidence for regulated workloads. The AWS Transform page describes no operation after
migration. The customer inherits the resilience of whichever AWS services the generated infrastructure selects, and
AWS offers no self-hosted option. IBM watsonx Code Assistant for Z converts COBOL to Java in a mainframe developer's
IDE, at the level of a single task. The architecture and the target environment remain the customer's work. Accenture,
Infosys and Kyndryl sell a program delivered by their people. Akka Specify rebuilds a system from its observed
behavior, so Akka Specify also covers a system with no source code. The replacement is checked against the original
and runs on the Akka runtime in the customer's data center, the customer's cloud account or a sovereign cloud. The same
platform governs the replacement after cutover.

**"Isn't this a services pitch?"**
Akka Specify is software that the company's own teams run inside their repositories, CI, scanners and AI coding
assistants. The work on the insurer's mainframe system took about 200 hours of people's time in total. The article's
assumption for a traditional rewrite of one 21,000-line service is 4,160 to 8,320 hours. The company keeps the factory
and uses it on the next system. The answer to the services objection is complete only when the 200 hours are known by
employer (section 7, evidence item 2).

**"What if the rebuilt system breaks?"**
Before cutover, the replacement receives the full production input while users still see the legacy system's outputs. A
replacement that falls behind under load, or loses a write when a node fails, shows the fault in that comparison before
any user depends on it. Capabilities move one at a time, and each step can be reversed. After cutover, the Akka runtime
supplies durability, replication across regions and failover under a contractual availability commitment. Parity is
measured on the cases that were run. In the ten full open-source rebuilds, 26 of 15,308 cases differed from the
original. In the recorded loan-servicing rebuild, 6 of 23 cases differed, and each of the 6 traced to a decision the
system's owner had signed.

**"Why trust AI-written code in production?"**
The AI generates only from Akka components and chooses no frameworks or databases. The runtime satisfies the hardest
requirements: identity, durability, replication, failover, scaling, sharding, circuit breakers, caching and
backpressure. The Akka runtime has run production systems since 2009. Each behavior is checked against the
specification and, where an original exists, against the original. The enterprise sets the exit conditions and can
tighten them. A machine checks each exit condition wherever it can, and human attestations are recorded beside the
machine checks. Harness's 2025 survey, a vendor survey, reported that 72% of respondents had at least one production
incident tied to AI code. The survey describes AI code released through each respondent's existing process.

**"Is it cheaper to rebuild than to keep patching?"**
No public study compares the cost of patching with the cost of rebuilding. Akka has the rebuild cost from measured
projects, and each company has its own patch cost. In worked example 2, the rebuild of a 500,000-line mainframe
application costs $29,000 to $60,000 before the platform fee, data migration and cutover. One person maintaining a
legacy application costs $115,000 to $194,000 a year. On those inputs the rebuild costs 15% to 52% of one maintainer's
year. A company that knows the hours a system takes to patch each year can make the comparison for that system.

**"These numbers are hard to believe."**
The insurer's 24 hours ends at a working replacement. The insurer's 96 hours ends at a passed readiness check. The 200
hours is people's time on that one system. Data migration, cutover and decommissioning are outside the insurer's
figures, and decommissioning took 8 to 18 months in vendor-reported cases. The one-week run on the company's own system
replaces the insurer's figures with the company's own.

**"We would trade a dependency on the mainframe for a dependency on Akka."**
The specification, the recorded decisions, the tests and the code are kept in the company's own repository. The
replacement can run self-managed, in the company's own cloud account (BYOC) or on the company's own Kubernetes cluster
(BYOK8s). In BYOC and BYOK8s, application data stays in the company's environment. The specification records each
business rule apart from the code. A company that keeps the specification and the parity cases has the inputs of any
later rebuild. The statement about later rebuilds is my argument, and the documentation makes no such claim.

**"We already use Copilot, Cursor or Claude Code."**
The Akka Specify commands run inside Claude Code, Cursor, Gemini and Codex. A coding assistant produces a pull request.
The 2025 DORA software delivery report found faster coding with flat or worse delivery stability, because review,
testing, security and deployment absorb the gain. Akka Specify adds the stations after the code is written: build,
conform and ship, ending in a READY_TO_SHIP or NOT_READY verdict.

## 7. Risks of the repositioning and the evidence to gather by 2027-03-31

### Risks

- **Modernization becomes the whole identity.** A buyer who classes Akka as a mainframe migration tool stops buying
  when the mainframe is retired. Every statement names an idea and an existing system as starting points, and beat 5
  stays in every version of the talk.
- **The story is heard as services.** "We rebuilt", "Akka will run" and "transformation" each suggest a delivery team.
  The verbs that keep Akka Specify as tooling are "the company's teams run" and "Akka Specify rebuilds".
- **The proof comes from one unnamed customer.** The insurer's two systems are the only customer measurements in the
  sources. The sources state that the mainframe replacement passed its readiness check and are silent on whether the
  replacement is in production.
- **"Any" overstates the measurements.** The opening sentence says "any idea or any existing system". The measured
  systems are a mainframe system, a calculator, a loan-servicing system and 65 open-source projects.
- **"Days" is heard as days to savings.** The rebuild takes days and the savings start at switch-off. A CFO who learns
  of the 8 to 18 months in the second meeting discounts every other figure.
- **The speed figure is compared with the wrong AWS figure.** AWS claims "months, not years" for a migration. The Akka
  figure of 96 hours ends at a readiness check. A direct comparison of the two figures fails in front of a CIO who
  knows the difference.
- **The patch claim is stated as a general fact.** A CISO who asks for the source finds that no public comparison
  exists.
- **The vulnerability story is opened on volume.** FIRST reports that the share of CVEs needing fast action is small
  and steady, and a CISO who knows the FIRST report discounts a volume-led opening.
- **The dependency on the Akka runtime becomes explicit.** A replacement built for a known runtime is faster to build
  and depends on that runtime. A CRO will raise vendor concentration, and the answer in section 6 has to be ready.
- **Canon drifts in the team's own copy.** A result-first story tempts writers toward "modernization platform", toward
  Akka Specify as a separate purchase, and toward "Akka Specify runs on the platform", which the article draft already
  contains at line 782.
- **"AI factory" collides with another meaning.** Nvidia uses "AI factory" for a GPU data center. "Software factory" is
  the term in the approved Akka Specify definition. The Nvidia usage is my own knowledge and was not checked in the
  research pass.

### Evidence to gather

Items 1, 2 and 4 come first, because the opening sentence, the tooling claim and the patch claim depend on them.

| # | Evidence | Claim the evidence supports | Note |
|---|---|---|---|
| 1 | The insurer's mainframe system after its readiness check: cutover date, parallel-run results, incidents in the first 90 days of production, decommissioning date, run cost before and after | "Ready for production" and "keeps it trustworthy once it runs" | A cutover record turns the readiness check into a production reference. |
| 2 | The 200 hours on the insurer's system by role and employer, confirmation that the 96 hours is measured from the start of the work, and the system's recorded model usage | Akka Specify as tooling the customer runs; the cost lines of worked example 2 | Worked example 2 estimates the model usage from the open-source ports. |
| 3 | One rebuild operated by a customer's own team, with hours logged by role | The answer to "isn't this a services pitch" | The one-week offer can produce this record. |
| 4 | Patch cost beside rebuild cost for a mainframe application, a Java 8 or Spring Boot 2.7 service, and a vendor package near the end of its support | "Cheaper to rebuild than to patch", stated for those systems | The patch side needs 12 months of the customer's patching, upgrade and regression-test hours, extended-support fees and change windows. The rebuild side needs the measured cost with data migration, cutover and the replacement's own first-year patching. A general claim needs the same comparison published with a method others can repeat. |
| 5 | Component count, component age and known vulnerabilities, before and after, for the 65 open-source ports | A rebuilt system contains fewer outdated components | The originals and the ports are public, so no customer permission is needed. The ten full rebuilds went from 280,837 to 147,173 lines, 48% fewer by my arithmetic. |
| 6 | A dependency-upgrade drill: change a major dependency in a rebuilt system and time the path to a passing readiness check | Statement 5 and the CISO's time-to-remediate measure | The public comparison figure is the Verizon DBIR median of 43 days to remediate, which the research read only in secondary coverage. |
| 7 | One measured legacy-Java rebuild | "Upgrading legacy Java environments" in Tyler's question | The sources contain no measured Java upgrade. Commercial support for Spring Boot 2.7 runs until the end of 2026. |
| 8 | Written confirmation of the figures and the attribution for the Asian bank, the North American grocer and Dojo | Any use of those stories | The bank's 3-year budget and 2-month parity, the grocer's $2M-a-year system and 4 weeks, and the Dojo figures are unconfirmed. |
| 9 | Two more customers in regulated industries whose executives will take a peer call | Proof beyond one insurer | A peer call can replace a published name. |
| 10 | Availability, RTO and RPO figures confirmed for each deployment model | The answer to "what if the rebuilt system breaks" | The research notes say the customer's agreement sets these figures in the BYOC model. |
| 11 | One customer's actual run cost for a retired system | The CFO's payback figure | The run-cost inputs of worked example 2 come from vendors, and the insurer does not disclose its run cost. |
| 12 | An outside reviewer's reading of one conformance receipt and one parity record | The CRO's and the board's reliance on the record | An audit firm or a former regulator can do this review. |
| 13 | One CVE series read from its primary source for 2020 to 2026 | Any vulnerability figure shown to a CISO | The research note's "about 2.4x from 2020 to 2025" matches its 2021 and 2025 figures (19,862 and 47,801). The note's 2020 figure of 14,287 gives 3.3x. |

### Assumptions and open points

- Capabilities described in the documentation are treated as shipping.
- The 96 hours is read as measured from the start of the work.
- The sources do not say who worked the insurer's 200 hours.
- The link from a rebuilt system's events to SLM training in section 2 is my inference. The documented facts are that
  AI models can subscribe to entity events and that Akka Optimize trains smaller models on the company's data.
- The sources describe MCP endpoints on rebuilt capabilities and say nothing about A2A, so the A2A row in section 2
  needs a product fact.
- Statements 1, 2 and 3 alter approved wording, so each needs Tyler's words before any use.
