# Modernizing with Akka Specify: storyboard, fifth draft

2026-12-04. It replaces `storyboard-v4.md` for the next cut. Nothing is built from it until Tyler has read it.
Scene numbers match `storyboard-v4.md`. A scene that opens the film on the Design page has a D number, a scene of
the bank's reviews an R number, and a scene of the move to production an M number. A kept line is word for word the
recorded v4 line, so its voice clip is reused. Every new and revised line is a draft.

## The spine

The film opens on the system Akka Specify built: the rebuilt loan application system, described on its Design page.
It then follows the idea that built it, from its first sentence to a service on the Akka platform, through nine
stations, with one return from Review to Plan. Before the release, the bank's privacy, security, risk and
architecture reviews are each met and signed, and the move from Fineract to the new system is planned.

## Asked 2026-12-04

Tyler: show the new features whose PRs are open, which are built and testable in the 2026-12-04 integration
checkout (`C:/Users/tyler/integration-2026-12-04`); describe the modernized system at the start, with an overview of
everything the exercise produced, before moving into ideas; and at Conform, lean into the enterprise's exit
conditions (privacy, security, risk and architecture reviews) and into starting the migration plan for production,
which may run the two systems side by side during the switchover.

The open PRs the film uses:

| PR | What it adds | Scenes |
|---|---|---|
| kalix-console #2096 | Design › How it changed: timeline, tokens, components, screens, releases and sign-offs, changelog | D11 to D13 |
| kalix-console #2097 | Design › System book, with the reader paths For leadership, For audit, For the team, Whole book | D14, R5 |
| kalix-console #2098, #2099 | The book's download panel, what it withholds, and the book as one file | D15, R5 |
| kalix-console #2094, ai-marketplace #53 | Show what is new: each change on a mock outlined and labelled with its reason | 15b |
| kalix-console #2093, #2090 | The idea's timeline counts the stations ahead, with a playhead and a point for every visit | 10, 36 |
| kalix-console #2095 | The demo's screens agree with its ideas | data only |

Merged since v4 and also used: Design's section index in five groups (#2054 and #2096), managing probes and exit
conditions in Design (#2074, #2075), and the plan strip and task map (#2089).

## Decided earlier

Tyler, 2026-11-30: the script explains each term in plain words where it first appears, and says what is on screen
and why the step happens. The film may run longer to do so. The bank's rules go with the idea from Start to Ship;
the new data is staged on the Fineract rebuild; managing probes and exit conditions is shown. The film never says
that anything is staged.

## How it is shown

As in `storyboard-v4.md`: whole screens first, the console's own scrolling, a still camera that goes in and comes
back by dissolve, work seen happening, a gentle pace.


## Opening

| # | | Picture | Narration |
|---|---|---|---|
| 1 | Kept | Drawn: the platform and its four solutions. | "The Akka Agentic AI Platform scales AI efficiently. It has four solutions: Akka Specify builds systems, the Akka SDK runs them, Akka Verify governs them, and Akka Optimize runs them on the right models." |
| 2 | Kept | Drawn: the software factory. | "Akka Specify runs a software factory for every idea. It turns an idea, or an existing system, into a production-ready system. An idea is a change that someone wants, described in plain words." |
| 4 | Kept, moved up | Drawn: the existing system, with the loan application part lit. | "A bank runs its lending on Apache Fineract. Fineract is an open-source core banking system, the software that holds a bank's accounts and loans. Its owner wants the loan application part rebuilt as a new system on Akka." |
| 3 | Revised | Drawn: the route the film takes, now with the rebuilt system at its start. | "This film starts with the system Akka Specify built to replace it. It then follows the idea that built it in the Akka console, from the first sentence to a service running on the Akka platform. The console is the web page where people watch and direct the work." |

## The system that was built

**Shows:** Everything the modernization produced, on the Design page of the rebuilt system.

| # | | Picture | Narration |
|---|---|---|---|
| D0 | New | Drawn: the finished system. Three figures light as they are said: 9 components in 1 service, 92 of 92 integration tests passed, shipped November 11. It dissolves into the console. | "The rebuild is already finished. The loan application system now runs on Akka, as one service of nine components, and all 92 of its integration tests pass. The new system shipped on November 11." |
| D1 | Revised | Specify › Design, whole and unscrolled: the section index in five groups. | "What follows is that finished system, as the Akka console shows it. Its Design page describes the system in five groups: the system, what people see, how it is built, how it is checked, and how it changed." |
| D2 | New | Overview, then the Story scrolling. | "The overview says what the system does and who uses it. The Story explains the system in plain words for anyone at the bank, and cites the discovery findings it rests on." |
| D3 | New | Vocabulary. | "The vocabulary defines each business term the system uses, such as an eligibility check, so that people and the coding assistant use the same words." |
| D4 | New | What people see › Screens: the accepted screens in the bank's brand. | "These are the system's screens, drawn in the bank's brand. The owner accepted each one before it was built." |
| D5 | New | How it is built › Architecture: the map. | "The architecture map lays out the system's components. A component is a building block of an Akka system. The map places every component by type: endpoints, workflows, entities, and the views and consumers that read from them." |
| 26 | Kept, moved up | The application entity, its panel and lifecycle. | "Opening the application entity shows which components call it, the state it holds, and which components read its events. Its lifecycle is drawn below: each status an application can be in, and the event that moves it to the next." |
| 27 | Kept, moved up | The hand-over workflow and its steps. | "The hand-over workflow opens to its steps in the order they run, with what happens when the core banking system refuses." |
| D8 | New | API: each endpoint's routes. | "The API section lists every request the system answers, with its address and the component that handles it." |
| D9 | New | How it is checked › Exit conditions, with the source tiles: Akka default, Akka runtime, Your company, This project. | "An exit condition is a check the work must pass before it moves on. The system's conditions come from Akka, from the Akka runtime, from the bank's governance policy, and from this project, and its tests are listed beside them." |
| D10 | New | Probes: built in, the bank's, this project's. | "A probe is a small program that examines an existing system and reports what it finds. These are the probes that examined Fineract: Akka's, the bank's, and two written for this project." |
| D11 | New | How it changed › Timeline: the idea's lane, its visits, the return to Plan, its release. | "How it changed shows the system's history. The timeline gives each idea a lane, with every step of its work and its release." |
| D12 | New | How it changed › Tokens: input, output, cache read and cache write, by idea and by model. | "A token is the unit in which a model reads and writes text. The tokens section shows how much model work built the system, by idea and by model." |
| D13 | New | How it changed › Components, Screens before and after, Releases and sign-offs, Changelog: the page scrolls through them. | "The page also records the components each idea added, the screens before and after, each release with the people who signed it, and a changelog entry for each shipped idea." |
| D14 | New | Share › System book: the reader paths, then For audit chosen and its sections listed. | "The System book gathers these sections into one document for a reader. Leadership reads what the system does and its risk. Audit reads the controls, the exit conditions and the tests behind them. The team reads how the system is built." |
| D15 | New | Download book: the panel, with prompts and transcripts, applicant data and per-run detail withheld. The file opens in a browser. | "The book downloads as one file that opens in any browser. Prompts, transcripts, applicant data and the detail of each run are left out unless the owner includes them." |
| D16 | Revised | Specify › Ideas, the idea that built the system, Shipped: the pointer rests on Idea to live (Nov 2, 10 days), then the page scrolls to the nine stations and the pointer moves from Discover to Ship. | "Everything on the Design page came from one idea. The idea's own page records how that work unfolded. The idea started on November 2 and shipped on November 11, after passing through nine stations. The rest of this film replays that idea through each station, from its first sentence to its release." |
| 5 | Kept | Drawn: the nine stations, which become the bar above the screen. | "Every change to a system is an idea, and an idea moves through nine stations. A station is one step of the work, done by an AI coding assistant and checked by people. Each station takes what the one before it produced and hands on something new. Discover studies what exists. Specify writes the specification, and Clarify settles what it leaves open. Plan designs the system, and Tasks breaks the plan into work. Implement builds it, and Review reads what was built. Conform checks it against the organization's conditions, and Ship releases it." |

## The idea

**Takes in:** The owner's idea, materials, people, standard, probes, lane and limits. **Hands on:** An idea in motion at Discover.

| # | | Picture | Narration |
|---|---|---|---|
| 6 | Kept | Ideas, whole. Start with an idea opens on its first screen, and the words are typed on the Idea screen. | "The person who wants the change is its owner, here the owner of lending operations. The owner starts with the idea in plain words: analyze our existing loan application system, and help me design and build its replacement." |
| 7 | Kept | Materials: a file, a codebase, a link and a database are added. | "The owner adds materials: the written lending policy, the source code, the address of a running test copy, and a read-only database. They give Akka the background, the context and the requirements it will use to assess the existing system and to create a plan." |
| 8 | Kept | Materials: People who know, a name added. | "The owner names the people who know how the work is done today." |
| 8a | Kept | Experience: It has screens. The standard that applies lists the bank's rules and this project's. | "An experience standard is the bank's written rules for how its screens look, read and behave. The new system has screens that people use, so the standard applies to this idea." |
| 8b | Revised | Discovery: the track changes to Replacing an existing system, and the probes appear. | "The first station studies what exists, and that study is called discovery. This idea replaces a system, so discovery will probe it with Akka's probes, the bank's, and any the project adds." |
| 9 | Kept | Delivery: Deploy to Akka, spending limit, run time limit, Step, Decisions: Yours. Start. | "The owner chooses the lane, which is where finished work goes: here, Akka runs it in production. The owner also limits what the idea may spend and how long one run of the assistant may last before a person is asked. The owner keeps the decisions, and asks Akka to stop after each station." |

## Discover

**Takes in:** The idea, the materials, the people, and the bank's standard and probes. **Hands on:** 113 findings, a map of the existing system, 2 accepted screens, the experience rules that apply, and the agreed understanding.

| # | | Picture | Narration |
|---|---|---|---|
| 10 | Revised | The idea open, whole: header, the timeline with eight hollow points ahead and the playhead on Discover, the stations, and Discover with its screens. | "Discover is the first station. Its job is to understand the existing system, and the screens people will need, before anything is written. The timeline above it marks the station on show and the eight still ahead." |
| 11 | Kept | Findings, with Research running: findings arrive and the transcript streams. | "Research is running. A finding is one fact about the existing system or its rules. Each finding joins the list as it is written, with the source it came from. The transcript beside it shows each file the coding assistant reads and each command it runs." |
| 11a | Revised | Design › Probes, whole. Two project probes read Awaiting approval. | "Akka proposed two probes for this idea: one submits test applications, and one queries the database." |
| 11b | Kept | One probe opens: what it does, its effect, its program. A copy is declared, the owner approves, then Test. | "A probe that a project adds runs only after a person reads what it does and approves it. It reaches only a copy of the system set up for testing, never the one in production. The owner can try it before discovery uses it." |
| 12 | Kept | Findings, with the System step running and the transcript streaming. | "The System step takes an inventory of the existing software. It then submits test applications to the copy, using the largest and smallest values that each lending rule allows, and values just beyond them." |
| 13 | Kept | The finding that conflicts with the policy. The camera goes into the row and comes back. | "Probing finds where the system and the written policy disagree: the system accepts a small business loan of one hundred fifty thousand, and the policy allows one hundred thousand." |
| 14 | Kept | Findings: Concepts, with Landscape and Market scan marked Skipped. | "Concepts writes down what each business term means, so that people and the assistant use the same words. The two steps that look at how others solve the problem were skipped for a replacement, and the skip is recorded." |
| 14a | Kept | Experience: rules that apply, screens, and two questions with recommendations. One is answered. | "Akka reads each rule of the experience standard and says whether it applies to this idea, and to which screen. Where the standard does not decide, Akka asks the owner and recommends an answer." |
| 15a | Kept | Mocks: each proposed screen. One is sent back with a comment. | "A mock is a drawing of a screen, made before the screen is built. Akka draws a mock of each screen the new system needs. The owner can send one back with a comment." |
| 15b | Revised | Version 2 arrives with Show what is new on: each change outlined and labelled, and the list of changes under the frame. One is chosen and the mock scrolls to it. Both mocks are accepted. | "Akka draws the screen again, and outlines each change it made, labelled with the comment that asked for it. The owner accepts it. Work on a screen goes further only after its mock is accepted." |
| 16 | Kept | Understanding: the statements arrive, and the loan limit is settled. | "The last step is Confirm. Akka writes its understanding as forty-five statements, and the owner settles each one. On the loan limit the owner decided that the rebuild follows the policy." |
| 17 | Kept | Back to the whole idea. Discover shows Done. | "Discover hands on one hundred thirteen findings, a map of the existing system, two accepted screens, the experience rules that apply, and the agreed understanding." |

## Specify

**Takes in:** The findings, the experience rules and the agreed understanding. **Hands on:** The approved specification.

| # | | Picture | Narration |
|---|---|---|---|
| 18 | Kept | Specification, with its sections arriving. | "Specify takes the findings and the agreed understanding, and writes the specification: the stories people need and the requirements the system must meet. A requirement is one thing the system must do." |
| 19 | Kept | One requirement opens to the policy section and the decision behind it. | "Every requirement traces back to discovery. This one rests on a section of the lending policy and on the owner's decision about the limit." |
| 20 | Kept | Approval: the owner approves, and Specify shows Done. | "The owner reads the specification and approves it. The approved specification is what Clarify receives." |

## Clarify

**Takes in:** The approved specification. **Hands on:** The specification with each open question answered.

| # | | Picture | Narration |
|---|---|---|---|
| 21 | Kept | A question with a button for each option. One is chosen. | "Clarify looks for what the specification still leaves open and puts each gap to the owner as a question. Each answer is recorded as a decision, and the settled specification goes to Plan." |

## Plan

**Takes in:** The settled specification. **Hands on:** The architecture, the user experience, the reviews the bank requires, and the cutover plan.

| # | | Picture | Narration |
|---|---|---|---|
| 22 | Revised | Drawn: the Akka components. | "Plan takes the settled specification and designs the system from the components Akka provides. An entity keeps durable state. A workflow runs a long process step by step. A view answers queries, a consumer reacts to events, and an endpoint serves requests." |
| 23 | Kept | One decision of the plan. | "The plan chooses the components for this system and says why. Each application is an event sourced entity, because the specification requires its history." |
| 24 | Kept | The decision on the eligibility check. | "In this first plan, the eligibility check asks the core banking system for the client's open loans each time an application is submitted." |
| 25 | Revised | Design: the first architecture map, without the client loans entity. | "The first architecture appears on the Design page as soon as Plan writes it." |
| 48 | Kept | Design › Experience: the bank's rules, colours, type and shape. | "Plan also settles how the screens look. The Design page holds the experience standard the new screens follow: its rules, and the bank's colours and type." |
| 28a | Revised | The plan's review gates, each with who approves: the data model, the four reviews before release, the cutover plan. | "A review gate is a point where the work waits until a named person approves something. The owner approves the data model, which is the shape of the stored information." |
| 28b | New | The four review gates before release lit in turn: Privacy, Information security, Model risk, Architecture review board. | "The bank's governance policy requires four reviews before a system that decides loans is released: privacy, information security, model risk, and architecture. The plan places a gate for each one, with the conditions it will be judged on." |
| 28c | New | The cutover plan gate, for operations. | "Operations approves the cutover plan, which is how the bank moves its lending from Fineract to the new system." |
| 29 | Revised | Plan shows Done. | "Plan hands the design, the gates and the cutover plan to Tasks." |

## Tasks

**Takes in:** The plan. **Hands on:** 62 tasks in 8 phases.

| # | | Picture | Narration |
|---|---|---|---|
| 30 | Kept | The task list arrives phase by phase. | "Tasks takes the plan and breaks it into sixty two tasks in eight phases. Each task names the file it changes, and the model and effort that will do it. The model is the AI that does the task, and the effort is how much reasoning it uses." |
| 31 | Kept | The plan band, open: every task a box, with this idea's own tasks. | "The plan band shows the whole idea at once. Every task is a box, and tasks that do not depend on each other run in parallel." |

## Implement

**Takes in:** The task list and the data model gate. **Hands on:** A built service with its tests.

| # | | Picture | Narration |
|---|---|---|---|
| 32 | Kept | Implement running: boxes fill and the transcript streams. | "Implement takes the task list, and the coding assistant builds. Tasks fill phase by phase, and the transcript shows the work as it happens." |
| 32a | Kept | The agent boxes. One opens: its task, last activity, Transcript. | "An agent is one worker of the coding assistant, and several work at once on separate tasks. Each shows its task and its recent activity, and its transcript opens beside it." |
| 32b | Kept | A question with options and a recommendation, and the tasks it blocks. The owner approves the recommendation. | "One agent reaches a choice the plan left open. It asks the owner, with options and a recommendation. The tasks that depend on the answer wait, and the others go on." |
| 33 | Kept | A run's card: time, cost, files changed. Implement shows Done. | "Each run shows how long it took, what it cost, and the files it changed. Implement hands on a built service with its tests." |

## Review sends the idea back

**Takes in:** The build, the specification and the plan. **Hands on:** Findings, a return to Plan, then a pass.

| # | | Picture | Narration |
|---|---|---|---|
| 34 | Kept | Review, whole; its findings arrive. | "Review takes the build and reads it against the specification and against the practices of the Akka runtime. The build is the working software and its tests." |
| 35 | Kept | The finding on the eligibility check. | "It finds a design that will be slow: every eligibility check waits on a call to the core banking system." |
| 36 | Revised | The idea's menu: Send back to an earlier station, Plan, with the reason. The bar's marker moves back, and the timeline's hollow points ahead return for the stations after Plan. | "This is a design problem, so the owner sends the idea back to Plan, with the reason. The timeline adds back the stations that will run again." |
| 37 | Kept | Plan, second visit. | "The plan changes. Each client's open loans are kept in an entity of their own, kept current by events from core banking, so the check reads from memory." |
| 38 | Kept | Design: the new component on the map. | "The Design page shows the new component and what now calls it." |
| 39 | Kept | Tasks, Implement and Review run again. | "Only the stations after the change run again. Tasks adds the work, Implement builds it, and Review passes the build. The earlier visits stay in the idea's record." |

## Conform

**Takes in:** The reviewed build, the exit conditions from all four sources, and the review gates. **Hands on:** A verdict on every condition, the four reviews signed, and the cutover plan approved.

| # | | Picture | Narration |
|---|---|---|---|
| 39a | Kept | Design › Exit conditions: Add a condition. The sentence is typed and A test is chosen. | "Discovery found a loan limit that the old system did not keep. The owner adds it as an exit condition of this project, checked by a test. A test is a small program that tries a rule and reports whether it holds." |
| 39b | Kept | The exact command is approved, then Test runs it and it passes. | "A person approves the exact command the check runs, and can run it at once. From now on, work in this project is checked against it." |
| 40 | Revised | Conform, Results: conditions checked stage by stage, grouped by source, the bank's among them. | "Conform takes the reviewed build and checks it against every exit condition: Akka's, the bank's and the project's. Its answer is called the verdict." |
| 41 | Kept | The first run with four failed, then the second with them met. | "The first run failed four conditions. The failures went back to the build, and the second run met them." |
| 41a | Kept | Experience: each rule with its result, and each new screen as accepted. | "For the screens, Conform lists each experience rule it checks with its result, and each screen the idea added, as the owner accepted it." |
| R1 | New | The privacy gate opens to its conditions and results: the personal-data map probe, and the tests on identifiers in logs and responses. | "The privacy review rests on the bank's privacy conditions. A probe mapped every table, column and log line that holds personal data. Tests show that no applicant's identifiers are written to the logs, or returned to a caller who may not see them." |
| R2 | New | The security gate: the static scan, secrets, pinned dependencies, authorization on every endpoint, each Met. | "The security review rests on scans and tests. The code passes a static security scan, no secret is committed, every dependency is held at a fixed version, and every endpoint checks who is calling." |
| R3 | New | The model risk gate: the decision conditions, each Met. | "The model risk review covers how loans are decided. A person decides every declined application, each decision is recorded with its reasons, and a contested decision goes to a reviewer who did not make it." |
| R4 | New | The architecture gate: the decision records, the map, and the return from Review with its reason. | "The architecture review reads the decisions the plan recorded and why, the architecture map, and the return from Review to Plan with its reason." |
| R5 | New | Design › System book, For audit, downloaded with applicant data withheld; the file beside the four gates. | "Each reviewer receives the System book for audit, with applicant data left out, so the review reads what was checked and how." |
| 42 | Revised | The four gates are approved in turn, each by its reviewer, and the verdict reads Ready to ship. | "Approving a gate means that a named person states the review is met. The privacy office, information security, model risk and the architecture review board each approve their gate, and Conform hands on its verdict: ready to ship." |
| M1 | New | The cutover plan gate opens to the plan: run both systems side by side, compare, then switch. Operations approves. | "With the verdict ready, operations approves the cutover plan. The new system will run beside Fineract, and lending moves to it once the two agree." |

## Ship

**Takes in:** The verdict, the cutover plan and the lane chosen at the start. **Hands on:** A service on the Akka platform, running beside Fineract.

| # | | Picture | Narration |
|---|---|---|---|
| 43 | Kept | Ship, with the Deploy to Akka lane. | "Ship takes that verdict and the lane chosen at the start, Deploy to Akka. The platform signs the control bundle the release ships under: the security and compliance controls it must run with." |
| 44 | Kept | Drawn: deployed, activated, routes set up. | "Akka deploys the service to its project on the platform and activates it. A route is set up, so requests to the service's address reach it." |
| 45 | Kept | Drawn: the bundle's controls attach. Screen: Serving traffic. | "The controls in the signed bundle are applied to the running service. The service is active and serving traffic." |
| 49 | Revised | The web app at its route, in the bank's brand. | "The new system now runs on the Akka platform beside Fineract. A loan officer opens the new application in a browser, in the bank's brand. A Small Business Loan for one hundred twenty thousand is answered at once: not eligible, with the rule and its limit. At one hundred thousand it is eligible, and it joins the approvers' queue." |

## Running beside Fineract

**Takes in:** The running service and the cutover plan. **Hands on:** A switch that Conform's comparison allows.

Tyler, 2026-12-04: the side-by-side run is not demoed in the console. It is shown with animations, together with how
Conform compares the two systems' results. M2 to M5 are drawn in the style of scene 4; the condition card and the
tallies in M3 and M4 are drawn in the console's Conform style.

| # | | Picture | Narration |
|---|---|---|---|
| M2 | New | Animation: Fineract and the new system side by side. Each application travels to both; Fineract's decision returns to the applicant; both decisions drop into a record. | "Following the cutover plan, the two systems run side by side. Every application goes to both, the applicant receives Fineract's decision, and both decisions are recorded." |
| M3 | New | Animation: the recorded pairs travel into a condition card: "Every decision the new system makes matches Fineract's, or the difference is explained." Before release. | "The cutover plan makes the comparison an exit condition. It states that every decision the new system makes matches Fineract's, or that the difference is explained." |
| M4 | New | Animation: Conform's daily check. Pairs sort into Matched, Explained and Unexplained; one pair, the small business loan at one hundred fifty thousand, lands in Explained with the finding and the owner's decision attached. Unexplained stays at zero, and the condition reads Met. | "Conform checks the comparison each day, as it checks any exit condition. The one known difference is the loan limit, and it is explained by the owner's decision that the new system follows the written policy." |
| M5 | New | Animation: the switch. Applications now go only to the new system; Fineract greys to read-only. | "When the condition has been met for the period operations sets, lending moves to the new system. Fineract stays available to read, so the bank can switch back." |

## Close

| # | | Picture | Narration |
|---|---|---|---|
| 46 | Kept | The idea, whole, Shipped. | "The idea is shipped. Its record holds every station, every visit, every decision, and what the work cost." |
| 47 | Kept | A follow-up idea that extends the system. | "The next idea starts from the system that now exists." |
| 50 | Revised | Recap tiles, with screens beside findings, and a tile for the reviews. | "That is one idea, from a sentence to a service running on the Akka platform. Each station took what the one before it produced and handed on something new: findings and screens, a specification, a design, tasks, a build, a verdict with the bank's reviews approved, and a release. The owner made the decisions, and the record keeps every one." |
| 51 | Kept | The lightbulbs and the closing card. | "Akka Specify runs this software factory for every idea." |

## Length

88 scenes: 48 kept (three of them moved), 14 revised, 26 new. Cut from v4: 19a (experience requirements), 32c (the
cutover gate at Implement, now at Conform and M1) and 49a (the system's screens, now D4). The narration is 2,697
words against 2,029 in v4, which voiced at 14:56; at the same pace this cut runs about 19:50.

By section: the opening tour of the built system (D1 to D16, with scenes 26, 27 and 5) about 4:10, the idea through
Review about 9:20, Conform with the four reviews and the cutover plan about 2:35, Ship about 1:00, running beside
Fineract about 0:55, and the close about 0:50.

If it has to come down, these come out first, about 1:10 together: D8 (API), D12 (tokens), D13 (the rest of How it
changed), R4 (architecture review, folded into 42), M5 (the switch), and 32a (agents).

## What is staged

As in v4, the rebuild's real record holds the discovery data, the specification, the first plan, the task list, the
build's runs and the Conform verdicts. Added for this cut:

- The Design page of Loan Applications as a shipped system: the Story, vocabulary, screens, API, How it changed
  (timeline, tokens by idea and model, components, screens, releases and sign-offs, changelog), and the System book
  and its download. The console's demo serves these for the sample system only.
- The bank's governance policy conditions under Your company: privacy (the personal-data map probe, no identifiers
  in the logs or in responses to callers who may not see them), security (static scan, secrets, pinned dependencies, authorization), model risk (a
  person decides declines, decision records, an independent reviewer for contests) and architecture (the recorded
  decisions, signed). The demo already holds most of these as project or Akka conditions; they move to the company's
  source.
- The four review gates before release and their sign-offs, and the cutover plan as a document in the idea's record.
- The animated side-by-side scenes M2 to M5, and the comparison condition and its tallies.

## Questions for Tyler

Tyler, 2026-12-04: "Ok on the others": questions 2 to 5 and the length are approved as drafted. Question 1 is settled: the side-by-side run is animated, with the comparison checked by Conform (M2 to M5).

1. **The side-by-side run of Fineract and the new system has no console screen.** Settled above.
2. **Who signs a review.** In the console a review gate names its approver, and an exit condition's sign-off does
   not. R1 to R4 and 42 put the four reviews on review gates placed before release, each opening to the conditions
   it rests on. Today's gates hold back plan phases, so a gate on the release itself is staged.
3. **Verify.** The signed control bundle at Ship comes from the bank's compliance program in Akka Verify (Verify ›
   Compliance, merged in #2084). The draft leaves Verify at one sentence, as v4 did, because the film is about Akka
   Specify.
4. **The station bar and the new timeline.** The drawn station bar above the screen and the console's timeline
   (#2093) now both mark the current station. The draft keeps the bar and names the timeline in scenes 10 and 36.
5. **The recorded voice.** Kept lines reuse their clips. Scene 4 now plays before scene 3, and scene 3's new line no
   longer leads straight into the existing system, so the two should be heard together before the voice is
   recorded.

## What the film leaves out, and does not claim

- Conform draws no built screen beside its mock, so no line claims a comparison.
- A new project has no current screens, so a mock's "Today" side reads "The system has no such screen".
- No dollar figure appears in the System book or How it changed; the book and the history show tokens only.
- Decisions given to the agent, a run past its time limit, following an idea into production (internal-systems lane
  only), and deriving a standard from another app.
- Commands the console grays are kept out of every recording.

## To build

1. A capture worktree at the 2026-12-04 integration branch, which carries the open PRs above.
2. The v4 fixture (`v4/fixture`) extended with the staged data above.
3. Recordings for the D, R and M scenes and the revised scenes; v4's recordings for kept scenes are reused where the
   screen is unchanged. Scenes 10, 15b and 36 are recaptured for the new timeline and mock marks.
4. Animations for M2 to M5.
5. Voice for new and revised lines, then a full render.
