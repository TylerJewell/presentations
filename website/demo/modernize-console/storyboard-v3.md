# Modernizing with Akka, in the console: storyboard for the ten-minute cut

Third draft, 2026-11-21. It replaces `storyboard-v2.md` and carries forward every ruling Tyler gave on that draft
and on the three style samples (see Decided). Every narration line is a draft and is Tyler's to reword. Nothing is
built from this storyboard until he has read it.

## The spine

One idea is followed from its first sentence to a service running on the Akka platform. The idea is a
modernization: rebuild the loan application part of a core banking system that runs on Apache Fineract. The film
stops at each of the nine stations. At every station it says what the station takes in, shows the station at work
on its real screen, and says what the station hands on. At Review the idea is sent back to Plan for an
architecture change, and the later stations run again. The film ends on the platform, where the deployment is
checked, and on the next idea.

## The project

| | |
|---|---|
| System | Loan Applications, a new Akka system that replaces the loan application part of the bank's core banking system. |
| Existing system | Apache Fineract: its source code, a running test copy, a read-only copy of its database, and the bank's written lending policy. |
| Owner | The owner of lending operations, spoken of in the third person ("the owner"). |
| Lane | Deploy to Akka: Akka runs the service in production. |
| Record | The Fineract rebuild Akka ran through the software factory in November: 113 findings, 18 sources, 45 statements of understanding, 2 mock screens, 62 tasks in 10 phases. |

## What each station takes in and hands on

The viewer moves from station to station on these hand-offs. Each is spoken in the station's first and last
lines, and shown in a strip at the foot of the frame (see How it is shown).

| Station | Takes in | Hands on |
|---|---|---|
| Start | The owner's idea in plain words, the materials, the people who know, where the work ships, and the spending limit | An idea in motion at Discover |
| Discover | The idea, the materials, and the people the owner named | 113 findings, a map of the existing system and how it behaves, 2 approved screens, and the understanding the owner agreed |
| Specify | The findings and the agreed understanding | The specification: the stories people need and the requirements the system must meet, approved by the owner |
| Clarify | The approved specification | The same specification with each open question answered and recorded as a decision |
| Plan | The settled specification | The plan: the components chosen and why, shown as the design on the Design page |
| Tasks | The plan | The task list: 62 tasks in 10 phases, each naming its file, model and effort |
| Implement | The task list | A built service with its tests, and a record of each run |
| Review | The build, the specification and the plan | Findings on the build, and either a pass or a return to the station that owns the problem |
| Conform | The reviewed build and the organization's exit conditions | A verdict on every exit condition, and the overall verdict: ready to ship |
| Ship | The ready-to-ship verdict and the lane chosen at the start | A service running on the Akka platform |

The Takes in and Hands on entries are drafted from the rebuild's record (the files each station wrote) and from
the console. They are Tyler's to correct.

## How it is shown

This is the style of the third sample, which Tyler approved on 2026-11-21.

1. **Every screen opens whole.** A console screen first appears complete and unscrolled, with the console's own
   top bar in view. The console is recorded in a 1920 by 1080 window.
2. **The film navigates the way a person would.** To reach a part lower on a page, the console's own page
   scrolls, slowly, with the whole screen in place. A side panel scrolls the same way.
3. **The camera moves only to go into one part, and it comes back out.** A move goes from the full screen into
   one drawing or one table, holds, and returns to the full screen before the film moves on.
4. **Work is seen happening.** A running station shows its transcript streaming in turn by turn, and its figures
   and rows arriving. Nothing is swapped in a single step.
5. **The pace is gentle.** A page scroll averages 300 px a second and eases in and out. One thing changes at a
   time.
6. **A bar above the console marks the station.** It sits in its own band, never over the console, and it moves
   back from Review to Plan when the idea is sent back.
7. **A strip at the foot of the frame carries the hand-off.** Through each station it reads what the station
   takes in on the left and what it hands on on the right. The right side lights when the station finishes.
8. **Graphics appear only where no screen exists:** the opening, the existing system, the Akka components, the
   probe at work, and the platform's checks on the release.

## Scenes

"Screen" names the console state and how the film moves on it. "Graphic" is drawn. Times are targets.

### Opening (0:00 to 0:55)

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 1 | Graphic: the Akka Agentic AI Platform and its four solutions. | "The Akka Agentic AI Platform scales AI efficiently. It has four solutions: Akka Specify builds systems, the Akka SDK runs them, Akka Verify governs them, and Akka Optimize runs them on the right models." | 15 |
| 2 | Graphic: the software factory, an idea entering and a system leaving. | "Akka Specify runs a software factory for every idea. It turns an idea, or an existing system, into a production-ready system." | 10 |
| 3 | Graphic: the console, and the route the film takes. | "This film follows one idea through that factory in the Akka console, from the first sentence to a service running on the Akka platform." | 10 |
| 4 | Graphic: the existing system, with the loan application part lit inside it. | "A bank runs its lending on Apache Fineract. Its owner wants the loan application part rebuilt as a new system on Akka." | 9 |
| 5 | Graphic: the nine stations as a row of tiles that light in turn, each with what it hands to the next. The row then becomes the bar above the console. | "Every change to a system is an idea, and an idea moves through nine stations. Each station takes what the one before it produced and hands on something new. Discover studies what exists. Specify writes the specification, and Clarify settles what it leaves open. Plan designs the system, and Tasks breaks the plan into work. Implement builds it, and Review reads what was built. Conform checks it against the organization's conditions, and Ship releases it." | 32 |

### The idea (0:55 to 1:50)

**Takes in:** the owner's idea, materials, people, lane and limit. **Hands on:** an idea in motion at Discover.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 6 | Screen: the Ideas page, whole. Start with an idea opens, and the words are typed. | "The owner starts with the idea in plain words: analyze our existing loan application system, and help me design and build its replacement." | 11 |
| 7 | Screen: Materials. A file, a codebase, a link and a database are added one at a time. | "The owner adds materials: the written lending policy, the source code, the address of a running test copy, and a read-only database. They give Akka the background, the context and the requirements it will use to assess the existing system and to create a plan." | 19 |
| 8 | Screen: People who know, a name added. Discovery opens, the track changes to Replacing an existing system, and the probes appear. | "The owner names the people who know how the work is done today. Because this idea replaces an existing system, discovery will also probe that system." | 12 |
| 9 | Screen: the right-hand column: Deploy to Akka, the spending limit, Step. Start. The idea appears in the list at Discover. | "The owner chooses where the finished work ships, sets what the idea may spend, and asks Akka to stop after each station. With that, the idea is in motion." | 13 |

### Discover (1:50 to 3:50)

**Takes in:** the idea, the materials, and the people the owner named. **Hands on:** 113 findings, a map of the
existing system, 2 approved screens, and the agreed understanding.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 10 | Screen: the idea open, whole: its header, the row of stations, the Discover station with its eight steps. | "Discover is the first station. It takes in the idea, the materials and the people the owner named, and its job is to understand the existing system before anything is written." | 14 |
| 11 | Screen: the page scrolls down to the station. Inputs is done and Research is running: findings arrive, the count of sources read rises, and the transcript streams. | "Research is running. Each finding joins the list as it is written, with the source it came from, and the transcript shows each file the coding assistant reads and each command it runs." | 18 |
| 12 | Screen: System, running. The probes change from Not run to Ran, and the inventory fills. Graphic over the screen: test applications reach the running copy. | "The System step probes the existing software. It takes an inventory, then submits test applications to the running copy at the edge of each lending rule." | 13 |
| 13 | Screen: the finding that conflicts with the policy. The camera goes into the row and comes back out. | "Probing finds where the system and the written policy disagree: the system accepts a small business loan of one hundred fifty thousand, and the policy allows one hundred thousand." | 13 |
| 14 | Screen: Concepts, then Landscape and Market scan marked Skipped. | "Concepts fixes the vocabulary. The two steps that look at how others solve the problem were skipped for a replacement, and the skip is recorded." | 11 |
| 15 | Screen: Mocks, two screens approved. The page scrolls up to Needs you and its wanted sources. | "Mocks draws the screens the new system needs, and the owner approves them. Discovery also keeps a wish list of sources it still wants." | 11 |
| 16 | Screen: Confirm. The statements arrive, and the one on the loan limit is settled. | "The last step is Confirm. Akka writes its understanding as forty-five statements, and the owner settles each one. On the loan limit the owner decided that the rebuild follows the policy." | 14 |
| 17 | Screen: the page scrolls back up to the whole idea. Discover shows Done, and the strip's right side lights. | "Discover hands on one hundred thirteen findings, a map of the existing system, two approved screens, and the understanding the owner agreed." | 11 |

### Specify (3:50 to 4:20)

**Takes in:** the findings and the agreed understanding. **Hands on:** the approved specification.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 18 | Screen: the idea, whole, with Specify running; the specification's sections arrive in the reader. | "Specify takes the findings and the agreed understanding, and writes the specification: the stories people need and the requirements the system must meet." | 11 |
| 19 | Screen: one requirement opens to the policy section and the decision behind it. | "Every requirement traces back to discovery. This one rests on a section of the lending policy and on the owner's decision about the limit." | 11 |
| 20 | Screen: the Needs you card. The owner approves, and Specify shows Done. | "The owner reads the specification and approves it. The approved specification is what Clarify receives." | 8 |

### Clarify (4:20 to 4:40)

**Takes in:** the approved specification. **Hands on:** the specification with each open question answered.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 21 | Screen: Clarify with its questions. One is answered and appears under Decisions and approvals. | "Clarify looks for what the specification still leaves open and puts each gap to the owner as a question. Each answer is recorded as a decision, and the settled specification goes to Plan." | 15 |

### Plan (4:40 to 6:25)

**Takes in:** the settled specification. **Hands on:** the plan, shown as the design on the Design page.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 22 | Graphic: the Akka components, each lit as it is named. | "Plan takes the settled specification and designs the system from the components Akka provides. An entity keeps durable state. A workflow runs a long process step by step. A view answers queries, a consumer reacts to events, and an endpoint serves requests." | 19 |
| 23 | Screen: the Plan station, whole, then its reader; one decision lit. | "The plan chooses the components for this system and says why. Each application is an event sourced entity, because the specification requires its history." | 12 |
| 24 | Screen: the decision on the eligibility check. | "In this first plan, the eligibility check asks the core banking system for the client's open loans each time an application is submitted." | 11 |
| 25 | Screen: the Design page, whole. The page scrolls down to the architecture map, and the map holds. | "The Design page shows the proposed architecture. The map lays out every component by type: endpoints, workflows, entities, and the views and consumers that read from them." | 14 |
| 26 | Screen: the application entity is opened. Its panel shows callers, state and readers, then scrolls to the lifecycle. The camera goes into the lifecycle and comes back out. | "Opening the application entity shows which components call it, the state it holds, and which components read its events. Its lifecycle is drawn below: each status an application can be in, and the event that moves it to the next." | 20 |
| 27 | Screen: the hand-over workflow is opened. The camera goes into its steps and comes back out. | "The hand-over workflow opens to its steps in the order they run, with what happens when the core banking system refuses." | 11 |
| 28 | Screen: the eligibility consumer is opened: its source, the event it handles and the component it calls. | "The eligibility consumer shows the event it handles and the component it calls." | 8 |
| 29 | Screen: Design, Exit conditions by stage. Plan shows Done. | "Exit conditions are the organization's definition of done, grouped by the stage where each is checked. Plan hands the design to Tasks." | 10 |

### Tasks (6:25 to 6:50)

**Takes in:** the plan. **Hands on:** the task list.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 30 | Screen: the Tasks station, whole; the task list arrives phase by phase. | "Tasks takes the plan and breaks it into sixty two tasks in ten phases. Each task names the file it changes, and the model and effort that will do it." | 13 |
| 31 | Screen: the plan band, every task a box. | "The plan band shows the whole idea at once. Every task is a box, and tasks that do not depend on each other run in parallel." | 11 |

### Implement (6:50 to 7:15)

**Takes in:** the task list. **Hands on:** a built service with its tests.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 32 | Screen: Implement running. Boxes in the plan band fill, the count of tasks done rises, and the transcript streams. | "Implement takes the task list, and the coding assistant builds. Tasks fill phase by phase, and the transcript shows the work as it happens." | 12 |
| 33 | Screen: a run's card: time, cost, files changed. Implement shows Done. | "Each run shows how long it took, what it cost, and the files it changed. Implement hands on a built service with its tests." | 11 |

### Review sends the idea back (7:15 to 8:15)

**Takes in:** the build, the specification and the plan. **Hands on:** findings, and a return to Plan; on the
second visit, a pass.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 34 | Screen: the Review station, whole; its findings arrive. | "Review takes the build and reads it against the specification and against the practices of the Akka runtime." | 8 |
| 35 | Screen: one finding opened: the eligibility check calls core banking on every submission. | "It finds a design that will be slow: every eligibility check waits on a call to the core banking system." | 9 |
| 36 | Screen: Sent back to Plan. The bar's marker travels from Review back to Plan. | "Review sends a design problem back to the station that owns the design, so the idea returns to Plan." | 9 |
| 37 | Screen: Plan, second visit, the changed decision. | "The plan changes. Each client's open loans are kept in an entity of their own, kept current by events from core banking, so the check reads from memory." | 13 |
| 38 | Screen: Design, the architecture map, with the new entity arriving and its connections lit. | "The Design page shows the new component and what now calls it." | 6 |
| 39 | Screen: Tasks, Implement and Review, second visits, each running briefly and finishing; the bar's marker moves through them. | "Only the stations after the change run again. Tasks adds the work, Implement builds it, and Review passes the build. The earlier visits stay in the idea's record." | 14 |

### Conform (8:15 to 8:45)

**Takes in:** the reviewed build and the organization's exit conditions. **Hands on:** the verdict, ready to ship.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 40 | Screen: the Conform station, whole; its conditions are checked stage by stage, one result arriving after another. | "Conform takes the reviewed build and checks it against the exit conditions, stage by stage." | 8 |
| 41 | Screen: the first run with four conditions failed, then the second run in the same place with the four met. | "The first run failed four conditions. The failures went back to the build, and the second run met them." | 9 |
| 42 | Screen: the sign-offs; one is signed, and the verdict reads Ready to ship. | "Some conditions are a person's to sign. The owner signs, and Conform hands on its verdict: ready to ship." | 9 |

### Ship to Akka (8:45 to 9:35)

**Takes in:** the ready-to-ship verdict and the lane chosen at the start. **Hands on:** a service running on the
Akka platform.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 43 | Screen: the Ship station, whole, with the Deploy to Akka lane and its steps; Control bundle signed lights. | "Ship takes that verdict and the lane chosen at the start, Deploy to Akka. The platform signs the control bundle the release ships under: the security and compliance controls it must run with." | 15 |
| 44 | Graphic: the release travels to its project on the platform. Three checks light in order: Deployed, Activated, Routes set up. | "Akka deploys the service to its project on the platform and activates it. A route is set up, so requests to the service's address reach it." | 12 |
| 45 | Graphic: the bundle's controls attach to the running service, and the last two checks light: Security standards applied, Service active. Then Screen: Ship, Serving traffic. | "The controls in the signed bundle are applied to the running service. The service is active and serving traffic." | 10 |

### Close (9:35 to 9:55)

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 46 | Screen: the idea, whole, Shipped: every station done, cost against the limit. | "The idea is shipped. Its record holds every station, every visit, every decision, and what the work cost." | 9 |
| 47 | Screen: Start a follow-up; a new idea typed, Extends this system. | "The next idea starts from the system that now exists." | 6 |

## Changes made while building (2026-11-21)

- Scene 31, the plan band, is cut. The console's band shows its own demo plan of 277 tasks, which contradicts this
  rebuild's 62 tasks, and the band's running agents would also appear on stations where nothing is running.
- Scenes 23 and 24 show the plan's decisions on the Design page's components table, because the Plan station has
  no reader for them.
- The console sits whole between the station bar and a one-line hand-off strip, at 90% size, so the strip covers
  no part of a console screen.
- The Ship station's transcript is the film's story. The real rebuild was not deployed, and its transcript said so.

## Changes after the first complete cut (Tyler, 2026-11-21)

- **A wrap-up.** After the follow-up idea, a recap shows what each station handed on (findings, a specification,
  a design, tasks, a build, a verdict, a release) and the line about the owner's decisions; the film ends on a
  closing card.
- **Plan also settles the user experience.** A scene after the workflow shows the two screens the rebuild designed
  (the loan officer's answer and the approver's decision), drawn in the bank's brand. The hand-off strip for Plan
  reads "The plan: the architecture and the user experience".
- **The bank's brand.** The bank is invented for the film: Northmere Bank, with its own colours and typefaces. A
  web search on 2026-11-21 found no bank of that name.
- **The web app at Ship.** After the platform's checks, a browser opens the app at the address the route serves
  (`lending.northmere.example`). A loan officer enters a Small Business Loan for 120,000, which is not eligible
  under the rule the owner settled in discovery, then corrects it to 100,000, which is eligible. The app is a film
  prop in `v3/webapp`, with the content of the rebuild's mocks M-LOAN-1 and M-LOAN-2.
- **Scene 28, the consumer, is cut** to make room, as second on the agreed cut order after the plan band.

## Changes after the second cut (Tyler, 2026-11-22)

- **The recap** has no sentence under its tiles, and its second tile reads "A spec".
- **The ending** uses the lightbulb sequence from the end of the IdeAItion commercial: under the last line the field of
  ideas lights, and the closing card rises over it. The frames are taken from the commercial's own render
  (`every-idea/film/out/every-idea-4min-silent.mp4`, 214.85 s to 219.6 s) and play as the full-frame recording `bulbs`.
- The film is 10:22. Only its last 40 seconds were rendered again and joined to the rest (`render.mjs --from=<frame>`).

## Length

The narration is about 1,200 words in 47 scenes. Spoken at the film voice's pace with the sample's gentle pauses,
it runs between 10:00 and 10:45; the scene times above assume the shorter end. The exact length is known once the
scrolls and camera moves are recorded. If it runs over ten minutes, the first cuts are scene 31 (the plan band),
scene 15 (mocks and the wish list) and scene 28 (the consumer).

## What is real and what is simulated

- Real: the discovery data (findings, sources, understanding, mocks), the specification, the first plan's
  decisions, the task list, the build's runs and transcripts, and the Conform verdicts come from the Fineract
  rebuild Akka ran. The screens are the console's.
- Simulated, as agreed: the idea's wording and its start; each station shown running (the record is replayed into
  the console a step at a time); the Review finding and the return to Plan, with the second visits of Plan,
  Tasks, Implement and Review; the plan band's parallel agents; the Ship station and the platform's checks.
- To be written for this film: the component designs of Loan Applications. The console draws a design for each
  kind of component (an entity's lifecycle, a workflow's steps, a consumer's handlers), and today only the
  console's sample system carries that data. Scenes 26 to 28 need it for the application entity, the hand-over
  workflow and the eligibility consumer, written from the design the rebuild actually produced.
- The architecture change is drawn from the real design. The built system keeps each client's open loans in
  `ClientOpenLoansEntity`. The film's first plan is that design without the entity, and the second plan is the
  design as built. No performance figure is stated.

## Figures and their sources

| Figure | Source |
|---|---|
| 113 findings, 111 confirmed, 2 inferred; 18 sources, 17 read; 45 statements; 2 mocks; 3 wishes open | The console's Loan Applications demo fixture, read on 2026-11-21 |
| 150,000 against 100,000 | Understanding statement U-LOAN-4 in the same fixture |
| 62 tasks in 10 phases; the first Conform run failing four conditions | The rebuild's own record, as used in the 5:22 cut |

## Decided

Tyler, 2026-11-21:

1. The platform checks at Ship are animated.
2. The staged parts may be simulated. At Review an architecture change that improves performance is found, the
   idea goes back to Plan, and the later stations are passed through again more quickly.
3. The method scenes from the last cut (the 65 open-source ports and the insurer's calculator) stay out.
4. The film opens by setting the context: Akka, what Akka Specify does with an idea, and what the film shows.
5. Materials give Akka the background, the context and the requirements it uses to assess the existing system
   and to create a plan.
6. The stations are introduced before the first one, and a marker of the current station stays on screen
   through the whole film.
7. The architecture gets more time, so that an engineer understands what is proposed, and the component designs
   in the side panel are shown.
8. The style is that of the third sample: whole screens first, the console's own scrolling, the camera in and
   back out, work seen happening, a gentle pace.
9. The storyboard states what each station takes in and hands on, so the viewer makes each transition with the
   film.

## Open for Tyler

1. The Takes in and Hands on table: correct any entry that is wrong.
2. The hand-off strip at the foot of the frame (How it is shown, 7): keep it, or leave the hand-off to the
   narration alone.
3. Writing the three component designs for Loan Applications (scenes 26 to 28).
4. The transcript shows the model's name as the console prints it. Say if it should not appear.
5. The length, and the order of cuts if it runs over ten minutes.
6. The wording of every narration line, before the voice is recorded.
