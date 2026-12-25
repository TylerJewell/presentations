# Migration router decisions, re-sorted

Confidential. Internal to Akka. Not for publication.

Date: 2026-12-12. Source: design section 6 (`../design.md`), D-01 to D-46, with Tyler's rulings on D-01 to D-06. New decisions come from `concepts.md`. Each decision is in one of three homes:

- **Architectural decisions for R&D (AD-xx).** Engineering choices. Written for the engineers who will own them. Decisions that are the same choice are merged.
- **Product decisions for Tyler (P-xx).** Only choices about what users see, what the product promises, packaging and pricing, disclosure, or risk the company takes on.
- **Settled.** Answered by a ruling on D-01 to D-06, or by Tyler's direction of 2026-12-10.

## Where every decision went

| Decision | Subject | New home |
|---|---|---|
| D-01 | Topology | Settled (ruling D-01) |
| D-02 | Old-side writer and fence | Settled (ruling D-02) |
| D-03 | Failure rule and availability target | Settled (ruling D-03) |
| D-04 | Protocols | Settled (ruling D-04) |
| D-05 | Phase 2 readings | Settled (ruling D-05) |
| D-06 | Phase 3 order | Settled (ruling D-06) |
| D-07 | Two-person rule | P-01 |
| D-08 | Identity of actor and approvers | AD-01 |
| D-09 | Stop path and hold authority | AD-01 |
| D-10 | Automatic rollback without new-side writes | P-02 |
| D-11 | Rollback scope: capability or cohort | AD-18 |
| D-12 | Canary unit | AD-09 |
| D-13 | Mirror in path or tap | AD-11 |
| D-14 | Shadow writes and the outbound-effect gate | AD-11 |
| D-15 | Read-your-writes across the switch | AD-09 |
| D-16 | Idempotency across the switch | AD-10 |
| D-17 | Session drain | AD-09 |
| D-18 | Unmapped requests | AD-08 |
| D-19 | Mode persistence | AD-02 |
| D-20 | Evidence location and export | AD-19 |
| D-21 | Where the controller's state lives | Settled (ruling D-02 and Tyler 2026-12-10) |
| D-22 | Reverse-sync conflict | AD-15 |
| D-23 | ID map location | AD-14 |
| D-24 | Capture ownership | AD-13 |
| D-25 | Zero-difference proof method | AD-16 |
| D-26 | Event-sourced history import | AD-17 |
| D-27 | Reverse projection | AD-17 |
| D-28 | Reverse-sync cursor | AD-02 |
| D-29 | Backfill method | AD-13 |
| D-30 | Measurement before any time figure | P-04 |
| D-31 | Source label for router readings | P-04 |
| D-32 | Platform weighted and mirrored routes | AD-12 |
| D-33 | Deployment timing | Settled (Tyler 2026-12-10) |
| D-34 | Action carrier | AD-04 |
| D-35 | Product line | P-06 |
| D-36 | Risk-scored checkpoints | P-01 |
| D-37 | Edge switch read-back | Settled (ruling D-01) |
| D-38 | Single-writer enforcement | AD-03 |
| D-39 | Router upgrades during a migration | AD-05 |
| D-40 | Freeze windows and stops | AD-06 |
| D-41 | Drill interval | AD-07 |
| D-42 | Router removal condition | AD-19 |
| D-43 | Operator of router and executor | Settled (ruling D-02 and Tyler 2026-12-10) |
| D-44 | Kafka and queue scope | Settled (ruling D-04) |
| D-45 | Stage names | P-05 |
| D-46 | Writes during a failed drain | P-03 |
| New | Protocol adapter contract and generation | AD-20 |
| New | Direct integration for readings | AD-21 |
| New | Failure rules each topology allows | AD-22 |
| New | Routers and environments | AD-23 |
| New | Executor distribution and trust | AD-24 |
| New | Disclosure of the router | P-07 |
| New | What the product promises about a generated adapter | P-08 |

Counts: 24 R&D decisions (from 27 original decisions and 5 new), 8 Tyler decisions (from 8 original decisions and 2 new), 11 settled (D-01 to D-06 and 5 that their rulings or the 2026-12-10 direction answer).

---

## Part 1. Architectural decisions for R&D

Each decision states the question, the options, the evidence, a recommendation, and what it affects. Recommendations come from design section 6 unless marked new. Citation keys are those of the design.

### AD-01. Identity, the stop path and hold authority (D-08, D-09)

**Question.** How does the router know who requested and who approved an action, and how is a stop made when Specify's console is unavailable?

**Options.** Identity: (A) text labels with no enforcement; (B) platform token subject with a permission per action, customer attestations as text; (C) a separate identity source. Stop path: (A) console only; (B) CLI and router endpoint, each with a token; (C) both, with B used during a Specify outage.

**Evidence.** No verified identity source exists for the console or the CLI (OR5 section 8). Optimize records the token subject (R0 C4). ARC's override is a CLI call against the cluster (R3 section 4). A console outage should not remove a stop (R3 Q5).

**Recommendation.** Identity B; the router refuses a forward action without a token. Stop path C. Hold authority is any holder of the migration-lead role, with no approval. A lock is lifted by the role that set it.

**Affects.** Sub-phase 3a, the approval record, failure F-28 and F-31, the two-person check (P-01).

### AD-02. Where the capability's state and the reverse-sync cursor persist (D-19, D-28)

**Question.** Where are the mode, fence, epoch and hold stored, and where is the reverse-sync cursor kept?

**Options.** Mode: (A) event-sourced entity per capability, read per request or from a short cache; (B) configuration file; (C) memory, rebuilt on restart. Cursor: (A) workflow state per capability; (B) consumer offset; (C) a router table written with the apply.

**Evidence.** The reference resets on restart (R0 C2). Akka event-sourced entities give a journal (R0 section 2.3). The workflow's persisted transition is the transaction the router already uses (R0 section 2.3). Consumer replay is stated only as at-least-once (R2 section 3.4).

**Recommendation.** Mode A, with a cache whose maximum age is a guard. Cursor A. Measure the read path's cost on the request path before 3b.

**Affects.** Failures F-04 and F-05, safety property S11, request latency.

### AD-03. Single-writer enforcement (D-38)

**Question.** How is it guaranteed that only one side, and only the current instruction, writes for a capability?

**Options.** (A) a lease in the controller's store; (B) a fencing token (the epoch) on each write, checked by the receiver; (C) both.

**Evidence.** A lease alone does not protect against a paused holder (R3 section 7.3). The legacy application does not check epochs unless changed; the grant revoke is the old-side check (ruling D-02).

**Recommendation.** C. The executor and the new side refuse a lower epoch.

**Affects.** Safety property S7, the executor's protocol (AD-24), the new side's write path.

### AD-04. Action carrier (D-34)

**Question.** How do Specify's controls reach the router?

**Options.** (A) `akka specify ship` steps only; (B) direct calls from Specify only; (C) the router's API, called by Specify after a dry run, with `ship stage` calling the same API.

**Evidence.** Ship runs declared steps after a dry run (R0 C8). Specify does not call customer systems (OR5 section 4.2).

**Recommendation.** C.

**Affects.** The read API, the CLI, the console's controls, the preview each confirmation shows.

### AD-05. Router upgrades during a migration (D-39)

**Question.** When may the router's version change while a migration is under way?

**Options.** (A) pinned until retirement; (B) any time; (C) only when no action is Executing, Unknown or Held, with the version recorded per transition.

**Evidence.** No source covers upgrades of a stateful controller (R3 section 8.3). A router change resets the drill (AD-07).

**Recommendation.** C, with A as the default for each migration. Security fixes follow C.

**Affects.** Failure F-30, the platform team's release train, drill validity.

### AD-06. Freeze windows and stops (D-40)

**Question.** What does a freeze window block?

**Options.** (A) every action; (B) advances only.

**Evidence.** The Builders' Library blocks new deployments and not recovery (R3 section 6.4).

**Recommendation.** B. An emergency rollback in a freeze is marked in the record.

**Affects.** Transitions T-01 to T-07, the release strategy (S6).

### AD-07. Drill interval (D-41)

**Question.** How old may a drill be before a forward step or a fenced rollback is refused?

**Options.** (A) 90 days, reset by any router change; (B) a value chosen in the plan.

**Evidence.** 90 days is a proposal (R0 E9). The drill record carries versions (R0 L9).

**Recommendation.** A as the default, editable in the plan, with a floor R&D sets.

**Affects.** Guards on T-03, T-06 and T-08; drill environments (AD-23).

### AD-08. Unmapped requests (D-18)

**Question.** What happens to a request whose key maps to no capability?

**Options.** (A) route to the old system and count; (B) refuse with an error and count.

**Evidence.** After cutover a default to the old system serves the side without the newest data (R0 section 5.4; R2 section 2.2). The count is the only evidence of a bypass (R1 R1).

**Recommendation.** B, with the count shown before each step and in each transition record.

**Affects.** Safety property S13, the route map, the planning probes.

### AD-09. Traffic assignment and session consistency (D-12, D-15, D-17)

**Question.** What does a canary assign to one side, how do sessions behave across a share change, and how is a caller guaranteed to read its own writes?

**Options.** Unit: request, conversation or session, cohort. Read-your-writes: no session record; a session record with the last write's position; dual reads compared before each mode change. Drain: cut sessions; finish on the starting side with a drain limit; the same with the platform's streaming cap.

**Evidence.** Request-level splitting breaks conversation consistency (R1 Q6). Optimize keeps a conversation on one arm (R1 R7). A cohort keeps a data partition on one side (R2 section 2.7). No source gives a router-level read-your-writes guarantee (R1 section 2.5a). TN3270 cannot switch mid-flow (R0 T13). The streaming cap is 60 seconds, extendable to 30 minutes (R0 T2).

**Recommendation.** Cohort for stateful capabilities, conversation for conversational ones, request only for stateless reads. A session record with the last write's position where callers read after writing; dual reads as the validation before the first canary. Finish sessions on the starting side with a drain limit per capability, capped by the streaming limit.

**Affects.** Sub-phase 3b, the cohort map, the session map, adapter design for non-HTTP protocols.

### AD-10. Idempotency across the switch (D-16)

**Question.** How is a retried write kept from applying on both sides?

**Options.** (A) each side keys its own writes; (B) the router stamps one key per client write and passes it to both.

**Evidence.** A retry across the switch can apply on both sides unless keys are shared (R1 R26). Stripe stores the first response per key for at least 24 hours (R1 section 2.5).

**Recommendation.** B, with keys kept at least as long as the comparison window.

**Affects.** Failure F-22, both systems' write paths, adapter requirements.

### AD-11. Shadow mechanism and outbound effects (D-13, D-14)

**Question.** How is traffic copied for shadow, and how are effects of shadow writes kept from reaching outside systems?

**Options.** Copy: in-path mirror in the router; out-of-path tap; both. Writes: read-only shadow; shadow writes to a shadow store; shadow writes with outbound effects suppressed at each adapter and counted.

**Evidence.** A tap cannot suppress effects or split (R1 section 2.1). Body-buffering cost is unmeasured (R0 T14). Diffy and Scientist do not suppress arbitrary effects (R1 section 2.2). The reference's suppression is unconfirmed (R0 T11).

**Recommendation.** In-path mirror for HTTP and for any protocol with an adapter; a tap only for read-only parity on protocols without an adapter. Read-only shadow first for every capability; suppressed writes with a zero-count gate before any capability with outbound effects.

**Affects.** Sub-phase 3b, failure F-17, the new system's outbound adapters, router capacity.

### AD-12. Platform weighted and mirrored routes (D-32)

**Question.** Does the request to the Akka platform for weighted and mirrored routes stay open?

**Options.** (A) keep; (B) drop; (C) keep for other uses, marked superseded for migration traffic.

**Evidence.** The router covers migration traffic; platform rules would be a second traffic path.

**Recommendation.** C.

**Affects.** Backlog M-30 and M-31, the platform roadmap.

### AD-13. Capture and backfill ownership (D-24, D-29)

**Question.** Who reads the old database's change log, and who copies the existing data?

**Options.** Capture: the router owns log readers; the router orchestrates customer tools under a contract; hybrid, with customer tools on the old side and the router owning outbox, inbox and fence on the new side. Backfill: chunked copy by the router; copy under a freeze; the vendor tool's copy job with capture from its start position.

**Evidence.** Log readers inherit version coupling (R2 section 3.3). DBLog took dedicated effort (R2 section 3.3). Its watermark method was not read beyond the abstract (R2 section 2.1).

**Recommendation.** Hybrid capture; vendor copy job for backfill. The router writes no chunked copy in the first release.

**Affects.** The capture contract, direct integration (AD-21), customer operations' workload.

### AD-14. ID map location (D-23)

**Question.** Where is the old-key to new-key mapping written?

**Options.** (A) the new entity's first event, with a reverse-lookup view; (B) a router table written in a separate step; (C) both.

**Evidence.** A second write outside the entity's transaction is the dual-write failure (R2 section 3.4). The view can be rebuilt (R0 S-18).

**Recommendation.** A, with an index check in reconciliation and a collision check by the executor where the old system allocates keys.

**Affects.** Reverse sync, the comparison, the new system's entity design.

### AD-15. Reverse-sync conflict (D-22)

**Question.** What happens when a replayed write conflicts with the old side's state?

**Options.** (A) last writer wins by timestamp; (B) resolution rules per conflict; (C) refuse and stop.

**Evidence.** Timestamps are not comparable across systems; resolution rules need before images (R2 section 3.8).

**Recommendation.** C. The drain stops and the case is recorded.

**Affects.** Failure F-10, ROLLBACK_FAILED frequency, P-03.

### AD-16. Zero-difference proof method (D-25)

**Question.** How is it proven at the fence that both sides hold the same data?

**Options.** (A) full comparison at the fence, sampled during sync; (B) continuous row validation; (C) write-path checksum; (D) sample only.

**Evidence.** Sampling cannot prove zero (R2 section 3.5). Continuous validation suspends changing rows (R2 section 3.2). A write-path checksum covers only the write path (R2 section 3.5).

**Recommendation.** A. Measure the comparison's duration per capability on the copy drill; it sets the fence's length.

**Affects.** Cutover and rollback duration, the drill, P-03's cost.

### AD-17. Event-sourced import and reverse projection (D-26, D-27)

**Question.** How does old data enter an event-sourced new system, and how does new data return to the old system's rows?

**Options.** Import: one snapshot event per entity tagged with the rule version; synthesised per-field events; replay of a complete audit log. Projection: replay events into the old side in order; project current state per entity and write the row.

**Evidence.** Change-capture events carry replication, not intent (R2 section 3.10). The old side holds rows (R2 section 3.11).

**Recommendation.** Snapshot import for every entity, audit-log replay only where the customer certifies the log complete. Projection of current state, with the list of entities whose intermediate events were not carried.

**Affects.** The new system's entity design, reverse sync, comparison rules.

### AD-18. Fenced rollback scope (D-11)

**Question.** Is a fenced rollback for a whole capability, or for one cohort within it?

**Options.** (A) whole capability; (B) per cohort.

**Evidence.** A per-cohort fence adds a second fence scope the executor and the grant must support. Grants are per table, not per cohort.

**Recommendation.** A in the first release. B only after the single-scope path has been drilled, and only where the old side can fence by cohort.

**Affects.** Sub-phase 3c, the executor, the grant model.

### AD-19. Evidence export and the removal condition (D-20, D-42)

**Question.** Where does evidence live, and what condition allows the router to be removed?

**Options.** Evidence: router store only; router store exported to the customer's archive at each transition; customer archive only. Removal: zero calls to the old endpoints for a stated period; removal when the customer retires the old side.

**Evidence.** Evidence must outlive the controller (R3 Q6). Last-caller evidence needs three sources (R0 L6). The period is a plan parameter (BL M-73).

**Recommendation.** Export at each transition, with the next transition and removal blocked until the export is acknowledged. Removal on zero calls from three sources for the stated period, written at provisioning.

**Affects.** Failure F-29, decommission (S7), customer archive integration.

### AD-20. Protocol adapter contract and how Specify writes one (new; follows ruling D-04)

**Question.** What is an adapter's contract with the router, where does it run, and how does Specify write and verify one for an unknown protocol?

**Options.** Where: (A) inside the router, loaded per migration; (B) a customer-run process beside the executor; (C) a separate platform service per adapter. Verification: (i) tests on a recorded sample with counts; (ii) (i) plus a shadow period on the adapter alone before any capability uses it.

**Evidence.** Whether an Akka service can open a raw TCP session to a customer host is unverified (Q-A; R0 section 7.1). Decoders for XWB and MLLP beyond framing are not sourced (R0 Q6). Discovery packs share decoders with adapters (R0 M-66).

**Recommendation.** Define the contract first: framing, operation name and key, write classification, comparison normaliser, handshake probe, shadow suppression rule. Answer Q-A by a test before choosing where adapters run; prefer A if raw TCP works. Verification (ii) for any written adapter. An adapter is versioned and pinned to one migration.

**Affects.** The traffic plane, Discover, the Plan station agent, P-08, scenario S4.

### AD-21. Direct integration into the old system for readings (new; follows ruling D-05)

**Question.** Through which component and which read surfaces does the router read the old system, and under which grant?

**Options.** Component: (A) the router reads directly over the network; (B) the executor performs reads and returns them; (C) the customer's capture tool reports. Surfaces: database views and catalogue tables; request logs the customer exposes; an admin API.

**Evidence.** Specify holds no old-system credential (design section 1.1). The executor already holds a narrow grant in the customer network (ruling D-02). Readings phase 2 lacks are listed in design section 4.1.

**Recommendation.** B: reads go through the executor with a separate read-only grant, so the platform still holds no old-system credential and one customer component crosses the boundary. Each reading carries the router's source label and age.

**Affects.** Phase 2 readings, last-caller evidence, the bypass count, AD-24.

### AD-22. Failure rules each topology allows (new; follows rulings D-01 and D-03)

**Question.** Which failure rules can the planner choose for a capability, given its topology and stage?

**Options.** (A) every rule always; (B) the Plan station refuses rules the topology cannot honour, for example fail toward the old system under router first with no bypass; (C) as B, with a warning instead of a refusal.

**Evidence.** Under router first no bypass exists unless the customer adds one (design section 1.3). After new-side writes, failing toward the old side serves stale data unless the fence holds (R1 Q5).

**Recommendation.** B. The plan check that choices fit together (DES decision 9) includes the failure rule.

**Affects.** The Plan station, the router's failure handling, F-01.

### AD-23. Routers and environments (new)

**Question.** When a release moves through test, staging and production, does each environment have its own router?

**Options.** (A) one router per migration per environment; (B) one router per migration, with environments as scopes inside it.

**Evidence.** Environments are not records today (DES section 3). Drills run on a copy (design T-08). The router's lifecycle is tied to one migration (Tyler 2026-12-10).

**Recommendation.** A. A non-production router is the drill environment; its removal follows its environment's end.

**Affects.** Release records, drills (AD-07), provisioning, cost (P-06).

### AD-24. Executor distribution and trust (new; follows ruling D-02)

**Question.** How is the executor delivered to the customer, kept current, and trusted by both sides?

**Options.** (A) signed binary; (B) container image; (C) both. Trust: workload identity with registered capabilities and epoch checks.

**Evidence.** The executor holds the customer's grants and is the only writer to the old system (ruling D-02). The research names no distribution model.

**Recommendation.** C, signed, with its version recorded in each transition and in drills; it accepts instructions only for capabilities the customer registered and refuses lower epochs.

**Affects.** Customer operations, the supply-chain checks, AD-03, AD-21.

---

## Part 2. Product decisions for Tyler

### P-01. Approval policy (D-07, D-36)

Which actions need one approver and which need two, and does a risk score ever change that? The research supports two distinct approvers, neither the requester, for any change of authority, and one approver for share increases; stops need none. A risk score that sets approvals would rest on inputs nobody has measured. **Recommendation:** two approvers for cutover and fenced rollback, one for shadow, share increases and resume, none for stop and hold. Show a risk score as advisory only, and adopt it to set approvals only after its inputs are measured; it can never lower the two-approver rule or the drill requirement.

### P-02. Automatic rollback without new-side writes (D-10)

Does the router ever return callers to the old system on its own? Argo and Flagger roll back by default; the migration research recommends holding and letting a person decide. A stop with no new-side writes loses no data. **Recommendation:** hold by default. Offer automatic stop as an opt-in per capability in the plan, allowed only when no new-side writes exist and a current drill exists. The router never runs a fenced rollback on its own.

### P-03. Writes during a failed drain (D-46)

If a fenced rollback fails after replay has begun, do callers get errors on writes until a person acts? Refusing on both sides keeps the two systems from diverging; letting the new side keep writing lets them diverge with a partial replay. **Recommendation:** refuse writes on both sides, and state that cost on the rollback's confirmation screen before anyone approves it ("Writes are refused on both sides if the replay fails, until a person acts").

### P-04. What the console says about measurements (D-30, D-31)

Every figure states its source. Router readings need a label, and the console currently shows times (for example "in seconds") that nobody has measured. **Recommendation:** add a sixth source label, "Measured by the migration router", with its age. Show "not yet measured" for every time and rate until a drill on the customer's workload records a value; publish no benchmark figures.

### P-05. Stage names (D-45)

The console uses "New system"; the router uses CUTOVER. **Recommendation:** "New system" in the console and CLI output, CUTOVER only inside the router and its transition records, with the mapping shown in the record view.

### P-06. Product line, packaging and pricing (D-35, new)

Is the router a Specify feature, a platform capability, or a separate product, and how is it charged? It has its own IP, lifecycle and release train, and it exists only for a migration's duration. **Recommendation:** a separate product deployed in the platform's infrastructure, sold per migration for the router's lifetime, with non-production routers (AD-23) included. The product name is chosen before any mock states it.

### P-07. Disclosure of the router (new)

The router is new IP, and nothing about it is public. Phase 3 stories, mocks and asks to other teams will describe it. **Recommendation:** keep every router document in this folder until Tyler names a disclosure date; internal asks to Akka R&D describe the router by its decisions (this document) and carry the confidential marking.

### P-08. What the product promises about a protocol adapter Specify writes (new)

Specify can write an adapter for a protocol it has never seen (ruling D-04). An adapter that misreads a write could let a write past a fence or into a shadow. **Recommendation:** a written adapter is the customer's to approve, never used before it passes its tests on a recorded sample and a shadow period, and the console states its verification counts beside it. The product promises the verification it ran, not the adapter's correctness. The grant fence does not depend on any adapter.

---

## Part 3. Settled by a ruling

| Decision | Settled by | What it answers |
|---|---|---|
| D-01 Topology | Ruling D-01 | Router first by default; edge first where the edge cannot change; recorded per capability. |
| D-02 Writer and fence | Ruling D-02 | A program the customer runs writes; grant revoke with read-back required; router second; app token optional. |
| D-03 Failure rule | Ruling D-03 | The planner chooses per capability in the Plan station, default decide by stage, and states the availability target. |
| D-04 Protocols | Ruling D-04 | Extensible; Specify can add an adapter; HTTP first, others as concepts. |
| D-05 Phase 2 readings | Ruling D-05 | Phase 2 ships with gaps; the router integrates directly into the old system for readings. |
| D-06 Phase 3 order | Ruling D-06 | 3a hold and stop, 3b forward, 3c fenced rollback; decision 7 amended first. |
| D-21 Controller location | Ruling D-02; Tyler 2026-12-10 | State in the router in the platform; the old-side writer in the customer network. |
| D-33 Deployment timing | Tyler 2026-12-10 | Provisioned when the migration starts. |
| D-37 Edge switch | Ruling D-01 | The adopted recommendation makes the edge switch a customer step with router read-back; the stage changes on the read-back. |
| D-43 Operators | Ruling D-02; Tyler 2026-12-10 | The platform team operates the router; customer operations operate the executor. |
| D-44 Kafka and queues | Ruling D-04 | Not in the first release; written as a concept for a later adapter. |
