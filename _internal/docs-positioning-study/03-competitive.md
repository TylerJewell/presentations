# Competitive collateral: positioning study for the docs refactor

Prepared 2026-10-14 for the audit of the docs "About Akka" (ROOT) and "Understanding" (concepts) sections. Sources are the battlecards, the public comparison pages, the partner stories, and the internal battlecard and partner guides in `C:\Users\tyler\competition`. All paths below are relative to that repository unless stated.

Recency comes from `git log` for tracked files. `_internal/` is git-ignored, so its dates are file modification times.

---

## 1. Competitive landscape

### Collateral types

- **Battlecards** (`battlecards/battlecard-<rival>.md|.html|.pdf`) are dense sales collateral with sources, GitHub issue numbers, funding data and FAQs. The style guide calls them external-register documents (`_internal/battlecard-style-guide.md` rule 12), and the compare-page guide calls them "sales-rep collateral (dense, internal)" (`_internal/compare-page-authoring-guide.md`).
- **Public comparison pages** (`comparisons/compare-<rival>.html`, mirrored without changes in `comparisons/hubspot/`) are akka.io pages at canonical URLs `akka.io/compare/akka-vs-<slug>`. `comparisons/index.html` stamps every page "Last updated 2026-08-07".
- **Internal enablement** covers `_internal/aws-hipaa-ai-gap.html` (field only), `_internal/partner-enablement-brief.html` (channel partners, confidential), and `_internal/battlecard-service-tiers-internal.html` (Akka sales only, pricing).

Every battlecard `.pdf` was last regenerated 2026-07-18 (2026-07-18 12:15 for Orkes). Every `.md` and `.html` was edited after that date, so every PDF is stale.

### Rivals by category

| Category | Rival (product compared) | Battlecard visible date / last commit | Public page last commit | Wedge stated in `_internal/battlecard-roadmap.md` |
|---|---|---|---|---|
| Agent framework | LangChain (`langchain` OSS, LangGraph, LangSmith, LangSmith Deployment) | "June 2026" / md 2026-07-26, html 2026-08-11 | 2026-10-13 | "A framework, not a platform — you own production" |
| Agent framework | CrewAI (OSS + AMP control plane) | "June 2026" / 2026-07-26 | 2026-10-13 | "Multi-agent prototyping framework; no runtime, HA/DR, or governance" |
| Agent framework | LlamaIndex (framework + LlamaCloud) | "June 2026" / 2026-08-11 | 2026-10-13 | "RAG / data framework, not an agentic runtime" |
| Agent framework | PydanticAI (+ Logfire) | "June 2026" / 2026-07-26 | 2026-10-13 | "Typed Python agent framework; prototyping-grade" |
| Agent framework / app toolkit | Vercel AI SDK (+ AI Cloud, Fluid Compute, Workflow DevKit) | "June 2026" / 2026-07-26 | 2026-10-13 | "TypeScript dev SDK + serverless hosting … you own production" |
| Durable-execution engine | Temporal (OSS + Temporal Cloud) | "June 2026" / 2026-07-26 | 2026-10-13 | "One part (orchestration); it does not constitute a system" |
| Durable-execution engine | Orkes Conductor | "June 2026" / 2026-07-26 | 2026-10-13 | "One layer, not a system — same shape as Temporal" |
| Workflow automation | n8n | "June 2026" / 2026-07-26 | 2026-10-13 | "Visual workflow automation; doesn't scale to agentic production" |
| Hyperscaler agent suite | AWS Bedrock AgentCore | "June 2026" / 2026-08-11 (tagline only) | 2026-10-13; cost table added 2026-08-31 | "Assembled AWS services you wire and operate; AWS-locked" |
| Hyperscaler agent suite | Azure AI Foundry Agent Service (now Microsoft Foundry) | "June 2026" / 2026-07-26 | 2026-10-13; cost table 2026-08-31, corrected 2026-09-04 | "5+ services to stitch together … Agent Service has no HA/DR SLA" |
| Hyperscaler agent suite | Google Gemini Enterprise Agent Platform (formerly Vertex AI) | "August 2026" / 2026-08-07 (rebuilt) | 2026-10-13; cost table 2026-08-31, corrected 2026-09-04 | "A bundle of pieces … under a 2026 rebrand" |
| Data and AI infrastructure (complement and rival) | Databricks Mosaic AI / Agent Bricks | "June 2026" / 2026-08-11 | 2026-10-13 | "Lakehouse with agents bolted on; partly a layer below Akka" |
| Data and AI infrastructure (complement and rival) | NVIDIA NIM, NeMo, NeMo Agent toolkit, AI Enterprise, Blueprints | "June 2026" / 2026-07-26 | 2026-10-13 | "Inference + microservice toolkits … Akka is explicitly not model serving" |
| SaaS application agents | Salesforce Agentforce | "June 2026" / 2026-08-11 | 2026-10-13 | "SaaS app-layer agents locked to the Salesforce data model" |
| Akka's own tiers (no rival) | Service tiers and delivery models | "July 2026" / 2026-07-18 | none | n/a |

### Alternatives named without a battlecard

- **Durable-execution add-ons:** DBOS, Prefect, Restate, Temporal (as PydanticAI's delegated engines), Diagrid/Dapr for CrewAI (`battlecard-pydantic-ai.md`, `battlecard-crewai.md`, `battlecard-llamaindex.md`).
- **Evaluation and observability products:** Arize, LangSmith, Phoenix, Datadog AI observability. The collateral calls them "a second evidence plane" and "a second trace store because the runtime can't explain itself" (`battlecard-service-tiers.md` Q&A; `_internal/partner-enablement-brief.html` "Eval-led" hook).
- **Streaming infrastructure:** Kafka, Flink and Kinesis appear as bolt-ons in `battlecard-langchain.md`. Event Hubs and Service Bus appear on Azure.
- **AI databases:** "RegattaDB / new AI databases". The response given is "A database is 20% of the stack" (`partner-enablement-brief.html`, Competitive Landmines).
- **Labor-led delivery:** the category is staff augmentation, forward-deployed engineers and time-and-materials integrators. The recipe forbids naming any integrator in battlecards (`_internal/battlecard-specify-overlay-recipe.md` §3).
- **AWS HIPAA artifacts:** Audit Manager HIPAA frameworks, AWS Config conformance packs and Security Hub, covered in `_internal/aws-hipaa-ai-gap.html` (modified 2026-08-25).

---

## 2. Each category in detail

Every battlecard carries the same block of Akka claims (section 3). The entries below record what is specific to each category.

### 2a. Agent frameworks: LangChain, CrewAI, LlamaIndex, PydanticAI, Vercel AI SDK

**Strengths Akka concedes.**
- LangChain is "the fastest way to a prototype". Its v1.0 (October 2025) carries a no-breaking-changes commitment until 2.0. LangGraph has checkpointers, `interrupt` and resumable runs. LangSmith provides tracing, evaluators, EU residency and SOC 2 (`battlecard-langchain.md`, "What LangGraph provides" and "What LangSmith provides").
- CrewAI is "fast and ergonomic to a working multi-agent demo, and that is its genuine strength", and it reports use across a large share of the Fortune 500 (`battlecard-crewai.md`).
- LlamaIndex is "a strong RAG / data framework" and "best-in-class retrieval layer" (`battlecard-llamaindex.md`).
- PydanticAI's "type-safe DX is a real strength" (`battlecard-pydantic-ai.md`).
- The Vercel AI SDK has "outstanding developer experience", "genuinely best-in-class". AI SDK 6 adds agents, human-in-the-loop tool approval and MCP (`battlecard-vercel-ai-sdk.md`).

**Akka's stated differentiators.** "Framework vs. platform: you own production." The framework leaves the customer to build and operate the durable runtime, HA/DR, state store, streaming, governance and the pager. Specific technical wedges:
- **LangGraph:** state is checkpointed to an external database "on every step — tens of ms, up to ~150ms as state grows". Akka holds state "embedded in memory … 4ms reads / sub-10ms writes". The card cites four open GitHub defects (#7094 memory leak, #5672 state loss, #3716 Postgres checkpointer errors, #7714 serialization bloat).
- **CrewAI:** `@persist()` saves flow state, but "crash recovery is not built in … the inner agent loop is not persisted". Diagrid sells a Dapr product to fill the gap.
- **LlamaIndex:** Workflows "do not auto-checkpoint". DBOS durability is "replay-based, at-least-once". Akka claims "exactly-once recovery semantics" (`battlecard-llamaindex.md` availability table; `compare-llamaindex.html` State & memory row).
- **PydanticAI:** durability is "delegated" to Temporal, DBOS, Prefect or Restate.
- **Vercel:** Fluid Compute functions time out at 800 seconds (504 error). Workflow DevKit replays an event log into isolated routes.

**Proof offered.** Akka's runtime dates from 2007 and claims 100,000+ deployments, 52 banks, and "systems 2 billion people use daily". Manulife reported "up to 300% more concurrency and 30–50% faster processing" after porting from Python. The SLA comparison is 99.5% (LangChain, ~43.8 h a year) against 99.9999% (~31 s).

**When to choose each** (public pages, "Pick for where you are"):
- Choose the framework "when you are prototyping or exploring agent patterns, when the system is internal or low-stakes enough that some downtime is fine … when you want low-level control over each one" (`compare-langchain.html`; the same text appears on CrewAI and PydanticAI).
- Choose LlamaIndex when "the job is connecting, parsing, indexing, and retrieving your data".
- Choose Vercel for "streaming chat UIs and front-end model wiring in TypeScript".
- Choose the platform "when the system has to stay up, survive failure, and recover on its own, and when it has to pass an audit and enforce governance while it runs".

### 2b. Durable-execution engines: Temporal, Orkes Conductor

**Strengths Akka concedes.**
- Temporal is "an excellent durable-execution engine". Temporal Cloud HA namespaces carry a 99.99% SLA, sub-1-minute RPO and ~20-minute RTO: "That is real, and it is a meaningful improvement" (`battlecard-temporal.md`).
- Orkes has "a genuine maturity advantage in orchestration": Netflix lineage since 2016, 13,000+ GitHub stars, up to 99.99% on multi-region clusters (`battlecard-orkes.md`).

**Akka's stated differentiators.**
- **Scope.** Temporal and Orkes cover orchestration only. Agents, memory, streaming, the API layer and governance are integrated by the customer, whose SLAs differ or do not exist.
- **The "Determinism Tax"** (Temporal). Workflow code "must be strictly deterministic … because recovery works by replaying history". LLM calls must be wrapped in activities. "Akka's SDK provides durability and fault tolerance without imposing a determinism constraint … state is event-sourced and the runtime handles recovery" (`battlecard-temporal.md`; `compare-temporal.html` Programming model row).
- **Memory.** Temporal has "None native — bolt-on (~200ms)". Akka has 4ms/sub-10ms.
- **Orkes state.** It sits in external Redis, Elasticsearch, Postgres, MySQL or Cassandra. Streaming is CDC to external brokers with "worker-polling task queues".
- **Billing.** Temporal bills per action ($50→$25 per million).

**Proof offered.** The same block as the frameworks, plus the funding contrast: Temporal raised a $300M Series D at $5B, and Orkes a $60M Series B. Akka is "profitable and self-funding".

**When to choose each.**
- Choose Temporal "when the work is orchestrating steps and the agents are not autonomous … and to keep workflow code strictly deterministic" (`compare-temporal.html`).
- Choose Orkes "when the work is coordinating steps and tools inside a larger system".
- The public pages frame Akka as "built on the same durable-execution principles Temporal is known for, extended to the whole system".

### 2c. Workflow automation: n8n

**Strengths Akka concedes.** n8n is "genuinely excellent for integrations and internal automations". It has 400+ integrations, self-hosting gives data control, and it raised a $180M Series C.

**Akka's stated differentiators.**
- The AI Agent node "is a wrapper over the LangChain JavaScript framework".
- Queue mode needs Redis and Postgres, with default concurrency of 10 per worker.
- A crashed worker leaves runs marked "crashed", with "no deterministic replay substrate".
- The SLA is 99.5% (~1.8 days a year).
- The Sustainable Use License is "not open source", with resale and embedding restricted.
- The Akka counter-claim names actors directly: "4KB actors at 200M actors/core across clusters up to 1M nodes" (`battlecard-n8n.md`).

**When to choose each.** Choose n8n "when you need quick, low-code internal automations … and triggering an LLM step inside a workflow is enough" (`compare-n8n.html`).

### 2d. Hyperscaler agent suites: AWS Bedrock AgentCore, Azure AI Foundry, Gemini Enterprise

**Framing rule.** Compare against the product family and never the company. "Do NOT use company-viability arguments". "A hyperscaler agent offering is a collection of services the customer must integrate, not an integrated platform" (`battlecard-style-guide.md` rule 11b).

**Strengths Akka concedes.**
- AgentCore Guardrails and Policy "are real and useful". Bedrock carries FedRAMP High and other certifications.
- Microsoft "has invested in AI governance". Purview Compliance Manager ingests the EU AI Act and maps controls.
- Gemini provides "strong infrastructure governance" (IAM, VPC-SC, CMEK, DLP), and its rebrand "is additive".
- The AWS HIPAA page instructs: "Do not claim AWS provides nothing for AI governance."

**Akka's stated differentiators.**
- **Integration burden.** AgentCore has seven modules plus Bedrock, Guardrails and Knowledge Bases. Foundry Standard setup requires Cosmos DB at ≥3,000 RU/s, AI Search, Storage and Key Vault. Gemini combines ADK, Agent Studio, Agent Engine and Model Garden.
- **SLA gaps.**
  - Bedrock: 99.9% on model APIs, measured by request errors.
  - Foundry: Microsoft documents "no availability or state durability SLA", "recovery point … can be total loss", and "Recovery is reconstruction, not promotion of a hot replica" (`battlecard-azure-ai-foundry.md`, quoting learn.microsoft.com).
  - Gemini: the Agent Runtime is "explicitly excluded from the SLA".
- **Lock-in.** IAM, VPC and the providers' proprietary APIs tie the system to one cloud.
- **Maturity.** AgentCore reached GA in October 2025, with Policy and Guardrails GA in June 2026. Foundry is mid-rebrand. Gemini has been "renamed five times".
- **Metering.** The public pages for these three (added 2026-08-31) carry a "What you pay for" table. It lists 15+ metered services as "Included" with Akka, and commodity compute (EKS, EC2, S3) as what Akka consumes.

**Proof offered.**
- The Azure card quotes Azure outages: Front Door on 2025-10-29, and Azure OpenAI multi-region on 2026-05-29.
- Manulife "evaluated Azure AI Foundry … and chose Akka" (`partner-enablement-brief.html`). The public Azure card states Manulife's selection without naming Foundry as the loser.
- The Gemini card uses Fox (150,000 → 22,000 cores), Swiggy (144ms → 71ms at 22% fewer tokens), Dojo and Manulife (2,000 developers in 6 countries).

**When to choose each.**
- Choose the hyperscaler suite "when you are committed to AWS [Azure/GCP] and want to stay there … and your team is ready to provision, bill, and operate each of those services and own the seams" (`compare-aws-bedrock.html`, `compare-azure-ai-foundry.html`, `compare-google-gemini-enterprise.html`).
- Choose Akka "when a regional outage cannot mean losing agent state", or when the system must run on any cloud.

### 2e. Data and AI infrastructure: Databricks, NVIDIA

**Position.** The collateral treats both as complement and rival.
- Databricks is "the tier agents read from". Akka is "the tier agents run on".
- For NVIDIA, "NVIDIA serves and accelerates the model. Akka runs the application that uses it."
- Both cards state that Akka "is explicitly not a vector database, a semantic knowledge layer, a model-serving / inference engine, or a context graph" (`battlecard-databricks.md`). The NVIDIA card adds RL and GPU runtime to that list (`battlecard-nvidia.md` "Akka Complements NVIDIA Inference").

**Strengths Akka concedes.**
- The Databricks lakehouse is "mature and widely adopted". Unity Catalog governs agents and tools as catalog assets.
- NVIDIA NIM is "best in class" for inference and "mature and dominant".

**Akka's stated differentiators.**
- **Databricks agent state.** Databricks agents are "stateless by design", and session history is re-read from Lakebase Postgres at the start of every turn.
- **Databricks DR.** DR is active-passive, with RTO under 1 h and RPO under 15 min. Model Serving endpoints are excluded from managed DR.
- **Databricks governance.** Databricks offers "data governance". Akka offers "runtime EU AI Act enforcement".
- **NVIDIA SLA.** AI Enterprise carries a "support-response SLA (4-hour, 8x5)" and no uptime SLA. The NeMo Agent toolkit is "~15 months old".

**When to choose each.**
- Choose Databricks "when the work is data and analytics … for storage, semantic retrieval, and hosted inference Databricks is the tier to build on" (`compare-databricks.html`).
- Choose NVIDIA "when your priority is serving and customizing models".

### 2f. SaaS application agents: Salesforce Agentforce

**Strengths Akka concedes.** Agentforce is "excellent inside Salesforce". The Einstein Trust Layer "is real".

**Akka's stated differentiators.**
- Agentforce agents are bound to CRM metadata and Data Cloud, which is a technical prerequisite.
- Reasoning and state live inside Salesforce.
- There is no contractual uptime SLA, only "commercially reasonable efforts".
- Billing is Flex Credits ($0.10 per action) or $2 per conversation.
- Governance is "scoped to the Salesforce ecosystem, not to the EU AI Act broadly".

**When to choose each.** Choose Agentforce "when the work lives inside Salesforce". The public page hero calls Akka "an open platform" (`compare-salesforce-agentforce.html`), the only page that uses that phrase.

### 2g. Service tiers and delivery: Akka's own positioning

`battlecards/battlecard-service-tiers.md` (2026-07-18) defines the five tiers and the two delivery models:
- **Tiers:** Starter (Akka cloud), Sandbox (customer VPC, no HA/DR, no SLA), Day 2 Ops, Business Continuity (active-active) and Sovereign Cloud.
- **Delivery models:** self-build is "spec-driven development". The delivered model is "Akka Specify … as a guaranteed outcome — in weeks, for one fixed price".
- **TCO model:** platform cores (Akka runtime overhead, customer cloud bill, not licensed) are separate from service cores (customer workload, licensed). "Akka is the only agentic platform that separates and discloses this."
- **Pricing:** the internal page lists bundle prices from Sandbox ($25K) to Sovereign ($1M) (`_internal/battlecard-service-tiers-internal.html`).

---

## 3. Recurring differentiators, ranked by frequency

Counts are files containing the phrase, out of 15 battlecard `.md` files and 14 public comparison pages (text extracted from HTML).

| Rank | Differentiator | Battlecards | Public pages | Exact phrasing used |
|---|---|---|---|---|
| 1 | Six-nines availability SLA owned by Akka | 15/15 | 14/14 | "a contractual 99.9999% availability SLA … backed by indemnities"; "~31 seconds" of yearly downtime; "Akka owns the SLA" |
| 2 | Sub-1-minute RTO, zero-byte RPO, active-active | 15/15 (active-active 14/15) | 14/14 | "active-active HA/DR; sub-1-minute RTO; zero-byte RPO" |
| 3 | Up to 90% cheaper to operate | 15/15 | 14/14 | "AI systems built with Akka are up to 90% cheaper to operate than Python-based systems — a function of the infrastructure required for the same agentic transaction volume, not list price" |
| 4 | Durable in-memory state at 4ms / sub-10ms | 14/15 | 14/14 | "Durable state held in memory, active-active replicated — 4 ms reads, sub-10 ms writes. Durability is a runtime property, not a database round-trip." |
| 5 | Fixed annual fee against consumption meters | 14/15 | 14/14 | "a fixed annual fee finance can forecast" |
| 6 | Continuous AI Intelligence (Akka Optimize) | 14/15 | 14/14 | "Akka Optimize keeps improving the AI after it ships … model leverage, data sovereignty, cost governance"; public: "so cost per task keeps falling as the system runs" |
| 7 | Governance enforced inline before the action | 14/15 | 14/14 | battlecards: "aspect-woven runtime enforcement"; public: "Observe, or enforce" / "Bolt on, or enforce"; "Risk teams define policies independently; the runtime enforces them on every action — HITL, HOTL, guardrails, evaluations — with no developer code, into tamper-evident storage" |
| 8 | One runtime replaces assembled parts | 15/15 | 14/14 | "Orchestration, agents, memory, streaming, APIs, observability, and governance on one runtime"; "you own every failure across those seams" |
| 9 | Track record since 2007 | 14/15 | 7/14 | "since 2007, 100,000+ deployments, 52 banks"; "the runtime behind systems two billion people use daily" |
| 10 | Built-in brokerless streaming with backpressure | 14/15 | 0/14 | "continuous, backpressured, petabyte-scale, in-memory, with no external broker" |
| 11 | Pre-deployment classification against a regulatory corpus | 14/15 | 3/14 | "classification against 190 regulations and 1,040 controls (671 carrying a financial penalty) before a system ships" |
| 12 | Evidence and audit artifacts | 14/15 | 3/14 (hash-chained); 14/14 (tamper-evident) | "hash-chained immutable evidence"; "a sealed Governance Posture Package"; "multi-persona sign-offs" |
| 13 | Akka Verify and Akka Specify named | 15/15 | 0/14 | "Akka Verify proving conformance from the running system"; "Two Lifecycles, One Certified System" (13/15) |
| 14 | Actor-based concurrency as the efficiency mechanism | 14/15 | 0/14 | "~10 trillion tokens per core per year versus ~2 trillion … ~80% less compute than Python-based frameworks"; "200M actors per core, clusters to 1M nodes" |
| 15 | Micro-checkpointing | 13/15 | 0/14 | "micro-checkpointing that minimizes retries" |
| 16 | 19 certifications | 14/15 | 0/14 | "19 standards — SOC 2 Type II + public SOC 3, ISO/IEC 27001 & 42001, HIPAA, PCI DSS, GDPR, NIS2, DORA, EU AI Act, NIST AI RMF" |
| 17 | Vendor viability | 14/15 | 0/14 | "Profitable … Dell Technologies Capital is largest shareholder, a customer, and an AI partner"; "Akka funds its roadmap and support from profit, not the next round" |
| 18 | Portability | 15/15 (sovereign) | 10/14 | "Any cloud, on-prem, or sovereign deployment; portable specs; BSL licensing" |
| 19 | "A system that compiles is ready to run in production" | 8/15 | 8/14 | "Everything an agentic system needs runs in one Akka runtime, so a system that compiles is ready to run in production." |
| 20 | Event-sourced recovery from a journal | 10/15 | 8/14 | "replayable from its own event journal"; "Event-sourced durable state; runtime handles recovery automatically" |
| 21 | Person-attached against process-attached agents | 3/15 | 0/14 | "Process-attached agents run unattended, on their own service identity … they must survive crashes, restarts, and infrastructure failures without losing their place" (`battlecard-langchain.md`) |

The public pages name Optimize and nothing else from the solution set. They drop actors, backpressure, micro-checkpointing, the regulatory corpus (kept on 3 pages), Verify, Specify and the certifications count. Public pages explain no efficiency mechanism; they state the 90% figure alone.

---

## 4. Public language against internal language

The public rules come from `_internal/compare-page-authoring-guide.md` (2026-10-13) and `.claude/skills/house-voice/SKILL.md`. The battlecard rules come from `_internal/battlecard-style-guide.md` (2026-07-03).

### Allowed in battlecards and removed from public pages

The compare guide strips the following: "GitHub issue numbers, 'founded 2023 / Series B' digs, euro-denominated penalty tables, the sources column, objection Q&A, per-defect call-outs."

Battlecards also carry these items, which the public pages omit:
- funding and valuation figures for standalone rivals (Temporal, Orkes, CrewAI, LlamaIndex, PydanticAI, Vercel, n8n);
- EU AI Act penalty tables;
- Common Questions FAQs;
- certification counts;
- Dell Technologies Capital and profitability.

Viability arguments are allowed only against standalone companies, never against AWS, Microsoft, Google, NVIDIA, Databricks or Salesforce (rule 11b).

### Rules for public pages

- **Spine.** Each page argues one category difference: "<Rival> is a <category>. Akka is a platform."
- **Contrast rule.** "A number appears only opposite the rival's counterpart … Never blurt a standalone Akka stat." Proof is the only one-sided section.
- **No praise.** Banned words include "best-in-class", "excellent", "world-class", "powerful", "great" and "does that well".
- **No migration or coexistence framing.** Banned: "keep your agent patterns", "carry over from <Rival>", "adopted incrementally", "run alongside your existing <Rival>". The rationale given is "There is no migration path and Akka does not run the rival's work."
- **Prose only.** Cards may not carry `<b>Label</b> fragment` bullet lists.
- **Naming.** "Say 'the Akka Agentic AI Platform,' never 'Akka Platform.'" The house-voice skill repeats the rule for comparison pages.
- **Proof roster.** Only Manulife, Tubi, Swiggy, John Deere and Verizon may appear. Dojo and Fluree are excluded.
- **Governance section.** It is "Akka's strongest differentiator; keep on every page." It must state that risk and compliance define policies "independently of the agents in a separate versioned lifecycle, no developer code", that the runtime enforces inline before the action, and that every call is "auto-traced into petabyte-scale tamper-evident storage".

### Rules for battlecards

- One competitor-specific wedge per card (rule 0).
- Every claim is sourced and dated.
- "Never say 'none / no X' when the truth is 'limited'" (rule 6). The guide cites the incident behind the rule: "We were burned by 'LangGraph has no durability' — it has checkpointers."
- Name only the two vendors in a card (rule 10).
- Remove the "Talk track" and "Objection Handling" labels (rule 13). The partner brief keeps both, which is permitted because it is a confidential channel document.
- Partner stories follow case-study rules: "no dates, no Sources" (`partners/PLAN.md`).

### Internal-only material

- `_internal/partner-enablement-brief.html` carries talk tracks and hearsay: "We've heard from accounts like Manulife that Microsoft has told them AI HA/DR is 2-3 years out". It also calls Manulife "Microsoft's largest Canadian customer".
- `_internal/battlecard-service-tiers-internal.html` carries prices and is marked "DO NOT SHARE".
- `_internal/aws-hipaa-ai-gap.html` gives AWS control counts that are "safe to quote" from AWS documentation.

---

## 5. Technical concepts used to differentiate

The table records how each concept is explained in the collateral and whether the collateral assumes the reader already understands it. "Assumes" means the term carries weight with no definition in the same document.

| Concept | How the collateral explains it | Assumes prior knowledge? | Docs page in the current nav that would own it |
|---|---|---|---|
| **Durable execution** | Defined only by contrast: rivals checkpoint to an external store or replay history. Akka provides durability "as a property of the runtime". No document says what Akka persists, when, or where. | Yes, in every card | `state-model`, `declarative-effects` |
| **Event sourcing / event journal** | Named as "replayable from its own event journal" and "state is event-sourced and the runtime handles recovery". It is never defined. | Yes | `state-model` |
| **Durable in-memory state (4ms reads / sub-10ms writes)** | "Embedded in-memory state, active-active replicated"; "Durability is a runtime property, not a database round-trip" (`compare-langchain.html`). No document explains how an in-memory store is durable or where the journal lives. | Yes. The phrase reads as a paradox without an explanation of journal plus in-memory cache. | `state-model` |
| **Determinism constraint** | Explained well in `battlecard-temporal.md` "The Determinism Tax": Temporal replays history, so workflow code must be deterministic. Akka "event-sourced … no determinism constraint". | Partly. The rival side is explained. The Akka side does not say how workflow recovery avoids replaying code. | `declarative-effects`, `ai-orchestration-patterns` |
| **Actor model / actor concurrency** | "In-memory processes that replicate across the cluster and survive node loss (200M actors per core, clusters to 1M nodes)" (`battlecard-langchain.md`); "4KB actors" (`battlecard-n8n.md`). Actors are the stated cause of the 10T-against-2T token figure. Public pages do not mention actors. | Yes. No card connects actors to the SDK components a developer writes. | `architecture-model`, `distributed-systems` |
| **Python density limit** | "GIL + process-per-worker = scale by adding VMs, not agents" (`partner-enablement-brief.html`). | Yes | none |
| **Shared compute** | "Runs APIs, agents, memory, orchestration, and streaming on one runtime rather than separately provisioned services, eliminating the duplicated infrastructure and idle headroom each standalone service carries" (`battlecard-langchain.md`). | No; it is explained | `architecture-model`, `deployment-model` |
| **Micro-checkpointing** | "Micro-checkpointing of durable actions resumes work from the last completed step instead of re-running it, minimizing retries" (`battlecard-langchain.md`). It appears in 13 cards and is defined only in that one. | Yes, and the term does not match any SDK name the docs use | `declarative-effects` or Workflows |
| **Multi-region active-active replication** | Asserted ("active-active across regions") with RTO and RPO numbers. Replication mode, conflict handling and consistency are never described. | Yes | `multi-region` |
| **RTO / RPO** | Expanded only in the service-tiers glossary. Cards use them as table labels. | Yes | `multi-region` |
| **Six-nines SLA** | Explained as downtime budgets (~31 s against ~52 min, ~8.8 h, ~43.8 h). The cards do not say which tier it applies to. The service-tiers card says Day 2 Ops is SLA-backed and carries no HA/DR. | No for the arithmetic; yes for the scope | ROOT "About" pages, `deployment-model` |
| **Backpressure / brokerless streaming** | "End-to-end backpressure, so fast producers never overwhelm slow consumers and no events are dropped under load" (`battlecard-langchain.md`). Other cards use the adjective "backpressured" with no explanation. | Partly | `distributed-systems`, `architecture-model` |
| **Exactly-once semantics** | Claimed once, against LlamaIndex's at-least-once DBOS integration: "exactly-once recovery semantics" (`battlecard-llamaindex.md`; `compare-llamaindex.html`). Never explained. | Yes | `state-model`; Consumers |
| **Process-attached against person-attached agents** | Defined clearly in `battlecard-langchain.md`: process-attached agents "run unattended, on their own service identity, triggered by events, schedules, or other systems; they must survive crashes, restarts, and infrastructure failures". | No; it is defined | `ai-agents` |
| **Aspect-woven / inline governance** | "Guardrails, policies, LLMs-as-a-judge, and sanitizers execute inline"; "enforces every policy inline at the agent boundary … before an action executes and block or escalate anything that does not pass". "Aspect-woven" is never defined. | Yes for "aspect-woven"; partly for "inline" | `governance-and-the-runtime` |
| **HITL / HOTL** | Expanded on public pages as "human-in-the-loop approvals, human-on-the-loop halt switches". Cards use the abbreviations alone. | Partly | `governance-and-the-runtime` |
| **Hash-chained, tamper-evident evidence** | Asserted ("hash-chained immutable evidence", "petabyte-scale, tamper-evident storage"). Chain construction and the storage location are not described. | Yes | `governance-and-the-runtime` |
| **Pre-deployment classification, sign-offs, Governance Posture Package** | Listed together: "classification against 190 regulations … multi-persona sign-offs; a sealed Governance Posture Package". LangChain adds "Declarative recipe engine with dossiers and quorum". None is defined. | Yes | `governance-and-the-runtime` (and whatever documents Verify) |
| **Two lifecycles: Dev Spec and Eval Matrix** | Diagrammed in most cards: a build lifecycle (functional contract) and a govern lifecycle (safeguard contract, "versioned and tested independently of the build"). LangChain names them "Dev Spec" and "Eval Matrix". The others name them "functional contract" and "safeguard contract". | No for the idea; the names are inconsistent | `governance-and-the-runtime` |
| **Continuous evaluation, routing, distillation, RL** | Optimize "grading live interactions and training smaller specialized models on your proprietary data … promotes one only when its graded quality holds and its token use falls" (`battlecard-google-gemini-enterprise.md` FAQ). Service tiers attribute "continuous evaluation, reinforcement learning … and distillation" to Verify. | Partly | No current concepts page covers evaluation |
| **"A system that compiles is ready to run in production"** | Asserted in 8 cards and 8 public pages as a consequence of "one runtime". | n/a. This is a promise about the developer experience that the docs either support or contradict. | ROOT, `architecture-model` |
| **Platform cores against service cores** | Defined well in `battlecard-service-tiers.md`. | No | `deployment-model` |
| **Live CVE patching, no-downtime rolling updates** | Service tiers only. Asserted. | Yes | `deployment-model` |
| **Portability, portable specs, BSL** | "The spec is the source of truth and enables agent portability across environments" (`battlecard-langchain.md`). "Spec" is never defined in the public pages. | Yes | `deployment-model`, ROOT |

The Understanding section would own most of these concepts, and the collateral defines very few of them. The concepts it does explain (shared compute, the determinism constraint on Temporal's side, process-attached agents, platform cores) are the exceptions.

---

## 6. Partners

`partners/` holds 17 story pages plus `PLAN.md` (single commit d125332, 2026-07-11; content files dated 2026-07-18). `PLAN.md` describes the move from a logo grid to "numbers-first narratives". It also states an open dependency: the partner-to-customer mapping "must come from Tyler / the partner team … do NOT fabricate". Only Deloitte–Manulife carries a named joint customer.

### Partner categories

- **Hyperscalers** (`aws.md`, `azure.md`, `gcp.md`). Each says "Run the Akka Agentic AI Platform on <cloud> — faster and cheaper". Akka "optimizes it to leverage Amazon Bedrock [Azure AI Foundry / Vertex AI] and … compute and storage primitives". Akka "runs on <cloud> and alongside its native AI services — the production platform the agents those services power actually run on." These pages present Bedrock, Foundry and Vertex as the model source that Akka uses. The battlecards present the same products as rivals.
- **Systems integrators and consultancies:** Deloitte, Infosys (Topaz), NTT DATA (Akka is "the engine of NTT DATA's Smart AI Agent Ecosystem"), PwC (agent OS), Twoday, Peperina, Scalac, VirtusLab, Improving (Akka partner since 2016; Norwegian Cruise Line), AVOWS and Far Networks. The template reads "Partner builds and delivers the AI. Their customers run it in production on the Akka Agentic AI Platform."
- **Government and resellers:** Carahsoft (220+ contract vehicles) and SHI.
- **Strategic customer-partner:** BAE Systems ("mission-critical agentic AI has one requirement: never fail").

### Claims every partner page repeats

- "10M TPS" benchmarked throughput.
- "3× faster delivery of production AI, on a third of the compute."
- "sub-second recovery."
- Pillar names "Never Fail" and "Self-Governing": "This is the Never Fail and Self-Governing platform: resilience, durable state, and policy controls are handled by the runtime".

None of these figures or pillar names appears in the battlecards.

### Partner enablement brief

`_internal/partner-enablement-brief.html` is dated "April 2026" in the body and modified 2026-08-11.
- **Ideal customer profile:** Global 2000, regulated industries, multi-region, "Past PoC; has stuck pilots".
- **Wedges:** HA/DR, the EU AI Act, "70-90% infra reduction (vs. hyperscaler) or ~90% (vs. Python frameworks)", and "rip-and-replace via Akka Specify".
- **Specify proof:** Dojo, Manulife ("rewrote 70% of an existing AI system in weeks with a 70% performance improvement") and Ntiva ("re-implemented n8n workflow designs in hours, scaled to 2,000 TPS").
- **Disqualifier:** "Pure model-vendor evaluations — we are a runtime, not a model provider."

---

## 7. Inconsistencies, stale claims and conflicts

### Regulatory corpus counts

Four sets of counts are in circulation:
- 189 / 962 / 574, recounted 2026-07-03 (`_internal/akka-facts.md` line 22, the stated source of truth);
- 190 / 1,040 / 671, used by 13 battlecards and 3 public pages;
- 190 / 1,230 / 742, `battlecard-google-gemini-enterprise.md`, whose commit 4602bc5 (2026-08-07) calls these "canonical" and adds "The other 14 cards still carry the old corpus figures";
- 704 → 877, `battlecard-roadmap.md`.

### Customer attribution

- **Tubi or Fox.** The 5B tokens/sec figure is credited to Tubi in 13 cards and on all 14 public proof bars. Commit 4602bc5 says "the case study says Fox throughout, including the 5B tokens/sec figure". Only the Gemini card uses Fox.
- **Swiggy.** The proof line "71ms order-assignment AI, ~50% latency reduction" differs from the Gemini card's "prediction latency 144ms → 71ms at 22% fewer tokens", which is credited to Optimize.
- **Manulife.** The collateral cites "2,000 developers across 100 projects", "2,000 developers in 6 countries", "up to 300% more concurrency, 30–50% faster" and "rewrote 70% … 70% performance improvement" (partner brief).

### Dojo

The compare guide and `akka-facts.md` line 38 forbid Dojo in public material. The Gemini battlecard, which the style guide treats as external register, names Dojo twice, and so does the partner brief.

### Product architecture language

- `battlecard-google-gemini-enterprise.md` states "Four solutions run on it … Any one of them can be used on its own, and all are delivered through the platform." House-voice says: "Never write that the solutions run on the platform … Never present a solution as usable on its own."
- All 14 public pages say "Akka Platform" in the proof lede and the close. No public page says "Akka Agentic AI Platform". The compare guide itself prescribes the banned lede, "A sample of agentic and real-time systems on Akka Platform:", which conflicts with its own §4 naming rule.
- The compare guide mandates the heading "Line by line: who owns production." House-voice bans "line by line" as "a repeated noun standing in for the scope".

### What Akka Specify is

- In `battlecard-service-tiers.md` and the overlay recipe, Akka Specify is the delivered and operated offering, and self-build is "spec-driven development".
- The LangChain FAQ says "Akka Specify lets a team describe the system in plain language and ship it in hours", which describes self-build.
- The partner brief says "Akka Specify (spec-driven development)".
- Commit b1610b2 reframed Specify as "spec-driven development AND delivery".
- The overlay recipe (2026-07-02) records a "Two Ways to Production" section added to the LangChain card. Neither the current `.md` nor the `.html` contains that section, so the recipe describes content that no longer exists.

### Verify and Optimize overlap

- Every card's "Two Lifecycles" section says "Akka Verify validates the running system against both specs and fine-tunes the AI from production data".
- The same card's "Continuous AI Intelligence" section credits Optimize with grading traffic and training smaller models.
- Both service-tiers documents credit Verify with "continuous evaluation, reinforcement learning … and distillation — cutting token cost up to 80%".
- The AWS HIPAA page gives Verify a third role: "25 HIPAA and CMS controls … 11 are enforced by the runtime alongside the agent and 14 run in the delivery pipeline".

### Model serving and inference

- `akka-facts.md` says Akka is not "model serving / inference / RL". The NVIDIA card repeats it ("Akka is not model serving, inference, RL, or a GPU runtime"), and the partner brief says "we are a runtime, not a model provider".
- The public AWS, Azure and Gemini pages (2026-08-31) say "Akka provides … AI routing, inference, and SLM training within a single integrated stack".
- Optimize "trains smaller specialized models".
- The hyperscaler partner pages say Akka uses Bedrock, Foundry or Vertex "for models".

### Commercial model

- Battlecards say "fixed annual fee" (14/15), and the public cost tables say "without metering".
- Akka Specify is sold at "one fixed price".
- Starter is "$2,500/mo + $0.37/instance-hour … Consumption" (internal tiers).
- The partner brief cost talk track says "Akka scales to zero when idle, so you only pay for what you use".

### Cost figures

- "Up to 90%" (battlecards).
- "70–90%" (partner brief).
- "A third of the compute" with "3× development velocity" (partner pages).
- "80% lower infrastructure cost" (Peperina).
- Fox at 150,000 → 22,000 cores, about 85% (Gemini card).

### Recovery time

- "Sub-1-minute RTO" (battlecards).
- "Sub-second recovery" and "recovers in under a second" (all partner pages).
- "1-minute RTO, zero-byte RPO" for streaming (LangChain "three core innovations").

### SLA and active-active scope

- Every card claims 99.9999% "entire platform" with active-active.
- `battlecard-service-tiers.md` lists Day 2 Ops as carrying "Contractual 99.9999% availability" with "HA/DR: … Day 2 Ops: none". Its glossary says "Only Business Continuity and Sovereign Cloud include active-active HA/DR".
- The internal tiers page puts Day 2 Ops at one production region.
- Buyers on Starter, Sandbox or Day 2 Ops do not receive the active-active posture the battlecards describe.

### Certification list

The standards behind "19" vary between cards:
- The Databricks card adds CCPA and PIPEDA.
- The AWS card lists a subset.
- Service tiers says "19+" and cites a "Singapore Agent Framework".

### EU AI Act timing and articles

- Most cards and `akka-facts.md` say high-risk obligations are enforceable "since August 2025".
- `battlecard-salesforce-agentforce.md` says "High-risk obligations are enforceable from August 2026".
- Every card attributes "a 10-year logging-retention obligation" to Art. 72. Art. 72 covers post-market monitoring. Ten-year retention attaches to technical documentation (Art. 18), and automatically generated logs carry a six-month minimum (Art. 19).
- Legal should confirm the dates and article numbers before any of them reaches the docs.

### Programming language

The Temporal card, the Vercel card and the public Temporal and Vercel pages say Akka code is "Natural Java/Scala" or "Java or Scala". The docs are the authority on which languages the SDK supports.

### Copy error on a public page

`compare-vercel-ai-sdk.html`, "Choose the toolkit when", reads: "Temporal fits when your team is ready to own the durable runtime, state, recovery, and governance". The paragraph is about Vercel.

### Coexistence

- Battlecards say "Akka can run alongside existing Temporal workflows" (Temporal, Orkes), "keep prototyping in CrewAI" and "Akka runs alongside [Azure]". The LangChain buyer table says "Adoption: Incremental; Akka can run alongside existing LangChain/LangGraph work".
- The compare guide bans the same framing publicly because "Akka does not run the rival's work".
- The Databricks, NVIDIA and LlamaIndex cards are built on complementarity.

### Overstatement against style rule 6

- Temporal: "Real-time streaming: None", "Governance / policy enforcement: None".
- LlamaIndex: "HTTP / gRPC API layer: None".
- AWS: "There are no seams to integrate."
- "No developer code" on 14 public pages, while the battlecards describe Specify "AI-assisted authoring".

### Praise against the voice rules

Several cards use "excellent", "best-in-class" and "genuinely" (Temporal, n8n, Vercel, Salesforce, LlamaIndex, NVIDIA). The style guide's voice rule 1 bans "genuinely earns", and the compare guide bans praise on public pages.

### Efficiency positioning

- Commit 05896a6 (2026-08-11) made "Scale AI, Efficiently" the overarching claim, replacing "Reliable AI for Every Industry".
- In the battlecards the commit changed only the footer tagline. Only the Gemini card (2026-08-07) leads with what the buyer stops paying for.
- The other 14 cards still open on SLA and scope.

### Stale dates

- Twelve cards show "June 2026" though they were edited in July and August.
- All PDFs date from 2026-07-18.
- `akka-facts.md` dates from 2026-07-03, with corpus counts older than both sets in use.

### Rival names in "vs" cards (rule 10)

- The PydanticAI card names Temporal, DBOS, Prefect and Restate.
- The CrewAI card names Diagrid.
- The NVIDIA card names LangChain, LlamaIndex and CrewAI.
- Service tiers names Azure, LangChain, Temporal and Arize.

### Install domain

The 2026-10-13 commit (b4aa596) added "install Akka from akka.ai" to every public page. The rest of the collateral uses akka.io.

---

## 8. Implications for the docs

### Concepts the docs must explain for the claims to work

1. **What durable state is in Akka.** The docs need to say where the event journal lives, when an event is durable, and what the 4ms read and sub-10ms write figures measure. Public pages say "Durability is a runtime property, not a database round-trip." If writes reach a journal store, the docs must state that, and marketing must narrow the claim to reads.
2. **Recovery without a determinism constraint.** The Temporal wedge depends on the reader understanding that Akka Workflows persist step state and resume from the last completed step. A reader who assumes history replay sees no difference. This is also the only plausible meaning of "micro-checkpointing", which the docs should either name or let marketing retire.
3. **Multi-region replication and the meaning of zero-byte RPO.** The collateral never says whether replication across regions is synchronous, or what happens to writes that are in flight during a regional loss. The `multi-region` page needs to state replication mode, conflict handling and the exact scope of "zero-byte RPO".
4. **Delivery semantics.** "Exactly-once recovery semantics" (LlamaIndex) must match what the SDK guarantees for entities, workflows, consumers and views. If consumers are at-least-once, the docs must say so, and the comparison page must be corrected.
5. **Actors beneath the SDK components.** Every efficiency claim (10T against 2T tokens per core, 80% less compute, 90% cheaper) traces to actor concurrency and shared compute. The docs need a page that maps components (Agent, Workflow, Event Sourced Entity, Key Value Entity, View, Consumer, Timer, Endpoint) onto actors, sharding and the cluster. The house-voice ban on naming actors was lifted 2026-08-02.
6. **Backpressure and brokerless service-to-service streaming.** The concept appears in 14 cards and on no public page. The docs should define backpressure in the sentence that first uses it, and say which mechanism carries events between services and regions.
7. **Process-attached agents.** `battlecard-langchain.md` defines the frame clearly, and it explains why durability matters for agents at all. `ai-agents` is the natural owner.
8. **Governance at the runtime.** `governance-and-the-runtime` has to separate what the SDK runtime enforces (guardrails, sanitizers, LLM-as-judge, HITL and HOTL, interaction logging) from what Verify and Specify provide (classification, sign-offs, Governance Posture Package, Eval Matrix). The public pages promise "no developer code to customize" and "petabyte-scale, tamper-evident storage". The docs must show how a policy is authored, versioned and attached, and what makes the log tamper-evident.
9. **Evaluation in production.** Public pages promise "continuous evaluations that keep running in production, right alongside your agents" and Optimize distillation. The current concepts nav has no evaluation page.
10. **Deployment tiers and what each guarantees.** The SLA, active-active posture and RTO/RPO vary by tier. The docs must not let a reader assume six nines and active-active everywhere.

### Claims the docs should back with technical detail

- The 4ms / sub-10ms state latency, with test conditions.
- "Sub-1-minute RTO, zero-byte RPO" and the mechanism behind each number.
- "A system that compiles is ready to run in production": what the compiler and runtime check, and what still needs configuration.
- "Spec" and "portable specs": what artifact is portable and between which environments.
- Brokerless streaming "with no events dropped under load".
- The actor density figures (200M actors per core, clusters to 1M nodes, 4KB actors) if the Understanding section cites them.
- Live CVE patching and no-downtime rolling updates (service tiers).

### Things the docs must not say

- Rival product names or comparative claims. These belong to the compare pages, which run on a separate sourcing and refresh cycle (`_internal/battlecard-refresh-process.md`).
- Dojo, or any customer outside the approved public roster.
- Any regulatory corpus count, until one figure is agreed. Four sets are in circulation.
- EU AI Act dates or article numbers that legal has not checked. The "Art. 72 ten-year logging" claim looks misattributed.
- "Inference", "model serving" or "SLM training" as Akka capabilities, until marketing settles the conflict between the public cost tables and `akka-facts.md`.
- "Exactly-once" anywhere the SDK guarantee is at-least-once.
- "Java or Scala" unless the SDK supports Scala.
- An unscoped "99.9999%" or "active-active" that ignores tier.
- The partner pillar names "Never Fail" and "Self-Governing", "sub-second recovery", "10M TPS" and "a third of the compute". None of these is reconciled with the battlecard figures.
- "Akka Platform" as a product name. House-voice requires "the Akka Agentic AI Platform", and the docs team should decide whether it adopts that rule.
- Any description of Akka Specify that conflicts with the settled definition. Marketing has not settled it: "delivered offering", "self-build tool" and "both" are all in use. The docs need one definition before the ROOT pages describe it.
