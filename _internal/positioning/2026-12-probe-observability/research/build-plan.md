# Discovery probes: build plan

Decisions (Tyler, 2026-12-07):

- The concepts in [concepts.md](concepts.md) are accepted. Migration stages are out of scope for this plan.
- Probes come in two families with one contract.
  - **Inward probes** read the existing system.
  - **Outward probes** read the market: competitors, partners, analogues, standards and regulation, and
    precedent. Each outward result is tagged risk, opportunity or inspiration, with its source and the date it
    was read.
- Discovery is sized to the idea by two dials, recorded in `topic.md`.
  - **Inward depth:** skip, scoped read, targeted run or full diff.
  - **Outward breadth:** none, quick look, landscape or full market.
  - The idea's shape sets the defaults: an extension to an existing system, a new system, or replacing a legacy
    system. Lowering the inward dial from full diff needs a reason.
- A plan is shown and confirmed before any probe runs. It lists:
  - each question with the probe that answers it;
  - the estimates: time, requests, and tokens as input and output (never dollars);
  - which probes are cached;
  - the gaps.
- Watching a run is the centre of the design.
  - **Bars:** many probes run at once, each with a dashed progress bar and a % counter, and the run has an
    overall bar.
  - **Counters:** requests by status class, files read, sources read and tokens.
  - **Signals:** a warning is raised while a probe runs, such as every request answering 404.
  - **Feed:** a live event log and a waterfall view.
  - **Control:** stop one probe, or stop the run.
  - **Thoughts** are taken between probes.
  - **Bottom bar:** shows the run's progress from any page.
- Each probe concludes with an answer: answered, partly answered or not answered. It never concludes with "Ran".
- Custom probes are asked for in plain words, and AI designs, builds and tests them.
  - **Order:** the agent checks the catalogue and packs first, then proposes a probe in plain words, runs a
    trial on a sample, and asks for approval.
  - **Who approves:** a probe that reads files only can be approved by the person who asked. A probe that
    touches a running system needs a second approver, the system's owner.
  - **The approval** covers the program's exact bytes, as it does today.
  - **Engineers** see the declare fields and the generated program under "Details".
  - **Design › Probes** gains "Describe a probe". The hand declare form stays.

The approved design is the mock `docs/plans/discovery-probes/mocks/probes.html`. Rebuild it with
`node build.mjs` in `mocks/build/`, and open a state directly with `?state=N`. Where this plan differs from the
mock, the plan wins.

Out of scope: migration stages, readiness probes for migrations, legacy-language packs (M-66, M-67), weighted
routes, and dollars.

## Before any code

1. **Tracking issue.** Open one in lightbend/kalix: "Discover: probes sized to the idea, outward probes, a plan
   before a run, and watching probes run". Link this plan and the mock. Console, CLI and plugin work is tracked
   there; kalix-console, akka/cli and ai-marketplace have issues turned off.
2. **akka/cli design document.** AGENTS.md requires an approved design before a new feature. Write
   `docs/design-discovery-plan-and-runs.md` covering C2 to C8 below: the event schema, the routes, the topic
   fields, the cache key, the outward probe contract, and the approval rule for probes built by AI. Tyler
   approves it in the tracking issue, and the approval line is added to the document before C2 starts.
3. **Read before designing.** Check these on akka/cli `main`:
   - `internal/discovery/run.go` (`Run`): whether probes run concurrently or one after another. The run view
     needs several running at once, with a stated concurrency cap.
   - `internal/discovery/probe.go`: the catalogue.
   - `internal/companion/specify/probes*.go`: the catalogue, declare, test and approval routes.
   - `internal/companion/specify/discovery*.go`: topic reads and writes.
   - On akka/ai-marketplace `main`, `plugins/akka/commands/discover.md`: how the research, landscape and scan
     steps run.

## The work

### akka/cli (one branch per row, each from `origin/main` unless stacked)

| # | Branch | What | Backlog |
|---|---|---|---|
| C1 | `tyler/discovery-plan-design` | The design document above. | — |
| C2 | `tyler/discovery-weight` | `topic.md` gains `inward` and `outward`, plus `shape` and a `reason` for a lowered inward dial. Defaults come from the shape. The companion reads and writes them, and refuses a lowered dial with no reason. | M-68, M-70 |
| C3 | `tyler/discovery-gaps` | The file walk reports unrecognised files as gaps: a count by extension with one example path. The picker names the missing flag, such as `needs --source <path>`. | M-59, M-60 |
| C4 | `tyler/discovery-run-events` | A run writes `.akka/discovery/runs/<run-id>/events.jsonl`, append-only, with one event per line (below). Probes run concurrently up to a stated cap. The companion serves `GET discovery/runs/:id/events?after=<seq>`, which is keyset paged by sequence number, bounded in rows and bytes, and says when it was cut. `POST discovery/runs/:id/stop` and `POST discovery/runs/:id/probes/:name/stop` stop work. `run.json` stays as the summary. | — |
| C5 | `tyler/discovery-plan` (on C2, C4) | `akka specify discover plan` and `GET discovery/plan`. Each open Unknown names its probe, or "no probe". At most five probes are selected by default. The estimates come from the last run on the same source hash, or the plan says "no prior run". A non-interactive run without `--yes` exits before probes run. | M-61, M-63, M-71 |
| C6 | `tyler/discovery-cache` (on C4) | Passive probes are cached by a hash of the source tree and the probe version. `--refresh` forces a run. Live probes are never cached. | M-62 |
| C7 | `tyler/outward-probes` (on C4) | Outward probes (competitors, partners, analogues, standards, precedent) join the catalogue in an `outward` group, with the effect `passive` and the run kind `agent`. `akka specify probes report` lets the agent write run events and results, each result with its source URL, read date and tag. | — |
| C8 | `tyler/probes-built-by-ai` (on C7) | A declared probe can carry `origin: built-by-ai`, with the question and the person who asked. The existing test route runs the trial on a sample. Approval follows the rule above, enforced by the companion. A probe whose effect is `change` runs only against a copy target. | — |

**Run event schema (C4).** Every event carries `seq`, `at`, `run` and `probe`. The kinds are these:

- `start`: `planned`, the total units when it is known (files from the walk, the planned requests, the planned
  sources), and `unit` (files, requests or sources).
- `progress`: `done` and, for requests, counts by status class, sent at most once a second for each probe.
- `signal`: `rule` (all-same-error, nothing-read or one-source) and a plain message.
- `cached`: the cache key reused.
- `end`: `answer` (answered, partly or not answered), `findings` and `reason`.
- `stopped`: who stopped it and when.

A probe whose total is not known shows its count with no percentage. Its bar is never filled to a guessed
value.

### akka/ai-marketplace (the plugin)

| # | Branch | What |
|---|---|---|
| P1 | `tyler/discover-weights` (needs C2, C5) | `/akka:discover` sets the shape and the dials when it creates a topic, shows the plan, and runs research, landscape and scan as outward probes that report through `akka specify probes report`. |
| P2 | `tyler/ask-for-a-probe` (needs C8) | A skill that takes a question and works through four steps: check the catalogue and packs, draft a probe program, run a trial on a sample, then declare the probe and ask for approval. It writes the probe's plain-words summary: what it reads, whether it changes anything, where it runs, how long it takes, and what its answer looks like. |

### lightbend/kalix-console (flag `discovery-probes`: on in demo, off in both production modes)

| # | Branch | What |
|---|---|---|
| K1 | `tyler/discovery-probes-fixtures` | Demo fixtures: a plan for each shape, a scripted run's events (with the 404 signal), a concluded run, and a catalogue with outward probes and a probe built by AI. The flag goes in `core/cost/optimizeFeatureList.ts`. |
| K2 | `tyler/discover-plan` (on K1) | The Plan view in the Discover station: the shape switch and dials, questions to probes in inward and outward lanes, the estimates, the gaps, and the run button. Mock state 1. |
| K3 | `tyler/discover-run` (on K2) | The Run view: the run header with the overall dashed bar, the counters, a lane for each probe with its dashed bar and %, sparkline, status and Stop, the signals, the event log, and the Waterfall toggle. It polls the events route by `after=seq`. The bottom bar shows the run from any page. Mock state 3. |
| K4 | `tyler/discover-concluded` (on K3) | The answers for each probe, the findings each fed, the Risks, Opportunities and Inspiration board, and Replay. Mock state 4. |
| K5 | `tyler/ask-for-a-probe` (on K2) | The "Ask for a probe" drawer (ask, reuse check, proposal, trial, approval, back in the plan). On Design › Probes: "Describe a probe", a "Used by ideas" column, and the outward group. Mock states 2 and 5. |

K3 is the largest. If it passes about 2,000 non-test lines, split the waterfall into its own PR.

## Order and release

1. C1, approved.
2. C2, C3 and C4 in parallel.
3. Then C5, C6 and C7.
4. Then C8.
5. K1 and K2 can start against fixtures once C1 is approved. Each console PR names the CLI routes it depends on.
6. Release order: the CLI, then the plugin, then the console flag on in production.

## Rules for every PR

- Load the design checklist (`~/.claude/skills/design-checklist/SKILL.md`) and answer it. In particular:
  - every list and event read is bounded and says when it was cut;
  - pagination is keyset by `seq`;
  - unknown tokens are shown as no value, never 0;
  - a failure reads as a failure, never as "Ran";
  - one read for each run view, never one for each probe;
  - stopping a probe ends its process and records the stop;
  - guards have tests that fail when the guard is removed.
- Behaviour is written test first. Presentation is checked by eye on the demo.
- Mocks of any change follow `docs/mocks.md`.
- Commits: no AI credit, files staged by name, new commits only.
- Every push: `/pre-push`. Branches in akka/cli and akka/ai-marketplace also need `/akka-pr-review` with
  READY TO PUSH.
- Tyler tries each feature in a local build before its PRs are opened.
