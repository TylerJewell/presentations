# Modernizing an existing system in the Akka console: storyboard

A narrated how-to film of 5:22. It follows one modernization through the Akka local console: a new system is created,
an idea is started, discovery and its probes study the existing system, the plan designs the system from Akka's
components and documents it, the tasks are built, and a new idea then extends the system.

Every narration line and headline below is a draft for Tyler to reword.

**Spine.** One existing system is modernized, and one idea is followed from the moment its system is created to the
Design page of what was built.

**The one exception to one system.** Scene 15 shows the plan band on the console's demo idea for a larger
modernization, and the narration says so. Every other console scene is Loan Applications.

**The system.** The existing system is the loan application and approval flow of Apache Fineract, an open-source core
banking platform. The rebuild is the Loan Applications project that Akka Specify built for the long walkthrough
(`../modernize-walkthrough`). The console's demo mode already serves that project as its second system. The whole
film stays on this one system.

**Audience.** Product owners, architects and engineering leaders who are deciding how a modernization would run.

**Narrator.** The narration describes the owner in the third person.

**Register.** The narration explains what each step is and what it does. Traceability is stated once, in scene 10.
The screens show the evidence, the records and the citations; the narration does not repeat them.

**Screens.** The real console in demo mode at 1920×1080, dark theme, with the system switched to Loan Applications.
The pointer performs each action in the browser and the film draws it where the real pointer was. The camera holds
still in every shot. A scene is framed on the part being spoken about, a spotlight dims the rest, and the framing
changes only by a dissolve to the next shot. The Ideas page starts each station's command itself, so the film has
no commands panel. Scenes 11 and 12 are the film's own graphics, because their subjects are other systems.

**Method.** The same as the IdeAItion and About Akka films: one voice clip per sentence on `eleven_v4` (Tyler Pro),
dense pacing (0.7 s between sentences, 1.0 s tail), a short headline in the lower third of each scene, dissolves
between scenes, and a quiet synthesised score that holds one level, 19 dB under the voice. The picture
is rendered from JPEG frames at 1×, which is the published quality.

**Length.** 785 words in 48 sentences and 26 scenes; 5:22 with the recorded voice. Tyler first set three
minutes and later said a longer film is fine.

## Scenes

### The system and the idea (0:00–0:40)

| # | Screen | Headline (draft) | Narration (draft) | Time |
|---|---|---|---|---|
| 1 | The top bar's System menu opens with its list of systems, and "Create a system…" is pressed. In the dialog the name Loan Applications and its folder are typed, and the Coding assistant row is lit. | A modernization starts as a system. | "A modernization starts with a new system in the Akka console. The owner names it, and Akka prepares a coding assistant to work in it." | 0:00–0:09 |
| 2 | Specify › Ideas, on the new system with no ideas yet. "Start with an idea" opens and the owner's idea is typed: "Analyze our existing loan application system and help me design and implement a duplicate system on Akka", followed by where its source code, its test copy, its database copy and the lending policy are. Then the shipping lane and the spending limit are set. | The idea is to rebuild an existing system. | "The owner starts with the idea, in plain words: analyze our existing loan application system, and help me design and implement a duplicate system. The idea says where to find the existing system: its source code, a test copy that runs, a read-only copy of its database, and the written lending policy. It also sets where the finished work ships, and how much it may spend." | 0:09–0:34 |
| 3 | The idea opens into its workspace. The camera pans the station rail from Discover to Ship, each station lighting in turn, and settles on Discover. | An idea moves through nine stations. | "The idea then moves through nine stations, from discover to ship." | 0:34–0:40 |

### Discovery and probes (0:40–2:11)

| # | Screen | Headline (draft) | Narration (draft) | Time |
|---|---|---|---|---|
| 4 | The Discover station, read in place. The System facet's account of what was studied: the source at its commit, the running instance and the study level. The film draws the existing system beside it, with its three faces lighting as they are named. | Discovery studies the existing system. | "Discovery is the first station, and it studies the existing system through its source code, a running test copy, and a read-only copy of its database." | 0:40–0:50 |
| 5 | "Ideation methods and probes" is opened. The probe catalogue: 19 rows in five groups (interface and reachability, behaviour, comparison, confidence, appearance and performance). Zoom to the `surface` row and the question it answers, then the `ordering` row. The camera then travels the Read, Run and Diff columns, which mark the depth each probe can study at. | Each probe answers one question. | "A probe is a check that runs against the existing system to answer one question. The nineteen probes ask things such as which routes the system serves, and how it behaves when events arrive out of order." | 0:50–1:04 |
| 6 | The topic's System facet. What was studied: the source at its commit, the running copy, the study level. Then the inventory: 600 HTTP operations, 324 tables or stores, 112 external dependencies, each count highlighted as it is spoken. | The first probes take an inventory. | "The first probes take an inventory: six hundred routes, three hundred twenty four tables, and one hundred twelve external dependencies." | 1:04–1:13 |
| 7 | The behaviour findings by capability: amount against the product, length of the loan, repayment frequency, the client, approval, rejection. One finding opens to the test application behind it, submitted at a product limit, and the answer the running copy gave. | Other probes run the system. | "Other probes exercise the running copy. Discovery submitted forty one test applications at the edge of each lending rule, to see how the system applies it." | 1:13–1:24 |
| 8 | The Findings facet: 113 findings. The camera travels down the list and stops on a finding whose text differs from the lending policy. | Discovery writes its findings. | "Discovery wrote one hundred thirteen findings, and some conflict with the written policy." | 1:24–1:30 |
| 9 | The Decisions facet, D-1 to D-7. Zoom to D-1, the largest Small Business Loan: what today's system accepts, what the policy allows, then the owner's decision. | The owner settles each difference. | "Today's system accepts a small business loan of one hundred fifty thousand, and the policy allows one hundred thousand. The owner decides which one the rebuild follows." | 1:30–1:42 |
| 10 | The Specify station: the specification's user stories and requirements. Requirement FR-010 is opened. It reads that a Small Business Loan is from 5,000 to 100,000, and it cites the policy section and decision D-1, the decision of the scene before. | Findings become the specification. | "The findings and the decisions become the specification, and every requirement traces back to one of them." | 1:42–1:49 |
| 11 | The film's own graphic in the IdeAItion look. 65 tiles, one for each ported open-source project and named as the published post names it, fill in turn; each tile ends on its answer parity. The figure 65 counts up. | The probes came from sixty five ports. | "Akka developed these probes while porting sixty five open source projects, and compared each port with the answers its original gave." | 1:49–1:58 |
| 12 | The film's own graphic. The label "A global insurer: an underwriting calculator". A field of 2,000 cells turns green from left to right while two figures count up: 2,000 of 2,000 cases, and 492,000 values. | The original system is the answer key. | "For a global insurer, the same method rebuilt an underwriting calculator. The original answered two thousand test cases, and the rebuild matched all four hundred ninety two thousand values." | 1:58–2:11 |

### Plan: the design and its documents (2:11–3:52)

| # | Screen | Headline (draft) | Narration (draft) | Time |
|---|---|---|---|---|
| 13 | The film's own graphic: "The components Akka provides". Eight tiles, each a kind of component with what it does: event sourced entity, key value entity, workflow, view, consumer, endpoint, agent, timer. Each lights as its behaviour is said. | A system is designed from Akka's components. | "At the Plan station, the coding assistant designs the system from the components Akka provides. An entity keeps durable state, as a history of events or as a single value. A workflow runs a long process one step at a time, and resumes where it stopped. A view answers queries, a consumer reacts to events, an endpoint serves requests, and an agent works with a model." | 2:11–2:37 |
| 14 | The Plan station, read in place: the plan's 19 decisions. Three component choices are lit in turn with the reason printed under each: the application as an event sourced entity, the eligibility check in a consumer, and the hand-over that pauses and tries again. Then the owner's pilot decision. | The plan says why each component was chosen. | "The plan chooses the components for this system, and says why. Each application is an event sourced entity, because its answers and its decision are a history the specification requires. The eligibility check runs in a consumer, so a crash cannot leave a client blocked. The hand-over to core banking is a workflow, which pauses and tries again when the other system is out of reach. The owner's own choices are recorded beside them, such as piloting in one branch for two weeks." | 2:37–3:10 |
| 15 | The Architecture map. The nine components light by kind as they are named. | The architecture map shows the components. | "The Design page documents the design. Its architecture map shows the nine components and how they call each other: three endpoints, two entities, two consumers, a view, and a workflow." | 3:10–3:23 |
| 16 | The Diagrams section: the submission and its eligibility answer, drawn as a sequence. Then the Components list, and `LoanHandoverWorkflow` opens in the tray with its purpose and source. | The diagrams show how it works. | "Its diagrams follow an application from submission to its answer, and each component opens to its purpose and its source." | 3:23–3:32 |
| 17 | The Design page's exit conditions, filtered to the three the runtime guarantees, each marked Met: entities recover their state after failure, stateful entities shard and rebalance across the cluster, and every component emits traces and structured logs. | The runtime guarantees its behaviour. | "The plan is checked against Akka's rules for building on its runtime, and the runtime guarantees the rest: entities recover their state after a failure, state is spread across the cluster, and every component emits traces." | 3:32–3:46 |
| 18 | The Design page's Story section: the five concepts with their pictures. "Loan application" opens large. | The Story explains the system. | "The Story explains the same design in the owner's terms, one concept at a time." | 3:46–3:52 |

### Tasks and the build (3:52–4:44)

| # | Screen | Headline (draft) | Narration (draft) | Time |
|---|---|---|---|---|
| 19 | The Tasks station, read in place: the task list with its phases. Task T004 is lit with the file it changes, then its model and effort chip. The film's column counts 62 tasks and 10 phases. | The plan becomes tasks. | "The Tasks station breaks the plan into sixty two tasks in ten phases. Each task names the file it changes, and the model and effort that will do it." | 3:52–4:03 |
| 20 | The plan band, opened, on the console's larger demo idea "Move loan servicing off the legacy core": 277 tasks in ten phase rows, each task a box. The legend is lit (width is time, shade is cost), then the row of twelve agent boxes and the three phases in progress, then the phase with tasks waiting on the owner and the decision card beside it. | Every task is a box on the plan. | "On a larger modernization, the plan band shows every task of the idea as a box. A box is as wide as the time the task took, and its shade is what it cost. Twelve agents are working in parallel here, and each task in progress carries its agent's number. A task that waits on the owner turns amber, with the decision beside it." | 4:03–4:27 |
| 21 | The Implement station, read in place: "35 of 62 done" with its bar, and the bar of each phase. Then the five runs with time taken, cost, tokens, tool calls and files changed, and the transcript panel beside them. | The owner follows the work. | "At Implement, the owner follows the work: thirty five of sixty two tasks are done, with a bar for each phase. Each run shows how long it took, its cost, its tokens, and the files it changed, and its transcript opens beside the work." | 4:27–4:44 |

### The Ideas page (4:44–5:05)

| # | Screen | Headline (draft) | Narration (draft) | Time |
|---|---|---|---|---|
| 22 | The workspace with the timeline and the Conform station, which shows two visits. The first visit's exit conditions: 18 met, 9 waiting, 4 failed. It dissolves to the second visit: 28 met, 3 waiting, 0 failed. | Conform checks the exit conditions. | "Conform checks the build against the organization's exit conditions. The first run failed four, and the timeline shows both visits." | 4:44–4:53 |
| 23 | "Open in Replay" from the workspace header. Activity › Replay plays the idea: the playhead moves across the station sections and the run list follows it. | Replay plays the idea back. | "Replay plays the idea back from its first station to its last." | 4:53–4:59 |
| 24 | Back on the idea. Its menu opens: Pause, Split into smaller ideas, Set a spending limit. Each entry is highlighted as it is named. | The owner steers the idea. | "The owner can pause an idea, split it into smaller ideas, or change its spending limit." | 4:59–5:05 |

### The next idea (5:05–5:22)

| # | Screen | Headline (draft) | Narration (draft) | Time |
|---|---|---|---|---|
| 25 | The Design page of the system as built: 9 components, and 92 of 92 integration tests passed. | The system is there to build on. | "With the first release built, the system is there to extend." | 5:05–5:10 |
| 26 | "Start with an idea" opens on the system that now exists. A new idea is typed: "Tell the applicant in writing which lending rule a refused application did not meet." "Extends this system" is lit. The last headline holds for 2.5 s. | Each idea is an evolution of the system. | "A new idea adds a capability to the system that now exists. Each idea becomes the next evolution of the system." | 5:10–5:22 |

**Terms explained at first use:** station (scene 3, on the rail), probe (scene 5), finding (scene 8), exit conditions
(scene 17), Story (scene 20).

## Animations

Each animation is drawn by the film over or beside the real console screen, and each one explains the sentence being
spoken. The console's own data is never altered, and every figure an animation shows is a figure from the table of
sources below.

| Scene | Animation | What it explains |
|---|---|---|
| All console scenes | A thin station rail at the foot of the frame, with the current station lit: Discover for scenes 4 to 9, Specify, then Plan, Tasks, Implement, Conform and Ship. | Where the idea is. |
| 1 → 2 | The typed system name lifts out of the dialog and settles into the top bar's System picker as the dialog closes. | The system now exists. |
| 2 → 3 | The owner's typed sentence lifts out of the form and becomes the title of the idea's row. The station rail then draws from left to right, and a marker travels along it and stops at Discover. | An idea becomes work that moves. |
| 4 | The source, test copy and database rows each send a line to a small drawing of the existing system at the edge of the frame, labelled Fineract. | Three ways to watch one system. |
| 5 | As the `surface` and `ordering` rows are named, each sends a pulse along its line to the drawing of the system, and an answer returns. | A probe asks one question. |
| 6 | The three counts are drawn large beside the inventory and count up to 600, 324 and 112 as each is spoken. | The scale of the system. |
| 7 | A limit is drawn as a vertical line, and 41 dots arrive on either side of it: 28 are accepted and 13 are refused. | Testing a rule at its edge. |
| 8 → 9 | The finding and the policy line separate into two bars, 150,000 and 100,000. On "the owner decides", the chosen bar stays and the other fades. | A difference and its decision. |
| 10 | Finding and decision chips travel from the Discover station into the requirements of the specification. One line is drawn back from a requirement to its finding. | The one statement of traceability. |
| 11 | 65 tiles fill in turn. | Graphic scene. |
| 12 | 2,000 cells turn green from left to right while the two figures count up. | Graphic scene. |
| 16 | The header's cost meter fills as the run cards arrive. | The build happens in runs. |
| 17 | On the second visit, the four failed conditions turn to met in turn. | Conform runs again after the fix. |
| 18 | The Replay playhead travels, and the station rail at the foot of the frame lights in step with it. | The idea played back. |
| 21 | The components light by kind, then a marker travels the map along one submission: endpoint, entity, consumer, workflow. | How the parts work together. |
| 22 | The sequence diagram draws itself, one message at a time. | One application, start to answer. |
| 23 | The camera pulls back and the station rail completes to Ship. | The end of one idea. |

The 28 accepted and 13 refused in scene 7 are the discovery run's own figures (see the table of sources).

## What the discovery part explains, in order

1. **What discovery is given** (scene 4): three ways to watch the existing system, beside the owner's idea, notes and
   written policy.
2. **What a probe is** (scene 5): one check for one question, from a catalogue of 19 in five groups. The Read, Run and
   Diff columns on screen show the depth each probe can study at.
3. **What the first probes do** (scene 6): they count what the system is made of, which sets the scope of the rebuild.
4. **What the other probes do** (scene 7): they run the system at the limits of each rule to see how it behaves.
5. **What discovery produces** (scene 8): a list of findings.
6. **Where the owner comes in** (scene 9): a difference between the system and the policy is the owner's decision.
7. **What happens to it all** (scene 10): the findings and decisions become the specification. This is the one place
   the narration states traceability.
8. **Where the probes came from** (scene 11): the 65 open-source ports.
9. **What the method has delivered** (scene 12): the insurer's underwriting calculator, where the original system's
   answers were the test for the rebuild.

## Source of every figure

| In the narration | Source |
|---|---|
| Nine stations | The Ideas page: discover, specify, clarify, plan, tasks, implement, review, conform, ship |
| Nineteen probes; `surface` answers the routes; `ordering` answers events out of order | The demo's `discovery/probes` read for Loan Applications |
| 600 routes, 324 tables, 112 external dependencies | The topic's system inventory, from the probe run against Fineract |
| 41 test applications; 28 accepted, 13 refused | The project's `.akka/discovery/test-applications.json` (41 cases) and `understanding.md`: "I submitted 41 test applications to it; 28 were accepted" |
| 113 findings | The topic's counts (111 confirmed, 2 inferred) |
| 150,000 against 100,000 | Decision D-1 of the topic |
| Every requirement traces back to a finding or a decision | The specification's gate: "37 of 37 requirements cite confirmed findings" |
| 65 open-source projects; the probes came from that work; each port compared with its original's answers | "We Ported 65 OSS Projects With AI", akka.io/blog, 2026-08-26: discovery ran on all 65, answer parity was measured for each port, and the discovery and conversion process was then built into Akka Specify. The post counted 15 probe types; the catalogue now holds 19 |
| 2,000 of 2,000 cases; 492,000 values (246 outputs a case) | The executive summary of the insurer delivery, 2026-11-11, held outside this repository |
| Four failed conditions on the first Conform run | The conform session of the real run: its first full check returned 18 met, 4 failed and 9 open of 31; after the fixes, 28 met and 3 open |
| The idea's cost, runs, tokens and transcripts on screen ($94.84, 15 runs, 168.2M tokens) | The real run's fourteen command sessions (`../modernize-walkthrough/capture/runs`), read by `fixture/build.mjs` |
| The idea's words, the 150 dollar spending limit and the internal lane | The film owner's in scene 2; the real run predates the Ideas page. The words name the materials the real discovery was given: the Fineract source, the test copy at port 8081, the database copy and the lending policy |
| Nine components: 3 endpoints, 2 entities, 2 consumers, 1 view, 1 workflow | The demo's `design/components` read for Loan Applications |

## What has to exist before capture

1. **A console build that holds the new pages.** A local worktree of kalix-console at `tyler/replay-idea` (which
   contains #2034, the Ideas page, and #2038, Replay of an idea) with `tyler/system-menu-layout` (#2040) merged in.
   It is used for capture only and is never pushed.
2. **A record for the Loan Applications idea.** The demo serves station records, runs, transcripts and Replay only for
   the loan-origination sample. For Loan Applications the Ideas page derives one idea from the specification and shows
   its discovery, and it grays the record. Scenes 3 and 13 to 16 need the record. It is built from the real run:
   `../modernize-walkthrough/capture/runs` keeps each of the fourteen commands with its transcript, model, tokens and
   cost. A film script writes it as one more demo fixture in the capture worktree.
3. **The create dialog in demo mode.** Scene 1 needs the dialog to accept a new folder in demo mode. It is checked at
   capture; the scene can end on the filled dialog if the demo refuses the write.
4. **The two graphics.** Scenes 11 and 12 are built on the every-idea film engine.

## Watch-outs

- **The insurer is not named.** The film says "a global insurer", as the Specify film does. Naming the customer is
  Tyler's decision and needs the customer's agreement.
- **Scene 12 says "the same method", not "the same probes".** The insurer's discovery compared the workbook, the
  written specifications, production behaviour and live request samples, settled the conflicts as owner decisions, and
  ran the original as the answer key. It was done before the probe catalogue shipped.
- **The System facet's probe results.** Six behaviour probes in the Fineract run were sent to a wrong address, and the
  facet says so in its probe table. Scene 6 frames the inventory, and scenes 7 and 8 frame the findings that the test
  applications and the database queries produced. The probe table is on the page and is not zoomed.
- **The build is a first release.** The real run finished 35 of 62 tasks. The narration says "once the system is
  built" in scene 20; the task progress is visible in scene 16.
- **The Design page's App section is skipped.** Loan Applications declares no app, so the camera passes from Story to
  Architecture.
- **Overlap with the Ideas film.** Scenes 16 to 19 cover ground from `../ideas-film`, on a different idea.

## Decided

- One system: the whole film stays on Loan Applications (Tyler, 2026-11-20).
- No App scene (Tyler, 2026-11-20).
- The narration describes the owner in the third person (Tyler, 2026-11-20).
- Discovery and probes are elaborated, with the 65 ports and the insurer delivery as the two examples of the method in
  use (Tyler, 2026-11-20).
- The camera holds still in every shot, and the framing changes only by a dissolve. The first picture's camera
  travelled and zoomed continuously, and it was dizzying to watch (Tyler, 2026-11-20).
- The opening presents the idea in full, and the film goes into the plan, how the tasks are modelled and how the
  build is followed (Tyler, 2026-11-20).
- The idea the owner types is a modernization request: analyze the existing system, named by its source, endpoints,
  database and documents, and help design and implement a duplicate (Tyler, 2026-11-20). The business idea it replaced
  ("check every loan application…") is gone from the film.
- The design is introduced at the Plan stage: the components Akka provides and how they behave, which were chosen for
  this system and why, the architecture, the diagrams, the runtime's guarantees and the Story. The film no longer ends
  on the Design page (Tyler, 2026-11-20).
- The film ends on a new idea that extends the system: each idea is an evolution of the system (Tyler, 2026-11-20).
- A longer film is fine: the three-minute limit no longer holds (Tyler, 2026-11-20: "I am ok with a longer length").
- The plan band's task map and its agents are shown, on the console's larger demo idea, because the Loan Applications
  run kept no time or cost for each task and used three agents (Tyler asked for the view, 2026-11-20; the choice of idea
  is raised with him).
- The sound is smooth: a steady score with no dipping, noise, pulse or clicks (Tyler, 2026-11-20).
- The narration explains and does not argue. That work is tracked and traceable is said once; it is not repeated as
  "cited", "named" or "recorded" from scene to scene (Tyler, 2026-11-20).
