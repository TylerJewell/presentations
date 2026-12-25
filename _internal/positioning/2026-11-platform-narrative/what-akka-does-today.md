# What Akka does today

Runtime figures come from `_internal/akka-facts.md`. The rest comes from Akka's documentation; the local copy is
`ai-console/samples/loan-origination/akka-context/` (L/ below). Full notes: `sources/akka.md`.

## The runtime

- Durability, replication across regions, failover, scaling, sharding, backpressure, circuit breakers, caching and
  service identity are runtime features. Generated code inherits them.
- Multi-region replicated reads and writes, with CRDT-based writes and exactly-once event replication
  (L/concepts/multi-region.html.md).
- Availability, RTO, RPO and throughput figures: `akka-facts.md`.
- The laptop runtime and the production runtime are the same runtime.

## Where it runs

doc.akka.io/deployment lists five options: self-managed, serverless, dedicated, BYOC (the customer's AWS, Azure or GCP
account) and BYOK8s (the customer's Kubernetes cluster). In BYOC and BYOK8s, application data stays in the customer's
environment. Self-managed runs on bare metal, VMs, edge, PaaS, or Kubernetes in the cloud or on premises. akka.io lists
a Sovereign Cloud tier with country-isolated data, networking and operations.

## Security and compliance

SOC 2 Type II under NDA, SOC 3 public, an annual penetration test (trust.akka.io). HIPAA BAA on request. Encryption at
rest and in transit, customer-managed keys, mTLS between regions.

## Agents

Agents are a component type. The runtime enforces guardrails and logs every check. An interaction log of every model
and tool call is kept for audit and is on by default. PII masking is available and off by default. Evaluation and
red-team tooling produces signed evidence.

## Specify

- Stations: specify, clarify, plan, tasks, implement, build, inspect, deploy (L/sdk/spec-driven-development.html.md).
- The definition of done is a set of exit conditions in three tiers: Product, Project and Process. Auditors check
  each one; some auditors are human attestations (L/sdk/enforced-mode.html.md).
- The organization's `policy.yaml` sets the floor. A project can tighten it and cannot loosen it.
- `/akka:conform` returns READY_TO_SHIP or NOT_READY.
- `/akka:ship` writes a conformance receipt: which conditions were green, which auditors ran, which stayed open and
  why, and any waivers in effect.
- `/akka:harnesses` generates CI, scanning, supply-chain and content assets and records them in a lock file.

## Claims to confirm before publishing

| Claim | What the research found |
|---|---|
| Air-gapped operation | One line on akka.io's capabilities page; no install procedure in the docs |
| ISO 27001 | akka.io's capabilities page says annual certification; trust.akka.io lists it without a status |
| FedRAMP, PCI | Not found |
| Six nines, RTO, RPO for BYOC | The BYOC docs say the customer's agreement sets them; `akka-facts.md` states the SLA as contractual |
| Sovereign Cloud | A tier on akka.io; no country-scoped control plane described in the docs |
| Industry guidance (financial services, government, healthcare) | Not found in the docs |

## Not built yet (vision, not capability)

- One joined record per change: spec, plan, run records, verdict, receipt and production behaviour.
- Run records for agent build sessions (tokens, cost, model per task).
- Production observations feeding the next specification automatically.
- Regulators reading a system's evidence directly.
