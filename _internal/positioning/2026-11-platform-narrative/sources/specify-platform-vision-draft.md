# Akka Specify on the Akka platform: an expanded vision

Date: 2026-11-17. Companion to [2026-11-17-rd-productivity-and-ai.md](2026-11-17-rd-productivity-and-ai.md).
Sources: research notes on AWS, Tessl and Replit in [2026-11-17-vision-sources/](2026-11-17-vision-sources/) (vendor pages, dated and cited in the notes), and Akka's documentation
(`akka-context`, doc.akka.io, akka.io, trust.akka.io). Vendor figures are vendor claims.

## The vision

An enterprise's capacity to build is limited only by its capacity to decide.

Today the limit is engineering capacity and the process that decides whether a system may run. Most ideas are never
built; the roadmap rations the rest over years. AI made code cheap, but it did not make trust cheap, so the queue moved
from writing code to reviewing it, and delivery stayed flat.

When the vision is true:

- **Ideas are not rationed.** A business owner states an intent and makes the decisions it needs. A factory for that
  idea exists the same day, and the time to a running system is the time it takes to decide.
- **Trust is a property of how a system is made and where it runs.** Risk officers write policy once, and every system
  inherits it. Architecture, security and compliance are met by construction and shown by evidence the system produces,
  rather than argued in a review after the work is done.
- **Systems keep improving after they are built.** Each system watches its own behaviour, cost and controls, proposes
  its next change as a specification, and waits for its owner's decision.
- **The portfolio grows by orders of magnitude.** An enterprise runs thousands of small, governed systems that it
  changes freely, rather than a few large ones it fears to touch. Modernization stops being a project and becomes
  continuous.
- **Systems run where the rules require.** Any country, any cloud, the customer's own data centre, with the same
  guarantees everywhere.

The work of each role changes. Business owners make decisions. Risk officers write policy and read evidence. Engineers
design factories and the components they compose. Akka provides the factory and the ground it runs on.

### What has to be true

- Every change leaves a complete record: intent, decisions, plan, run records, verdict, and how it behaved in
  production.
- An organization's policy is one artifact that both the build pipeline and the runtime enforce.
- Running systems feed their own next specification, with the owner deciding.
- A regulator or auditor can read a system's evidence directly, without a report being assembled for them.
- The runtime's guarantees hold in every deployment model, including sovereign and disconnected ones.

## The claim

Akka turns any idea into a system that is ready for production, and keeps it trustworthy once it runs. It can do this
because one company owns the three parts that every other vendor splits: the path from an idea to a specification,
the pipeline that builds and checks the system against that specification, and the runtime the system is built for.
Because the target runtime is known before the first line is generated, the AI writes less, reviewers review less,
and the properties a regulator or an architecture board asks about are guaranteed by the runtime rather than
re-argued for every system.

## Where the market stops

| Vendor | Idea and spec | Build and check | Deploy | Runtime guarantees | Governs the running system | Regulated and sovereign |
|---|---|---|---|---|---|---|
| AWS (Kiro, Transform, AgentCore) | Kiro: requirements, design, tasks (GA 2025-11-17); Transform extracts rules from mainframes | Kiro to a PR; Security Agent reviews and tests | Assembled by the customer from IaC, CDK or SAM powers; Transform's mainframe flow deploys to AWS for testing | Only what the chosen AWS services provide; AgentCore hosts agents in temporary sessions, no durable execution | Policies on agents' tool calls, not on the application | FedRAMP High for the Kiro tool in GovCloud; nothing self-hosted; the authorizations cover the tools, not the systems they build |
| Tessl | Specs as source (2025) gave way to skills and a registry (2026) | Verifiers, evals and loops to a checked PR (Software Factory, 2026-11-06) | None | None; Tessl owns no runtime | Which skills agents may use | SOC 2 for Tessl itself; no claims for built systems |
| Replit (Agent 4, Missions) | Prompt to app; Missions judge against success criteria (2026-11-17) | Agent tests in a browser; Security Agent; pen tests | Yes, to Replit hosting on Google Cloud | No published SLA, RTO or RPO | Workspace roles, model allow-lists, audit logs | SOC 2; BYOC in preview, control plane and models stay with Replit |
| GitHub, Atlassian, Linear, GitLab | Issue or work item | Agent to a PR; GitLab adds security scans | GitLab and Harness run pipelines | None | None | Varies; none for the built system |
| Akka | Specify: specify, clarify, plan, tasks | Implement, then auditors check exit conditions; READY_TO_SHIP verdict and a conformance receipt | `/akka:ship` to the Akka runtime | Runtime provides durability, replication and scaling for every component | Guardrails, interaction log, controls and verdicts on the running system | Self-managed, BYOC, BYOK8s, Sovereign Cloud tier; SOC 2 Type II |

Each vendor's view ends where its product ends. AWS comes closest in breadth, but its path from code to production is
one the customer assembles, and nothing checks the generated system as a whole before release. Replit reaches
production but makes no resilience claims and keeps the control plane. Tessl has moved to governing what agents
know, not what they deliver.

## Why one owner of idea, pipeline and runtime is faster

1. **The design space is fixed before generation.** A specification for Akka is written against a known component
   model: entities, workflows, views, agents, timers and endpoints. The AI chooses among a small set of composable
   parts with known behaviour, rather than among every framework, database and queue. Fewer choices mean less code,
   fewer defects, and a plan a reviewer can read in one sitting.
2. **The hardest requirements are not code the AI writes.** Durability, replication across regions, failover,
   scaling and back-pressure are properties of the Akka runtime. A system built on AWS gets its resilience from the
   infrastructure the generated IaC happens to choose; a system built on Replit gets none that is stated. On Akka, the
   generated business logic inherits them.
3. **The definition of done is machine-checked.** The organization writes one `policy.yaml`; projects may tighten it
   but never loosen it. Auditors check each exit condition and the pipeline returns READY_TO_SHIP or NOT_READY with a
   receipt. Review moves from reading code to reading a verdict and its evidence.
4. **Nothing is re-architected for production.** The system that passes on a laptop is the system that runs in the
   region, because the local runtime and the production runtime are the same runtime.

## Why it stays trustworthy after the build

The usual concern with AI-built systems is not the first release; it is the hundredth change. Akka answers that with
the same chain applied continuously:

- **Governance is continuous.** The guardrails, interaction log, controls and verdicts that apply at build time also
  apply in production, enforced by the runtime and logged by default.
- **Evidence is produced, not assembled.** Every change carries its spec, its plan, its verdict and its receipt;
  every agent call in production is in the interaction log. An auditor reads a record rather than commissioning one.
- **Production feeds the next change.** Traces, evaluations, cost and verdict changes from the running system flow
  back into Specify as the input to the next specification, and Optimize improves models against real traffic.
- **The system runs where the rules require.** Self-managed on bare metal, VMs, edge or Kubernetes; BYOC and BYOK8s,
  where application data stays in the customer's environment; or a Sovereign Cloud tier with country-isolated data,
  networking and operations.

## The expanded vision: a factory for every idea

Each idea gets its own factory, and each factory has the same stations:

| Station | What Akka provides | What it leaves behind |
|---|---|---|
| Idea | Topics and the Story of the system | A recorded intent |
| Specify | Spec, clarifications, owner decisions | A contract a business owner signs |
| Plan | Components chosen from the Akka model, phases, model tiers | A design an architect reviews in one sitting |
| Build | Tasks implemented by agents | Code, tests and run records with tokens and cost |
| Conform | Auditors against the organization's policy | READY_TO_SHIP and a conformance receipt |
| Ship | The Akka runtime, in the environment the customer chooses | A running system with stated resilience |
| Operate | Guardrails, controls, verdicts, interaction log | Evidence for regulators, continuously |
| Improve | Optimize, evaluations, replay | The next specification |

The factory is the same for an AI system and for any other IT system. Modernizing an existing system is one use of
it. Because every station is owned by one platform, the stations hand over records rather than files, and the time
between an idea and a governed production system is set by the business owner's decisions, not by integration work.

## What to measure

The measurement vendors stop at the merged PR. Akka can report what they cannot see:
- time from an approved specification to a READY_TO_SHIP verdict;
- first-pass conformance: the share of changes that pass every exit condition on the first run;
- waivers granted, and by whom;
- change failure and recovery in production, per system;
- verdict changes on the running system, and the time to restore them;
- tokens and cost per delivered change, not per PR.

## Claims to confirm before external use

| Claim | Status |
|---|---|
| Air-gapped operation | One line on akka.io's capabilities page; no install procedure; the managed platform is coordinated from akka.io |
| ISO 27001 | The capabilities page says annual certification; trust.akka.io lists it without status |
| FedRAMP, PCI | Not found |
| 99.9999% availability, RTO under one minute, zero RPO | Managed platform targets; BYOC sets them in the customer's agreement; replication between regions is asynchronous |
| Persistence throughput | 1M+ TPS (technical overview) and 1.4M TPS at 9 ms (resources page); benchmark detail page returns 404 |
| Sovereign Cloud | A tier on akka.io's platform page; no country-scoped control plane described in the docs |
| Guidance for financial services, government, healthcare | Not found in the docs |
| Evaluation and red-team tooling | Requires contacting Akka support |

## How competitors could close the gap

- **AWS** could join Kiro, Transform and a deployment path into one product. Its runtime would still be AWS only, and
  resilience would still depend on the services the generated infrastructure picks.
- **Replit** could take BYOC to general availability. Its control plane and model inference would still stay with
  Replit, and it states no resilience targets.
- **Tessl** could attach its verifiers to a deployment partner. It would still own no runtime.

The part that is hard to copy is the runtime with stated guarantees, which runs where the customer chooses and
enforces the same governance in production that the pipeline checked at build time.
