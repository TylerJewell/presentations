# Migration support in Akka Specify: user stories, phases 1 and 2

Status: draft for Tyler. Date: 2026-12-10. Covers phase 1 (migration planning) and phase 2 (migration observability, state only).

Sources, abbreviated:
- **design** = `design.md` in this folder. Sections 2 and 7 are Tyler's decisions.
- **UX** = `research/2-ux-principles.md`.
- **prod** = `research/1-product-landscape.md`.
- **spec** = `research/3-what-specify-has.md`.
- **plan-AI** = `research/4-ai-assisted-planning.md`.
- **mig/** = `../2026-12-migration-strategies/`. Its files are `research/0-akka-platform.md` to `research/8-discovery-and-probes-market.md`, `backlog.md` (items M-xx) and `study.html` (section numbers below).
- **mock NN** = the PNG beside `mocks/NN-*.html`.

Terms used in every story:
- **Capability**: a part of the old system that moves on its own, with its routes and the data they read and write (design decision 2).
- **Stage**: where a capability is on its path (Not started, Shadow, Canary n%, New system, Retired).
- **State**: a word shown only when a capability needs attention (Needs you, Blocked, Holding, No reading).
- **Attested**: a person recorded a fact, with a date and an expiry.
- **Measured**: Specify, the Akka platform, or the customer's system through a granted read recorded a value, with its age.

Scope boundary: phase 3 (advancing traffic, pausing, rolling back, retiring) is out of this file. Where a phase 1 or 2 story stops short of phase 3, the story says so in one line.

---

## 1. People

| Person | Job | What they need from migration support | Evidence |
|---|---|---|---|
| Migration lead | Runs the migration day to day and answers for it. Reads the first screen first. | One sentence on status, one number, at most three items that need a decision, and the evidence behind each. | design §1; UX §1, §4, §11. The first screen budget in UX §"Draft simplicity budget" was set for this person. |
| Engineer building the new system | Builds the new system on Akka, writes the parity fixtures and baseline, and runs `akka specify` commands. | The capability split with its routes, the fixtures and replay results, and a way to record a stage change. | spec §1b (replay prints results and stores nothing, G5); prod §4.1 (Scientist stores each mismatch with its context). |
| Executive sponsor | Reads the top line of the same screen. Does not run the migration. | Whether the migration is moving, whether a person must act, and a finish range with its reason. | design §1; UX §11 (one view serves the operator and the executive). |
| Approver | Approves a migration step, a stage change or a release gate, and accepts a named risk. | The decision, the evidence it rests on, and a record of who decided. Approval given outside the tool is not recorded. | plan-AI §4 (acceptance and override); prod §6 (approval needs the same permission as the transition); mig/research/5-rollback.md §2.12 (two approvers for rollback with writes, proposal). |
| Customer operations | Owns the old system, its database grants, its traffic in front of the old system, freeze windows, backups and final decommission. Often the only party that can read the edge. | Clear requests for what they must confirm, each with an owner and an expiry, and no request that Specify cannot explain. | mig/research/_brief.md (three levels of control); mig/study.html §3; mig/research/5-rollback.md §6. |

---

## 2. Stories

Each story lists the screen it lives on (design section and mock number), what it reads or records, whether Specify records that today, and the backlog item that supplies it. A story marked **Not in design.md yet** comes from research the design omitted.

### 2.1 Phase 1: migration planning

Phase 1 stories are grouped by journey: discovery, the capability split, the choice per stage, the check, signals, readiness and deferral, and then release planning.

#### Discovery inputs

**P1-01. Discovery facts the plan rests on**
As the migration lead, I want the plan to start from facts that Discover already recorded, and to see which facts are missing, so that the choices rest on evidence and not on the agent's reading.
1. The Plan station lists each fact the migration step needs, its source (probe, code analysis, record or attestation), and its age.
2. A fact with no source reads "No source" and names what would give one (a probe to run, a read to grant, or a person to attest).
3. The agent runs the migration probes Discover lacks (old side mirrors traffic, change capture enabled, log retention) before proposing any choice.
4. A dependency the agent proposes from the model alone is labelled "suggested by the agent, not measured".

- Screen: Plan station, migration step part 1 (design §4.0p). Mock 10 shows the Facts row.
- Reads: Discover findings, probe results, attestations. Records: each fact with its source.
- Specify records this today: Partly. Discover findings and probes exist (spec §1a). Probe results from `akka specify fixtures replay` are not stored (spec G5).
- Backlog: M-42 (parity record), M-40 (readiness probe kind), M-69 (strategy record). Discover facts: existing.
- Grounding: plan-AI §2.7 (model-drawn dependencies miss reflection and SQL coupling; the AWS practitioner example found 4 of 34 edges crossing a boundary, an opinion piece); plan-AI §5 (take: dependencies from facts; avoid: model-drawn graph presented as fact).

**P1-01a. What is moving: the migration's boundary**
As the migration lead, I want the first step to fix what leaves the old system, what replaces it and what stays, so that every later step works inside one agreed boundary.
1. Step 1 fixes the migration's boundary: what leaves the old system, what replaces it, and what stays. Every later step works inside it.
2. The From card shows only facts Discover measured: the old system's name as the customer calls it, its routes counted by protocol, its data stores and table count, and its peak load. Each line shows its source and age. A missing fact reads "No source" and names the probe, read or person that would give one.
3. The To card shows the target as specified: the Akka service or services the idea builds and the station they have reached. It is labelled with the specification and its date, never "Measured".
4. "Stays where it is" is a decision: the agent proposes it from Discover's findings and the idea's scope, and the person confirms it, recorded with name and date. It is never shown as a measured fact.
5. The person accepts one scope sentence: "Move [what] from [old system] to [new system]; [what stays] stays." Ship and the review step repeat this sentence.
6. When Discover has not run, step 1 does not guess: it offers to run Discover's probes, or lets the person attest the facts, marked "Attested by" with name and date.

- Screen: Plan station, migration plan step 1, What are you moving? (mocks p1-01, p1-02 and p1-03); repeated on step 8, Review and approve, and Ship › Strategy.
- Reads: Discover findings and probe results, the idea specification, attestations. Records: the boundary (from, to, what stays), the scope sentence, who confirmed what stays and when.

**P1-02. Questions that only a person can answer**
As the migration lead, I want the agent to ask only the questions the facts cannot answer, and to record who answered each, so that the plan records the business decisions.
1. The agent asks each question that the facts in P1-01 do not settle, and asks no question the facts answer.
2. Each question names the decision it feeds (downtime allowed, deadline, risk accepted, what operations can do).
3. Each answer records the person who gave it and the date.
4. An unanswered question leaves the parts that depend on it "not yet defined".

- Screen: Plan station, part 2 (design §4.0p). Mock 10 shows "Questions: Approved" with its answer text.
- Records: question, answer, answerer, date. Specify records this today: No. Gate approvals record a version, not an answer.
- Backlog: M-69 (plan record fields), new plan record. Not in backlog as a single item: flagged as a gap in §4 Q6.
- Grounding: plan-AI §1 (Azure asks for business priority, criticality and environment tags, which are the answers only a person gives); plan-AI §3 table row "Questions only a person answers".

**P1-03. Propose a capability split from coupling, ordered by stated rules**
As the migration lead, I want the agent to propose the capability split from the route-to-table coupling and to order the capabilities by stated rules, so that each capability's position has a reason.
1. The proposal lists each capability with its routes (count and first route) and the tables it reads and writes.
2. Two routes that write the same table appear in one capability unless the table is separated first.
3. Each position in the order names the rule that set it, applied in priority: risk, then value, then dependency.
4. A capability with no rollback path is not placed before one that has a rollback path.

- Screen: Plan station, part 3 (design §4.0p). Mock 10 shows "Capabilities: Approved" with the order text.
- Reads: route list, table coupling from discovery. Records: split, order, rule per position.
- Specify records this today: No. The plan has delivery phases with rollback text (spec §1a, plan.md), not capabilities.
- Backlog: M-69 (capability record), M-23 (ordering record with coupling check), M-24 (edges from call and data logs, Later).
- Grounding: mig/research/1-replacement-strategy.md §3 (slicing: seams, shared databases, transaction boundaries) and §4 (ordering rules: a slice that writes a shared dataset goes with its writers; a slice with no rollback path does not go first); plan-AI §2.4 (risk-based ordering as a documented heuristic, not a measured outcome).

**P1-04. Merge, split or reorder a capability with a recorded reason**
As the migration lead, I want to merge, split or reorder the proposed capabilities, so that the split matches what the business can release.
1. The lead can merge two capabilities, split one, or move one in the order.
2. A reorder records its reason as text.
3. A split or merge that leaves a shared table across two capabilities shows a coupling warning, and the warning stays until the lead accepts it with a reason.
4. Approved capabilities are not changed by a re-draft (see P1-10).

- Screen: Plan station, part 3. Mock 10.
- Records: the edit, its reason, its author, its time.
- Specify records this today: No.
- Backlog: M-23 (coupling check), M-69.
- Grounding: plan-AI §3 (Azure: a person merges, splits or reorders; reorder records its reason); design §4.0p part 3.

#### Choice per stage

**P1-05. Choose an approach per stage from the options the rules allow**
As the migration lead, I want to see each stage's allowed approaches as a comparison, with the trade-off named, and to choose one, so that the choice is made with its alternatives in view.
1. For each of the six stages (replacement, traffic, data, proof, rollback, retirement), the view lists the approaches the decision rules allow, with the approaches they rule out and the reason.
2. Each approach shows what it needs and its trade-off.
3. No approach appears as the only recommendation. The view always shows at least the approaches that remain allowed.
4. Choosing records the facts it rested on and the person who chose.

- Screen: Plan station, part 4 (design §4.0p). Mock 10 (Data stage: four approaches, one chosen, one ruled out with its reason).
- Reads: facts from P1-01, decision rules from the playbook. Records: choice, facts, chooser, time.
- Specify records this today: No.
- Backlog: M-69 (strategy record), M-72 (alternatives gate for big bang, Next).
- Grounding: mig/study.html §4.0 (six stages with their approach lists); mig/research/1-replacement-strategy.md §2.1 (TSB: the big-bang choice was not weighed against alternatives); plan-AI §5 (avoid a single recommended answer).

**P1-06. Each choice lists what it needs, and how each need is known**
As the migration lead, I want each chosen approach to show its needs and the source of each need, so that I can see which needs are not yet met.
1. Each need shows its state: Ready, or Not ready.
2. Each need shows its source: Measured by Specify, Measured by the Akka platform, Measured from the customer's system, Attested (with who, date and expiry), or No source.
3. A need with no source says what would give it one.
4. The coverage line counts the needs by source.

- Screen: Plan station, part 4 and part 6 (design §4.0, §4.0a). Mock 10 ("Needs of the chosen approach, each with its source"), mock 09 (coverage line).
- Reads: prerequisites of each approach from the readiness catalogue (mig study §2.3, RC-01 to RC-54). Records: none beyond the choice.
- Specify records this today: No. Exit conditions and sign-offs exist; their age and maximum age do not (design §3).
- Backlog: M-03 (readiness catalogue), M-43 (attestation with expiry), M-40 (probe kind).
- Grounding: UX §7 and §12 (unknown is not zero); prod Gap 1 (a green result shows its age); mig/study.html §2.3 (RC catalogue, each check with a maximum age).

**P1-07. Check that the chosen approaches fit together**
As the migration lead, I want the plan to show each conflict between chosen approaches in plain words, so that I can resolve each one before approval.
1. The check runs over the six choices and lists each conflict with the two stages involved.
2. Conflicts include: canary needs a router; a fenced drain needs reverse sync; big bang rules out canary; a bulk copy with a freeze rules out dual write on the same capability.
3. Each conflict has a resolution the lead chooses: change one choice, or accept the conflict with a reason.
4. The estimate waits until no conflict is open.

- Screen: Plan station, part 5 (design §4.0p). Mock 10 (Fit row: "One conflict: fenced drain needs reverse sync on the data path").
- Reads: the choices and the compatibility rules. Records: conflicts, resolutions, reasons.
- Specify records this today: No.
- Backlog: none in the 102 items covers a compatibility matrix. plan-AI §2.2 records the gap ("no source describes compatibility matrices"). Flagged in §4 Q5.
- Grounding: plan-AI §2.2 (no product documents a compatibility matrix; Azure's CP-SAT reports unsatisfiable conditions rather than hiding them); mig/study.html §2.2.1 (rollback track and data track ordering).

**P1-08. Turn the signals each choice needs into asks to named owners**
As an engineer, I want the agent to draft the asks for each missing signal, each to a named owner, so that the owners know what to provide.
1. Each ask names the signal, its owner, what it must show, and the date it is needed by.
2. Asks go to Core operations for customer-side signals (edge, grants, change capture) and to the migration lead for internal ones.
3. The lead sends each ask. The tool does not send it.
4. An ask whose signal is later measured closes.

- Screen: Plan station, part 6 (design §4.0p). Mock 01 shows the same owners ("Core operations").
- Reads: readiness catalogue, owner per signal. Records: ask, owner, status.
- Specify records this today: No.
- Backlog: M-40 (probe), M-03 (catalogue).
- Grounding: mig/research/3-data-movement.md §4 (each prerequisite has an owner and a detection method); mig/research/_brief.md (customer operations owns the old side).

**P1-09. Accept, reject or annotate each proposed risk from the pre-mortem**
As the approver, I want each risk the agent proposes to be marked as a proposed risk until I accept it, so that AI-written risks are not taken as evidence.
1. The pre-mortem lists failure modes per stage, each with the detection signal and the rollback it names.
2. Each risk carries the label "Proposed risk, not evidence" until a person accepts it.
3. The approver accepts, rejects or annotates each risk, and the choice is recorded with the approver and the time.
4. A risk with no detection signal cannot be accepted.

- Screen: Plan station, part 7 (design §4.0p). Mock 10 (row "7. Pre-mortem", label "Proposed risk, not evidence").
- Reads: the stage choices and the playbook's failure cases. Records: risk, decision, approver, time.
- Specify records this today: No.
- Backlog: none directly. Flagged in §4 Q4.
- Grounding: plan-AI §2.3 (no public source supports AI pre-mortems for software releases); plan-AI §5 avoid "presenting AI-written pre-mortems as evidence".

**P1-10. Re-draft without overwriting approved parts**
As the migration lead, I want a re-draft to propose changes beside my approved parts, and to tell me how many approved parts a reset would replace, so that approved decisions are not lost.
1. A re-draft changes no approved or edited part.
2. A re-draft shows each proposed change beside the part it would change.
3. Before a reset runs, the tool states the number of approved parts the reset would replace, and the reset needs a confirmation.
4. A part whose facts changed after approval becomes Stale, and is not edited silently.

- Screen: Plan station, all parts (design §4.0p rules). Mock 10 shows part states (Approved, Proposed, Not yet defined).
- Reads: part states. Records: each draft, each reset, each stale marking.
- Specify records this today: No.
- Backlog: M-69. Stale marking depends on M-04 (evidence record).
- Grounding: plan-AI §2 (Azure Regenerate overwrites edits, documented as a pitfall); plan-AI §6 (a changed fact marks the affected items stale).

**P1-11. Four part states, shown on each part**
As the migration lead, I want each part of the migration step to show one of four states, so that I know what is decided and what is not.
1. Every part shows one state: Not yet defined, Proposed, Approved, or Stale.
2. Approving a part starts nothing. The part's label says so.
3. The migration step shows the resume point: the first part not yet approved.

- Screen: Plan station, migration step table (design §4.0p). Mock 10 (state column).
- Reads: part state. Records: state changes with who and when.
- Specify records this today: No.
- Backlog: M-69.
- Grounding: plan-AI §6 (resume point is the first item not complete); design §4.0p.

**P1-12. Defer the strategy and build first**
As the migration lead, I want to defer the migration step, build the idea, and return to the Plan station later, so that the build can start before the migration is decided.
1. An idea with no migration step reaches Build and Ship without stages.
2. Ship's Strategy tab says: "No migration strategy yet. It is defined in the Plan station when you are ready." (mock 13).
3. Returning to the Plan station runs the step against the system as built. The capability split reads the new system's components as well as the old routes.
4. The cutover-plan gate cannot pass while a migration part is not yet defined.

- Screen: Plan station, and Ship Strategy tab (design §4.0p deferral). Mock 13.
- Reads: build output, system components. Records: deferral and resumption, with who and when.
- Specify records this today: Partly. The cutover-plan gate exists (spec §1b); the deferral rule does not.
- Backlog: M-75 (cutover gate requires route flip and runbook link), M-74 (plan phases).
- Grounding: plan-AI §6 (rolling-wave precedent; Azure keeps committed waves fixed through regeneration); design decision 9.

**P1-13. An estimate as a range, with its basis**
As the executive sponsor, I want the estimate as a range with its reason, and no figure where the data is missing, so that I do not read a single finish date as a commitment.
1. The estimate shows a range, the data it used, and its assumptions.
2. Where a needed input is missing, the estimate shows the gap and gives no figure.
3. The estimate waits until the chosen approaches have no open conflict (P1-07).

- Screen: Plan station, estimate (design §4.1). Mock 01 ("5 to 8 weeks", with its reason).
- Reads: parity window, parallelism, number of capabilities. Records: basis, assumptions.
- Specify records this today: No. Estimates are not computed.
- Backlog: none. Proposal: range method is a Specify proposal (plan-AI §2.5, "no source supports a range method").
- Grounding: UX §8 (a single finish date is rejected; ranges with a reason); prod Gap 6 (estimates as ranges); plan-AI §5 avoid "precise figures without a stated basis".

**P1-14. Measured baseline of the old system, with method, source and date**
As an engineer, I want the baseline of the old system to show its method, source and date, so that a baseline measured once is not read as current.
1. Each baseline value shows its method, its source, and its measurement date.
2. A baseline with no date reads "measured once, date not recorded".
3. A baseline older than its maximum age reads as stale.

- Screen: Plan station, baseline (design §4.1). Mock 01 (baseline block).
- Reads: baseline rows from the plan (`schemas.ts:564`). Records: measurement date (new).
- Specify records this today: Partly. Values and method exist; the date does not (spec G7).
- Backlog: no single item; the date belongs to the baseline record (spec G7). Flagged in §4 Q9.
- Grounding: spec §1a and §3 (G2, G7); mig/study.html §2.3 (readiness catalogue has maximum ages).

**P1-15. Rollback and retirement stated in the plan before they are needed**
As the migration lead, I want each capability's rollback and retirement stated as text in the plan, so that the cost of each is known before a step is taken.
1. Each capability states its rollback in one line: how callers return, what replays, and how long it takes.
2. Each capability states what retiring the old side cannot undo, as text.
3. A capability with no rollback text shows as incomplete in the plan.
4. The story creates text only. Operating the rollback is phase 3.

- Screen: Plan station, capabilities table (design §4.1); capability tray (design §4.3). Mock 01 (Rollback column), mock 04 (rollback block), mock 05 (retirement block).
- Reads: plan rollback text (`plan.md`). Records: text per capability.
- Specify records this today: Partly. Rollback text exists per phase; the console draws none of it (spec G1).
- Backlog: M-74 (plan phases for shadow, canary, drain and decommission), M-75.
- Grounding: design decision 8; UX Gap 8 (prod §8, a rollback is stated before the step); prod §2.1 (PlanetScale states its revert window beside the apply button).

**P1-16. Readiness checks for the migration, each with owner, evidence and age**
As the migration lead, I want the plan's readiness checks to show owner, evidence and age, so that I can see what blocks the start.
1. Each check shows its owner, its evidence, its result, and its age.
2. A check older than its maximum age shows as stale and counts as not ready.
3. A failing check names what clears it.
4. The status sentence counts the passing checks and names the owner of each blocking check.

- Screen: Plan station, readiness checks and status sentence (design §4.1). Mock 01.
- Reads: exit conditions, gates, sign-offs, probe results. Records: none new.
- Specify records this today: Partly. Exit conditions exist; their age and maximum age do not (spec §1b, design §3).
- Backlog: M-03, M-43 (expiry), M-22 (re-check of ready results, Next).
- Grounding: UX §9 (a not-ready verdict names each blocking item and what clears it); UX §12; prod Gap 1.

**P1-17. Approve the migration step through the existing cutover-plan gate**
As the approver, I want to approve the migration step through the existing cutover-plan gate, with the version I approved recorded, so that approval uses the path Specify already has.
1. The migration step is approved through the cutover-plan gate. Approval records the version.
2. Approval starts nothing. The approval text says so.
3. An approval given outside the tool is not recorded as approval.

- Screen: Plan station, part 8 (design §4.0p). Mock 10 (row "8. Estimate and approval", state "Not yet defined").
- Reads: gate state. Records: approval, version, approver, time.
- Specify records this today: Yes, for gate approval by version (spec §1b, `gates.go`). The migration-step link is new.
- Backlog: M-75 (cutover-plan gate requires route-flip result and runbook link, Next).
- Grounding: spec §1b (gates record kind, phase, approver and version); prod §6 (approval needs the same permission).

**P1-18. Export the approved plan for review outside Specify**
As the approver, I want the approved plan exported as Markdown and CSV, so that stakeholders can review it outside Specify.
1. The export includes each capability, its order and rule, each choice with its facts, the signals with sources, and the risks with their acceptance state.
2. The export carries the plan version and the time of export.
3. Re-importing edits is not in phase 1. An imported change is refused.

- Screen: Plan station, export control (design §4.0p). Not shown in any mock. New control.
- Reads: approved plan. Records: export event.
- Specify records this today: No.
- Backlog: none. Not in backlog as a single item.
- Grounding: plan-AI §5 take item 11 (export Markdown and CSV, re-import only fields a person may change).

#### Release planning

**P1-19. Environment path, batching and cut-off for a release**
As the migration lead, I want to define a release's environment path, the ideas it batches, the cut-off for joining, and the window and freeze, so that a release moves in order across environments.
1. The release lists its environments in order (Test, Staging, Production) and the checks each requires before it moves on.
2. The release lists the ideas it batches and the cut-off date for joining.
3. The release shows the window and any change freeze around it.
4. The release's rollback lists each idea's rollback in reverse dependency order (text only).

- Screen: Release strategy tab (design §4.4a). Mock 11.
- Reads: idea records, environment declarations. Records: release, environment path, batch, window, freeze.
- Specify records this today: No. Environments are not records (design §3).
- Backlog: none in the 102 items. Proposal in design decision 11. Flagged in §4 Q7.
- Grounding: design §3 (Environment: "Ship steps run per organisation today; environments are not records"); mig/research/_brief.md (ship tiers).

**P1-20. Releases page under Specify**
As the migration lead, I want a Releases page under Specify that lists each release with its environment, window, ideas and state, so that I see all releases in one place.
1. The page lists each release with name, environment, window, idea count and state word.
2. A release that needs attention shows its state word.
3. The status sentence counts the releases that need the lead.

- Screen: Releases list (design §4.4). Mock 06. New page under Specify in the left navigation.
- Reads: release records. Records: none on this page.
- Specify records this today: No.
- Backlog: none. Proposal, design decision 2.
- Grounding: design decision 1 (approved: two levels, Releases page under Specify).

---

### 2.2 Phase 2: migration observability (state only)

Phase 2 stories are grouped by journey: the first screen, the capability rows, stage and traffic, the capability tray, stage history, signals and their sources, the release status, and the Now page. Phase 2 shows no button that starts, approves, rolls back, retires or goes.

#### The first screen

**P2-01. Status sentence and one number on the first screen**
As the migration lead, I want one status sentence and one number at the top of the migration, so that I know in seconds whether it is moving and whether it needs me.
1. The top shows one status sentence that names the stage count and whether a person is needed.
2. The one number carries its unit: "1 needs you".
3. The sentence never hides an item that needs a person.

- Screen: Ship › Migration, top (design §4.2). Mock 02 ("Moving: 3 of 7 capabilities on the new system. One needs you today." with "1 needs you").
- Reads: capability stages and states. Records: none.
- Specify records this today: No (spec §2: stage not recorded).
- Backlog: M-01 (per-capability lifecycle, Now), M-95 (migration page, Next).
- Grounding: design decision 4; UX §11 (sentence and number; the sentence must not hide a needs-you item); UX §1 (overview first).

**P2-02. Up to three items that need the lead, each with its decision**
As the migration lead, I want up to three items that need me, each with its decision and where the decision is recorded, so that I know what to do next.
1. Each item shows the capability name, its state word, and the decision in words.
2. Each item names where the decision is recorded.
3. A fourth item is shown as "and N more", linked to the filtered list.
4. No item has a button.

- Screen: Ship › Migration, items that need the lead (design §4.2). Mock 02 ("Item that needs the lead, with its action").
- Reads: states and decisions. Records: none.
- Specify records this today: No.
- Backlog: M-01, M-03.
- Grounding: design decision 4 and decision 7; UX §5 (each needs-you item carries its action); UX §draft budget (at most three items).

**P2-03. Nothing needs you, and the next change**
As the migration lead, I want the top to say in words when nothing needs me, and to name the next change, so that I can leave the screen with confidence.
1. When no item needs the lead, the top reads "Nothing needs you" and the count reads "0 need you".
2. The top names the next change: the capability, the event, and its date.
3. The next change is a date the stage record states, not a projection.

- Screen: Ship › Migration, calm state (design §4.2, UX §4). Mock 03 ("Nothing needs you. Next change: Escrow statements reaches the end of its parity window on Monday 14 December.").
- Reads: parity window end, stage dates. Records: none.
- Specify records this today: No.
- Backlog: M-01, M-20 (row validation, Next).
- Grounding: UX §4 (default state is nothing needs you, and the view says so); UX §3 (projection is the level most often missing).

#### Capability rows

**P2-04. Capability rows in plan order, with stage, next step, waits on and age**
As the migration lead, I want one row per capability in the plan's order, with its stage, next step, what it waits on, and the age of its evidence, so that I can see every capability in one place.
1. Rows appear in the plan's order. The order does not change on its own.
2. Each row shows the stage with the current stage named, and the canary share when in Canary.
3. Each row shows the next step in plain words.
4. A blocked row shows what it waits on, the check, and the owner, in words. No arrow.
5. Each row shows the age of its evidence.

- Screen: Ship › Migration, capabilities (design §4.2). Mock 02 and mock 03.
- Reads: plan order, stage, checks. Records: none.
- Specify records this today: No.
- Backlog: M-01, M-03, M-95.
- Grounding: MGN per-server lifecycle with a next-step column (prod §1.2, Design implication 1); UX §10 (waits on as text, not arrows); design §6 (rows do not reorder).

**P2-05. A stage recorded by an `akka specify` command, shown as attested**
As the engineer, I want to record a stage change with one `akka specify` command, and to see it on the screen as attested with who ran it and when, so that a stage change has a record a person made.
1. The command records the capability, the new stage, the person, and the time.
2. The stage shows as "Attested · <person> · <date>". An attested stage with no expiry shows its date only.
3. The command refuses a stage that is not the next stage on the path. (Refusal is recorded.)
4. The screen does not show a stage that no command recorded.

- Screen: Ship › Migration, stage mark and capability tray header (design §4.2, §4.3, §7 decision 2). Mock 02 (stage marks), mock 04 (stages with planned and actual dates).
- Reads: stage record. Records: stage change, with actor, time, and reference to the evidence at that moment.
- Specify records this today: No (spec §2: stage changes are not recorded).
- Backlog: M-01 (state machine and refusals), M-04 (evidence record), M-45 (stage argument on ship, Next). The command is new (spec G8).
- Grounding: design §7 decision 2 (settled 2026-12-10); mig/study.html §2.5 (advance a transition: the approver named for that transition); spec G8.

**P2-06. Traffic share read from the platform, shown as measured beside the stage**
As the migration lead, I want the traffic share for a capability, where the Akka platform routes it, shown as measured beside the attested stage, so that the recorded stage can be checked against the traffic.
1. Where the platform routes a capability's traffic, the share appears beside the stage, with its unit ("% of callers") and its age.
2. Where the platform does not route the traffic, the share reads "Not measured: traffic does not reach Akka first for this capability".
3. The share never appears without its unit.

- Screen: Ship › Migration, stage mark and tray (design §2 decision 5, §7 decision 2). Mock 04 ("Canary 5% of callers").
- Reads: platform route weight for the capability (a read). Records: a read, not a write.
- Specify records this today: No. The platform has no weighted route (mig 0-akka-platform §3).
- Backlog: M-30 (weighted route rules at ingress, Next; Akka platform). Until it ships, the share is read from the router that Specify does not control. Flagged in §4 Q3.
- Grounding: design §2 decision 5; UX §8 (every figure names its unit); mig study §3 (traffic first decides what Specify can measure).

**P2-07. Progress as counts by stage, with no overall percentage**
As the executive sponsor, I want the progress shown as a count of capabilities in each stage, with no overall percentage, so that unlike units are not added together.
1. The progress line lists the count in each stage, for example "Retired 1 · New system 2 · Canary 1 · Shadow 2 · Not started 1".
2. No overall percentage appears on the screen.
3. The counts sum to the number of capabilities in the plan.

- Screen: Ship › Migration, progress by stage (design §4.2). Mock 03 (progress line).
- Reads: stage per capability. Records: none.
- Specify records this today: No.
- Backlog: M-01.
- Grounding: design decision 5; UX §8 (a single overall percentage built from unlike units is ruled out); prod Gap 3 (the remainder is shown with the percentage).

**P2-08. Burn-up of capabilities reaching New system, plan line and actual line**
As the migration lead, I want a burn-up chart of capabilities that reached New system, with the plan's line beside the actual line, so that a change in scope or pace is visible.
1. The chart shows the number of capabilities at New system over time, the plan's line, and the actual line.
2. The chart names its unit: "capabilities on the new system".
3. The chart appears on the Migration tab, not on the first screen.

- Screen: Ship › Migration, progress chart (design §4.2). Mock 03 (chart below the progress line).
- Reads: stage dates, plan dates. Records: none.
- Specify records this today: No.
- Backlog: M-01.
- Grounding: UX §8 (burn-up is the honest chart when scope changes; use it on the detail page, not the first screen); prod §7 (burn-up not verified in any product read).

**P2-09. Finish as a range, with its reason, or "Not estimable yet"**
As the executive sponsor, I want the finish shown as a range with its reason, or as "Not estimable yet" when no capability has finished its canary, so that a single date is not read as a promise.
1. The finish shows a range and the reason for the range.
2. Where no capability has finished Canary, the finish reads "Not estimable yet: no capability has finished Canary".
3. The finish never shows a single date.

- Screen: Ship › Migration, finish line (design §4.2). Mock 02 and 03 show the progress area; the finish line is not in a mock. New text in the mock.
- Reads: stage dates, plan estimate. Records: none.
- Specify records this today: No.
- Backlog: M-01.
- Grounding: design §6 (no single finish date); UX §8 (ranges with reason); NN/g estimate guidance in UX §8.

#### The capability tray

**P2-10. Next step, and whether it is safe to take, with the checks it rests on**
As the migration lead, I want one line that says the next step and whether it is safe to take, with each check it rests on and its age, so that I can decide without opening the evidence.
1. The line states the next step and the verdict: "Safe to take" or "Not safe to take".
2. Each check the verdict rests on is listed with its source and its age.
3. A check that is stale counts as not ready, and the verdict reads "Not safe to take" when a stale check is one it rests on.

- Screen: Capability tray (design §4.3). Mock 04 ("Next: move to 25% of callers. Safe to take: parity 99.97% over 9 of 14 days; errors at baseline.").
- Reads: parity, error rate, latency. Records: none.
- Specify records this today: No.
- Backlog: M-14 (canary analysis loop, Next), M-42 (parity record), M-82 (diff classification).
- Grounding: prod Gap 6 (what is next, and is it safe, on one line); UX §4 (an item with no action is not an alarm).

**P2-11. Parity panel: matched, mismatched and ignored counts, with the window and top mismatches**
As the engineer, I want the parity panel to show matched, mismatched and ignored counts over the window, with the old and new values side by side for the top mismatches, so that I can see where the two systems differ.
1. The panel shows matched, mismatched and ignored counts, and the window with its start and end.
2. The top mismatches show the old system's value and the new system's value side by side, with the count of each mismatch.
3. The panel shows the time of the last replay.
4. A count with no window reads "No window recorded".

- Screen: Capability tray, parity block (design §4.3). Mock 04 ("Parity, 9 of 14 days", with the mismatch table).
- Reads: stored replay results. Records: replay results per run (new).
- Specify records this today: No. `fixtures replay` prints results and stores nothing (spec §1b, G5).
- Backlog: M-42 (parity record), M-51 (held-out split, Next), M-82 (diff classification).
- Grounding: prod §4.1 (Scientist publishes match, mismatch and ignored counts and stores each mismatch with its context); prod §7 pattern "baseline next to the new value" (Design implication 10).

**P2-12. Each ignored mismatch with its reason, owner and expiry**
As the approver, I want each ignored mismatch shown with its reason, owner and expiry, so that a known difference is accepted by a named person for a stated period.
1. Each ignored mismatch shows its reason, its owner, and its expiry date.
2. An ignored mismatch with no owner or no expiry is shown as "Not accepted".
3. An expired ignored mismatch counts as a mismatch.

- Screen: Capability tray, ignored mismatches (design §4.3). Mock 04 ("Ignored mismatches" with reason and owner).
- Reads: disposition records. Records: disposition with owner and expiry (new).
- Specify records this today: No. Waivers exist (spec §1b, `waive`) without an expiry.
- Backlog: M-43 (attestation with expiry), M-52 (diff classes).
- Grounding: prod Gap 2 (ignored mismatches need a named reason, owner and expiry); prod Design implication 4.

**P2-13. Rollback text on the capability, with no button**
As the migration lead, I want the rollback text for a capability shown on its tray with no button, so that I know what a rollback costs and that Specify does not start one.
1. The tray shows the rollback text in one or two sentences, with the time it takes.
2. The tray shows no control to start a rollback.
3. The text is the text the plan stated (P1-15).

- Screen: Capability tray, rollback block (design §4.3). Mock 04 ("Rollback").
- Reads: plan rollback text. Records: none.
- Specify records this today: Partly. The text exists in the plan (spec G1).
- Backlog: M-74, M-75.
- Grounding: design decision 7 (no buttons in the first release); design §4.3 ("text only in the first release").

**P2-14. Stage history with who, when and the evidence at that moment**
As the approver, I want every stage change listed with who recorded it, when, and the evidence at that moment, so that I can answer for each change.
1. Each row shows the date, the stage change, the person, and the parity or error figure at that moment.
2. Rows are shown newest first.
3. A refused change is shown in the history with the refusal's reason.

- Screen: Capability tray, history (design §4.3). Mock 05 (history block), mock 04 (history in the tray).
- Reads: stage record with evidence at time of change. Records: stage change, refusal.
- Specify records this today: No.
- Backlog: M-01, M-04 (evidence record, Next).
- Grounding: design §2.6 (audit record) and §4.3; UX §4 (the evidence beside a decision).

**P2-15. Retirement text at New system, with the no-traffic window's progress**
As the migration lead, I want the retirement text and the no-traffic window's progress shown when a capability is at New system, so that I know what retiring would make read-only and how many days are left.
1. The block states what retiring the old side makes read-only, and that Specify cannot undo it.
2. The block shows the no-traffic window's progress as "No calls to the old routes for 7 days: 5 of 7 so far".
3. The block states "Retirement is not started from Specify in the first release."
4. The block shows no control to retire.

- Screen: Capability tray, retirement block (design §4.3). Mock 05 ("Retirement block").
- Reads: call counts on old routes (from the platform route log or the router). Records: none.
- Specify records this today: No.
- Backlog: none in the 102 items covers old-route call counts (see M-11, which reads router logs, Later). Flagged in §4 Q4.
- Grounding: design §4.3; mig 6-decommission §2.1 (a zero-traffic window proves only that the measured paths carried nothing).

**P2-16. Capability tray reached from the row**
As the migration lead, I want to open a capability from its row, and see its tray with the next step, stage, parity, rollback and history, so that I go one step down to the evidence.
1. A row opens its tray. The tray opens beside the list, and the list stays in place.
2. The tray shows the capability name, stage, state word if any, and routes count.
3. A closed tray leaves the list as it was.

- Screen: Ship › Migration, tray (design §4.3). Mock 04 ("Capability tray: Payment posting, with safety, parity, rollback and history").
- Reads: capability record. Records: none.
- Specify records this today: No.
- Backlog: M-95.
- Grounding: UX §1 (overview first, details on demand); UX §12 (keep the detail one click deep).

#### Signals and their sources

**P2-17. Every signal shows how it is known**
As the migration lead, I want every signal to show its source and its age in one muted line, so that I know whether a green result was measured or attested.
1. Each signal shows one source: Measured by Specify, Measured by the Akka platform, Measured from the customer's system (with the read granted), Attested by a person (with who and expiry), or No source.
2. Each measured signal shows its age.
3. A signal with no source shows what would give it one.

- Screen: every screen that shows a signal (design §4.0a). Mock 01 ("How it is known" column), mock 07 ("How it is known"), mock 04 ("Measured · parity replay · 12 min ago").
- Reads: source and age per signal. Records: none.
- Specify records this today: Partly. Exit conditions record a result; a source and an age do not (spec §1b).
- Backlog: M-03 (each check reports result, method, last-run time and staleness), M-40 (probe kind), M-43 (attestation expiry).
- Grounding: design §2 decision 10; prod Gap 1; UX §7.

**P2-18. A stale result shows as stale and counts as not ready**
As the migration lead, I want a result older than its maximum age to show as stale and to count as not ready, so that an old green result is never read as current.
1. A result past its maximum age shows the word "Stale" and its age.
2. A stale result counts as not ready in every count and verdict.
3. A capability with no reading shows "No reading since <time>" in grey, with the source it normally comes from.

- Screen: Ship › Migration row; Plan readiness checks (design §4.1, §6). Mock 01 ("No reading since 09:40" for Old system's change capture reachable); mock 03 (Collections notices row).
- Reads: last reading time and maximum age. Records: none.
- Specify records this today: No (design §3: age and maximum age are not recorded).
- Backlog: M-03 (stale counts as not ready), M-22 (scheduled re-check, Next).
- Grounding: design decision 6; UX §12 (unknown is not zero and not healthy); prod Gap 1.

**P2-19. An attested signal reads as not ready after its expiry**
As the customer operations lead, I want an attested signal to read as not ready after its expiry, so that a confirmation I gave earlier does not stay green after the facts change.
1. An attestation shows who gave it, the date, and its expiry date.
2. An expired attestation reads "Not ready · attestation expired <date>".
3. The attestation can be renewed only by a new attestation recorded by a person.

- Screen: Plan readiness checks; capability row "How it is known" column (design §4.0a). Mock 01 ("Attested · Operations · 4 Dec · expires Jan"); mock 07 ("Attested · Change board · 5 Dec · expires 5 Feb").
- Reads: attestation record. Records: new attestation with expiry.
- Specify records this today: Partly. Attest and signoff exist with no expiry (spec §1b; prod §8).
- Backlog: M-43 (Now).
- Grounding: prod §3 (attestation with expiry as a first-class check); mig 7-migration-control-landscape.md §3 (maximum ages).

**P2-20. A signal with no source names what would give it one**
As the engineer, I want a signal with no source to say what would give it one, so that I know which probe to declare or which read or attestation to ask for.
1. The text names the next action: "declare a probe", "grant a read", or "ask <owner> to attest".
2. The text names the owner of the action.
3. The signal counts as not ready until the source exists.

- Screen: Plan readiness checks; Ship › Migration, waits on (design §4.0a). Mock 01 ("No source · ask Core operations to attest the endpoint"); mock 12 ("2 with no source").
- Reads: the readiness catalogue's source options. Records: none.
- Specify records this today: No.
- Backlog: M-40 (probe kind), M-07 (edge, DNS, TLS and network probes, Next).
- Grounding: design §4.0 coverage line ("a signal with no source names what would give it one"); UX §9.

**P2-21. Coverage line: signals counted by source**
As the executive sponsor, I want a coverage line that counts the signals by source, so that I can see how much of the strategy is measured.
1. The line states the total number of signals and the count for each source.
2. The counts sum to the total.
3. The line links to the list of signals with no source.

- Screen: Ship › Strategy and Plan, coverage line (design §4.0). Mock 12 ("This strategy needs 23 signals: 12 measured by Specify or the platform, 5 measured through reads the customer granted, 4 attested, 2 with no source.").
- Reads: signal list with source. Records: none.
- Specify records this today: No.
- Backlog: M-03.
- Grounding: design §4.0; UX §8 (every figure names its unit).

**P2-22. Data track state for each capability**
As the migration lead, I want the data state of each capability shown beside its traffic stage, so that I can see whether the data is in sync before traffic moves.
1. Each row shows the data state: Not started, Backfilling, Catching up, In sync, or Fenced.
2. A capability at Canary or New system whose data is not in sync shows the state word "Blocked" with the data state named.
3. The data state is a second value on the row; the two values never compete for one word.

- Screen: Ship › Migration, capability rows (not in design.md yet). Mock 02 does not show a data column; mock 10 shows the chosen data approach.
- Reads: data-track state from a measured source (CDC lag, reconciliation). Records: none.
- Specify records this today: No.
- Backlog: M-02 (data-track state variable, Next), M-05 (CDC readiness detectors, Next).
- Grounding: mig/study.html §2.2.3 (data track as a parallel state variable); design §3 decision 3 (stage and state never compete on one row).

**P2-23. Reconciliation drift per run, with a blocked dataset named**
As the migration lead, I want the latest reconciliation result per capability shown with its drift rate and its run date, and a dataset with drift named as blocking the next wave, so that a data divergence is seen before traffic moves.
1. The row shows the drift rate for the latest run, with its date.
2. A dataset with drift above zero shows the state word "Blocked" and names the dataset.
3. A mismatch is re-checked once before it counts.

- Screen: Ship › Migration, capability tray (not in design.md yet). Mock 04 shows parity only.
- Reads: reconciliation run results. Records: run result (new).
- Specify records this today: No.
- Backlog: M-26 (reconciliation runner with drift and wave block, Next).
- Grounding: mig/research/3-data-movement.md §2.13 (drift rate tracked over time; re-check a mismatch before counting).

**P2-24. Rollback readiness, with the age of its evidence**
As the migration lead, I want the rollback readiness of a capability shown with the age of its evidence (for example, the last drill date and the write-path check), so that I know whether the rollback text is backed by a recent test.
1. The tray shows whether the rollback preconditions are evidenced, with the age of each.
2. A drill older than its interval reads as stale.
3. The section states it does not start a rollback.

- Screen: Capability tray, rollback block (not in design.md yet). Mock 04 shows the rollback text only.
- Reads: drill record, write-path check, backup check. Records: none in phase 2.
- Specify records this today: No.
- Backlog: M-18 (drill cadence record, Next), M-09 (backup and restore-drill readiness, Now), M-06 (old-system grant check, Next).
- Grounding: mig 5-rollback.md §3 (readiness signals for rollback, each with a maximum age); mig 5-rollback.md §2.13 (drill interval proposal: 90 days).

**P2-25. Freeze window overlapping a planned step reads as not ready**
As the customer operations lead, I want a planned stage change that overlaps a freeze window shown as not ready, so that a change into a freeze is caught before it is recorded.
1. The plan's readiness list shows the freeze check with its source (calendar read, or attestation).
2. A planned step inside a freeze window reads "Not ready · freeze window <dates>".
3. An emergency rollback is marked as one and is not blocked by the freeze (phase 3 behaviour; state only here).

- Screen: Plan readiness checks (not in design.md yet). Mock 01 does not show a freeze check.
- Reads: change calendar, or freeze attestation. Records: none.
- Specify records this today: No.
- Backlog: M-21 (freeze-window check, Next).
- Grounding: mig 7-migration-control-landscape.md §3 (freeze window does not cover the cutover time); mig 5-rollback.md §3 (freeze window row).

#### Release status

**P2-26. Go or no-go board: one row per idea, with verdict and last environment**
As the approver, I want one row per idea on the release, with its verdict, the environment it last shipped to, and its migration summary, so that I can see what blocks the release.
1. Each row shows a verdict: Ready, or the state word with the blocking check and its owner.
2. Each row shows the environment it last shipped to, and the date.
3. Each row shows its migration stage summary, for example "3 of 7 capabilities on the new system", or "None" when the idea has no migration.

- Screen: Release (design §4.5). Mock 07 ("Go or no-go board: one row per idea, with verdict, last shipped environment and migration").
- Reads: idea verdicts, environment ship records, migration summaries. Records: none.
- Specify records this today: Partly. Ship records steps and a shipped note; environments are not records (spec §1b; design §3).
- Backlog: M-95 (migration page), M-01.
- Grounding: design §4.5; prod Gap 7 (program trackers and execution views are separate; one row joins them).

**P2-27. Release checks with owner, evidence and age; no go button**
As the approver, I want the release-level checks shown with owner, evidence and age, and no button to release, so that I see what stops the go and nothing starts from here.
1. Each release check shows its owner, its evidence, its status, and its age.
2. The "Can it go" line states whether every check passes and when the window opens.
3. No control to release appears on the page.

- Screen: Release (design §4.5). Mock 07 ("Release checks with owner, evidence and age"; "Can it go").
- Reads: release checks and their sources. Records: none.
- Specify records this today: No for release checks.
- Backlog: none in the 102 items. Flagged in §4 Q7.
- Grounding: design decision 7; design §4.5 ("no go button in the first release").

**P2-28. Environment path with each environment's required checks**
As the migration lead, I want the release's environment path shown with the checks each environment requires and how each is known, so that I see which environment a release has cleared.
1. Each environment shows its required checks, each with its source and state.
2. Each environment shows the ideas that are in it.
3. A check with no source reads "No source" with the owner to ask.

- Screen: Release strategy tab (design §4.4a) and release board (design §4.5). Mock 11 ("Environment path with each environment's required checks and how each is known"); mock 07 ("Environment path with where each idea last shipped").
- Reads: environment checks and their sources. Records: none.
- Specify records this today: No.
- Backlog: none directly. Flagged in §4 Q7.
- Grounding: design §4.4a; UX §4.

**P2-29. Release list with each release's state word**
As the migration lead, I want the release list to show each release's state word when it needs attention, so that I can find the release that needs me.
1. Each row shows the name, environment, window, ideas, and state word.
2. The status sentence counts the releases that need the lead.
3. A release with no state word shows its window only.

- Screen: Releases list (design §4.4). Mock 06 ("Needs you", "Ready", "Shipped").
- Reads: release records. Records: none.
- Specify records this today: No.
- Backlog: none.
- Grounding: design §4.4.

#### Now and the first screen as a shared text

**P2-30. Now page and Needs you row carry the same text as the first screen**
As the migration lead, I want the migration and the release on the Now page to carry the same text as the first screen, so that I see one wording for one state.
1. The Now page shows one row per migration or release that needs a person.
2. The row text equals the first screen's item text.
3. The row links to the migration or release.

- Screen: Now page, Needs attention (design §4.6). Mock 08 ("Migration row, same text as the first screen"; "Release row, same text as the release page").
- Reads: the same item list as P2-02. Records: none.
- Specify records this today: No.
- Backlog: M-95.
- Grounding: design §4.6; UX §5 (one vocabulary across the console).

**P2-31. Executive reads the top line only**
As the executive sponsor, I want the top line alone to say whether the migration is moving and whether a person must act, so that I can read it without the detail.
1. The top line is one sentence and one number.
2. The top line never hides an item that needs a person.
3. The executive view is the same screen as the lead's view, not a second product.

- Screen: Ship › Migration, top (design §1, §4.2). Mock 02 and 03.
- Reads: as P2-01. Records: none.
- Specify records this today: No.
- Backlog: M-01, M-95.
- Grounding: design §1; UX §11 (one view serves the operator and the executive).

**P2-32. No control to start, approve, roll back, retire or go**
As the migration lead, I want the phase 2 screens to show no button that starts, approves, rolls back, retires or releases, and to name the decision and where it is made, so that I know phase 2 shows state only.
1. Each item that needs a person names the decision in words and the place it is made outside Specify.
2. The screens show no button for start, approve, rollback, retire or go.
3. The "Next" action names what the record will show once the decision is recorded.

- Screen: Ship › Migration, items (design decision 7). Mock 02 ("The decision is made outside Specify; Specify shows the new stage once it is recorded.").
- Reads: none. Records: none.
- Specify records this today: Not applicable.
- Backlog: M-45 (stage argument on ship) is the phase 3 path; not in phase 2.
- Grounding: design decision 7 (approved 2026-12-08); design §6 (a button in the first release is ruled out); UX §4.

---

## 3. Screens needed

Every mock is a full local console page. Each mock shows pink highlights on its new or changed parts. Each part's label reads: the part's name, a colon, and one sentence on what it does for the person (under about 25 words). The current labels in the mocks name the part only (for example "Status sentence and one number"). Each mock must change to the label text below. Story ids show which stories each part serves.

Column "Mock" gives the existing mock, or "new" where no mock exists.

### 3.1 Screen table

| Screen | Existing mock | What the mock must change |
|---|---|---|
| Ship › Plan | 01 (`01-ship-plan.png`) | Relabel every part (below). Add a freeze check row (P2-25), an age column on the readiness checks (P1-16), and a "How it is known" line per check (P2-17). Change the Strategy tab to show the Proposed state, not "chosen", until approved (see §4 Q2). |
| Ship › Migration, first screen | 02 (`02-ship-migration.png`) and 03 (`03-ship-migration-calm.png`) | Relabel every part (below). Replace the "Plan and Migration tabs" label. Add the stage line with its attested stamp (P2-05). Add the data-state column (P2-22). Add the finish line (P2-09). Keep the burn-up (P2-08). |
| Capability tray | 04 (`04-capability-tray.png`) | Relabel every part. Add the stage stamp and expiry on the next step (P2-05). Add the rollback readiness with ages (P2-24). Add reconciliation drift (P2-23). Remove any control that could start a step. |
| Retirement block | 05 (`05-capability-retire.png`) | Relabel the retirement block. Show the no-traffic window's progress with its source (P2-15). State that retiring is not started from Specify. |
| Ship › Strategy tab (read-only) | 12 (`12-ship-strategy-readonly.png`) | Relabel the version line and the stages. Change the approach column so each stage reads "Chosen" only when approved (see §4 Q2). |
| Ship › Strategy tab (none defined) | 13 (`13-ship-strategy-deferred.png`) | Relabel the message part and the "Until then" part. No other change. |
| Plan station, strategy overview | 09 (`09-plan-strategy.png`) | Relabel the step table and the status sentence. Change "6 of 6 stages chosen" to "proposed" until approved (P1-11). |
| Plan station, data stage | 10 (`10-plan-strategy-data.png`) | Relabel the data-stage parts. Change the row state "Approved" text to show who approved and when (P1-17). Add the export control (P1-18). |
| Releases list | 06 (`06-releases.png`) | Relabel the status sentence and the list. Add the "Releases" nav label note only as text, not as a "New page" tag. |
| Release board | 07 (`07-release.png`) | Relabel every part. Add the source line on each release check (P2-27). Remove any control that could go. |
| Release strategy tab | 11 (`11-release-strategy.png`) | Relabel every part. Show each environment check's source (P2-28). |
| Now page | 08 (`08-now-needs-you.png`) | Relabel the two highlighted rows. The text must match the first screen (P2-30). |
| Design page, User journeys tab | new | No mock. The former "Capabilities" tab becomes "User journeys" with the column "Journey" (design §7 decision 3). Render one mock for the rename. |
| Stage command result and history | new | No mock. A history list on the tray (P2-14) and the command's confirmation. Render one mock. |

### 3.2 Parts and their label text

Each row gives a part on a screen, its label text, and the story ids it serves.

**Ship › Plan (mock 01)**

| Part | Label text | Serves |
|---|---|---|
| Status sentence and count | Status sentence: states how many checks pass and which owners the blocking checks wait on. | P1-16 |
| Can it start | Can it start: states whether the start is possible and names each blocking check. There is no start button. | P1-16, P2-32 |
| Capabilities in order | Capabilities in order: each capability with its routes, stage path, parity window, rollback text and gate. | P1-03, P1-15 |
| Readiness checks | Readiness checks: each check with its owner, evidence, source and age. A stale check counts as not ready. | P1-16, P2-17, P2-18 |
| Baseline | Baseline of the old system: each value with its method, source and measurement date. | P1-14 |
| Estimate | Estimate as a range: the range and the data it rests on. A figure appears only where the data is complete. | P1-13 |
| Strategy tab | Strategy tab: the six stage choices with the approval state of each. Read and write happen in this station. | P1-05, P1-11 |

**Ship › Migration first screen (mocks 02 and 03)**

| Part | Label text | Serves |
|---|---|---|
| Status sentence and one number | Status sentence and count: says whether the migration is moving, and how many items need you. | P2-01, P2-31 |
| Item that needs the lead | Item that needs you: the capability, its state word, and the decision. The decision is made outside Specify. | P2-02, P2-32 |
| Nothing needs you | Nothing needs you: says so in words and names the next change with its date. | P2-03 |
| Capabilities in plan order | Capabilities in plan order: each row shows stage, next step, what it waits on, and evidence age. | P2-04, P2-06, P2-22 |
| Stage line with attested stamp | Stage: the recorded stage with who recorded it and when, shown as attested. | P2-05 |
| Traffic share | Traffic share: the share read from the Akka platform, with its unit and age, or "not measured". | P2-06 |
| Progress by stage | Progress by stage: a count of capabilities in each stage. No overall percentage is shown. | P2-07 |
| Burn-up | Burn-up: capabilities at New system over time, with the plan line beside the actual line. | P2-08 |
| Finish | Finish: a range with its reason, or "not estimable yet". | P2-09 |
| Data state column | Data state: whether each capability's data is in sync before its traffic moves. | P2-22 |

**Capability tray (mock 04)**

| Part | Label text | Serves |
|---|---|---|
| Tray header | Capability: the name, the stage, any state word, and the routes count. | P2-16 |
| Next step and safety | Next step and safety: the next step, whether it is safe to take, and the checks it rests on. | P2-10 |
| Stages, planned and actual | Stages, planned and actual: each stage with its planned and actual dates, and who recorded each change. | P2-05, P2-14 |
| Parity | Parity: matched, mismatched and ignored counts, the window, and the top mismatches with both values. | P2-11 |
| Ignored mismatches | Ignored mismatches: each with its reason, owner and expiry. An ignored mismatch with no owner is not accepted. | P2-12 |
| Reconciliation drift | Data drift: the latest reconciliation result, its date, and any dataset that blocks the next wave. | P2-23 |
| Rollback | Rollback: what a rollback costs and how long it takes. The tray has no control to start one. | P2-13, P2-24 |
| History | History: each stage change with who recorded it, when, and the evidence at that moment. | P2-14 |

**Retirement block (mock 05)**

| Part | Label text | Serves |
|---|---|---|
| Retirement | Retirement: what retiring the old side makes read-only, and that Specify cannot undo it. | P2-15 |
| No-traffic window | No-traffic window: days with no calls to the old routes, with the source of the count. | P2-15 |

**Ship › Strategy tab, read-only (mock 12)**

| Part | Label text | Serves |
|---|---|---|
| Version line | Version line: where and when the strategy was defined, and that it changes only in the Plan station. | P1-12 |
| Status sentence | Status sentence: how many stages are chosen and how many signals have no source. | P1-05, P2-21 |
| Six stages | Six stages: the approach chosen for each stage, its reason, and the other approaches considered. | P1-05 |
| Coverage line | Coverage: the number of signals by source. | P2-21 |

**Ship › No strategy (mock 13)**

| Part | Label text | Serves |
|---|---|---|
| Message | No strategy: says the migration has no strategy and names where it is defined. | P1-12 |
| Other tabs | Other tabs: say what the Plan and Migration tabs show without a strategy. | P1-12 |

**Plan station, strategy overview (mock 09)**

| Part | Label text | Serves |
|---|---|---|
| Migration step | Migration step: the eight parts, each with its state. Approving a part starts nothing. | P1-11, P1-17 |
| Status sentence | Status sentence: how many stages are proposed and how many signals have no source. | P1-05, P1-06 |
| Six stages | Six stages: each proposed approach, its reason, and the other approaches considered. | P1-05 |
| Coverage line | Coverage: the number of signals by source. | P1-06, P2-21 |

**Plan station, data stage (mock 10)**

| Part | Label text | Serves |
|---|---|---|
| Data stage | Data stage: the four approaches, the one proposed, and the choice that is not yet made. | P1-05 |
| Approaches | Approaches: what each needs and its trade-off. A ruled-out approach shows the reason. | P1-05 |
| Needs of the chosen approach | Needs of the chosen approach: each need with its source and its state. | P1-06 |
| Fit | Fit: each conflict between chosen approaches, in plain words, with the resolution still open. | P1-07 |
| Pre-mortem | Proposed risks, not evidence: each risk waits for a person to accept it. | P1-09 |
| Export | Export: the approved plan as Markdown and CSV, with its version. | P1-18 |

**Releases list (mock 06)**

| Part | Label text | Serves |
|---|---|---|
| Status sentence | Status sentence: how many releases need you, and the release that needs you most. | P1-20, P2-29 |
| Releases list | Releases list: each release with its environment, window, idea count and state word. | P1-20, P2-29 |

**Release board (mock 07)**

| Part | Label text | Serves |
|---|---|---|
| Status sentence and blocking count | Status sentence: whether the release can go, and how many ideas wait on checks. | P2-26 |
| Go or no-go board | Go or no-go board: each idea with its verdict, last shipped environment, and migration summary. | P2-26 |
| Environment path | Environment path: where each idea last shipped, and how many ideas are in each environment. | P2-28 |
| Release checks | Release checks: each check with its owner, its evidence, its state, and its age. | P2-27 |
| Can it go | Can it go: whether every check passes and when the window opens. There is no go button. | P2-27, P2-32 |

**Release strategy tab (mock 11)**

| Part | Label text | Serves |
|---|---|---|
| Environment path | Environment path: each environment with its required checks, how each is known, and its state. | P1-19, P2-28 |
| Batching rule | Batching rule: the ideas the release takes and the cut-off for joining it. | P1-19 |
| Window and freeze | Window and freeze: the go-live window and the change freeze around it. | P1-19 |
| Release rollback | Release rollback: what returns, idea by idea, if the release goes back. | P1-19, P1-15 |

**Now page (mock 08)**

| Part | Label text | Serves |
|---|---|---|
| Migration row | Migration row: the same text as the first screen, linking to the migration. | P2-30 |
| Release row | Release row: the same text as the release page, linking to the release. | P2-30 |

**Design page, User journeys (new)**

| Part | Label text | Serves |
|---|---|---|
| Tab | User journeys: lists what a user can do, one row per journey. Replaces the former Capabilities tab. | Design §7 decision 3 |
| Column | Journey: the name of the journey a row describes. Replaces the former Capability column. | Design §7 decision 3 |

**Stage command result (new)**

| Part | Label text | Serves |
|---|---|---|
| Recorded stage | Recorded stage: the stage the command wrote, with the person and time. | P2-05 |
| Refusal | Refused stage change: the stage that was not the next one on the path, and why it was refused. | P2-05, P2-14 |

---

## 4. Gaps and questions for Tyler

Tyler accepted every recommended answer below on 2026-12-10, and accepted P2-22 to P2-25 into phase 2.

1. **Default stage for a capability with no recorded stage.** Recommended answer: "Not started". A capability with no record is shown as Not started with the text "No stage recorded", and no stage is inferred from the old system.
2. **Stage wording before approval.** The mocks show "6 of 6 stages chosen" and "Chosen" on the strategy tabs before any approval. Design §4.0 says "proposed". Recommended answer: show "Proposed" until the part is Approved, then "Chosen".
3. **Traffic share when Akka does not route the traffic.** The platform has no weighted route (mig 0-akka-platform §3; M-30, Next). Recommended answer: show "Not measured" with the reason, and do not infer a share from the stage. The share appears only when the platform read exists.
4. **Old-route call counts for the retirement block (P2-15).** No backlog item supplies them. Recommended answer: add a backlog item that reads the router's last-request log per old route, and use M-11 as its base. It belongs to phase 3 and the retirement stories.
5. **Compatibility check across stages (P1-07).** No source describes a compatibility matrix, and no backlog item covers one. Recommended answer: write the conflict rules by hand, one per pair of stages, as part of the decision rules, and list each rule's source as "playbook, written by hand".
6. **Who may record a stage change, and who may approve a migration part.** Specify has no roles for these today (spec §1b). Recommended answer: reuse the approver rule already in M-19 (named approver for the transition, and the same permission as the transition), and add a role per capability as a new item in phase 2.
7. **Release checks and environments as records.** Environments are not records today (design §3; spec §1b). No backlog item creates environment or release records; design §3 proposes them. Recommended answer: add a backlog item "Release and environment records" to the migration service, Now, and make P1-19, P2-26 and P2-27 depend on it.
8. **Parity window default.** The mocks use 14 days and the design uses 14 days in its example. No source fixes the value; file 4 §3.13 gives the statistics but no window. Recommended answer: keep 14 days as the default for a capability's parity window, editable per capability, and state the default on the screen.
9. **Baseline date.** Design §4.1 and spec G7 require a measurement date for the baseline. No backlog item lists G7 by number. Recommended answer: add it to the plan's baseline record as a new item, Now, size S.
10. **Sample figures in the mocks.** Mock 05 states "418 writes ... about 2 minutes" and mock 04 states "in seconds". Route change propagation time is not measured (M-29, Now). Recommended answer: label rollback times on the screen as "estimate, not measured" until M-29 is done, and let the figure come from the runbook.
11. **Glossary claim on parity.** `glossary.ts:186-191` describes parity as a clean report over a period. The code stores nothing and has no period (spec §1b, "The glossary must be corrected or G5 and G6 must ship before the glossary's claim is shown to customers"). Recommended answer: correct the glossary text before phase 2 ships, and keep the P2-11 window line as "No window recorded" until M-42 is built.

Not in design.md yet, collected for Tyler's review: P2-22 (data state column), P2-23 (reconciliation drift), P2-24 (rollback readiness ages), P2-25 (freeze window check). Each is marked in its story. Every other story traces to a section of design.md.

---

## 5. Story counts

| Phase | Stories | Of which not in design.md yet |
|---|---|---|
| Phase 1: migration planning | 20 | 0 |
| Phase 2: migration observability | 32 | 4 (P2-22, P2-23, P2-24, P2-25) |
| Total | 52 | 4 |

Phase 3 (advancing traffic, pausing, rolling back, retiring) is out of this file. Stories P2-13, P2-15 and P2-24 state their phase 3 boundary in text.
