# Akka SDK page: plan

- **Version 1, 2026-12-13.** Internal, in the gitignored `_internal/positioning/2026-12-sdk-page/`. Not published.
- **Page.** akka.io/platform/sdk, in the format of the approved Akka Verify draft (`../2026-12-verify-page/verify.html`).
- **Marks.** A headline marked *live* is on akka.io/platform/sdk today. A headline marked *deck* is on a slide of "Your roadmap, accelerated". Every other headline, every box and every label inside a new drawing is a draft for Tyler to reword.
- **Source keys.** DECK, OV, LIVE, PP, DOCS, MEM and AG are listed in the last section.

## 1. Page narrative

The page follows a system from its parts to the place it runs. It opens on the whole: one service composed from the seven kinds of component. Six sections then take the components in turn: agents, autonomous agents, workflows, entities, views and consumers, and endpoints. The eighth section shows the controls that every agent carries. The ninth is the deck's picture of what AI writes and what the Akka runtime provides. The last three sections cover a system on its way to production: tests on a laptop, replicas that form a cluster, and regions that run active-active. A short list under the last section names where the platform runs. The page closes on the live page's closing line and the install prompt.

## 2. Format of every section

A section is a headline of at most eight words with a yellow second line, a drawing and a copy box. No section has a subtitle. The drawing is a slide in the deck's format: a 1920 x 1080 stage with hairline pills for a company's own things, a yellow outline for a part built with Akka, grey capital labels and travelling points for traffic. `assets/overview-stage.js` plays the slide when the section pins. `assets/overview-box.js` then moves the drawing aside and shows the box, and holds the page until the box has shown.

Electric Green marks a step or a test that passed. Fire Red marks a failure or a stopped request. River Blue marks a step that waits for a person.

The box is product marketing: a title, one paragraph and one outlined button. The paragraph says what the capability is, how it is engineered and what it gives the team. Sections 3 and 12 add a short list under the box: a bold name and one grey line for each item.

Below 900px a phone figure replaces the slide: the same picture redrawn tall, with the box under it. Without scripts a static figure shows the same labels. No animation reads the reduced-motion setting.

The page carries the live akka.io header, menu and footer. It shows no code, no identifier, no price, no footnote and no customer name. It makes no claim that the Akka SDK lowers a cost.

## 3. Section list

| # | id | Headline | Status | Drawing | Box title |
|---|---|---|---|---|---|
| 1 | `sdk` | An SDK that models entire AI systems. | Live | New `model` | One component model covers a whole agentic system. |
| 2 | `agents` | Agents keep their memory through every restart. | Draft | New `agent` | Agents have durable memory, tools and a choice of model. |
| 3 | `teams` | Autonomous agents coordinate their own work. | Draft | New `team`, with a list | Build multi-agent systems without orchestration code. |
| 4 | `workflows` | A workflow resumes where it stopped. | Draft | New `workflow` | Processes survive failures and wait for people. |
| 5 | `entities` | Each entity owns its state and its history. | Draft | New `entity` | State is kept with the code that owns it. |
| 6 | `views` | Views and consumers follow every change. | Draft | New `flow` | Query and react to changes as they happen. |
| 7 | `endpoints` | Endpoints open a system to apps and agents. | Draft | New `endpoints` | Endpoints serve apps with APIs and AI agents with tools. |
| 8 | `controls` | Controls are built into every agent. | Draft | New `controls` | Guardrails, sanitizers and evaluators are part of the SDK. |
| 9 | `less` | AI writes less, and reviewers review less. | Deck, slide 9 | Deck slide `less`, reused | Less code to write and less code to review. |
| 10 | `test` | Test the whole system on your laptop. | Draft | New `test` | The service you test is the service you deploy. |
| 11 | `cluster` | An entire AI system in one binary. | Live | New `cluster` | Every service forms its own cluster. |
| 12 | `runtime` | Run active-active across regions and clouds. | Draft | Deck slide `runtime`, reused, with a list | Systems that need it run at six nines of availability. |
| close | `contact` | Everything an agentic system needs. | Live | None | None |

## 4. Sections

### 1. An SDK that models entire AI systems.

- **Headline.** LIVE, the page's first section headline. It is the page's h1, under the product name "Akka SDK".
- **Drawing.** New slide `model`. A yellow outline named "One service" holds seven component chips, drawn as the deck draws them on slide 9: Timer, Endpoint, Agent, Workflow, Entity, View and Consumer. "Apps and agents" stands outside on the left. "Models" and "Message broker" stand outside on the right.
- **Motion.** The outline and the chips set in. The lines between them draw: solid for a call, dashed for events. A request then keeps crossing: caller to endpoint, endpoint to workflow, workflow to agent and on to a model, workflow to entity, and the entity's events to the view and through the consumer to the broker.
- **Phone.** The chips stand in two columns inside the outline, with the callers above and the models and the broker below.
- **Box.**

> **One component model covers a whole agentic system.**
>
> Akka SDK is the component model for building agentic systems. Each part of a system is a component: an agent that calls a model, a workflow that directs the work, an entity that keeps state, a timer that schedules a call and an endpoint that serves callers. The components run together as one service on the Akka runtime, with durable state and recovery from failure.
>
> [Get started](https://akka.io/install)

- **Sources.** PP line 20 for the definition (approved wording). DOCS `about/akka-sdk` line 10 and `concepts/components` line 17. LIVE component list.

### 2. Agents keep their memory through every restart.

- **Drawing.** New slide `agent`. A user, an agent, a model, the agent's tools and its session memory. Tools are "Your functions" and "MCP tools".
- **Motion.** A prompt travels from the user to the agent and is written to memory. The agent calls the model, calls a tool, calls the model again and streams the answer back as a train of points. The agent then restarts: its outline dashes and dims while the memory card stays lit under the word "Kept".
- **Phone.** The same parts in one column: user, agent, then model and tools side by side, then memory.
- **Box.**

> **Agents have durable memory, tools and a choice of model.**
>
> An agent calls an AI model to carry out one task. Session memory is stored durably, so a conversation continues after a restart. Several agents can share one session. Agents call your own functions and remote MCP tools, and stream answers to the caller. Each agent names its model in configuration, so a provider or a model changes without a rewrite.
>
> [Agents in the documentation](https://doc.akka.io/sdk/agents.html)

- **Sources.** DOCS `about/akka-sdk` line 16, `sdk/agents` overview, `sdk/agents/memory` lines 10 to 18.

### 3. Autonomous agents coordinate their own work.

- **Drawing.** New slide `team`. A task arrives at a lead agent. Three specialist agents stand on the right. The lead's task list stands under it. The example is an insurance claim: Policy agent, Estimate agent and Fraud agent.
- **Motion.** The task arrives. The lead sends one subtask to each specialist. Each result returns and its line in the task list takes a green tick. The task card then reads "Done".
- **Phone.** Task, lead agent, the task list, then the three specialists in a row.
- **Box.**

> **Build multi-agent systems without orchestration code.**
>
> An autonomous agent runs as a durable process that works on tasks. The Akka runtime runs the agent’s decision loop and saves the agent and its tasks at every step, so work survives crashes and restarts. An agent can delegate subtasks to specialists, hand work to a peer, lead a team or moderate a conversation. The runtime presents each form of coordination to the model as a tool, and the model decides which to use.
>
> [Autonomous agents in the documentation](https://doc.akka.io/sdk/autonomous-agents.html)

- **List.** Delegation: a lead gives subtasks to specialists and combines the results. Handoff: an agent passes a task to a peer. Team: a lead and its members share one task list. Moderation: a moderator runs a conversation in turns.
- **Sources.** DOCS `sdk/autonomous-agents` overview, paragraphs 1 and 5. DOCS `about/akka-sdk` line 18.
- **Shipping status.** Autonomous agents ship shortly and are stated as shipping.

### 4. A workflow resumes where it stopped.

- **Drawing.** New slide `workflow`. Five steps of a payment stand on one line: Validate, Reserve funds, Approve, Transfer and Notify.
- **Motion.** A yellow point runs the first two steps and each takes a tick and the word "Saved". The process restarts: a red dashed line cuts the row between steps 2 and 3 over the words "Process restarts", the row dims, and the point returns at step 3 as "Resumes at step 3" appears. Step 3 waits for a person in River Blue and is approved. Step 4 fails once in Fire Red, is retried and passes. Step 5 passes.
- **Settled frame.** The cut and its two lines of words, the person over step 3 with "Approved by a person", and "Retried once" under step 4 stay on the picture, so the finished drawing still shows what happened.
- **Phone.** The five steps run down the screen with the same words beside them, and the restart between steps 2 and 3.
- **Box.**

> **Processes survive failures and wait for people.**
>
> A workflow is a durable process of many steps. A workflow saves its position after every step and resumes there after a failure. A failed step is retried according to the policy you set, and compensation steps undo earlier work when a later step cannot complete. A workflow can wait hours or days for a person to decide.
>
> [Workflows in the documentation](https://doc.akka.io/sdk/workflows.html)

- **Sources.** DOCS `about/akka-sdk` line 24 and `concepts/durable-execution`.

### 5. Each entity owns its state and its history.

- **Drawing.** New slide `entity`. Three commands stand on the left under "Commands, one at a time": Create order, Add an item and Pay. The entity "Order 1042" stands in the middle with its state in memory. Its events stand on the right in a numbered list under "Events on record".
- **Motion.** The commands are handled one at a time. Each one changes the state and adds an event to the record. The entity then restarts: its outline dashes, its state clears, a point returns from each event and the state is rebuilt under the words "Rebuilt from its events".
- **Phone.** The commands in a row, the entity, then the events in a row.
- **Box.**

> **State is kept with the code that owns it.**
>
> An entity keeps its state in memory, and the Akka runtime records every change durably, so your code does not manage a database or a cache. An event sourced entity stores each change as an event and rebuilds its state by replaying the events, which gives a complete history. A key value entity stores its current value. Each entity has one owner in the cluster, so its commands are handled one at a time.
>
> [Entities in the documentation](https://doc.akka.io/sdk/event-sourced-entities.html)

- **Sources.** DOCS `about/akka-sdk` lines 10 and 30, `about/how-akka-runs` line 14, `concepts/runtime` lines 15 to 17.

### 6. Views and consumers follow every change.

- **Drawing.** New slide `flow`. Three order entities stand on the left. Their events run on dashed lines to a view, drawn as a small table, and to a consumer that passes them to a message broker.
- **Motion.** Events leave the entities. Each row of the view fills as its event arrives. A query enters the view and its answer returns. The consumer passes each event on to the broker.
- **Phone.** Entities in a row, then the view, then the consumer and the broker.
- **Box.**

> **Query and react to changes as they happen.**
>
> A view keeps a query-ready copy of the data from many entities and updates it as the entities change. Queries are answered by the view, apart from the entities that handle writes. A consumer processes a stream of events from entities, workflows, other services or a message broker, and can publish events to a broker. Akka services exchange events with each other without a message broker.
>
> [Views in the documentation](https://doc.akka.io/sdk/views.html)

- **Sources.** DOCS `about/akka-sdk` lines 30 and 36, `concepts/state-model`.

### 7. Endpoints open a system to apps and agents.

- **Drawing.** New slide `endpoints`. Three callers stand on the left: Web and mobile apps, Other services, and AI assistants and agents. An HTTP, a gRPC and an MCP endpoint stand on the edge of the service. A workflow, a view and an agent stand inside. Outside on the right stand "Tools on MCP servers" and "Agents on other platforms".
- **Motion.** One call enters through each endpoint in turn and its endpoint lights. The agent then calls a tool on an MCP server and an agent on another platform.
- **Phone.** Three rows, one for each caller and its endpoint, then the two outside parties.
- **Box.**

> **Endpoints serve apps with APIs and AI agents with tools.**
>
> HTTP, gRPC and MCP endpoints expose a system to applications, to other services and to AI agents. An MCP endpoint offers tools, resources and prompts to any MCP client. An Akka agent uses the tools of remote MCP servers, and works with agents on other platforms over the A2A protocol.
>
> [MCP endpoints in the documentation](https://doc.akka.io/sdk/mcp-endpoints.html)

- **Sources.** DOCS `about/akka-sdk` line 42, `sdk/mcp-endpoints` lines 8 to 14, `concepts/tools-and-protocols`.

### 8. Controls are built into every agent.

- **Drawing.** New slide `controls`, in the marks of the Akka Verify page. An agent stands between a user, a model, its tools and a log. A guardrail stands on the line to the model, a second guardrail on the line to the tools, a sanitizer on the line to the log and an evaluation on the answer's way back to the user. A row named "Every decision is recorded" runs along the bottom.
- **Motion.** A red point stops at the guardrail before the model. Three points enter the sanitizer and two leave. The evaluation's needle rises as an answer passes under it. A tile joins the record for each decision.
- **Phone.** Four rows, one for each control: its mark, its name and where it stands. The record runs under them.
- **Box.**

> **Guardrails, sanitizers and evaluators are part of the SDK.**
>
> A guardrail checks what goes into and comes out of an agent, and can reject a tool call before it runs. A sanitizer masks personal data before it reaches a model or a log. An evaluator scores each interaction. The Akka runtime enforces every control on every interaction and records each decision. Akka Verify governs these controls across all of your AI systems.
>
> [Explore Akka Verify](https://akka.io/platform/verify)

- **Sources.** DOCS `about/akka-sdk` line 52, `sdk/agents/guardrails` overview, `sdk/sanitization` overview, `sdk/evaluators` overview.
- **Shipping status.** Evaluators and the record of decisions ship shortly and are stated as shipping.

### 9. AI writes less, and reviewers review less.

- **Headline.** DECK slide 9, word for word.
- **Drawing.** Deck slide `less`, reused as the overview draft plays it, in a narrower crop that ends where the slide's two labels end. The component plane lies on nine planes named Identity, Durability, Replication, Failover, Scaling, Sharding, Circuit breakers, Caching and Backpressure. The airline's line count stays off the page, as on the overview draft: it has no public source.
- **Phone.** The overview draft's phone figure `less`.
- **Box.** The overview draft's box, with the button changed to open Akka Specify.

> **Less code to write and less code to review.**
>
> Akka Specify builds only from the components of the Akka SDK, and the Akka runtime supplies durability, replication, failover and scaling. AI writes only the business logic, so reviewers have less code to check.
>
> [Explore Akka Specify](https://akka.io/platform/specify)

- **Sources.** DECK lines 3794 to 3935, on-slide words only. OV lines 413 to 438.

### 10. Test the whole system on your laptop.

- **Drawing.** New slide `test`. A laptop on the left holds the service and three rows: Unit tests, Integration tests and Evaluations. Three replicas stand on the right under "Production".
- **Motion.** Each row takes a green tick in turn. The service then travels from the laptop to production and each replica fills.
- **Phone.** The laptop with its three rows, an arrow down, then the three replicas.
- **Box.**

> **The service you test is the service you deploy.**
>
> Every kind of component comes with a test kit. Unit tests check one component. Integration tests run components together on the Akka runtime, with scripted replies standing in for the model. Evaluations check an agent’s answers and its tool calls. Every test runs on a laptop.
>
> [Testing in the documentation](https://doc.akka.io/testing/index.html)

- **Sources.** DOCS `testing/index`, `testing/unit` line 11, `testing/integration`, `sdk/agents/testing`. LIVE "If it compiles, it's production-ready" section for the box title. DOCS `sdk/agents/llm_eval` for evaluations.

### 11. An entire AI system in one binary.

- **Headline.** LIVE.
- **Drawing.** New slide `cluster`. Three replicas of one service each hold a share of the agent sessions, drawn as points. A fourth slot stands empty.
- **Motion.** The words Start, Scale and Recover light in turn. At Scale a fourth replica joins and points move to it from the other three. At Recover one replica fails in Fire Red and its points move to the others.
- **Phone.** The replicas stack in a two-by-two grid, with the three words under them.
- **Box.** The live page's sentences.

> **Every service forms its own cluster.**
>
> Agents, controls and model routing compile with the Akka runtime into one service, and its replicas form a cluster without a service mesh. Each replica owns a share of the agent sessions. A new replica joins and takes its share. When a replica fails, its sessions resume on the others.
>
> [Platform capabilities](https://akka.io/platform/capabilities)

- **Sources.** PP lines 174 to 201, which carry the live section word for word. DOCS `about/how-akka-runs` line 16.

### 12. Run active-active across regions and clouds.

- **Drawing.** Deck slide `runtime`, reused: Region A on one cloud and Region B on another, each holding the same field of entities, joined by a helix. The slide's table of five rows is left out. Its fourth row says shared infrastructure lowers a cost, and this page makes no cost claim.
- **Phone.** The overview draft's phone figure `runtime`.
- **Box.**

> **Systems that need it run at six nines of availability.**
>
> Any system can run in several regions and on several clouds at once, active-active, for six nines of availability. State is replicated to every region, and each region serves reads locally. A change made in one region appears in the others.
>
> [Read the availability guarantee](https://trust.akka.io/availability-guarantee)

- **List, where the platform runs.** Your cloud account: AWS, Microsoft Azure, Google Cloud, Alibaba Cloud and T-Systems. Your data centre: on a Kubernetes cluster you provide. Sovereign cloud: data stays in one country. Air-gapped: no connection outside your network.
- **Sources.** DECK line 4111 for "Run a system across regions and clouds, for six nines of availability." AG for the figure. DOCS `about/how-akka-runs` line 18 for replication and local reads. OV line 455 for the last sentence. MEM `project_where_akka_runs` and DECK line 2813 for the list.
- **Shipping status.** The air-gapped version ships later and is stated as shipping.

### Close

- **Headline.** LIVE: "Everything an agentic system needs."
- **Links.** The install prompt "install Akka from akka.ai", "Get started" to akka.io/install, "Platform overview" and "Talk to Akka".

## 5. Figures and their sources

| Figure | Where | Primary source |
|---|---|---|
| Six nines of availability | Section 12, box | AG: "Akka offers an availability [...] guarantee of 99.9999%" for services "deployed into at least two Akka Regions, with replication active along with HA/DR configured". The box states it only for the active-active option (MEM `feedback_six_nines_is_an_option`). |

The page prints no other figure. The deck's "5M+ transactions a second" is left out: the overview draft records two other values for it and no public source. The airline's line count on slide 9 is left out for the same reason. The counts a reader can make in a drawing (seven chips, nine planes, three replicas, five steps) are illustrations, and no sentence states them.

## 6. For Tyler to check

1. **Headlines and box titles.** Nine of twelve headlines are drafts. Sections 1 and 11 use live headlines and section 9 uses the deck's. Every box title is a draft except section 9's, which is the overview draft's.
2. **T-Systems and Alibaba Cloud.** The list under section 12 names five clouds, as stated on 2026-12-06. The public documentation names only AWS, Azure and Google Cloud for a customer's own account. Slide 4 of the deck prints Alibaba Cloud and does not print T-Systems.
3. **Section 12 says "in the others".** The public documentation states that replication between regions is asynchronous. The box promises no recovery time and no zero data loss.
4. **The claim example in section 3 and the payment example in section 4** are illustrations written for this page.
5. **"So your code does not manage a database or a cache"** in section 5. The runtime persists to a database that the platform manages, or that the customer supplies when self-managed. The sentence is about the code a team writes and names no cost.
6. **The button of section 12 opens a PDF** on trust.akka.io. "Platform capabilities" is the alternative.
7. **The A2A protocol** is named once, in section 7, as the documentation names it.
8. **The live page's "since 2009" section** has no section here. Its three runtime capabilities are covered by sections 5, 6 and 11.
9. **"Every test runs on a laptop"** in section 10. An evaluation that calls a live model needs that model's key and a network connection.
10. **Slide 9 shows Memory, and section 1 shows Timer.** The deck's slide draws seven chips with Memory among them. Section 1 draws the seven kinds of component the documentation lists, with Timer.

## 7. Build notes

- `sdk.html` is built on the Verify draft's assets, copied unchanged: `site`, `akka-chrome`, `overview-stage` and `overview-box`.
- `src/sdk-slides.js` holds the ten new slides in the deck's slide format. `build_deck.py` writes them into `assets/sdk-deck.js` after the deck's libraries and its slides `less` and `runtime`, and writes `assets/sdk-phone.js` from the overview's phone player, its figures `less` and `runtime`, and `src/sdk-phone.js`.
- `build_single.py` writes `akka-sdk-draft.html`, one file under 500,000 bytes.
- A slide's crop is the box its drawing fills, with a margin of about 16px. A crop narrower than 1620px shows its slide larger: `less` is 1360px wide and `agent` 1460px.
- Nothing under `../2026-12-verify-page` or `../2026-12-corporate-positioning` is written.

## 8. Sources

| Key | File |
|---|---|
| DECK | `_internal/positioning/2026-12-corporate-positioning/slide-drafts/integrated/deck.html`, slides `less`, `runtime` and `platform`, on-slide words only |
| OV | `_internal/positioning/2026-12-corporate-positioning/v3/overview.html`, sections `#less` and `#runtime` |
| LIVE | akka.io/platform/sdk, read on 2026-12-13 |
| PP | `website/product-pages/sdk.html`, the source of the live page, with the origin of each line marked |
| DOCS | `website/demo/modernize-walkthrough/project/akka-context/`, a copy of doc.akka.io. Pages are cited by path without `.html.md`. |
| MEM | Tyler's recorded decisions in the project memory: `project_where_akka_runs` (2026-12-06), `feedback_six_nines_is_an_option` (2026-12-06), `feedback_sdk_no_cost_claim`, `feedback_no_code_product_pages`, `feedback_proof_points` |
| AG | Akka Availability Guarantee Policy, version 1, 2026-06-30, at trust.akka.io/availability-guarantee, read on 2026-12-13 |
