# Akka Optimize page: plan

- **Version 1, 2026-12-13.** Internal, in the gitignored `_internal/positioning/2026-12-optimize-page/`.
- **Page.** akka.io/platform/optimize, in the format of the approved Akka Verify page (`../2026-12-verify-page/verify.html`).
- **Marks.** A headline in quotation marks is Tyler's: a headline on a slide of "Your roadmap, accelerated", or a headline or takeaway he agreed for the Optimize commercial on 2026-11-24. The boxes of sections 1 and 12 are the platform overview's approved boxes. Every other line of page copy is a draft for Tyler to reword, and that includes the labels inside the new drawings.
- **Source keys.** DECK, OV, DEC, LIVE, RES, SBC, WT, TOK, POST and TOUR are files, listed in the last section.

## 1. Page narrative

The page follows the definition "Oversees and lowers token spend." in two halves. The first half is oversight. It opens on slide 13 of the deck, the cost of every idea and every system. It then shows where that record comes from: every model call passes through one gateway, which records and prices it. The cost divides by team, agent, use case and model, any figure opens the conversations and traces behind it, and every budget has an owner, a forecast and thresholds that act.

The second half lowers the spend. It opens on slide 14 of the deck, which routes each task to the right model and trains small models for repetitive work. The gateway lowers cost before a model is called. A routing rule is previewed on recorded requests, and an experiment gives a new model a share of real work inside limits the owner sets. Recorded requests train a small model the company owns. A ledger measures each change against its estimate. The last section is slide 17: every system shares one runtime, so the cost per system falls as systems are added. The page closes on the offer.

## 2. Sections

### Format of every section

A section is a headline with no subtitle, a drawing and a copy box. The drawing is a slide in the deck's format: a 1920 x 1080 stage, hairline pills for a company's own things, a yellow outline for a part of Akka, grey capital labels and travelling points for requests. Electric Green marks a result inside its limit. Fire Red marks a crossed limit or a forecast over budget. `overview-stage.js` plays the slide and crops out the slide's own headline.

At 1180px and wider the drawing plays, then moves aside while the box shows on the right, and the page stays on the section until the box has shown. From 900px to 1179px the box sits under the drawing. Below 900px a phone figure takes the slide's place, with the box below it. Without scripts a static figure shows the same labels. Section 7 carries one short list under its box.

The page carries the live akka.io header, menu and footer. It names no constraint (DEC decision 2) and no customer. It prints no footnote, no source line, no code identifier and no price of Akka. The live page's model benchmark tiles name two companies and leave the page.

### Section list

| # | Headline | Headline status | Drawing | Capability |
|---|---|---|---|---|
| 1 | "Akka Optimize shows what every idea and every system costs." | Settled, slide 13 | Deck slide `spend`, reused | Live |
| 2 | Every model call passes through one gateway. | Draft | New | Live |
| 3 | Know who spent every AI dollar. | Draft | New | Live |
| 4 | Every conversation and trace carries its cost. | Draft | New | Live and new |
| 5 | Every budget has an owner and a forecast. | Draft, from film beat 11 | New | Live and new |
| 6 | "Akka Optimize then lowers the token spend." | Settled, slide 14 | Deck slide `optimize`, reused without its customer card | Live |
| 7 | The gateway lowers cost before any model answers. | Draft, from walkthrough scene 8 | New, with a list | Live and new |
| 8 | Routing rules are tested on last week's requests. | Draft, from film beat 15 | New | Live and new |
| 9 | "A new model starts with five percent." | Film headline | New | New |
| 10 | "Your own work trains a model you own." | Film headline | New | Live and new |
| 11 | "Cost falls while accuracy and performance hold." | Film takeaway | New | Live and new |
| 12 | "Akka gets cheaper with every system." | Settled, slide 17 | Deck slide `shared`, reused without its customer figures | Live |

"New" in the last column means the capability ships shortly. The copy states it as shipping, under the standing rule.

### 1. "Akka Optimize shows what every idea and every system costs."

- **Headline.** Slide 13's headline, word for word. It is the page's h1. It runs to ten words, two over the format's budget; question 1 gives a shorter form.
- **Drawing.** Deck slide `spend`, reused as the overview plays it (`data-crop="150 345 1620 610"`, `data-to="5"`). A thin table of ideas in the factory and systems in production, each with where it is, its tokens and its cost to date. Under it, the first idea's cost by station as nine columns that grow once.
- **Phone.** The overview's phone figure for this slide, reused.
- **Box.**

> **Know what every idea costs, and pay less for it.**
>
> Akka Optimize records the token spend of every idea and system. It lowers that spend by routing each task to the right model and training small models on your data for repetitive work.
>
> [Tour Akka Optimize](https://akka.io/platform/tour#spend) `akka.io/platform/tour#spend`

- **Sources.** DECK slide `spend`, on-slide words and its sample figures. OV `#optimize` for the box, which is the overview's box with a new button.

### 2. Every model call passes through one gateway.

- **Drawing.** New. Four pills named Agent stand under "Your agents" on the left. The yellow Akka gateway box stands in the middle. Three pills stand under "Models" on the right: Large model, Mid-size model and Small model. Under the picture a card labelled "One record for each request" holds four fields: Agent, Model, Tokens in five classes (Input, Cache read, Cache write, Output, Reasoning) and Cost.
- **Motion.** White points travel from every agent through the gateway to the models. One yellow request crosses the gateway, a point drops into the card, the five token bars grow and the cost counts up.
- **Box.**

> **Every request is recorded and priced.**
>
> Every request your agents send to a model passes through the Akka gateway. The gateway records each request's tokens, its model, the agent that sent it and the route it took. A price catalog prices the tokens, so every request has a cost.
>
> [See live gateway traffic](https://akka.io/platform/tour#gateway) `akka.io/platform/tour#gateway`

- **Sources.** RES, The gateway, and Cost and tokens. WT scenes 5 to 10. SBC beats 7 and 8.

### 3. Know who spent every AI dollar.

- **Drawing.** New. Four rows, one for each division of the same week: By team, By agent, By use case and By model. Each row is one bar cut into its parts, with a name and an amount under each part and the same total at the right end.
- **Motion.** Each row's parts grow from the left in turn, and the row's total counts up to the same figure.
- **Box.**

> **Divide AI cost by team, agent, use case and model.**
>
> Akka Optimize divides the cost of any period by the team, agent, use case or model that spent it, and every division adds up to the same total. When a cost changes, Akka Optimize states how much of the change came from volume, model mix, prompt size, cache use, response size and price.
>
> [See cost by use case](https://akka.io/platform/tour#use-cases) `akka.io/platform/tour#use-cases`

- **Sources.** RES, Cost and tokens. WT scenes 13 to 16. SBC beat 10.

### 4. Every conversation and trace carries its cost.

- **Drawing.** New. On the left a list of three conversations, each with its turns, tokens and cost. The first is outlined in yellow, and a hairline runs from it to its trace on the right: the steps Agent, Tool call and Model call as bars on one time axis, with the tokens and the cost of the model call, and the time from the request to the answer under them.
- **Motion.** The list rises, the first row lights, the trace's bars grow in order and the cost lands.
- **Box.**

> **Open the conversations behind any cost.**
>
> Any row of a cost report opens the conversations behind it. Each conversation shows its turns, its tokens, its cost and its outcome. Each trace shows the tokens and the cost of every model call in a request, so an owner sees what was asked, which model answered and what the answer cost.
>
> [See a gateway trace](https://akka.io/platform/tour#trace-exchange) `akka.io/platform/tour#trace-exchange`

- **Sources.** RES, Traces and conversations. WT scenes 19 to 23.

### 5. Every budget has an owner and a forecast.

- **Drawing.** New. A chart of one month. A solid yellow line is the cost to date, up to a marker named Today. A dashed line is the forecast to the end of the month. Three hairlines cross the chart at 80%, 100% and 110% of the budget, each with its action on the right: Notify the owner, Reroute to a smaller model, Block new requests. The vertical axis is named "Cost, as a share of the budget", and a key names the two lines. A person mark and the label Budget owner head the three thresholds.
- **Motion.** The cost line draws, and the forecast points over the last threshold, in red. As the month advances the line crosses 80% and the first action lights, then 100% and the second lights. The line flattens after the reroute and the forecast ends under the third threshold, which stays armed.
- **Box.**

> **The owner decides what happens as a budget fills.**
>
> A budget covers all traffic, a team, an app or a use case, and each budget has a named owner. Akka Optimize shows cost to date against plan and forecasts where the period will end. The owner sets thresholds in advance, and each threshold notifies the owner, reroutes work to a smaller model or blocks new requests.
>
> [See a budget and its forecast](https://akka.io/platform/tour#budget) `akka.io/platform/tour#budget`

- **Sources.** RES, Cost and tokens, Cost › Budgets. TOK, The month, and the thresholds. SBC beat 11. The brief of 2026-12-13 names the three actions.

### 6. "Akka Optimize then lowers the token spend."

- **Drawing.** Deck slide `optimize`, played to its second beat (`data-crop="146 410 1094 500"`, `data-to="9.6"`). A block of marks is the task plan. Tasks pass through the yellow Akka Optimize box, which weighs Cost, Performance and Accuracy, and sort between a large, a mid-size and a small model. The repetitive tasks light, a fourth model named Your model trains and that work moves to it. A thin row lists what Akka Optimize handles: Selection, Routing, Training, Inference, Management.
- **Left out.** The slide's third beat is a customer card. The build removes it, and the page plays the slide to the end of the second beat.
- **Phone.** New: the same parts stacked, since the overview has no phone figure for this slide.
- **Box.**

> **Each task runs on the model that suits it.**
>
> Akka Optimize weighs cost, performance and accuracy for each task and routes it to the right model, from any vendor. For repetitive work, Akka Optimize trains a small model on your data and moves that work to it. Akka Optimize handles model selection, routing, training, inference and management.
>
> [See the model registry](https://akka.io/platform/tour#models) `akka.io/platform/tour#models`

- **Sources.** DECK slide `optimize`, on-slide words only. LIVE, "Route to the best model, from any vendor."

### 7. The gateway lowers cost before any model answers.

- **Drawing.** New. Three kinds of request enter the yellow Akka gateway box from the left: A repeated request, The next turn of a conversation, and A new request. The gateway's action stands beside each: Returns the stored answer, Keeps the same model, Routes it to a model. On the right, under "What you pay", the first row reads No tokens, the second shows a bar whose larger part is hollow and labelled as billed at the cached rate, and the third shows a full bar at the full rate.
- **Motion.** A point for the repeated request stops at the gateway and an answer returns. Three turns of one conversation reach the same model and the bar draws its cached part. A new request reaches a model and its bar fills.
- **Box.**

> **Pay for fewer tokens on every request.**
>
> The Akka gateway returns a stored answer when a request repeats, so no model is called. The gateway keeps each conversation on one model, so the provider's prompt cache applies to the part of the prompt that repeats. Akka Optimize reports the tokens each technique saved.
>
> [Read the 15 techniques](https://akka.io/blog/lowering-the-cost-of-ai) `akka.io/blog/lowering-the-cost-of-ai`

- **List under the box.** A bold name and one short line each, in four groups.

| Group | Name | Line |
|---|---|---|
| At the gateway | Stored answers | A repeated request gets the stored answer |
| At the gateway | One model per conversation | The provider's prompt cache keeps applying |
| At the gateway | Answers without a model | The gateway answers when no model is needed |
| In routing | Routing by use case | Each kind of work goes to the model that fits it |
| In routing | Cheaper model first | A stronger model answers only when a check fails |
| In routing | Planner and worker models | A strong model plans, a cheaper model does the steps |
| In your models | Small specialist models | Trained on one repeatable task from your data |
| In your models | Self-hosted models | Open-weight models served on your own GPUs |
| In measurement | Avoidable cost | Uncached prompts, failed attempts and repeats, by kind |
| In measurement | Savings by technique | The tokens each technique saved |
| In measurement | Cost per verified task | Spend divided by the runs that passed evaluation |

- **Limits.** The list holds only what the post's Table 2 assigns to Akka Optimize, with the gateway behaviours RES records. The post assigns memory compaction, code execution, durable execution and scale to zero to the Akka SDK. They are left off the page under the standing rule that no copy says the SDK lowers a cost. The post says of prompt compression "You build this yourself", so it is left out too.
- **Sources.** RES, The gateway, and Savings. WT scene 8. POST, the fifteen techniques and Table 2.

### 8. Routing rules are tested on last week's requests.

- **Drawing.** New. Three named use cases stand on the left under "Use cases, named by you", each beside a cluster of small marks for its requests. The yellow Akka gateway box holds a card labelled Draft rule. Two models stand on the right. Every use case runs to the large model, and the draft rule's new route to the small model is a dashed yellow line. A card under the picture, "Replayed on last week's requests", holds the count of requests that would change model and the cost under each route.
- **Motion.** The rule writes into its card, recorded requests run through the gateway again, the new route draws and the count rises.
- **Box.**

> **Preview a routing change before it applies.**
>
> The gateway groups requests that mean the same thing into use cases, and you name each one. A routing rule sends a use case to the model that fits it, from any vendor. Before a rule applies, Akka Optimize replays recorded requests through it and counts the requests that would change model, with the cost under each route.
>
> [See routing rules](https://akka.io/platform/tour#rulesets) `akka.io/platform/tour#rulesets`

- **Sources.** RES, Routing. WT scenes 28 to 32. SBC beat 15.

### 9. "A new model starts with five percent."

- **Drawing.** New. Two experiments, one above the other. In each, a use case's work reaches the yellow Akka gateway and divides between a pill named Proven model and a pill named New model. A track of four steps reads 5%, 25%, 50% and 100%, with a person mark at each approved step. Two ranges under "Limits you set" are named Cost and Failures, each with a point for the new model. The first experiment ends Promoted. In the second the Failures point leaves its range and turns red, and the experiment ends Rolled back, with the line "The work returns to the proven model".
- **Motion.** The first experiment's branch to the new model widens step by step as each person mark takes a tick. The second starts at 5%, its point crosses the limit and its branch closes.
- **Box.**

> **Try every change on real traffic, within limits you set.**
>
> An experiment gives a new model 5 percent of one use case, then 25, 50 and 100. You set limits on the new model's cost and on how often it fails. When the new model crosses a limit, Akka returns the work to the proven model. A person approves each step.
>
> [See an experiment on live traffic](https://akka.io/platform/tour#experiments-canary) `akka.io/platform/tour#experiments-canary`

- **Limits.** The limits are cost per thousand requests and failed share. RES records that an experiment has no quality limit and no latency limit, so the box names neither. An owner also chooses notify or hold when a limit is crossed; the box states the roll back, which is the live page's promise.
- **Sources.** RES, Experiments. WT scenes 33 to 41. SBC beats 20 to 23. LIVE, "Akka returns to the proven model right away."

### 10. "Your own work trains a model you own."

- **Drawing.** New. Five stations from left to right: a stack of bars under "Recorded requests", a pill named Large model under "Teacher", a card named Your evaluations under "Grader", a small chart under "Quality" with a hairline named "The score you set" and two versions, v1 under the line and v2 over it, and a pill named Your model under "Runs on your GPUs". A line returns from the last station to the first, named "Its answers are recorded and train the next version."
- **Motion.** The records stack, points travel to the teacher and on to the grader, three ticks land, v1 stops under the line, v2 rises past it, the model takes its place and the return line draws.
- **Box.**

> **Train small models on the requests you already record.**
>
> The requests the gateway records become training data. Akka Optimize trains a small open-weight model for one use case, with a large model as the teacher and your own evaluations as the grader. The trained model runs on your own GPUs, and it takes work only after it reaches the quality score you set.
>
> [See a training run](https://akka.io/platform/tour#training) `akka.io/platform/tour#training`

- **Sources.** RES, Training. SBC beats 16 to 19 and 28. LIVE, "using your evaluations as the grader".

### 11. "Cost falls while accuracy and performance hold."

- **Drawing.** New. On the left a thin ledger of three changes, each with its result under its name (Within estimate, Short of estimate, Rolled back), its estimated saving a day and its realized saving a day. On the right, the first change before and after: the cost of one request, the time to answer, the evaluations passed and the budget forecast, Over before and Within after.
- **Motion.** The ledger rows rise, the realized figures count up and each result lands. The before column sets in and the after column follows.
- **Box.**

> **Every change is measured against its estimate.**
>
> A ledger lists each change with the saving it was estimated to make and the saving it made each day. The same evaluations score the answers before and after a change, and the time to answer is recorded for each model. The ledger marks a change that falls short of its estimate and a change that was rolled back.
>
> [See a change record](https://akka.io/platform/tour#change) `akka.io/platform/tour#change`

- **Sources.** RES, Savings. WT scenes 42 to 45. SBC beats 24 to 27.

### 12. "Akka gets cheaper with every system."

- **Drawing.** Deck slide `shared`, reused as the overview plays it, without the customer figures (`data-crop="150 392 1040 490"`, `data-from="2.0"`, `data-to="8.6"`). A chart with hairline axes and no numbers: a grey line stays level for each system on its own, and a yellow line falls for systems on Akka.
- **Phone.** The overview's phone figure for this slide, reused.
- **Box.**

> **Each new system lowers the cost of the rest.**
>
> Every system on Akka operates on shared memory and compute. Each system you add uses capacity that is already running, so the cost per system falls as you build more.
>
> [See efficiency](https://akka.io/efficiency) `akka.io/efficiency`

- **Sources.** DECK slide `shared`, on-slide words. OV `#shared` for the box, word for word.

### The close

The page closes as the Akka Verify page does: "We can help you modernize any legacy system in under a week.", the install line, "Platform overview" and "Talk to Akka". DEC decision 4 puts the offer and the install line at the close of all five product pages. "Own Your Intelligence." and the 90-day Optimization Assessment leave, and so does the live "An integrated platform." table.

### Where the live page's material goes

| Live material | Section |
|---|---|
| "Own Your Intelligence." and its subtitle | Leaves (DEC decision 4). Section 1 opens on slide 13. |
| The two model benchmark tiles | Leave. They name two companies, and the page carries no customer name and no source line. |
| The loop: Observe, Route, Train, Serve | 2, 6, 8 and 10 |
| Cost: "Full control over what your AI costs." | 1, 3 and 5 |
| Inference: "Route to the best model, from any vendor." | 2, 6, 7 and 8 |
| The experiments band, which has no headline on the live page | 9 |
| Training: "Build intelligence from your own data." | 10 and 11 |

## 3. Open questions for Tyler

### Question 1. The h1 is ten words

The format sets a headline at eight words. Slide 13's headline is ten, and DEC gives the Optimize commercial the same headline. The page uses it word for word. A form inside the budget is "See what every idea and every system costs.", under the product name as the Akka Verify page has it.

### Question 2. Dollar figures in the drawings

Sections 2, 3, 4, 8 and 11 show dollar figures that are the films' design values, and section 1 shows the deck's. None is a measurement of a customer's system. The deck's slide 13 prints "Sample figures" and the overview removes that label under the rule against notes on web pages. This page follows the overview. If a figure must not stand without that label, the drawings can carry bars and counts with no dollars.

### Question 3. Names inside the divisions

Sections 3 and 8 name teams, agents and use cases from the films' lending sample, because a division needs rows to divide into. Every other drawing labels a thing by its category: Agent, Large model, A repeated request, One use case. If the sample names read as a customer's, the rows can be named Team A, Team B and Team C.

### Question 4. The fifteen techniques

Section 7's list holds eleven items, which is what the post assigns to Akka Optimize and what RES records of the gateway. The button reads "Read the 15 techniques". The post's remaining techniques belong to the Akka SDK, Akka Verify and the reader, and they are off this page.

### Question 5. Thresholds over the budget

Section 5 draws the film sample's thresholds: notify at 80%, reroute at 100%, block at 110%. The drawing therefore shows cost passing the budget before the reroute acts. If the page should show a budget that is never passed, the thresholds become 70%, 85% and 100%.

## Figures and their sources

Every figure on the page is listed here. A design value is a figure written for a film's fixture or for this page's drawing; it is not a measurement.

| Section | Figure | Source |
|---|---|---|
| 1 | The table's tokens and costs, and the nine station costs | DECK slide `spend`, on-slide sample figures |
| 2 | Five classes of token | RES, Cost and tokens (akka-optimize `docs/cost.md`) |
| 2 | $0.035 for one request | SBC, The figures: 10,600 tokens read and 600 written; the walkthrough's fixture. Design value. |
| 3 | $4,812 for the week and its four divisions | WT, Figures the fixture must hold. Agents and use cases under $400 are added into "Other": $337 + $241 + $144 = $722. Design values. |
| 4 | 1 turn, 11,412 tokens, $0.034, 2.78 s | WT, Figures the fixture must hold, the trace in scene 21. Design values. |
| 4 | The second and third conversations: 3 turns, 31,900 tokens, $0.097; 2 turns, 20,480 tokens, $0.061 | Written for this drawing at the fixture's rate of about $3 per million tokens. Design values. |
| 5 | Thresholds at 80%, 100% and 110% | TOK, The month, Support team. Design values. |
| 7 | "15 techniques" | POST, the article's title |
| 8 | 6,190 of 8,840 requests; $217 as routed; $27 under the draft rule | WT, Figures the fixture must hold, the preview. Design values. |
| 9 | Steps of 5, 25, 50 and 100 percent | RES, Experiments: the product's default steps (akka-optimize #1829, #1831) |
| 11 | $248 to $279 estimated, $262 realized | WT, Figures the fixture must hold, the proposed change and the ledger row. Design values. |
| 11 | $0.035 and $0.0044 for one request; 1.3 s and 0.41 s to answer | WT, the experiment's limits and scene 44. Design values. |
| 11 | The second and third ledger rows: $60 to $80 and $52; $120 to $150 | Written for this drawing. Design values. |

The page carries no customer result, no third-party statistic and no price of Akka.

## Checks before the page is public

- Product confirms that each capability marked "new" in the section list is in the release the page describes.
- The eleven items of section 7's list are read against the post's Table 2 and the released gateway.
- Each tour screen a button opens is read against this page's wording.
- Tyler rewords or accepts every draft headline and every box.
- `/html-phone-check` runs at 320, 375 and 430px.

## Build notes

- A phone figure of sections 2 to 11 is the section's static figure, played part by part. On a phone section 3 draws one bar for each part of a division, and sections 9 to 11 stack their parts.
- The page is `optimize.html`, on the Akka Verify page's assets: `site`, `akka-chrome`, `overview-stage` and `overview-box`, copied unchanged.
- `build_deck.py` writes `assets/optimize-deck.js` from the deck's libraries, its slides `spend`, `optimize` and `shared`, and the nine slides of `src/optimize-slides.js`. It writes `assets/optimize-phone.js` from the overview's phone player, its figures for slides 13 and 17, and `src/optimize-phone.js`.
- The deck's slides use the class names `lab`, `lb` and `pt`, which the page's stylesheets also style. `build_deck.py` rolls the page's rules back inside a slide (`PAGE_NAMES`).
- `build_single.py` writes `akka-optimize-draft.html`, one file under 500,000 bytes.
- Nothing under `../2026-12-verify-page/` or `../2026-12-corporate-positioning/` is written.

## Sources

| Key | File |
|---|---|
| DECK | `_internal/positioning/2026-12-corporate-positioning/slide-drafts/integrated/deck.html`, slides `spend`, `optimize` and `shared` |
| OV | `_internal/positioning/2026-12-corporate-positioning/v3/overview.html`, sections `#optimize` and `#shared` |
| DEC | `_internal/positioning/2026-12-corporate-positioning/v3/decisions.md`, with `positioning.md` beside it |
| LIVE | `website/product-pages/optimize.html`, the source of akka.io/platform/optimize. The live page read on 2026-12-13 has the same sections. |
| RES | `website/demo/optimize-film/research.md` |
| SBC | `website/demo/optimize-film/storyboard-commercial.md`, cited by beat |
| WT | `website/demo/optimize-film/storyboard-walkthrough.md`, cited by scene |
| TOK | `website/demo/tokenomics/sample-figures.md` |
| POST | akka.io/blog/lowering-the-cost-of-ai, "15 Techniques to Lower the Cost of AI", read on 2026-12-13. The HubSpot post is the only copy. |
| TOUR | `website/console-tour/tour.js`, for the screen ids the buttons open |
