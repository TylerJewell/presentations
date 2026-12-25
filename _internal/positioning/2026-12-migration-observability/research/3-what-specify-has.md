# What Akka Specify has for migration plans and observability

Code read: lightbend/kalix-console `origin/main` at 51ce1b254 (scratch worktree `C:/Users/tyler/kc-review-main`), and akka/cli `origin/main` at 2515f9c (`C:/Users/tyler/akka-cli-src`). Paths below are relative to `apps/local-console/src/` for the console and to the repository root for the CLI.

## Summary

Specify already records most of what a migration plan states: per-phase rollback text, review gates with a cutover-plan kind, a measured baseline gate, parity auditors, and a shipped event. The console reads the phase fields (goal, rollback, risk, baseline) from the companion, but no screen renders them, and the plan strip shows only phase name, gate, progress and state. Nothing stores a migration's progress: the CLI keeps no capability stage, no traffic share, no rollback state and no parity result. Parity results from `akka specify fixtures replay` go to stdout and are not saved. The Ship station of a modernization idea holds only the handover lane (four steps, all "later" in the demo) and the exit conditions, which are empty in the demo. The demo's migration idea (011) is at Implement, so its cutover-plan gate G-3 waits there, not in Ship. The reusable pieces are the Specify plan and gate reads, the lane, the exit-condition list, the Optimize `StageStrip` (proposed, shadow, canary, fleet), and the `PlanBand` phase strip. The stage model, readiness catalogue and rollback state machine exist only as proposals in the 2026-12 migration study. The approved discovery run-event design (events.jsonl, a Run view) is not implemented in the CLI or the console at the commits read: `internal/discovery/events.go` is absent and the console has no reader for `events.jsonl` or `discovery/plan`.

## 1. What exists

### 1a. Data the console already reads

| Data | Where | Notes |
|---|---|---|
| Idea lane (name, four steps: conform, platform, commit, handed-over) | `modules/specify/ideas/api.ts:342-357` (LaneStep), `:372-378` (IdeaDetail.lane) | Steps are `done`/`now`/`later`. Lane is `akka` or `internal` (`:78`). |
| Handed-over follow state, looked-for service, owner waits | `modules/specify/ideas/api.ts:101-110`; `modules/specify/ideas/follow.ts:1-16` (header), FOLLOW_STATES near `:17` | Served at `GET /specify/:project/ideas/:id/follow` (companion `ideas.go:82-120`). Gated by flag `ideas-follow` (`core/cost/optimizeFeatureList.ts:59`). |
| Plan strip phases: name, gate, done/total, state (`done`/`active`/`open`/`not-started`), agents | `modules/specify/ideas/plan/api.ts:47-59` (PlanPhase), `:197` (baseline version number) | Record-derived. No goal, rollback, risk or acceptance field. |
| Spec-level plan: phases with goal, steps, acceptance, gate, risk, rollback, size, task counts; model plan; baseline rows (metric, value, method, source, measured); review gates | `modules/specify/specify/discovery/schemas.ts:535-566`; read via `specs/:id` | Schema only. No component renders `rollback` or `baseline`. Grep for `rollback` in `modules/specify` found only this schema. |
| Spec list flags: `userInterface`, `modernization`, gates per spec, `needsYou` | `modules/specify/specify/discovery/schemas.ts:500-520` | Gate list includes `baseline-recorded` when `modernization` is true (CLI side, below). |
| Ideas list with waits on the viewer | `modules/specify/ideas/needsYou.ts:1-46` | Uses `useIdeasList` with view `needs` where the follow flag is off. |
| Gate kinds, including `cutover-plan` label | `modules/specify/ideas/gates.ts:14-19` (KIND_LABEL), `gatesApi.ts:26` | Approve, damaged and waiting states (`gates.ts:6-12`). |
| Station waits (gate, question, run limit) per station | Fixture `fixtures/companion-specify-ideas.json` `answers[19].body.stations[5].waits` | Shows G-2 and G-3 as waits on Implement. |
| Exit conditions per station | `StationBody.tsx` (`ExitConditions` render near `:1357-1360`; `exit` prop) | Generic list. Not specific to migration conditions. |
| Design: How it changed (ideas over time, tokens, releases, sign-offs, shipped ideas) | `modules/specify/design/history/history.ts:1-12` (header), `HistorySections.tsx:51` | Reads up to 50 idea records (`HISTORY_CAP`, `history.ts:20`). No parity or migration section. Gated by `system-history` (`optimizeFeatureList.ts:162`). |
| Timeline of station visits | `modules/specify/ideas/Timeline.tsx:26-30` (header), `:47` (Timeline), `:283` (JourneyDrawing) | One row per station, one column per visit. |
| Glossary entry for parity | `modules/specify/specify/glossary.ts:186-191` | Describes parity as a state measured "by running both side by side for a set period" and a "parity report". No stored report or period exists (see 1b). |

Companion routes that serve these (all under `/specify/:project/`): `specify.go:236-262` dispatches to `ideasRoute` (`ideas.go:82-120`, including `ideas/:id/plan`, `ideas/:id/record`, `ideas/:id/follow`, `ideas/:id/gates`), and to `discoveryRoute` for GET only (`discovery.go:1552-1575`, including `specs/:id` and `needs-you`).

### 1b. CLI records about a modernization

| Record | Where | What it holds |
|---|---|---|
| Spec marker `**Modernization**: yes` | `internal/sdd/instructions/templates/spec-template.md:8`; `internal/companion/specify/records/read.go:251` (`SpecIsModernization`); `records/parse.go:234` | Source of the modernization flag. |
| Plan phase fields incl. Rollback | `internal/sdd/instructions/templates/plan-template.md:118-137` (each phase has Rollback); `internal/companion/specify/discovery_specs.go:324-350` (PhaseView, `Rollback` at `:345`), `:499-502` (parsed from plan.md) | Markdown in plan.md, not the idea record. `internal/record/plan_types.go:72-82` (PlanPhase) has no rollback field. |
| Rollback instruction | `internal/sdd/instructions/commands/plan.md:234-236` | "For a modernization, name the cutover and how traffic returns to the old system." Text only; no check that it is present. |
| Review gates (G-n, phase, kind, artifact, approver, version) | `internal/record/gates.go:96-101` (kind and phase fields); kinds in `cmd/akka/sdd_idea_gate.go:37,70` and `plan.md:240` (`mock`, `data-model`, `storyboard`, `cutover-plan`) | Stored in the idea record as events; approval by version. |
| Baseline section | `plan-template.md:155-160`; parsed at `discovery_specs.go:556`; gate `baseline-recorded` at `discovery_specs.go:287-294` | Measured bullets in plan.md, one per metric, with method and source. No timestamp, no repeat. |
| Baseline condition | `internal/exitconditions/library.go:203-207` (PROC-BASELINE-RECORDED, Pass `modernizations_without_baseline == 0`); auditor `internal/exitconditions/discovery_findings.go:665-704` | Passes when at least one measured value exists. |
| Parity auditors (derived conditions) | `internal/exitconditions/author.go:109-123` (Graduate); `cmd/akka/sdd_conditions.go:21-25`, `:214-226` | During a port each parity auditor compares rebuild with original. `conditions graduate` points the auditor at captured fixture answers. |
| Fixture set: record, freeze, replay | `internal/discovery/fixtures.go:348` (FreezeSet), `:386-409` (ReplayStatus agree/differ/skipped, ReplayReport), `:441` (ReplaySet); `cmd/akka/sdd_fixtures.go:26-72` | Replay prints one line per fixture and a count to stdout and exits non-zero on differences. The report is not written to disk. |
| Mode change keeps parity checks | `internal/exitconditions/modechange.go:46-50` | Generated conditions of a modernization stay on when mode changes. |
| Ship: dry run, verdict, optional steps, shipped event | `internal/sdd/instructions/commands/ship.md:130-150`; `cmd/akka/sdd.go:660` (sddShipCommand), `:818-846` (recordShip, release only), `:905-911` (shipOf); `internal/record/ship.go:14-24` (Ship{Steps, Override}), `:26-42` (shipped note) | Records the number of steps, and the red and open counts only in a la carte override. It does not record which steps ran or their outcomes. |
| Shipped event | `internal/record/events.go:70` (`EventShipped`); `internal/record/receipt.go:289-300` (Receipt, ExitConditions) | Receipt holds the exit conditions as checked at the ship. |
| Run and receipt structure | `internal/record/receipt.go:301-360` (Run: outcome, error, question, gate, usage, outputs) | The basis for a per-run progress trail. |
| Idea follow for handed-over ideas | `internal/record/follow.go:20-32` (step kinds: following, paused, baseline, partly, seen, live); `internal/companion/specify/ideas.go` route `ideas/:id/follow` | Watches for the idea's service in Akka by makeup. This is the only post-ship observation record. |
| Estate-level modernization view (routes migrated versus remaining) | Not found in the CLI or console at the commits read | Brief names lightbend/kalix#17797; I did not verify it in code. |

### 1c. Demo: Ship station for the modernization idea

Fixture `fixtures/companion-specify-ideas.json`, `answers[19]` (GET `/specify/loan-origination/ideas/011-loan-servicing-migration`):

- Idea state `needs`, station `implement`, lane `internal`. Spec is a modernization (`specs/011-loan-servicing-migration/`).
- Stations: discover, specify, clarify, plan, tasks done; implement now (progress 227 of 277); review stale; conform later; ship later. Ship has `exitConditions: null`, `progress: null`, no waits.
- Ship's lane: "Commit to internal systems", four steps all `later`: "Ready to ship" (Every exit condition met), "Control bundle signed", "Committed to internal Git", "Internal CI/CD continues" (Outside Akka). Rendered by `StationBody.tsx:1366-1372`, and the "has not started" card is suppressed for Ship with a lane (`:1393-1394`).
- Implement waits (`stations[5].waits`): run limit (5 h 10 min), question Q-7 (blocks T254 and T259), gate G-2 (storyboard before Phase 6), gate G-3 (cutover plan before Phase 8; the file changed after approval on 2026-11-02).
- Fixture text (`fixtures/companion-loan-applications.json`) shows Rollback per phase and a "Baseline recorded" check with seven measured values. This is spec content; the Ship station does not show it.

So the demo's Ship station for a migration shows the lane and nothing about cutover, rollback, parity or the baseline.

### 1d. Reusable components

- `core/cost/evidence/StageStrip.tsx:8-24` (stages proposed, evaluated, approved, shadow, canary, fleet; `STAGE_LABEL`), `:41-69` (`StageStrip({steps, testId})`). Used by Optimize's `RolloutsPage.tsx:18` and `optimize/changes/view/InFlight.tsx:21`. The file lives in `core/`, which modules may import (`apps/local-console/modules.json` notes). Its stage set is Optimize's model-change rollout, not a migration's.
- `modules/specify/ideas/plan/PlanBand.tsx:1388` (PlanBand), `:1495` (PlanMap), `:1547` (PlanList).
- `modules/specify/ideas/Timeline.tsx:47` (Timeline), `:283` (JourneyDrawing).
- `modules/specify/ideas/StationBody.tsx` `Lane` (near `:318-320`) and `ExitConditions`.
- `modules/specify/ideas/needsYou.ts:1-46` (`useWaitingOnYou`).
- `modules/specify/ideas/gates.ts` (gate word, kind label, facts line, approved line).

### 1e. Earlier study (proposals, not built)

From `C:/Users/tyler/competition/_internal/positioning/2026-12-migration-strategies/`:

- Per-capability state machine (`study.html` section 2.2.1, backlog M-01): PLANNED, CHARACTERIZED, SHADOW, CANARY(n), CUTOVER, CALLER_DRAIN, READ_ONLY, ARCHIVED on the forward path; FENCING, DRAINING, ROLLED_BACK, ROLLBACK_FAILED, FIXING_FORWARD on the rollback path. Each state has an answering party, entry criteria and exit criteria.
- Readiness catalogue RC-01 to RC-54 (study section 2.3, backlog M-03), each with a detection method, pass condition and maximum age. Staleness counts as not ready.
- Evidence record per transition (backlog M-04; study section 2.6), append-only.
- Read API for migration state (backlog M-33, Platform, proposal): one call per service for image tag, instances ready per region, rollout state and route rules.
- Readiness probe kind (backlog M-40, proposal).
- Migration page per capability: stage, readiness per prerequisite, last transition, mode and canary state, diff rate (backlog M-95, lands in the console, Next). Depends on M-03, M-33, M-04 and M-82.
- Diff classification store (backlog M-82, plugin, Next): none exists; the reference proxy keeps diffs in memory capped at 200.
- Gap list and plan in the console (backlog M-96, Next, S to M).
- Fence: backlog line 246 records that no service-level read-only mode exists (verified by the study). Mode persistence across restarts is backlog lines 253-254 (item ID not checked).

### 1f. Approved run-event design (not implemented)

`C:/Users/tyler/cli-discovery-plan-design/docs/design-discovery-plan-and-runs.md`, status "approved" (line 3), decisions 4 to 8 (lines 9-37): run events in `.akka/discovery/runs/<run-id>/events.jsonl` (section 5.1, lines 117-134), seven kinds `start`, `progress`, `heartbeat`, `signal`, `cached`, `end`, `stopped` (section 5.3, table at lines 148-161), a run summary `run.json` (5.5), and routes `GET discovery/plan?topic=` and `POST discovery/runs` (decisions 7 and 8; section 6 at line 176). It is a model for observing a running process: append-only, seq-ordered, per-probe progress and heartbeat, and stop requests. Verified absent: `internal/discovery/events.go` is not in `origin/main`, and the console has no reader for `events.jsonl`, `discovery/plan` or `discovery/runs`.

## 2. Migration units and states: record versus proposal

| Unit or state | Defined in | Record today | Proposal only |
|---|---|---|---|
| Capability (a slice of the old system) | Study M-01; `plan.md` phases are the nearest CLI unit | Delivery phase (`### Phase n`, plan.md) with rollback, gate, risk, size. Phase state in idea record (`PlanPhase.state`). | Capability as an entity with its own stage. |
| Stage (LEGACY, SHADOW, CANARY(n), CUTOVER and so on) | Study section 2.2.1 | None. Optimize's `Stage` (proposed to fleet) is a different model. | All of the migration stages. |
| Cutover | Plan.md text; gate kind `cutover-plan` | Gate G-n with kind `cutover-plan`, approval by version (`record/gates.go`). No cutover event. | A cutover transition record. |
| Rollback | Plan per phase (plan-template.md:126); study section 2.2.1 (ROLLBACK, FENCING, DRAINING) | Rollback text in plan.md only. No rollback event, no fence state. | Fence state, drain state, rollback trigger, rollback record. |
| Traffic share (canary percent, mirror rate) | Study M-01, M-82 | None in CLI or console (grep for canary, traffic share found Optimize experiments and Optimize rollouts only). | Canary step state and analysis result. |
| Decommission (READ_ONLY, ARCHIVED, caller drain) | Study section 2.3 and file 6 | None. | All of it. |
| Baseline (measured current system) | plan-template.md:155-160; PROC-BASELINE-RECORDED | Measured bullets in plan.md. One measurement, no timestamp. | Re-measurement over time. |
| Parity results | Fixture replay (`discovery/fixtures.go:386-441`) | Printed by `fixtures replay`; not stored. Graduated conditions reference fixtures. | Stored replay report and parity-over-time record. |
| Parity window ("14 days clean") | Console glossary.ts:191 | Not in code. | Period and clean-run count. |
| Exit conditions and verdict at ship | `ship.md`; receipt.go:296 | Receipt with exit conditions at ship time. | Continuous readiness state. |
| Sign-offs (gate approvals; attestation) | gates.go; study M-43 (attestation expiry) | Gate approvals by version. No attestation or expiry. | Attestation with expiry (M-43, Now). |
| Ship steps and their outcomes | ship.md:130-150; record/ship.go:14-24 | Count of steps, override counts, shipped note. Steps' results not stored. | Per-step result record. |
| Post-ship observation (handed-over service) | `record/follow.go`; `ideas-follow` flag | Follow states live, not-seen, gone, and so on. | Migration-specific readiness, lag and diff. |
| Readiness checks (RC-01 to RC-54) | Study section 2.3 | None. | All of them (M-03, M-40). |
| Run events for a running process | design-discovery-plan-and-runs.md section 5 | None in code. | Approved, not built. |

## 3. Gaps and the smallest addition for each

| # | Gap a plan, progress or status view needs | Smallest addition | Lands in |
|---|---|---|---|
| G1 | Phase goal, rollback, acceptance and risk are not on the idea's plan strip | Show the existing `rollback` and `goal` strings from the spec-level `specs/:id` read in the plan detail (`TaskDetail` or a phase drawer). No new record field. | Console (`plan/PlanBand.tsx`, `plan/api.ts` schema) |
| G2 | Baseline is only a gate | Render the `baseline` rows from `schemas.ts:564` as a table in the Ship station (metric, value, method, source). | Console |
| G3 | Cutover gate is shown only on Implement | Show the cutover-plan gate in Ship's lane as a row with its gate id, approver and approval state, from the existing gate list (`gates.go`). | Console (`StationBody.tsx` Lane) |
| G4 | No migration status at all | A route `ideas/:id/migration` returning per-phase state and gate status, derived from plan.md (rollback, gate) and the record (phase state, gates). It reads only; no new write. | CLI (companion route beside `ideas.go:82-120`) |
| G5 | Parity results are not stored | `fixtures replay --json` written to `.akka/fixtures/<set>/replay-<time>.json`, plus a `parity` record event with the counts. | CLI (`sdd_fixtures.go`, `discovery/fixtures.go`) |
| G6 | Parity has no time window | A field on the parity condition: clean count and window (for example 14 days). The glossary's example needs this to be true. | CLI (`exitconditions`) |
| G7 | Baseline has no timestamp or re-measurement | Add `measured` date to a baseline bullet, and a check that the baseline is newer than the oldest phase's start. | CLI (`discovery_findings.go`, `plan-template.md`) |
| G8 | Cutover and rollback events do not exist | Two record events: `cutover` and `rollback`, each with the phase, the time, who approved, and a reference to the gate or runbook. Written only by a command that a person runs. | CLI (`record/events.go`, a new `akka specify idea cutover` command) |
| G9 | Canary or traffic share is not recorded | Platform read (proposal M-33) returning rollout state per service; the CLI and console show it read-only. | Platform (proposal), then CLI route |
| G10 | Ship steps' results are not recorded | Record step name, exit code and time per step in the shipped event's note or a new `ship-step` event (`ship.go`, `sdd.go:913` shipExec). | CLI |
| G11 | No single status answer per migration | A computed rollup: each phase's gate and parity state, and the names of what blocks the next phase. Same shape as `akka:status` already prints. | CLI route, then console card |
| G12 | Run progress for a long process (replay, shadow window) | Adopt the approved `events.jsonl` design (section 5). Not for the plan strip; for a running replay or shadow window. | CLI (`internal/discovery`), console Run view |
| G13 | Estate view (routes migrated versus remaining) | Route `specify/:project/migration/estate` summing rollback states across ideas. Reads a bounded list (ADR 0010: no per-item eager fetch). | CLI and console (lightbend/kalix#17797, not verified in code) |
| G14 | Readiness checks | Out of scope for this view until the platform has a readiness probe (M-40). The console may show a `needs` count. | Platform (proposal) |

## 4. Constraints

Console rules, verified in the repository:

- ADR 0005 (`doc/adr/0005-never-mutate-cached-arrays.md`): never `.sort()` or `.reverse()` a cached array. Phase and gate lists from TanStack Query must be copied first.
- ADR 0010 (`doc/adr/0010-lazy-project-data-fetching.md`): no eager fetch per item on mount. An estate view must not fetch every idea's plan on load. This is also the constraint that `history.ts` meets with `HISTORY_CAP = 50` (`history.ts:20`).
- ADR 0012 (`doc/adr/0012-table-loading-and-error-states.md`): tables show loading and error states. Any migration table needs both.
- `docs/mocks.md` does not exist in this repository (the console's `doc/` folder holds `adr/`, `ai/` and `local-console-install/`). The mock rules referred to in the brief were not read. Mock-related work should check `doc/adr/0008-prefer-network-mocking-over-module-mocking.md` and `doc/ai/topics/10-storybook-mocking.xml` instead.
- Feature flags: `core/cost/optimizeFeatureList.ts` (flags such as `ideas-follow` at line 59 and `system-history` at line 162). A flag names the `cliPullRequest` or the subject it waits on, and a part shows dimmed in R&D and is absent in Production. A new migration view needs a flag and a CLI release that serves its route.
- `apps/local-console/min-cli-version.json`: minCliVersion 3.0.85 (commit ff2783b, 2026-11-27). A route added to the CLI does not reach users until this version moves.
- Module boundaries (`apps/local-console/modules.json`): `core` is shared; `modules/specify` may import from `core`. The migration view belongs in `modules/specify`, and any reused stage strip sits in `core`.

CLI rules verified:

- Companion routes follow `/specify/:project/...`, dispatched in `specify.go:236-262`. GET routes are wrapped with `wrap(...)` and return errors with `errorf` (see `ideas.go:82-120`).
- Plan and gate text is written by commands, not hand-edited into the record. Only the `akka specify` commands and the approve command write records.
- `ship.md` says the console has no terminal person to answer, so a console run closes `waiting` with a question. A migration approval must use the same gate path.

Other constraints:

- The brief says the migration technology (routers, CDC, dual write) is out of scope. The design assumes it exists and reports state. Every state in this table is therefore an input read from outside Specify, except the plan and gate facts that Specify writes.
- The glossary (`glossary.ts:186-191`) describes parity as a clean report over a period. The code does not provide that. The glossary must be corrected or G5 and G6 must ship before the glossary's claim is shown to customers.

## Design implications

1. Ship station, migration view: show the existing data first (rollback per phase from `specs/:id`, baseline rows, the cutover-plan gate, the lane). This needs no CLI change and can ship behind the existing `ideas-follow` or a new flag.
2. A migration does not get a new stage model in this release. Store only what a person or a command writes: gate approvals, cutover and rollback events (G8), and parity results (G5). Anything the console derives from a platform read is shown as read-only.
3. Each phase row shows its gate state, its rollback text and its acceptance text. A phase with no rollback text shows as incomplete, because the plan instruction requires it (`plan.md:236`).
4. The baseline shows its measured values, method and source. It shows the date once G7 exists. Until then it shows "measured once, date not recorded" rather than implying the value is current.
5. The parity status shows the last stored replay report (G5). It does not show "clean" without a window (G6). The glossary text must not be repeated in the UI until G6 is built.
6. Any table of phases, gates or estate rows follows ADR 0012 (loading and error states) and ADR 0005 (copy before sort).
7. The estate view (G13) reads a bounded list and fetches per idea only on open (ADR 0010). It does not run on the Now page.
8. Show the cutover-plan gate in Ship as well as in Implement, with the same approval path. The approval is the one the CLI records (`akka specify idea gate approve`), so the console does not write its own state.
9. For a running replay or shadow window, adopt the approved run-event design (`events.jsonl`, seq-ordered, with `progress` and `heartbeat`). Do not build a second progress format for migrations.
10. Use the existing `StageStrip` only if the migration stages are first agreed with Tyler. Its current stages are Optimize's rollout stages and would mislabel a migration.
11. No new feature is claimed in copy until its route exists in `origin/main` of akka/cli and the console flag is released.

## Sources

Console (`C:/Users/tyler/kc-review-main`, origin/main 51ce1b254):
- apps/local-console/src/modules/specify/ideas/api.ts:78, 101-110, 342-357, 372-378
- apps/local-console/src/modules/specify/ideas/StationBody.tsx:318-320, 599, 1023-1025, 1366-1372, 1393-1394
- apps/local-console/src/modules/specify/ideas/gates.ts:6-19; gatesApi.ts:26
- apps/local-console/src/modules/specify/ideas/follow.ts:1-16
- apps/local-console/src/modules/specify/ideas/needsYou.ts:1-46
- apps/local-console/src/modules/specify/ideas/plan/api.ts:47-59, 197; plan/PlanBand.tsx:1388, 1495, 1547
- apps/local-console/src/modules/specify/ideas/Timeline.tsx:26-30, 47, 283
- apps/local-console/src/modules/specify/specify/discovery/schemas.ts:500-520, 535-566
- apps/local-console/src/modules/specify/specify/glossary.ts:186-191
- apps/local-console/src/modules/specify/design/history/history.ts:1-12, 20; HistorySections.tsx:51
- apps/local-console/src/core/cost/evidence/StageStrip.tsx:8-24, 41-69
- apps/local-console/src/core/cost/optimizeFeatureList.ts:59, 162
- apps/local-console/src/core/demo/fixtures/companion-specify-ideas.json (answers[19].body.stations[5] waits; stations[8] ship; lane)
- apps/local-console/src/core/demo/fixtures/companion-loan-applications.json (Rollback text, "Baseline recorded")
- apps/local-console/min-cli-version.json
- apps/local-console/modules.json
- doc/adr/0005-never-mutate-cached-arrays.md; 0010-lazy-project-data-fetching.md; 0012-table-loading-and-error-states.md (read the decision sections)

CLI (`C:/Users/tyler/akka-cli-src`, origin/main 2515f9c):
- internal/companion/specify/specify.go:236-262 (dispatch); ideas.go:82-120 (routes); discovery.go:1552-1575 (discoveryRoute)
- internal/companion/specify/discovery_specs.go:82-100 (SpecSummary), 279-294 (baseline-recorded gate), 324-350 (PhaseView, Rollback), 499-502, 556 (baseline)
- internal/companion/specify/records/read.go:251; records/parse.go:234
- internal/record/plan_types.go:6-22, 72-82; gates.go:96-101; ship.go:14-42; events.go:70; receipt.go:289-360; follow.go:20-32
- internal/sdd/instructions/templates/plan-template.md:118-160; spec-template.md:8
- internal/sdd/instructions/commands/plan.md:234-245; ship.md:130-183
- internal/exitconditions/library.go:203-207; discovery_findings.go:665-704; author.go:109-123; modechange.go:46-50
- cmd/akka/sdd_conditions.go:21-25, 214-226; sdd_fixtures.go:26-72; sdd_idea_gate.go:37, 70; sdd.go:660, 818-846, 905-911, 913
- internal/discovery/fixtures.go:348, 386-441 (FreezeSet, ReplayStatus, ReplayReport, ReplaySet)
- internal/discovery/events.go: absent on origin/main (checked with git ls-tree)

Design docs:
- C:/Users/tyler/cli-discovery-plan-design/docs/design-discovery-plan-and-runs.md: lines 1-37 (status and decisions), 115-175 (run events, sections 5.1-5.5), 176-215 (routes, section 6.1)

Study (`C:/Users/tyler/competition/_internal/positioning/2026-12-migration-strategies/`):
- study.html section 2.2.1 (states and transitions), section 2.3 (RC-01 to RC-54), section 2.6 (evidence record), read as extracted text
- backlog.md: M-01 (line 11), M-03 (line 25), M-04 (line 34), M-33 (line 237), M-40 (line 288), M-43 (line 309), M-82 (line 584), M-95 (line 676), M-96 (line 684); line 246 (no service-level read-only mode, verified)

Not read, and so not relied on: research notes 0-8 in full, Robert's UX evaluation (lightbend/kalix-console PR #2105, `gh pr diff` not run), the console's `docs/mocks.md` (absent in repo), lightbend/kalix#17797 (not verified in code).
