# Shared brief for the migration-strategy research (read this first)

## Purpose
Akka Specify is spec-driven tooling in the Akka Agentic AI Platform (stations: discover, specify, clarify, plan, tasks, implement, build, inspect, conform, ship). It is used to modernize legacy systems. Tyler (Akka) wants (a) a deep-dive study of every technique for moving from an old system to a new one, organized in six stages, and (b) a backlog of Akka Specify / Akka work items to support them.

Tyler's product concept, to be designed in this work: a **migration management service**, deployed with the modernized system or separately. Per capability (a slice of the old system moved independently) it:
- manages the migration lifecycle (stage and transitions) and controls what Akka can control;
- for prerequisites configured outside Akka (network edge, DNS, load balancers, change-data-capture connectors, database grants on the old system, certificates, freeze windows), **detects** whether each is in place and reports ready / not ready, so the service gives one overall "ready / not ready to migrate" answer;
- shows which stage each capability is in (for example shadow, canary percentage, cutover, rollback, decommission), with the evidence behind it.

## The six stages (one research file each)
1. Replacement strategy: what is replaced and in what order (big bang, strangler fig by capability, phased by cohort/site/tenant, parallel run, wrap / anti-corruption layer, federate / coexist, data-first, branch by abstraction; also the cloud "7 Rs").
2. Traffic movement: router / divert the flow, shadow (dark launch, traffic mirroring), canary, blue-green, feature flags, cohort routing.
3. Data movement and consistency: bulk migration with freeze, backfill + change data capture, dual write, outbox, event interception, legacy mimic, reverse sync, archive.
4. Proof of equivalence: characterization / golden-master tests, differential testing, live shadow comparison, held-out sets, non-determinism classification, formal models (TLA+, Lean, P, Alloy), deterministic simulation, property-based and metamorphic testing, graduated checks after the old system is gone.
5. Rollback: route flip, fenced drain with reverse sync, point-in-time restore, roll forward, keep the old system warm.
6. Decommission: no-traffic window, read-only legacy, archive and retire, retention and legal hold.

## Three levels of control (the frame for every recommendation)
- **Specify builds and checks** (design/build time): it writes the switchover mechanics into the new system (router, shadow comparison, reverse-sync workflow, fence) and gates release on exit conditions proved against a copy of the old system.
- **Specify, through the Akka platform, carries out the new system's side** of each stage when the new system runs on Akka, after a person agrees (today `/akka:ship` runs organization-declared ship steps after a dry run and a yes).
- **The customer's operations team owns the old system's side**: traffic in front of the old system, change capture from its database, write access to it, freeze windows, incident response, final decommission. Specify records these as sign-off / attestation exit conditions. The migration service would add readiness detection for them.
The deciding factor is whether customer traffic reaches Akka first.

## What Specify has today (current main, verified 2026-12-07)
- Discovery (`/akka:discover`, plugin akka/ai-marketplace): findings with evidence and status (observed/inferred/confirmed); topics with a Track (ideation | modernization); study levels read / run / diff; behaviour findings record the rung that settled them (inspected, documented, exercised: <probe>, unresolvable).
- Probes (akka/cli, internal/discovery): 19 built-ins in groups — interface (surface, reachability, size, coverage, schema, dependencies), behaviour (sequence, ordering, clock, concurrency, distribution, adverse, traffic), comparison (answers = old vs rebuild; stream-cut = live diff proxy; both need --rebuild), confidence (mutation, determinism), appearance, timing. Live probes speak HTTP only. Targets must be declared `--kind copy` (production kind exists only in a design doc). Probes and auditors are external programs on a stdin/stdout JSON contract (any language); project probes need a person to approve a digest; company probes come from a governance policy (SHA-256 integrity, not signed).
- Fixtures: `traffic` probe records fixtures; `akka specify fixtures replay <set> --against <url>`, `fixtures freeze`; `akka specify conditions graduate` rewrites parity auditors to use frozen fixtures so they survive the original being switched off.
- Exit conditions: built-in library plus project/generated conditions, checked by a command, a test or a sign-off; attest / signoff / waive exist; `conform` gives READY_TO_SHIP or NOT_READY.
- Plan (`/akka:plan`): delivery phases each with a Rollback field; "for a modernization, name the cutover and how traffic returns to the old system"; a `cutover-plan` review-gate kind; a measured Baseline is required for a modernization.
- Ship (`/akka:ship`): runs auditors for review or release, then the organization's declared ship steps (dry run, then --execute after a yes). No notion of stages.
- Nothing for: per-capability modes, traffic splitting, dual write / reverse sync, cutover criteria, staged ship, decommission, readiness of external prerequisites.

## Reference implementation (a candidate's weekend build, github.com/ahayden04/vista-akka)
VA VistA / IHS RPMS (MUMPS on YottaDB) to Akka SDK 3.7.3 + PostgreSQL. A Go strangler proxy keeps a mode per VistA package: LEGACY / SHADOW (both answer, diffs logged, old answer returned) / CUTOVER (Akka is system of record) / ROLLBACK_FENCE. Fenced rollback: pause new writes for the package, replay every Akka-only record into the old FileMan globals idempotently, then switch back. Parity: 2,482 RPCs compared differentially; 99.5% on deterministic ones, 97.7% raw, 91.3% on a held-out set (unseen patients); 45 non-deterministic RPCs (clock, PID, scheduler) classified. TLA+ model (StranglerCutover.tla: modes, two stores, writes, outage of the old DB, fenced drain; invariants NoLostCommittedWrite, NoSplitBrainPrimary, RollbackRestoresZeroDiff; 132 states with 3 writes; a negative-control config without the fence that TLC catches). Lean 4 proofs that the invariant holds initially and is preserved by every step (any number of writes), plus monotonicity proofs for the cross-agency allergy check. Limits: proofs cover the model, not the Go proxy; modes are per package and in memory in the proxy but one global mode in the model; SHADOW dual write is one atomic step in the model.

## Output requirements (every research file)
Write Markdown to the path your task names. Structure:
1. **Summary** (5-8 sentences).
2. **Techniques**, one section each: what it is; when to use and when not; preconditions; failure modes and how they show up; the evidence/metrics that say it is working; real-world examples with named sources (company engineering blogs, papers, books, vendor docs); what lives inside the new system vs on the Akka platform vs with customer operations.
3. **Readiness signals** for the migration management service: each external prerequisite, how it could be detected automatically (what to call, query or probe), and what counts as ready.
4. **Stage states and transitions** this stage contributes to a per-capability lifecycle, with entry/exit criteria.
5. **Backlog candidates**: each with id (S<stage>-NN), title, where it lands (akka/cli | akka/ai-marketplace plugin | local console | Akka platform | migration service), problem, proposal, acceptance criteria (as exit conditions where possible), depends on, size (S/M/L).
6. **Sources**: URL and what it supports. Only cite what you actually read; mark anything from memory as unverified.

Language: plain declarative sentences, facts over adjectives, no hype words, no rhetorical questions. Never call the old system "the answer key"; say Specify compares the old and new systems for parity and conformity. Do not claim an Akka feature exists unless you verified it (doc.akka.io or the akka/cli, akka/ai-marketplace, akka/akka-sdk repos); mark proposals as proposals.

Return to the coordinator only: the file path, and a summary under 250 words with the 3-5 most important findings and the count of backlog items.
