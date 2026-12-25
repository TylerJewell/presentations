# Akka Optimize films: research

Read on 2026-11-24 for two films about Akka Optimize: a commercial (`storyboard-commercial.md`) and a console
walkthrough (`storyboard-walkthrough.md`). This file records what the product does today, what is merging, and what
does not exist. Each storyboard takes its facts from here.

## Sources

| Source | What was read |
|---|---|
| akka/akka-optimize `main` at 2026-11-24 | `docs/gateway-router.md`, `docs/cost.md`, the 0.11.0 and 0.12.0 release notes, the CLI's command list, and the pull requests merged since 2026-11-17 |
| lightbend/kalix-console | `main` at 2026-11-24, and the open pull requests #2029, #2030, #2031, #2033 and #2037 |
| akka/cli | `main` at 2026-11-24: #290, #291 and #293 merged, #301 open |
| The console, running | The `tyler/routing-experiments-pr` build in demo mode, photographed page by page into `survey/` with `survey.mjs` |
| ai-console `docs/` | `plans/optimize-console.md`, `plans/tokenomics/`, `plans/routing-experiments/philosophy.md`, `handoff/2026-11-24-pickup.md`, and the guided demo's script (`core/demo/guided/script.ts`) |
| akka.io | The published Optimize page (`website/product-pages/optimize.html`) |

## Where Optimize lives in the console

Optimize is four pages in the console's navigation. The films cover the first two, and the commercial also draws on Training and Registry.

| Page | Views |
|---|---|
| Cost | Overview, Costs, Savings, Budgets, Prices |
| Inference | Models, Serving, Gateway, Routing, Use cases, Experiments, Playground |
| Training | Projects, Runs, Evaluations, Pipelines, Distillations, Curations, Sessions, Endpoints, Base models, Capacity |
| Registry | Namespaces, Models, Datasets, Bundles |

Traces, Conversations and Agents are views of Verify › Activity. Each row there carries its tokens and its cost.

## What each topic is in the product

### The gateway

- Every model call an agent makes passes through the gateway. A router beside the gateway reads each request,
  chooses the destination that answers it, and records the exchange.
- Inference › Gateway shows coverage: which agents send their model calls through the gateway and which call a
  model directly. In the sample, 4 of 4 agents and 36 of 36 model calls go through it.
- Live traffic is a moving picture of callers, the router's stages (authorize, discover, execute), the classifier
  it calls, and the models, with exchanges, tokens in and tokens out per second. "Big screen" fills the window
  with it.
- The gateway does four things to a request that lower its cost or its latency: it keeps an answer for a set time
  and returns it for a repeated request ("answers kept 10 minutes"), it answers some requests itself without
  reaching a model (4.0% short-circuited in the sample), it pins a conversation to the model that answered its
  first turn so the provider's prompt cache keeps working, and it reports how much input the providers read from
  their caches (27% in the sample).
- The router reports the latency it adds: p50 8.2 ms and p95 16 ms in the sample, against a 25 ms budget.
- Merged after v0.11.0: the chains in force (#1815), refused and failed exchanges counted in spend (#1816), the
  routing lock (#1833), and the latency of each destination from the router's own measurements.

### Cost and tokens

- Cost is money already spent on model requests. The gateway records each request's tokens in five classes: input,
  cache read, cache write, output and reasoning. The price catalog gives each class a price per million tokens.
- Cost › Overview shows cost to date against the prior period, the projected cost at period end against the
  budget, realized savings and potential savings, and six questions that open the matching view.
- Cost › Costs divides a period by use case, model, provider, system, app, team, environment, region, experiment
  and arm, then by a second dimension. The services also divide by service, agent and route (#1823), and by any
  tag a tagging rule assigns. The measures are cost, tokens by class, requests, cost per request, tokens per
  request, cache-read share and share of total.
- A comparison explains the change in cost as volume, model mix, token intensity (prompt size, cache use and
  response size) and price. The causes add up to the change.
- Data completeness states how many hours of the period are reported and which usage has no price.
- Cost › Prices holds the catalog in numbered versions, the source and date of each price, an assigned price for a
  self-hosted model derived from the cost of its GPUs, and device-hours by pool (#1862, #1863).
- Cost › Budgets holds a budget per scope: the whole gateway, a team, an app or a use case. Each shows cost to
  date, the projection with its range, the variance to plan and a status. A budget can arm an action.

### Savings

- Avoidable cost is listed by kind: prompts sent without the cache, failed or discarded attempts, duplicate
  requests, reasoning above a use case's median, tool definitions never called, and prompts and answers far above
  a use case's usual length.
- Each opportunity states a saving per day as a range, its quality risk (none, or a check is needed) and its
  confidence.
- A change moves from Proposed to In flight to the Ledger. The ledger compares the saving each live change
  realized with its estimate: within estimate, short of estimate, or rolled back.
- "Cost if served on another model" prices past traffic at another model's prices and says nothing about quality.

### Routing

- A ruleset holds rules in priority order. A rule matches facts about a request and names an outcome: a
  destination, a classifier that chooses between destinations, or an attribute the request carries. Tagging
  rulesets add tags such as team, environment and region.
- Use cases are discovered. The router groups requests that mean about the same thing, a person names each group,
  and the named groups are frozen as a manifest that routes by use case. The console reports when a use case's
  traffic has drifted since the manifest was frozen.
- A preview replays the period's recorded requests through a draft rule and counts the requests that would be
  routed differently, by the pair of routes, with the cost under each (#1834).
- The routing lock stops every routing change while someone investigates, and records who set it and why (#1833).

### Experiments

- An experiment runs a candidate model on a share of real traffic in steps, 5, 25, 50 and 100 percent by default
  (#1829, #1831).
- The owner sets limits on the candidate against the baseline: cost per thousand requests and failed share, over a
  window of 1 to 168 hours.
- The gateway checks the limits on a schedule against recorded spend (#1869, #1877). When a limit is crossed the
  experiment notifies, holds, or rolls back, as its owner chose at the start (#1879).
- A person takes every other action: start, advance, hold, resume, roll back, promote and release. Each action
  records who took it, when and why.
- An experiment is created with `akka-optimize routing-experiments apply`. The console reads experiments and
  drives their actions (#2033).

### Traces and conversations

- The companion reads traces, flows and conversations from the console's trace store (akka/cli #291) and reads
  exchanges the gateway recorded for callers that send no trace (#293). The console pages traces over a time
  range (#2029) and opens a span beside the flow (#2037).
- A trace row shows its agent, model, tokens, cost, duration, the number of calls that went through the gateway,
  cache hits, and its evaluation results.
- A conversation row shows its agent, turns, tokens, cost, evaluations and outcome. The page states the cost per
  completed conversation.
- Cost › Savings and Inference › Use cases open the conversations behind one row of a division (#1826).

### Training

The commercial weaves training through its story, and the walkthrough refers to it once.

- The gateway's record of what a system served is the next round of training data (`PRODUCTS.md`). A recorded
  exchange can be added to an evaluation dataset by its id (#1867).
- Training adapts an open-weight base model to one use case. The methods are supervised fine-tuning, preference
  optimization and reinforcement learning. In a distillation, a large model answers the examples and a small
  model is trained on its answers.
- A grader scores the answers. The published page states that the system's own evaluations are the grader.
- An evaluation scores a trained model against the model it started from, on examples set aside for testing,
  with a 95% confidence interval.
- The registry keeps every version of every model and dataset, with the run that produced it.
- An endpoint serves the trained model on GPUs, and the price catalog gives it an assigned price derived from
  what those GPUs cost. A use case is then moved to it through an experiment, as for any other model.

## What does not exist

- **A quality limit on an experiment.** The gateway's limits are cost per thousand requests and failed share.
  Quality appears in three other places: the reason an experiment was started ("Offline evaluation passed"), the
  Quality column of a proposed change on Cost › Savings, and the online evaluations on Activity › Agents.
- **Latency as an experiment limit.** Latency is shown per destination on Inference › Gateway and is not a limit.

## What the walkthrough needs before recording

- **One fixture.** The console's demo data was written page by page. Cost › Overview covers seven days and totals
  $93.17, Cost › Budgets covers October and totals $15,240, the model names differ between Costs and Prices, and
  the Savings ledger names changes that no experiment on the Experiments page matches. The walkthrough follows one
  change across eight pages, so every page must tell the same story. The modernize film solved the same problem
  with its own fixture.
- **A use case page that opens.** Inference › Use cases › ticket-triage answers "The use case could not be read"
  in demo mode on the routing-experiments build.
- **Labels on the gateway screens.** Live traffic and Chain in force print the names of the proxy's callout
  contracts. Public material does not name them, so the film's fixture changes those labels for the recording, as
  Tyler decided on 2026-11-24.
- **A build that holds all four pull requests.** #2029, #2030, #2031 and #2033 are separate branches. Recording
  needs them merged, or a capture branch that carries them.
