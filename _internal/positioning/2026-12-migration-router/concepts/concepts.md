# Migration concepts across the three phases

Confidential. Internal to Akka. Not for publication.

Date: 2026-12-12. Companion page with a drawing of each concept: `concepts.html` in this folder. Scenarios: `scenarios.md`. Decisions: `decisions-rd.md`.

This document defines every concept the three phases of migration support use: planning (phase 1), observability (phase 2) and managing an active migration through the migration router (phase 3). Each concept has one section with five parts:

- **Definition.** What it is, for an intelligent reader who has not read the research.
- **Made of.** Its parts.
- **Used by.** The people or components that use it.
- **Phase.** Where it first appears.
- **Status.** What is recorded (approved in the observability design, ruled by Tyler, or present in today's code) and what is proposed.

Sources: DES is `../../2026-12-migration-observability/design.md`. Design is `../design.md`. Concept is `../concept.md`. R0 to R3 are `../research/`. Rulings are the "Ruling (Tyler, 2026-12-12)" lines on D-01 to D-06 in design section 6.

The people named in this document are roles. The **migration lead** plans and runs a migration. The **transition owner** approves forward steps. The **rollback owner** requests a fenced rollback. **Approvers** are named people who approve an action and are not its requester. **Customer operations** runs the customer's systems, including the executor. The **risk officer** reads the evidence.

---

## Group 1. The migration and its plan

### 1.1 Migration

**Definition.** A migration moves the work an old system does to a new Akka system, one part at a time, while callers keep being served. The old system keeps running until the last part has moved and its side has been retired.

**Made of.** An old system, a new system, a migration plan, a set of capabilities, and, in phase 3, one migration router.

**Used by.** The migration lead, who plans and runs it; customer operations, who run the old system; approvers.

**Phase.** 1 to 3.

**Status.** Recorded: a migration is an idea's migration step in the Plan station (DES decision 9). Proposed: the migration as the unit that owns a router (design D-33).

### 1.2 Old system and new system

**Definition.** The old system is the customer's existing software that does the work today, for example a core banking system. The new system is the set of Akka services that will do the same work. During a migration both run, and each capability is served by one of them, or by both in a comparison.

**Made of.** The old system: routes (addresses callers send requests to), programs, and tables. The new system: Akka services, entities and their journals.

**Used by.** Everyone in the migration.

**Phase.** 1 to 3.

**Status.** Recorded in the observability design.

### 1.3 Capability

**Definition.** A capability is a part of the old system that can move to the new system on its own. It is a set of the old system's routes together with the data those routes read and write, chosen so that the callers of those routes can switch from old to new without switching anything else. Example: "Payment posting" is the old core's payment-posting routes and its payment tables.

**Made of.** Routes, tables, keys, a stage, an optional state, a topology, a failure rule, an availability target, readiness checks, and in phase 3 a mode, a fence, an epoch and a transition log.

**Used by.** The migration lead plans by capability. The router enforces by capability. Approvers approve actions on one capability.

**Phase.** 1 to 3.

**Status.** Recorded: approved 2026-12-08 (DES decision 2). A table written by two capabilities forces them into one (stories P1-03). Proposed: the capability's phase 3 fields (design section 2.1).

### 1.4 Migration plan

**Definition.** The migration plan is the written answer to "how will this migration be done, and how will we know each step happened". It lists the capabilities in order, the path each will take, the checks each must pass, and the strategy for each part of the work.

**Made of.** The capability split and order; a strategy with one choice per stage of the work; per-capability exceptions; signals and their sources; a pre-mortem; an estimate as a range; and from the D-03 ruling, a failure rule and an availability target for each capability. From the D-01 ruling, each capability's topology.

**Used by.** The migration lead writes it with the agent in the Plan station. Ship shows it read-only. The router reads the parts it enforces.

**Phase.** 1.

**Status.** Recorded: authored in the Plan station with the agent, deferrable (DES decision 9). Failure rule and availability target per capability: ruled (D-03). Proposed: the router reading the plan as its configuration.

### 1.5 Migration strategy

**Definition.** The strategy states how each of six parts of the work is done: how the old system is replaced, how traffic moves, how data moves, how equivalence is proven, how a rollback works, and how the old side is retired. Each part has one chosen approach, a reason, and the approaches considered.

**Made of.** Six rows: Replacement (for example strangler by capability), Traffic (shadow then canary steps), Data (backfill plus change capture), Proof (live shadow comparison over a window), Rollback (route flip, or fenced drain with reverse sync), Retirement (read-only period then archive). Each choice lists what it needs and how each need is known.

**Used by.** The migration lead and the agent. Reviewers of the plan.

**Phase.** 1.

**Status.** Recorded in DES section 4.0. The word "stage" in the strategy's six rows names parts of the work, not the stages of a capability (section 2.1). This document calls them the strategy's parts to keep the two apart.

### 1.6 The Plan station agent

**Definition.** The agent in the Plan station drafts each part of the migration plan from the facts Discover found and from the migration playbook. The migration lead approves, changes or leaves each part. Choosing writes the plan and moves nothing.

**Made of.** Discover's facts, the playbook, the probes it runs for facts Discover lacks, and the draft it writes.

**Used by.** The migration lead.

**Phase.** 1.

**Status.** Recorded (DES section 4.0p). Proposed: the agent proposing the failure rule "decide by stage" as the default (D-03 ruling), and proposing a protocol adapter when Discover finds a protocol it has not seen (section 3.9).

### 1.7 Release

**Definition.** A release is a named set of ideas shipped together, with a window, along a path of environments. Example: "January go-live", which takes six ideas through Test, Staging and Production between 18 and 22 January.

**Made of.** A name, the ideas it batches and a cut-off for joining, an environment path, the checks each environment requires, a window, any change freeze, and a release rollback in reverse dependency order.

**Used by.** The migration lead and release managers. Approvers of a go-live.

**Phase.** 1 (strategy) and 2 (state).

**Status.** Recorded: the Releases page under Specify and a release's strategy (DES decisions 1 and 11). Proposed: release and environment records.

### 1.8 Environment

**Definition.** An environment is where a release goes: test, staging or production. The organisation declares its environments, and Specify reads them.

**Made of.** A name, its order on a release's path, and the checks it requires.

**Used by.** Release managers and the migration lead.

**Phase.** 1 and 2.

**Status.** Proposed. Environments are not records today (DES section 3). How routers relate to environments is an R&D decision (decisions-rd.md AD-23).

### 1.9 Freeze window

**Definition.** A freeze window is a period, set by the customer, during which no change moves forward. It stops advances. It does not stop a stop, a hold or a rollback.

**Made of.** A start, an end, an owner, and the capabilities or releases it covers.

**Used by.** Customer operations set it. The router refuses advances during it.

**Phase.** 1 (in the release strategy) and 3 (enforced).

**Status.** Proposed (design section 2.7, D-40).

---

## Group 2. Where a capability is, and how it is known

### 2.1 Stage

**Definition.** The stage says where a capability is on its path and names what serves its callers. The stages, in order, are Not started, Shadow, Canary (with a share), New system and Retired. A capability that returns to the old system is Rolled back and re-enters Shadow or Not started.

**Made of.** A stage name, a share when in Canary, the time it was reached, and how it is known.

**Used by.** Everyone who reads the console.

**Phase.** 2 (recorded by an attested `akka specify` command) and 3 (read from the router's mode and confirmed by read-back).

**Status.** Recorded: DES section 3.1. Proposed: in phase 3 the stage is a function of the router's mode and fence (design section 2.2). Stage names are a product decision (decisions-rd.md P-05).

### 2.2 State

**Definition.** A state appears only when a capability needs attention, and it always carries its action. The states are Needs you, Blocked, Holding and No reading. A stage and a state never compete on one row.

**Made of.** A state word, a colour, and the action or decision shown with it.

**Used by.** The migration lead, on the Migration tab, the Now page and the Needs you menu.

**Phase.** 2 and 3.

**Status.** Recorded: DES section 3.2 and decision 3.

### 2.3 Mode

**Definition.** The mode is the router's enforced setting for a capability, the value that decides where each request goes. The modes are LEGACY, SHADOW, CANARY(n), CUTOVER and ROLLBACK_FENCE. The console shows stages; the router enforces modes.

**Made of.** A mode value, a fence value beside it, an epoch, and overlays for hold, pause and lock.

**Used by.** The router. Engineers reading the transition log.

**Phase.** 3.

**Status.** Proposed (design section 2.1).

### 2.4 Readiness check

**Definition.** A readiness check is a named condition that must hold before a capability or a release moves on. It carries its evidence, its owner and its age. A check older than its maximum age reads as stale, and a stale check does not pass.

**Made of.** A condition, an owner, a source, evidence, an age and a maximum age.

**Used by.** The migration lead reads them. The router uses them as guards on transitions (design section 2.4).

**Phase.** 1 to 3.

**Status.** Recorded: exit conditions, gates and sign-offs exist; their age and maximum age are proposals (DES section 3). Every result shows its age (DES decision 6, approved).

### 2.5 Signal source and age

**Definition.** Every check, stage fact and figure says how it is known and how old it is. The sources are: measured by Specify, measured by the Akka platform, measured from the customer's system through a read the customer granted, attested by a named person with a date and an expiry, or no source yet. Phase 3 adds a reading measured by the migration router.

**Made of.** A source label, an age or an expiry, and for "no source yet" what would give it one.

**Used by.** Everyone who reads a figure. The risk officer.

**Phase.** 1 to 3.

**Status.** Recorded: five sources (DES decision 10). Proposed: a sixth label for the router (design D-31; decisions-rd.md P-04).

### 2.6 Parity

**Definition.** Parity is the result of comparing the old and new systems on the same requests. It is reported as matched, mismatched and ignored counts over a window. Each ignored mismatch has a reason, an owner and an expiry.

**Made of.** Comparisons, a window, a normalisation rule with a version, counts, and the statistical bound the plan sets (for example zero mismatches in 2,995 independent comparisons passes a 0.1 percent bound at 95 percent).

**Used by.** The migration lead and approvers, before each forward step. The router uses it as a guard.

**Phase.** 2 (stored replay results) and 3 (live shadow comparison by the router).

**Status.** Recorded as a concept in DES section 3. Proposed: storage and the router's diff store (design section 1.1).

### 2.7 Drill

**Definition.** A drill is a rehearsal of a route change or a rollback on a copy of the systems, recorded with the versions of the router, the new system and the old-side proxy. A forward step and a fenced rollback need a current drill.

**Made of.** A drill identifier, the versions tested, the result, measured times, and a date. The default interval is 90 days, reset by any router change.

**Used by.** The rollback owner runs it. The router checks it as a guard.

**Phase.** 3.

**Status.** Proposed (design T-03, T-08, D-41).

---

## Group 3. The migration router

### 3.1 Migration router

**Definition.** The migration router is infrastructure whose only purpose is to manage a migration. It carries traffic and data between the old and new systems for each capability and runs each step of the move and of any rollback. It runs in the Akka platform's infrastructure and security domain, as separate intellectual property with its own lifecycle.

**Made of.** Four planes: traffic, data, control and evidence (sections 3.3 to 3.6). A capability entity per capability, a migration controller per migration, a read API, and an archive exporter.

**Used by.** Specify sends it requests. Customer operations run its executor. The migration lead and approvers act through Specify's controls.

**Phase.** 3, with readings from phase 2 onward through direct integration (section 3.11).

**Status.** Recorded: Tyler's direction (2026-12-10). Proposed: the architecture in design section 1.

### 3.2 The router's lifecycle

**Definition.** The router exists only for the life of one migration. It is provisioned when the migration's start is approved and removed when the old system is decommissioned. Its evidence leaves it at every transition, so removal loses nothing.

**Made of.** Provisioning, preparation (edge switch, capture connected, ID map), moving (shadow, canary, cutover), any rollback, retirement readiness, and removal.

**Used by.** The platform team operates it. The migration lead sees its state.

**Phase.** 3.

**Status.** Recorded: provisioned at start and removed at decommission (Tyler, 2026-12-10). Proposed: the six steps (concept section 5.2) and the removal condition (AD-19).

### 3.3 Traffic plane

**Definition.** The traffic plane sends each request on a migrating route to the system that serves its capability's current mode: the old system, the new system, or both in shadow. It is the router's only path for callers.

**Made of.** An ingress adapter, the route map from request key to capability, the request router, the old-system proxy, the shadow dispatcher, the cohort map and the session map.

**Used by.** Callers, without knowing it. The control plane changes what it does.

**Phase.** 3.

**Status.** Proposed (design section 1.1, concept section 4).

### 3.4 Data plane

**Definition.** The data plane moves writes into the new system's authority and, during a rollback, back into the old system. It is the only path by which new-side writes reach the old system.

**Made of.** The capture contract, the customer's capture tool, the reverse-sync workflow and its cursor, the new-side outbox, the executor, the ID map, the fence state and the comparison.

**Used by.** Customer operations (capture tool and executor). The control plane.

**Phase.** 3.

**Status.** Proposed (design section 3).

### 3.5 Control plane

**Definition.** The control plane admits or refuses each change to a capability's mode, fence or hold. It checks every guard with its age, enforces approvals, and allows one action at a time per capability.

**Made of.** The capability entity (mode, fence, epoch, hold, pause, lock, data-track reading), the migration controller (the action state machine), the transition table and its guards.

**Used by.** Specify's controls call it. The router's automatic triggers call it.

**Phase.** 3.

**Status.** Proposed (design section 2).

### 3.6 Evidence plane

**Definition.** The evidence plane records every decision made on either path, with the readings it rested on and their ages, and exports each record to the customer's archive when it is written.

**Made of.** The transition log, the diff store, drill records, readings, and the archive exporter with checksum manifests.

**Used by.** The risk officer, auditors, and approvers reading why a step was allowed.

**Phase.** 3.

**Status.** Proposed (design sections 1.1 and 2.6, D-20).

### 3.7 Topology: router first or edge first

**Definition.** Topology says where a capability's traffic enters the router. Router first means the router is the entry point for the capability's routes and reaches the old system itself. Edge first means the customer's own edge (a load balancer or gateway in front of the old system) receives the traffic first and sends the capability's routes to the router. Router first is the default. Edge first is used where the customer's edge already fronts the old system and cannot change. Each capability's record states its topology.

**Made of.** A topology value per capability, the edge switch, and the read-back that proves the router receives the traffic.

**Used by.** The migration lead chooses it in the plan. Customer operations make the edge change.

**Phase.** 1 (planned) and 3 (in force).

**Status.** Recorded: ruled (D-01).

### 3.8 Edge switch

**Definition.** The edge switch is the one-time change, made by the customer, that sends a capability's routes to the router. The stage moves only after the router reads back that its own requests arrive.

**Made of.** A customer request recorded in Specify, the customer's change to DNS or a load balancer, an attestation of that change, and the router's reach probe.

**Used by.** Customer operations make it. The router confirms it.

**Phase.** 3.

**Status.** Proposed with the D-01 ruling, which adopted a customer step with read-back (design D-37).

### 3.9 Protocol adapter

**Definition.** A protocol adapter lets the router understand one kind of conversation between callers and the old system, so it can tell which capability a request belongs to, whether it is a write, and how to compare two answers. HTTP is built in. Other protocols, such as a binary RPC, HL7 over MLLP, 3270 screens or a message queue, each need an adapter.

**Made of.** A framing rule (where one message ends), a decoder that finds the operation name and key, a write classifier, a comparison normaliser, a handshake probe, a suppression rule for shadow, and a test set recorded from the old system.

**Used by.** The router's traffic plane. Specify, which can write one (section 3.10).

**Phase.** 3. First release: HTTP only.

**Status.** Recorded: protocols are extensible; the first release carries HTTP (D-04). Proposed: the adapter's parts and contract (AD-20).

### 3.10 Specify adds a protocol adapter for an unknown system

**Definition.** When Discover finds an old system that speaks a protocol no adapter covers, Specify can write a new adapter. It records traffic from the old system under the customer's grant, writes the adapter as code with tests, verifies it against the recorded traffic, and asks a person to approve it. The router loads an approved adapter for that migration only.

**Made of.** A Discover finding, a recorded sample, generated adapter code, a test run with counts (messages framed, operations named, writes classified, comparisons normalised), an approval, and a version pinned to the migration.

**Used by.** The Plan station agent proposes it. The migration lead approves it. The router runs it.

**Phase.** 1 (found and proposed) and 3 (used).

**Status.** Recorded: Specify can add a protocol for a system it has not seen (D-04). Proposed: the steps above and what the product promises about a generated adapter (P-08).

### 3.11 Direct integration into the old system for readings

**Definition.** The router reads the old system directly for the readings phase 2 and phase 3 need: request counts per old route, change-capture lag, grant state, and table counts for comparison. The reads use a read-only grant the customer gives. They do not change the old system.

**Made of.** A read grant, the read surfaces (database views, logs the customer exposes, an admin API), a schedule, and the readings with their ages.

**Used by.** The router. Specify shows the readings with the router's source label.

**Phase.** 2 (phase 2 ships with its gaps; the router fills them when present) and 3.

**Status.** Recorded: ruled (D-05). Proposed: which surfaces and through which component (AD-21).

### 3.12 Failure rule and availability target

**Definition.** The failure rule says what callers get if the router cannot serve a capability's request. "Fail toward the old system" sends them to the old system. "Fail closed" returns an error. "Decide by stage" fails toward the old system only where the old side holds the newest data and a bypass exists, and fails closed otherwise. The availability target is the share of time the capability's path must be available, stated by the planner.

**Made of.** A rule per capability, its default, an availability target, and the bypass path where one exists.

**Used by.** The migration lead chooses both in the Plan station. The agent proposes "decide by stage". The router applies the rule.

**Phase.** 1 (chosen) and 3 (applied).

**Status.** Recorded: ruled (D-03). Proposed: which rules each topology allows (AD-22).

---

## Group 4. Moving traffic

### 4.1 Route map and unmapped requests

**Definition.** The route map assigns each request key (host, path, method, or an adapter's operation name) to exactly one capability. A request whose key maps to no capability is refused with an error and counted, because a default could send it to a side that no longer holds the newest data.

**Made of.** Keys, capabilities, an unmapped count per window.

**Used by.** The traffic plane. The migration lead reads the unmapped count before each step.

**Phase.** 1 (planned) and 3 (enforced).

**Status.** Proposed (design section 3.2, D-18).

### 4.2 Shadow

**Definition.** In shadow, the old system answers every caller, and the new system receives a copy of each request. The router compares the two answers and records the result. The caller only ever sees the old system's answer, and calls the new system would make to outside systems are suppressed and counted.

**Made of.** A copy of each request with a shadow flag, a comparison, a diff store, and a suppression count that must be zero.

**Used by.** The router. The migration lead reads parity.

**Phase.** 3 (sub-phase 3b, forward actions, in the ruled order).

**Status.** Recorded as a stage (DES section 3.1). Proposed: the router's mechanism (D-13, D-14; AD-11).

### 4.3 Mirror

**Definition.** A mirror is the mechanism that copies traffic. An in-path mirror is the router itself copying each request and buffering the body. A tap copies packets out of the path, read-only, and cannot suppress effects. Shadow uses a mirror.

**Made of.** A copy point, buffering, and a load cap that sheds copies first.

**Used by.** The traffic plane.

**Phase.** 3.

**Status.** Proposed (D-13; AD-11).

### 4.4 Split and canary

**Definition.** A split sends a stated share of callers to the new system and the rest to the old system. Canary is the stage in which a split is in force. The share rises in steps (for example 5, 25, 50, 100 percent), and each step is a checkpoint with its own approval.

**Made of.** A share, a canary unit, a stable assignment, and the guards for each step.

**Used by.** The router. The transition owner approves each step.

**Phase.** 3 (sub-phase 3b).

**Status.** Recorded as a stage (DES section 3.1). Proposed: the share lives in the router, not in Akka routes (design section 8).

### 4.5 Canary unit and cohort

**Definition.** The canary unit is what a split assigns to one side: a single request, a conversation or session, or a cohort such as a tenant, a branch or an account. A cohort keeps all of one customer's data on one side.

**Made of.** A unit type per capability and a cohort map.

**Used by.** The migration lead chooses it in the plan. The router keeps each unit on its side.

**Phase.** 1 and 3.

**Status.** Proposed (D-12; AD-09).

### 4.6 Session pin and drain

**Definition.** A session that started on one side finishes there. When the share changes, open sessions stay on their starting side until they end or until a drain limit set in the plan.

**Made of.** A session map and a drain limit per capability.

**Used by.** The traffic plane.

**Phase.** 3.

**Status.** Proposed (D-17; AD-09).

### 4.7 Idempotency key

**Definition.** The router stamps one key on each client write and passes it to whichever side receives it. A retry that crosses a switch then applies once, not on both sides.

**Made of.** A key per write, a store of keys and first responses, and a retention period at least as long as the comparison window.

**Used by.** The traffic plane and both systems.

**Phase.** 3.

**Status.** Proposed (D-16; AD-10).

---

## Group 5. Moving data

### 5.1 Capture contract and capture tool

**Definition.** A capture tool, run by the customer, reads the old database's change log and delivers each change to the new system. The capture contract is the list of properties the tool must have before the router accepts it: a resumable start position, ordered changes, before images on delete, health measured at the destination, a log retention longer than the agreed outage, truncates reported as errors, and a schema freeze.

**Made of.** The tool (for example Debezium or a vendor reader) and the contract fields.

**Used by.** Customer operations run the tool. The router checks the contract.

**Phase.** 1 (chosen in the strategy) and 3 (checked).

**Status.** Proposed (design section 3.1, D-24; AD-13).

### 5.2 Backfill

**Definition.** Backfill copies the existing data for a capability into the new system before change capture keeps it current. The first release uses the capture tool's own copy job and starts capture from its recorded position.

**Made of.** A copy job, a start position, and row counts compared afterwards.

**Used by.** Customer operations.

**Phase.** 3.

**Status.** Proposed (D-29; AD-13).

### 5.3 ID map

**Definition.** The ID map links each old key to its new key. The old key is written into the new entity's first event, in the same write that creates it, and a view gives the reverse lookup.

**Made of.** The first event of each new entity and a reverse-lookup view.

**Used by.** Reverse sync, comparison and reconciliation.

**Phase.** 3.

**Status.** Proposed (design section 3.3, D-23; AD-14).

### 5.4 Reverse sync

**Definition.** Reverse sync replays writes made on the new system back into the old system, in the old system's format, so the old system can take over again in a rollback. Each replayed write is keyed so a repeat does nothing, carries an origin tag so forward capture ignores it, and is parked and reported if it fails.

**Made of.** The new-side journal as an outbox, a workflow per capability with its cursor, the executor, the ID map, parked records and a backlog count.

**Used by.** The data plane. The rollback owner reads the backlog.

**Phase.** 3 (sub-phase 3c).

**Status.** Proposed (design section 3.4).

### 5.5 Customer-run executor

**Definition.** The executor is a program the customer runs inside its own network. It is the only component that writes to the old system. It applies reverse-sync writes, revokes and restores write grants for the fence, and writes approved probes, each under the customer's own grants. The router instructs it and reads each result back. The platform holds no credential for the old system.

**Made of.** A program, the customer's grants (narrower than the application's), the list of capabilities the customer has registered, the last accepted epoch per capability, and a heartbeat.

**Used by.** Customer operations run it. The router instructs it.

**Phase.** 3.

**Status.** Recorded: ruled (D-02). Proposed: its distribution and trust model (AD-24).

### 5.6 Fence

**Definition.** A fence stops writes on one side of a capability so that only one side accepts writes at a time. On the old side the fence has three layers. The required layer revokes the application's write permission on the capability's tables and reads the permission back. The second layer is the router refusing writes on the paths it carries. The optional third layer is a token check in the old application, used only where the customer will change it. On the new side, the new service refuses writes while the fence is set, except the executor's replay.

**Made of.** A fence value (NONE, FENCING, DRAINING, ROLLBACK_FAILED), an epoch, the three old-side layers, and the new-side check.

**Used by.** The control plane sets it. The executor applies the grant layer. Customer operations see it.

**Phase.** 3.

**Status.** Recorded: grant revoke with read-back required, router second, token optional (D-02). Proposed: the fence values and sequence (design sections 2.5, 3.4, 3.5).

### 5.7 Epoch

**Definition.** The epoch is a number that goes up by one each time a fence is set. Every instruction and every new-side write carries it, and a receiver refuses a number lower than the last one it accepted. This stops a delayed or paused writer from acting on an old decision.

**Made of.** An integer per capability.

**Used by.** The router, the executor and the new side.

**Phase.** 3.

**Status.** Proposed (design section 2.9, D-38; AD-03).

### 5.8 Barrier and drain mark

**Definition.** The barrier waits, up to a timeout, for writes admitted before the fence to finish or fail. The drain mark then records the position of every entity in the capability at that moment, because Akka orders events per entity and not globally.

**Made of.** A timeout and a per-entity position vector.

**Used by.** The fence sequence.

**Phase.** 3.

**Status.** Proposed (design sections 2.5 and 3.7).

### 5.9 Comparison at the fence

**Definition.** Before authority moves, the router compares every entity of the capability on both sides at one consistency point. Zero differences are required. A sample does not pass, and unreadable or suspended rows fail.

**Made of.** A canonical form with a versioned conversion rule, a re-check after a delay, a diff list, and the result.

**Used by.** The fence sequence for cutover and for fenced rollback.

**Phase.** 3.

**Status.** Proposed (design section 3.6, D-25; AD-16).

---

## Group 6. Acting on a capability

### 6.1 Action and its states

**Definition.** Every change to a capability is one action that passes through a fixed set of states: Proposed, then Refused or AwaitingApproval, then Executing, ReadBack, and finally Succeeded, Failed or Unknown. Only one action per capability can be Executing or Unknown. Unknown blocks further actions until a read-back settles it.

**Made of.** An action kind, from and to values, a reason, an actor, an idempotency key, guards with ages, approvals, and a read-back.

**Used by.** The control plane. Specify shows the action's state.

**Phase.** 3.

**Status.** Proposed (design section 2.3).

### 6.2 Hold

**Definition.** A hold freezes a capability where it is. Traffic keeps going where it was going, and no forward step is allowed until a person resumes it with a fresh reading. A hold is set automatically on a stale reading or a breach, or by the migration lead without approval.

**Made of.** A trigger, its value and age, who set it, and the resume action.

**Used by.** The migration lead, the router's automatic triggers.

**Phase.** 3 (sub-phase 3a).

**Status.** Recorded: order ruled, hold and stop first (D-06). Proposed: the transitions T-13 and T-14.

### 6.3 Pause and lock

**Definition.** A pause is set automatically when an analysis is inconclusive or data is missing; it never passes as healthy. A lock is set by an operator during an incident and refuses every action on the capability until the same role lifts it.

**Made of.** A reason and data counts (pause); a setter, a lifter and a history (lock).

**Used by.** The router (pause). An operator with the lock role (lock).

**Phase.** 3.

**Status.** Proposed (design T-15 to T-17).

### 6.4 Stop

**Definition.** A stop returns callers to the old system when the new system has not yet accepted writes that the old system lacks. It needs no approval, only a reason, and it is allowed in every state that is not final.

**Made of.** A reason, a check that no new-side writes were served since the last reverse sync, and a read-back.

**Used by.** The migration lead or the on-call owner, from the console or, if the console is unavailable, from the CLI or the router's endpoint.

**Phase.** 3 (sub-phase 3a).

**Status.** Recorded: order ruled (D-06). Proposed: transitions T-02, T-05, T-06 and the stop path (AD-01).

### 6.5 Forward

**Definition.** A forward action moves a capability toward the new system: start shadow, raise the canary share, or cut over. Each one passes its guards and an approval by someone other than the requester. Cutover runs the fence sequence.

**Made of.** Guards (parity, errors, latency, data in sync, drill, freeze window), approvals, and for cutover the fence sequence.

**Used by.** The migration lead requests. The transition owner approves.

**Phase.** 3 (sub-phase 3b).

**Status.** Recorded: order ruled (D-06). Proposed: T-01, T-03, T-04, T-07.

### 6.6 Fenced rollback

**Definition.** A fenced rollback returns a capability to the old system after the new system has accepted writes. The router fences writes, revokes the new side's authority, waits at the barrier, replays the new writes into the old system through the executor, compares every entity with zero differences required, and only then moves callers back. If any step after replay fails, the fence stays set and writes are refused on both sides until a person acts.

**Made of.** The eight-step fence sequence (persist intent, fence, revoke, barrier, authoritative read, replay, comparison, flip), two approvals, a current drill, and the ROLLBACK_FAILED state.

**Used by.** The rollback owner requests. Two approvers approve. Customer operations' executor applies.

**Phase.** 3 (sub-phase 3c).

**Status.** Recorded: order ruled (D-06). Proposed: design section 2.5 and T-08 to T-12. Writes during a failed drain are a product decision (P-03).

### 6.7 Approvals and the two-person rule

**Definition.** An approval is a recorded decision by a named person to let one action proceed. It is given in Specify, carries the digest of what was approved, and is checked by the router, which refuses an approval whose approver is the requester. A two-person rule requires two approvers, neither the requester nor each other.

**Made of.** An approval record, approver identities from the platform token, a digest, and the rule for the action class.

**Used by.** Approvers. The router checks them.

**Phase.** 1 (plan approval) and 3 (actions).

**Status.** Recorded: approvals given outside the tool are not approvals (DES section 4.1). Proposed: the rule per action class (P-01).

### 6.8 Risk-scored checkpoint

**Definition.** A risk score, computed from measured inputs (callers in the share, entities in the capability, new-side writes served, earlier holds and rollbacks), would decide how many approvals a forward step needs. It can never lower the two-person rule on fenced rollback or the drill requirement.

**Made of.** Inputs, weights set in the plan, and the resulting approval count.

**Used by.** Approvers see it.

**Phase.** 3 (advisory first).

**Status.** Proposed (D-36; P-01).

### 6.9 Automatic trigger

**Definition.** An automatic trigger is a rule by which the router acts without a person: hold on a stale reading or a breach, pause on missing data, refuse an advance in a freeze window, keep the fence set after a failed replay. The router never fences or moves authority on its own.

**Made of.** A condition, a response and a limit.

**Used by.** The control plane.

**Phase.** 3.

**Status.** Proposed (design section 2.7). Automatic rollback without new-side writes is a product decision (P-02).

---

## Group 7. Evidence and the end of the migration

### 7.1 Transition record

**Definition.** Every transition, and every refusal, writes one append-only record: who asked, who approved, each guard with its value, source and age, the epoch before and after, the read-back, the comparison result, the drill used, and the reason.

**Made of.** The fields in design section 2.6.

**Used by.** The risk officer and auditors. Approvers reviewing history.

**Phase.** 3.

**Status.** Proposed (design section 2.6).

### 7.2 Evidence export

**Definition.** Each record is exported to the customer's archive when it is written, with a checksum manifest, and read back on a sample. The next transition waits until the export is acknowledged, so evidence never exists only inside the router.

**Made of.** An exporter, a manifest, an acknowledgement and a sampled read-back.

**Used by.** The evidence plane. Customer operations own the archive.

**Phase.** 3.

**Status.** Proposed (D-20, F-29; AD-19).

### 7.3 Last-caller evidence

**Definition.** Last-caller evidence shows that nobody still calls the old system's side of a capability. It comes from three sources: the router's own count, the old system's request log read through direct integration, and the customer's edge or network logs. The old side can be retired only after a stated period with no calls.

**Made of.** Three counts, a period set in the plan, and the time of the last request per old route.

**Used by.** The migration lead before retirement. The router before removal.

**Phase.** 2 (shown with gaps) and 3.

**Status.** Proposed (concept section 5.2; R0 L6).

### 7.4 Retirement

**Definition.** Retirement makes the old system's side of a capability read-only and then archived, under the customer's procedure. The router does not enforce it. Specify records it from the customer's attestation, in two sub-steps: old side read-only, old side archived. It cannot be undone.

**Made of.** A no-traffic window, two attested sub-steps, and the retention schedule.

**Used by.** The migration lead requests it. Customer operations perform it.

**Phase.** 2 (stated before it is needed) and 3.

**Status.** Recorded: the Retired stage (DES section 3.1). Proposed: the two sub-steps (amendment A-08).

### 7.5 Decommission and router removal

**Definition.** Decommission ends the migration. When every capability's old side is retired and last-caller evidence shows no calls for the stated period, the evidence export is verified and the router and its state are removed. The removal condition is written when the router is provisioned.

**Made of.** The removal condition, a final export verification, the customer's approval, and the removal record kept in the customer's archive.

**Used by.** The migration lead, customer operations, the platform team.

**Phase.** 3 (retirement and removal, after the last capability is retired).

**Status.** Recorded: removed at decommission (Tyler, 2026-12-10). Proposed: the condition and its sources (AD-19).

---

## Count

Seven groups and 58 concepts.
