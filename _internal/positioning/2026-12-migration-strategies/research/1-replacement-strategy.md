# Stage 1: Replacement strategy

## 1. Summary

A replacement strategy decides what is replaced, in what order, and how the old and new systems share work while the change is in progress. The main families are big bang, strangler fig by capability, phased rollout by cohort, parallel run, wrap or anti-corruption layer, federate or coexist, data-first, and branch by abstraction. Cloud "R" strategies (7 Rs at AWS, 5 or 6 Rs at Azure, rehost/replatform/refactor at Google) classify the work by how much of the application changes. They do not choose the order or the cutover method, so they sit beside the replacement strategies rather than replacing them.

The evidence favours incremental replacement for systems that cannot be stopped. The most direct failure case in the sources is TSB's 2018 migration of about five million customer records in a single weekend. The Slaughter and May review, as reported by ITPro, found that TSB never weighed the big-bang choice against alternatives. The FCA and PRA fined TSB £48.65m in December 2022. The VA's EHR program shows the cost of a long pause: after five sites went live, deployments stopped in April 2023, and about 94% of VA medical centers would still lack the new system in mid-2026 (GAO). Big bang is not always wrong. It fits a small, well-tested system with a short, reversible cutover, and a bounded, measurable rollback path.

Each strategy makes a different demand on the migration management service. Strangler and phased strategies need a lifecycle per capability and an ordering. Parallel run needs a comparison and a mismatch budget. Wrap and federate need dependency tracking, because the old system keeps running and keeps owning state. Data-first needs a data lifecycle that can run before any traffic moves. The Specify plan station needs to choose a strategy per capability rather than one per program. Today `/akka:plan` requires a cutover and a rollback for each delivery phase, but it has no per-capability strategy field (brief, section "What Specify has today").

Unverified from memory, and marked as such in the sections below: the origin of the Gartner 5 Rs, and the platform notes for MUMPS, Oracle Forms and COBOL (section 5), which rest on partial sources. The Fowler and Azure pages were read, along with eleven Thoughtworks pattern sub-articles; the remaining sources are listed in section 10.

## 2. Techniques

### 2.1 Big bang

**What it is.** The whole system is switched at one time. All data moves in one event and all users move to the new system at once. The old system is turned off after the switch.

**When to use.** A small, well-understood system with low coupling, a short and tested data migration, a quick and verified rollback, and a cutover window the business accepts. Also suitable where the old system cannot run beside the new one, for example a hardware or licence end-of-life that forces one switch.

**When not to use.** Any system with many consumers, a large data volume, a long migration, or unknown behaviour. The TSB case is the reference failure: the Slaughter and May review, as reported by ITPro, found that the board never considered whether the big-bang approach was right or what its risks were. It also found insufficient robust testing of the new platform and inadequate oversight of more than 70 suppliers.

**Preconditions.** A complete, rehearsed data migration with reconciliation counts. A tested rollback that can reverse the data direction. A freeze window. Named decision owners.

**Failure modes and signals.** Data that cannot be reconciled after the switch. Queues or batches that fail on the first business day. Support volume rising beyond capacity. A rollback that cannot restore the data it would need. TSB showed each of these in its 2018 weekend: the Bank of England page records that the data migrated but the platform failed immediately, and disruption ran until December 2018.

**Evidence that it is working.** Reconciliation of record counts and checksums at the end of the weekend. Transaction error rates within a set band for a defined period. Rehearsal results with timings. A rollback rehearsal that completes.

**Real-world examples.** TSB 2018 (failure; sources below). The Commonwealth Bank of Australia moved its SAP-based core to AWS over about 18 months and reports that it remained online to customers during the final cutover (CBA newsroom, March 2026). The CBA case is not a big bang in the strict sense. Its cutover approach is not described in enough detail in the sources read to classify it, so it is not counted as an example of either strategy.

**Where the pieces live.** New system: the data loader, reconciliation reports, the rollback path. Akka platform: the new components and their deployment, if the new system runs on Akka. Customer operations: the freeze, the data extract from the old system, the traffic switch in front of the old system.

### 2.2 Strangler fig by capability

**What it is.** The new system grows beside the old one. Capabilities move one at a time, and a facade or router sends each request to the old or the new implementation. When all capabilities have moved, the old system is removed. Martin Fowler named the pattern after strangler figs, which grow around a host tree and replace it. The Fowler article describes the approach as beginning with small additions built alongside the legacy code, then moving bits of behaviour into the new code (Fowler, StranglerFigApplication).

**Four activities.** The article attributes four high-level activities to Cartwright, Horn and Lewis, and states them as unordered: define the outcomes wanted; break the problem into smaller parts using seams; deliver those parts; change the organisation to support ongoing change.

**When to use.** A system that cannot stop, with separable business capabilities and a facade or interception point that can sit in front of it. The approach suits an estate where the team can deliver value per capability and where the old system stays in use for some time.

**When not to use.** A system with no seams and a shared database that every capability writes to, unless the data is handled first (see 2.8). A system where the new capability cannot be made to behave the same as the old one for the users who must stay on it. A short project where the cost of the facade exceeds the saving of a single switch.

**Preconditions.** A facade or router that can send each request by capability. A capability inventory with owners. An agreed definition of when the old implementation is no longer used.

**Failure modes.** The facade becomes a second monolith. Capabilities share data, so one cannot move without the other. Behaviour is copied that nobody wanted. Fowler warns that much legacy behaviour "isn't really wanted, so building it is a waste", and that replacing a serious IT system takes a long time while users wait for features (StranglerFigApplication). The old system is never switched off because it still serves a long tail of requests.

**Evidence.** Share of traffic per capability on each side. Count of requests still reaching the old system, falling over time. Parity results per capability (Stage 4). Date of last old-system call per capability.

**Real-world examples.** Fowler's article describes the pattern in general terms and cites no specific client. The Thoughtworks Patterns of Legacy Displacement hub (section 2.3) carries the same idea across several patterns. The Vista-Akka reference implementation applies it to VistA packages with a mode per package (brief).

**Where the pieces live.** New system: the capability code, its tests, its own data. Facade or router: inside the migration service's data path or in the new system's edge, depending on who runs it. Akka platform: the route and the new components, when on Akka. Customer operations: the traffic in front of the old system, if the old system is reached by a different path.

### 2.3 Patterns of Legacy Displacement (Cartwright, Horn, Lewis)

The Thoughtworks hub article (first published 20 July 2021, dated 5 March 2024) groups the patterns under four activities. The hub gives one line per pattern. Eleven sub-articles were read and are summarised in the bullets below; the other patterns are listed from the hub only.

- **Understanding the problem:** Create Town Plan, Event Storming, Identify Business Capabilities, Value Stream Map.
- **Breaking up the problem:** Extract Value Streams, Segment by Product.
- **Delivering the parts:** Canary Release, Dark Launching, Stop the World Cutover.
- **Changing the organisation:** Build as You Mean to Continue, Incremental Displacement, New Co, Protected Pilot. The hub gives the first two the same one-line summary.

The core patterns are listed separately: Critical Aggregator, Divert the Flow, Event Interception, Extract Product Lines, Feature Parity, Legacy Mimic, Revert to Source, and Transitional Architecture. Each one-line summary from the hub is restated where the technique maps to a stage in this file.

- **Extract Product Lines.** Identifies product lines, minimises the capabilities they share, and migrates one product line first, often one of moderate rather than the highest risk. Usually needs a transitional architecture and a gradual cutover. Maps to phased rollout by product (2.4) and to slicing (section 3).
- **Feature Parity.** Replicates existing functionality on a new stack. The sub-article advises against it in general: documenting current behaviour is usually badly underestimated, and the pattern tends to bring sprawling scope and effort spent on unused features. It fits highly optimised power-user interfaces and systems governed by established scientific or engineering rules. The parity checks in Stage 4 test the result. The sub-article recommends Extract Product Lines or Extract Value Streams instead.
- **Divert the Flow.** Redirects activity away from the legacy system first. The sub-article applies it to a legacy Critical Aggregator: build a new aggregator decoupled from its sources, so the legacy version can be switched off. Costs include transitional architecture, source mapping, parallel running and monitoring. This is the traffic movement of Stage 2.
- **Legacy Mimic.** The new system interacts with the legacy system so that the old system is not aware of any changes. A Service Providing Mimic wraps new functionality behind a legacy interface; a Service Consuming Mimic reaches unreplaced systems through their existing interfaces. Used when the legacy system needs the new system's events or replicated data in its existing schema. Mimics are removed when the legacy system retires; an anti-corruption layer may persist.
- **Revert to Source.** Identify the originating source of data and integrate to that. Legacy systems become the integration hub and the original source is forgotten; the pattern traces flows upstream and downstream, then integrates with the source or intercepts a copy as far upstream as possible. Suits data that passes through legacy largely unchanged. Source systems must handle the added load. Relevant to data-first (2.8).
- **Event Interception.** Intercept any updates to system state and route some of them to a new component. Seams include message brokers, API gateways, reverse proxies, client-side scripts and database triggers. Interception at the database layer is often too late, and pre-commit triggers that change write behaviour can break implicit contracts. The interceptor is transitional architecture that must be built, operated and removed. Stage 3 (data movement).
- **Transitional Architecture.** Software elements installed to ease displacement, such as diversion seams, interceptors and legacy mimics, built for coexistence and then removed. The sub-article warns that leftover components complicate later maintenance, so removal must happen. The migration service needs a removal stage for these components (S1-09).
- **Critical Aggregator.** A component that visits several source systems to gather data for decisions, such as cross-domain summaries. In legacy estates it often reads directly from subsystems (an invasive aggregator), which freezes upstream systems. Displacement is hard, so teams often keep it and use Divert the Flow or Legacy Mimic. Relevant to readiness and parity evidence views.
- **Canary Release.** Roll a change out to a subset of users, increasing the share over time. Users routed to the new system may notice a different experience. Stage 2.
- **Dark Launching.** Call the new back-end feature without using its results, to assess performance impact. It usually requires changes to existing systems. Stage 2.
- **Stop the World Cutover.** Suspend normal business while cutting over. The sub-article notes that weekend cutovers have failed when never rehearsed, that a rollback plan is needed, and that resumption can spike load. The authors favour incremental migration in smaller, lower-risk steps. This is the pattern that big bang and TSB represent.

### 2.4 Phased rollout by cohort, site, tenant or geography

**What it is.** The same new system serves a growing share of users, grouped by cohort (a user group), site (a hospital or branch), tenant (a customer account in a multi-tenant product) or geography. Each group moves in a wave. Each wave is a unit of rollback.

**When to use.** Users are grouped naturally and the groups can be moved independently. Each group can tolerate a short run on the new system.

**When not to use.** Users must share state across groups (for example, a patient who attends two sites, or a payment between two branches), unless the cross-group state is handled first. The VA program shows the cost of a rollout that stalls after a few sites: five sites live, a pause from April 2023, and a plan to resume at four Michigan facilities in mid-2026 (GAO-25-108091).

**Preconditions.** A cohort definition that is stable and can be checked automatically. Cross-cohort data handled by a bridge. A wave plan with entry and exit criteria per wave.

**Failure modes.** Cohorts diverge over time in configuration. The old and new systems hold different data for the same entity. User complaints in one cohort stop the program for all. The GAO found that VA had about 1,800 unaddressed configuration change requests in February 2025 and 14 of its 15 recommendations (across four reports, June 2020 to May 2023) still open (GAO-25-108091). The program's performance metrics lacked baselines for one of nine measures (same report).

**Evidence.** Per-wave defect and support rates against a baseline measured before the wave. User survey results per cohort. Reconciliation of cross-cohort entities.

**Real-world examples.** The VA EHR program (GAO-25-108091) is the clearest public example of a site-by-site rollout that stalled. Deployments paused after five sites. The GAO has stated that VA has not obtained an updated independent total life-cycle cost estimate, with estimates ranging from $16.1 billion (VA) to $49.8 billion (independent) (GAO-25-108091, draft under VA review as reported in the search results).

**Where the pieces live.** New system: cohort routing and the per-cohort feature set. Migration service: the wave plan, entry and exit criteria, and the pause or rollback trigger per wave. Customer operations: the user communication and the cohort list.

### 2.5 Parallel run

**What it is.** The old and new systems process the same inputs for a period. Outputs are compared, and only one set is used for real decisions until the comparison is accepted. This is common in core banking and payroll.

**When to use.** Outputs are calculable and comparable (balances, pay runs, premium calculations). The business must not accept a single wrong result. The period and the mismatch budget can be defined.

**When not to use.** Inputs cannot be duplicated (a system that changes the outside world on each call), or the comparison cannot be defined because outputs are non-deterministic. The brief notes that VistA classified 45 non-deterministic RPCs (clock, PID, scheduler), so the comparison needs a classification step before it can be read.

**Preconditions.** Both systems receive the same inputs in the same order. A comparison that normalises the known differences. A mismatch budget and a rule for what happens on a mismatch.

**Failure modes.** The comparison is too loose and passes errors. The comparison is too strict and every run fails on a benign field. The old system has side effects that the new system must not repeat. The run ends with no evidence of agreement on the cases that matter (rare and end-of-period cases).

**Evidence.** Match rate per output type, with the classified exceptions listed. Coverage of the input space (which cases were exercised). Time to clear each mismatch class.

**Real-world examples.** Oracle's parallel run guidance for its FLEXCUBE core banking implementation (Oracle documentation, read) sets the purpose as verifying that the two systems produce equal financial results. It requires postings to reach the new system first, daily callbacks by each department, daily comparison of journals and trial balances with the existing system, a parallel log reviewed daily, and verification by staff independent of the people who entered the data. It gives no fixed duration beyond including one end of month, and warns that weak checks can extend the run indefinitely. This is a vendor implementation guide, not an outcome report. No published parallel-run result for a named bank was read in this session. The CBA case did not describe a parallel run in the sources read.

**Where the pieces live.** New system: the comparison harness and the normalisation rules. Migration service: the mismatch budget and the evidence per cohort. Customer operations: the input duplication, if the old system takes inputs from a feed the team does not own.

### 2.6 Wrap, anti-corruption layer and API facade

**What it is.** The old system is kept whole and wrapped with a new interface. An anti-corruption layer, first described by Eric Evans in *Domain-Driven Design* (2003), is a facade or adapter between subsystems that do not share semantics. It translates requests between them so that the legacy model does not leak into the new system (Microsoft Azure Architecture Center, read). An API facade offers a new interface to clients and calls the old system behind it.

**When to use.** Consumers need a new interface before the old system is replaced. The old system is hard to change and must stay for a long time. The new model is clean and the old model is not.

**When not to use.** The facade becomes the only place where business logic lives, and nobody owns it. The facade is treated as permanent by default.

**Preconditions.** An owner for the translation rules. Tests that pin the translation against the old system's actual responses.

**Failure modes.** The translation drops a rule the old system applied silently. Latency adds up across layers. The facade grows until it is a second legacy system.

**Evidence.** Translation tests passing against recorded old-system responses. Latency at the facade against the old direct path. Count of rules in the facade with no owner.

**Real-world examples.** The Azure Architecture Center gives a conceptual example only: API Management for protocol concerns, Azure Functions for the mapping between a REST order model and a legacy order DTO, and Application Insights for observability. The page says the layer adds latency and an extra service to operate, should be permanent only by deliberate choice, and should hold translation logic rather than business rules or orchestration. It also notes an asynchronous variant over Service Bus, Event Grid or Event Hubs. No named customer case was read.

**Where the pieces live.** New system: the anti-corruption code and the facade routes. Migration service: the list of translated endpoints and their parity state. Customer operations: the old system's network reachability from the facade.

### 2.7 Federate and coexist

**What it is.** A new capability is built across several old systems without replacing any of them. The new system reads from or writes to the old systems through their existing interfaces. The old systems stay in place.

**When to use.** A cross-system capability (a single customer view, a consolidated report, a new channel) that the business needs before any old system is retired. Also used as a first step when the old systems cannot yet be replaced.

**When not to use.** The coexistence becomes permanent and the new capability grows its own state, which then duplicates the old systems.

**Preconditions.** Read or write interfaces on each old system. A rule for which system owns each field. Reconciliation between systems.

**Failure modes.** Two sources of truth for one field. Latency and partial failure across systems. Each old system changes its interface without notice.

**Evidence.** Field ownership map with no field owned twice. Reconciliation difference counts per day. Interface change notices received.

**Real-world examples.** Unverified from memory. The Critical Aggregator pattern in the Thoughtworks hub (section 2.3) is the closest named pattern.

**Where the pieces live.** New system: the federation layer and its reconciliation. Migration service: the field-ownership map. Customer operations: the interfaces on each old system and their change process.

### 2.8 Data-first

**What it is.** The data is moved and kept in sync before any traffic moves. Behaviour follows the data. The new system reads and writes the new data store while the old system continues, or the old system's data is copied and kept in step. Revert to Source (Thoughtworks hub) is the pattern that finds the origin of the data.

**When to use.** The data is the hardest part (large volume, many owners, long history), and the new system needs the data to exist before it can run. Also used when many capabilities share one database, because the data boundary is the seam.

**When not to use.** The data cannot be copied (licence, regulation, residency) and no sync is possible.

**Preconditions.** A data inventory and an owner per dataset. A bulk copy with a verified count. A sync (change data capture, dual write or event interception) that keeps the copy current. Stage 3 covers the mechanics.

**Failure modes.** The copy drifts from the source with no alert. Two writers update the same record. The sync lag hides a bug until cutover.

**Evidence.** Row counts and checksums per dataset, reported on a schedule. Sync lag. Count of divergent records.

**Real-world examples.** Unverified from memory in this session. The VistA reference case replays Akka-only records into the old FileMan globals on rollback (brief), which is the reverse direction of data-first.

**Where the pieces live.** New system: the loader and the sync consumer. Migration service: the reconciliation evidence and the sync lag. Customer operations: the change data capture connector or the database grants on the old system.

### 2.9 Branch by abstraction

**What it is.** A large change to a dependency is made gradually in the main code line. The steps, from Fowler's article: (1) start with the dependency that is to be replaced; (2) create an abstraction layer that captures the interaction between the client and the current supplier; (3) migrate all clients to call the supplier only through the abstraction; (4) build the new supplier behind the same abstraction and switch each client section to it, using feature flags to run the new supplier in test environments and compare it with the old one; (5) remove the old supplier, and delete the abstraction when it is no longer needed (BranchByAbstraction).

**When to use.** A library, module or internal component is replaced. The system must stay releasable throughout. Continuous delivery is kept on.

**When not to use.** The supplier cannot be swapped for only some clients, in which case the article says it must be replaced all at once. Or the dependency is a whole system with its own data, which is a strangler case, not a branch-by-abstraction case.

**Preconditions.** A dependency with a clear interface. Tests that run through the abstraction. Feature flags per client section.

**Failure modes.** The abstraction leaks the old supplier's shape. Two suppliers run together for longer than planned. The flag set grows and nobody removes it.

**Evidence.** Count of direct calls to the old supplier, falling to zero. Test coverage through the abstraction. Flag count and age.

**Real-world examples.** Fowler's article (BranchByAbstraction) describes the technique, with Hammant named as its origin in the article's history (from memory; the origin credit was not in the fetched text). Named company case studies are not in the sources read.

**Where the pieces live.** New system: the abstraction and both implementations until the old one is removed. Migration service: the flag state per client section. Akka platform: none specific.

### 2.10 Cloud migration strategies (the Rs)

Cloud Rs classify how much of an application changes when it moves to a cloud. They do not say what order to move things in, how traffic moves, or how data moves. Their role in this study is to set the expected size of the change per capability.

**AWS (7 Rs).** Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor. The search results state that AWS added Retain as the seventh R in 2017. Relocate is described as a hypervisor-level move, for example VMware workloads to VMware Cloud on AWS. Repurchase is named without a definition in the sources read. The AWS Prescriptive Guidance (large migration guide, migration strategies page) is the authority; this file did not read that page in full.

**Azure (Cloud Adoption Framework).** The framework's material lists Retire, Retain, Rehost, Replatform, Refactor, Rearchitect, Rebuild and Replace. The "5 Rs" for rationalisation and the "6 Rs" for application modernisation are variants of the same set. The framework's adoption guidance estimates, for an initial migration, that about 35% of applications are retired, 15% replaced and 50% migrated with only necessary modifications, with about 5% rearchitected or rebuilt. This is a Microsoft guidance estimate, not a measured industry figure.

**Google Cloud.** Google's material describes three migration types: Rehost (lift and shift), Replatform (lift and optimise) and Refactor (move and improve). Google's professional services team states that almost no application falls wholly into one type across all its layers. Google describes a multi-phase process of assessment, planning, migration and optimisation, and recommends migrating in waves with validation after each wave.

**How they relate.** The three vendor sets map to one another as follows. Rehost and Relocate are movements with no application code change. Replatform is the same in all three. Refactor, Rearchitect and Rebuild are the code-change end. Retire and Retain are not technical migrations and must be decided per capability before any movement. Replace and Repurchase are the case where the old capability is bought or replaced by a product, which changes the replacement strategy from strangler to a swap per capability.

**Relevance to Specify.** An R value is a property of a capability. It belongs in the capability record of the migration service and in the plan station's choice of strategy, next to the replacement pattern. It is not a stage.

## 3. Slicing a legacy estate into capabilities

Slicing decides which parts of the estate move as one unit. The sources read for this file do not give a complete method. The following is a synthesis of the Fowler and Thoughtworks material and standard practice, marked where it is from memory.

- **Seams.** Fowler notes that systems should have components that can be replaced independently, but legacy systems rarely do, so seams often must be inserted (StranglerFigApplication). A seam is a point where behaviour can be redirected without changing the caller. Candidates: a network call, a message, a stored procedure entry point, a menu or transaction code, a batch job's input file.
- **Dependency graph.** Build it from call logs, not from code reading alone. Edges that carry data are more important than edges that carry only calls. A slice with many inbound edges is expensive to move first.
- **Transaction boundaries.** A capability that spans one business transaction should move as one unit. A transaction that touches two candidate slices forces them to move together or forces a distributed-transaction pattern (unverified from memory).
- **Shared databases.** A shared table is a coupling that the slice boundary has to respect. The data-first strategy (2.8) is the usual way to separate one shared store into owned datasets. Until then, every slice that writes the table is one unit.
- **Product lines.** Thoughtworks' "Extract Product Lines" and "Segment by Product" patterns cut along business product boundaries, which often match the customer's view better than technical boundaries (Thoughtworks hub).

## 4. Ordering slices

Order by three factors. Each slice gets a score on each, and the plan records the score and its basis.

- **Risk.** Slices that are simple, well tested and low-impact go first. They prove the router, the comparison and the rollback. Slices that hold money, records of care or regulated data go later, when the mechanics are proven.
- **Value.** Slices that retire the most old cost or unblock the most new capability go earlier, subject to risk. The VA and TSB cases show that a program stalled on user concerns loses the value it was meant to produce.
- **Coupling.** Slices with few edges to other slices go early. A slice that many others depend on goes late, or with its consumers moved first.

Rules that follow from these:

- A slice that writes a shared dataset goes with every slice that writes that dataset, until the data is separated.
- A slice with no rollback path does not go first.
- A slice whose parity cannot be measured does not go first. Stage 4 defines the measurement.

The ordering is a plan, not a fixed sequence. The migration service needs to re-rank slices as evidence arrives.

## 5. How the choice differs by legacy platform

These notes are partly from memory and are marked as such. They should be checked before they are used in a customer document.

- **Mainframe and COBOL.** Batch and transaction systems with copybook data layouts and fixed-schedule jobs. Seams are usually transaction codes, message queues, or batch input files. Parallel run is common because outputs (pay runs, balances) are computed in batch and can be compared. Big bang carries high risk where batch windows are fixed (from memory; not sourced). IBM's legacy code migration page (read) states that "moving everything at once is how migrations go wrong" and recommends encapsulating the system behind a modern interface before the physical move. A search snippet from IBM states that z/OS Connect exposes COBOL programs and CICS transactions as REST APIs; that IBM page was not opened. Copybook and batch-window specifics are unsourced.
- **MUMPS (VistA, Caché, YottaDB).** The VA's EHR is built on VistA, which runs on MUMPS globals. The Vista-Akka reference implementation maps VistA packages to modes, with RPC-level parity (brief). Remote procedure calls are a natural seam. Global storage is the shared database: every package reads and writes the same globals, so data-first and package-by-package strategies are constrained. The reference's use of a fenced rollback, which replays Akka-only records into FileMan globals, is an example of reverse sync for this platform. Sources: the VA FileMan and RPC Broker manuals appear in search results by title and snippet only and were not opened. The snippet that FileMan routines set up the M globals it needs comes from a VA FileMan document in those results. The statement that VistA runs on MUMPS globals comes from a secondary source (vistapedia). The "globals are the shared database" reading is the reference implementation's (brief) and is not separately verified.
- **Oracle Forms.** Client-server applications where business logic lives in forms triggers and PL/SQL packages. The seam is the database procedure layer or the form, not an HTTP endpoint. Replacement usually moves screens by module, with the PL/SQL packages moved as shared logic (from memory). Oracle's APEX migration solution guide (search snippet; not opened) advises moving business logic into database packages, procedures and functions before the APEX migration. An Oracle APEX blog snippet states that the Migration Project feature was desupported as of APEX 21.1. Oracle's Forms end-of-life date was not found.
- **Monolith to services.** The seams are internal module boundaries and the database schema. Strangler by capability is the usual approach. The data split is the hard part, and the usual route is to add a new store per service and move one dataset at a time (data-first). Unsourced in this session; treat as practice, not evidence.

## 6. Large public case studies

### 6.1 Failure: TSB Bank, 2018 migration

- **What happened.** TSB moved about five million customer records to a new platform (Proteo4UK) in a single weekend in late April 2018, rather than in phases (ITPro, reporting the Slaughter and May review). The data migrated, but the platform failed at once, and disruption ran until December 2018 (Bank of England news release, 20 December 2022).
- **Findings.** The Slaughter and May review (commissioned by TSB, published 19 November 2019) found that TSB never considered whether a big-bang move was right against alternatives, or what its risks were. It found a lack of robust testing of the new system before it went live to all customers, and insufficient supplier oversight. The platform involved more than 70 suppliers and over 1,400 people. The board did not fully understand the platform's complexity (ITPro, Slaughter and May as reported). TSB disputes parts of the report and attributes a key cause to two data centres that were configured inconsistently (ITPro).
- **Regulators.** The FCA and PRA fined TSB £48.65m in December 2022, after a 30% settlement discount; the undiscounted figure was £69.5m (Bank of England). The PRA said the IT migration governance was inadequate and that the disruption "fell below the standard we expect banks to meet". A former TSB CIO was separately fined £116,600 by the PRA in April 2023 (search result, unread).
- **Lesson for this study.** The failure is in the choice of strategy and in the governance of that choice, not only in the technology. The migration management service would have needed a per-capability strategy record, a rollback, and a cutover decision that was taken with documented alternatives.

### 6.2 Failure in progress: VA Electronic Health Record Modernization

- **What happened.** VA paused further deployments in April 2023, after deploying to five medical centers, because of user concerns. On 20 December 2024 VA announced it would resume planned deployments in mid-2026 at four Michigan facilities (GAO-25-108091, published 24 February 2025).
- **Findings.** Even with those four facilities, about 160 medical centers (about 94% of VA's total) would lack the new system in mid-2026. User surveys in 2024 showed continued dissatisfaction. About 1,800 complex configuration change requests were not addressed as of February 2025, and over 1,500 changes had been implemented. The program had no updated total life-cycle cost estimate. Existing estimates ranged from $16.1 billion (VA) to $49.8 billion (independent estimate). GAO recommended an updated independent estimate (GAO-25-108091; GAO-25-106874 search snippet).
- **Caveat.** The GAO report used a draft that VA had not yet commented on for some figures, as the fetch summary noted. The search snippets also show later GAO products (2026) whose dates appear unusual and were not verified on gao.gov.
- **Lesson for this study.** A phased rollout needs its per-wave evidence and its pause criteria defined before the first wave. Without them, a pause has no defined end.

### 6.3 Incremental success: Commonwealth Bank of Australia core banking

- **What happened.** CBA moved its SAP-based core banking platform to AWS over about 18 months and reports that it stayed online to customers through the final cutover (CBA newsroom, March 2026; AWS case study). The sources report 70 TB of data and 8,000 end-to-end tests, and that core banking events can now stream in real time to the data platform. Reported gains include about 30% faster response times and 30% lower daily operating costs (AWS and CBA, as reported by the search results).
- **Caveat.** The sources read do not describe the cutover strategy in enough detail to classify it. The "approximately 30%" figures come from vendor and bank reports, not an independent audit. The tech-insider.org figures are secondary and were not used. The Accenture case study frames the work as a managed change program and does not describe a phased migration in the excerpts read.
- **Lesson for this study.** A core change can be run with the bank operating through cutover. The evidence the sources give is about testing scale and the change in the operating model, not about the strategy mechanics. The strategy mechanics are an open item (section 10).

### 6.4 Other cases

Not yet researched for this file: the Thoughtworks client case studies named in the Patterns hub, the Fowler strangler examples (Fowler's article cites no client), and named parallel-run post-mortems. These are listed as open items in section 10.

## 7. What each strategy demands from the migration management service and from Specify

The service tracks a lifecycle per capability. A strategy choice sets which stages apply and what evidence each stage needs.

| Strategy | Service demands | Specify plan station demands |
|---|---|---|
| Big bang | One capability record with a single cutover event. Rehearsal evidence. A rollback record that is tested. | Plan must name the single cutover and its rollback, and the reason big bang was chosen against alternatives. |
| Strangler by capability | Capability inventory with seams, traffic share per capability, ordering, and a per-capability lifecycle. Dependency tracking between slices. | Plan must choose the slice order with the scores and basis, and name the facade or router per slice. |
| Phased by cohort | Cohort or wave membership, wave entry and exit criteria, pause triggers, per-wave evidence. | Plan must define the wave plan and the pause rule before the first wave. |
| Parallel run | A comparison record per output type, the mismatch budget, the exception classes, and the run window. | Plan must define the comparison, the normalisation rules, and the decision owner for a mismatch. |
| Wrap / ACL / facade | A translated-endpoint list with parity state and an owner per rule. | Plan must name the translation owner and the removal condition for the facade. |
| Federate / coexist | A field-ownership map and reconciliation evidence per interface. | Plan must name the owner for each field and the reconciliation rule. |
| Data-first | Dataset inventory with owner, copy and sync evidence, sync lag, divergence count. | Plan must name the sync mechanism (Stage 3) and the cutover criterion for the data. |
| Branch by abstraction | Count of direct calls to the old supplier, flag state per client section. | Plan must name the abstraction and the removal step. |

Dependency tracking is required for strangler, federate, data-first and branch-by-abstraction. Without it, the ordering in section 4 cannot be checked against the coupling rule.

The Specify plan station today requires a rollback per delivery phase and asks for the cutover on a modernization (brief). It has no per-capability strategy field, so a strategy choice would need a new field on the plan's capability record. This is a proposal, not a current feature.

## 8. Stage states and transitions for this stage

This stage contributes the strategy and ordering states to the per-capability lifecycle. The states are proposals for the migration management service.

- **Unclassified.** The capability is inventoried but has no strategy or R value. Entry: capability listed. Exit: strategy chosen and R value recorded.
- **Strategy set.** The capability has a replacement strategy, an R value, an owner, and a position in the order. Entry: a plan record with the strategy and score basis. Exit: the first prerequisite check (Stage 2 or 3) is passed.
- **Deferred.** The capability is out of the current order. Entry: ranked below the current wave. Exit: re-ranked into a wave.
- **Retained.** The capability stays on the old system by decision. Entry: R value Retain. Exit: a new decision, or the end of the program.
- **Retired.** The capability is removed with no replacement. Entry: R value Retire and sign-off. Exit: the decommission stage (Stage 6).

## 9. Backlog candidates

These are proposals. Nothing below exists in Specify today unless the brief says so. Sizes are rough.

**S1-01. Per-capability replacement strategy field.** Lands in the plan station of akka/ai-marketplace (the plan step) and the migration service. Problem: `/akka:plan` has delivery phases but no record of which replacement strategy applies to which capability. Proposal: a capability record in the plan with fields for strategy (from the eight in section 2), R value (section 2.10), owner, and the reason for the choice. Acceptance: a plan for a modernization fails the review gate if a capability has no strategy. Depends on: none. Size: M.

**S1-02. Strategy-alternatives gate.** Lands in the plan station (review-gate kind). Problem: the TSB review found the big-bang choice was never weighed against alternatives. Proposal: a review-gate kind that requires the plan to list at least two strategies considered for any big-bang capability, with the reason for rejecting each. Acceptance: a big-bang capability cannot be planned without the alternatives field. Depends on: S1-01. Size: S.

**S1-03. Slice-ordering record with score basis.** Lands in the migration service. Problem: the ordering in section 4 is not recorded with its inputs. Proposal: each capability holds risk, value and coupling scores, the basis, and the date. A coupling check flags any slice that writes a dataset shared with a later slice. Acceptance: the plan lists the order and the coupling check is green, or each violation is waived with a reason. Depends on: S1-01. Size: M.

**S1-04. Dependency graph from call and data edges.** Lands in the migration service, with input from the local console (traffic probe). Problem: slices are chosen from code reading and not from observed edges. Proposal: an import of call logs and dataset access logs into an edge list per capability, with the edge type (call or data). Acceptance: each capability reports inbound and outbound edges with counts from a stated period. Depends on: S1-03 for the capability record. Size: L. (Specify's discover station already records findings with evidence, so the edge data can attach there.)

**S1-05. Wave plan with pause rule.** Lands in the migration service. Problem: the VA program had no defined end to its pause. Proposal: each cohort wave records entry and exit criteria, a pause trigger, and a named decision owner. Acceptance: a wave cannot start without entry criteria, and a pause without an end condition is flagged. Depends on: S1-01. Size: M.

**S1-06. Parallel-run comparison record.** Lands in the Specify verification stage (the exit-condition library, through the comparison probe) and the migration service. Problem: the comparison's normalisation and mismatch budget are not recorded. Proposal: a record per output type with its normalisation rules, mismatch budget, classified exceptions, and the run window. Acceptance: a parallel-run exit condition passes only if the mismatch count is within budget and every exception has a class. Depends on: S1-01. Size: M. The existing comparison probes (old vs rebuild) can supply the diff; the budget and classes are new.

**S1-07. Facade removal condition.** Lands in the plan station. Problem: a facade or anti-corruption layer is often permanent by default. Proposal: the plan names the removal condition (for example, zero calls to the old endpoint for a stated period), recorded as an exit condition. Acceptance: a facade with no removal condition cannot pass the plan review. Depends on: S1-01. Size: S.

**S1-08. Reconciliation counts for data-first.** Lands in the migration service and in the Specify fixtures area (fixtures freeze). Problem: copy drift is not alerted. Proposal: a scheduled row-count and checksum comparison per dataset, with divergence counts per capability. Acceptance: a dataset with divergence above zero blocks the next wave. Depends on: S1-03. Size: M.

**S1-09. Transitional component register.** Lands in the migration service. Problem: transitional code (adapters, mimics, flags) is added and not removed. Proposal: each transitional component is registered with an owner and a removal condition, and listed in the decommission stage. Acceptance: a register entry older than its stated period is flagged. Depends on: S1-07. Size: S.

## 10. Sources

Read in this session:

- [Martin Fowler, "StranglerFigApplication"](https://martinfowler.com/bliki/StranglerFigApplication.html). Read. Supports the strangler definition, the seams point, transitional architecture, and the cautions about replacing a serious IT system and copying unwanted behaviour. The fetched text did not contain the phrase "transform, coexist, eliminate" or a facade/interception role; those are not cited from this source.
- [Martin Fowler, "Patterns of Legacy Displacement" hub](https://martinfowler.com/articles/patterns-legacy-displacement). Read the hub only. Supports the author names (Cartwright, Horn, Lewis; Thoughtworks), the dates (first published 20 July 2021, dated 5 March 2024), and the one-line pattern list in section 2.3. Sub-article links resolve under https://martinfowler.com/articles/patterns-legacy-displacement/<slug>.html (the form with "patterns-of-legacy-displacement" returns 404). Eleven sub-articles were read: event-interception, legacy-mimic, revert-to-source, divert-the-flow, critical-aggregator, feature-parity, transitional-architecture, extract-product-lines, dark-launching, canary-release, stop-the-world.
- [Martin Fowler, "BranchByAbstraction"](https://martinfowler.com/bliki/BranchByAbstraction.html). Read. Supports the five steps and the cautions in section 2.9.
- [GAO-25-108091, Electronic Health Record Modernization](https://www.gao.gov/products/GAO-25-108091). Read. Supports the VA deployment pause, site counts, 1,800 change requests, cost estimate range, and recommendation count.
- [GAO-25-106874](https://www.gao.gov/products/GAO-25-106874). Search snippet only. Supports the need for an updated independent life-cycle cost estimate.
- [Bank of England, "TSB fined for operational resilience failings", 20 December 2022](https://www.bankofengland.co.uk/news/2022/december/tsb-fined-for-operational-resilience-failings). Read. Supports the fine, the discount, the migration timing, the governance and outsourcing findings, and the PRA's standard statement.
- [ITPro, "TSB's IT disaster pinned on 'big bang' approach to migration"](https://www.itpro.com/business-strategy/digital-transformation/354155/tsbs-it-disaster-pinned-on-big-bang-approach-to). Read. Reports the Slaughter and May review's findings on the big-bang choice, testing, suppliers, and TSB's dispute about data centres.
- [Slaughter and May, independent review of TSB's 2018 migration](https://slaughterandmay.com/news/slaughter-and-may-s-independent-review-of-tsb-s-2018-migration-to-a-new-it-platform). Search result only, not read directly. Supports the review's existence and publication date (19 November 2019, per the search summary).
- [FCA, "TSB fined £48.65m for operational resilience failings"](https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings). Search result only. Supports the total fine.
- [Commonwealth Bank of Australia, "Align, focus and believe"](https://www.commbank.com.au/articles/newsroom/2026/03/commonwealth-bank-core-banking-cloud-migration-case-study.html). Search result only. Supports the 18-month timeline, the cutover while online, and the testing-stability challenge.
- [AWS case study, Commonwealth Bank](https://aws.amazon.com/solutions/case-studies/commonwealth-bank-case-study/). Search result only. Supports the 70 TB, 8,000 tests, and the performance and cost figures, as reported by AWS.
- [AWS Prescriptive Guidance, migration strategies](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html). Search result only. Supports the 7 Rs names and the Retain date (2017), as reported in the search summary.
- [Google Cloud, "Real-world cloud migration strategies"](https://cloud.google.com/blog/products/cloud-migration/real-world-cloud-migration-strategies/). Search result only. Supports the three migration types and the wave guidance (via Google's getting-started and blog pages in the search summary).
- [Microsoft Learn, Cloud Adoption Framework, adopt](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/adopt). Search result only. Supports the rehost, refactor, rearchitect, rebuild, replace set and the 35/15/50/5 estimate, as summarised from the search results.

- [Microsoft Azure Architecture Center, "Anti-corruption Layer pattern"](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer). Read. Supports the Evans attribution, the translation role, the considerations (latency, operation, permanence), and when to use and not use.
- [Oracle documentation, "9. Parallel Run" (FLEXCUBE implementation)](https://docs.oracle.com/cd/E80148_01/html/Implementation/Implementation09_ParRun.htm). Read. Supports the purpose, daily reconciliation, parallel log, and the warning about indefinite extensions.
- [IBM, "Legacy code migration"](https://www.ibm.com/topics/legacy-code-migration). Read. Supports the "moving everything at once" and encapsulation-first statements.
- [Oracle, "Move Oracle Forms Applications to Oracle APEX and an Oracle Autonomous Database"](https://docs.oracle.com/en/solutions/migrate-apps-to-apex/). Search result only. Supports the advice to move business logic into database packages before migration.
- [Oracle APEX blog, "Modernizing an Oracle Forms application to an Oracle APEX application"](https://blogs.oracle.com/apex/post/modernizing-an-oracle-forms-application-to-an-oracle-apex-application). Search result only. The APEX 21.1 desupport note comes from a search summary and was not checked in the post.
- [VA, FileMan 22.2 Technical Manual](https://www.va.gov/vdl/documents/Infrastructure/Fileman/fm22_2tm.pdf). Search result only; PDF not opened.
- [VistA Pedia, "M Language"](https://vistapedia.com/index.php/M_Language). Search result only. Secondary source.

Unverified: Hammant as the origin of branch by abstraction; the Gartner origin of the Rs; the MUMPS, Oracle Forms and COBOL notes in section 5, which are partly sourced as stated there.

Not read: the Incremental Displacement and Build as You Mean to Continue sub-articles (page did not load); the other hub-only patterns (Create Town Plan, Event Storming, Identify Business Capabilities, Value Stream Map, Extract Value Streams, New Co, Protected Pilot); the McKinsey core-banking article (fetch timed out); the Slaughter and May full report; the AWS Prescriptive Guidance page in full; the CBA cutover description; IBM z/OS Connect and CICS documentation; and the YottaDB documentation (no link found).
