# Modernizing with Akka Specify: storyboard, fourth draft

2026-11-30. It replaces `storyboard-v3.md` for the next cut. Nothing is built from it until Tyler has read it.
Scene numbers match `v3/narration.json`; a letter marks an added scene. A kept line is word for word the recorded
one, so its voice clip is reused. Every new and revised line is a draft.

## The spine

One idea is followed from its first sentence to a service on the Akka platform, through nine stations, with one
return from Review to Plan. The bank's rules go with the idea: its experience standard, its probes and exit
conditions, and the approvals the plan names.

## Decided

Tyler, 2026-11-30: the script explains each term in plain words where it first appears, and says what is on screen
and why the step happens. The film may run longer to do so.

Tyler, 2026-11-30: the bank's rules go with the idea from Start to Ship; a cut of about 13 minutes; the new data is
staged on the Fineract rebuild; managing probes and exit conditions is shown. The film never says that anything is
staged.

## How it is shown

As in `storyboard-v3.md`, with the later rulings: whole screens first, the console's own scrolling, a still camera
that goes in and comes back by dissolve, work seen happening, a gentle pace.


## Opening

| # | | Picture | Narration |
|---|---|---|---|
| 1 | Kept | Drawn: the platform and its four solutions. | "The Akka Agentic AI Platform scales AI efficiently. It has four solutions: Akka Specify builds systems, the Akka SDK runs them, Akka Verify governs them, and Akka Optimize runs them on the right models." |
| 2 | Revised | Drawn: the software factory. | "Akka Specify runs a software factory for every idea. It turns an idea, or an existing system, into a production-ready system. An idea is a change that someone wants, described in plain words." |
| 3 | Revised | Drawn: the route the film takes. | "This film follows one idea through that factory in the Akka console, from the first sentence to a service running on the Akka platform. The console is the web page where people watch and direct the work." |
| 4 | Revised | Drawn: the existing system, with the loan application part lit. | "A bank runs its lending on Apache Fineract. Fineract is an open-source core banking system, the software that holds a bank's accounts and loans. Its owner wants the loan application part rebuilt as a new system on Akka." |
| 5 | Revised | Drawn: the nine stations, which become the bar above the screen. | "Every change to a system is an idea, and an idea moves through nine stations. A station is one step of the work, done by an AI coding assistant and checked by people. Each station takes what the one before it produced and hands on something new. Discover studies what exists. Specify writes the specification, and Clarify settles what it leaves open. Plan designs the system, and Tasks breaks the plan into work. Implement builds it, and Review reads what was built. Conform checks it against the organization's conditions, and Ship releases it." |

## The idea

**Takes in:** The owner's idea, materials, people, standard, probes, lane and limits. **Hands on:** An idea in motion at Discover.

| # | | Picture | Narration |
|---|---|---|---|
| 6 | Revised | Ideas, whole. Start with an idea opens on its first screen, and the words are typed on the Idea screen. | "The person who wants the change is its owner, here the owner of lending operations. The owner starts with the idea in plain words: analyze our existing loan application system, and help me design and build its replacement." |
| 7 | Kept | Materials: a file, a codebase, a link and a database are added. | "The owner adds materials: the written lending policy, the source code, the address of a running test copy, and a read-only database. They give Akka the background, the context and the requirements it will use to assess the existing system and to create a plan." |
| 8 | Revised | Materials: People who know, a name added. | "The owner names the people who know how the work is done today." |
| 8a | New | Experience: It has screens. The standard that applies lists the bank's rules and this project's. | "An experience standard is the bank's written rules for how its screens look, read and behave. The new system has screens that people use, so the standard applies to this idea." |
| 8b | New | Discovery: the track changes to Replacing an existing system, and the probes appear. | "The first station studies what exists, and that study is called discovery. A probe is a small program that examines an existing system and reports what it finds. This idea replaces a system, so discovery will probe it with Akka's probes, the bank's, and any the project adds." |
| 9 | Revised | Delivery: Deploy to Akka, spending limit, run time limit, Step, Decisions: Yours. Start. | "The owner chooses the lane, which is where finished work goes: here, Akka runs it in production. The owner also limits what the idea may spend and how long one run of the assistant may last before a person is asked. The owner keeps the decisions, and asks Akka to stop after each station." |

## Discover

**Takes in:** The idea, the materials, the people, and the bank's standard and probes. **Hands on:** 113 findings, a map of the existing system, 2 accepted screens, the experience rules that apply, and the agreed understanding.

| # | | Picture | Narration |
|---|---|---|---|
| 10 | Revised | The idea open, whole: header, stations, and Discover with its screens. | "Discover is the first station. Its job is to understand the existing system, and the screens people will need, before anything is written." |
| 11 | Revised | Findings, with Research running: findings arrive and the transcript streams. | "Research is running. A finding is one fact about the existing system or its rules. Each finding joins the list as it is written, with the source it came from. The transcript beside it shows each file the coding assistant reads and each command it runs." |
| 11a | New | Design › Probes, whole: built in, the bank's, this project's. Two project probes read Awaiting approval. | "The Design page describes a system and the rules it is held to. Here it lists the probes this project can run. Two of them were proposed by Akka for this idea: one submits test applications, and one queries the database." |
| 11b | New | One probe opens: what it does, its effect, its program. A copy is declared, the owner approves, then Test. | "A probe that a project adds runs only after a person reads what it does and approves it. It reaches only a copy of the system set up for testing, never the one in production. The owner can try it before discovery uses it." |
| 12 | Revised | Findings, with the System step running and the transcript streaming. | "The System step takes an inventory of the existing software. It then submits test applications to the copy, using the largest and smallest values that each lending rule allows, and values just beyond them." |
| 13 | Kept | The finding that conflicts with the policy. The camera goes into the row and comes back. | "Probing finds where the system and the written policy disagree: the system accepts a small business loan of one hundred fifty thousand, and the policy allows one hundred thousand." |
| 14 | Revised | Findings: Concepts, with Landscape and Market scan marked Skipped. | "Concepts writes down what each business term means, so that people and the assistant use the same words. The two steps that look at how others solve the problem were skipped for a replacement, and the skip is recorded." |
| 14a | New | Experience: rules that apply, screens, and two questions with recommendations. One is answered. | "Akka reads each rule of the experience standard and says whether it applies to this idea, and to which screen. Where the standard does not decide, Akka asks the owner and recommends an answer." |
| 15a | New | Mocks: each proposed screen. One is sent back with a comment. | "A mock is a drawing of a screen, made before the screen is built. Akka draws a mock of each screen the new system needs. The owner can send one back with a comment." |
| 15b | New | Version 2 of that screen arrives, and both are accepted. | "Akka draws it again, and the owner accepts it. Work on a screen goes further only after its mock is accepted." |
| 16 | Kept | Understanding: the statements arrive, and the loan limit is settled. | "The last step is Confirm. Akka writes its understanding as forty-five statements, and the owner settles each one. On the loan limit the owner decided that the rebuild follows the policy." |
| 17 | Revised | Back to the whole idea. Discover shows Done. | "Discover hands on one hundred thirteen findings, a map of the existing system, two accepted screens, the experience rules that apply, and the agreed understanding." |

## Specify

**Takes in:** The findings, the experience rules and the agreed understanding. **Hands on:** The approved specification.

| # | | Picture | Narration |
|---|---|---|---|
| 18 | Revised | Specification, with its sections arriving. | "Specify takes the findings and the agreed understanding, and writes the specification: the stories people need and the requirements the system must meet. A requirement is one thing the system must do." |
| 19 | Kept | One requirement opens to the policy section and the decision behind it. | "Every requirement traces back to discovery. This one rests on a section of the lending policy and on the owner's decision about the limit." |
| 19a | New | The experience requirements, each beside the rule it answers. | "Each experience rule that applies becomes a requirement too, so the screens are built and checked against it." |
| 20 | Kept | Approval: the owner approves, and Specify shows Done. | "The owner reads the specification and approves it. The approved specification is what Clarify receives." |

## Clarify

**Takes in:** The approved specification. **Hands on:** The specification with each open question answered.

| # | | Picture | Narration |
|---|---|---|---|
| 21 | Kept | A question with a button for each option. One is chosen. | "Clarify looks for what the specification still leaves open and puts each gap to the owner as a question. Each answer is recorded as a decision, and the settled specification goes to Plan." |

## Plan

**Takes in:** The settled specification. **Hands on:** The architecture, the user experience, and the approvals the build waits on.

| # | | Picture | Narration |
|---|---|---|---|
| 22 | Revised | Drawn: the Akka components. | "Plan takes the settled specification and designs the system from the components Akka provides. A component is a building block of an Akka system. An entity keeps durable state. A workflow runs a long process step by step. A view answers queries, a consumer reacts to events, and an endpoint serves requests." |
| 23 | Kept | One decision of the plan. | "The plan chooses the components for this system and says why. Each application is an event sourced entity, because the specification requires its history." |
| 24 | Kept | The decision on the eligibility check. | "In this first plan, the eligibility check asks the core banking system for the client's open loans each time an application is submitted." |
| 25 | Kept | Design: the architecture map. | "The Design page shows the proposed architecture. The map lays out every component by type: endpoints, workflows, entities, and the views and consumers that read from them." |
| 26 | Kept | The application entity, its panel and lifecycle. | "Opening the application entity shows which components call it, the state it holds, and which components read its events. Its lifecycle is drawn below: each status an application can be in, and the event that moves it to the next." |
| 27 | Kept | The hand-over workflow and its steps. | "The hand-over workflow opens to its steps in the order they run, with what happens when the core banking system refuses." |
| 48 | Revised | Design › Experience: the bank's rules, colours, type and shape. This replaces the drawn brand scene. | "Plan also settles how the screens look. The Design page holds the experience standard the new screens follow: its rules, and the bank's colours and type." |
| 28a | New | The plan's review gates: the data model and the cutover plan, each with who approves. | "A review gate is a point where the work waits until a named person approves something. In this plan, the data model, which is the shape of the stored information, waits for the owner. The cutover plan, which is how the bank moves to the new system, waits for operations." |
| 29 | Revised | Design › Exit conditions, by source and by stage. Plan shows Done. | "An exit condition is a check the work must pass before it moves on. Exit conditions are the organization's definition of done, grouped by the stage where each is checked. Plan hands the design to Tasks." |

## Tasks

**Takes in:** The plan. **Hands on:** 62 tasks in 8 phases.

| # | | Picture | Narration |
|---|---|---|---|
| 30 | Revised | The task list arrives phase by phase. | "Tasks takes the plan and breaks it into sixty two tasks in eight phases. Each task names the file it changes, and the model and effort that will do it. The model is the AI that does the task, and the effort is how much reasoning it uses." |
| 31 | New | The plan band, open: every task a box. Restored, with this idea's own tasks. | "The plan band shows the whole idea at once. Every task is a box, and tasks that do not depend on each other run in parallel." |

## Implement

**Takes in:** The task list and the review gates. **Hands on:** A built service with its tests.

| # | | Picture | Narration |
|---|---|---|---|
| 32 | Kept | Implement running: boxes fill and the transcript streams. | "Implement takes the task list, and the coding assistant builds. Tasks fill phase by phase, and the transcript shows the work as it happens." |
| 32a | New | The agent boxes. One opens: its task, last activity, Transcript. | "An agent is one worker of the coding assistant, and several work at once on separate tasks. Each shows its task and its recent activity, and its transcript opens beside it." |
| 32b | New | A question with options and a recommendation, and the tasks it blocks. The owner approves the recommendation. | "One agent reaches a choice the plan left open. It asks the owner, with options and a recommendation. The tasks that depend on the answer wait, and the others go on." |
| 32c | New | The cutover gate, approved. The held phase starts. | "The last phase waits at a review gate until operations approves the cutover plan." |
| 33 | Kept | A run's card: time, cost, files changed. Implement shows Done. | "Each run shows how long it took, what it cost, and the files it changed. Implement hands on a built service with its tests." |

## Review sends the idea back

**Takes in:** The build, the specification and the plan. **Hands on:** Findings, a return to Plan, then a pass.

| # | | Picture | Narration |
|---|---|---|---|
| 34 | Revised | Review, whole; its findings arrive. | "Review takes the build and reads it against the specification and against the practices of the Akka runtime. The build is the working software and its tests." |
| 35 | Kept | The finding on the eligibility check. | "It finds a design that will be slow: every eligibility check waits on a call to the core banking system." |
| 36 | Revised | The idea's menu: Send back to an earlier station, Plan, with the reason. The bar's marker moves back. | "This is a design problem, so the owner sends the idea back to Plan, with the reason." |
| 37 | Kept | Plan, second visit. | "The plan changes. Each client's open loans are kept in an entity of their own, kept current by events from core banking, so the check reads from memory." |
| 38 | Kept | Design: the new component on the map. | "The Design page shows the new component and what now calls it." |
| 39 | Kept | Tasks, Implement and Review run again. | "Only the stations after the change run again. Tasks adds the work, Implement builds it, and Review passes the build. The earlier visits stay in the idea's record." |

## Conform

**Takes in:** The reviewed build and the exit conditions. **Hands on:** A verdict on every condition and every experience rule: ready to ship.

| # | | Picture | Narration |
|---|---|---|---|
| 39a | New | Design › Exit conditions: Add a condition. The sentence is typed and A test is chosen. | "Discovery found a loan limit that the old system did not keep. The owner adds it as an exit condition of this project, checked by a test. A test is a small program that tries a rule and reports whether it holds." |
| 39b | New | The exact command is approved, then Test runs it and it passes. | "A person approves the exact command the check runs, and can run it at once. From now on, work in this project is checked against it." |
| 40 | Revised | Conform, Results: conditions checked stage by stage, the new one among them. | "Conform takes the reviewed build and checks it against the exit conditions, stage by stage. Its answer is called the verdict." |
| 41 | Kept | The first run with four failed, then the second with them met. | "The first run failed four conditions. The failures went back to the build, and the second run met them." |
| 41a | New | Experience: each rule with its result, and each new screen as accepted. | "For the screens, Conform lists each experience rule it checks with its result, and each screen the idea added, as the owner accepted it." |
| 42 | Revised | Sign-offs: one is signed, and the verdict reads Ready to ship. | "Some conditions are a person's to sign. Signing means that a named person states the condition is met. The owner signs, and Conform hands on its verdict: ready to ship." |

## Ship

**Takes in:** The verdict and the lane chosen at the start. **Hands on:** A service on the Akka platform, and the system's screens.

| # | | Picture | Narration |
|---|---|---|---|
| 43 | Kept | Ship, with the Deploy to Akka lane. | "Ship takes that verdict and the lane chosen at the start, Deploy to Akka. The platform signs the control bundle the release ships under: the security and compliance controls it must run with." |
| 44 | Kept | Drawn: deployed, activated, routes set up. | "Akka deploys the service to its project on the platform and activates it. A route is set up, so requests to the service's address reach it." |
| 45 | Kept | Drawn: the bundle's controls attach. Screen: Serving traffic. | "The controls in the signed bundle are applied to the running service. The service is active and serving traffic." |
| 49 | Kept | The web app at its route, in the bank's brand. | "The service now runs on the Akka platform, and the route leads to it. A loan officer opens the new application in a browser, in the bank's brand. A Small Business Loan for one hundred twenty thousand is answered at once: not eligible, with the rule and its limit. At one hundred thousand it is eligible, and it joins the approvers' queue." |
| 49a | New | Design › Screens: the two screens, each accepted in the idea that shipped it. | "The accepted screens are now recorded as the system's screens. The next idea that changes one starts from them." |

## Close

| # | | Picture | Narration |
|---|---|---|---|
| 46 | Kept | The idea, whole, Shipped. | "The idea is shipped. Its record holds every station, every visit, every decision, and what the work cost." |
| 47 | Kept | A follow-up idea that extends the system. | "The next idea starts from the system that now exists." |
| 50 | Revised | Recap tiles, with screens beside findings. | "That is one idea, from a sentence to a service running on the Akka platform. Each station took what the one before it produced and handed on something new: findings and screens, a specification, a design, tasks, a build, a verdict, and a release. The owner made the decisions, and the record keeps every one." |
| 51 | Kept | The lightbulbs and the closing card. | "Akka Specify runs this software factory for every idea." |

## Length

65 scenes: 26 kept, 22 revised, 17 new. The narration is 2,029 words against 1,331 in
the current cut, which runs 10:22. The voiced cut runs 14:56. If it has to come down, the first cuts are 32c (the
gate), 19a (experience requirements) and 49a (the system's screens).

## What is staged

The rebuild's real record holds the discovery data, the specification, the first plan, the task list, the build's
runs and the Conform verdicts. These are written for the film: the bank's experience standard and its probe; the
rules placed and their questions; the mock sent back and its second version; the two project probes, their approval
and test; the review gates; the agents, their activity and their question; the plan band's parallel work; the added
exit condition; Conform's experience results; the return to Plan; and Ship.

## What the film leaves out, and does not claim

- Conform draws no built screen beside its mock, so no line claims a comparison.
- A new project has no current screens, so a mock's "Today" side reads "The system has no such screen".
- Decisions given to the agent, a run past its time limit, following an idea into production (internal-systems lane
  only), and deriving a standard from another app (offered only where the company has no rules).
- Commands the console grays, such as Check and Ask on an agent and the other starting points on Start's first
  screen, are kept out of every recording.

## To build

1. A capture worktree at the console's `tyler/specify-testing`.
2. The fixture (`v2/fixture`) brought to that console's data shapes, with the staged data above.
3. Every console recording again. The drawn scenes and the ending stay.
4. Voice for new and revised lines.
5. A full render.
