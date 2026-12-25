Confidential — internal to Akka

# Akka migration: executive summary

Contents: What migration is · The scope of our ambitions · The research behind it · The phases and expected outcomes · Capabilities · Decisions · Open questions and risks · Sources

## What migration is

A migration moves the work that a business's existing system does to a new system built on Akka, while the business keeps running. It does not switch everything on one weekend. It moves one part at a time, and the old system keeps serving every part that has not moved yet. The old system is switched off only after the last part has moved and nothing still calls it. [24]

The part that moves is called a **capability**. A capability is a set of the old system's routes (the addresses callers send requests to) together with the data those routes read and write, chosen so that the callers of those routes can be switched from old to new without switching anything else. In a bank's core system, "Payment posting" is a capability: the core's payment-posting routes and its payment tables. It can move to the new system while "Escrow statements" stays on the old one. [16, 24]

Each move changes two things at different times: which system answers a request, and which system holds the newest data. Most of the difficulty in a migration comes from keeping those two changes under control and from being able to go back. [22]

## The scope of our ambitions

Akka intends to support the whole life of a migration, from understanding the old system to removing it. The research organised that life into stages, and the work covers each of them: [10]

| Stage | What Akka intends to cover |
|---|---|
| Discover | Read and probe the old system to record its routes, data, protocols and behaviour, with the evidence for each finding. Specify's discovery and probes exist today. [9, 13] |
| Plan | Split the old system into capabilities, order them, choose a technique for each stage, and state the signals, the rollback cost and the failure rule for each capability. [16] |
| Build | Build the new system and the switchover mechanics it needs, and gate release on exit conditions proved against a copy of the old system. [10] |
| Move traffic and data | Shadow, canary and cut over one capability at a time; copy and synchronise its data in one direction at a time. [19, 20] |
| Prove equivalence | Compare the old and new systems on the same requests, classify each difference, and require zero differences before authority over data moves. [5, 23] |
| Roll back | Return callers to the old system, without loss of data, including after the new system has accepted writes. [6] |
| Decommission | Show that nothing still calls the old side, record its retirement, and remove the migration's own infrastructure with its evidence kept. [7] |

**Out of scope or later.** The old system stays under the customer's operation throughout; Akka does not run it. The customer's operations team owns its write path, its backups, its batch jobs and the final disposal of its data. [6, 7] The first release of the migration router carries HTTP only. Message queues, Kafka, 3270 screens and other protocols are written as concepts for later adapters. [26] Specify does not choose a cloud "R" strategy (rehost, replatform and so on), which classifies how much of an application changes rather than the order of replacement. [2]

**Position against the landscape.** Most products control one kind of step and report the rest. Progressive-delivery tools such as Argo Rollouts and Flagger control traffic weight for one deployment. Cloud migration programs such as AWS Application Migration Service and Azure Catalyst track servers and run replication and cutover, but do not check that the replacement behaves like the original. Google Dual Run and AWS DMS validation compare old and new on one narrow surface each. No product read for the research combines a stage model per capability, detection of the customer's prerequisites, parity evidence from the old system and a gate on each traffic step. [8] AWS closed Migration Hub and its Refactor Spaces strangler routing to new customers on 7 November 2025. [31]

## The research behind it

The work rests on three bodies of research written between 7 and 12 December 2026: a study of migration strategies across the stages above, research for the planning and observability design, and research for the migration router. Each file cites the external sources it read and marks what it could not read. The full list is under Sources. The findings that shape the product are these.

- Incremental replacement is favoured for systems that cannot stop. TSB's 2018 single-weekend migration of about five million customer records is the clearest failure case; the independent review found the big-bang choice was never weighed against alternatives, and the regulators fined TSB £48.65m. [2, 27, 28, 29]

- The Akka platform does not provide a migration router. Ingress routes match a hostname and path prefix and send to one service; they have no weights, mirroring, header matching or canary. [1, 18]

- Rollback after the new system has accepted writes requires a fence and a reverse sync. A plain route flip at that point loses or forks data. [6]

- Shadow traffic is the main source of evidence and the main risk: a mirrored write that reaches a payment or notice system is a real effect. Mirrors in Envoy, Istio and Diffy discard the shadow response and leave write suppression to the system under test. [3, 19]

- Parity evidence that people trust comes from engineering practice: Stripe ran old and new read paths side by side, and GitHub's Scientist publishes match, mismatch and ignored counts. [11, 32, 33]

- Safe control planes share four mechanisms: a stop that needs no approval, analysis that pauses on missing data and never passes it, a state record that refuses transitions whose guards fail, and approval by a named person who is not the requester. [21, 37, 39]

- A migration view must answer three questions in seconds: is it moving, is anything wrong, does a person need to act. Unknown is never shown as zero or healthy, and a percentage over units of unequal size misleads. [12, 47]

- AI-assisted planning works best as a proposal separate from a committed plan. Azure Catalyst's wave planner keeps Proposed and Committed states; public evidence shows model-drawn boundaries miss dependencies that static analysis finds. [14, 43]

- Decommission fails most often because a router shows zero traffic on the paths it knows while batch jobs and integrations still read the old database. [7]

- A candidate's reference build (vista-akka) shows the mechanism works in a small case, and its code shows four gaps a production design must close, including a failed drain that releases the fence in the wrong state and modes kept only in memory. [6, 51]

## The phases and expected outcomes

*Drawing: The three phases. Phase 3's order follows ruling D-06.*

### Phase 1: migration planning

**What it is.** A guided wizard in the Plan station of a modernisation idea. It asks eight questions in plain words, one per screen, and the agent drafts each answer from Discover's findings and the migration playbook: what is moving, which pieces can move on their own, in what order, how each piece moves, what happens if something goes wrong, how the team will know it is working, what could go wrong, and a final review. The person accepts, changes or leaves each answer for later; approving writes the plan and moves nothing. [16, 24]

**How the plan is written.** The plan is written in a guided sequence of eight questions, one per screen: what is moving, which pieces can move on their own, in what order, how each piece should move, what should happen if something goes wrong, how the lead will know it is working, what could go wrong, and a final review. The agent fills in each answer with a one-line reason; the lead accepts it, changes it or leaves it for later, and can stop at any step and return. Terms such as capability are defined where they appear, and the review states the whole plan in sentences, with the detailed tables one click away.

**Who uses it.** The migration lead, who plans and runs the migration and answers for it. Ship shows the plan read-only to everyone else.

**What it delivers.** A written plan that answers "how will this migration be done, and how will we know each step happened". The stories define 20 planning stories. [17]

**Expected outcome.** For the customer, a plan that names the order, the rollback cost of each capability and what retirement cannot undo, before any traffic moves. For Akka, the plan becomes the configuration that phase 3 enforces, so the router reads the parts it acts on rather than asking for them again. [24]

**Depends on.** Specify's discovery and probes, which exist today, and Plan station changes to hold the migration step. [13]

**Does not do.** It does not move traffic or data, and the agent's proposal is never committed without a person.

![The migration router's conceptual architecture](architecture/architecture.svg)

The full architecture, with 49 capabilities by release and three flows, is in ../2026-12-migration-router/architecture/architecture.html.

### Phase 2: migration observability

**What it is.** Screens in the local console that show a migration's plan before it starts and each capability's progress while it runs: Ship › Plan, Ship › Migration, a capability tray, a Releases page, and the Now page and Needs you menu. The first screen holds one status sentence, one number with its unit and at most three items that need the lead, each with its action. [16]

**Who uses it.** The migration lead day to day; an executive reads the top line of the same screen; a risk officer reads the evidence.

**What it delivers.** State only. Every check and figure states one of five sources (measured by Specify, by the Akka platform, from the customer's system through a granted read, attested by a named person, or no source yet) and its age. A stage change is recorded by an `akka specify` command a person runs. The stories define 32 observability stories. [16, 17]

**Expected outcome.** For the customer, one place that says which capabilities are where, what needs a person, and what is not yet known. For Akka, the vocabulary and screens on which phase 3's controls are later placed.

**Depends on.** Phase 1's plan, and storage for stages and parity results that Specify does not keep today. [13]

**Does not do.** It starts, advances, rolls back and retires nothing, and it has no buttons for these. By ruling D-05 it ships with its observability gaps shown as gaps. [23]

### Phase 3: managing an active migration through the migration router

**What it is.** The migration router is an infrastructure router and gateway whose only purpose is one migration from an old system to an Akka system. It carries requests and data between the two systems one capability at a time, runs each step of a transition and of a rollback, and records every change. It runs in the Akka platform's infrastructure with its own lifecycle: provisioned when a migration starts and removed after decommission. It has four planes: traffic, data, control and evidence. [22] Specify's controls send requests; the router checks each guard and acts.

- **3a, hold and stop.** The router core, a persisted state record per capability, the transition log with export, and hold, resume and stop. A stop needs no approval when the new side has served no writes.

- **3b, forward.** Routing a capability through the router, shadow with outbound writes suppressed, canary by cohort, and cutover through the fence sequence.

- **3c, fenced rollback.** Returning callers after the new side has accepted writes: fence, revoke the old side's write grant, drain, replay to the old system, compare at zero differences, flip. It is drilled on a copy before any live use. [23]

**Who uses it.** The migration lead requests actions; transition owners and approvers approve them; the platform team operates the router; the customer's operations team runs a program on its own network that writes to the old system (ruling D-02). [26]

**Expected outcome.** For the customer, each step taken under guards, with a stop available at any time and an evidence record that outlives the router. For Akka, the combination the landscape lacks; the R&D recommendation, awaiting a decision, is a separate product sold per migration (P-06). [8, 26]

**Depends on.** Platform deployment and identity, an edge switch the customer makes per capability, a capture tool for the old database, and the customer's grant model.

**Does not do.** It does not operate the old system, enforce retirement (Specify records it from the customer's attestation), or run a fenced rollback on its own. [24, 26]

| Phase | Delivers | Used by | Moves traffic or data | Depends on |
|---|---|---|---|---|
| 1 Planning | A plan per migration: capabilities, order, technique per stage, signals, failure rule | Migration lead, with the agent | No | Discovery and probes |
| 2 Observability | Stage and state of each capability, each signal with its source and age | Migration lead, executives, risk officer | No | Phase 1; stage and parity storage |
| 3 Migration router | Guarded hold, stop, forward and fenced rollback, with exported evidence | Lead, approvers, platform team, customer operations | Yes, in 3a to 3c | Phases 1 and 2; platform identity; edge switch; capture; grants |

### What the console shows

(Mock renderings for phases 1 and 2 are inserted here.)

## Capabilities

**How a system is split.** The planner groups the old system's routes with the tables they read and write. A table written by two capabilities forces them into one, because both would otherwise have to move together. [17, 24] In the bank scenario the loan-servicing migration has seven capabilities, and payment posting goes first. [25]

**The stages.** Each stage names what serves the capability's callers.

*Drawing: A capability's stages. A rolled-back capability re-enters Shadow or Not started.*

A capability also shows a state, but only when it needs attention: Needs you, Blocked, Holding or No reading. Each state carries its action, and a stage and a state never compete on one row. [16] In phase 3 the console's stage is read from the router's enforced mode and confirmed by read-back. [24]

**How its state is known.** Every check, stage fact and figure states how it is known and how old it is. The five sources are: measured by Specify; measured by the Akka platform; measured from the customer's system through a read the customer granted; attested by a named person with a date and an expiry; and no source yet, with what would give it one. Phase 3 proposes a sixth: measured by the migration router (P-04). A reading older than its maximum age shows as stale and does not pass. [16, 24, 26]

**Rollback cost stated in advance.** Each capability states, as text in the plan, how callers return, what replays and how long it takes, and at New system what retiring the old side cannot undo. Times that no drill has measured read "not yet measured". [16, 23] In the fenced-rollback scenario the console tells the rollback owner, before approval, that 18,400 writes made on the new system replay to the old core and that writes are refused on both sides while this runs. [25]

**Retirement.** Retirement makes the old side of a capability read-only and then archived, under the customer's procedure, in two attested sub-steps. It cannot be undone. When every capability is retired and last-caller evidence shows no calls for the stated period, the evidence export is verified and the router is removed. [24]

**Examples from the scenarios.** [25]

- A bank moves payment posting through 14 days of shadow comparison, canary steps of 5, 25, 50 and 100 percent of branches, and a cutover approved by two people. Each step writes one transition record exported to the bank's archive.

- A fault during escrow statements' first canary is held by the router automatically and stopped by the lead without a second approver, because the new side had served no writes.

- Nine days after cutover, a fenced rollback returns payment posting to the old core after a defect, using a drill passed on a copy 20 days before.

- Other scenarios cover an old system on a protocol Specify has not seen, a customer whose edge cannot change, a release that batches several ideas across environments, and decommissioning the old system.

## Decisions

**Ruled by Tyler on 12 December 2026.** [23]

- **D-01 Topology.** Traffic reaches the router first by default; the customer's edge routes first where it already fronts the old system and cannot change. Each capability's record states its topology.

- **D-02 Writer and fence.** A program the customer runs writes to the old system. Revoking the old side's write grant is required; the router's proxy is a second layer; an application token check is optional where the customer will change the writer.

- **D-03 Failure rule.** The planner chooses the failure rule for each capability in the Plan station, with "decide by stage" as the agent's default, and states the availability target.

- **D-04 Protocols.** Protocols are extensible, and Specify can add one for a system it has not seen. The first release carries HTTP.

- **D-05 Phase 2 readings.** Phase 2 ships with its observability gaps. The router integrates directly into the old system for its readings.

- **D-06 Phase 3 order.** 3a hold and stop, 3b forward, 3c fenced rollback. The phase 2 rule that the console moves nothing is amended before any phase 3 control is shown.

**Awaiting Tyler.** Eight product decisions, each with an R&D recommendation: [26] P-01 approval policy (two approvers for cutover and fenced rollback, one for forward steps, none for stops); P-02 whether the router ever stops a capability on its own; P-03 writes during a failed drain; P-04 what the console says about measurements; P-05 stage names; P-06 product line, packaging and pricing; P-07 disclosure of the router; P-08 what the product promises about a protocol adapter Specify writes.

**Owned by R&D.** Twenty-four architectural decisions (AD-01 to AD-24), from identity and the stop path to executor distribution and trust, are R&D's to make. [26]

## Open questions and risks

- **Protocol reach.** It is not known whether an Akka service can open a raw TCP session to a customer host. If not, mainframe and queue capabilities need customer-run adapters. [18, 22]

- **The fence.** A customer may refuse the grant change on the old tables that the fence requires. Without it, the fence covers only paths through the router. [22]

- **Zero difference at volume.** No source gives a measured rate for a full comparison at the fence. If it is too slow for the customer's window, cutover waits. [20]

- **Event-sourced history.** An imported snapshot does not carry the legacy history. Customers whose audit rules need it may refuse the import. [20]

- **The router in the request path.** An outage of the router stops both systems on the routes it carries; the fallback is a customer step. [22]

- **Unmeasured times.** No source measures route change time, mirror latency or reverse-sync rate. The product publishes none until a drill on the customer's workload records one. [22]

- **Platform scope.** If Akka ingress gains weighted and mirrored routes, the router's traffic plane narrows to the migration checks. [22]

- **Retention rules.** Whether specific audit-trail regulations apply to a given customer is unconfirmed. [22]

## Sources

Internal research (folders under competition/_internal/positioning)

1. `2026-12-migration-strategies/research/0-akka-platform.md` — Akka provides entities, workflows and views for a migration service, but no traffic split, mirror or service freeze.
2. `…/research/1-replacement-strategy.md` — Incremental replacement by capability is favoured for systems that cannot stop; big bang fits only small, reversible cutovers.
3. `…/research/2-traffic-movement.md` — The routing layer is the control point, and shadow writes that reach outbound systems are real effects.
4. `…/research/3-data-movement.md` — Dual write is the most common source of divergence; stores should be derived from one ordered log.
5. `…/research/4-proof-of-equivalence.md` — No single technique proves equivalence; comparison, noise classification, held-out inputs and formal models combine.
6. `…/research/5-rollback.md` — Rollback after new-side writes needs a fenced drain with reverse sync; untested fallbacks are the usual failure.
7. `…/research/6-decommission.md` — Decommission fails when callers that bypass the router still read the old database.
8. `…/research/7-migration-control-landscape.md` — No product combines a stage model per capability, prerequisite detection, parity evidence and a traffic gate.
9. `…/research/8-discovery-and-probes-market.md` — Discovery should be proportionate to the change, with a time estimate before probes run.
10. `2026-12-migration-strategies/study.html` and `backlog.md` — The study frames six stages and three levels of control; the backlog holds 102 consolidated items.
11. `2026-12-migration-observability/research/1-product-landscape.md` — Products show a table of units with a state and a next step; almost none show the age of a green result.
12. `…/research/2-ux-principles.md` — A migration view answers three questions in seconds and never shows unknown as healthy.
13. `…/research/3-what-specify-has.md` — Specify records plan phases, rollback text and gates, but stores no stage, share or parity result.
14. `…/research/4-ai-assisted-planning.md` — AI planners should keep proposal and committed plan separate; model-drawn boundaries miss dependencies.
15. `…/research/5-active-management.md` — Stops first, then forward actions, then fenced rollback; missing data pauses a step.
16. `2026-12-migration-observability/design.md` — The planning and observability design and its approved decisions.
17. `2026-12-migration-observability/stories.md` — 52 user stories: 20 for planning and 32 for observability.
18. `2026-12-migration-router/research/R0-internal-foundation.md` — No Akka surface moves a share of traffic, copies a request or fences a service; the router supplies them.
19. `…/research/R1-traffic-plane.md` — Proxies split and mirror but record nothing about the migration; write suppression is left to the system under test.
20. `…/research/R2-data-plane.md` — No source fences a writer the vendor does not control or proves zero difference for an event-sourced target.
21. `…/research/R3-control-plane.md` — Safe control planes use an unapproved stop, pausing analysis, guarded state and named approval.
22. `2026-12-migration-router/concept.md` — The router's purpose, four planes, what is new against the landscape, and the risks.
23. `2026-12-migration-router/design.md` — The router's state machine, fence sequence, rulings D-01 to D-06 and the phase 3 release plan.
24. `2026-12-migration-router/concepts/concepts.md` — 58 concepts in seven groups across the three phases.
25. `2026-12-migration-router/concepts/scenarios.md` — Seven scenarios, from a bank's payment posting to router removal.
26. `2026-12-migration-router/concepts/decisions-rd.md` — Decisions re-sorted into AD-01 to AD-24 for R&D and P-01 to P-08 for Tyler.

External sources carried by the research

27. Slaughter and May, independent review of TSB's 2018 migration. https://slaughterandmay.com/news/slaughter-and-may-s-independent-review-of-tsb-s-2018-migration-to-a-new-it-platform — The big-bang choice was not weighed against alternatives.
28. ITPro, "TSB's IT disaster pinned on big bang approach". https://www.itpro.com/business-strategy/digital-transformation/354155/tsbs-it-disaster-pinned-on-big-bang-approach-to — Reports the review's finding.
29. FCA, TSB fined for operational resilience failings. https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings — £48.65m fine by the FCA and PRA, December 2022.
30. GAO-25-108091, VA electronic health record modernization. https://www.gao.gov/products/GAO-25-108091 — Deployments paused after five sites in April 2023.
31. AWS Migration Hub availability change. https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.html — Closed to new customers on 7 November 2025; AWS Transform named as successor.
32. Stripe engineering blog, online migrations. https://stripe.com/blog/online-migrations — Old and new paths run side by side with differences alerted.
33. GitHub Scientist. https://github.com/github/scientist — Match, mismatch and ignored counts; safe only for code that does not change data.
34. Twitter Diffy. https://github.com/twitter-archive/diffy — Blocks POST, PUT and DELETE in shadow by default.
35. Google Cloud Mainframe Dual Run overview. https://docs.cloud.google.com/mainframe-dual-run/docs/dual-run-overview — Compares mainframe and cloud outputs; blocks secondary writes for MQ endpoints.
36. Istio traffic mirroring. https://istio.io/latest/docs/tasks/traffic-management/mirroring/ — The mirror discards the shadow response.
37. Argo Rollouts analysis. https://argo-rollouts.readthedocs.io/en/stable/features/analysis/ — Analysis halts a rollout on failure and pauses on inconclusive results.
38. Vitess MoveTables. https://vitess.io/docs/reference/vreplication/movetables/ — Copy, lag-gated switch and a reverse stream armed before writes move.
39. AWS Route 53 Application Recovery Controller safety rules. https://docs.aws.amazon.com/r53recovery/latest/dg/routing-control.safety-rules.html — A safety rule refuses a routing change before it applies.
40. GitHub environment protection. https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments — Satisfied by any one of up to six reviewers.
41. AWS DMS data validation. https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html — Row-level comparison with a failure table.
42. AWS Application Migration Service. https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html — One lifecycle state and one next step per source server.
43. Azure Copilot migration agent (Azure Catalyst). https://learn.microsoft.com/en-us/azure/migrate/azure-copilot-migration-agent — Deterministic wave planning with Proposed and Committed states.
44. PlanetScale deploy requests. https://planetscale.com/features/deploy-requests — Holds the final switch behind an explicit action and allows a timed revert.
45. Azure strangler fig pattern. https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig — The façade must not become a single point of failure.
46. Martin Fowler, Strangler Fig Application. https://martinfowler.com/bliki/StranglerFigApplication.html — Replacing a system incrementally around its edges.
47. Bainbridge, "Ironies of Automation", Automatica 19(6), 1983. https://gwern.net/doc/sociology/technology/1983-bainbridge.pdf — A watcher fails when asked to read too much; read through a secondary summary.
48. Amazon Builders' Library, "Automating safe, hands-off deployments". https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments — A precedent for stop actions and analysis that halts a deployment.
49. Meta, "Making Deployments Safe at Meta: Health Checks for Continuous Change-Safety", arXiv:2608.20513. https://arxiv.org/abs/2608.20513 — A precedent for health checks that halt a change.
50. CockroachDB MOLT failback. https://www.cockroachlabs.com/docs/molt/phased-delta-failback-mysql — Replays new-side changes into the source for failback.
51. vista-akka reference implementation. https://github.com/ahayden04/vista-akka — Per-package modes, fenced rollback and a TLA+ model for a VistA strangler.
