# Optimizing with Akka, in the console: storyboard for the ten-minute walkthrough

Third draft, 2026-11-24. A narrated walkthrough of about ten minutes on the console's real screens, in the style
of the modernize film (`../modernize-console/storyboard-v3.md`). Tyler approved the narration for building on 2026-11-24, and each line is still his to
reword. The facts come from `research.md`.

## The spine

One week of one system's AI spend is followed from the total to a change that lowers it, and to the record of what
the change saved. The film stops at seven steps. At every step it says what the step takes in, shows the step on
its real screen, and says what the step hands on. At the sixth step two experiments run. One is promoted. The
other crosses a limit, and the gateway rolls it back. The film ends on the budget, back within plan, and on the
next opportunity.

## The system

| | |
|---|---|
| System | The Loan Origination Assistant, the console's sample. It is the lending system the two earlier films built. |
| Agents | Five, from the sample: `applicant-support`, `eligibility-assessor`, `notice-writer`, `deadline-extension-judge` and `support-answer-judge`. |
| Owner | The owner of the system, spoken of in the third person ("the owner"). |
| Period | Seven days, compared with the seven days before. The budget is for the month. |
| The change the film follows | Applicant questions move from `frontier-large` to `frontier-mini`. |
| The change that is stopped | Eligibility assessments on `frontier-mini`. Its failed share crosses the owner's limit at 5 percent. |
| Training | One reference, in scene 47. The film shows the Training page for a few seconds and does not open it. |
| Data | A fixture written for the film, so that every page tells the same week. See What must be built. |

## What each step takes in and hands on

The viewer moves from step to step on these hand-offs. Each is spoken in the step's first and last lines, and
shown in a strip at the foot of the frame.

| Step | Console page | Takes in | Hands on |
|---|---|---|---|
| Record | Inference › Gateway | Every request an agent sends to a model | One record for each request: its tokens by class, its model, its caller, its tags and its route |
| Divide | Cost › Overview, Costs, Prices | The records and the price catalog | The week's cost, divided by model, use case, team and agent, and the one row that costs the most |
| Inspect | Activity › Conversations, Traces, Agents | That row | The conversations and traces behind it, and what one question costs |
| Find | Cost › Savings | The week's records | The avoidable cost by kind, and a proposed change with its saving as a range and its quality reading |
| Preview | Inference › Use cases, Routing | The proposed change | A draft rule, and the count of last week's requests it would route differently |
| Try | Inference › Experiments | The previewed rule | A candidate measured on real traffic against the owner's limits, then promoted or rolled back |
| Prove | Cost › Savings, Costs, Budgets | The promoted rule | The saving realized per day against its estimate, and the budget back within plan |

## How it is shown

The style is the modernize film's, which Tyler approved on 2026-11-21.

1. **Every screen opens whole.** A console screen first appears complete and unscrolled, with the console's own
   top bar in view. The console is recorded in a 1920 by 1080 window.
2. **The film navigates the way a person would.** To reach a part lower on a page, the console's own page
   scrolls, slowly, with the whole screen in place.
3. **The camera moves only to go into one part, and it comes back out.** A move goes from the full screen into
   one table or one drawing, holds, and returns to the full screen before the film moves on.
4. **Work is seen happening.** Live traffic moves. A preview counts up as it reads the hours. An experiment's
   figures and history lines arrive one at a time.
5. **The pace is gentle.** A page scroll averages 300 px a second and eases in and out. One thing changes at a
   time.
6. **A bar above the console marks the step.** It sits in its own band, never over the console.
7. **A strip at the foot of the frame carries the hand-off.** It reads what the step takes in on the left and
   what it hands on on the right. The right side lights when the step finishes.
8. **A command is shown in a panel beside the console, never as a terminal.** The panel is used twice, for the two
   things the CLI does: creating an experiment and locking routing.
9. **Graphics appear only where no screen exists:** the opening, the system, the recap and the closing card.

## Scenes

"Screen" names the console page and how the film moves on it. "Graphic" is drawn. Times are targets. Every figure
is the fixture's design value from Figures the fixture must hold, and each is checked against the recorded screen
before the voice is made.

### Opening (0:00 to 0:55)

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 1 | Graphic: the Akka Agentic AI Platform and its four solutions, with Akka Optimize lit. | "The Akka Agentic AI Platform scales AI efficiently. It has four solutions: Akka Specify builds systems, the Akka SDK runs them, Akka Verify governs them, and Akka Optimize runs them on the right models." | 15 |
| 2 | Graphic: a week's total, a line from it to one request, a line from the request to a changed route. | "This film follows one week of one system's AI spend in the Akka console: from the total, to the requests behind it, to a change that lowers it, and to the record of what the change saved." | 15 |
| 3 | Graphic: the Loan Origination Assistant, its five agents, the gateway, and three models beyond it. | "The system is a lending assistant. Five agents answer applicants, assess eligibility, and write notices. Every one of them sends requests to a model, and every request passes through the Akka gateway." | 13 |
| 4 | Graphic: the seven steps as a row of tiles that light in turn, each with what it hands to the next. The row then becomes the bar above the console. | "The film takes seven steps. Record keeps every request. Divide shows where the money went. Inspect opens the requests behind one figure. Find lists what could cost less. Preview tests a change on last week's traffic. Try runs it on real traffic within limits. Prove records what it saved." | 22 |

### Record (0:55 to 2:10)

**Takes in:** every request an agent sends to a model. **Hands on:** one record for each request.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 5 | Screen: Inference › Gateway, whole. The four cards, then the Coverage table. | "Record is the first step. The Gateway page shows which agents send their requests through the gateway. All five do, so no request to a model is missing from what follows." | 13 |
| 6 | Screen: the page scrolls to Live traffic. The figures tick: exchanges per second, tokens in, tokens out. | "Live traffic shows the requests as they happen: seven exchanges a second, the tokens going in to the models, and the tokens coming back." | 11 |
| 7 | Screen: Big screen. The flow fills the window: callers on the left, the router's stages in the middle, the models on the right. | "This is the same traffic as a picture. The agents are on the left and the models are on the right. Between them, the gateway authorizes each request, recognizes its use case, and decides which model answers it." | 16 |
| 8 | Screen: the camera goes into the stages, where the yellow arc and the "Answered" branch leave the flow, and comes back out. | "The gateway lowers cost before any model is called. It answers a repeated request from an answer it kept, and it keeps each conversation on one model, so the provider's prompt cache keeps working." | 15 |
| 9 | Screen: the camera goes into the models column: tokens in and out, and latency at the 95th percentile, for each model. It comes back out. | "Each model shows the tokens it takes in, the tokens it sends out, and how long its answers take. The gateway itself adds sixteen milliseconds at the ninety-fifth percentile." | 13 |
| 10 | Screen: Exit the big screen. The page scrolls to Chain in force: "Records cost: Yes". The strip's right side lights. | "A second stage writes every exchange to storage. Record hands on one record for each request: its tokens, its model, its caller, and its route." | 11 |

### Divide (2:10 to 3:40)

**Takes in:** the records and the price catalog. **Hands on:** the week's cost, divided, and the row that costs
the most.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 11 | Screen: Cost › Overview, whole. The four cards arrive one at a time. | "Divide takes those records and prices them. The week cost four thousand eight hundred twelve dollars, up eighteen percent on the week before." | 11 |
| 12 | Screen: the "Projected over" row under the cards. The camera goes into the row and comes back out. | "The month is projected to end at twenty thousand nine hundred thirty dollars, against a budget of twenty thousand. The console raises that as the one thing that needs attention." | 12 |
| 13 | Screen: the Questions panel under the attention rows. "Where did the money go?" is chosen, and Cost › Costs opens whole, grouped by model. | "The Overview lists the questions an owner asks, and each one opens the view that answers it. Where did the money go opens Costs. By model, frontier-large took seventy percent of the week's cost." | 14 |
| 14 | Screen: Group by changes to Use case, then Team, then Agent. The table redraws each time, and the total row stays the same. | "The same week divides by use case, by team, and by agent. The rows always add up to the same total. Applicant questions are the largest use case, at two thousand one hundred sixty-five dollars." | 15 |
| 15 | Screen: Measure changes to Tokens, then Cache-read share. | "Cost comes from tokens, and the gateway counts them in five classes. For applicant questions almost none of the prompt was read from the provider's cache." | 11 |
| 16 | Screen: Compare to prior period. The change is listed by cause. | "Against the prior week, the increase has two causes. More requests added five hundred twelve dollars, and longer prompts added two hundred thirty-six." | 11 |
| 17 | Screen: Cost › Prices, whole. The catalog version in force, then Price sources. | "Every figure rests on the price catalog. Each price is kept with its source and its date, and a new version is published when a price changes." | 11 |
| 18 | Screen: back on Costs by use case, the applicant-question row. The strip's right side lights. | "Divide hands on one row: applicant questions, answered by frontier-large, sixty-one thousand nine hundred requests at three and a half cents each." | 11 |

### Inspect (3:40 to 4:40)

**Takes in:** that row. **Hands on:** the conversations and traces behind it.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 19 | Screen: the row's conversations open on Activity › Conversations, whole, already filtered to the use case and sorted by cost. | "Inspect opens what is behind that row. These are the applicant questions of the week as conversations, each with its turns, its tokens, its cost, and its outcome." | 12 |
| 20 | Screen: one conversation opens: "Which documents do you still need for A-1088?" and the agent's answer. | "This applicant asked which documents were still needed. The agent answered in one turn, and an evaluation marked the answer correct." | 10 |
| 21 | Screen: its trace opens. The spans arrive in order, and the request to the model opens beside the flow with its tokens by class. | "The trace shows each step of that request. The model read eleven thousand tokens of prompt to write a short answer, and none of the prompt came from the cache." | 12 |
| 22 | Screen: Activity › Agents, whole. The `applicant-support` row: through the gateway, its model, its evaluations. | "The Agents view lists every agent with its model, its requests, and its evaluation results. Applicant support answers on frontier-large." | 10 |
| 23 | Screen: back to the conversations list. The strip's right side lights. | "Inspect hands on a finding: a short, common question is being answered by the most expensive model, with a long prompt that is paid for in full each time." | 12 |

### Find (4:40 to 5:35)

**Takes in:** the week's records. **Hands on:** a proposed change with a range and a quality reading.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 24 | Screen: Cost › Savings, whole. The four cards. | "Find reads the same records for cost that was avoidable. The Savings page states what could be saved, what is in flight, and what has been realized." | 11 |
| 25 | Screen: the page scrolls to Avoidable cost by kind. The camera goes into the table and comes back out. | "Avoidable cost is listed by kind. Prompts sent without the cache cost six hundred twelve dollars this week, repeated requests two hundred three, and failed attempts one hundred forty-eight." | 13 |
| 26 | Screen: Opportunities. The row "Cache applicant-support's stable prompt prefix". | "Each opportunity states its saving per day as a range, and whether it carries a risk to quality. Caching the stable part of the applicant prompt carries none." | 11 |
| 27 | Screen: "Cost if served on another model" prices the week on frontier-mini. Then Proposed, the row "applicant-question on frontier-mini": the saving range, and Quality "Meets the bar". The strip's right side lights. | "A second change would save more. The console prices the week's applicant questions as if a smaller model had answered them. An offline evaluation then scored that model on recorded questions, and it meets the quality bar the owner set. Find hands on this proposed change." | 19 |

### Preview (5:35 to 6:35)

**Takes in:** the proposed change. **Hands on:** a draft rule and the count of requests it would move.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 28 | Screen: Inference › Use cases, whole. The cards, then the applicant-question row. | "Preview starts with the use case. The gateway discovers use cases from the traffic itself: requests that mean the same thing are grouped, and the owner names each group." | 12 |
| 29 | Screen: Inference › Routing, whole. The rulesets, then the routing ruleset's rules in priority order. | "Routing holds the rules. One ruleset decides which model answers each request, and six more tag each request with its team, its environment, and its region." | 11 |
| 30 | Screen: Preview a draft rule opens. The draft arrives in the box: applicant questions go to `mini`. | "The owner drafts a rule that sends applicant questions to frontier-mini, and asks for a preview. Nothing is applied." | 9 |
| 31 | Screen: the run counts up: hours read, requests read, unchanged. The table "Requests routed differently" fills. | "The gateway replays last week's recorded requests through the draft. Of eight thousand eight hundred forty requests it read, six thousand one hundred ninety would be routed differently." | 12 |
| 32 | Screen: the camera goes into the table's cost columns and comes back out. The strip's right side lights. | "Those requests cost two hundred seventeen dollars as they were routed, and would cost twenty-seven under the draft. Preview hands on the draft rule with that count." | 12 |

### Try (6:35 to 8:35)

**Takes in:** the previewed rule. **Hands on:** a candidate measured within limits, then promoted or rolled back.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 33 | Screen: Inference › Experiments, whole, with the commands panel beside it. `akka-optimize routing-experiments apply applicant-questions-mini` completes, and the experiment appears in the rail as Draft. | "Try runs the change on real traffic. The owner creates an experiment from the command line. It names the candidate, the steps, the limits, and what happens when a limit is crossed." | 13 |
| 34 | Screen: Start. The first step lights at 5 percent, the Baseline and Candidate cards fill, and the history takes its line. | "The experiment starts at five percent of applicant questions. The reason is recorded with the action: the offline evaluation passed." | 10 |
| 35 | Screen: the Limits table fills, row by row, each ending in "Within". The camera goes into the table and comes back out. | "The owner set two limits. The candidate's cost per thousand requests must be at least half below the baseline, and its failed share at most half a point above. The gateway checks both on a schedule, and both are within." | 16 |
| 36 | Screen: Advance to 25%. The second step lights, and the history takes "5% read clean for 24 hours". | "A person approves each step. After a clean day at five percent, the owner advances to twenty-five." | 8 |
| 37 | Screen: the rail. A second experiment, `eligibility-mini`, opens: Rolled back. Its history shows the roll back taken by the gateway. | "A second experiment tried the same model on eligibility assessments. At five percent its failed share rose one point two, past the limit, and the gateway rolled it back. Every assessment returned to the first model." | 15 |
| 38 | Screen: Now, whole. The attention row for the rolled back experiment. | "The Now page raised it for the owner, with the limit that was crossed and the hour it happened." | 8 |
| 39 | Screen: Inference › Routing with the commands panel. `akka-optimize routing-lock set` completes, and the banner states who locked routing, when and why. | "While the owner looks into it, a routing lock stops every change to where traffic goes. The lock states who set it and why, and the owner lifts it when the look is done." | 14 |
| 40 | Screen: back on `applicant-questions-mini`. Advance to 50%, then 100%. The Baseline and Candidate cards change with each step. | "The first experiment continues. It reads within its limits at fifty percent, and again at one hundred." | 8 |
| 41 | Screen: Promote. The state changes to Promoted. Inference › Routing shows the rule in the routing ruleset at a new revision. The strip's right side lights. | "The owner promotes it. The experiment's rule becomes part of the ruleset, at a new revision with the owner's name on it. Try hands on a promoted rule." | 12 |

### Prove (8:35 to 9:40)

**Takes in:** the promoted rule. **Hands on:** the saving realized, and the budget back within plan.

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 42 | Screen: Cost › Savings, whole, scrolled to the Ledger. The camera goes into the row for the change and comes back out. | "Prove measures the result. The ledger compares the days before the change with the days since. The change was estimated to save two hundred forty-eight to two hundred seventy-nine dollars a day, and it realized two hundred sixty-two." | 16 |
| 43 | Screen: Cost › Costs, compared with the prior period. The cause "Model mix" shows a decrease. | "On Costs the saving appears as one cause: the mix of models. Applicant questions now cost under half a cent each." | 9 |
| 44 | Screen: Activity › Agents, the `applicant-support` row, then Inference › Gateway's latency by model. | "The agent's evaluations pass at the rate they did before, and its answers arrive sooner: four hundred twelve milliseconds at the ninety-fifth percentile, against one point three seconds." | 13 |
| 45 | Screen: Cost › Budgets, whole. The system's budget: "Within budget". The strip's right side lights. | "The month is now projected to end at nineteen thousand six hundred twenty dollars, within its budget. Prove hands on the saving, measured, and a budget back on plan." | 12 |

### Wrap-up (9:50 to 10:40)

| # | Picture | Narration (draft) | s |
|---|---|---|---|
| 46 | Graphic: the seven steps in a row, each with what it handed on. | "One week's spend went through seven steps. Record kept every request. Divide found the costliest row. Inspect opened the requests behind it. Find proposed a change, Preview counted what it would move, Try ran it within limits, and Prove recorded what it saved." | 20 |
| 47 | Screen: Cost › Savings, Opportunities: the prompt cache opportunity, still open. Then Training › Projects, whole, held for a few seconds. | "The next opportunity is already on the list. Akka Optimize can also train a small model on this system's own recorded questions, and serve it. That model would be tried the same way, as one more candidate, through the same seven steps." | 17 |
| 48 | Graphic: the closing card: AKKA, Akka Optimize, akka.io. | "Akka Optimize gives you full control over what your AI costs." | 6 |

The scene targets total 10:03, and the film runs about 10:40 with the pauses between scenes. The narration is 1,395 words in 48 scenes. The narration is 1,344 words in 48 scenes.

## Figures the fixture must hold

These are design values for the film's fixture. They reconcile with each other. None is a measurement of a
customer's system, and every one is Tyler's to change.

| Figure | Value |
|---|---|
| Cost, seven days | $4,812, up 18.4% from $4,064 |
| By model | frontier-large $3,371 (70.1%), reasoner-pro $982, frontier-mini $459 |
| By use case | applicant-question $2,165, eligibility-assessment $1,203, adverse-action-notice $722, deadline-extension $337, document-check $241, No use case $144 |
| By team | Customer support $2,502, Lending operations $1,588, Compliance $722 |
| By agent | applicant-support $2,165, eligibility-assessor $1,203, notice-writer $722, deadline-extension-judge $337, support-answer-judge $241, unattributed $144 |
| Change in cost, $748 | Volume $512, token intensity $236, model mix $0, price $0 |
| applicant-question | 61,900 requests, $0.035 per request, 11,200 tokens per request |
| The trace in scene 21 | 11,412 tokens, $0.034, 2.78 s, frontier-large |
| Avoidable cost by kind | Prompts sent without the cache $612, duplicate requests $203, failed or discarded attempts $148 |
| The proposed change | applicant-question on frontier-mini, $248 to $279 a day, Quality "Meets the bar" |
| The preview, 10% sample | 8,840 requests read, 2,650 unchanged, 6,190 routed differently, $216.65 as routed, $27.24 under the draft |
| The experiment's limits | Cost per thousand requests: at most (50.0)%, baseline $35.00, candidate $4.40, (87.4)%, Within. Failed share: at most 0.5 pt, 0.2% and 0.3%, 0.1 pt, Within |
| The second experiment | eligibility-mini, rolled back at 5%: failed share 0.2% and 1.4%, 1.2 pt, Outside |
| The ledger row | Realized $262 a day, Within estimate. 8,843 requests a day at $0.0044 in place of $0.035 is $271 a day at full volume |
| Latency at the 95th percentile | frontier-large 1.3 s, frontier-mini 412 ms; the gateway adds 16 ms |
| The month's budget | $20,000. Projected $20,930 before the change, $19,620 after, with five days of the month left |

## What must be built before recording

1. **The fixture.** One set of demo answers for Cost, Inference and Activity that holds the figures above, in two
   states: before the change and after it. `../modernize-console/v2/fixture/build.mjs` is the pattern.
2. **A capture branch of the console** that carries #2029, #2030, #2031 and #2033, served on the capture port.
3. **The steps of an experiment.** The fixture needs the experiment at draft, at 5, 25, 50 and 100 percent, and
   promoted, so that each state can be recorded and dissolved into the next.
4. **A use case page that opens** in demo mode. It fails today on the routing-experiments build.
5. **The commands panel**, from the every-idea film's `lib/panels.js`.
6. **The film engine** is the modernize film's v3 engine: recordings as image sequences with marks, cues tied to
   narration, the bar and the strip.

## Decisions Tyler made on 2026-11-24

- The system is the lending sample, so the three films follow one system. The fixture gives the use cases their
  lending names.
- The fixture changes the labels on Live traffic and Chain in force that print the names of the proxy's callout
  contracts, because public material does not name them.
- Training is one light reference, in scene 47.
- The narration is approved for building.
- The film says "request", the console's word, where the second draft said "call".
- The routing lock scene (scene 39) stays.
- Ideas from the earlier tokenomics film may be used.

## Decisions needed from Tyler

1. **Accuracy.** The gateway's experiment limits are cost and failed share. The film shows accuracy in three
   places: the offline evaluation behind the proposed change (scene 27), the reason the experiment started
   (scene 34), and the agent's online evaluations after the change (scene 44).

## What comes from the tokenomics film

`../tokenomics/` holds a five-minute animatic from an earlier plan. This storyboard takes four of its ideas: the
owner's questions on the Overview (scene 13), the comparison whose causes add up (scene 16), the cost of the same
traffic on another model and the quality bar the owner sets (scene 27), and the ledger that keeps the estimate
beside what was measured (scene 42).

## Basis for each scene

| Scenes | Basis |
|---|---|
| 5, 6 | Inference › Gateway: Coverage and Live traffic (`survey/inf-gateway.jpg`) |
| 7, 8, 9 | The big screen (`survey/gateway-big.jpg`); `docs/gateway-router.md`, Conversation affinity; the `faq-cache` rule's kept answers |
| 10 | Chain in force; akka-optimize #1815 |
| 11, 12 | Cost › Overview (`survey/cost-overview.jpg`) |
| 13 | The Overview's Questions panel, which lists six questions and the view each opens |
| 13, 14 | Cost › Costs and its Group by menu; spend by service and agent, akka-optimize #1823 and kalix-console #2031 |
| 15, 16 | The Measure menu; the console's glossary, "Change in cost" |
| 17 | Cost › Prices; akka-optimize #1862; kalix-console #2030 |
| 19, 20 | The conversations behind a row, akka-optimize #1826; Activity › Conversations |
| 21 | Activity › Traces; kalix-console #2029 and #2037; akka/cli #291 |
| 22 | Activity › Agents |
| 24 to 27 | Cost › Savings: Avoidable cost by kind, Opportunities, Proposed, and "Cost if served on another model" (`survey/cost-savings.jpg`) |
| 28 | Inference › Use cases; `docs/gateway-router.md`, Semantic routing |
| 29 | Inference › Routing: one route ruleset and six tagging rulesets |
| 30, 31, 32 | Preview a draft rule (`survey/routing-preview.jpg`); akka-optimize #1834 |
| 33 | `akka-optimize routing-experiments apply`, `docs/gateway-router.md`, "Running one with the CLI" |
| 34 to 36, 40, 41 | Inference › Experiments (`survey/exp-running.jpg`); akka-optimize #1829 and #1831; kalix-console #2033 |
| 37, 38 | A limit that rolls an experiment back, akka-optimize #1869, #1877 and #1879; the Now page's attention row |
| 39 | The routing lock, akka-optimize #1833; kalix-console #2031 |
| 42 | Cost › Savings, Ledger |
| 45 | Cost › Budgets |
| 47 | Training › Projects; the published Optimize page, "trains specialized models on your own data, and serves them" |
