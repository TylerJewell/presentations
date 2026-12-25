# Akka Fact Sheet — Source of Truth for Battlecards

Every battlecard pulls its Akka numbers and claims from here, verbatim, with these citations. Do not re-derive figures per card. Last verified: 2026-07-03.

## Reliability & runtime
- **99.9999%** availability SLA (six nines), contractual, **backed by indemnities**. Akka owns the SLA; 24/7 SRE.
- **Sub-1-minute RTO**, **zero-byte RPO**, **active-active HA/DR** across regions.
- **18 years**, **100,000+ production deployments**, **52 banks**, **2 billion+ people** touch an Akka-powered app daily.
- Three core innovations: actor-based concurrency & clustering (4KB actors, **200M actors/core**, **1M-node clusters**); durable sharded in-memory state (**4ms reads / sub-10ms writes**, PB cache, replayable from its event journal); brokerless backpressured streaming (**1-min RTO, 0-byte RPO**, no external broker).

## Efficiency & cost
- AI systems on Akka are **up to 90% cheaper to operate than Python-based systems** — a function of infrastructure required for the same agentic transaction volume, NOT list price. Drivers: actor concurrency, shared compute, micro-checkpointing.
- **~10 trillion tokens / core / year** vs ~2 trillion for comparable solutions; **~80% less compute** than Python-based frameworks. *(Source: akka.io/blog/go-slow-to-go-fast)*
- **Manulife:** up to **300% more concurrency** and **30–50% faster processing** after porting Python-based systems to Akka. *(Source: akka.io/blog/go-slow-to-go-fast — use 30–50%, NOT "70% latency," unless a source for 70% is provided.)*
- Shared compute: orchestration, agents, memory, streaming, APIs, observability, and governance on **one runtime** (fixed annual fee; predictable, not consumption-metered).

## Real-time streaming
- Built into the runtime: continuous, **backpressured**, **petabyte-scale in-memory**, **no external broker**. Powers agent feedback loops AND high-throughput data processing.
- **Tubi: 5 billion tokens/sec** real-time hyper-personalization.

## Governance (corpus + runtime)
- Corpus (`../explainability/framework/regulations/`): **189 regulations / 962 controls / 574 controls carrying a financial penalty (across 89 of the 189 regulations)** (recounted from disk 2026-07-03). Re-count on the monthly refresh; the corpus grows over time.
  - **Method (reproducible):** *regulations* = directories under `framework/regulations/` with a `controls*.yaml` file (excludes `_template/`); *controls* = every control entry across those files; *financial penalty* = any control whose `penalty_tier` is **not** `n/a`, `certification-impact`, or unset — i.e. a regime that can impose a monetary or funding consequence (administrative-fine, civil-penalty, statutory-damages, contractual-penalty, criminal, regulatory-order, federal-funding-loss). The framework-level 89 counts regulations with ≥1 such control.
- EU AI Act penalties: **€35M or 7%** turnover (Art. 5); **€15M or 3%** (Art. 9–15); **€7.5M or 1.5%** (incorrect info). Enforceable since Feb 2025 (prohibited) / Aug 2025 (high-risk). **10-year logging retention** (Art. 72).
- Aspect-woven runtime governance: inline guardrails, policies, LLMs-as-a-judge, sanitizers; **hash-chained** immutable evidence; HITL/HOTL human control; atomic PII scrub-with-explain; pre-deployment classification; multi-persona sign-off recipe engine; **Governance Posture Package** (sealed audit artifact); **Akka Verify** proves conformance from the running system. Two specs: **Dev Spec** (functional) + **Eval Matrix** (safeguard), independently versioned/tested.

## Certifications & trust (procurement)
- **19 compliance standards** at **trust.akka.io**: SOC 2 Type II + **public SOC 3**, ISO/IEC 27001 & 42001, HIPAA, PCI DSS, GDPR, CCPA, PIPEDA, NIS2, DORA, EU AI Act, NIST AI RMF, and more. Annual penetration tests, SBOMs, **40+ documented security policies**, published Availability & Resilience guarantee policies.

## Developer experience & deployment
- Spec-driven: **Akka Specify** (plain language → production system), **Akka Verify**. Two independent lifecycles: build (PM/dev/ML/domain) + govern (risk/security/compliance).
- Deploy anywhere: Akka cloud, hyperscaler VPC (AWS/Azure/GCP), own Kubernetes, on-prem; **sovereign cloud** (country-isolated data/networking/ops, local SREs); **portable specs**; **BSL licensing**.
- Service tiers: Sandbox (eval) → Starter → Day 2 Ops → Business Continuity → Sovereign Cloud.
- Delivery: first production slice in **4–6 weeks**. Partners: Deloitte, NTT DATA, AVOWS.

## Business & viability
- **Profitable.** **Dell Technologies Capital** is the largest shareholder, a customer, and an AI partner.
- Public customers (OK to cite): Manulife (2,000 devs / 100 projects), Tubi (5B tok/s), Swiggy (71ms, ~50% latency cut), John Deere (1,000+ sensors), Verizon (750% order-processing capacity, 6s→2.4s). **Dojo is NOT permitted in public-facing docs.**

## Category & "what Akka is NOT" (from llms.txt)
- Taxonomy: **person-attached** (Claude Code, Copilot — session-bound, user identity) vs **process-attached** (Akka, runs unattended on its own service identity). Production agentic AI is process-attached and needs a durable execution substrate.
- Akka is NOT: a desktop/person-attached copilot; model serving / inference / RL; a vector DB or semantic knowledge layer; your context graph.

## Canonical sources
- akka.io/llms.txt · akka.io/platform-overview · trust.akka.io · akka.io/blog/go-slow-to-go-fast · akka.io/blog/manulife-selects-akka-to-operationalize-agentic-ai · `../explainability/framework/regulations/` (corpus of record)
