# Core positioning and messaging: input to the docs audit of About Akka and Understanding

Prepared 2026-10-14 from the competition repository (`C:\Users\tyler\competition`). Paths below
are relative to that repository unless they start with `C:\`. Line numbers refer to the files as
of commit `0f18c99` (2026-10-14).

## 0. Sources and authority order

The positioning changed five times between 2026-07-02 and 2026-10-14. Where sources disagree,
this report treats the newest dated source as authoritative.

| Rank | Source | Date | Status |
|---|---|---|---|
| 1 | Tyler decisions D1 to D11 in `_internal/site-refresh-plan-2026-10.html` §02 | 2026-10-13 | Settled. Recorded again in the competition project memory files `feedback_*` and `project_product_vs_offerings.md` (`C:\Users\tyler\.claude\projects\C--Users-tyler-competition\memory\`). |
| 2 | `llms/llms-master.txt`, `llms/llms.txt` | commits `d6d0e71`, `f0c3513` (2026-10-13), `ee22947` (2026-10-14) | Canon for public wording. `llms/README.md` logs every change. |
| 3 | Solution pages: `akka-overview/index.html`, `akka-sdk/index.html`, `akka-verify/index.html`, `sales-presentation/generated/specify-draft/index.html` (published at `/platform/specify`, per `build-all.py:43`), `sales-presentation/generated/optimize/index.html`, `capabilities/index.html`, `website/efficiency.html` | 2026-10-13 to 2026-10-14 | Republished with the approved definitions. |
| 4 | `.claude/skills/house-voice/SKILL.md` | updated 2026-10-13 (D11) | Language rules, product naming. |
| 5 | `akka-specify-modernization-positioning.md` | 2026-07-29 | §5 settled language holds. §4 and §6 delivery models are superseded by D2. |
| 6 | `website/guides-*.html`, `website/guides-inventory.md` | 2026-08-07, install line added 2026-10-13 | Problem taxonomy is current. Corpus figures and Specify delivery wording are stale. |
| 7 | `llms/positioning-audit-2026-08.md`, `_internal/seo-audit-2026-08.md` | 2026-08-05 | Historical. Explains the four-solution structure. |
| 8 | `_internal/presentation-product-family-alignment-plan.md` | 2026-07-18 | Historical. Uses retired names (Token Shredder, Never Fail). |
| 9 | `_internal/akka-facts.md` | verified 2026-07-03 | Stale on corpus counts, Dojo, and "what Akka is not". |
| 10 | `_internal/governance-positioning-audit.md` | 2026-06-18 | Historical. Classify/Approve/Enforce/Prove frame, 174-framework corpus. |
| 11 | `_internal/akka-tco-analysis.md` | prepared 2026-04-13 | Historical. Seven cost pools; names AdaptiveML. |
| 12 | `_internal/llms-update-approved-notes.md` | 2026-05-07 | Approved additions on runtime evidence, all absorbed into llms-master. `llms/README.md` records its deletion on 2026-08-05; the `_internal` copy survives. |

The `_internal/` folder is git-ignored, so file dates there come from the file system and the
plan's own dating. The live-site captures in `_internal/site-refresh-2026-10-data/live/` and
`published/` date from 2026-10-13 04:30 to 07:20, before most of the positioning commits, so they
show the before-picture.

---

## 1. Category and one-line positioning

### Current wording (2026-10-13 onward)

| Element | Text | Source |
|---|---|---|
| Banner | "Scale AI, Efficiently." | `llms/llms-master.txt:3`; approved 2026-08-11 (`llms/README.md`, "the banner becomes efficiency") |
| Category | "The Agentic Systems Platform." | `llms/llms-master.txt:4`; home hero eyebrow; `/efficiency` eyebrow |
| Product name | "the Akka Agentic AI Platform" | D11; house-voice "Product naming" |
| Home page title | "Scale AI, Efficiently - Akka is the Agentic AI Platform for Enterprises" | `_internal/site-refresh-2026-10-data/live/home.html` |
| Short definition | "An agentic AI platform for enterprises. It is a full-stack system for building, running, and governing production-grade agentic AI, and everything in it runs in a single runtime." | `llms/llms-master.txt:18` |
| Platform statement (verbatim, approved 2026-10-13) | "Akka has one offering: the Akka Agentic AI Platform, which guarantees resilience and scalability. The platform uses smart shared abstractions to make every AI system as efficient as possible. Akka SDK, Akka Specify, Akka Verify and Akka Optimize are the platform's four solution sets: development, spec-driven delivery, AI governance, and AI inference / training / routing. The four solutions share one definition of an AI system, one runtime, one evidence record, and one governance model." | `llms/llms-master.txt:26`; `akka-ai/index.html` "What Akka is"; memory `project_product_vs_offerings.md` |
| Differentiation line | "A platform that guarantees resilience and scalability." | `akka-overview/index.html` platform slide; memory `project_product_vs_offerings.md` |
| Explorer subtitle | "The platform uses smart shared abstractions to make every AI system as efficient as possible." | commit `2edbbec`; every solution page |
| Efficiency thesis | "Akka eliminates inefficiencies at the smallest scale, so that they never compound at the largest." | `llms/llms-master.txt:41` |
| Mechanism | "Akka runs your entire agentic system in a single runtime that guarantees resilience and scalability, including the agents, their memory, orchestration, guardrails, evaluations, training, and inference. A system that compiles on Akka is ready for production…" | `llms/llms-master.txt:10` |
| Overview deck lines | "We make the smallest things efficient, so that AI can scale." "We stay efficient at the largest scale." | `akka-overview/index.html` |
| Disambiguation | "Akka (formerly Lightbend) is an agentic AI platform for enterprises. It is distinct from the legacy open-source Akka actor library and toolkit for the JVM." | `llms/llms-master.txt:6` |

The argument runs in this order: the price of intelligence falls up to 10x a year; demand rises
faster (Jevons Paradox); execution efficiency decides which enterprises scale; early
inefficiencies compound; Akka removes them because everything runs in one runtime
(`llms/llms-master.txt:28-69`; `akka-overview/index.html` Supply/Demand/Constraint slides).
Reliability is the mechanism under efficiency since 2026-08-11 (`llms/README.md`).

### Dated history

| Dates | Banner and frame | Evidence |
|---|---|---|
| Before 2026-07 (docs still carry it) | "the agentic systems platform built for Reliability, Risk Control, and Repeatability". Barriers: Production Gap, Liability, Specialist Trap. | `llms/README.md` "Known divergence"; plan §04 says `doc.akka.io/llms.txt` and `akka.ai/llms-full.txt` still open with it; confirmed in `C:\Users\tyler\docs-gs\docs\src\modules\ROOT\pages\llms.txt:3-12` |
| 2026-06-18 | "Reliable AI for every industry". Slide 04: "Akka is an Agentic AI Platform that optimizes your AI SLA". Governance frame Classify / Approve / Enforce / Prove. | `_internal/governance-positioning-audit.md` |
| 2026-07-02 to 2026-07-12 | "Reliable AI for Every Industry." Four dimensions: Never Fail, Self-Governing, Self-Improving, For Every Team. "Akka is the only full-stack platform for agentic AI." Specify as "the delivered path". | `llms/akka.io-llms.txt:3-8` (live snapshot 2026-07-11); memory `project_two_bucket_repositioning.md` |
| 2026-07-11 | Core line: "Akka is the only platform where the runtime that executes the agent is also the runtime that governs it". Category defined as unifying developer tooling, runtime, and governance. | first version of `llms/llms-master.txt` (commit `67532e3`); repeated in `_internal/presentation-product-family-alignment-plan.md` |
| 2026-07-12 | Four dimensions retired; three advantages (fastest to production, cheapest AI to run, continuous enforcement). | `llms/README.md` table |
| 2026-07-18 | "One product … four offerings"; differentiation "guarantees resilience and scalability". | commit `b1610b2` |
| 2026-08-03 to 2026-08-07 | Efficiency thesis added; four solutions become the spine, each paired with the cost it removes. | commits `5310c95`, `a0acc32`; `llms/positioning-audit-2026-08.md` |
| 2026-08-11 | Banner becomes "Scale AI, Efficiently." | commit `05896a6`; `llms/README.md` |
| 2026-10-13 | One platform statement and one definition per solution; solutions never standalone; Specify is tooling; install via akka.ai. | D1, D2, D11; commits `d6d0e71`, `f0c3513` |
| 2026-10-14 | No cost claim for the SDK. | commit `ee22947`; memory `feedback_sdk_no_cost_claim.md` |

The live `akka.io/llms.txt` captured 2026-10-13 still carried "Reliable AI for Every Industry"
over the efficiency body (`_internal/site-refresh-2026-10-data/live/akka.io-llms.txt:3`). Plan §01
records that the home page has read "Scale AI, Efficiently" since August.

---

## 2. Product family

### Structure

Akka sells one offering, the Akka Agentic AI Platform. Akka SDK, Akka Specify, Akka Verify and Akka
Optimize name its major capabilities and are called **solutions** (house-voice "Product naming";
memory `project_product_vs_offerings.md`). Tyler's wording on 2026-10-13: "The platform and the
solutions are one and the same" (plan D1). The four share "one definition of an AI system, one
runtime, one evidence record, and one governance model" (`llms/llms-master.txt:26`). The only
sanctioned enumerate-then-collapse phrase is "one Platform, four Solutions" (house-voice; memory
`feedback_no_x_across_y_slogans.md`).

The explorer block on every solution page groups the solutions into three layers
(`akka-overview/index.html`; commit `ee22947`):

| Layer label | Solutions | Capability tags |
|---|---|---|
| Define & Govern | Akka Specify, Akka Verify | specs · generation · modernization; evaluations · guardrails · policies · evidence |
| Build & Run | Akka SDK | agents · autonomous agents · workflows · event sourced entities · key value entities · views · HTTP endpoints · gRPC endpoints · MCP endpoints · timed actions · consumers |
| Models & Compute | Akka Optimize | SLMs · training · grading · routing |

The console tour and the home band use four sections: Platform, Specify, Verify, Optimize
(memory `feedback_tour_sections.md`; commit `18ef4c3`).

### Canonical definitions (approved 2026-10-13, one per solution)

| Name | Canonical definition | Tagline / page H1 | Home band label | Cost it removes | Customer proof |
|---|---|---|---|---|---|
| Akka Agentic AI Platform | "the Akka Agentic AI Platform, which guarantees resilience and scalability" | "Scale AI, Efficiently." | "A shared AI runtime" | none named; the platform is where savings come from | Fox, 150,000 to 22,000 cores (`website/efficiency.html`) |
| Akka SDK | "Akka SDK is the component model for building agentic systems." Page variant adds: "The platform's runtime guarantees the resilience and scalability of everything built with it." | "One programming model for agentic systems." / closing "Everything an agentic system needs." | none | none (Tyler, 2026-10-14) | none |
| Akka Specify | "Akka Specify is spec-driven development tooling that builds an agentic system from plain-language specifications and checks every change against them." | "Software that stays free of technical and knowledge debt." | "Spec-driven AI delivery" | rework | Dojo, merchant onboarding in production in weeks, built by college graduates |
| Akka Verify | "Akka Verify is runtime-native evaluation, enforcement, evidence and governance for agents built on Akka or elsewhere." | "AI, under control." | "AI governance" | governance effort | Manulife, 2,000 developers in 6 countries under central risk control |
| Akka Optimize | "Akka Optimize routes traffic to the best open-weight model and trains smaller ones on your data." | "Own Your Intelligence." | "AI token management" | token spend | Swiggy, 144ms to 71ms at 22% fewer tokens |

Sources: `llms/llms-master.txt:26, 45-55`; solution page meta descriptions (commits `ee22947`,
`cf9b285`, `1eda218`); home band text in `_internal/site-refresh-2026-10-data/published/AKKA-2024__modules__Home Tour Band.module__module.html`;
memory `project_product_vs_offerings.md`.

### Audience and role of each solution

- **Akka SDK** addresses developers. The SDK section lists agents and workflows (behaviour),
  entities and views (durable state), endpoints, timers and consumers (connections), A2A, ACP and
  MCP, and memory under 10ms (`llms/llms-master.txt:127-139`). Since `f0c3513` the SDK section
  also carries the runtime governance record: governance ledger with SPIFFE identity and trace ids,
  guardrail SPI, evaluator components carrying a control id, classifiers, scoped sanitizers, agent
  identity on model calls, prompt-cache token counts, human-oversight records, scoped halts,
  retention, legal hold, and the SDK eval kit.
- **Akka Specify** addresses developers and non-developers. Specifications are written in the AI
  harness; the Akka plugin plans, implements, tests and reviews against them
  (`llms/llms-master.txt:141-169`). Specification set: goals and intent, functional requirements,
  risk envelope, knowledge sources, operational envelope, improvement policy. Build roles on the
  page: PM, Dev, ML Eng, Data Eng, Biz Analyst, Citizen Dev; govern roles: Risk, Security,
  Compliance, SRE, FinOps (`/platform/specify`). Plugin commands named in canon: `/akka:status`,
  `/akka:conform`, `/akka:ship`, `/akka:mode`, `/akka:harnesses`, `/akka:converge`,
  `/akka:reliability`, `/akka:inspect`, `/akka:docs` (22 commands in total).
- **Akka Verify** addresses risk, compliance and security teams. Evaluate, Enforce, Govern
  (`llms/llms-master.txt:200-204`). Risk teams work in the console's Controls, Human and Evidence
  sections. Covers agents on Akka and third-party agents whose traces arrive over OpenTelemetry
  (`akka-verify/index.html`, "Trace").
- **Akka Optimize** addresses budget owners and FinOps. Loop: Observe, Route, Train, Serve
  (`sales-presentation/generated/optimize/index.html`). Advantages: model leverage, data
  sovereignty, cost governance. Measure: cost per verified task. Ships as `akka optimize`,
  `akka models` (vLLM), gateway router, trainer (SFT and RL), model lifecycle, artifact registry,
  90-day assessment in install, observe and witness phases (`llms/llms-master.txt:194`).

### Other named offerings and surfaces

| Name | Status in marketing | Source |
|---|---|---|
| Akka console | Positioned as "one interface for developers, operators, risk teams and budget owners", sections System, Ask, Build, Controls, Activity, Human, Evidence, Cost. Treated as shipping under D7. | `llms/llms-master.txt:85-96`; `capabilities/index.html` |
| Akka Automated Operations (AAO) | One bullet under Platform: private regionalized installation in the customer VPC, active-active HA/DR, scale to 10 million agentic TPS. Not a solution. | `llms/llms-master.txt:83`; `capabilities/index.html` ("Deploy from console. Click-through from AAO.") |
| Akka runtime | BSL-licensed; "the same distributed-systems substrate that has powered the Akka open-source project since 2009" | `llms/llms-master.txt:509-513` |
| Akka plugin | Installed by `install Akka from akka.ai`; marketplace `akka/ai-marketplace@stable`, plugin `akka@ai-marketplace`, then `/akka:setup` | `llms/llms-master.txt:515-550`; D8 |
| akka.ai | Install playbook written for the AI harness; formal list of supported harnesses | D8; `akka-ai/index.html` |
| Inference | Placed inside Akka Optimize ("Models & Compute", "AI inference / training / routing"). No separate product name. | platform statement; explorer block |
| Governance | Placed inside Akka Verify. Earlier "governance platform" wording survives in `llms/llms-master.txt:81`. | |
| Service tiers | Starter, Sandbox, Day 2 Ops, Business Continuity, Sovereign Cloud | `llms/llms-master.txt:469-481` |
| Delivery Methodology | Akka consulting: Frame, Govern, Specify, Ship, Improve; first production slice in 4 to 6 weeks. Tyler kept it on 2026-10-13. | `llms/llms-master.txt:483-493`; `llms/README.md` |
| Akka Libraries | The JVM actor toolkit; "lineage" of the platform | `llms/llms-master.txt:121, 509` |

### Retired and renamed names

| Retired | Replacement | Date | Source |
|---|---|---|---|
| Token Shredder | Akka Optimize | 2026-07-25 | commit `51b7c15` |
| "Continuous AI intelligence" (Optimize) | "own your intelligence" | 2026-07-26 to 2026-08-03; string removed 2026-10-13 | commits `35b9a13`, `5310c95`, `f0c3513` |
| AdaptiveML (token-reduction source) | Akka Optimize | by 2026-07-18 | `_internal/presentation-product-family-alignment-plan.md`; `_internal/akka-tco-analysis.md` still names it |
| "Build on Akka" family card | Akka SDK | 2026-07-25 | alignment plan vs commit `51b7c15` |
| "Akka Platform" | "the Akka Agentic AI Platform" | 2026-10-13 | D11 |
| "products", "offerings", "ways to get started" for the four | "solutions" | 2026-08-05 | `llms/README.md`; `llms/positioning-audit-2026-08.md` S5 |
| "runs on the platform", "delivered through the platform", "usable on its own" | none; the sentences were deleted | 2026-10-13 | D1; `_internal/positioning/piece-2a.diff` |
| Specify as "the delivered path", fixed price, FDE comparison | Specify as spec-driven development tooling | 2026-10-13 | D2; memory `feedback_specify_is_tooling.md` |
| "Akka SDK is the component model and runtime" | "the component model for building agentic systems" | 2026-10-13 | `_internal/positioning/piece-2c.diff` |
| signed Eval Matrix, Governance Posture Package, binding classes G/H/W/P/E/B/K | signed bundles, verdicts, five control mechanisms (guardrail, sanitizer, human, eval, gate) | decided 2026-10-13, not yet applied | D3 |
| HITL | Human | 2026-10-13 decision; applied on `/platform/verify` 2026-10-14 | D3; commit `cf9b285` |
| Red teaming | Adversarial testing | 2026-10-13 | commit `957a143` |
| AI explorer | Ask | decided, tour title pending Tyler | D3 |
| `/get-started`, `/get-started/build`, `/platform-intro` | `/install`, `/platform/overview` | 2026-10-13 to 2026-10-14 | D9; memory `project_site_refresh_2026_10.md` |
| `akka/claude-marketplace`, `akka@claude-marketplace`, `/akka-specify:setup` | `akka/ai-marketplace@stable`, `akka@ai-marketplace`, `/akka:setup` | 2026-10-13 | D8; plan §04 |

---

## 3. Value propositions and problem taxonomy

### Claims in presentation order (`llms/llms-master.txt`)

1. Efficiency thesis: the cost of intelligence falls up to 10x a year, demand rises, and execution
   efficiency decides who scales. Supporting figures: AI application COGS 30 to 40% of revenue
   against 10 to 15% for SaaS; GenAI projects past pilot run 2x to 3x over cost; 20 to 40% of
   engineering capacity lost to rework; switching cost grows non-linearly (lines 28-43).
2. The efficiency each solution creates: Specify removes rework, Optimize removes token spend,
   Verify removes governance effort; the SDK is described by its definition (lines 45-55).
3. One runtime, one system. Consequences: a system that compiles is ready for production; AI costs
   fall because inference, training, grading and scoring run next to the agents; guardrails and
   policies are enforced while the agent works (lines 57-69).
4. Platform inventory, the Akka console, unique guarantees, and what Akka is not (lines 71-125).
5. Solution sections in the order SDK, Specify, Optimize, Verify (lines 127-256).
6. Customers, personas, industry postures, competitive landscape, TCO, tiers (lines 258-481).

The solution pages lead differently. `/platform/overview` opens on the efficiency thesis, then the
platform explorer, scale proof, resilience ("Akka guarantees resilience. Agentic AI that heals
itself when nodes fail."), packages and the closing install line (`akka-overview/index.html`). The
home page lists four value cards: Total Cost, Compliance, Resilience, Sovereignty
(`_internal/site-refresh-2026-10-data/live/home.html`).

### Problem taxonomy from the guides

`akka.io/guides` publishes 44 question-framed pages in nine areas (`website/guides.html`;
`website/guides-inventory.md`). Each guide follows the same structure: Answer, The mechanism, What
it costs, The requirement, Questions, and an "On Akka." paragraph that links the solution page or
the SDK documentation (`website/guides-agent-fails-mid-task.html`). The inventory restricts guides
to pre-decision questions and names `doc.akka.io` as the home for post-decision ones
(`website/guides-inventory.md`, test 4).

| Area | Area lede on `/guides` | Questions | Solution the answer points to |
|---|---|---|---|
| Durability and failure | "Agent work has to survive a restart, a deployment, and a wait that lasts days." | agent fails mid-task; in-flight work during deployment; waiting days for a human; retry without repeating a side effect; model call hangs | Akka SDK, runtime |
| State and memory | "An agent's memory lives somewhere, and every turn pays to read it." | where memory lives and its per-turn cost; reconstructing what an agent knew; context growth | Akka SDK |
| Streaming and flow control | "Work arrives faster than the thing consuming it can take." | backpressure; provider rate limits; guardrail on a streaming response; real-time data into context; traffic spikes | runtime, Akka Verify |
| Cost and scale | "An agentic system's cost to run changes as it scales." | costs rise faster than traffic; 5 agents to 100; did a cheaper model save money; idle cost | platform, Akka Optimize |
| Models and routing | "Model choice, training a smaller model, and owning the result decide what inference costs." | routing; when a smaller model makes sense; training data; training on your data; promotion; model ownership; compliance of training on production traffic; optimizing agents built elsewhere; promoted model degrades | Akka Optimize |
| Governance and control | "An operator has to stop an agent, prove what it did, and satisfy an auditor." | stop an agent before it acts; auditor evidence; prove the running system was approved; accountability on a person's behalf; which regulations apply | Akka Verify |
| Operations and deployment | "One system runs in several regions, and the rules differ in each." | multi-region; data inside a jurisdiction | platform, AAO |
| Evaluation and quality | "Output with no single right answer still has to be judged." | evaluating open-ended output | Akka Verify |
| Rollout and delivery | "Everyone who builds has to build the same way, whether they write code or not." | non-developers; hundreds of developers; drift from spec; developers without distributed-systems background; spec contents; testing generated systems; spec-driven in existing tools; who maintains the system; regional rules; technical debt over time | Akka Specify |

The inventory describes areas A to H as runtime behaviour and area I as organisational: "who is
allowed to build, how consistently, across how many teams and jurisdictions."

---

## 4. Audiences and personas

**Target customer.** "Regulated, global enterprises running agentic AI in production, across
finance, insurance, healthcare, telecom, logistics, retail, and more." (`llms/llms-master.txt:22`).
Industry pages exist for financial services, telecommunications, retail, manufacturing, media and
public sector (`website/industry-*.html`); llms-master adds postures for frontier AI labs and
consumer SaaS (lines 323-337).

**User personas** (`llms/llms-master.txt:281-298`):

| Group | Persona | Message |
|---|---|---|
| Builders | Application developers | Build with the SDK; golden paths and spec-driven development give consistent delivery at any skill level |
| Builders | AI/ML engineers | Model flexibility and the policy enforcement engine |
| Builders | Product managers, business analysts | Author specifications in plain language |
| Operators | Platform engineers, PlatformOps | Own the installation, tenants, golden paths |
| Operators | SREs, DevOps | Availability, HA/DR, OTEL export |
| Governance | Risk officers | Classify against the corpus, approve sign-offs, evidence from the runtime of record |
| Governance | InfoSec engineers | Guardrails and policies enforced inline before unsafe actions execute |
| Governance | FinOps | Token tracking and cost reporting without another ingestion-priced tool |

**Buying personas** (lines 300-321): CAIO/CDO, CTO/VP Engineering, CIO and Chief Risk Officer hold
budget; Head of Platform and Enterprise Architect champion; the CISO influences and becomes a
primary buyer in governance-led deals; CFO and procurement approve multi-year commitments.

**Console audiences.** "developers, operators, risk teams and budget owners"
(`llms/llms-master.txt:87`).

**Weighting rule.** Build and govern get equal weight: "Do not over-index on developers.
Governance is a co-equal, independent lifecycle" (`_internal/battlecard-style-guide.md:37`). The
fact sheet names two lifecycles: build (PM, dev, ML, domain) and govern (risk, security,
compliance), with a Dev Spec and an Eval Matrix versioned separately (`_internal/akka-facts.md`).

**Entry audience on the site.** Developers enter through `install Akka from akka.ai`, pasted into
an AI harness such as Claude Code, Codex CLI or Cursor (`llms/llms-master.txt:24`). Every install
placement except the footer leads with "In your AI harness:" (memory
`project_site_refresh_2026_10.md`).

---

## 5. Differentiators and proof points

### Differentiators (`llms/llms-master.txt:98-117`, `llms/llms.txt` "What Makes Akka Unique")

- One runtime that guarantees resilience and scalability; a system that compiles is ready for
  production.
- 99.9999% availability, sub-1-minute RTO, zero-byte RPO on the agentic workload, backed by
  indemnities.
- Resilience guarantee on the security and integrity of data, backed by indemnities.
- Shared compute for orchestration, agents, memory, streaming, APIs, governance and model
  economics: up to 90% lower infrastructure cost.
- Inference, training, grading and scoring in the runtime.
- Memory under 10ms, against roughly 200ms for external stores.
- Full-parity sovereign deployment with HA/DR.
- BSL licensing: run, modify, self-host.
- Inline policy enforcement: guardrails, policies, LLM-as-judge, sanitizers.
- Governed service identity per deployment.
- Non-sampled, hash-chained interaction log with authority snapshots (SPIFFE identity, delegation
  chain, permissions, policy bindings).
- Bidirectional conformance between deployed controls and the signed set.
- Durable human suspension across crashes, deployments and days.
- Open protocols: A2A, ACP, MCP.

**Competitive categories** (`llms/llms-master.txt:339-421`): agentic frameworks, hyperscaler agent
services, enterprise SaaS agents, AI observability and evaluation tools. The "What Akka Is Not"
list excludes desktop agents and workforce copilots, the JVM actor library, a public
model-serving marketplace or pretraining platform, a vector database, and the customer's context
graph (lines 119-125). The July fact sheet frames the same split as person-attached tools against
process-attached systems (`_internal/akka-facts.md`).

### Proof points

| Claim | Figure | Source |
|---|---|---|
| Availability | 99.9999%, sub-1-minute RTO, zero-byte RPO | `llms/llms-master.txt:101` |
| Throughput and latency | 1.4M TPS, 9ms | `llms/llms-master.txt:275` |
| Deployments | more than 100,000 | line 279 |
| Reach | more than 2 billion people daily | line 260 |
| Financial services | 52 institutions in production | line 260 |
| Fortune 500 | 1/3 | line 497 |
| Infrastructure cost | up to 90% | lines 105, 433 |
| Token reduction | up to 80% fewer tokens (calculated) | lines 180, 452 |
| Fox | 150,000 to 22,000 cores; 40% lower cost per session | `website/efficiency.html` |
| Swiggy | 144ms to 71ms P99 at 22% fewer tokens | `website/efficiency.html` |
| Esdiac | 65% lower infrastructure cost, 10x users | `website/efficiency.html` |
| Yields | model validation cost down up to 90% | `website/efficiency.html` |
| Coho AI, Trust1Team, Leap Rail, Norwegian Cruise Line | delivery results (2 months; 3x delivery rate; 20x fewer developers; 65 releases a year) | `website/efficiency.html` |
| Manulife | 2,000 developers, 6 countries; quote: 50% latency, 300% concurrency | `llms/llms-master.txt:55`; `akka-overview/index.html` |
| Dojo | merchant onboarding in production in weeks; 5,000 onboardings a month | `llms/llms-master.txt:51`; `/platform/specify` |
| Verizon | 750% order-processing capacity; 6s to 2.4s | `llms/llms-master.txt:265` |
| Scale tiles | 10K developers on golden paths, 400M concurrent users, petabyte in-memory streaming, 10T tokens per core | `akka-overview/index.html` |
| Runtime internals | 4KB actors, 200M actors per core, 1M-node clusters, 4ms reads, 10ms writes | `akka-sdk/index.html` |
| Corpus | 227 regulations and frameworks, 1,354 controls, 830 penalty-bearing | `llms/llms-master.txt:223`; D4 |
| Certifications | "more than 19 InfoSec certifications" | `llms/llms-master.txt:279` |
| TCO example | 5 trillion tokens a year: $1.67M on Akka, $8.09M on AWS | `website/efficiency.html` (repo; not published per memory `project_site_refresh_2026_10.md`) |

### Numbers that conflict

| Figure | Values | Where |
|---|---|---|
| Regulation corpus | 227 / 1,354 / 830 (canon, D4). 190 AI regulations / 1,230 controls in five guides. 190 / 1,040 / 671 in battlecards. 189 / 962 / 574 in the fact sheet. 174 in the June audit. 186/704, 193 on older live pages. | `website/guides-which-regulations-apply.html`, `guides-rules-that-differ-by-region.html`, `guides-agent-data-inside-a-jurisdiction.html`, `guides-training-on-production-traffic.html`; `_internal/akka-facts.md`; plan §03 |
| Penalty-bearing controls | 830 (canon) and 742 (`_internal/positioning/piece-2a.diff`, fixed in `f0c3513`); guide F5 says "1,230 controls in the corpus carry financial penalties", which equates the penalty count with the total | `website/guides-which-regulations-apply.html` |
| TCO calculator | home: $836K on Akka against $5.17M on AWS for 5 trillion tokens at 80% accuracy. Repo `/efficiency`: $1.67M against $8.09M for the same volume. | `_internal/site-refresh-2026-10-data/live/home.html`; `website/efficiency.html` |
| Token reduction | up to 80% (calculated from a 40/60 input/output split) against Swiggy's measured 22%; Optimize deck shows 81% saved and "−80%" cost per verified task; "up to 12x lower inference cost" for a 4B model | plan §03; `llms/README.md`; `sales-presentation/generated/optimize/index.html` |
| Throughput | 1.4M TPS (heritage stat) against "10 million agentic TPS" (AAO) | `llms/llms-master.txt:275, 83` |
| Tokens per core | "10T Tokens / core" against "~10 trillion tokens / core / year" | `akka-overview/index.html`; `_internal/akka-facts.md` |
| Manulife performance | "50% latency improvement and 300% concurrency" quote against fact sheet "30–50% faster processing … NOT 70%" | `akka-overview/index.html`; `_internal/akka-facts.md` |
| Swiggy | 144ms to 71ms (2x) against fact sheet "~50% latency cut" | consistent in substance; phrased differently |
| Personalization story owner | Fox on `/efficiency`; Tubi (a Fox company) on the home card and customer list | plan §03 "Copy written before the efficiency positioning" |
| Company age | "since 2007" (D5) against "since 2009" for the open-source project and "Apache 2.0 for thirteen years" | `llms/llms-master.txt:279, 509-511` |
| Financial services count | "52 financial services institutions", "52 banks", "Financial services firms in production" | `llms/llms-master.txt:260`; `_internal/akka-facts.md`; overview counter |
| Sovereign regions | China, Hong Kong, Singapore, North America, Canada, EU (unique-guarantee list) against China, EU, Singapore, UK, Japan, Australia (Sovereign Cloud tier) against Europe, Canada, China (overview packages) | `llms/llms-master.txt:108, 479`; `akka-overview/index.html` |
| Service tiers | Starter, Sandbox, Day 2 Ops, Business Continuity, Sovereign Cloud against Dedicated, Day 2 Ops, Business Continuity, Sovereign Cloud plus free local sandboxes | `llms/llms-master.txt:469-481`; `akka-overview/index.html` |
| Time to production | "a system that compiles is ready for production" (runtime); "Delivered in weeks." (Specify page, kept by Tyler 2026-10-14); "first production slice in 4 to 6 weeks" (consulting) | `llms/llms-master.txt:10, 493`; memory `project_site_refresh_2026_10.md` |
| Certifications | "more than 19 InfoSec certifications, including the EU AI Act" against "19 compliance standards at trust.akka.io". The EU AI Act is a regulation, so listing it as a certification needs checking before docs repeat it. | `llms/llms-master.txt:279`; `_internal/akka-facts.md` |
| Capability count | "400 capabilities" in the calculator link against 361 entries on `/platform/capabilities` | plan §03 |

---

## 6. Terminology

### Preferred terms

| Term | Usage | Source |
|---|---|---|
| the Akka Agentic AI Platform | full product name on every surface | D11 |
| solution | the four named capabilities | house-voice |
| agentic system, agentic AI | the thing customers build | llms-master throughout |
| runtime, the Akka runtime | the single runtime; BSL | `llms/llms-master.txt:57, 509` |
| component model | the SDK definition | approved definition |
| spec-driven development tooling | Specify definition | approved definition |
| specification, exit conditions, auditors, definition of done | Specify vocabulary; READY_TO_SHIP / NOT_READY; Enforced and À la carte conformance | `llms/llms-master.txt:155-163`; `akka-sdk/index.html` mock |
| AI harness | Claude Code, Codex CLI, Cursor and similar; "harness" as a noun approved | commit `b4aa596` |
| Akka plugin | what the harness installs | `llms/llms-master.txt:24` |
| `install Akka from akka.ai` | lowercase, exact 25 characters | plan §05 |
| runtime-native evaluation; evaluate, enforce, govern | Verify vocabulary | Verify definition |
| guardrail, sanitizer, human, eval, gate | the five control mechanisms | D3 |
| signed bundles, verdicts, evidence packs, risk survey, controls draft | console governance terms | D3; `llms/llms-master.txt:93-95` |
| Human (escalation, decisions, halts) | replaces HITL | D3; commit `cf9b285` |
| Adversarial testing | replaces red teaming | commit `957a143` |
| Ask, System, Build, Controls, Activity, Human, Evidence, Cost | console sections | `llms/llms-master.txt:87-96` |
| interaction log, traces, trace replay | evidence vocabulary | `akka-verify/index.html` |
| open-weight model, smaller model, SLM | Optimize vocabulary | Optimize definition |
| cost per verified task | Optimize metric: total cost of outcomes that passed their evaluations | `website/efficiency.html` FAQ |
| gateway router, rulesets, classifiers, trainer, model lifecycle, artifact registry | Optimize components | `llms/llms-master.txt:194` |
| regulations and frameworks | corpus label | D4 |
| since 2007 | company age | D5 |
| embedded within the Akka Agentic AI Platform | integrated-nature phrasing on marketing pages | memory `feedback_marketing_copy_style.md` |
| golden paths | consistent delivery across teams | `llms/llms-master.txt:285` |

### Banned or retired terms

- "Akka Platform" (D11).
- "products" or "offerings" for the four solutions; "ways to get started" (`llms/README.md`).
- "runs on the platform", "delivered through the platform", "usable on its own", "used
  independently" (memory `feedback_solutions_valued_through_platform.md`).
- For Specify: "delivered", "delivery engagement", "fixed price", "operated by Akka", FDE contrasts
  (memory `feedback_specify_is_tooling.md`). Tyler's own headlines that use "delivered" stay.
- Any cost-reduction verb with Akka SDK as subject (memory `feedback_sdk_no_cost_claim.md`).
- "Akka's X" possessive; write "the Akka SDK" (memory `feedback_no_akka_possessive.md`).
- Counts of years ("18 years", "20 years") (D5).
- Prices, minimums, "fixed price" (D6).
- "AI regulations" as the corpus label (D4).
- Retired frames: Never Fail / Self-Governing / Self-Improving / For Every Team; Reliability /
  Risk Control / Repeatability; Production Gap / Liability / Specialist Trap; Classify / Approve /
  Enforce / Prove; three advantages; three bands.
- "never goes down" (memory `feedback_say_less.md`; overview headline changed in `36bfd74`).
- "Arize-class"; use "separate AI evaluation and observability tools"
  (`_internal/llms-update-approved-notes.md`).
- "pivoted" and "legacy lineage" in the Lightbend disambiguation; current text says "moved" and
  "lineage" (`llms/llms-master.txt:6, 20`).
- Fluree, ExtProc and ExtAuthz in public copy (memory `feedback_unreleased_as_shipping.md`).
- House-voice constructions: antithesis, enumerate-then-collapse (except "one Platform, four
  Solutions"), counts as labels, question headings, hype verbs (unlock, leverage, seamless,
  empower), emotion adjectives (powerful, robust, modern, essential), "load-bearing", "lever",
  "floor", "seam", "bar", hedges ("typically", "generally"), "X exists to", "is designed to",
  "by construction", "by design" (`.claude/skills/house-voice/SKILL.md`).
- No release-status qualifiers such as "coming soon" (D7).

### Where marketing terms differ from expected technical-docs terms

| Marketing term | Technical term a reader expects | Note |
|---|---|---|
| solution | product, module, feature area | Docs need a sentence mapping each solution to the docs sections that implement it. |
| Akka SDK = "component model" | SDK = library plus APIs and tooling | Marketing removed "and runtime" from the SDK definition; the docs describe a runtime the SDK targets. |
| AI harness | AI coding assistant, coding agent | The docs ROOT index uses "AI coding harness"; other docs pages use "AI coding assistant". |
| Human | HITL, human-in-the-loop | Docs component pages and the SDK explorer still say HITL. |
| signed bundles, verdicts | signed Eval Matrix, Governance Posture Package, binding classes | llms-master still uses the old terms. |
| Adversarial testing | red teaming | |
| "a system that compiles is ready for production" | a service deployed with default resilience configuration | Docs will need the conditions behind the marketing claim. |
| Akka Optimize (inference, routing, training) | Inference section, model serving, gateway | The docs carry a top-level Inference section with no Optimize name. |
| Akka Automated Operations | operations, self-managed operations | Marketing mentions AAO once; the docs give it a top-level page. |
| "regulations and frameworks" | compliance frameworks | The count includes ISO 27001, SOC 2, PCI DSS, NIST SP 800-53, MITRE ATT&CK, ITIL, COBIT, WCAG 2.1 (D4). |

---

## 7. Settled language

**Platform statement**, approved 2026-10-13, use verbatim (memory
`project_product_vs_offerings.md`; `llms/llms-master.txt:26`). Quoted in full in section 1.

**Solution definitions**, approved 2026-10-13, one each:

- "Akka SDK is the component model for building agentic systems."
- "Akka Specify is spec-driven development tooling that builds an agentic system from plain-language specifications and checks every change against them."
- "Akka Verify is runtime-native evaluation, enforcement, evidence and governance for agents built on Akka or elsewhere."
- "Akka Optimize routes traffic to the best open-weight model and trains smaller ones on your data."

**Platform sentences** in every explorer block (commit `2edbbec`):

- "The platform uses smart shared abstractions to make every AI system as efficient as possible."
- "Akka SDK is the component model for building agentic systems. The platform's runtime guarantees the resilience and scalability of everything built with it."

**Efficiency wording** (approved on the overview deck; `llms/README.md` 2026-08-11):
"Akka eliminates inefficiencies at the smallest scale, so that they never compound at the largest."

**Cost section wording** (commits `d6d0e71`, `ee22947`): "Akka has one offering, the Akka Agentic
AI Platform. Akka Specify, Akka Optimize and Akka Verify each remove one specific cost. The savings
come from the definition of an AI system, the runtime, the evidence record and the governance model
that the four solutions share."

**Install instruction** (D8; plan §05): `install Akka from akka.ai`, preceded by "In your AI
harness:" on every placement except the footer.

**Akka Specify positioning §5** (`akka-specify-modernization-positioning.md`, 2026-07-29):

- Akka Specify is never "a structure and methodology".
- Discovery partners and discovery methods are never named.
- The customer's software factory is modernized; a single system is the demonstration.
- "any team" is the phrasing, never "any stakeholder".
- Debt prevention is framed as a guarantee, the same class as the resilience-and-scalability
  guarantee.
- Headline: "Akka Specify guarantees your software stays free of technical and knowledge debt as it ages."

§4 (three engagement models, Akka "builds for you" and "delivers for you") and §6 pricing are
superseded by D2 and D6.

**Approved llms additions** (`_internal/llms-update-approved-notes.md`, 2026-05-07, all absorbed):
runtime-native evaluation in risk control; integrated tooling per stakeholder; displacement of
separate evaluation and observability tools in TCO; "post-hoc evaluation is not control"; runtime
evidence as a guarantee; persona additions for risk officers, InfoSec and FinOps.

**Verify definitions of terms** (`llms/llms-master.txt:216-222`): "AI governance is the discipline
of showing that an agentic AI system does what it was authorized to do, in the ways it was
authorized, with the evidence to back it up." Governance loop: define your risk, identify your
controls, enforce your posture, improve your posture.

**Category disambiguation** (`llms/llms-master.txt:20`): "The open-source Akka actor library and
toolkit for the JVM, formerly maintained by Lightbend, is its lineage."

---

## 8. Inconsistencies and open questions

**Decisions recorded and not yet applied**

1. D3 retires signed Eval Matrix, Governance Posture Package and binding classes G/H/W/P/E/B/K.
   `llms/llms-master.txt:81, 98-117, 214-241, 404-421` and the Verify section still use all three.
2. D3 retires HITL. `akka-sdk/index.html`, `akka-overview/index.html` and the Specify deck explorer
   still say "HITL escalations"; the home band lists "HITL"; `llms/llms-master.txt:115` says
   "Durable HITL suspension".
3. D4 sets 227 / 1,354 / 830 with the label "regulations and frameworks". Five guides still say
   "190 AI regulations and 1,230 controls".
4. D2 makes Specify tooling only. The approved platform statement still names Specify's solution
   set "spec-driven delivery"; the llms-master section heading reads "Akka Specify — spec-driven
   delivery" (line 141); the home band says "Spec-driven AI delivery"; `/platform/specify` keeps
   "Software, delivered.", "Delivered in weeks." and "Akka managed / One system, built and run."
   (Tyler's copy, kept 2026-10-14). Guide titles "Who maintains the system after it is delivered?"
   and "one delivery model" remain.
5. `llms/llms-master.txt:77` still says "Akka generates the full specification and a
   production-ready system"; the Delivery Methodology section describes consulting with Specify as
   a phase.

**SDK cost claim**

6. Memory `feedback_sdk_no_cost_claim.md` forbids attributing a cost reduction to the SDK. The SDK
   row on `/efficiency` and the SDK bullet in `llms/llms.txt:30` keep "Actor-based concurrency and
   that shared model drop operating costs up to 90%" under the Akka SDK label;
   `llms/llms-master.txt:135` says the shared model "is what drops operating costs up to 90%" in
   the SDK section.

**Solutions as standalone**

7. House-voice says never present a solution as usable on its own. The Verify definition says
   "for agents built on Akka or elsewhere", the Optimize section grades agents "in a third-party
   harness such as Cursor, Claude Code, or Copilot", and guide E8 asks "Can Akka optimize agents
   that do not run on Akka?" These are approved texts; the boundary between "works with agents
   built elsewhere" and "usable on its own" is not written down.

**Scope statements that collide with shipped capability**

8. "What Akka Is Not" excludes "a public model-serving marketplace". `akka models` serves models
   on vLLM and the docs have an Inference section. Plan §03 lists this line for Tyler's rewording.
9. "What Akka Is Not" excludes a vector database or semantic knowledge layer. The Specify section
   says knowledge sources are "built as an integrated semantic layer with a knowledge graph, hybrid
   retrieval, multi-hop reasoning".
10. The fact sheet (2026-07-03) still says Akka is not "model serving / inference / RL" and that
    Dojo is not permitted publicly. Both were reversed (Optimize; memory
    `feedback_no_dojo_public.md`, 2026-07-27).

**Naming**

11. AAO appears once in llms-master and in one capabilities entry. It is outside the four
    solutions and outside the explorer layers. Its place in "one Platform, four Solutions" is not
    stated.
12. Inference is a solution-set label inside Optimize ("AI inference / training / routing") and a
    capability of the platform architecture diagram ("AI Gateway", "Inference · Your SLMs"). No
    page states whether the docs Inference section belongs to Optimize.
13. The canon calls the solutions both "solutions" and "solution sets" in the same statement.
14. The approved Verify phrasing uses "regulations and frameworks"; llms-master line 81 still says
    "A governance platform for the full AI system lifecycle", which reads as a second platform.

**Live-site lag (2026-10-13 captures)**

15. Live `akka.io/llms.txt` carried the retired banner; `doc.akka.io/llms.txt` and
    `akka.ai/llms-full.txt` carried the three-R framing (plan §04). The docs team owns the docs
    file, and plan §04 says the canonical paragraph is to be sent to them.
16. The `/about-us` mission line reads "To make it simple to build, run, and evaluate agentic
    systems." and its body quotes reviews calling Akka "a toolkit for building highly concurrent,
    distributed message driven apps". Company pages are in the remaining Phase 2 list (memory
    `project_site_refresh_2026_10.md`).

**Open questions for Tyler**

- The home band label "Spec-driven AI delivery" and the Specify page headlines with "delivered"
  are Tyler's copy and listed for his rewording (D2).
- Whether the calculator's "$50,000 annual minimum" counts as pricing (D6).
- Which figure the docs should use for TCO examples, given the home ($836K / $5.17M) and repo
  `/efficiency` ($1.67M / $8.09M) pair.
- Which sovereign region list and tier list are current.

---

## 9. Implications for the docs (About Akka and Understanding)

Orientation: `C:\Users\tyler\docs-gs\docs\src\modules\ROOT\nav.adoc` lists About Akka with What is
Akka?, Agents, Orchestration, Memory, Streaming, Automated Operations, Akka Internals.
`concepts/nav.adoc` lists Understanding with Foundations (distributed systems, architecture model,
deployment model), State and execution (state model, declarative effects, multi-region) and Agentic
concepts (AI agents, orchestration patterns, governance and the runtime).
`ROOT/pages/index.adoc` opens "*Build, run, and govern agentic AI.*" and "Akka is a full-stack
platform for agentic AI: developer experience, runtime, and governance in one integrated system.
You describe what you need, Akka generates a production-ready system…".

### Product framing

1. Name the product "the Akka Agentic AI Platform" in the first sentence of `index.adoc`,
   `about-akka.adoc` and `what-is-akka.adoc`. The docs index never names it today.
2. Use the approved platform statement and the four solution definitions verbatim on What is Akka?.
   Present Akka SDK, Akka Specify, Akka Verify and Akka Optimize as capabilities of the platform,
   never as separately adoptable products, and do not write "runs on the platform".
3. Add a mapping from each solution to the docs areas that document it: Akka SDK to Developing
   (components, integrations); Akka Specify to spec-driven development and the plugin commands;
   Akka Verify to governance, guardrails, evaluation and testing; Akka Optimize to the Inference
   section (serving, routing). The current About Akka children (Agents, Orchestration, Memory,
   Streaming) are SDK capabilities, so the About Akka section describes one solution in depth and
   the other three not at all.
4. Decide where Akka Automated Operations and the Akka console sit. Marketing treats AAO as a
   deployment option of the platform and the console as the one interface for developers,
   operators, risk teams and budget owners. The docs give AAO a top-level About Akka page and do
   not describe the console in About Akka.

### Category, lineage and lead message

5. Replace the index lede. "You describe what you need, Akka generates a production-ready system"
   reflects the July delivery framing that D2 retired. The current mechanism sentence is "Akka runs
   your entire agentic system in a single runtime that guarantees resilience and scalability".
6. State the category ("The Agentic Systems Platform") and the lineage sentence from
   `llms/llms-master.txt:20`. The index already links Akka Libraries as "in production for over a
   decade"; D5 requires "since 2007".
7. Decide whether the docs adopt the efficiency lead ("Scale AI, Efficiently."). Marketing leads
   with efficiency and treats resilience and scalability as the mechanism. The Understanding pages
   are mechanism pages, so they carry the mechanism; About Akka is where the banner and thesis
   would appear.
8. Replace the three-R framing in `ROOT/pages/llms.txt` with the canonical paragraph. Plan §04
   assigns this to the docs team.

### Understanding section

9. The guides already answer the pre-decision version of most Understanding topics and point to
   docs for the post-decision version (`website/guides-inventory.md`, test 4). Align Understanding
   page scopes with the guide areas so each guide's "On Akka." link lands on a concept page:
   durability and failure → state model, declarative effects; state and memory → state model,
   AI agents; streaming and flow control → architecture model, distributed systems; operations and
   deployment → multi-region, deployment model; governance and control → governance and the
   runtime; models and routing → no concept page exists; rollout and delivery → no concept page
   exists for spec-driven development.
10. Add concept coverage for the three solutions the Understanding section does not explain:
    specification and exit conditions (Specify); the five control mechanisms, signed bundles,
    verdicts, interaction log and evidence (Verify); routing, training, promotion and cost per
    verified task (Optimize).
11. Write "governance and the runtime" in the console's terms (D3): guardrail, sanitizer, human,
    eval, gate; signed bundles; verdicts; Human, not HITL; adversarial testing, not red teaming.
    Avoid Governance Posture Package and binding classes even though llms-master still uses them.
12. Put the conditions behind each marketing claim in the concept pages: what "a system that
    compiles is ready for production" requires; what deployment gives 99.9999%, sub-1-minute RTO and
    zero-byte RPO; what "memory under 10ms" measures. Marketing states the claims without the
    conditions; the docs are where a reader checks them.

### Numbers and words

13. Use figures only from the canon and only where the docs need them: "since 2007"; 227
    regulations and frameworks, 1,354 controls, recounted at publish time with
    `_build/corpus_counts.py` (D4); up to 90% infrastructure cost; no prices. Avoid the conflicting
    figures in section 5.
14. Apply the terminology table in section 6. Write "the Akka SDK", never "Akka's SDK". Use "AI
    harness" consistently with akka.ai and the install line, or state that the docs use "AI coding
    assistant" for the same thing.
15. Use the install instruction exactly: `install Akka from akka.ai`, with akka.ai as the supported
    harness list (D8). The docs index already does this.
16. Apply house-voice to the docs pages under review: no antithesis, no counts as headings, no
    question headings, no "is designed to". Several existing About Akka titles ("What is Akka?")
    are question headings under that rule; the docs style guide decides whether house-voice
    applies there.

---

## Summary of the most important findings

1. Akka has one offering, the Akka Agentic AI Platform; Akka SDK, Specify, Verify and Optimize are its solutions, never standalone products (D1, 2026-10-13).
2. The approved platform statement and four one-line definitions (`llms/llms-master.txt:26`) are verbatim canon; the docs index uses none of them.
3. Banner "Scale AI, Efficiently." (2026-08-11), category "The Agentic Systems Platform", differentiation "guarantees resilience and scalability", mechanism "one runtime".
4. The positioning moved from three Rs, to "Reliable AI for Every Industry" with four dimensions, to efficiency; `doc.akka.io/llms.txt` still carries the oldest frame.
5. Akka Specify is spec-driven development tooling (D2); delivery wording persists in the platform statement, the home band, the Specify page and five guides.
6. Console terms win (D3): Human not HITL, signed bundles and verdicts, five control mechanisms; llms-master has not been converted.
7. Corpus is 227 regulations and frameworks, 1,354 controls, 830 penalty-bearing; guides still say 190 and 1,230.
8. Number conflicts to avoid in docs: TCO calculator pairs, 80% against 22% tokens, sovereign regions, tier names, 1.4M against 10M TPS.
9. The 44 guides give a nine-area problem taxonomy that Understanding pages can serve as the post-decision layer; models and routing and spec-driven development have no concept page.
10. About Akka describes SDK capabilities only; Specify, Verify, Optimize, the console and the place of AAO and Inference need a mapping to docs sections.
