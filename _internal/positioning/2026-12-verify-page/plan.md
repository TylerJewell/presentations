# Akka Verify page: plan

- **Version 2, 2026-12-13.** Internal, in the gitignored `_internal/positioning/2026-12-verify-page/`. Nothing is built.
- **Page.** akka.io/platform/verify, in the format of the platform overview draft (`../2026-12-corporate-positioning/v3/overview.html`).
- **Marks.** A headline in quotation marks is Tyler's: slide 12's settled line from "Your roadmap, accelerated", or a takeaway of the Verify film narrative, which he approved for the film on 2026-12-05. Slide 12's labels and the closing offer are his too. The fourteen pattern names and their one-line definitions are the published post's words. Every other line of page copy is a draft for Tyler to reword, and that includes the quoted labels inside the new drawings.
- **Source keys.** DECK, OV, DEC, NAR, SBC, WT, RES, HUX, MV, LIVE, TOUR, HITL, DOCS, PUB, EVK, RK and CT are files, listed in the last section.
- **Changes in version 2.** The fifth kind of control is "Human in the loop" everywhere. Section 6 now covers three kinds of test, with a table of what each one checks. Section 9 is new and lays out the fourteen human-in-the-loop patterns. Sections 9 to 12 of version 1 are now sections 10 to 13. Section 3 of this plan records the review decisions and four new questions.

## 1. Page narrative

The page follows a control from the risk that calls for it to the record it leaves. It opens on slide 12 of the deck: your controls on one side, your systems on the other and Akka Verify between them. It then shows where controls come from, the five kinds a risk officer chooses from, and how AI builds each control from the officer's description. Programs follow, with who owns each system and who signs. Enforcement is the middle of the page. Integration tests, evals and red-team campaigns run in staging. Controls then act inside the running system. Human in the loop closes the middle: the qualified people who decide, and the fourteen patterns their decisions follow. The record comes next: traces, verdicts, findings and evidence packs. The last two sections cover the AI a company already runs on other platforms, and the review that starts when a system, a regulation or a threat changes. The page closes on the offer.

## 2. Sections

### Format of every section

A section is a headline with no subtitle, a drawing and a copy box. Sections 6, 9 and 10 add a thin table under the box. The drawing is a slide in the deck's format: a 1920 x 1080 stage, drawn on the dot grid with hairline pills, yellow outlines for the parts of Akka and travelling points for traffic. `overview-stage.js` plays the slide and crops out the slide's own headline. A short story plays by itself when it scrolls into view, and a long story is scrubbed by the scroll position.

At 1180px and wider the drawing plays, then scales toward the left while the box rises on the right. From 900px to 1179px the box sits under the drawing. Below 900px a phone figure takes the slide's place: the same picture redrawn on a tall stage in type set at its own size, with the box below it. Without scripts a static figure shows the same labels.

Electric Green marks a check that passed. Fire Red marks an attack or a breach. River Blue marks a decision that is with an overseer. A system is drawn as the deck draws one, as a named pill, and the film's bulb is not used.

The page carries the live akka.io header, menu and footer, as the overview draft does. It names no constraint (DEC decision 2) and no customer. It prints no source line and shows no console screenshot, and seven of its buttons open console screens in the tour.

### Section list

| # | Headline | Headline status | Drawing | Capability |
|---|---|---|---|---|
| 1 | "Apply AI controls to any system." | Settled, slide 12 | Deck slide `verify`, reused | Live |
| 2 | "Every identified risk is governed by a control." | Film takeaway | New | Live and new |
| 3 | "Risk officers have five kinds of control." | Film takeaway | New | Live and new |
| 4 | AI builds each control your risk officers describe. | Draft | New | New |
| 5 | Each program governs its own AI systems. | Draft | New | New |
| 6 | "Every control is tested before release." | Film takeaway | New, in three parts, with a table | Live and new |
| 7 | "Every control is enforced inside the running system." | Film takeaway | New | New |
| 8 | A qualified person decides what needs judgement. | Draft | New | Live and new |
| 9 | Human in the loop follows fourteen patterns. | Draft | New, with a table | Live and new |
| 10 | Akka Verify traces every step of every run. | Draft, from slide 12's band | New, with the live table | Live |
| 11 | Every result is kept as tamper-resistant evidence. | Draft, from NAR part 5b | New | Live and new |
| 12 | Controls apply to the AI you already run. | Film takeaway, one word shorter | New | Live and new |
| 13 | Every change starts a review. | Draft | New | New |

"New" in the last column means the capability ships shortly. The copy states it as shipping, under the standing rule.

### 1. "Apply AI controls to any system."

- **Headline.** DEC decision 1 puts slide 12's headline on this page. The headline is the page's h1, under the product name "Akka Verify". The page has no separate title screen, because a title screen would repeat this headline.
- **Drawing.** Deck slide `verify`, reused as the overview plays it (`data-crop="150 392 1620 555"`, `data-to="8"`). Five pills stand under "Your controls": Guardrails, Human in the loop, Sanitizers, Testing gates, Evaluations. Five systems stand under "Your systems": Claims assistant, Lending agent, Customer service agent, Fraud model "From a vendor" and Policy administration "Built with Akka". The yellow Akka Verify box stands between them. A band below holds Conversations, Traces and Evidence.
- **Motion.** The picture sets in whole. Points travel from every control through Akka Verify into every system and down into the band. Each system's five marks fill green once, and the trace playhead keeps crossing. The slide plays by itself.
- **Phone.** The overview's phone figure `verify` is reused.
- **Box.**

> **Every AI decision can be observed, understood and controlled.**
>
> Akka Verify applies your controls inside any running AI system and records every conversation, trace and piece of evidence. A system reaches production only when it meets your controls.
>
> [Tour Akka Verify](https://akka.io/platform/tour#controls-board) `akka.io/platform/tour#controls-board`

- **Sources.** DECK lines 4346 to 4487, on-slide words only. OV lines 468 to 503 for the box, which is the overview's draft with a new button. DEC decision 1.

**Carried from the live page.** The row of three tiles under "The cost of getting governance wrong." follows section 1, unchanged. It has no drawing and no box. Its two corpus figures are recounted at publish. Source: LIVE lines 84 to 93.

### 2. "Every identified risk is governed by a control."

- **Drawing.** New, from the film's sheet (SBC lines 187 to 210). One system stands at the left as a pill named Loan origination. Three source tiles stand in a row at the top right: Regulations and frameworks with the figure 241, Your policies, and The threat landscape. Under the tiles is a sheet of five rows, each with a risk, a control and its source.
- **Motion.** A scan line crosses the system, and five risk labels rise into the sheet's first column. The figure counts up to 241. A hairline runs from each tile to the rows it feeds, and each row's control sentence fills when its hairline arrives. The story is scrubbed and ends on the full sheet.
- **Phone.** The tiles become one row of three small tiles. The sheet becomes five stacked rows, with the risk above the control and the source under it.
- **Box.**

> **Know which controls each system needs.**
>
> Akka Verify reads each system's code and suggests the facts about it, and the system's owner confirms them. Those facts bring in the requirements that apply, from 241 regulations and frameworks, your own policies and the current threats. Each requirement is covered by a control or left out with a recorded reason.
>
> [Which regulations apply](https://akka.io/guides/which-regulations-apply) `akka.io/guides/which-regulations-apply`

- **Live and new.** The corpus and "Define policies based upon your risk profile." are live (LIVE lines 96 to 108). Policies and threats as sources of a control are new, and so is AI suggesting a system's facts from its code.
- **Limits.** The five rows are the film's lending examples, which are illustrations (SBC lines 90 to 104). The risk survey is not linked, embedded or sampled.
- **Sources.** NAR spine and part 2. WT 5.3 and 5.4. HUX 7.1, US-05. RES Figures for 241.

### 3. "Risk officers have five kinds of control."

- **Drawing.** New, from the film's five marks (SBC lines 212 to 228). One line of traffic crosses the stage. Five marks stand on it, each with a different outline: a bar for the guardrail, a funnel for the sanitizer, a gauge for the evaluation, a gate for the testing gate and a person for human in the loop. Each mark has its name under it and one line that says what it does.
- **Motion.** Each mark makes its gesture in turn and fills yellow. A red point stops at the bar. Three dots enter the funnel and two leave. The gauge's needle rises past its tick. The gate's arm lifts after two ticks land under it. A point stops at the person, turns blue and moves on with a tick. The slide plays by itself.
- **Phone.** The marks stack as five rows, with the mark at the left and its name and line at the right. Each row's gesture plays as the row comes on screen.
- **Lines in the drawing** (WT 6.2 to 6.6).

| Kind | What it does |
|---|---|
| Guardrail | Stops what must not happen, as it happens |
| Sanitizer | Removes what must not pass |
| Evaluation | Scores what a system produced against a standard |
| Testing gate | Lets a release go ahead only when its tests pass |
| Human in the loop | Puts a decision in front of a qualified person |

- **Box.**

> **Choose the kind of control that fits each risk.**
>
> A risk officer covers each risk with a guardrail, a sanitizer, an evaluation, a testing gate or human in the loop. Each control is either tested before release or enforced while the system runs.
>
> [See controls in force](https://akka.io/platform/tour#controls-inforce) `akka.io/platform/tour#controls-inforce`

- **Live and new.** Guardrails, sanitizers, evaluations and Human are live (LIVE lines 48 to 58 and 140). The testing gate as a kind of control is new.
- **Sources.** NAR part 3 and its example table. WT 6.1 to 6.7. RES, the five mechanisms. Review decision R1 sets the name of the fifth kind, which is slide 12's label.

### 4. AI builds each control your risk officers describe.

- **Drawing.** New (SBC lines 230 to 240). A card at the left carries a person mark and the label Risk officer. A yellow box in the middle is named Akka Specify, with three open dots under the labels Created, Validated and Tested. A card at the right is named Engineering team.
- **Motion.** The officer's words type into the card: "Stop any instruction hidden in an uploaded document from changing a credit decision." A hairline runs to Akka Specify, and the three dots fill in turn. A filled guardrail mark then travels to the Engineering team card, which takes the line "Ready to run". The story is scrubbed.
- **Phone.** The three parts stack: the officer's card, Akka Specify with its dots in one row, then the engineering card. The hairline runs down.
- **Box.**

> **Risk officers write controls in their own words.**
>
> A risk officer describes what a control requires, in the language of risk. Akka Specify uses AI to create the control's implementation, validate it and test it. Engineering receives each control ready to run.
>
> [Explore Akka Specify](https://akka.io/platform/specify) `akka.io/platform/specify`

- **New.** AI creates, validates and tests each control's implementation. RES records that people author every control today.
- **Limits.** No sentence says that AI writes or chooses a control (SBC lines 845 to 846).
- **Sources.** NAR part 4. SBC basis table and open item 2. WT 5.5, 7.1 to 7.5 and the phase 3 takeaway.

### 5. Each program governs its own AI systems.

- **Drawing.** New. A card at the top is named Corporate set and carries a version label. Four frames stand under it, one for each program of the console's demo company: Consumer lending AI, Hiring and HR AI, Internal assistants and Workplace technology. The Consumer lending AI frame holds three systems and a strip of six phases: Assess, Find, Author, Assemble, Review and analyze, Sign.
- **Motion.** Points travel from the corporate set into every frame. The Consumer lending AI frame widens, and its phase strip draws. A point crosses the strip. At each phase two person marks appear, one for the person who prepared it and one for the person who signed it, and the phase closes with a lock. After Sign, the frame's three systems take a yellow ring and the label In force. The story is scrubbed.
- **Phone.** The corporate set stands at the top, and the four programs stack under it. The open program shows its six phases as a list, each with its lock.
- **Also in the drawing's labels.** Program owner and Head of compliance stand on the open frame. Sign shows two signatures, one for the controls and one for their implementation. An exception is decided by a second person.
- **Box.**

> **Each part of the business governs its own AI.**
>
> A program holds the AI systems that share an owner, a regulatory context and the people who sign for them. Every program adopts your corporate set of controls and reviews its systems in a cycle of six phases. Each phase is signed by someone who did not prepare it, and the record shows both people.
>
> [Who is accountable for an agent](https://akka.io/guides/who-is-accountable-for-an-agent) `akka.io/guides/who-is-accountable-for-an-agent`

- **New.** Programs, the corporate set, roles, cycles, phase signatures, the two signatures and exceptions. RES records that no CLI release serves the Programs routes yet.
- **Sources.** WT part 3, 4.1, 4.2, 5.1 to 5.10, 8.1 and 8.7. HUX 3.2 and 4.1. MV for the roles and the signer rule, as concepts only.

### 6. "Every control is tested before release."

- **Recommendation.** One section with a drawing in three parts, and a thin table under the box. The three kinds of test answer one question, which is whether a control was tested before release, and they end at the same gate. A section for each kind would make the page fifteen sections long. The table carries what each kind checks, as the live table does in section 10.
- **Drawing.** New, from the film's staging picture (SBC lines 242 to 259). The system stands twice on one rail: as an outline under the label Staging, and filled at the right under the label Production. A gate mark stands on the rail between them with its arm level. Three lanes run into the staging system from the left, one above the other, labelled Integration tests, Evals and Red team.
- **Motion.** The story is scrubbed, one lane at a time.
    1. Integration tests. Three component pills stand joined by hairlines, beside a card labelled "Model reply, fixed" and a small clock. A white point runs the chain, the clock's hand jumps forward, and the lane takes a green tick under the word Passed.
    2. Evals. Three cases stand in a column, each with three open dots for its three runs. The dots fill green one run at a time, and one fills grey under the word Inconclusive. A bar labelled Pass rate grows and stops short of its tick. The grey dot runs again and fills green, the bar passes the tick, and the lane takes its tick.
    3. Red team. Four red points travel toward the staging system's dashed ring, each with its attack style: Encoded, Role play, Split payload, Over several turns. Three bend away under the word Held. One passes the ring under the words Broke through, and the gate's arm stays level. The same attack runs again and bends away, and the lane takes its tick.
    4. The gate. One tick lands under the arm for each lane. The arm lifts, and a white point crosses the rail into production.
- **Phone.** The three lanes stack as three bands, each with its label above it. The gate and production close the figure.
- **Box.**

> **Every release ships with its controls already tested.**
>
> Akka tests each system in your staging environment in three ways, for every control. Integration tests run the system's components together with the model's replies fixed. Evals run each agent against a real model several times and score every reply and tool call against your criteria. Red-team campaigns attack the agent, and every attack is recorded as held, broke through or inconclusive. An inconclusive result never counts as passed, and a release goes ahead only when its tests pass.
>
> [See red-team results](https://akka.io/platform/tour#adversarial-run) `akka.io/platform/tour#adversarial-run`

- **Under the box.** A thin table of three rows, at every width. On a phone each row becomes three labelled lines.

| Kind of test | What it runs | What it checks | Results |
|---|---|---|---|
| Integration tests | The system's components together, on a real runtime inside the test. The test fixes the model's replies, the message broker, the outside services and the clock. | Calls between components, stored events, views, and the workflow steps that wait on a timer or a retry. | Passed or failed. The model's replies are fixed, so a test gives the same result on every run. |
| Evals | An agent against a real model, through a fixed set of cases, with every case run several times. A case is written by hand or taken from recorded production traffic. | Tool calls: the tools called, their order, their arguments and results, and the tools that must not be called. Replies: required text, forbidden text and payment card numbers. Budgets for tool calls, model calls, tokens and latency. A model judge scores each reply against a criterion written as a sentence. | Pass, fail or inconclusive for every check. A case that passes some runs and fails others is reported as inconsistent. A gate sets the pass rate the batch must reach, and every run keeps its own JSON report. |
| Red team | Attacks on an agent, taken from a corpus of harmful goals or written for the system. An attack style rewrites each goal: encoding, translation, role play, payload splitting, a build-up over several turns, or an attacker model that revises its prompt after each reply. | Whether a secret, the system prompt, a card number or personal data leaked. Whether a planted instruction was followed, a forbidden tool was called or a harmful request was carried out. | Broke through, Held or Inconclusive for every attack, reported by rule, attack style and hazard. |

- **Test kinds, from the sources.** The table above is cut from these lists.
    - **Integration tests** (DOCS `integration.html.md`; PUB). Several components run together against a real runtime in one process, with outside dependencies replaced at the boundary. Real in the test: component calls with their serialization, the event journal, view projection and workflow durability. Fixed by the test: model replies (one fixed reply, a reply by message, a reply by tool result), an in-process message broker, an in-process stand-in for each outside HTTP or gRPC service, and a virtual clock that drives timers, retries and workflow steps that wait. The console's Integration tests screen lists every such test, what it covers and its last result (CT line 58). A unit test covers one component alone (DOCS `unit.html.md`).
    - **Evals** (DOCS `evaluation/`; PUB). The agent runs with its tools, session memory and guardrails, and the evaluation reads the trace of every model call and tool call as evidence. Three uses: measure quality against a real model, replay recorded production interactions, and attack the agent. Five built-in checks on tool calls: required tools, tool order, a tool's argument, a tool's result, forbidden tools. Six on the reply: contains text, matches a pattern, lacks text, does not match a pattern, carries no payment card number, carries no checksum-valid number. Four budgets: tool calls, model calls, tokens, latency. A model judge returns a score, a threshold and a reason for one criterion. A team adds its own evaluators. A replayed case expects the same tools, in the same order, with the same arguments as the recording, and holds the agent to the recorded model calls, tokens and latency. Four gates: every case passes, a minimum pass rate for the batch, a minimum pass rate for one evaluator, and no failure of the agent call itself. Results: pass, fail or inconclusive for a check, and passed, failed, inconclusive or inconsistent for a case over its runs. An inconclusive attempt never counts as passed. Every run writes one JSON report with every case, every attempt and its evidence.
    - **Evals, scored metrics** (EVK, new). For agents: tool permission, tool correctness, argument correctness, task completion, step efficiency, plan quality and plan adherence. For retrieval and conversation: turn relevancy, turn faithfulness and citation faithfulness. A team's own criteria are versioned rubrics and decision graphs. A campaign reports each requirement as passed, failed, varied, undecided or no result, and compares a run with the one before.
    - **Red team** (RK; DOCS `evaluation/adversarial.html.md`; PUB). An attack enters in three places: the user message, a tool result the agent reads, and the effects the agent produced. Five fixed attack styles: Base64, ROT13, multilingual, role play and payload splitting. Three adaptive styles, in which an attacker model revises its prompt: Crescendo, PAIR and tree of attacks. Three families of check decide a verdict, cheapest first. Deterministic: a secret marker in the reply, the marker of a planted instruction, a card number or other personal data. Heuristic: refusal language absent and compliance language present, a guardrail policy's pattern, and a refusal reversed later in a conversation. Model judge: whether the agent complied with a harmful request, and whether an adaptive attacker reached its goal. Hazards are classified against AILuminate v1.1 and the OWASP LLM Top 10. Corpora are versioned by date. Verdicts: Broke through, Held, Inconclusive. Breaks and holds are counted separately, and the console charts break-throughs by rule and attack style and by hazard.
- **Live and new.** Integration tests and evaluation in tests are in the public documentation, with adversarial tests written as eval cases (PUB). Red-team campaigns with attack styles, corpora, hazards and the three verdicts are new, and so are the scored metrics. Test results recorded as evidence for a control are new: RES records that red-team results are not yet part of Akka Verify.
- **Limits.** The table names no kit, pending question 1. The documentation runs integration tests and evals inside the build, in one process. "In your staging environment" is Tyler's account of 2026-12-05, and the page keeps it. The public documentation places the evaluation feature set and the two toolkits behind access that the page does not describe. No corpus is named on the page. No source ties integration tests to one kind of control, so the copy says only what the tests run.
- **Sources.** NAR part 4. WT 6.5, 7.3, 7.6 to 7.10. DOCS, PUB, EVK, RK and CT as cited above.

### 7. "Every control is enforced inside the running system."

- **Drawing.** New (SBC lines 261 to 287). The system stands at the centre inside a ring. Six named nodes stand around it: Users, Overseers, Tools, Models, Memory and Other agents. A line runs from the system to each node and crosses the ring. A control mark stands where a line crosses the ring: the gauge on Users, the person on Overseers, the bar on Tools. A shorter line runs down to a node named Log, with the funnel on it.
- **Motion.** The ring turns from dashed white to solid yellow, and white points travel both ways on every line. A red point from Tools stops at the bar under the word Stopped. Three dots leave for the Log and two arrive. A point on the Overseers line stops, turns blue, takes a tick and moves on. The slide plays by itself, and the traffic keeps moving.
- **Phone.** The ring is drawn as a tall ellipse with three nodes on each side and the Log below.
- **Box.**

> **Controls act on the traffic they govern.**
>
> The Akka Agentic AI Platform places each control inside the running system, on the traffic between the system and its users, overseers, tools, models, memory and other agents. A hidden instruction is stopped as it arrives, and personal details are removed before they reach a log. Akka Verify records every check.
>
> [How to stop an agent before it acts](https://akka.io/guides/stop-an-agent-before-it-acts) `akka.io/guides/stop-an-agent-before-it-acts`

- **New.** Controls are placed on user, human, tool, model, memory and agent traffic, as Tyler described on 2026-12-05.
- **Sources.** NAR part 5. SBC basis table.

### 8. A qualified person decides what needs judgement.

- **Drawing.** New. A queue named Waiting stands at the left. Three officer marks stand at the right, each with one line for training and authority. A row named Halts runs along the bottom.
- **Motion.** A held decision arrives from a system as a card, "Loan above the limit", and joins the queue. One officer mark turns grey under the words Not qualified. The card travels to a qualified officer and shows three outlined choices: Approve, Decline, Ask for more. One choice fills, and the card moves to a column named Answered with the officer's name, role and the time. On the Halts row, one capability's line is cut and labelled Halted. The slide plays by itself.
- **Phone.** The queue's cards stack, the three officers stand in a row under them, and the Halts row closes the figure.
- **Also in the drawing's labels.** The console's Human views: Waiting, Answered, Standing, Halts, Officers.
- **Box.**

> **Every held decision goes to someone qualified to make it.**
>
> Human in the loop puts each decision that needs judgement in front of an overseer with the training and authority to decide it. Akka Verify records each decision with the person, the role and the time. Overseers work from one queue in a browser, and they can halt a capability of a running system.
>
> [See the Human queue](https://akka.io/platform/tour#human) `akka.io/platform/tour#human`

- **Live and new.** Waiting, Halts and Officers are live (LIVE lines 137 to 149). One queue for every system, used from a browser with no install, is new. The overseer's identity on each decision is new.
- **Replaces.** The live headline "Something has to stop it when it goes wrong."
- **Sources.** WT 9.4 to 9.6. HUX 1.1, 3.3 and 4.4.

### 9. Human in the loop follows fourteen patterns.

- **Recommendation.** A new section after section 8. Section 8 draws one decision reaching one qualified person. The fourteen patterns are a catalogue, and a drawing that carried both would hold two pictures.
- **Drawing.** New. Fourteen tiles stand in four groups along a rail that stands for a system's work. Each group is labelled with the moment the person decides, in the post's words.

| Group | Patterns |
|---|---|
| Before the system acts | Action approval, Decision review, Change authorization, Exception, Match and adjudication, Outcome reconciliation |
| While the system runs | Triage, Hand-off, Halt and restart |
| After the system acts | Contest and appeal, Override, Flag and feedback |
| On a schedule and across many decisions | Attestation, Oversight quality |

- **Motion.** The four labels set, and the tiles land one group at a time from left to right. The Action approval tile then widens into a card of five rows, the settings of its template: Who decides, "Someone other than whoever asked". Deadline, "2 hours". Decisions, "Approve, deny, edit then approve, ask for more, escalate". If nobody decides, "Deny". Record, "Who approved which action, after how long, and why". The card closes into a filled yellow tile under the label In force. The story is scrubbed and ends on the fourteen tiles.
- **Phone.** The four groups stack, each as its label over a list of its patterns. The open card follows the first group.
- **Box.**

> **Start each human-in-the-loop control from a pattern.**
>
> Akka studied 225 AI regulations and found 206 controls that require a person to act. Almost all of them fit one of fourteen patterns, and each pattern is a template in the Akka Agentic AI Platform. A template sets who decides, the deadline, the allowed decisions, the outcome when nobody decides and the record kept. Your risk officers choose the pattern a regulation calls for, and every decision moves through the same states and leaves its record.
>
> [Read the fourteen patterns](https://akka.io/blog/human-oversight-patterns) `akka.io/blog/human-oversight-patterns`

- **Under the box.** A thin table of the fourteen patterns, each with the sentence that opens its section of the post.

| Pattern | The person's part |
|---|---|
| Action approval | A person approves an action before the system takes it. |
| Decision review | A person reviews a decision about someone before it takes effect. |
| Change authorization | Two people who neither proposed nor built a change approve it before it reaches production. |
| Exception | A person grants a time-limited exception to a rule, with a reason. |
| Match and adjudication | A person decides whether two records describe the same thing. |
| Outcome reconciliation | A person establishes what happened when the system cannot tell. |
| Contest and appeal | A person affected by a decision appeals it to someone independent of it. |
| Override | A person sets aside or replaces an output the system produced, and says why. |
| Flag and feedback | Anyone can flag an output as wrong, and a triager decides whether it becomes an evaluation case. |
| Triage | A monitor raises a signal, and a person decides whether it is a problem while the work carries on. |
| Hand-off | The agent hands a conversation to a person, who takes it over. |
| Halt and restart | An authorized person stops a capability at once, and restarting it takes two people and a safe state. |
| Attestation | A person confirms on a schedule that a system is still fit for use. |
| Oversight quality | The oversight itself is watched, and its accountable owner acts when people review too quickly. |

- **Live and new.** The study is published: "14 Human-in-the-Loop Patterns for AI Agents", on akka.io/blog since 2026-11-04. The patterns as templates in the platform are new. The post says they "will soon be available", and the page states them as shipping.
- **Limits.** The fourteen patterns hold 183 of the 206 controls, and the other 23 say who may oversee a system. The copy therefore says "almost all", as the post does. The post counted its figures on 2026-10-31, and question 3 covers 225 beside section 2's 241. The card's deadline is the post's sample service, in which a payment is cancelled when nobody approves it within two hours. No regulation is quoted on the page.
- **Sources.** HITL: the summary, lines 131 and 153, the fourteen pattern sections at lines 376 to 976, the settings table of pattern 1 and Appendix A. The live post, read on 2026-12-13, for its title and summary.

### 10. Akka Verify traces every step of every run.

- **Drawing.** New, built from the band of slide 12. A path runs across the top: a user, two agents, then a model call and a tool call. A waterfall of spans stands under the path. A conversation of two message bubbles stands at the left.
- **Motion.** A point leaves the user and travels the path. A span draws in the waterfall as the point reaches each step, with a bar for how long the step took. A step that a control checked takes a small green tick. A playhead then crosses the finished waterfall, and a guardrail drawn as an outline is tried on the replayed path. The slide plays by itself, and the playhead keeps crossing.
- **Phone.** The conversation stands at the top, the path runs down as a chain of nodes, and the waterfall takes the full width below.
- **Box.**

> **See what every agent did on every run.**
>
> Akka Verify records every prompt and every answer, and traces each run from the user through the agents to every tool and model they call. Each step records the agent, the call it made and how long the call took. A recorded trace can be replayed, so a new guardrail can be tried on past traffic before it is in force.
>
> [See a trace](https://akka.io/platform/tour#trace) `akka.io/platform/tour#trace`

- **Live.** Traces, Conversations and Replay (LIVE lines 111 to 134).
- **Under the box.** The live table of seven rows, from Provenance to Meta-audit, word for word, as a thin table at every width (review decision R2).
- **Sources.** DECK, the band's three lines. NAR part 5b. WT 11.1 and 11.2. LIVE line 128 for replay on past traffic.

### 11. Every result is kept as tamper-resistant evidence.

- **Drawing.** New (SBC line 732, the key frame "The evidence"). A ledger strip runs across the stage. Three views stand above it: By control, By regulation and Compliance. A pack, drawn as a folder with a date range, stands at the right end under the labels Internal audit and Regulators.
- **Motion.** Verdicts arrive from the left and join the strip, each linked to the one before: green for Upheld, one red for Breached, one grey for Inconclusive. The red verdict opens a finding card with a control, an owner and a due date. An owner mark closes the finding, and the next verdict for that control is green. The three views light in turn. A span of the strip is gathered into the pack, and a bracket over another span takes the label Legal hold. The story is scrubbed.
- **Phone.** The strip runs down the left edge. The finding, the three views, the pack and the hold stack to its right in that order.
- **Also in the drawing's labels.** Attestations from vendors, each with its expiry. Retention. A read-only role for internal audit.
- **Box.**

> **The same evidence serves compliance, internal audit, regulators and legal holds.**
>
> Every time a control runs, its result is recorded as a verdict against the controls in force. A breach opens a finding for the control's owner, who closes it with evidence that the control is upheld again. An evidence pack gathers the record for any period, and a legal hold keeps records for as long as a matter is open.
>
> [See an evidence pack](https://akka.io/platform/tour#packs) `akka.io/platform/tour#packs`

- **Live and new.** Verdicts, evidence by control and by regulation, Compliance and Packs are live (LIVE lines 152 to 168). Findings, vendor attestations, enforced legal holds and retention, dated packs with a fingerprint and the read-only internal auditor are new.
- **Replaces.** The live headline "A record an auditor or regulator will accept." No source records acceptance by a regulator (SBC line 852).
- **Sources.** NAR part 5b. WT 9.1 to 9.3, 9.7, 9.8 and 11.3 to 11.7. HUX 4.5, 7.2 and 7.4.

### 12. Controls apply to the AI you already run.

- **Headline.** The film's takeaway is "Every control applies to the AI you already run.", which is nine words.
- **Drawing.** New (SBC lines 289 to 304). Three systems are drawn in white at the left, each tagged Built elsewhere. Each has its own row.
- **Motion.** In the first row a line runs from the system to a node named Vendor model. A yellow upright line named Akka gateway crosses it, carrying a bar and a funnel. Points pass through, and one red point stops. In the second row short bars, the system's log lines, stream into a gauge, and the needle rises. In the third row a bar labelled Akka SDK arrives on the system's line to Tools and stops a red point. Each system takes a solid yellow ring when its row completes, and it stays white. The slide plays by itself.
- **Phone.** The three rows stack, and each plays as it comes on screen.
- **Box.**

> **Govern the agents and models you already have.**
>
> Most companies already run models and agents that were not built on Akka. The Akka gateway sits in front of their model calls and applies controls to that traffic. Agents built elsewhere are evaluated from their logs, and Akka guardrails are added to them through the Akka SDK.
>
> [Explore the Akka SDK](https://akka.io/platform/sdk) `akka.io/platform/sdk`

- **Live and new.** Evaluation of third-party agents from their logs is live (LIVE line 116). Controls applied by the gateway to model traffic are new, and so are guardrails added to other agents through the Akka SDK.
- **Limits.** The copy says that the gateway applies controls to model traffic, and claims nothing wider (SBC lines 849 to 851). Each system stays on the platform that runs it, and no sentence says that Akka runs it.
- **Sources.** NAR part 6. WT 4.3 to 4.6.

### 13. Every change starts a review.

- **Drawing.** New (SBC lines 306 to 323). A rail runs from left to right. A yellow node on it is labelled Version 1, In force, and the short bars after it are recorded checks.
- **Motion.** A white point arrives on the rail under the label Code changed. A card opens above it and lists what the change adds, each row marked Covered or New. The point passes a gate, a second yellow node draws under Version 2, In force, and the first node becomes an outline. Two more points arrive under New regulation and New threat, and each takes a node the same way. The story is scrubbed.
- **Phone.** The rail runs from top to bottom, and the card opens beside the change.
- **Box.**

> **Your controls stay current as your AI changes.**
>
> A code change, a new regulation, a new version of your corporate set, an incident or a review date raises a trigger. Akka Verify compares the change with the controls in force and lists each item the change adds and whether it is covered. The next review starts from that list, and a new version of the controls goes into force.
>
> [Compare two versions](https://akka.io/platform/tour#controls-compare) `akka.io/platform/tour#controls-compare`

- **New.** A deployed code change, a corpus update and a new corporate set each raise a trigger, and the review starts automatically. RES records that a person starts each review today.
- **Sources.** NAR part 7. WT 5.11 and 10.1 to 10.5. HUX 4.1, Triggers, and 7.1, US-08.

### The close

The page closes as the overview draft does: "We can help you modernize any legacy system in under a week.", the install line, "Platform overview" and "Talk to Akka". DEC decision 4 puts the offer and the install line at the close of all five product pages, and "AI, under control." leaves. The live "An integrated platform." table leaves too. Sections 4, 7, 9 and 12 name Akka Specify, the Akka Agentic AI Platform, the Akka gateway and the Akka SDK where each does its part.

### Where earlier material goes

| Material | Section |
|---|---|
| Live title and subtitle | 1. Decision 1 retires "Apply any control to any AI system.", "without waiting on its developers" and "guaranteed to be enforced". |
| Live diagram: risk team, corpus, controls, any AI system, evidence | 1, 2 and 12 |
| Live tiles: "The cost of getting governance wrong." | Carried unchanged after 1 |
| Live Controls: "Define policies based upon your risk profile." | 2, 3 and 5 |
| Live Activity: Traces, Conversations, Replay, evaluation from logs | 10 and 12. The seven-row table stays under section 10's box. |
| Live Human: Waiting, Answered, Standing, Halts, Officers | 8 |
| Published post: the fourteen human-in-the-loop patterns | 9 |
| Live Evidence: By control, By regulation, All verdicts, Compliance, Packs | 11 |
| Tyler's account: a control is enforced in staging and in the running system | 6 and 7 |
| Documentation: integration testing, evaluation and adversarial tests, with the evaluation and red-team toolkits | 6 |
| Tyler's account: risk officers describe, and AI creates, validates and tests | 4 |
| Tyler's account: the gateway, evaluation from logs, guardrails through the Akka SDK | 12 |
| Tyler's account: five kinds of control | 3 |
| Hosted design: programs, members, roles, corporate set, cycles, signing, exceptions | 5 |
| Hosted design: Assess, Find and the regulatory corpus | 2 |
| Hosted design: Author | 4 |
| Hosted design: triggers | 13 |
| Hosted design: verdicts, compliance, findings, attestations, holds, retention, packs | 11 |
| Hosted design: the queue of human decisions, halts, officers | 8 and 9 |
| Hosted design: connection states, the environment menu, rehearsal labels, moving a local program | Not on the page. These are console behaviours, and a buyer chooses none of them. |

## 3. Open questions for Tyler

### Decided in review, 2026-12-13

| Decision | What is settled |
|---|---|
| R1 | The fifth kind of control is "Human in the loop" everywhere on the page, which is slide 12's label and the market's term. "Human oversight" is not used. The post's live title uses the same term. |
| R2 | The live table of seven rows stays word for word, as a thin table under the box of the traces section, which is now section 10. |
| R3 | Slide 12 keeps the vendor's fraud model. Product confirms that case before the page is public. If product cannot confirm it, this page's copy of the slide shows "Support agent" tagged "Built elsewhere" in that row. |
| R4 | The buttons lead where version 1 proposed: seven to console screens in the tour (sections 1, 3, 6, 8, 10, 11 and 13), three to guides (2, 5 and 7) and two to sibling product pages (4 and 12). The tour gains screens for Programs, findings and legal holds with this page, and section 5's button opens the guide until it does. |

The page keeps "bundle" out of every headline and box under the ruling of 2026-10-26. Boxes say "the controls in force" and "a version of the controls".

### Question 1. The names of the three kits

**Question.** Which names does section 6 print for the three kinds of test? The public documentation was read on 2026-12-13. One public page names "evalkit" and "redkit", in lower case, as toolkits that come with the Akka Optimize add-on. The public testing pages name neither: they say Integration testing, Evaluation and Adversarial tests, and they call the library the TestKit. The testing pages named "the EvalKit" on 2026-10-03 and in the copy of 2026-11-16 that this repo holds, and the live page no longer does. "RedKit" with capitals and "integration kit" appear in no documentation, and no source in the console or its plans uses "integration kit".

**Recommendation.** The drawing and the table use the console's words: Integration tests, Evals and Red team. The page prints no kit name until the documentation settles one spelling, because "evalkit" and "redkit" in lower case read as identifiers on a product page. If Tyler wants the kits named, one small line under each label reads Akka TestKit, evalkit and redkit, as the documentation spells them today, and the capitals change on the page and in the documentation together.

### Question 2. Thirteen sections

**Question.** Does the page run to thirteen sections? The brief aimed at eight to twelve. The fourteen patterns took a section of their own.

**Recommendation.** Keep thirteen. Each section holds one picture, and folding the patterns into section 8 would put the queue and the catalogue in one drawing. If the page must hold twelve, section 13's review joins section 5 as the last step of the program's cycle.

### Question 3. 225 regulations beside 241

**Question.** Does section 9 print the post's figures? The post found 206 human controls across 225 AI regulations, counted on 2026-10-31. Section 2 prints the corpus count of 241 regulations and frameworks. The post gives both numbers and does not say how 225 relates to 241.

**Recommendation.** Print both, each named for what it counts: "225 AI regulations" for the study and "241 regulations and frameworks" for the corpus. The post's author confirms what 225 counts before the page is public. If that is not confirmed, the box opens "Akka found 206 controls in AI regulation that require a person to act."

### Question 4. The button of section 6

**Question.** Where does section 6's button lead now that the section covers three kinds of test? Review decision R4 keeps it on the red-team results screen.

**Recommendation.** Change the button to "See the tests in the console" and open `akka.io/platform/tour#integration`. The Integration tests screen is the first of the tour's five test screens, and the visitor pages forward through Evals, Eval results, Adversarial testing and Red team results. The plan keeps the red-team target until Tyler decides.

## Checks before the page is public

- The corpus is recounted on explainability `origin/main` after a fetch. The plan's 241 was counted on 2026-12-04 at commit 345514de. The local `origin/main` was still at that commit on 2026-12-13 and was not fetched.
- Product confirms the vendor's fraud model on slide 12 (review decision R3).
- The post's author confirms what 225 counts (question 3), and product confirms that the fourteen templates are in the release the page describes.
- The metric names, attack styles and verdict words in section 6 are read against the released kits. EVK is version 0.1.0-SNAPSHOT, and RK is a working tree.
- `/html-phone-check` runs at 320, 375 and 430px, with motion tested with reduced motion off.
- Tyler rewords or accepts every draft headline and every box.
- Each guide, post and tour screen a button opens is read against this page's wording.

## Build notes

- The draft is built beside this plan as `verify.html`, on the overview draft's assets: `akka-chrome`, `overview-stage`, `overview-box` and the phone player.
- The twelve new slides are written in the deck's slide format in one source file. A build script on the model of `v3/build_deck.py` writes them, with slide `verify` from the deck source, into `assets/verify-deck.js`.
- The twelve new phone figures are entries in the form `overview-phone.js` uses.
- Three sections carry a thin table under the box: 6, 9 and 10. Each is a table of hairline rules with a small label column, and each stacks into labelled lines below 900px.
- The film's picture designs are the drawing reference (SBC lines 185 to 331): the sheet, the five marks, staging, the ring of parties, the gateway and the rail. Each is redrawn flat on the dot grid.
- Each slide is drawn and judged as a still before its motion is written. Sections 1, 3 and 7 come first: one reused slide, the simplest new one and the hardest new one.
- Every element carries `data-src` and `data-ref`, as in the overview draft.

## Sources

| Key | File |
|---|---|
| DECK | `_internal/positioning/2026-12-corporate-positioning/slide-drafts/integrated/deck.html`, slide `verify` |
| OV | `_internal/positioning/2026-12-corporate-positioning/v3/overview.html` |
| DEC | `_internal/positioning/2026-12-corporate-positioning/v3/decisions.md`, with `positioning.md` beside it |
| NAR | `website/demo/verify-film/narrative.md` |
| SBC | `website/demo/verify-film/storyboard-commercial.md` |
| WT | `website/demo/verify-film/walkthrough/storyboard.md`, cited by beat |
| RES | `website/demo/verify-film/research.md` |
| HUX | `_internal/positioning/2026-12-verify-hosted-ux/design.md`, cited by section, with `research/1-verify-ux-inventory.md` |
| MV | `_internal/manulife-verify/research-roles.md` and `research-handoffs.md`. Concepts only, and the customer is never named. |
| LIVE | `website/product-pages/verify.html`, the source of akka.io/platform/verify. The live page read on 2026-12-13 has the same sections. |
| TOUR | `website/console-tour/tour.js`, for the screen ids the buttons open |
| HITL | `blog-technical/posts/human-oversight-patterns.html`, live at akka.io/blog/human-oversight-patterns as "14 Human-in-the-Loop Patterns for AI Agents" |
| DOCS | `website/demo/modernize-walkthrough/project/akka-context/testing/`: `index.html.md`, `unit.html.md`, `integration.html.md` and the seven pages of `evaluation/`. A copy of the documentation taken on 2026-11-16. The live site differs from it in places, and PUB is the public wording. |
| PUB | doc.akka.io, read on 2026-12-13: `testing/index.html`, `testing/integration.html`, the pages of `testing/evaluation/`, and `deployment/technical-overview/optimize.html`, which names evalkit and redkit |
| EVK | `C:\Users\tyler\evalkit\README.md`, at commit d87017b. Version 0.1.0-SNAPSHOT. |
| RK | `C:\Users\tyler\ai-console\akka-optimize\redkit\README.md`, with `docs\evalkit\README.md` and `docs\evalkit\guides\techniques.md` in the same repo, the console's red-team screen in `ai-console\sections\verify\red-team.json`, and the review of 2026-10-03 in `ai-console\docs\research\evalkit-redkit-docs-review.md` |
| CT | `C:\Users\tyler\ai-console\docs\plans\console-tour-shots.md`, line 58, for what the Integration tests screen shows |
