# Akka platform: verified facts for the vision document

Gathered 2026-11-17. `L/` = `C:\Users\tyler\ai-console\samples\loan-origination\akka-context\`.
`P/` = `C:\Users\tyler\.claude\plugins\marketplaces\akka-ai-marketplace\`.
Quotes are verbatim where marked. Web facts were read through WebFetch summaries; re-check exact wording before publishing.

## 1. Deployment options

- **Five options (current public docs):** Self-managed (you run it; bare metal, VMs, containers, PaaS or edge), Serverless (Akka with AAO, multi-tenant, Akka's cloud account), Dedicated (Akka's cloud account, single-tenant), BYOC (your AWS, Azure or GCP account, single-tenant), BYOK8s (Akka operates the platform, you own the cluster). "In BYOC and BYOK8s, application data stays in your environment." "Dedicated infrastructure for regulatory or data-sovereignty requirements, in Dedicated, BYOC and BYOK8s." Source: https://doc.akka.io/deployment/index.html
- **Local docs, three models:** Development (local), Self-managed operations ("virtual machines, containers, PaaS, edge, unikernels, or Kubernetes"; you configure routing, certificates, networking, persistence), Akka Automated Operations (AAO, "in your VPC or serverless"). "Behaviour remains consistent across them, and code changes are not needed when switching modes." Source: `L/concepts/deployment-model.html.md`
- **Feature matrix** (Self-managed vs AAO in your VPC vs AAO serverless): bare metal, VMs, edge, containers, PaaS only self-managed; multi-region, auto-elasticity, certificate/key rotation, no-downtime updates only AAO; OIDC user management only AAO. Source: `L/operations/index.html.md`
- **Self-managed needs** a license key and a Postgres database; "Cloud and on-premises Kubernetes are supported." Source: `L/operations/configuring.html.md`
- **BYOC regions** run in the customer's AWS, Azure or Google Cloud account, exclusive to their workloads, not available to trial users. Source: `L/operations/organizations/regions.html.md`
- **Dedicated:** "Akka hosts and operates the platform and connects to you over a private data link." Source: `L/operations/production-readiness/index.html.md`
- **AAO across own data centers:** "You can operate on Akka's serverless cloud, inside your own VPC, or across your own data centers, and the operational model stays identical." Live moves include "federating a serverless deployment into your own VPC, and repatriating workloads back on-premises." Source: `L/akka-automated-operations.html.md`
- **Federation Plane dependency:** AAO has a Federation Plane at akka.io (organizations, billing, user access, key rotation, token issuance, deployment) and an Application Plane in the customer's accounts. "Application data stays isolated within your own environment and never reaches the Federation Plane." If the Federation Plane is unavailable, "running applications continue without interruption." Source: `L/operations/technical-overview.html.md`
- **Private Kubernetes API:** Teleport reverse tunnels, "No public Kubernetes API endpoints", "Cloud-portable, works across AWS, GCP, Azure, and on-premises." Source: `L/operations/production-readiness/byoc/shared-responsibility.html.md` (Appendix C)
- **Sovereign:** AAO is for when "You operate under regulatory or data-sovereignty constraints that demand dedicated infrastructure." Source: `L/operations/akka-platform.html.md`. Marketing tier "Sovereign Cloud: Country isolated data, networking, and operations", with active-active HA/DR and "a sovereign plane". Source: https://akka.io/platform/overview. Homepage: "Workloads run within defined geographic, security, and infrastructure boundaries." Source: https://akka.io/
- **Air-gapped:** listed on the capabilities page with "No internet dependency"; sovereignty "Customer controls all data plane". Source: https://akka.io/platform/capabilities. **Not found in the docs** (no air-gapped install procedure in local docs or doc.akka.io). Note the tension with the AAO Federation Plane at akka.io; an air-gapped install is presumably self-managed, but no source says so.

## 2. Resilience and scalability

- **Clustering:** no service mesh; elastic scaling, failover, split-brain handling, zero-trust communication, conflict-free replication. Source: `L/concepts/deployment-model.html.md`. No primary node; "brokerless, encrypted gRPC messaging". Source: `L/akka-internals.html.md`
- **Multi-region:** replicated reads (one primary region per entity; request-region or pinned-region primary selection, with strong consistency on switch-over) and replicated writes (every region writes, via CRDTs). Events replicated over brokerless gRPC with sequence numbers for "correct ordering and exactly-once processing". Source: `L/concepts/multi-region.html.md`. Self-managed: "a region maps to one cluster"; multi-region is AAO only. Source: `L/concepts/deployment-model.html.md`, `L/operations/index.html.md`
- **Active-active:** "Active-active state across regions" (https://akka.io/platform/capabilities); "Managed active-active HA/DR" (Business Continuity tier, https://akka.io/platform/overview).
- **Event-sourcing durability / recovery:** AAO snapshots state and captures changes; a failed component is restored by replaying the latest snapshot plus captured changes. Source: `L/akka-automated-operations.html.md`
- **Published figures (AAO, managed platform):** "99.9999% availability target — six nines, measured across regions"; "Sub-one-minute RTO"; "Zero-byte RPO — event-sourced state is replicated across regions." Source: `L/operations/akka-platform.html.md`. **Caveats in the same docs:** BYOC "RTO and RPO targets are defined in the customer's agreement" (`L/operations/production-readiness/byoc/shared-responsibility.html.md`); the agreement and the "Federation Plane SLA Policy" "remain the authoritative statement of what is committed" (`L/operations/production-readiness/index.html.md`); doc.akka.io deployment page says "Replication between regions is asynchronous" and recovery targets are set "in your agreement with Akka" (https://doc.akka.io/deployment/index.html).
- **Six nines blog (2025-02-05):** "Many Akka customers can achieve (and have achieved) 99.9999% availability"; "never experiencing a Sev1 outage that led to data loss in 15 years". Not scoped to an environment. Example BYOC profile: p99 read 8 ms, p99 write 14 ms. Source: https://akka.io/blog/build-and-run-apps-with-6-9s-availability
- **Throughput:** persistence "benchmarked past 1M TPS"; "Scales and shards to well past 1M writes/sec at <20ms latency"; default 3 instances per service across AZs. AAO scope. Source: `L/operations/technical-overview.html.md`. Resources link: "Akka Performance Benchmarks — 1.4M TPS, 9ms latency, $11.77 per 1K TPS" (`L/resources.html.md`, pointing to https://akka.io/akka-performance-benchmark; benchmark detail page not verified, one URL returned 404). A "10 million TPS" agentic claim appeared only in search snippets; **not verified**.

## 3. Regulated environments

- **SOC 2 Type II** for the Akka Platform, report under NDA; **SOC 3** public; annual third-party pen test. Sources: `L/operations/production-readiness/byoc/shared-responsibility.html.md` (section 11), https://trust.akka.io/
- **ISO 27001:** capabilities page says "Annual certification" (https://akka.io/platform/capabilities); trust.akka.io lists ISO/IEC 27001/27002 only among standards without stating certification status. **Conflict: confirm before citing.**
- **HIPAA:** "BAA available on request" (https://akka.io/platform/capabilities). trust.akka.io lists HIPAA, PCI DSS, DORA, EBA ICT guidelines, NIS2, EU AI Act, ISO/IEC 42001, NIST CSF 2.0 as standards and says Akka pursues "attestation or certification of 50 compliance standards", without per-standard status. **PCI certification: not found. FedRAMP: not found.**
- **Data residency:** "Customer data is stored within the cloud region(s) configured for the customer's installation. Multi-region installations replicate within customer-selected regions only." Dedicated database resources per customer. Source: BYOC shared responsibility (above). Region-scoped routing for GDPR and CCPA: `L/akka-automated-operations.html.md`.
- **Encryption:** at rest via cloud KMS, Akka-managed or customer-managed keys (CMEK); TLS in transit; inter-region mTLS; extra layer for secrets; DEK/KEK rotation. Sources: `L/operations/technical-overview.html.md`, BYOC shared responsibility.
- **Audit:** Akka delivers control-plane audit events; Teleport logs all authentication and API calls. Source: BYOC shared responsibility / checklist.
- **Guidance by industry:** readiness checklists ask for data classes "(PII, PHI, financial, GDPR or EU AI Act regulated)" (`L/operations/production-readiness/byoc/checklist.html.md`). Homepage names Manulife (insurance) and Dojo (payments), and an EU AI Act / Singapore IMDA claim (https://akka.io/). **Dedicated guidance for financial services, government or healthcare: not found.**

## 4. Agent support

- Agents are a component: instructions, a model, tools (local functions, service calls, remote MCP tools); durable session memory; multi-agent delegation; Autonomous Agent component; MCP and A2A. Source: `L/akka-agents.html.md`
- **Guardrails:** "runtime-enforced checks", declared in configuration, applied to `model-request`, `model-response`, `mcp-tool-request`, `mcp-tool-response`; "every guardrail evaluation is recorded in logs, metrics, and traces"; cites EU AI Act. Source: `L/sdk/agents/guardrails.html.md`
- **Sanitization:** runtime PII masking in logs, model inputs and tool output; disabled by default. Source: `L/sdk/sanitization.html.md`
- **Interaction logging:** "All agent interactions with the model, including tool calls, are stored in an interaction log ... for visibility in the console, troubleshooting, and auditing"; on by default. Source: `L/reference/config/reference.html.md` (~line 243)
- **Evaluations:** LLM-as-judge agents returning `EvaluationResult` (`L/sdk/agents/llm_eval.html.md`); evalkit experiments with deterministic, heuristic and agentic evaluators, baselines, CI failure on regression (`L/testing/evaluation/`); red teaming with signed DSSE/in-toto evidence bundles (`L/testing/red-teaming/attestation.html.md`). Evaluations feature set requires contacting support and is marked as evolving.
- **Governance:** guardrails and sanitization described as runtime governance; Enforced mode organization policy (section 5).

## 5. Spec-driven tooling

- Flow: `init → specify → clarify → plan → tasks → implement → build → inspect → deploy`, plus `/akka:analyze`, `/akka:review`, `/akka:converge`, `/akka:checklist`, `/akka:issues`, `/akka:reliability`, `/akka:docs`. Constitution file holds project rules. Follows the spec-kit pattern. Source: `L/sdk/spec-driven-development.html.md`
- **Modes:** À la carte (default; exit conditions dormant) and Enforced (definition of done required and gated). Source: same.
- **Definition of done → exit conditions → auditors.** Every exit condition is a binary `pass` predicate. Auditor kinds: introspective, provisioned (harness asset in `.akka/harnesses.lock`), delegated (attestation). DoD types in three tiers: Product (Functional, Data Integrity, Reliability, Performance, Security & Compliance, Operability, Experience), Project (Documentation & Training, Repository Hygiene, Pipeline & Scanning, Code & Test Health, Environment & Dependencies), Process (Process Integrity, Build Efficiency). Two locked gates: auditor coverage and adversarial adequacy review. Source: `L/sdk/enforced-mode.html.md`
- **Conform / ship:** verdict is READY_TO_SHIP or NOT_READY; `/akka:ship review|release` runs in-scope auditors then the organization's declared ship steps; writes a **conformance receipt**. Source: `L/sdk/enforced-mode.html.md`, `P/plugins/akka/commands/conform.md`
- **Enterprise governance:** a `policy.yaml` in the organization's own repo, distributed via managed setting `governance-policy-url`; developers can tighten but never loosen; the organization's CI is "the enforcement backstop". Source: `L/sdk/enforced-mode.html.md`
- **Harnesses:** `/akka:harnesses` generates CI workflows, scanner configs, supply-chain steps and content style packages into `/harnesses/<surface>/`, records them in `.akka/harnesses.lock`; the engine verifies them deterministically and does not call a model. Source: `P/plugins/akka/commands/harnesses.md`
- **Not found locally:** the `reference/specify/*` pages (catalog, policies, auditors) linked from the docs are absent from every local akka-context folder; not fetched from doc.akka.io.

## Not found

- Air-gapped installation procedure or documentation (only a marketing line).
- FedRAMP; PCI DSS certification; ISO 27001 status consistent across sources.
- Industry-specific guidance for financial services, government or healthcare.
- A private or country-scoped Federation Plane for Sovereign Cloud.
- Verified source for a "10 million TPS" agentic figure.
