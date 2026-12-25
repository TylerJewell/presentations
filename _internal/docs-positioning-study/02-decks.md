# Docs positioning study: presentation decks

Scope: slide sources in `C:\Users\tyler\competition`. Citations use `deck/slide-folder`. Prefixes:
`sales/` = `sales-presentation/slides/`, `gartner/` = `gartner-presentation/slides/`,
`dev/` = `dev-presentation/slides/`, `gov/` = `_wip/governance/slides/`.
Dates are the latest commit touching the path (`git log --date=short`).

Two sources outside the named slice are cited because the alignment plan names them as the
primary deck or the source of truth: `akka-overview/index.html` (the live short overview deck,
last commit 2026-10-14) and `_build/corpus_counts.py` (computes the regulation counts that
deck tokens fill in). Two image-only slides were viewed because the slide is the image:
`gartner/04-platform` (`assets/images/akka-agentic-ai-platform.png`) and `sales/05-platform`
(`assets/images/akka-platform.png`).

---

## 0. Deck inventory and recency

| Deck | Source of slide order | Slides | Latest change | Audience | State |
|---|---|---|---|---|---|
| Sales overview (long) | `sales-presentation/builder/slide-registry.json` | 17 | registry 2026-07-10; `00-title` 2026-08-11 | Enterprise buyers, first meeting | Built by `build-all.py`; older than the live short overview |
| Akka Specify (delivered outcome) | `specify-registry.json` | 9 | 2026-07-28 | Buyers who want a delivered system | Built |
| Akka Specify (modernization) | `specify-draft-registry.json` | 9 | 2026-07-29; `spd-05-sdlc` 2026-10-13 | Engineering and platform leaders | Title says "DRAFT", but `CLAUDE.md` says this is the deck published at `platform/specify` |
| Akka Optimize | `optimize-registry.json` | 10 | 2026-07-26 | AI owners, FinOps, budget owners | Built |
| Gartner | `gartner-presentation/builder/slide-registry.json` | 14 registered of 26 folders | 2026-09-13 | Industry analysts, 30-minute session | Built separately; 12 folders are unregistered |
| Dev (R&D) | `dev-presentation/builder/slide-registry.json` | 16 | 2026-06-08 | Internal R&D offsite | `README.md` calls it a "Confidential R&D offsite teaching deck" |
| Governance (WIP) | `_wip/governance/builder/slide-registry.json` | 16 | 2026-10-07 | Bank risk and governance teams (CIBC requirements slide) | Work in progress |
| Overview redesign, flywheel (WIP) | `_wip/overview-redesign/`, `_wip/factory-flywheel/`, `_wip/overview-flywheel/HANDOFF.md` | previews | 2026-08-03 to 2026-08-09 | Buyers | Merged into `akka-overview/index.html` |
| Agentic System Stack graphic | `system-oversight-slide.html`, `system-oversight-slide-blueprint.html` | 1 each | 2026-08-07 | Architects | Standalone reference |
| Alignment plan | `_internal/presentation-product-family-alignment-plan.md` | — | dated 2026-07-18, untracked | Internal | Superseded in naming (see §3.4) |

The folder named `dev-presentation` is an internal R&D whiteboard deck about governance.
No deck in this slice is written for external developers. The developer-facing material
closest to the docs is the panel copy in `sales/family-platform` and the toolchain slide
`sales/spd-05-sdlc`.

Metadata defects in the registries: `specify-registry.json` and `specify-draft-registry.json`
carry `"product": "verify"`, and `optimize-registry.json` carries `"product": "specify"`.
The sales `README.md` describes an optimize deck numbered `ts-00…ts-N`; the folders are
`opt-*`.

---

## 1. Narrative arc of each deck

### 1.1 Sales overview, long deck (`slide-registry.json`)

| # | Folder | Content |
|---|---|---|
| 00 | `00-title` | "Scale AI, efficiently." Eyebrow "AGENTIC SYSTEMS PLATFORM". |
| 01 | `01-hero` | "Production reliability since 2007." "The runtime making the world's most complex systems reliable." Counters: 100K+ production deployments, 2B+ people daily, 52 banks in production, 19+ InfoSec certifications. |
| 02 | `02-types` | "The world's systems have relied on Akka for 18 years." Eight use-case tiles with customer logos: transact & reason, analytics, memory, digital twins, streaming, workflows, edge relays, model inference ("Agent & tool execution"). |
| 03 | `03-taxonomy` | "The agent landscape." Human-driven agents versus always-on agents, plus an AI security and governance vendor map. |
| 04 | `04-complexity` | "Agentic AI amplifies production complexity." Four question groups (Intent, Autonomy, Boundaries, Posture) over a wall of roughly 50 component names grouped as AI App, Safeguards, Reliability, Improvement, Stack. |
| 05 | `05-platform` | "Akka Agentic AI Platform. Lowest TCO. Highest Velocity." Image: Components → Runtime ← Harnesses, Runtime → Cloud Stack, installed in Akka's Cloud, your VPC, or your Kubernetes. |
| 06 | `06-specifications` | "Two lifecycles. One platform. Two specifications. One certified system." Dev Spec (Build) and Eval Matrix (Govern) feed Akka Specify, which generates one certified AI service; Akka Verify validates it. |
| 07 | `07-platform-use-cases` | "One platform. Every AI use case." 12 weeks (Global Payments Processor), 5B tokens/sec (Fox), 2,000 devs and data scientists (Manulife). |
| 08 | `08-framework` | "Akka vs. The Other Guys." Integrated runtime, total cost, uniform governance, cloud freedom, each contrasted with frameworks and hyperscalers. |
| 09 | `09-innovations` | "Three core innovations": actor-based concurrency and clustering; stateful, durable, sharded in-memory data; event-driven streaming with backpressure. |
| 10 | `10-devzero` | "Describe what you want. Ship it in hours." A `spec.md` for a loyalty service turns into an architecture of entities, a workflow, views and a timer. |
| 11 | `11-resilience` | "Agentic AI that never goes down." 6×9s, <10ms memory access, millions of concurrent transactions; link to the Resilience Tester demo. |
| 12 | `12-governance` | "AI regulations are costly and imposing." 7% of turnover, governance tools "outside looking in", petabyte retention, uneven practices; link to the Governance Console demo. |
| 13 | `13-customers` | Spotlights: Manulife, Tubi, Swiggy, John Deere, Global Payments Processor. |
| 14 | `14-packages` | "One platform. Any cloud." Sandbox, Starter, Day 2 Ops, Business Continuity, Sovereign Cloud. |
| 15 | `15-specify` | "Or have it delivered. AI, delivered." Akka Specify as a guaranteed outcome. |
| 16 | `16-closing` | Repeats the title. |

Story: Akka is a proven runtime (since 2007), agentic AI multiplies production complexity,
Akka pre-integrates the parts that frameworks and hyperscalers leave to the customer, the
runtime innovations make that possible, and the customer can either build on the platform or
buy a delivered system. Reliability is the opening proof. Efficiency is the title.

The long deck does not include the `family-platform` slide, so it never shows the
Specify/Verify/SDK/Optimize layer diagram. Its only platform diagram is the older
Components/Runtime/Harnesses/Cloud Stack image in `05-platform` (last changed 2026-07-10).

### 1.2 Live short overview (`akka-overview/index.html`, reference)

Sections in order: title "Scale AI, Efficiently." → `economics` (supply, demand, constraint:
the cost of intelligence falls up to 10× a year, demand follows Jevons Paradox, early
inefficiency stalls adoption) → `smallest-scale` ("We make the smallest things efficient, so
that AI can scale." with the hero counters and a Manulife quote) → `platform` (the
four-solution layer diagram with flywheel loops) → `architecture` (integrated platform
diagram) → `largest-scale` ("We stay efficient at the largest scale.") → `resilience` →
`deploy` (packages) → `explore` (the four-solution diagram again, with component panels) →
`contact`.

Story: intelligence is getting cheap and demand is unlimited, so execution efficiency
decides who scales; Akka makes each unit efficient and stays efficient at large scale.
This is the efficiency-led positioning introduced by commit `05896a6` (2026-08-11, "Lead
the positioning with efficiency rather than reliability").

### 1.3 Akka Specify, delivered-outcome deck (`specify-registry.json`)

| # | Folder | Content |
|---|---|---|
| 0 | `sp-00-title` | "Spec-driven production AI." |
| 1 | `sp-01-what` | "AI, delivered." UP (99.9999%), SAFE (governance enforced), SMART (improves in production). Specify "delivers production-grade agentic AI systems as a guaranteed outcome". |
| 2 | `sp-02-specs` | "From your specifications to one governed system." Dev Spec (goals and intent, functional requirements, knowledge sources) and Eval Matrix (risk envelope, operational envelope, improvement policy). |
| 3 | `sp-03-weeks` | "Delivered in weeks, not quarters." Same loyalty-service spec animation. |
| 4 | `sp-04-runs` | "Runs in your environment. Managed by ours." Secure install, private data link, 24/7 SRE. |
| 5 | `sp-05-choice` | "An AI outcome in weeks without the FDE cost." Labor-led delivery versus spec-driven delivery. |
| 6 | `sp-06-price` | "One fixed price." Platform, infrastructure, tokens, training, delivery and SRE in one number. |
| 7 | `family-platform` | Shared four-solution slide. |
| 8 | `sp-07-close` | "Production AI, delivered in weeks." |

Story: Akka builds, governs and runs your AI system for a fixed price, faster than
forward-deployed engineers. Specify is presented as a service outcome.

### 1.4 Akka Specify, modernization deck (`specify-draft-registry.json`)

| # | Folder | Content |
|---|---|---|
| 0 | `spd-00-title` | "Software that stays free of technical and knowledge debt." |
| 1 | `spd-01-what` | "Software, delivered." UP, CLEAN ("No debt as it ages"), TRUE ("Specs match what runs"). Specify is "spec-driven development tooling". |
| 2 | `spd-02-specs` | "Specifications and systems that never drift." Dev Spec plus exit conditions, auditors that "verify every condition", Eval Matrix; output adds "Harnesses — tests, docs, training, CI/CD". |
| 3 | `spd-03-weeks` | "GREENFIELD AND MODERNIZATION. Delivered in weeks." Legacy behaviour becomes checks; "Verified parity". |
| 4 | `spd-04-factory` | "Your software factory, modernized." Rewrites, turnover, capacity, partners, portability ("rebuild the system anywhere, including off Akka"). |
| 5 | `spd-05-sdlc` | "Works with the toolchain you already have." Exit-condition catalogue, assistant install commands, repo layout, CI systems, scanners, and the platform layer diagram. |
| 6 | `spd-06-proof` | 5,000 onboardings/month, 2 months to parity, $2M per year removed. |
| 7 | `spd-07-family` | Copy of `family-platform`. |
| 8 | `spd-08-close` | "Modernize how you build software, and keep it modern." Install from akka.ai. |

Story: specifications and exit conditions live in the repo, every change is checked against
them, so systems do not accumulate debt; the same mechanism rebuilds legacy systems with
verified parity. Specify is presented as tooling inside the customer's SDLC.

### 1.5 Akka Optimize (`optimize-registry.json`)

| # | Folder | Content |
|---|---|---|
| 0 | `opt-00-title` | "Own Your Intelligence." Observe, Route, Train, Serve. |
| 1 | `opt-01-problem` | Open-weight models reach frontier quality; narrow traffic suits a small model (Gemma 3 4B tuned 0.80 vs GPT-4o 0.76); "up to 12× lower inference cost". |
| 2 | `opt-03-product` | "One loop that keeps making your AI better." Model leverage, data sovereignty, cost governance. |
| 3 | `opt-06-architecture` | "Route to the best model, from any vendor." Client harnesses, Akka managed plane (governance, scorecards, AI Gateway, continuous training), inference on your GPUs or Fireworks. |
| 4 | `opt-05-prove` | "Build intelligence from your own data." RL-tuned 4–12B base, promotion gate, rollback. |
| 5 | `opt-02-economics` | "Full control over what your AI costs." $60.0M baseline to $11.2M; 81% saved; cost per verified task $0.0152 → $0.0031. |
| 6 | `opt-04-target` | "Find the work worth specializing." Per-agent SLM-fit table. |
| 7 | `opt-07-costgov` | "One view of quality, cost, and what to do next." Console views for budget owner, AI owner, system owner. |
| 8 | `family-platform` | Shared four-solution slide. |
| 9 | `opt-08-close` | 90-day Optimization Assessment: Install, Observe, Witness. |

Story: most agent traffic is narrow and verifiable, so Akka trains and serves smaller owned
models against the customer's own evaluations, which cuts cost per verified task.

### 1.6 Gartner (`gartner-presentation/builder/slide-registry.json`)

| # | Folder | Content |
|---|---|---|
| 1 | `00-title` | "Scaling Agentic AI in the Enterprise." Tyler Jewell, CEO. |
| 2 | `01-hero` | "Est. 2007 — 18 years of production reliability"; same counters as `sales/01-hero`. |
| 3 | `04-platform` | Image: Akka Agentic AI Platform, layers "DELIVER & GOVERN" (Specify, Verify), "BUILD & RUN" (SDK), "MODELS & COMPUTE" (Optimize). |
| 4 | `05-platform-use-cases` | "AI Scaling: compress delivery, scale tokens, and scale teams." Dojo 12 weeks, Fox 5B tokens/sec, Manulife 2,000 devs on 100 projects. |
| 5 | `cost-of-intelligence` | Image: supply, demand, constraint. |
| 6 | `wf1-principles` | "Scaling AI starts with principles." Eight workforce-adoption principles. |
| 7 | `wf2-leverage-friction` | "AI makes people faster. It can also make them slower." Leverage versus friction; 65 unattended ports. |
| 8 | `wf3-control-plane` | "Scaling AI requires a technology control plane." Six layers from employee AI tools to logging, evals and audit. |
| 9 | `optimize-engine` | Image: Observe → Route → Train → Serve. |
| 10 | `03-complexity` | "Agentic AI amplifies production complexity." Eight capabilities from Data & Context to Monitoring. |
| 11 | `pr-readiness` | "Scaling AI is a production-readiness problem." What every distributed system needs, and what agentic AI adds. |
| 12 | `08-devzero` | "Any person · any skill set. Describe what you want. Ship it in hours." |
| 13 | `gp-golden-paths` | "Golden paths make AI governable at scale." One spec, git-tracked changes, eval-driven development, regulatory classification, multi-tenant cloud. |
| 14 | `zz-thankyou` | "Let's build production AI, together." |

Story: enterprise AI scaling is a workforce problem, a control-plane problem and a
production-readiness problem; Akka answers with the platform, golden paths and spec-driven
development. This is the only deck that talks about people and adoption practices.

Unregistered Gartner folders with distinct content: `03b-sla` ("An Agentic AI Platform
optimizes the AI SLA": Components, Runtime, Harnesses, Stack; tokens down, availability,
velocity and accuracy up), `06-hyperscalers`, `13-delivery` (Frame, Govern, Specify, Ship,
Improve; "Production slice in 4-6 weeks"), `14-partners` (Deloitte, NTT DATA, AVOWS).

### 1.7 Dev (R&D offsite) deck

| # | Folder | Content |
|---|---|---|
| 00 | `00-title` | "Governance-First AI." From EvalMatrix definitions to generated posture, controls and governed systems. |
| 01 | `01-foundation` | "Governance is the first and last topic in AI." Define, Enforce, Prove. |
| 02–05 | `02-observations-model` … `05-observations-evidence` | Tables of typed observations (groundedness, tool authority, disparate impact, logging completeness, and others), each with trigger, use and regulatory pattern. |
| 06 | `06-shift` | "Deterministic systems made governance a bolt-on. AI makes it structural." |
| 07 | `07-trust-loop` | "Trust requires a closed loop: score, control, regress." |
| 08 | `08-akka-move` | Functional requirements and EvalMatrix definitions both flow through Specify, which generates services and controls; Akka converges them. |
| 09 | `09-evalmatrix` | EvalMatrix row fields: Control, Measurement, Consequence, Enforcement locus, Proof. |
| 10 | `10-control-loci` | Runtime, Human flow, Build/CI, Deployment, Operations, Evidence. |
| 11 | `11-human-controls` | HITL as an application-flow pause; HOTL as a human evaluation source. |
| 12 | `12-layering` | Corporate, domain and project EvalMatrices. |
| 13 | `13-harness-roadmap` | TestKit core, control assertions, EvalKit core. |
| 14 | `14-whiteboard` | Open questions. |
| 15 | `15-azure-comparison` | Microsoft Foundry announcements mapped to Akka equivalents. |

Story: probabilistic systems need governance defined as source, compiled into controls at
several loci, and proven by evidence. The deck states that the convergence mechanism is not
specified (`dev/08-akka-move`: "R&D boundary").

### 1.8 Governance deck (WIP)

| # | Folder | Content |
|---|---|---|
| 1 | `00-title` | "Governance of Agentic Systems. Ten principles behind an operating model." |
| 2 | `00a-cibc-requirements` | Customer requirements: govern agents built elsewhere, real-time policy enforcement, drift, FinOps, lifecycle intake. |
| 3 | `00b-ai-regulations` | 7% of turnover, outside-looking-in tools, 10-year retention. |
| 4 | `01-posture` | "You define your AI risk posture as sets of controls." Decide, Define, Enforce. |
| 5 | `02-lifecycle` | "Postures have a lifecycle." Risk profile → Control Matrix → running system → improvement loop. |
| 6 | `03-control-types` | "There are only five types of controls." Guardrail, Evaluation, Human, Gate, Sanitizer. |
| 7 | `04-control-sources` | Akka corpus ("226 regulations · 1,369 controls"), corporate policy, project. |
| 8 | `05-controls-as-software` | Signed control bundles ("control matrix") that grow v1 → v3 as the agent gains authority. |
| 9 | `06-trace-outcomes` | "Every control execution produces a verdict." Upheld, breached, inconclusive, error. |
| 10 | `07-three-environments` | Documents, pre-production, production; retest scope by change type. |
| 11 | `07b-compliance` | "Compliance is observing the verdicts for a group of controls over time." |
| 12 | `08-drift` | "Drift is a pattern change in the verdict ledger." |
| 13 | `09-ai-gateway` | "Controls can be enforced on 3rd party agents" through the AI gateway, with some controls implemented in the agent. |
| 14 | `10-tokenomics` | "Traces, tokens, and verdicts are recorded together." |
| 15–16 | `zz-appendix-governance-demo`, `zz-thankyou` | Demo appendix, close. |

The title promises ten principles; the slides number Principle 01 through Principle 11.

### 1.9 Agentic System Stack graphic

`system-oversight-slide.html` and its blueprint variant draw eight layers from L01 "Runtime &
Environment" to L08 "Workflow & Orchestration", three horizontal planes (governance and human
control; identity, security and trust; observability, evals and economics), a "who controls"
band (HITL, HOTL, System Oversight) and four composition patterns (sequential handoff,
delegative workers, team leadership, moderation). Source line: "Akka AutonomousAgent docs -
Anthropic engineering - Google agents guide". The alignment plan proposes it for the Specify
deck; no registry uses it.

---

## 2. How Akka is defined on title and opening slides

| Deck | Title line | Category or definition line |
|---|---|---|
| Sales long (`00-title`, `01-hero`, `05-platform`) | "Scale AI, efficiently." | Eyebrow "AGENTIC SYSTEMS PLATFORM"; "The runtime making the world's most complex systems reliable."; "Akka Agentic AI Platform. Lowest TCO. Highest Velocity." |
| Live short overview | "Scale AI, Efficiently." | Eyebrow "The Agentic Systems Platform"; platform slide: "A platform designed to scale AI efficiently across diverse dev teams, projects, and geographies while lowering token costs and enforcing policies." |
| Gartner (`00-title`, `01-hero`, `04-platform`) | "Scaling Agentic AI in the Enterprise." | Same hero line as sales; platform image uses the same "designed to scale AI efficiently…" sentence as the live overview. |
| Specify delivered (`sp-00`, `sp-01`) | "Spec-driven production AI." | "Akka Specify delivers production-grade agentic AI systems as a guaranteed outcome". |
| Specify modernization (`spd-00`, `spd-01`) | "Software that stays free of technical and knowledge debt." | "Akka Specify is spec-driven development tooling that builds an agentic system from plain-language specifications and checks every change against them." |
| Optimize (`opt-00`) | "Own Your Intelligence." | "Your AI runs in your own environment and keeps getting smarter on your own data." |
| Governance WIP (`00-title`, `01-posture`) | "Governance of Agentic Systems." | "Akka defines and enforces controls that represent the boundaries of acceptable AI." |
| Dev R&D (`00-title`, `01-foundation`) | "Governance-First AI." | "Governance is the first and last topic in AI." |
| Overview redesign WIP (`overview-base.html`) | "Reliable AI for Every Industry." | Eyebrow "The Agentic Systems Platform". |

Comparison:

- Two category names coexist. "Agentic Systems Platform" is the eyebrow on the sales title,
  the live overview and the WIP redesign. "Akka Agentic AI Platform" is the product name on
  every platform diagram. The house-voice skill requires "the Akka Agentic AI Platform" on
  every surface and bans "Akka Platform".
- The opening claim moved from reliability to efficiency. The sales hero and Gartner hero
  still lead with "reliable". The live overview replaced the hero with "We make the smallest
  things efficient, so that AI can scale." The redesign WIP still says "Reliable AI for
  Every Industry."
- "Since 2007" is used in the hero on every deck. "18 years" appears in `sales/02-types`
  and `gartner/01-hero`.
- The runtime is the subject of the sales and Gartner hero ("The runtime making…"). The live
  overview names the runtime only inside the platform body copy: "Akka runs your agentic
  system in our proprietary platform that guarantees resilience and scalability".
- The alignment plan's core line, "Akka is the only platform where the runtime that executes
  the agent is also the runtime that governs it - inline, durably, non-sampled, and
  identically in dev and prod", appears on no slide in this slice. Its four promises
  ("Never Fail", "Self-Governing", "Self-Improving", "For Every Team") survive in partial
  form as UP/SAFE/SMART in `sp-01-what` and as UP/CLEAN/TRUE in `spd-01-what`.

---

## 3. Product family as presented

### 3.1 Names and current definitions

The single-sourced panel copy is `sales/family-platform` (latest commit 2026-10-14, "Solution
pages: SDK and Specify definitions, no SDK cost claim"). `sales/spd-07-family` and
`akka-overview` carry the same text, synced by `_build/sync_cake.py`.

| Solution | Layer | Chips | Definition in `family-platform` |
|---|---|---|---|
| Akka Specify | Define & Govern | specs · generation · modernization | "spec-driven development tooling that builds an agentic system from plain-language specifications and checks every change against them." |
| Akka Verify | Define & Govern | evaluations · guardrails · policies · evidence | "runtime-native evaluation, enforcement, evidence and governance for agents built on Akka or elsewhere." |
| Akka SDK | Build & Run | agents · autonomous agents · workflows · event sourced entities · key value entities · views · HTTP/gRPC/MCP endpoints · timed actions · consumers | "the component model for building agentic systems. The platform's runtime guarantees the resilience and scalability of everything built with it." |
| Akka Optimize | Models & Compute | SLMs · training · grading · routing | "routes traffic to the best open-weight model and trains smaller ones on your data." Measure: "cost per verified task". |

### 3.2 Diagrams, described

**Four-solution layer diagram** (`sales/family-platform`, `spd-07-family`, `gartner/04-platform`
image, live overview). Three stacked rows. The top row holds Akka Specify and Akka Verify side
by side. The middle row is one wide Akka SDK box. The bottom row is one wide Akka Optimize box.
Dotted lines connect Specify and Verify down to the SDK, and the SDK down to Optimize. Clicking a
box opens a definition panel; SDK chips open per-component panels. In the live overview each box
also carries a three-step loop: Specify "spec → build → check", Verify "control → run → measure",
SDK "supervise → adapt → rebalance", Optimize "route → observe → train"
(`_wip/overview-flywheel/HANDOFF.md`).

**Integrated platform diagram** (`sales/spd-05-sdlc`, live overview `architecture`). Inside
"Akka Agentic AI Platform": Akka Access Surfaces (Console, MCP, CLI, APIs) on top; "Your AI
agents and services" (evaluations, policies, orchestration, guardrails, tools); Akka Clustering
(actor-based concurrency, streaming and backpressure, durable execution, in-memory sharded data,
split-brain resolution, brokerless messaging, event sourcing); AI Gateway (model routing by
cost, performance, task); Inference (your SLMs); Kubernetes with Akka Resilience & Scalability
Operators (elasticity, rolling updater, HA/DR, patching); Observability (tracing logs, agent
memory, policy records); commodity infrastructure (compute, memory, storage) at the bottom.
Outside: end users and third-party agents over HTTP, gRPC, MCP, A2A; your systems, frontier
models, semantic memory, systems of record. Installs in Akka's Cloud, your VPC, or your
Kubernetes. Third-party agents and harnesses named: Claude Code, GitHub Copilot, Codex,
LangGraph, LlamaIndex, CrewAI.

**Older four-part diagram** (`sales/05-platform` image, `gartner/03b-sla` unregistered).
Components ("The building blocks that express what a system does": agents, agent memory, AI
asset registry, stream processing, agent orchestration, MCP tools, models, vector DB, private
data) and Harnesses ("The tooling to build, test and evaluate agentic AI changes": Ops console,
Dev sandbox, TestKit, EvalKit, Infosec control, Cost mgmt) both point into Runtime ("The
clustering that executes your system reliably"), which sits on the Cloud Stack ("The
infrastructure for operating many systems": active-active HA/DR, runtime patching, rolling
updates, multi-tenancy, elastic scaling, shared compute). No solution names appear.

**Factory flywheel variant** (`_wip/factory-flywheel/slide-platform.html`). Three peer boxes,
Development (Akka Specify), Intelligence (Akka Optimize) and Governance (Akka Verify), over a
band labelled "AKKA RUNTIME · ACTOR CONCURRENCY". Akka SDK does not appear by name.

**Spec-to-system diagram** (`sales/06-specifications`, `sp-02-specs`, `spd-02-specs`). Two
input columns. Build (PM, Dev, ML Eng, Data Eng, Business Analyst, Citizen Dev) writes the Dev
Spec. Govern (Risk, Security, Compliance, SRE, FinOps) writes the Eval Matrix. Both carry
"v1.4 · versioned · tracked". Both flow into Akka Specify, which outputs one system: the
application, its governance, and (in `spd-02`) harnesses for tests, docs, training and CI/CD.

### 3.3 Disagreements between decks

| Topic | Variant A | Variant B | Variant C |
|---|---|---|---|
| Top layer label | "Define & Govern" (`family-platform`, live overview) | "Deliver & Govern" (`gartner/04-platform` image and aria-label, `factory-flywheel/slide-platform-swap.html`, `overview-redesign`) | — |
| Akka Specify | "spec-driven development tooling" (`family-platform`, `spd-01-what`, live overview) | "spec-driven delivery: tooling for developers and non-developers to build and test agentic systems" (`gartner/04-platform` image, `overview-redesign`) | "delivers production-grade agentic AI systems as a guaranteed outcome" (`sp-01-what`, `sales/15-specify`) |
| Akka Verify | "runtime-native evaluation, enforcement, evidence and governance" (`family-platform`) | "governs agents at runtime: it decides what an agent may do and records what it did" (`overview-redesign/overview-new.html`) | "Validate what's running and fine-tune AI from your production data" (`sales/06-specifications`); fine-tuning now belongs to Optimize |
| Akka SDK | "the component model for building agentic systems" with the runtime as a platform property (`family-platform`) | "the component model and runtime for agentic systems" (`overview-new.html`) | SDK "drops operating costs up to 90%" (`four-efficiencies-preview.html`); removed from `family-platform` on 2026-10-14 |
| Akka Optimize | "routes traffic to the best open-weight model" (`family-platform`) | "Route to the best model, from any vendor" with frontier fallback (`opt-06-architecture`) | "Token Shredder" (alignment plan) |
| Verify's control list | policies, evaluations, guardrails, sanitizers, HITL escalations (`family-platform`) | five types: guardrail, evaluation, human, gate, sanitizer; "not a sixth 'policy' type" (`gov/03-control-types`, `_wip/governance/README.md`) | — |
| Governance source artifact | "Eval Matrix" (`06-specifications`, `sp-02`, `spd-02`) | "EvalMatrix" (`dev/09-evalmatrix`) | "Control Matrix" (`gov/02-lifecycle`, `gov/05-controls-as-software`) |
| Where Specify sits relative to governance | Specify generates the governance controls from the Eval Matrix (`dev/08-akka-move`, `06-specifications`) | Verify owns evaluations, guardrails, policies and evidence (`family-platform`) | — |

### 3.4 Disagreements with the alignment plan

- The plan's family is "Build on Akka, Akka Specify, Akka Verify, Token Shredder". The decks
  use Akka SDK and Akka Optimize. Commit `51b7c15` (2026-07-25) renamed Token Shredder to
  Optimize.
- The plan calls the four "products" and proposes "One platform. Four paths." The house-voice
  skill calls them solutions, bans "products", and bans count-based enumerate-then-collapse
  shapes other than "one Platform, four Solutions".
- The plan proposes a shared slide titled "Part of the Akka Agentic AI Platform." with the
  line "One runtime. One evidence record. One governance model." The built shared slide is
  `family-platform`, titled "An integrated platform." with "The platform uses smart shared
  abstractions to make every AI system as efficient as possible." There is no per-deck
  highlight of the active solution.
- The plan says Specify should be "the spec-driven system development and modernization layer"
  first and a packaged delivery capability second. The built `specify-registry.json` deck still
  leads with the delivered outcome. The modernization deck follows the plan's primary framing.
- The plan cites `akka-verify/index.html` as the Verify deck. No Verify deck exists in the
  sales registries.
- The plan cites `token-shredder-6-registry.json` and `token-shredder-registry.json`. Neither
  file exists.

---

## 4. Core claims and proof points

### 4.1 Company and runtime

| Claim | Where | Conflict |
|---|---|---|
| Since 2007 | `sales/01-hero`, `gartner/01-hero`, live overview | — |
| 18 years | `sales/02-types`, `gartner/01-hero` | Plan reports "20 years" elsewhere in the repo; plan recommends "Since 2007" |
| 100K+ production deployments | `sales/01-hero`, `gartner/01-hero`, live overview | — |
| 2B+ people rely on Akka daily | same | — |
| 52 banks in production | `sales/01-hero`, `gartner/01-hero` | Live overview says 52 "Financial services firms in production" |
| 19+ InfoSec certifications | `sales/01-hero`, `gartner/01-hero` | Live overview replaces it with "1/3 of the Fortune 500"; plan reports 25% elsewhere |
| 99.9999% / 6×9s availability | `08-framework`, `11-resilience`, `sp-01`, `spd-01`, `15-specify`, live overview | — |
| <1 min RTO, 0-byte RPO | `08-framework`, `09-innovations`, live overview packages | — |
| <10ms memory access | `11-resilience`, live overview | `09-innovations` says 4ms reads, 10ms writes |
| 4KB actors, 200M actors per core, 1M node clusters | `sales/09-innovations`, `gartner/07-innovations` | "1M node clusters" has no source on the slide |
| 70–90% lower infra TCO | `08-framework`, `gartner/06-hyperscalers` | Live overview: "up to 90% less infrastructure spend than Python-based systems"; density +500%, compute up to 80%, over-allocation waste up to 75% |
| "Replaces 6-8 separately billed services" | `14-packages` | `gartner/06-hyperscalers`: "a single line item, not eight" |
| Largest-scale figures: 10K devs on golden paths, 1,000s of policies, 400M concurrent users, petabyte in-memory streaming, 10T tokens per core | live overview `largest-scale` | Appear in no deck in this slice |

### 4.2 Customers

| Customer | Claims by deck |
|---|---|
| Payments provider | "Global Payments Processor", 12 weeks, fresh college graduates (`sales/07`, `sales/13` "thousands of merchants monthly"); "Dojo", 12 weeks (`gartner/05`, `overview-redesign`); "Britain's largest payments provider", 5,000 onboardings/month (`spd-06-proof`). Commit `ecc7e69` (2026-07-03) is titled "Dojo anonymization", yet the Gartner deck names Dojo. |
| Fox | 5B tokens per second (`sales/07`, `gartner/05`); "150k → 22k cores after porting to Akka" (`four-efficiencies-preview.html`). |
| Manulife | 2,000 developers and data scientists across 100 projects (`sales/07`, `gartner/05`); "2,000 global devs in 6 countries with central risk control" (redesign); quote "50% latency improvement and 300% concurrency improvement" from Jodie Wallis, CAIO (live overview). |
| Swiggy | "Cuts Prediction Latency by 50%", 71ms (`sales/13`); "144ms to 71ms while reducing token consumption 22%" (redesign). |
| Tubi, John Deere | `sales/13` only; John Deere "1,000+ tractor sensors". |
| $4B APAC bank | "budgeted for 3 years, reached parity in 2 months" (`spd-06`). |
| North American grocer | "$2M per year removed", replaced in 4 weeks (`spd-06`). |
| Ntiva | n8n workflow re-implemented overnight, 1,500 TPS (live overview only). |
| 65 OSS ports | 65 systems in 99.3 hours, mean 92 min per port, 57 of 65 improved, median 97.6% answer parity (`gartner/wf2-leverage-friction`). |

### 4.3 Governance corpus

| Figure | Where |
|---|---|
| `{{CORPUS_REGULATIONS}}`, `{{CORPUS_CONTROLS}}`, `{{CORPUS_PENALTY_CONTROLS}}` build tokens | `sales/12-governance`, `family-platform` |
| Current computed values: 227 regulations, 1,354 controls, 830 penalty-bearing controls across 145 regulations | `_build/corpus_counts.py` run on 2026-10-14 against `C:\Users\tyler\explainability` |
| "226 regulations · 1,369 controls" (hard-coded) | `gov/04-control-sources` |
| "190 AI regulations", "190 REGS" | `overview-redesign/overview-new.html`, `four-efficiencies-preview.html` |
| 174, 186, 189, 191 regulations; 704, 962 controls; 574 with penalties | Reported by the alignment plan as found elsewhere |
| 7% of global turnover; 10-year retention under EU AI Act Art. 72 | `sales/12-governance`, `gov/00b-ai-regulations` |

### 4.4 Delivery speed and price

| Claim | Where |
|---|---|
| "Ship it in hours", "Hours, not weeks" | `sales/10-devzero`, `gartner/08-devzero` |
| "production-ready systems in days" | platform body copy (`factory-flywheel`, `overview-redesign`); "Build systems in days without FDEs" (`overview-base.html`) |
| "Delivered in weeks" | `sp-01`, `sp-03`, `sp-05`, `spd-03`, `sp-07-close` |
| "Production slice in 4-6 weeks" | `gartner/13-delivery` (unregistered) |
| "One fixed price" | `sp-06-price`, `14-packages`, `08-framework` ("One fixed fee"). Commit `a3c1ae0` (2026-07-19) is titled "drop fixed-price copy", and `spd-09-price` is archived, but these slides still carry it. |
| Exit-condition catalogue of "1,200" | `spd-05-sdlc`; the 18 category counts on the same slide sum to 1,210 |

### 4.5 Optimize

"Up to 12× lower inference cost" (`opt-01`); 81% saved, $60.0M → $11.2M (`opt-02`, modelled on
an assumed $2,500 per developer per month); cost per verified task $0.0152 → $0.0031, "−80% ·
+2 pts quality" (`opt-02`); quality 0.87 → 0.89 at 21% of tokens (`opt-05`); ~50MB adapter on a
4–12B base (`opt-05`). The plan reports "up to 80%" and "up to 70% fewer tokens" elsewhere.
`opt-02` cites future-dated model prices (GPT-5.6 Sol, Claude Fable 5, Jun–Jul 2026).

---

## 5. Concepts the decks teach

### 5.1 Agentic systems and agent types

`sales/03-taxonomy` gives the clearest mental model in the slice. Human-driven agents (Claude
Code, Copilot, Cursor, Glean, Writer) inherit the user's identity, live for a session, are
triggered by a human with a human present at every step, and need "no persistence required".
Always-on agents (Temporal, LangGraph, Azure AI, AWS Bedrock) use the service's own
credentials, are "Durable — survives human absence", are triggered by "Events, schedules,
other systems", need the human loop to be defined, and require "Concurrent, shared-usage —
distributed state, event-driven, HA & failure recovery" on containers, queues and durable
storage. Akka positions itself for the second column.

`gartner/pr-readiness` teaches agentic AI as a distributed system plus additions. Each row pairs
a distributed-systems concern with its agentic counterpart: reliability gains "Model fallbacks,
checkpoint & resume agents"; cost gains "Token budgets, runaway-loop guards"; testing gains
"Evals, LLM-as-judge, golden datasets"; human oversight gains "Human-in-the-loop, kill switches,
guardrails".

`sales/04-complexity` and `gartner/03-complexity` frame agentic AI as a component sprawl. The
sales version lists roughly 50 parts the customer must "stitch together". The Gartner version
lists eight capabilities (Data & Context, Retrieval, Evals, Orchestration, Tracing, Policy,
Human Oversight, Monitoring). Both open with the same Intent, Autonomy, Boundaries and Posture
questions.

### 5.2 Components (SDK)

`family-platform` defines every SDK component in one or two sentences. These definitions are
the closest deck text to the docs:

- Agents: "interacts with an AI model to perform a specific task", session memory shareable
  with other agents, function tools.
- Autonomous Agents: "runs as a durable process", typed tasks with instructions and result
  schema, a decision loop driven by the runtime; delegation, handoff and teams are exposed "as
  tools".
- Workflows: "long-running, multi-step business processes", either "keeps it moving or rolls it
  back".
- Event Sourced Entities: "persist every event that led to it", journal with ACID semantics,
  state rebuilt by replay.
- Key Value Entities: "a single current value", exactly one instance per entity in the cluster,
  commands handled one at a time.
- Views: read across many entities or query by a non-id field.
- HTTP, gRPC, MCP endpoints; Timed Actions ("guaranteed to run at least once"); Consumers
  (read entity journals, state changes, or broker topics, and produce events outward).

### 5.3 Runtime mechanisms

`sales/09-innovations` names the runtime's three mechanisms: in-memory actor-based concurrency
and clustering ("Hot processes that run in memory, replicate across the cluster, and survive
any node"), stateful durable sharded data ("replayable from its own event journal"), and
event-driven streaming with backpressure "without an external broker". Each is tied to uses:
split-brain operations, agent memory, durable execution workflows, CQRS views, active-active
HA/DR. The integrated diagram repeats the list as "Akka Clustering".

Durable execution is taught through outcomes: "State is durable by default and replayable from
its event journal, so an agent that fails mid-task resumes from where it stopped"
(`family-platform`). No deck shows a step-by-step recovery sequence. The Resilience Tester demo
link (`11-resilience`) is the deck's demonstration.

Multi-region appears only as numbers and package tiers: active-active HA/DR, <1 min RTO, 0-byte
RPO, "Region-aware routing, one logical system", "Reliable gRPC replication", and the Business
Continuity tier with "3 Akka VPCs". No slide explains replication or conflict handling.

### 5.4 Governance

The decks give three overlapping models.

- Sales (`06-specifications`, `12-governance`, `08-framework`): governance is a second
  specification, the Eval Matrix, authored by risk and compliance teams and woven into agents
  ("Aspect-woven safeguards — controls injected into your agents").
- R&D (`dev/01` to `dev/13`): governance is source. Observations are typed facts. Trust is a
  loop of score, control and regress. EvalMatrix rows carry Control, Measurement, Consequence,
  Enforcement locus and Proof. Controls compile to runtime, human-flow, CI, deployment,
  operations and evidence loci. Matrices layer corporate → domain → project.
- Governance WIP (`gov/01` to `gov/10`): posture is a set of controls; there are five control
  types; controls come from the corpus, corporate policy or the project; controls ship as signed
  versioned bundles; every execution yields a verdict (Upheld, Breached, Inconclusive, Error);
  compliance is verdicts over time; drift is a pattern change in the verdict ledger; third-party
  agents are governed through the AI gateway; tokens and verdicts are recorded with traces.

The governance WIP is the most recent (2026-10-07) and the only one that cites a machine-checked
schema (`framework/schema/control.schema.yaml`, v2.6, in the `governance-explainability` repo).

Human oversight is defined three different ways:

| Source | HITL | HOTL |
|---|---|---|
| `dev/11-human-controls` | "Application flow pause"; the workflow waits for a human decision | "Human as Evaluation source"; the human produces an observation |
| `system-oversight-slide.html` | "End users provide feedback on answers, actions, and outcomes." | "A system manager reviews agent behavior and provides guidance." |
| `system-oversight-slide-blueprint.html` | "Approval or review sits directly inside the execution path." | "The loop runs; exceptions, thresholds and release gates escalate." |

`gov/03-control-types` uses a single "Human" type ("A named person holds authority over the
decision"). `_wip/governance/README.md` records that the human sub-types are unresolved upstream.

### 5.5 Spec-driven development

The modernization deck gives the full model. A spec has a Dev Spec (goals and intent,
functional requirements, knowledge sources) and an Eval Matrix (risk envelope, operational
envelope, improvement policy). Exit conditions are the "definition of done". Auditors "verify
every condition". A change that drifts "fails before it ships". Everything is versioned beside
the code in a fixed layout (`spd-05-sdlc`): `.akka/` (constitution and templates),
`akka-context/`, `specs/` (one folder per feature), `docs/`, `harnesses/`, `.github/workflows/`,
`AGENTS.md`, `src/`. Modernization turns legacy behaviour into checks the new system must pass,
yielding "Verified parity" (`spd-03`). The 1,200 exit conditions fall into 18 categories, from
Functional ("The API returns exactly what it promised to return.") to Infrastructure &
deployment. Deploying on the Akka Agentic AI Platform "asserts three conditions —
observability, resilience, and scalability — as covered by the platform".

The loyalty-service animation (`10-devzero`, `sp-03`, `spd-03`, `gartner/08-devzero`) maps a
spec to component types: LoyaltyAccount → Event Sourced Entity, RewardsProgram → Key Value
Entity, Redemption → Workflow, two Views, a daily timer, REST endpoints. It cites
`/akka:design`, a command name that does not appear in the current skill list.

### 5.6 Evaluation and model optimization

`opt-04-target` teaches grading: deterministic grading for structured output (SQL, JSON
validation) and an LLM judge for unstructured output. Scores feed governance (audit trail),
training (reward signal) and promotion. `opt-05-prove` teaches a promotion gate (quality at or
above baseline, token drop at or above target), canary then fleet, automatic return to the
proven model on regression. `opt-07-costgov` adds an evaluation ladder (offline eval, shadow,
canary). "Cost per verified task" is the unit across Optimize and `family-platform`.

### 5.7 Agent composition

The Agentic System Stack graphic names four composition patterns and maps them to SDK
constructs: sequential handoff (`canHandoffTo`), delegative workers (`Delegation`), team
leadership (`TeamLeadership`), moderation (`Moderation`). It separates loop engineering ("one
execution cycle") from orchestration ("composes loops, agents and workflows"). Each layer has a
metaphor label ("THE BRAIN", "THE HANDS", "BODY & LEGS", "THE LIBRARY").

### 5.8 Market thesis

The live overview and `gartner/cost-of-intelligence` teach supply (cost of intelligence falls up
to 10× a year), demand (Jevons Paradox), and constraint (early inefficiency compounds; switching
cost "grows non-linearly"). Each figure carries a named source.

---

## 6. Competitive framing

| Slide | Named alternatives | Contrast drawn |
|---|---|---|
| `sales/08-framework` | AWS Bedrock, Azure AI Foundry, Google Vertex AI, Gemini Enterprise, LangChain, CrewAI, LlamaIndex | Integrated runtime with Akka-owned SLA versus components the customer wires; one fee versus per-call bills plus FDEs; aspect-woven safeguards versus hand-rolled verification; any datacenter and BSL licence versus lock-in |
| `gartner/06-hyperscalers` (unregistered) | AWS Bedrock, Azure AI Foundry, Gemini Enterprise Agent Platform | Same rows, hyperscalers only |
| `sales/03-taxonomy` | Claude Code, Copilot, Cursor, Glean, Writer; Temporal, LangGraph, Azure AI, AWS Bedrock; 12 AI governance vendors (Zscaler, Netskope, Lakera, Harmonic, W&B, Fiddler AI, Nightfall AI, Private AI, Arize AI, Galileo AI, Credo AI, Holistic AI) | Places Akka among always-on agent runtimes; governance tools sorted by the question they answer |
| `sales/12-governance`, `gov/00b` | Governance tools in general | "Governance tools watch from outside — they can't enforce at agent boundaries" |
| `sp-05-choice` | Palantir, OpenAI, Anthropic, Microsoft, AWS | Labor-led FDE delivery (3–12 months, time and materials, effort guaranteed) versus spec-driven delivery (weeks, one price, outcome guaranteed) |
| `opt-01`, `opt-06` | Frontier APIs (GPT-4o, Claude Sonnet 3.7, GPT-5.5, Opus 4.8); Fireworks as a serving partner | Owned specialized models versus metered frontier calls |
| `dev/15-azure-comparison` | Microsoft Foundry (ASSERT, Agent Control Specification, Purview, Agent 365, Entra, Defender) | EvalMatrix as a business-authored source; broader control loci; evidence-grade history versus OTel trace portability |
| `spd-05-sdlc` | 19 CI systems, 15 scanners, 5 AI assistants | Framed as integrations, not competitors |
| Live overview | Claude Code, GitHub Copilot, Codex, LangGraph, LlamaIndex, CrewAI | Shown as third-party agents and harnesses that Akka governs |

LangGraph, LlamaIndex and CrewAI appear as competitors in `sales/08-framework` and as governed
third-party agents in the live overview.

Several deck lines break the house-voice rules the docs also follow: "Akka vs. The Other Guys"
(insult), "Frameworks and hyperscalers sell you parts — and the army to assemble them"
(em-dash punchline), "Delivered in weeks, not quarters" (`sp-03`; the skill cites this exact
phrase as banned antithesis), "Two lifecycles. One platform. Two specifications. One certified
system." (`06-specifications`, enumerate-then-collapse), "Agentic AI that never goes down"
(overstatement; the live overview replaced it with "Agentic AI that heals itself when nodes
fail.").

---

## 7. Terminology

### 7.1 Terms used the same way across decks

| Term | Use |
|---|---|
| Akka Agentic AI Platform | Product name on every platform diagram |
| Akka Specify, Akka Verify, Akka SDK, Akka Optimize | Solution names in every deck dated after 2026-07-25 |
| Agents, autonomous agents, workflows, event sourced entities, key value entities, views, timed actions, consumers, HTTP/gRPC/MCP endpoints | SDK component names, consistent with the SDK |
| Active-active HA/DR, RTO, RPO | Resilience vocabulary |
| Guardrails, sanitizers, evaluations, HITL, HOTL | Safeguard vocabulary |
| Exit conditions, auditors, drift | Specify vocabulary (`spd-*`, `family-platform`, live overview) |
| Cost per verified task | Optimize unit |
| Golden paths | `gartner/gp-golden-paths`, live overview flywheel copy |
| Your VPC, Akka's Cloud, Your Kubernetes, sovereign | Deployment vocabulary |

### 7.2 Terms that vary

| Concept | Variants |
|---|---|
| Category | Agentic Systems Platform; Akka Agentic AI Platform; "Agentic AI Platform" (`gartner/03b-sla`) |
| Top layer | Define & Govern; Deliver & Govern; Development / Governance (`factory-flywheel`) |
| Specify's nature | spec-driven development tooling; spec-driven delivery; a guaranteed delivered outcome |
| Governance artifact | Eval Matrix; EvalMatrix; Control Matrix; "Safeguard contract" (`06-specifications`) |
| Functional artifact | Dev Spec; "Functional contract" (`06-specifications`); functional requirements (`dev/08`) |
| Control types | five types (guardrail, evaluation, human, gate, sanitizer); Verify list adds "policies"; `04-complexity` adds attestations, halts, harnesses |
| Human oversight | HITL/HOTL defined three ways (§5.4); "System Oversight" as a third tier only in the stack graphic |
| Output of Specify | "One certified AI service"; "One governed system"; "One system, built and run" |
| Tooling | Harnesses (TestKit, EvalKit, Ops console, Dev sandbox); "AI harnesses" meaning coding assistants (`family-platform`: "AI harnesses your teams already use"); "AI assistants" (live overview) |
| Model work | SLMs; specialized models; adapters; "your SLMs"; open-weight models |
| Entry tier | Starter (`14-packages`, `overview-new.html`); Dedicated (live overview) |
| Evidence record | evidence record; interaction log; verdict ledger; "Policy Records"; audit trail |

"Harness" carries two meanings: Akka's test and eval tooling (`05-platform` image,
`dev/13-harness-roadmap`, `spd-02`) and the customer's AI coding assistant (`family-platform`,
`opt-04`, `opt-06`, `spd-05`).

---

## 8. Implications for the docs

The docs' About Akka nav (`ROOT/nav.adoc`) is organized as What is Akka, Agents, Orchestration,
Memory, Streaming, Automated Operations, Akka Internals. The Understanding nav
(`concepts/nav.adoc`) covers distributed systems, architecture model, deployment model, state
model, declarative effects, multi-region, AI agents, orchestration patterns, and governance and
the runtime.

### 8.1 Mirror

- **The four-solution layer diagram and its definitions.** `sales/family-platform` is the
  single-sourced, most recent wording (2026-10-14), synced into the live overview. The About
  Akka nav still follows the older Agents/Orchestration/Memory/Streaming split, which no current
  deck uses. A What is Akka page that shows Specify, Verify, SDK and Optimize in the "Define &
  Govern / Build & Run / Models & Compute" layers would match every current buyer deck.
- **The SDK component definitions** in `family-platform`. They are short, accurate to the SDK,
  and already approved. Docs and decks would then define each component the same way.
- **The always-on agent model** from `sales/03-taxonomy`: service identity, durable lifecycle,
  event and schedule triggers, defined human loop, distributed state. This fits the opening of
  `concepts:ai-agents`.
- **Agentic AI as a distributed system plus additions** (`gartner/pr-readiness`). The
  Foundations group in Understanding already starts from distributed systems; this table gives
  the bridge to the agentic group.
- **The runtime mechanisms** named in `sales/09-innovations` and the integrated diagram
  (actor concurrency and clustering, sharded durable in-memory state, brokerless streaming with
  backpressure, event sourcing, split-brain resolution). These match the Akka Internals and
  state-model pages and give buyers' vocabulary a docs destination.
- **Agent composition patterns** from the stack graphic (handoff, delegation, team leadership,
  moderation), which map to SDK constructs and to `concepts:ai-orchestration-patterns`.
- **Spec-driven development** as taught in `spd-02` and `spd-05`: Dev Spec, Eval Matrix, exit
  conditions, auditors, the repo layout. Understanding has no concept page for it.
- **Evaluation** as taught in `opt-04` and `opt-05`: deterministic graders versus LLM judges,
  and scores used for governance, training and promotion. Understanding has no concept page for
  evaluation or model optimization.
- **Deployment options** with one vocabulary: Akka's Cloud, your VPC, your Kubernetes, sovereign
  plane. This matches `concepts:deployment-model`.

### 8.2 Avoid or settle first

- **Governance vocabulary is unsettled.** Eval Matrix, EvalMatrix and Control Matrix name the
  same artifact; Verify's list includes "policies" while the governance WIP says policy is not a
  control type; HITL and HOTL have three definitions. `concepts:governance-and-the-runtime`
  should use the names the SDK and console ship (for example the verdict vocabulary Upheld,
  Breached, Inconclusive, Error, which the governance README says comes from the live console)
  and should not adopt any deck's term until marketing settles one.
- **Third-party agent governance has a stated limit.** `gov/09-ai-gateway` says agents not built
  on Akka route model and tool calls through the AI gateway, and "Some controls need to be
  implemented in the agent". Docs that describe Verify for external agents should state that
  limit. `family-platform` omits it.
- **Volatile figures.** Use "since 2007", not "18 years". Do not copy the regulation or control
  counts; decks show 190, 226, 227 and the plan lists four more. Use "financial services firms"
  or drop the bank count, since the live deck changed it. Keep RTO and RPO as "<1 min" and
  "zero-byte" if used at all.
- **Speed claims.** Hours, days, weeks and 4–6 weeks all appear. Concept docs should describe
  the mechanism and leave delivery speed to marketing.
- **Fixed-price and delivered-outcome framing.** The `sp-*` deck presents Specify as a service.
  The docs describe Specify as tooling, which matches `spd-*`, `family-platform` and the plan's
  primary positioning.
- **"Agentic Systems Platform" as a category name.** House voice requires "Akka Agentic AI
  Platform". The docs should use the product name.
- **Metaphor labels** from the stack graphic ("THE BRAIN", "THE HANDS") and the flywheel and
  cake language. House voice bans them; docs should name the layer.
- **Overstatement and antithesis lines** listed in §6 ("never goes down", "not quarters", "The
  Other Guys").
- **Solution grammar.** House voice says the four are solutions, never products, and never say
  they "run on" the platform or can be used on their own. If the docs adopt the family diagram,
  they inherit this rule. That conflicts with any docs page that presents the SDK as usable
  standalone; the docs team should decide which rule governs docs.
- **The older Components/Runtime/Harnesses/Cloud Stack model** (`sales/05-platform`,
  `gartner/03b-sla`). It is still in the long sales deck but no current deck builds on it. The
  docs should not mirror it.

### 8.3 Gaps the docs could fill

- Multi-region is shown only as RTO/RPO numbers and package tiers. `concepts:multi-region` can
  supply the mechanism that buyers are promised.
- Durable execution is shown only as an outcome ("resumes from where it stopped"). A
  recovery-sequence explanation in Understanding has no deck competitor.
- No external developer deck exists. The Understanding section is the only place a developer
  gets the model the buyer decks assume.
