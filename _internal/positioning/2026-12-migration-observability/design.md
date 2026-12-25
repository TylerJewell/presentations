# Migration planning, observability and management in Akka Specify: design

Status: draft for Tyler. Date: 2026-12-08; phase 3 added 2026-12-12. Confidential, internal to Akka: section 8 describes the migration router, which is new IP.
Research behind it: `research/1-product-landscape.md`, `research/2-ux-principles.md`, `research/3-what-specify-has.md`.

## 1. Scope

This design covers the three phases of migration support in Akka Specify:

- Phase 1, migration planning: the strategy authored in the Plan station (sections 2 to 4).
- Phase 2, migration observability: how the local console shows a migration's plan before it starts, its progress while it runs, and its status at any moment (sections 2 to 7).
- Phase 3, managing an active migration: the migration router and the console controls that drive it (section 8). Phase 3 is a potential design. It is not approved, and none of its amendments to phases 1 and 2 (section 9) is applied.

Phases 1 and 2 do not cover the mechanisms that move traffic or data. They assume those mechanisms report their state, and they mark every value Specify does not record today. Phase 3 is the design of that mechanism.

The first screen is designed for the migration lead: the person who runs the migration day to day and answers for it. An executive reads the top line of the same screen.

## 2. Decisions for approval

1. **Two levels.** An idea's Ship station holds that idea's release and its migration plan. A Releases page of its own in the left nav, under Specify, holds releases that batch many ideas into one go-live, across environments. (Approved 2026-12-08.)
2. **The unit that moves is a capability.** A capability is a part of the old system that moves to the new system on its own: a set of the old system's routes, plus the data those routes read and write, chosen so that the callers of those routes can be switched from old to new without switching anything else. In the plan, one delivery phase moves one capability. Example: "Payment posting" is the old core's payment-posting routes and its payment tables; it moves while "Escrow statements" stays on the old system. The Design page's "Capabilities" tab and "Capability" column, which list what a user can do, become "User journeys" and "Journey" (open question 3). (Approved 2026-12-08.)
3. **A capability has a stage and, when something is wrong, a state.** The stage says where the capability is. The state appears only when the capability needs attention. Two words never compete on one row.
4. **The first screen follows a budget.** One status sentence, one number with its unit, at most three items that need the lead, each with its action. Everything else is one step down.
5. **No overall percentage.** Progress is a count of capabilities per stage, and traffic share appears only beside its unit and its capability.
6. **Every result shows its age.** A check, a parity result or a reading older than its maximum age shows as stale, and a capability with no reading shows "No reading since" its last time. Unknown never shows as zero or as healthy.
7. **The first release shows state only.** The console starts, advances, rolls back and retires nothing, and has no buttons for these. Each item that needs a person names the decision and says it is made outside Specify; Specify shows the new stage when it is recorded. (Approved 2026-12-08. Ruling D-06, 2026-12-12: this decision is amended before any phase 3 control is shown; the proposed text is amendment A-01 in section 9.)
8. **Rollback and retirement are stated before they are needed.** Each capability states what a rollback costs (how callers return, what replays, how long) and, at New system, what retiring the old side cannot undo, as text.
9. **The strategy is authored in the Plan station, with the agent, and can wait.** The idea's Plan station holds a migration step: the capability split and order, one choice per stage, the check that the choices fit together, the signals and their sources, and a pre-mortem. The agent drafts each part from Discover's facts and the migration playbook; the lead approves, changes or leaves it. A person may defer the whole step, build first, and return to the Plan station later. Ship shows the strategy read-only, or says none is defined yet. Choosing writes the plan and moves nothing. (Approved 2026-12-08.)
10. **Every signal says how it is known.** Each readiness check, stage fact and figure carries one of five sources: measured by Specify (a probe, a replay, a record), measured by the Akka platform (a service, route or event read), measured from the customer's system through a read the customer granted (for example a replication-slot query), attested by a named person (with the date and an expiry), or no source yet. Measured values show their age; attested values show who and when they expire; a signal with no source says what would give it one.
11. **A release has a strategy too.** A release defines its environment path (for example Test, then Staging, then Production), which ideas it batches and the cut-off for joining, the checks each environment requires before the release moves on, the window and any change freeze.

## 3. Concepts

| Term | Meaning | Recorded today |
|---|---|---|
| Release | A named set of ideas shipped together to one environment, with a window. Example: "January go-live, production, 18 to 22 January". | No. Proposal. |
| Environment | Where a release goes: test, staging, production. The organisation declares its environments; Specify reads them. | Ship steps run per organisation today; environments are not records. Proposal. |
| Capability | A part of the old system that moves on its own. One delivery phase in the plan moves one capability. | The phase exists, with its rollback text and gate (`plan.md`). The capability as a unit with a stage does not. |
| Stage | Where a capability is on its path. | No. Proposal. |
| State | How a capability is doing, shown only when it needs attention. | No. Proposal. |
| Readiness check | A named condition that must hold before a capability or a release moves on, with its evidence and its age. | Exit conditions, gates and sign-offs exist. Their age and maximum age do not. |
| Parity | The old and new systems compared on the same requests: matched, mismatched and ignored counts over a window. | Fixture replay prints results and stores nothing. Proposal to store them. |

### 3.1 Stages of a capability

A capability passes through these stages in order. Each stage names what serves the capability's callers.

| Stage | What serves callers | Leaves the stage when |
|---|---|---|
| Not started | The old system only. | The capability's readiness checks pass and the lead starts it. |
| Shadow | The old system answers; the new system receives a copy and its answers are compared. | Parity holds for the stated window. |
| Canary | The new system answers a stated share of callers; the rest stay on the old system. | The share reaches 100% with parity and error rates inside their limits. |
| New system | The new system answers every caller. The old system stays warm for rollback. | The no-traffic window on the old system passes and the lead retires it. |
| Retired | The old system's side of the capability is read-only or archived. | Final. |

A capability can also be **Rolled back**: callers return to the old system, and the capability re-enters Shadow or Not started.

### 3.2 States

A row shows a state word only when the capability needs attention. Each state carries its action.

| State | Meaning | Action shown with it |
|---|---|---|
| Needs you | A person decides before the capability moves on. | The decision, for example "Approve moving to 25%". |
| Blocked | A readiness check fails. | The check, its owner and what clears it. |
| Holding | The capability was paused by a person or by a limit. | Who paused it, why, and "Resume". |
| No reading | The newest reading is older than its maximum age. | "No reading since 09:40" and where the reading comes from. |

Every state word has a colour, and every colour has its word. A capability with no state shows its stage in grey text only.

## 4. Screens

### 4.0 Strategy content (authored in the Plan station; shown read-only in Ship)

Question it answers: "How will this migration be done, and how will we know each step happened?"

- **Status sentence**: "Strategy drafted from Discover: 6 of 6 stages proposed. 2 signals have no source yet."
- **Six rows, one per stage**, each with the chosen approach, the reason, and the other approaches considered:

| Stage | Approaches offered (from the migration study) | Example choice for the loan-servicing idea |
|---|---|---|
| Replacement | Strangler by capability; phased by cohort, site or tenant; parallel run; big bang | Strangler by capability, seven capabilities, ordered by risk |
| Traffic | Shadow then canary steps; blue-green; feature flag by cohort; cohort routing | Shadow, then canary at 5%, 25%, 50%, 100% |
| Data | Backfill plus change data capture; bulk copy with a freeze window; dual write with reconciliation; expand and contract | Backfill plus change data capture from the old core |
| Proof | Replay of recorded traffic; live shadow comparison; both with a held-out set; statistical acceptance | Live shadow comparison, 14 clean days at 99.9% parity, plus a held-out replay set |
| Rollback | Route flip; fenced drain with reverse sync; roll forward only; and who triggers it (a person, or a threshold) | Fenced drain with reverse sync, triggered by a person |
| Retirement | Read-only period then archive; archive at once; keep warm for a set time | Read-only for 30 days, then archive under the retention schedule |

- **Each choice lists what it needs and how each need is known**, for example for "Backfill plus change data capture": replication slot active and lag within budget (measured from the customer's system, if a read is granted; otherwise attested by Core operations); log retention covers the agreed outage (attested); backfill row counts match (measured by Specify's reconciliation probe).
- **Coverage line**: "This strategy needs 23 signals: 12 measured by Specify or the platform, 5 measured through reads the customer granted, 4 attested, 2 with no source." A signal with no source names what would give it one: a probe to declare, a read to grant, or a person to attest.
- **Per-capability changes**: a capability can take a different approach for a stage (for example Collections notices uses a bulk copy with a freeze window), shown as an exception under the stage's row.

### 4.0p Authoring the strategy in the Plan station (with the agent)

Research behind it: `research/4-ai-assisted-planning.md`.

The migration step runs these parts in order. Each part can be left undefined and resumed later; the step resumes at the first undefined part.

| Part | The agent does | Deterministic, from the playbook | The person does |
|---|---|---|---|
| 1. Facts | Runs the migration probes Discover lacks today (can the old side mirror traffic, does its database allow change capture, how long are its logs kept) and gathers the rest from Discover's findings | Which facts each later part needs | Grants reads or attests what no probe can measure |
| 2. Questions | Asks only what the facts cannot answer: downtime allowed, deadline, risk accepted, what operations can do | The question list for the facts that are missing | Answers; each answer is recorded with who gave it |
| 3. Capabilities | Proposes the split from route-to-table coupling and orders it | Order rules applied in priority (risk, value, dependencies); each position names the rule that set it | Merges, splits or reorders; a reorder records its reason |
| 4. Choice per stage | Explains each option against the facts, as a comparison | Decision rules map facts to the options a stage allows, and rule out the rest with the reason | Chooses; the choice records the facts it rested on |
| 5. Fit | Explains each conflict in plain words | Compatibility rules across stages: prerequisites and conflicts (canary needs a router; fenced drain needs reverse sync; big bang rules out canary) | Resolves each conflict |
| 6. Signals | Drafts the asks: probes to declare, reads to request, sign-offs to request from named owners | Each choice's prerequisites and their signals from the readiness catalogue, each with its source | Sends the asks |
| 7. Pre-mortem | Proposes failure modes per stage, from the playbook's cases | That each accepted failure mode has a detection signal and a rollback | Accepts, rejects or annotates each proposed risk |
| 8. Estimate and approval | Writes the estimate's basis | The range from the proof windows and the parallelism | Approves through the existing `cutover-plan` gate |

Rules for the agent and the plan:
- Every part is in one of four states: **not yet defined**, **proposed** (the agent's draft), **approved** (a person accepted it), or **stale** (a fact it rested on changed after approval). Approving a part starts nothing.
- A re-draft never overwrites an approved or edited part. It proposes changes beside them, and says how many approved parts a reset would replace before it runs.
- Every fact and dependency names its source: a probe, a code analysis, a record or an attestation. A link that comes only from the model is labelled "suggested by the agent, not measured", because language models assert code dependencies with full confidence and miss reflection and SQL coupling.
- A choice is shown as a comparison of the options the rules allow, with the trade-off named, never as one recommendation alone.
- The pre-mortem's items are "proposed risks, not evidence" until a person accepts each one.
- An estimate shows its basis: the data used and the assumptions. Where the data is missing, it shows the gap and gives no figure.
- The approved plan exports as Markdown and CSV for review outside Specify.

Deferral:
- An idea with no migration step reaches Build and Ship. Ship's Strategy tab then says "No migration strategy yet. It is defined in the Plan station when you are ready", and the Plan and Migration tabs show what the build produced, without stages.
- Returning to the Plan station later runs the step against the system as built: the capability split reads the new system's components as well as the old system's routes.
- The existing `cutover-plan` gate cannot pass while the migration step has a part not yet defined.

Rulings of 2026-12-12 (section 8.7) add to the migration step:
- **Boundary first (story P1-01a).** The step opens by fixing the migration's boundary: what leaves the old system, what replaces it, and what stays. Every later part works inside that boundary.
- **Failure rule and availability target (D-03).** In part 4, the planner chooses each capability's failure rule: what happens to its callers when the migration router cannot serve a request. The options are to fail toward the old system, to fail closed, or to decide per mode (fail toward the old system only where the old side holds the newest data and an edge bypass exists, and fail closed otherwise). The agent proposes the per-mode rule as the default. The planner also states the availability target that the router is measured against.
- **Topology per capability (D-01).** In part 4, each capability records where its traffic enters the router: router first by default, or the customer's edge first where that edge already fronts the old system and cannot change.

A release runs the same parts one level up: facts and questions for the batch, which ideas go together (dependencies, two ideas changing the same tables, freeze windows), each environment's checks taken from the ideas' own signals, the release's rollback in reverse dependency order, and approval.

### 4.0a How each signal is known (on every screen)

Every readiness check, stage fact and figure in sections 4.1 to 4.5 shows its source in one muted line or column:

| Source | Shown as | Freshness |
|---|---|---|
| Measured by Specify | "Measured · parity replay · 12 min ago" | Age, with a maximum age after which it reads as stale |
| Measured by the Akka platform | "Measured · Akka route · 2 min ago" | Age and maximum age |
| Measured from the customer's system | "Measured · old core replication slot (read granted) · 5 min ago" | Age and maximum age |
| Attested by a person | "Attested · Core operations · 3 Dec · expires 3 Jan" | Expiry; an expired attestation reads as not ready |
| No source | "No source · declare a probe or ask Core operations to attest" | None; counts as not ready |


All screens live in the local console. The idea-level screens are tabs of the Ship station in an idea's workspace. The release screens are a new page under Specify in the left nav.

### 4.1 Ship › Plan (before the migration starts)

Question it answers: "What will this migration look like, and can it start?"

- **Status sentence**: "Ready to start: 5 of 7 checks pass. Two checks wait on the operations team."
- **Capabilities in order**, one row each: capability name, the routes it moves (count, with the first route), the stage path it will take (Shadow, then Canary 5%, 25%, 50%, then New system), the parity window it must hold ("14 days"), its rollback in one line from the plan ("Route flip; writes replay to the old core"), and its gate if it has one ("G-3 cutover plan, waiting for approval").
- **Readiness checks** for the migration, each with its owner, its evidence and its age: baseline measured, cutover plan approved, fixtures frozen, old system's change capture reachable, network route in place. A failing check names what clears it.
- **Baseline**: the measured values of the old system (latency, error rate, throughput), with method, source and date. A baseline with no date says "measured once, date not recorded".
- **Estimate**: a range, "5 to 8 weeks", with its reason ("from the plan's seven capabilities and a 14-day parity window each, three in parallel"). Never a single date.
- **Can it start**: a line that says whether every readiness check passes, and names the checks that block the start. There is no start button in the first release.

### 4.2 Ship › Migration (while it runs): the first screen

Question it answers: "How is it going, and what needs me?"

Top, inside the budget:
- **Status sentence**: "Moving: 3 of 7 capabilities on the new system. One needs you today."
- **One number**: "1 needs you".
- **Up to three items that need the lead**, one line each: capability, state word, and the decision. "Payment posting · Needs you · Decide whether to move from 5% to 25% of callers". Beyond three: "and 2 more". The decision is made outside Specify in the first release; the row says where it is recorded.
- When nothing needs the lead, the top says so in words: "Nothing needs you. Next change: Escrow statements reaches the end of its parity window on Friday."

Below the top, one step down:
- **Capabilities**: one row per capability, in the plan's order, which never changes on its own. Columns: capability; stage (a row of stage marks with the current one named, and the canary share beside it when in Canary); next step in plain words; waits on (only when blocked: the check and its owner); evidence age ("parity 12 min ago").
- **Progress by stage**: counts, "Retired 1 · New system 2 · Canary 1 · Shadow 2 · Not started 1", and a burn-up of capabilities reaching New system over the weeks, with the plan's line beside the actual line.
- **Finish**: a range with its reason, or "Not estimable yet: no capability has finished Canary".

### 4.3 A capability (tray from the Migration tab)

Question it answers: "Is this capability safe to move on, and what if it is not?"

- **Header**: capability name, stage, state if any, routes count.
- **Next step and whether it is safe**, on one line: "Next: move to 25% of callers. Safe to take: parity 99.97% over 9 of 14 days; errors at baseline." The safety verdict lists the checks it rests on, each with its age.
- **Stage path with dates**: each stage with its planned and actual dates on one row.
- **Parity**: matched, mismatched and ignored counts with the window; the old system's value and the new system's value side by side for the top mismatches; each ignored mismatch with its reason, owner and expiry.
- **Rollback**: the capability's rollback, stated before it is needed: "A rollback returns callers to the old system in seconds. 1,204 writes made on the new system replay to the old core first, about 4 minutes." Text only in the first release.
- **Retirement** (only at New system): "Retiring the old system's side makes the old core's payment tables read-only. It cannot be undone." With the no-traffic window's progress ("no calls to the old routes for 7 days: 5 of 7"). Text only in the first release.
- **History**: every stage change with who made it and the evidence at that moment.

### 4.4 Releases (new page under Specify)

Question it answers: "What are we releasing, where, and is it ready?"

- **List of releases**: name, environment, window, the ideas in it (count), and the release's state word when it needs attention. Example rows: "January go-live · Production · 18-22 Jan · 6 ideas · Needs you", "Test drop 14 · Test · shipped 3 Dec · 4 ideas".
- **Status sentence** for the page: "1 release needs you: January go-live is not ready. 2 of 6 ideas wait on checks."

### 4.4a A release's strategy (tab on a release)

Question it answers: "How does this release move, and what must hold at each step?"

- **Environment path**: Test, then Staging, then Production, each with the checks it requires before the release moves on, and how each check is known.
- **Batching**: which ideas the release takes and the cut-off for joining ("ideas that reach Conform by 11 January").
- **Window and freeze**: the go-live window and the change freeze around it.
- **Release rollback**: what returns if the release goes back, idea by idea, from each idea's own rollback.

### 4.5 A release

Question it answers: "Can this release go, and if not, what stops it?"

- **Status sentence and one number**: "Not ready to go: 2 of 6 ideas wait on checks. The window opens in 10 days." Number: "2 blocking".
- **Go or no-go board**: one row per idea, each with its verdict (Ready, or the state word with the blocking check and its owner), the environment it last shipped to (Test, Staging), and its migration's stage summary if it has one ("3 of 7 capabilities on the new system").
- **Environment path**: Test, Staging, Production, with each idea's position.
- **Release checks**: the release-level checks (change freeze approved, operations sign-off, rollback rehearsed in staging), each with owner, evidence and age.
- **Can it go**: a line that says whether every check passes and when the window opens. There is no go button in the first release.

### 4.6 Now and Needs you

The Now page and the Needs you menu carry one row per migration or release that needs a person, using the same item text as the first screen. No new place to look.

## 5. What each screen reads, and what is missing

| Screen part | Reads today | Missing (smallest addition, from research note 3) |
|---|---|---|
| Plan: capabilities, rollback, gates | Phases with rollback text and gates from `plan.md` and the idea record; the console reads rollback but draws nothing (G1, G3) | None for the read; the console draws them |
| Plan: baseline | Baseline rows (`schemas.ts:564`) | Its date (G7) |
| Plan: readiness checks | Exit conditions, gates, sign-offs | Age and maximum age per check; external checks (G14, platform proposal) |
| Migration: stage per capability | Nothing | A record of stage changes written by a command a person runs, and a read of traffic share from the platform (G8, G9) |
| Migration: parity | Nothing stored | Stored replay results and a parity window (G5, G6) |
| Migration: rollback, retire | Nothing | Rollback and retire events (G8) |
| Migration: rollup | Nothing | A computed route per idea (G4, G11) |
| Releases | Nothing | Release and environment records, and a route listing releases (new) |
| Long-running replay or shadow window | Nothing | The approved run-event design (`events.jsonl`), not a second format (G12) |

## 6. What the design rules out

- A single percentage for the whole migration.
- A traffic-light column with no words.
- An alert with no action.
- A single finish date.
- A green result with no age.
- A button in the first release: it shows state only.
- Arrows for dependencies: a blocked row says what it waits on in words.
- Rows that reorder themselves.

## 7. Open questions

1. Settled 2026-12-08: "capability", defined in decision 2. Releases have their own page. The first release shows state only.
2. Settled 2026-12-10: a stage change is recorded by an `akka specify` command a person runs, and the console shows it as attested, with who ran it and when. Where the Akka platform routes the capability's traffic, the console also reads the traffic share from the platform and shows it as measured beside the attested stage.
3. Settled 2026-12-10: the Design page's "Capabilities" tab becomes "User journeys", and its "Capability" column becomes "Journey".

---

## 8. Phase 3: managing an active migration — a potential design

Status: potential design, not approved. Confidential, internal to Akka: the migration router is new IP (P-07). The detail behind this section is in `../2026-12-migration-router/`: `concept.md` (the router as a product), `design.md` (state machine, data plane, failure modes, decisions D-01 to D-46), `architecture/architecture.md` (the 49 capabilities by release), `concepts/concepts.md`, `concepts/scenarios.md` (seven scenarios) and `concepts/decisions-rd.md` (decisions by owner).

### 8.1 The migration router and its lifecycle

The migration router is a new type of infrastructure router and gateway whose only purpose is managing a migration. It carries each migrating capability's traffic and data between the old and new systems, admits or refuses each step of a transition or rollback, and records every decision. It runs in the Akka platform's infrastructure, in the platform's security domain, as separate IP with its own lifecycle.

- **Provisioned** when the migration's start is approved. It exists only for that migration.
- **Active** while any capability is between Not started and Retired. Each capability has its own mode, fence, epoch and hold.
- **Removed** when every capability is retired and the evidence export is verified. The transition records stay in the customer's archive.

Specify plans, shows and requests. The router carries out. Specify never calls a customer system directly and holds no old-system credential.

### 8.2 Architecture

![The migration router: inputs, four planes, adapter layer, outputs, and the customer network with the executor and the fence](../2026-12-migration-router/architecture/architecture.svg)

*The migration router for one migration. Inputs enter on the left and outputs leave on the right. Writes to the old system pass only through the customer-run executor.*

- **Inputs.** Callers' requests, arriving router first or through the customer's edge (D-01); the approved plan and the actions requested from Specify; changes captured from the old database by a customer-run tool; readings of the old system under a read-only grant (D-05).
- **Four planes.** The traffic plane maps each request to its capability and sends it to the side the capability's mode names, with shadow, split and session pinning. The data plane checks capture against its contract, keeps the ID map and runs reverse sync. The control plane holds each capability's state, admits each action against its guards and approvals, and runs one action at a time. The evidence plane records every transition with its actor, approvers, readings and their ages, and exports each record when it is written.
- **Adapter layer.** Each protocol is carried by an adapter that states framing, operation name and key, write classification, comparison normaliser, handshake probe and shadow suppression. The first release carries HTTP. Specify can write an adapter for a protocol it has not seen (D-04); that is a later concept.
- **Outputs.** Requests to the old and new systems; readings and results to Specify through the router's read API; alerts to the migration lead; the evidence export to the customer's archive.
- **Customer network.** The executor is a signed program the customer runs. It is the only writer to the old system, and it applies reverse-sync replay and grant changes on the router's instruction (D-02). The fence is the revoked write permission on the migrating tables, read back; the router's proxy refusing writes is a second layer.

### 8.3 Capability state machine, in brief

The router persists each capability's state before each effect:

| Variable | Values |
|---|---|
| Mode | LEGACY, SHADOW, CANARY(n), CUTOVER, ROLLBACK_FENCE |
| Fence | NONE, FENCING, DRAINING, ROLLBACK_FAILED |
| Epoch | An integer that increases on each fence; the executor refuses an instruction with a lower epoch |
| Hold, pause, lock | Overlays that stop actions until a named person or a fresh reading clears them |

Specify derives the stage from the state: LEGACY is Not started, SHADOW is Shadow, CANARY(n) is Canary n%, CUTOVER with no fence is New system, and ROLLBACK_FENCE or ROLLBACK_FAILED shows as Blocked with the fence named. Retired is recorded by Specify from the customer's attestation; the router never sets it.

Every change passes through one action: Proposed, then Refused or AwaitingApproval, then Executing, ReadBack, and Succeeded, Failed or Unknown. A refusal is a record. Unknown blocks further actions on the capability until a read-back settles it. Cutover and fenced rollback use one fence sequence in opposite directions: revoke and read back the grant, raise the epoch, drain to a barrier, compare both sides to zero differences, then flip the mode.

### 8.4 Capabilities by release

Ruling D-06 sets the order. The architecture maps 49 capabilities: 17 in 3a, 12 in 3b, 9 in 3c and 11 later concepts.

| Release | What it adds | Examples |
|---|---|---|
| 3a Hold and stop | The router in path for a capability, and the ways to stop | Provisioning; routing by capability; topology per capability; unmapped request refusal; stop back to the old system with no new-side writes; failure rule enforcement; hold and resume; stale-reading and freeze holds; one action at a time; read API for Specify; direct readings of the old system; HTTP adapter; transition log and evidence export; alerts; availability measurement; stop drills |
| 3b Forward | Moving traffic to the new system | Shadow and mirror; outbound effect suppression; shadow load cap; percentage and cohort split; session pinning and drain; idempotency across the switch; change data capture against the contract; advance with approvals; automatic triggers; parity comparison |
| 3c Fenced rollback | Returning a capability that has new-side writes | ID mapping; reverse sync and conflict handling; customer-run executor; fences with read-back; epoch and single writer; barrier and drain mark; comparison at the fence; fenced rollback with two approvals, drilled three times on a copy before live use |
| Later concepts | Not in the first three releases | Adapter contract, generation by Specify and verification; router-read capture; backfill; event-sourced import and reverse projection; risk-scored checkpoints; router upgrades during a migration; routers per environment; removal at decommission; last-caller evidence |

### 8.5 How Specify's console drives the router

Each phase 3 control calls a router action through the router's API, after a dry run. A control appears only for the legal next actions of the capability's current mode, only to holders of its role, and only after its release ships. Its confirmation shows the router's preview: from and to values, the callers affected, each guard with its age, and what cannot be undone.

| Control | Release | Approval |
|---|---|---|
| Hold now | 3a | None |
| Resume | 3a | Approval request |
| Roll back, no new-side writes | 3a | None; a reason is required |
| Start shadow | 3b | Approval request |
| Move to a share | 3b | Approval request; the approver differs from the requester |
| Promote to 100% | 3b | One or two approvers (P-01) |
| Roll back, new-side writes exist | 3c | Two approval requests |

Stops also run from the CLI and an endpoint, so they work when Specify is offline. The stage record by `akka specify` and customer requests (an edge or DNS change) stay as in phase 2.

### 8.6 Failure modes and guards, in brief

The router design lists 35 failure modes (F-01 to F-35, router `design.md` section 5). The guards follow a few rules:

- State is persisted before each effect, and the router refuses to route when its persisted state and a read-back disagree.
- A stale or missing reading holds the capability; silence never passes a step.
- One action runs per capability at a time, and an action with an unknown outcome blocks the next one.
- A mode flips only after the full comparison at the fence reports zero differences; a failed drain keeps the fence set (ROLLBACK_FAILED) until two people retry.
- Shadow traffic never reaches an outbound system; a suppressed effect is counted, and a count above zero holds the capability.
- Every transition is exported before the next one runs, and the router cannot be removed with an unexported record.
- When the router itself is down, the capability's failure rule applies (D-03).

### 8.7 Rulings (Tyler, 2026-12-12)

- **D-01. Where traffic enters.** Router first is the default. The customer's edge comes first where it already fronts the old system and cannot change. Each capability's record states its topology.
- **D-02. Writer and fence.** A program the customer runs (the executor) writes to the old system on the router's instruction. Revoking write permission with read-back is required; the router proxy is a second layer; changing the old system's writer is optional where the customer will do it.
- **D-03. Failure rule and availability target.** The planner chooses each capability's failure rule in the Plan station, with the per-mode rule as the agent's default, and states the availability target.
- **D-04. Protocols.** Protocols are extensible, and Specify can add one for a system it has not seen. The first release carries HTTP; other protocols are written as concepts.
- **D-05. Phase 2 readings.** Phase 2 ships with its observability gaps. The router integrates directly into the old system for its readings.
- **D-06. Order.** 3a hold and stop, 3b forward, 3c fenced rollback. Decision 7 is amended before any phase 3 control is shown.

### 8.8 Decisions still open

Product decisions for Tyler, in `../2026-12-migration-router/concepts/decisions-rd.md` part 2:

- P-01. Approval policy.
- P-02. Automatic rollback without new-side writes.
- P-03. Writes during a failed drain.
- P-04. What the console says about measurements.
- P-05. Stage names.
- P-06. Product line, packaging and pricing.
- P-07. Disclosure of the router.
- P-08. What the product promises about a protocol adapter Specify writes.

Architectural decisions owned by Akka R&D, in the same document, part 1:

- AD-01. Identity, the stop path and hold authority.
- AD-02. Where the capability's state and the reverse-sync cursor persist.
- AD-03. Single-writer enforcement.
- AD-04. Action carrier.
- AD-05. Router upgrades during a migration.
- AD-06. Freeze windows and stops.
- AD-07. Drill interval.
- AD-08. Unmapped requests.
- AD-09. Traffic assignment and session consistency.
- AD-10. Idempotency across the switch.
- AD-11. Shadow mechanism and outbound effects.
- AD-12. Platform weighted and mirrored routes.
- AD-13. Capture and backfill ownership.
- AD-14. ID map location.
- AD-15. Reverse-sync conflict.
- AD-16. Zero-difference proof method.
- AD-17. Event-sourced import and reverse projection.
- AD-18. Fenced rollback scope.
- AD-19. Evidence export and the removal condition.
- AD-20. Protocol adapter contract and how Specify writes one.
- AD-21. Direct integration into the old system for readings.
- AD-22. Failure rules each topology allows.
- AD-23. Routers and environments.
- AD-24. Executor distribution and trust.

## 9. Amendments proposed by the phase 3 design

These amendments are proposals from router `design.md` section 7. None is applied: each changes approved text only after Tyler approves it. Ruling D-06 requires A-01 before any phase 3 control is shown. "ST" is `stories.md`; "This document" names the section changed here.

| ID | Changes in this document or its stories | Proposed change |
|---|---|---|
| A-01 | Decision 7 | Phases 1 and 2 show state only. Phase 3 adds named capability actions, each carried out by the router, with its guards and approval; a control appears only when its action exists for that capability. |
| A-02 | Section 6, "a button in the first release" | Rules out a button in phases 1 and 2; phase 3 adds a button per named action, shown only to holders of its role and after its guards are built. |
| A-03 | Section 4.1, "no start button" | No start button in phases 1 and 2; phase 3 adds the start action, carried out by the router after its guards pass. |
| A-04 | Section 4.3, rollback paragraph | Replaces "in seconds" and "about 4 minutes" with "not yet measured" until a drill on a copy records the time and replay rate. |
| A-05 | Section 4.2, "decision is made outside Specify" | Kept for phases 1 and 2; in phase 3 a decision made in Specify shows the approval request, the router's result, the approver and the time. |
| A-06 | Section 5, traffic share | Traffic share is read from the router for each capability it carries; otherwise "Not measured: the router does not carry this capability's traffic." |
| A-07 | Decision 10, source labels | Adds a sixth label, "Measured by the migration router", with its age (P-04). |
| A-08 | Section 3.1, Retired stage | Shows two sub-steps under Retired, "Old side read-only" and "Old side archived", each a customer attestation. |
| A-09 | ST P2-06 | "Not measured: the migration router does not carry this capability's traffic." |
| A-10 | ST P2-13, P2-15 | P2-13 shows "time not yet measured"; P2-15 names last request per old route, from the router, as its source. |
| A-11 | Section 4.0p part 1 and ST P1-01 | The mirror fact becomes "can the router carry the capability's HTTP routes". |
| A-12 | Section 4.0p deferral and ST P1-12 | A deferral states whether the router is deployed; it is deployed when the migration's start is approved. |
| A-13 | ST P1-15 | Rollback time reads "not yet measured" until a drill records it. |
| A-14 | Research decision "the migration service never writes" | Specify never writes to the old system; the router directs the customer-run executor, which writes only for fence grants, reverse-sync replay and approved probes. |
| A-15 | Research OR5, facade precondition | The precondition is the router in the request path for the capability. |
| A-16 | Research SJ, placement options | Superseded: the router is platform infrastructure with its own IP and lifecycle. |
| A-17 | Backlog M-100 | "nine limits" replaces "eleven limits". |
| A-18 | Backlog M-19 | Two distinct approvers, neither the requester, for any fenced rollback and any cutover (P-01). |
| A-19 | Backlog M-30, M-31 | Marked superseded for migration traffic by the router. |
| A-20 | ST P2-22 | "Fenced" stays; the fence is set by the router and read back, and capture states stay customer readings. |

A-01 to A-13 and A-20 change this document or `stories.md`. A-14 to A-19 change research notes and the backlog that this document draws on.
