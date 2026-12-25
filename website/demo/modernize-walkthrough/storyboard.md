# Modernizing an existing system with Akka Specify: a walkthrough

A long recorded walkthrough of about 22 minutes. The audience is the person who will run a modernization with Akka Specify:
a product owner, an architect or a lead engineer, and the reviewers who approve the result. The film shows the work, screen
by screen. It uses few animations. Each scene is a real screen of the Akka local console or a real file the factory wrote,
with a caption, a zoom onto the part being spoken about, and a spotlight that dims everything else.

## The spine

**One person modernizes one existing system, starting from an idea, what they know about the system and the ability to
watch it run, and ends with a rebuild that runs beside the original and gives the same answers.**

The existing system is the loan application and approval flow of Apache Fineract, an open-source core-banking platform
written in Java and released under the Apache 2.0 licence. A loan officer submits an application against a loan product,
the product's rules check it, and an approver approves or rejects it before disbursement. Fineract runs locally from its
Docker images, so the probes drive a real running copy and read a real database.

The idea is to rebuild that flow on Akka: the same product rules, an eligibility check that runs the moment an application
is submitted, and a clear answer that names the rule an application did not meet. Approvers keep the final say. The factory
builds the rebuild for real from what discovery finds, in a new project, and every console screen of the rebuild shows that
project. The owner's own words are in `owner/`: the idea, what they know about today's system, and the lending policy.

The rules, limits, conflicts and numbers in the scenes below are the real ones from the factory's run against Fineract.

The person starts with three things and nothing else:
- an idea, written as one paragraph;
- what they know about the existing system: who uses it, what it decides, and where its rules live;
- access to watch it: its source code, a running copy in a test environment, and a read-only copy of its database.

Every chapter moves the system one step along the factory: Discover, Decide, Specify, Plan, Build, Test, Release, Run.
A thin rail at the foot of the frame names the eight steps and lights the current one.

## Production style

- **Screens:** the local console showing the real project of the rebuild (`project/`), not Demo mode on the
  loan-origination sample, recorded with the `demo/full` engine
  (`lib/stage.mjs`: caption, spotlight, cursor, fades) at 1920×1080, dark theme, nav collapsed.
- **Commands panel:** from the first command on, a panel about 400 px wide is docked on the right of the screen, like
  the console's inspector tray, and the console narrows to make room, so nothing is covered. Its header reads "Akka
  Specify commands", with "Run in your IDE or agent harness" under it in grey. Each command is one entry: the
  `/akka:<command>` in mono and its input on one line, truncated with an ellipsis; a small "Running" indicator while
  the narration covers it; then one summary line drawn from that run's transcript (`capture/runs/<step>/transcript.txt`).
  An owner's answer the narration mentions appears as one short indented "Owner: …" line under its command. Entries
  accumulate top to bottom and stay for the rest of the film, sized so all fourteen fit without scrolling; the newest is
  highlighted and earlier ones step back, and an owner's line shows on the two newest entries. Zooms act on the console
  content only; the panel stays at 1.0×.
- **Captions:** until the voice is decided, the narration is on screen, one sentence at a time, in a band below the
  content and left of the panel, so it never covers a table row; the same lines are in an SRT.
- **Files:** a file the factory wrote (research, concepts, the plan, the model policy, a decision record, the
  comparison results) opens in a console-styled file frame, because the console has no file viewer yet, and the zoom
  moves down it as the narration names its parts. Mocks and the Story are shown as the pages they are.
- **Zooms:** a slow 1.0× to 1.6× push onto the named region, held while the sentence is spoken, then eased back.
- **Chapter cards:** black, the chapter name in Instrument Sans with the yellow kicker, held under one spoken line.
- **Pace:** 2.5 words a second, a 1.0 s pause between sentences and a 1.4 s tail per scene. Light polish: no music bed
  under the screens. The voice is decided later.

## Running time

| Chapter | Scenes | Time |
|---|---|---|
| Starting point | 0.1 to 0.4 | 2:14 |
| Discover | 1.1 to 1.8 | 5:22 |
| Decide | 2.1 to 2.2 | 1:42 |
| Specify | 3.1 to 3.4 | 2:25 |
| Plan | 4.1 to 4.3 | 1:50 |
| Build | 5.1 to 5.6 | 2:35 |
| Test | 6.1 to 6.3 | 1:34 |
| Release | 7.1 to 7.4 | 2:12 |
| Run beside the original | 8.1 to 8.2 | 0:57 |
| Close | 9.1 | 0:26 |
| **Total** | 37 scenes | **21:15**, as rendered by `film/render.mjs` |

## Scenes

Every narration line below is drawn from the real run: the session transcripts in `capture/runs/<step>/transcript.txt`,
the project's files and its git log. The commands panel lists each command with one summary line from its transcript.

### Starting point

**0.1 What this walkthrough shows.**
- **Screen:** chapter card "Modernizing an existing system with Akka Specify."
- **Narration:** "This walkthrough follows one modernization, from the first idea to a rebuild that runs beside the original
  system. Every screen is the Akka local console or a file Akka Specify wrote, and a panel lists each command as it runs.
  The existing system is the loan application and approval flow of Apache Fineract, an open source core banking
  platform."

**0.2 What the person starts with.**
- **Screen:** a three-row table on black: "The idea", "What you know", "Access to watch it", each with one line from the
  owner's files.
- **Zoom:** each row in turn.
- **Narration:** "The person running the modernization starts with three things. The first is the idea, written as one
  paragraph: check every loan application against the lending rules the moment it is submitted, and name the rule it did
  not meet. The second is what they know: who uses the system, what it decides, and where its rules live. The third is
  access to watch it: the source code, a running copy in a test environment, and a read-only copy of its database."

**0.3 Where the work happens.**
- **Screen:** the console's Now page; `/akka:setup` appears in the commands panel.
- **Zoom:** the system name in the top bar.
- **Narration:** "The work runs in the person's own IDE or agent harness, with Akka's plugins added. Each step is a slash
  command, and the first one, setup, checks the tools and creates the project, called loan applications. It asked one question, whether to set up keys for AI models, and the owner
  left that for later. Every command
  writes its results into the project as files. The Akka local console reads those files and the running services, and
  shows the whole project in one place."

**0.4 The factory's steps.**
- **Screen:** the rail drawn large: Discover, Decide, Specify, Plan, Build, Test, Release, Run.
- **Narration:** "Akka Specify runs a software factory for each project. Discovery finds out what the existing system does.
  The owner decides where the sources disagree. The specification states what the rebuild must do, and the plan breaks it
  into tasks. The factory builds and tests it, the organization's exit conditions are checked, and the rebuild runs
  beside the original."

### Discover

**1.1 Start with the idea.**
- **Screen:** chapter card "Discover"; then the Changes page, Ideas group, the topic selected with its six method steps.
- **Narration:** "Discovery starts from the idea. The discover command took the owner's paragraph, created a topic called
  loan applications, and asked about its goal, its track and the materials to study. The owner chose the modernization
  track and added one rule: where today's system disagrees with the written lending policy, the owner sees the difference
  and decides. The owner approved seven materials: the idea, their notes, the lending policy, the Fineract
  source, the running test copy, the database copy, and the approvers to ask. Discovery runs six methods in order, and each one writes a file into the topic."

**1.2 Research.**
- **Screen:** `research.md` in a console-styled file frame.
- **Zoom:** "Users and Needs", "Outcomes and Measures", "Constraints and Regulation", then "Unknowns".
- **Narration:** "Research writes down what is already known: the users and their needs, the outcomes and measures, and the
  constraints. It read the three documents the owner provided first: the idea, the owner's notes and version seven
  of the lending policy, and it wrote twenty eight findings. Under Unknowns it lists only the questions those materials
  leave open. One answer changed the scope: an application that is not eligible stays with the loan officer, who corrects
  it and submits it again, and only eligible applications reach the approvers."

**1.3 Concepts.**
- **Screen:** the ideation methods table, the Landscape row; then `concepts.md`, its glossary and its five concepts.
- **Narration:** "Landscape compares other ways of doing the job, and this topic, which rebuilds a flow the bank already
  runs, moved from research to concepts. Concepts defines what the words mean, and which things have an identity, a state
  and rules. Here they are the loan application, the loan product, the client, the eligibility check, and the decision.
  The glossary also names the words to avoid, such as validation for the eligibility check. Each concept lists its states and the findings that set its rules. These concepts become the key
  entities of the specification and the chapters of the system's Story."

**1.4 The probe catalogue.**
- **Screen:** the Ideation view's probe table.
- **Zoom:** three probe rows; then the Read, Run and Diff columns.
- **Narration:** "A probe is a check that runs against the existing system and records what it found. Akka Specify ships a catalogue of probes, and each one answers
  one question, such as which routes the system serves, what its database holds, or how it behaves across the range of
  an input. Each probe runs at a study level. Read looks at the source. Run drives a running copy. Diff compares the
  original with its rebuild."

**1.5 Watching the existing system.**
- **Screen:** the topic's System facet: what was studied, the findings with their rung, the probe results.
- **Narration:** "The system method studied Fineract through its source, its running test copy, and a read-only copy of
  its database. Each finding records the evidence behind it and the rung it reached: read from the code, or exercised on
  the running copy. Discovery wrote a script that submitted forty one test applications at the edge of each product rule,
  and the test copy accepted twenty eight and refused thirteen. The database copy showed that three of ninety seven approvals were made by the person who
  entered the application, and that twenty four of twenty seven rejections give reasons the policy does not contain. The
  built-in behaviour probes sent their requests to a
  wrong address, and their results are left out of the findings."

**1.6 The system map.**
- **Screen:** the System facet's inventory; then the Findings facet.
- **Narration:** "The system map lists what Fineract is made of: six hundred routes, three hundred twenty four tables,
  zero scheduled jobs, and one hundred twelve external dependencies. The findings list what the system does, rule by
  rule, each with its source and its status. Together they are the description of the existing system that the rebuild
  is held to."

**1.7 Confirm.**
- **Screen:** the Understanding facet: the items with Agreed and Amended.
- **Zoom:** an Amended item; then U-LOAN-14.
- **Narration:** "Confirm puts every high-impact item in front of the owner, a few at a time, and records each answer. The
  amended items are reasons approvers give today that the policy leaves unwritten; they stay the approver's judgement, and
  the bank counts how often each is used. Self-approval is one of the agreed items: today's system lets an approver
  approve an application they entered, and the new service stops it, as the written policy requires. Only settled items
  reach the specification."

**1.8 Mock.**
- **Screen:** the approved mock of the loan officer's answer.
- **Narration:** "Mock registered two screen mocks for review: the loan officer's answer and the approver's rejection. The
  owner asked for one change, to show every rule an application did not meet at once, and then approved both. Each approval is recorded with the reviewer's name and date. The topic
  was settled with ninety five of ninety seven findings confirmed, and discovery wrote the project's Story, with the five concepts and a picture of
  each."

### Decide

**2.1 Where the sources disagree.**
- **Screen:** chapter card "Decide"; then the topic's Decisions facet, D-1 to D-7.
- **Zoom:** D-1, D-2 and D-3.
- **Narration:** "Discovery found six places where today's system and the written policy disagree. Today's system accepts a
  Small Business Loan of up to one hundred fifty thousand, where the policy allows one hundred thousand, and two larger
  loans were approved. The owner wrote that those two were approved outside the policy. It accepts a Personal Loan of sixty months against the policy's forty eight. It accepted an
  application from a client holding eight open loans, where the policy allows two. It applies no account age to an Emergency Loan, where the policy asks
  for ninety days, it lets an approver approve their own application, and it leaves the repayment frequency unchecked.
  The owner decided each difference, and
  each decision records the question, the evidence and the date."

**2.2 What the decisions change.**
- **Screen:** the Decisions facet, D-3 and D-7.
- **Narration:** "The decisions change real outcomes. Under the limit of two open loans, thirty two of the forty active
  clients in the sample data would be refused another loan, and the owner accepted that: "I know it will refuse
  applications we approve today; that is the point of the policy." A seventh question, whether the approvers' unwritten reasons become rules, goes to the credit team. These
  decisions, with the running copy of Fineract, are what the rebuild is checked against. Each decision is carried into the plan's decisions log and into the
  first decision record."

### Specify

**3.1 The specification.**
- **Screen:** chapter card "Specify"; then the Changes page, the change selected, its Spec tab: stories and requirements.
- **Narration:** "Specify turns the settled topic into a specification. It holds four user stories: submitting an
  application and getting the answer, correcting it, deciding it, and counting the answers and reasons. Functional
  requirements follow, and each lending rule cites the policy section or the finding it rests on. Specify asked two
  questions, and the owner chose to hand an approved loan to core banking automatically and to let the entering officer
  withdraw an application before a decision. Six success criteria make it measurable, such as an answer
  within one minute of submission."

**3.2 The answer the officer sees.**
- **Screen:** the approved mock of the loan officer's answer; then FR-003 in the Spec tab.
- **Narration:** "The specification carries the approved mocks. When an application is not eligible, the officer sees
  every rule it did not meet, each with its limit and what was asked for, so the officer can correct everything in one
  go. That is requirement three, and it comes from the owner's one change to the mock."

**3.3 Clarify.**
- **Screen:** the requirements, FR-036 and FR-037.
- **Narration:** "Clarify asked five more questions. Approvers and the owner read the counts, and an officer sees the whole
  branch but changes only their own applications. Records are kept for seven years after the last event. An approval
  stands when core banking refuses the loan, and operations restarts the hand-over. Each answer is written back into the
  specification, which now holds thirty seven requirements. The two new ones delete records at the end of the
  retention period and run the full check again when an eligible application is changed."

**3.4 Exit conditions.**
- **Screen:** the Exit conditions panel.
- **Narration:** "Exit conditions are the organization's definition of done. The console lists thirty three of them, from
  the test suite passing to every requirement declaring where it came from. Each one names how it is checked: a command,
  a project file, a browser run or a probe of the running service. Some conditions apply to every build, and others apply before review or before release. The
  release is held to this list."

### Plan

**4.1 The plan.**
- **Screen:** chapter card "Plan"; then the Plan and tasks tab, its phases.
- **Narration:** "The plan chooses how to build the rebuild on Akka. An event sourced entity keeps each application and
  its history, a key value entity counts a client's open loans, a workflow hands approved loans to core banking, and a
  view serves the queues. Consumers run the eligibility check when an application is submitted and start the hand-over
  when one is approved. The plan raised nineteen decisions, and the owner made the open ones: the service has its own
  core banking login, staff sign in as they do today, and one branch runs a two week pilot."

**4.2 The tasks.**
- **Screen:** the phases expanded, the tasks with their models; then `.akka/models.md` in a file frame; then the Schedule.
- **Narration:** "The tasks command broke the plan into sixty two tasks in seven groups: setup, the foundations, one group for each user story, and
  polish. Each task
  names the files it changes and the model that does it. The model policy sets those choices: the
  largest model for design, research and review, because an error in a lending rule changes the bank's decisions, and a
  balanced model for most of the code and the tests. The schedule shows which tasks can run side by side."

**4.3 Decisions that set conditions.**
- **Screen:** `plan.md`, its Decisions Log, in a file frame.
- **Narration:** "Some decisions set conditions for go-live. The policy's Emergency Loan allows weekly repayments that
  Fineract's product refuses, and the owner kept the policy: operations raises the product's limit before go-live. If a
  client cannot be read from core banking, no approval is recorded. Every decision in the log names its owner and the date it was decided."

### Build

**5.1 Implement.**
- **Screen:** chapter card "Build"; then the Plan and tasks tab with the done tasks, and the Tasks done card.
- **Narration:** "Implement builds the first release. The owner chose its order: submitting and the answer, then deciding
  and the hand-over to core banking, with correction, the counts, and the screens to follow. The run wrote one hundred
  forty three unit tests and forty integration tests against a stand-in for Fineract, and thirty five of the sixty two
  tasks are done. Each finished task is marked done in the tasks file, and the console reads it from there. During the
  run the owner added one rule: a rejected application releases the client's place,
  so it stops counting against the limit of two open loans."

**5.2 Progress on the change.**
- **Screen:** the change's cards: tasks done, requirements traced, exit conditions met.
- **Narration:** "The change's cards follow its progress: tasks done, requirements traced to a test, and exit conditions
  met. Eleven of the thirty seven requirements are traced to a test so far, and the others are traced as their tasks are
  built."

**5.3 The live tests.**
- **Screen:** the Design page's Tests section.
- **Narration:** "A second run tested the service against Fineract's test copy, with the service's own login. All six live
  tests passed, and the first release was merged. One weekly Emergency Loan was refused by Fineract's repayment limit,
  which operations raises before go-live. The suite against the stand-in passed again, forty of forty."

**5.4 Running it locally.**
- **Screen:** the Design page's Diagrams.
- **Narration:** "The build command started the service locally, and it came up with nine routes, served by HTTP endpoints for officers, approvers and
  operations. The Design page shows the
  system as it is built. Its diagrams are drawn from the code: the entities, a submission and its eligibility answer,
  the components of the service, and the states of a hand-over."

**5.5 The vocabulary.**
- **Screen:** the Design page's Vocabulary.
- **Narration:** "The vocabulary carries the concepts from discovery into the code. Each term is the one the owner
  confirmed, such as loan application, eligibility check, and rejection reason."

**5.6 The hand-over.**
- **Screen:** the Design page's diagram "States of a hand-over".
- **Narration:** "When an approver approves an eligible application, a workflow creates the loan in core banking. Each
  step of the hand-over is recorded, and a hand-over that fails leaves the application approved and visible, so
  operations can restart it. Core banking keeps disbursement, repayments, and accounting."

### Test

**6.1 Both systems answer the same applications.**
- **Screen:** chapter card "Test"; then the comparison results file (`project/target/inspect/results.json`) in a
  console-styled frame, one row a case.
- **Narration:** "Testing holds the rebuild to the original. The inspect command submitted the same twenty three
  applications to the rebuild and to Fineract's test copy, and compared the answers. Seventeen agree: six are eligible
  in both and eleven are refused in both. Six differ. The cases sit at the edges of each rule, such as nine hundred ninety nine and thirty thousand
  for a Personal Loan, whose limits are one thousand and twenty five thousand."

**6.2 The six differences.**
- **Screen:** the six differing rows.
- **Narration:** "Five differences are the written policy at work: a term of forty nine months, weekly repayments on a
  Personal Loan, a Small Business Loan of one hundred thousand and one, a client with eight open loans, and an Emergency
  Loan for a client of fifty nine days. In the sixth, the rebuild answers eligible and Fineract refuses nine weekly
  repayments, because its product allows six. The owner traced all six to the recorded
  decisions, and operations raises the repayment limit before go-live."

**6.3 What the comparison covers.**
- **Screen:** the results file, the cases' identifiers.
- **Narration:** "This comparison covers the lending rules at submission. Approving, rejecting, and the hand-over are
  covered by the tests against the stand-in and by the live tests. The run left eleven test applications on the test
  copy, each marked so that it can be found."

### Release

**7.1 The documents.**
- **Screen:** chapter card "Release"; then the project's Story page.
- **Narration:** "Release begins with the project's documents. The docs command keeps them current with the code. The
  Story explains the system to the people who use it and approve it, and its parity line says what was measured: the
  lending rules, with the running service to follow. The docs command also checked that the technical
  documentation matches the code: nine components, nine routes, and one view."

**7.2 Conform.**
- **Screen:** the Exit conditions panel, the conditions met.
- **Narration:** "The conform command checks every exit condition and answers ready or not ready. Its first full run was
  not ready, with four failures: no decision records, uncommitted changes, a missing record of the test applications,
  and requirements whose citations ran onto a second line. The factory wrote eight decision records, committed the work, and put each requirement on one line. The owner signed off five checks the organization has yet to configure, such as coverage and static
  analysis, and waived the CI check for this project. The next run passed twenty eight of thirty one checks, with three
  open."

**7.3 Decision records.**
- **Screen:** `docs/adr/0001-written-lending-policy-governs.md` in a file frame.
- **Narration:** "The eight decision records explain the choices that shape the system. The first says that the written
  lending policy governs, and it lists the six differences from today's system. Others record the application as an event
  sourced entity, the hand-over as a workflow, and records that expire after seven years."

**7.4 Ship.**
- **Screen:** the change's timeline; then the two open conditions.
- **Narration:** "The ship command checks the conditions once more for the release. Twenty nine of thirty one pass, and the
  two open ones need a running service: entity invariants, and refusing unauthorized requests. The release is recorded
  with the owner's override, and engineering declares the deploy steps before go-live. The change keeps the record of every step with
  its date, from the constitution to the docs."

### Run beside the original

**8.1 The pilot.**
- **Screen:** chapter card "Run beside the original"; then the Design page's Story gallery, before and after.
- **Narration:** "The rebuild runs beside the original. Fineract keeps disbursement, repayments, and accounting, and the new
  service takes the entering, checking and deciding of applications. The owner chose a pilot in one branch for two weeks,
  and every difference from today's answers traces to a decision the owner made. The comparison can be
  run again whenever the rebuild changes, against the same twenty three cases."

**8.2 What remains.**
- **Screen:** the open tasks in the Plan and tasks tab.
- **Narration:** "What remains is recorded with the project: the screens, correction, and the counts in the open tasks, the
  two live checks, the Emergency Loan repayment limit, and the deploy steps engineering declares. The change stays in
  progress on the Changes page until those tasks are done. The next person to change the system starts from this
  record."

### Close

**9.1 Close.**
- **Screen:** closing card; the commands panel with all fourteen commands.
- **Narration:** "From one paragraph to a rebuild running beside the original took fourteen commands and about two hours of factory time. The owner made every
  decision, and Akka Specify did the reading, the probing, the writing, the building, and the checking. The same factory
  runs for any project, an existing system or a new idea."

## Decided

- The rebuild is done for real by the factory, from what discovery finds, in `project/`.
- The idea has no AI agent: product rules, an eligibility check on submission and a clear answer. The film needs no live model calls at run time.
- Claude answers the owner's questions, in the owner's words as a product owner.

- The existing system is Apache Fineract's loan application and approval flow, run locally from its Docker images.
- `/akka:discover` is assumed shipped.
- The answer key, parity runs and deviation register have no screens of their own.
- Commands are shown in the commands panel, each with one summary line from its run's transcript.
- The voice is decided later.

## Open questions for the owner

1. **Fineract's scope.** The rebuild covers submitting, checking, approving and rejecting a loan application. Disbursement,
   repayment schedules and accounting stay with Fineract and are out of the film.
