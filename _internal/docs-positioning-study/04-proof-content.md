# Proof, content and enablement: positioning inputs for the About Akka and Understanding refactor

Study date 2026-10-14. Sources are the case studies, the technical blog corpus, the field
enablement program, the prospect pages, the demos, and four files in `_internal/`. Paths are
relative to `C:\Users\tyler\competition\` unless written in full. Recency comes from
`git log`; `_internal/` is git-ignored, so its recency comes from file modification times.

| Source | Last change | Note |
|---|---|---|
| `case-studies/` (17 studies + rules) | 2026-08-09 (`45298a8`); library added 2026-07-03 (`041811a`) | Rules expanded 2026-08-01 and 2026-08-02 |
| `enablement/` | 2026-08-07 (`03b3735`, `d5689d1`) | `d5689d1` moved the program to the `enablement` branch and untracked it on main |
| `prospects/` | 2026-09-03 (`bf57d88`) | AWS capability map is the newest file |
| `demos/` | 2026-08-07 (`2f03e6f`) | Product tour is a prototype with most panels "Not yet populated" |
| `blog-technical/posts/` | 2026-10-02 (`1ce10c6`) | See section 3 |
| `_internal/pnc-rfp-answers.tsv` | 2026-05-07 (mtime) | Oldest source in the slice |
| `_internal/pnc-rfp-strategic-answers.md` | 2026-06-01 (mtime) | |
| `_internal/blog-refresh-2026-08.md` | 2026-08-07 (mtime) | |
| `_internal/blog-plan-ai-cost-2026-09.md` | 2026-09-02 (mtime) | |

---

## 1. Customer proof

### 1.1 The case-study library

Every study follows `case-studies/case-study-rules.md`: eight sections, an "Akka ROI Scorecard"
with three fixed metrics (Speed to Production, Cost to Operate, Scale), and a closing "agentic
opportunity" section that extrapolates an AI use case the customer has not necessarily built
(rules §3). Two rules bear directly on whether the docs can reuse these numbers:

- Rule §6 and rule §1 allow invented ROI figures: "Inventing ROI figures is allowed where the
  source lacks them … state them cleanly as fact, never flagged as invented"
  (`case-study-rules.md:36`, `:86`).
- Rule §2 requires every story to be told under the umbrella "Akka Agentic AI Platform" or
  "Akka Specify", including customers who adopted the open-source library a decade ago
  (`case-study-rules.md:45-46`).

The library therefore mixes primary-source figures with figures written to fill the scorecard.
The scorecard cell that most often lacks a primary source is Cost to Operate, and several
studies carry the same round value there (60% in Capital One, Coho AI and DeductiveAI).

**Financial services**

| Customer | Use case | Figures claimed | File |
|---|---|---|---|
| Capital One | Real-time auto-loan decisioning (Auto Navigator), batch to real time | 100 → 486 applications/min (4.9×); 180–200 ms decisions; legacy took 2+ days; ~4M cars, 12,000+ dealers; "60% lower cost per decision" | `case-studies/capital-one.md` |
| Yields | Model-risk-management SaaS; every validation step is an event, replayable for GDPR and NIST audit | Up to 90% lower model-management cost; 65% faster validation; 20× more models governed | `case-studies/yields.md` |

**Telecommunications and connectivity**

| Customer | Use case | Figures claimed | File |
|---|---|---|---|
| Verizon | Replaced a decade-old Oracle commerce platform | 1,600 → 12,000 orders/min (7.5×); response 6 s → 2.4 s; TCO and hardware halved; sales +235%; conversion +197%; builds overnight → seconds; emergency fixes 24 h → same day | `case-studies/verizon.md` (the reference implementation for the rules) |
| Amazon eero | Cloud control plane for mesh WiFi; each home network and node is an independent unit | 10M+ home networks; 10+ updates in first 3 months; "<$0.02 per managed home per month" | `case-studies/eero.md` |
| Esdiac | International calling and payments network | 65% lower infrastructure cost; 5,000-customer ceiling → tens of thousands across 400+ cities; 3× feature delivery | `case-studies/esdiac.md` |

**Retail, travel, consumer**

| Customer | Use case | Figures claimed | File |
|---|---|---|---|
| Walmart | Web and mobile backend moved to commodity VMs on private cloud | Web conversion +20%; mobile orders +98% in 4 weeks; page load −36%; 400K page views/hour; 20–50% lower infra cost; 7× faster developer startup | `case-studies/walmart.md` |
| Norwegian Cruise Line | Monolith (3 backends, 5 codebases) to service-oriented architecture | 4× release frequency; 65+ deployments in 12 months, zero rollbacks; shipboard payments 2+ years without a crash; 45% lower run cost | `case-studies/norwegian.md` |
| Swiggy | ML prediction serving for city-scale order assignment | P99 144 ms → 71 ms; 5,000+ predictions/s on one model; 1-minute SLA; five batching and deduplication strategies named | `case-studies/swiggy.md` (tagged Akka Optimize) |
| Fox (file `tubi.md`) | Real-time content recommendation over 300,000 titles | "5 billion tokens per second"; 150,000 → 22,000 cores; 40% lower cost per session; 3× development velocity | `case-studies/tubi.md` (tagged Akka SDK) |

**Industrial, manufacturing, science**

| Customer | Use case | Figures claimed | File |
|---|---|---|---|
| John Deere | Precision Ag telemetry from 1,000+ sensors per combine, fused with weather and agronomy data | 1M+ sensor events/s; half the infrastructure cost; 60% less build effort | `case-studies/john-deere.md` |
| Renault Group (with reflek.io) | Digital execution twins of factories; 5–6 production systems unified | 35+ plants; 20% lower parts inventory | `case-studies/renault.md` |
| CERN | Accelerator telemetry acquisition layer | 2.5M+ signals/day (~3.5 TB); ~100,000 messages/s; ~90,000 subscriptions; zero data loss through maintenance; cluster recreates itself after network loss | `case-studies/cern.md` |

**Healthcare and life sciences**

| Customer | Use case | Figures claimed | File |
|---|---|---|---|
| Doctolib | Encrypted inter-server messaging for 1M+ providers, no external cache or queue | 2,500 messages/s peak; 99.9999% availability; 3 months, 2 engineers; quote from Jasper Aarts | `case-studies/doctolib.md` |
| Llaama | T2R2 reproducibility platform: immutable audit trail and DAG over research workflows | "months → weeks"; the $7B industry figure is placed in the Cost to Operate cell | `case-studies/llaama.md` (tagged Akka Specify) |

**AI-native and software services**

| Customer | Use case | Figures claimed | File |
|---|---|---|---|
| DeductiveAI | Multi-agent root-cause analysis over telemetry knowledge graphs | RCA up to 90% faster; time-to-mitigation −70%; 10-person team | `case-studies/deductive-ai.md` (tagged Akka Specify) |
| Coho AI | Product-led revenue platform | 75% faster to market (2 months vs 4–6); quote from CTO Michael Ehrlich | `case-studies/coho-ai.md` (tagged Akka Specify) |
| Trust1Team | Integration and fintech delivery shop | 1 → 3 microservices per sprint, 3-person team; 15M invoices/year; 40+ projects | `case-studies/trust1team.md` (tagged Akka Specify) |

### 1.2 Proof outside the case-study library

The most-cited customers in sales collateral are absent from the library or carry different
figures there.

- **Manulife** appears in more published collateral files than any other customer (40 non-HTML,
  108 total, excluding `_internal/`, `_wip/`, `scratchpad/`). The standard line is "2,000
  developers in 6 countries under central risk control" (`_internal/akka-facts.md`;
  `enablement/00-foundation.md`). `akka-facts.md` also carries "up to 300% more concurrency and
  30–50% faster processing" sourced to `akka.io/blog/go-slow-to-go-fast`. There is no Manulife
  case study.
- **Dojo** carries the Akka Specify proof ("AI merchant onboarding in production in weeks, built
  by college graduates") in enablement and in `_internal/blog-refresh-2026-08.md`, while
  `_internal/akka-facts.md` states "Dojo is NOT permitted in public-facing docs."
- **Heritage figures** carry the scale story: in production since 2007, 100,000+ deployments,
  2 billion people a day, 52 financial services institutions, one third of the Fortune 500,
  Dell Technologies Capital as largest shareholder (`enablement/00-foundation.md:19-22`;
  `_internal/akka-facts.md`).
- **Platform measurements**: 99.9999% availability, sub-1-minute RTO, zero-byte RPO, 1.4M TPS at
  9 ms, 4 ms reads and sub-10 ms writes for memory, 200M actors per core, 1M-node clusters
  (`_internal/akka-facts.md`; `enablement/01-solution-akka-sdk.md:54-63`).

### 1.3 Frequency across materials

File counts across published collateral (battlecards, comparisons, `llms/`, website, enablement,
sales decks, case studies), excluding `_internal/`, `_wip/`, `_build/` and `scratchpad/`:

| Customer | Files | Line most often attached |
|---|---|---|
| Swiggy | 111 | "144 ms to 71 ms"; "~50% latency reduction"; "22% fewer tokens" (Optimize) |
| Manulife | 108 | "2,000 developers in 6 countries under central risk control" (Verify) |
| Tubi / Fox | 91 / 93 | "5 billion tokens per second"; "150,000 → 22,000 cores" (SDK) |
| Verizon | 89 | "750% increase in order-processing capacity; 6 s → 2.4 s" |
| John Deere | 79 | "1,000+ tractor sensors turned into real-time insight" |
| Capital One, Walmart | 27, 25 | Logo lists; case study only |
| Dojo | 26 | Specify proof, despite the public-use ban |
| CERN, Doctolib, Renault, Norwegian, eero | 10–18 each | Case study and logo lists only |
| Esdiac, Yields, Trust1Team, Coho AI | 6–8 each | Case study only |

Battlecards and comparison pages carry a shared proof strip of Swiggy, Tubi, John Deere and
Verizon (28 files each in `battlecards/` and `comparisons/`). Enablement uses a one-customer-per-
solution mapping: Fox for Akka SDK, Dojo for Akka Specify, Swiggy for Akka Optimize, Manulife
for Akka Verify (`enablement/_program.md:24`, `enablement/00-foundation.md:69-74`).

---

## 2. Use-case taxonomy

The case studies, enablement and prospect pages describe Akka workloads in the following
categories. Each row gives the description the materials use and the customers attached.

| Use case | How the materials describe it | Customers |
|---|---|---|
| Agentic AI systems | Agents, memory, orchestration, guardrails, evaluation and inference in one runtime; agents that survive failure, wait days on a human, and run under a non-sampled evidence log (`enablement/00-foundation.md:10-12`) | DeductiveAI, Manulife, Dojo; every case study's "agentic opportunity" section |
| Real-time transactional and commerce systems | High-concurrency order, booking and decisioning flows under peak load | Verizon, Walmart, Capital One, Norwegian |
| ML and AI serving at scale | Batching, feature reuse and prediction fanout under a latency SLA | Swiggy, Fox/Tubi |
| Streaming and telemetry ingestion | Continuous, backpressured streams without an external broker; device fleets and sensor data | John Deere, CERN, eero |
| Digital twins and edge-to-cloud | Every physical object modelled as a live, event-driven entity between factory and cloud | Renault, eero |
| Regulated audit and reproducibility | Every step recorded as an event; replayable record for regulators | Yields, Llaama, Doctolib |
| Secure messaging and pub/sub | Sharding, clustering and replication in place of an external cache and queue | Doctolib |
| Spec-driven delivery and modernization | Plain-language specifications verified continuously; legacy behaviour recovered as checks; non-AI wedge projects (`enablement/02-solution-akka-specify.md:76-131`) | Trust1Team, Coho AI (retro-tagged) |
| AI governance for agents on any runtime | Risk survey → signed Eval Matrix → enforcement points → Governance Posture Package; works for third-party agents with a stated coverage line (`enablement/04-solution-akka-verify.md:155-165`) | Manulife; prospect pages for CCS Medical, OSFI insurers, HIPAA covered entities |
| AI cost reduction | Routing to smaller models, training specialists on graded production traffic, cost per verified task (`enablement/03-solution-akka-optimize.md`) | Swiggy |
| Sovereign and hosted AI | In-country hosting, multi-tenant serverless for SMBs and single-tenant Akka Automated Operations regions for enterprises (`prospects/kyivstar.html`) | Kyivstar (prospect) |

The disqualifiers in `enablement/00-foundation.md:157-168` define the edge of the taxonomy: a
single-agent internal tool with no SLA, an agent estate inside one SaaS perimeter, pure model
hosting or GPU demand, and a stateless website chatbot. The "what Akka is not" list
(`00-foundation.md:141-155`) excludes desktop copilots, the open-source actor library, model
marketplaces, vector databases and the customer's context graph. `_internal/akka-facts.md`
frames the same boundary as **process-attached** agents (unattended, on a service identity)
against **person-attached** agents (Claude Code, Copilot).

---

## 3. Technical blog themes

The corpus is 131 posts in `blog-technical/posts/` plus rewritten copies at the top of
`blog-technical/`. Git history records only when the corpus was ported (2026-08-07 to
2026-10-13); publish dates below come from the `<time datetime>` tag or byline in each file.

### 3.1 Topics

| Theme | Representative posts (publish date) |
|---|---|
| Agentic AI platform and concepts | `the-autonomous-operating-environment` (2026-05-27); `agentic-systems-are-distributed-systems` (2025-08-19); `agentic-ai-why-experience-matters` (2025-08-28); `event-sourcing-the-backbone-of-agentic-ai` (2025-08-08); `agentic-ai-architecture` (2025-08-05); `introducing-akkas-new-agent-component` (2025-07-11); MCP/A2A/ACP explainer (2025-05-15); SEO listicles (2025-04 to 2025-08) |
| Actor model and reactive foundations | `reactive-programming-versus-reactive-systems` (2023-10-24); 2019 "Design techniques for stateful cloud-native apps" series, parts 1–4 |
| Event sourcing, CQRS, sagas | `saga-patterns-in-akka` parts 1–5 (2025-01-13); durable-state queries (2023-06-12) |
| Durable execution and workflows | `workflows-with-akka` (2025-01-14); workflow step syntax demo (2025-09-03) |
| Clustering and sharding | `how-does-akka-clustering-work` (2025-05-06); `the-database-is-the-bottleneck` (2024-06-04); `benchmarking-database-sharding-in-akka` (2024-08-06); cell-based architectures (2025-06-13); rolling updates (2023-05-16) |
| Multi-region and active-active | `active-active` (2023-05-30); `multi-region-replicated-apps` (2025-02-01); `build-and-run-apps-with-6-9s-availability` (2025-02-05); `demo-recovering-a-completely-destroyed-region` (2025-09-01); `demo-surviving-the-split` (2025-12-12) |
| Streaming and brokerless messaging | `akka-streaming` (2025-07-09); Kafka vs brokerless benchmark (2022-12-12); adaptive stream parallelization (2023-06-01); gRPC performance (2021-09-14) |
| Edge | Eleven posts from 2023-05 to 2024-06, including scale to zero (2023-11-27) and edge–cloud event communication (2023-11-10) |
| Agent memory | `akka-memory-durable-in-memory-and-sharded-data` (file dated 2024-11-12; content is July 2025 or later) |
| Cost of AI | `lowering-the-cost-of-ai` (2026-09-08, top-level only); `fast-cheap-agent-decisions` (2026-09-23) |
| Akka Specify | `introducing-akka-specify` (2026-03-16); `we-ported-65-oss-projects` (2026-08-26) |
| Governance and security | `building-the-akka-mcp-gateway` (2026-08-05); Gartner session (2026-07-01); `go-slow-to-go-fast` (2026-05-15); `trustworthy-ai-with-akka` (2025-09-08); zero trust (2024-06-25) |
| Customer and partner | `manulife-selects-akka` (2026-03-10); Deloitte (2025-08-26); financial services (2025-07-22); Swiggy (2024-02-29) |
| Releases and company | Akka 3 and FAQ (2024-11-15); Lightbend is now Akka (2024-11-14); agentic platform launch (2025-07-11); licensing (2022-09-07) |

The 2026 posts move the story from the July 2025 "Agentic Platform" (Orchestration, Agents,
Memory, Streaming) to one platform with four solutions. `the-autonomous-operating-environment`
introduces the AutonomousAgent component and the line "frameworks made agents programmable,
harnesses made agents usable, runtimes make agents operable". Akka's own blog had no post on AI
cost before September 2026 (`_internal/blog-plan-ai-cost-2026-09.md`).

### 3.2 How the blog explains the architecture

Strength ratings judge the passage as the basis for a docs concept page.

**Actor model — strong.** `reactive-programming-versus-reactive-systems`: "In Akka, the unit of
work and state is called an actor and can be seen as a stateful, fault-tolerant, isolated, and
autonomous, component or entity … extremely lightweight … millions of them concurrently on a
single machine … communicate using asynchronous messaging … built-in mechanisms for automatic
self-healing and are distributable and location transparent by default."
`akka-edge-unifying-the-cloud-and-edge` adds Hewitt's framing: asynchronous communication plus
"long-lived stable addresses to stateful isolated Actors" decouple actors "in time and space".

**Location transparency — strong.** Same post: "the ability to scale the system in the same way,
using the same programming abstractions, with the same semantics, across all dimensions of
scale—from CPU cores to data centers," and "Message-passing and location transparency allow for
components to be taken offline and replaced or rerouted without affecting the end-user
experience."

**Event sourcing — strong.** `how-does-akka-clustering-work` and `the-database-is-the-bottleneck`
explain the append-only log, replay on recovery, snapshots, and the log as the feed for query
models, external calls and replication. `akka-memory` gives the regulator example: "what did the
agent know when it made decision X?" is answered by replaying the journal to timestamp X.
`building-the-akka-mcp-gateway`: "Adding an escalation status later is just another event, not
an update that overwrites history."

**CQRS — medium.** `saga-patterns-in-akka-part-2-read-models` is the clearest Akka-specific
source ("A View component is the most natural way to achieve full CQRS"). The 2019 post is
generic.

**Durable execution — strong.** `lowering-the-cost-of-ai`, Technique 12: "journaling each step as
it completes. The state of the run lives outside the process, so a restart reads the journal,
sees that nine steps are done, and continues at ten," and "any step that touches the outside
world needs an idempotency key." `agentic-ai-why-experience-matters`: a step, once defined, is
"eventually executed … in the right order, with the right context, even in the face of
failure." `workflows-with-akka` shows compensation with a stock-reservation and payment example.

**Clustering and sharding — strong, close to page-ready.** `how-does-akka-clustering-work`: "for
each entity identity, there is only one instance that holds the system of record," with a worked
example of 100,000 entities in 100 shards over 20 nodes rebalancing when the cluster grows to
25, plus shard coordinator, passivation and slices. `the-database-is-the-bottleneck` adds 1,024
slices deterministically mapped to databases.

**Multi-region — strong.** `demo-surviving-the-split` covers the single-writer principle, primary
handover by a consensus protocol that requires all regions, manual downing of a failed region,
conflict detection with version vectors, discarded events kept in the journal, and per-entity
forward-only recovery. `build-and-run-apps-with-6-9s-availability` explains "local strong
consistency with distributed eventual consistency," replication filters for residency, and the
latency cost of cross-region strong consistency. `active-active` explains replicated event
sourcing as event sourcing plus CRDTs, with code written against the library API.

**Agent memory — strong, with dated code.** `akka-memory` compares short-term session memory (an
event-sourced entity per session id, built into the Agent component) with long-term memory
built on workflows and entities, in one table covering scope, backing component, compaction,
retention and query surface. `lowering-the-cost-of-ai` Technique 7 defines compaction.

**Backpressure and streaming — medium.** `akka-streaming`: flow control "propagates back-pressure
from sinks to sources … uses the event journal or message brokers as durable buffers."
`agentic-systems-distributed.html` applies backpressure, supervision and multiplexing to LLM
token streams.

**Elasticity and resilience — medium.** `reactive-programming-versus-reactive-systems` defines
resilience as responsive under failure and elasticity as responsive under load.
`agentic-ai-why-experience-matters` maps failure modes to mechanisms (queue saturation to bounded
mailboxes and backpressure; node crash to event-sourced actors; cascading retries to circuit
breakers and supervision). The other posts list mechanisms without explaining them.

**Governance — medium.** `building-the-akka-mcp-gateway` (read-only tools by default, time-boxed
elevation, every call recorded); `trustworthy-ai-with-akka` separates "Akka's role" from "your
role", which suits a shared-responsibility page; `lowering-the-cost-of-ai` Technique 9 separates
input guardrails, output guardrails and budget guardrails.

**Evaluation — medium.** `lowering-the-cost-of-ai` Technique 15 defines cost per verified task
(total spend divided by runs that passed evaluation) with a worked example: a model 30% cheaper
whose pass rate falls from 85% to 50% raises cost per verified task by about 19%.

### 3.3 Benchmarks and numbers in the blog

- `benchmarking-database-sharding-in-akka`: 75/25 read/write mix on PostgreSQL db.r6g.2xlarge;
  1 database 108k req/s at 9 ms p99; 8 databases 1M req/s at 34 ms p99 on 25 × m5.8xlarge; cost
  $24.32–$28.78 per 1,000 IOPS per month. This is the only throughput figure in the corpus with
  a published method.
- `akka-innovations-multi-cloud-edge-and-security-enhancements`: 4M req/s for one entity type,
  11 ms p99, on 16 Postgres instances.
- `build-and-run-apps-with-6-9s-availability`: about $300K a year for more than 1K TPS at six
  nines; p99 read 8 ms, write 14 ms; "never experiencing a Sev1 outage that led to data loss in
  15 years".
- `we-ported-65-oss-projects`: 99.3 hours, 9.41B tokens, mean 92 minutes per port; LOC or
  performance improved on 57 of 65; a RAG rewrite from 200K to 9K LOC with eval accuracy 64% to
  95% in 48 hours.
- Kafka against brokerless pub/sub: both reached 16,000 events/s with the database as the limit.

### 3.4 Strongest explanations for the Understanding section

| Docs concept | Blog source to adapt |
|---|---|
| Actor model, location transparency, resilience, elasticity | `reactive-programming-versus-reactive-systems` |
| Entities, sharding, passivation, slices | `how-does-akka-clustering-work` |
| Database scaling | `the-database-is-the-bottleneck` with the sharding benchmark table |
| Durable execution and idempotency | `lowering-the-cost-of-ai` Technique 12; `workflows-with-akka` |
| Multi-region, conflict handling, regional recovery | `demo-surviving-the-split`; consistency section of `build-and-run-apps-with-6-9s-availability` |
| Agent memory | `akka-memory` table, with current annotations |
| Event sourcing as audit record | `akka-memory`; `building-the-akka-mcp-gateway` |
| Agents and tasks | "Fundamental Concepts" table in `the-autonomous-operating-environment` |
| Evaluation and cost per verified task | `lowering-the-cost-of-ai` Technique 15 |

---

## 4. Enablement

The field program lives in `enablement/` (modules 00–10, ten scenarios, a certification).
`_internal/partner-enablement-brief.html` is older (header "April 2026", tagline "The Agentic
Systems Platform") and uses an earlier frame.

### 4.1 How sellers are taught to explain Akka

**One sentence** (`enablement/00-foundation.md:10-12`, repeated in the 90-second statement at
`:174-177`): "Akka is an agentic AI platform for enterprises. The platform runs the whole agentic
system in a single runtime: the agents, their memory, orchestration, guardrails, evaluations,
training, and inference. That runtime guarantees resilience and scalability, so a system that
compiles on Akka is ready for production."

**Lineage** (`00-foundation.md:14-17`): the platform is distinct from the open-source actor
library formerly maintained by Lightbend; "That library … is the lineage. The platform is the
product." A prospect who used Akka years ago is told the same runtime now runs the platform.

**Structure.** One offering, the Akka Agentic AI Platform, with four solutions sharing "a shared
runtime with a single evidence record and a single governance model" (`00-foundation.md:24-37`).
Each solution is defined by the cost it removes:

| Solution | Definition taught | Cost removed | Proof |
|---|---|---|---|
| Akka SDK | The component model and runtime for building agentic systems | Infrastructure | Fox, 150,000 → 22,000 cores |
| Akka Specify | Spec-driven development and delivery of governed systems | Rework | Dojo |
| Akka Optimize | Routes traffic to the best model and trains smaller ones on customer data | Token spend | Swiggy, 22% fewer tokens |
| Akka Verify | Runtime-native evaluation, enforcement, evidence and governance for agents on Akka or elsewhere | Governance effort | Manulife |

**Problem framing** (`00-foundation.md:39-63`): intelligence cost falls up to 10× a year and
demand rises with it; AI applications spend 30–40% of revenue on cost of goods sold against
10–15% for SaaS; projects that scale past pilot run 2–3× over cost; 20–40% of engineering
capacity is lost to rework.

**Single-runtime argument** (`00-foundation.md:76-115`): hyperscalers offer comparable breadth as
separate services the customer provisions and connects. On Akka a system that compiles is ready
for production, inference and grading run beside the agents, and guardrails act while the agent
works. "Every problem has one correct form": one way to hold durable state, one to orchestrate,
one to expose an endpoint. The materials connect this to AI code generation: "A model writing
against an API that offers six plausible ways to persist state picks one that compiles and does
not survive a restart" (`00-foundation.md:100-115`).

**Guarantees taught** (`00-foundation.md:117-139`): 99.9999% availability on the workload with
sub-1-minute RTO and zero-byte RPO, backed by indemnities; sub-10 ms native memory against about
200 ms for add-on stores; up to 90% lower infrastructure cost; a non-sampled, hash-chained log
with authority snapshots; durable human-in-the-loop suspension; BSL licensing with the right to
self-host; sovereign deployment; bidirectional conformance.

### 4.2 Architecture as taught to sellers

Enablement treats architecture as the mechanism behind a cost or a guarantee, cited after the
cost (`enablement/05-routing.md:145-147`). The actor model receives one line: "Actor-based
concurrency is the mechanism behind the cost number … The customer is not buying an actor
library, they are buying the runtime it produced" (`01-solution-akka-sdk.md:173-175`).

The explanations that transfer to the docs:

- **Components** (`01-solution-akka-sdk.md:42-45`): "Agents and workflows carry behaviour.
  Event-sourced entities and key-value entities carry durable state. Views are read-side
  projections queryable over gRPC or HTTP. Endpoints expose HTTP, gRPC, and MCP. Timers schedule
  delayed and recurring work. Consumers and streaming connect the system to event sources."
- **Durability** (`01-solution-akka-sdk.md:51-52`): "State is durable by default and replayable
  from its event journal, with snapshots. An agent that fails mid-task resumes from where it
  stopped. The runtime supplies execution checkpointing, retries, backpressure, throttling, and
  circuit breakers, so none of them are written into the application."
- **Durability whiteboard** (`08-role-tracks.md:138-139`): an agent mid-task, a node dies, the
  journal replays, the run resumes at the last completed step; then the same story for a
  deployment and for a three-day human wait.
- **Explicit and implicit durability** (`01-solution-akka-sdk.md:91-99`; `07-competitive.md:44-48`):
  Temporal and LangGraph make durability a programming model the developer opts into; Akka makes
  durability a property of the runtime and also offers the explicit model through workflows and
  sagas.
- **Observation and enforcement** (`04-solution-akka-verify.md:150-153`): "Evaluations emit
  observations … and cannot change runtime state. Guardrails are the only primitive that decides
  whether an action may proceed."
- **Optimize loop** (`03-solution-akka-optimize.md:65-72`): trace, grade, train, shadow, promote,
  serve, grade again, on one record with no export step.
- **Multi-region whiteboard** (`08-role-tracks.md:148-150`): two regions taking writes, conflict
  resolution on split, and a country-isolated configuration with traffic and data in region.

### 4.3 Objection handling

| Objection | Taught response | Source |
|---|---|---|
| "We have Kubernetes and can build this." | Agree; ask what the availability commitment is and who signed it | `01:158-175` |
| "We standardised on LangChain." | Akka is where that logic runs; MCP and A2A keep the surface open | `01:158-175` |
| "Temporal gives durable execution." | Concede; count the separate bills for agents, memory, governance and evidence | `01:158-175` |
| "BSL is not open source." | Correct; BSL gives the right to run, modify and self-host | `01:158-175`, `07:198-228` |
| "Actors are legacy." / "JVM library from 2009." | Actors are the mechanism behind the cost number, in production since 2007; cite 100K deployments, 2B people, 1.4M TPS, 9 ms | `01:173-175`, `07:198-228` |
| "We use Cursor/Copilot." | Akka Specify runs inside them; ask what stops drift | `02:184-203` |
| "Specs go stale." | Checks run continuously | `02:184-203` |
| "Smaller models aren't good enough." | Shadow before promoting | `03:137-155` |
| "Observability captures everything." | Ask the sampling rate | `04:220-239` |
| "Our agents run on Bedrock." | State the coverage line: classification and evals apply anywhere; inline guardrails and the hash-chained log need the Akka runtime | `04:155-165`, `04:220-239` |
| "Small company." / "Nobody heard of Akka." | Operating since 2007, profitable, Dell as largest shareholder, Fortune 500 share, 52 FSIs, 19+ certifications | `07:198-228` |
| "We'd have to rewrite everything." | Optimize and Verify work with no migration | `07:198-228` |

Competitive rules (`07-competitive.md:10-28`): concede first, never insult, never overstate,
cite the source, and do not compete before a pain exists.

### 4.4 Discovery questions

Akka SDK (`01-solution-akka-sdk.md:142-154`): what happens when an agent fails halfway; how many
separately billed services sit in the path; where memory lives and what a read costs in
milliseconds; what the availability commitment is and who signed it; what happens to mid-run
agents when a region goes down; how many people can debug distributed failures; how long the
last prototype-to-production move took (over 8 weeks qualifies the deal); what happens to
AI-generated code between PR and production.

Akka Specify (`02:172-180`), Akka Optimize (`03:125-133`) and Akka Verify (`04:207-216`) each
carry seven questions with one qualifier. The mandate-owner module adds four questions and the
"heat question" — which use case has a business owner who is already annoyed
(`06-mandate-owners.md:76-95`).

### 4.5 Scenarios and certification

The ten scenarios (`enablement/scenarios/`) teach routing and concession more than architecture.
Scenario 2 (stalled LangGraph pilot) fails a learner who claims LangGraph has no durability;
scenario 4 fails a learner who claims inline guardrails on Bedrock; scenario 7 introduces
active-active with China and Singapore residency and "Akka's largest customers span 20 or more
regions" (`scenarios/07-sovereign-insurer.md:112`).

Certification level 1 (`09-certification.md`) tests the 90-second statement, a 20-question fact
check (`00-foundation.md:206-227`) covering availability, RTO and RPO, memory latency, licence,
the corpus counts, the six specifications, the seven binding classes, the Governance Posture
Package, and the difference from the open-source library. Any number not in the sources fails
the learner.

---

## 5. RFP answers

`_internal/pnc-rfp-answers.tsv` (May 2026) answers a PNC Bank RFP for a GenAI observability and
governance tool. `_internal/pnc-rfp-strategic-answers.md` (June 2026) rewrites six answers.

**Architecture and identity of the product**

- Sourcing 1.1 describes Akka as "the Agentic Systems Platform — a single runtime that delivers
  durable execution, sub-10ms agent memory, multi-agent orchestration, and runtime-embedded
  governance". The legal entity is "Lightbend, Inc. DBA Akka".
- Sourcing 1.3 lists "Apache Pekko (Apache Foundation)" as an underlying runtime component and
  states the agentic, memory, durable-execution and governance capabilities are first-party.
- Business 1.1–2.4 describe an "L1 runtime evidence journal": every coordination boundary (agent
  call, tool call, LLM call, human approval) is an immutable event linked by `executionId` and
  a SHA-256 `previousEventHash` chain.
- Business 8.2 states "Akka clusters scale to 10 million agentic transactions per second with
  scale-to-zero".

**Availability and recovery**

- The strategic rewrite of 9.6.4 separates the platform's delivered RTO (sub-1 minute, zero-byte
  RPO, active-active across zones and regions, "contractual commitment backed by indemnities")
  from Akka's internal vendor business-continuity RTO (6 hours or fewer). The original draft had
  answered "6 hours or fewer" (`pnc-rfp-strategic-answers.md`, §9.6.4).
- Business 8.3 claims "aggregate availability is 99.9999% across multi-region deployments".
- Sourcing 2.4–2.5 claim rolling, node-by-node upgrades with no application downtime; maintenance
  windows only for underlying infrastructure changes, announced 2 weeks ahead.

**Deployment, tenancy and data residency**

- Multi-tenant Akka-hosted with namespace isolation covered by the SOC 2 Type II audit, or
  single-tenant Akka Automated Operations (AAO) inside the customer's cloud account, with "all
  data stays in US-based regions" and active-active across two or more customer-controlled
  regions (`pnc-rfp-strategic-answers.md`, §14.1.3).
- Sourcing 1.5 claims fully on-premises deployment with no third-party hosting requirement.
- Sourcing 1.8 states a minimum production node of 4 cores, 8 GB RAM, 1 Gbps.
- Sourcing 2.11–2.14 carry unresolved "[TO VERIFY]" placeholders on whether any engineering or
  support staff work outside the US.

**Compliance and governance**

- "19+ InfoSec certifications including SOC 2 Type II, ISO 27001, and certifications aligned with
  the EU AI Act and Singapore Agent Framework" (§9.7.2). `_internal/akka-facts.md` lists 19
  "compliance standards" at trust.akka.io including SOC 2 Type II, public SOC 3, ISO/IEC 27001
  and 42001, HIPAA, PCI DSS, GDPR, NIS2, DORA, EU AI Act and NIST AI RMF.
- Business 3.1: "Akka maps 51 of 53 NIST AI 600-1 controls as fully implemented."
- Sourcing 1.1 claims policy coverage for EU AI Act, SR 11-7, OCC, FCRA/ECOA, NY DFS, NIST AI
  600-1, ISO 42001, GDPR, DORA, MiFID II, Singapore FEAT "and 100+ more".
- The strategic 14.8.1 answer describes inline guardrails, an immutable interaction ledger, a
  human control dashboard to pause or stop any agent, PII-scrubbed decision explanations, and
  the Governance Posture Package.

**Operations**

- Support: P1 response within 1 hour 24/7; P2 within 4 business hours (Sourcing 2.2).
- End-of-life notice at least 12 months, 18+ months for major versions (Sourcing 2.9).
- Observability overhead "well under 1%"; L1 evidence write about 1 ms per event, asynchronous
  (Business 8.3).
- Implementation phases: discovery 1–2 weeks, environment 2–4 weeks, then onboarding
  (Sourcing 2.7).

**Customer references in the RFP** (Sourcing 4.1): Manulife, Verizon (750%), Dojo, John Deere,
Swiggy, Tubi, Llaama, DeductiveAI; Deloitte as strategic consulting partner.

---

## 6. Demos

| Demo | What it shows | Concepts it makes concrete |
|---|---|---|
| `demos/stack-diagram/index.html` | Layered stack: third-party agents and harnesses (Claude Code, Copilot, Codex, LangGraph, LlamaIndex, CrewAI) above the Akka Agentic AI Platform; access surfaces (console, APIs); "your AI agents and services" with evaluations, policies, orchestration, guardrails, tools; **Akka Clustering** (actor-based concurrency, streaming and backpressure, durable execution, in-memory sharded data, split-brain resolution, brokerless messaging, event sourcing); AI Gateway (routing by cost, performance, task; inference; your SLMs); Kubernetes operators (elasticity, rolling updater, HA/DR, patching, observability); storage for traces, agent memory, policy records; commodity infrastructure | The layer model of the platform. This is the only artefact in the slice that draws runtime internals and the platform layers on one page. |
| `demos/governance/governance-demo.html` | A scripted terminal through four stages (define risk, identify controls, enforce posture, improve and adapt) for a "loan-adjudication-assistant": a risk survey derives EU AI Act and GDPR obligations; corporate policies are imported; an Eval Matrix is generated; a scaffold injects a PII sanitizer, a refusal guardrail, HITL pause, drift watch, incident timer and an operator stop; a model swap is replayed against 38,402 recorded interactions | Governance as a lifecycle bound to runtime primitives; replay of recorded traffic as the test for a model change. The `akka ai …` commands in the script are not confirmed CLI commands. |
| `demos/governance/governance-specify.html` | The interactive AI Risk Survey with industry examples (banking, insurance, consumer SaaS, frontier lab, healthcare, government); each answer names the obligation family it triggers | How a plain-language survey becomes an obligation set; "Akka maps your risk across 191 AI regulations" |
| `demos/product-tour/index.html` | A tab shell for platform overview, SDK and IDE, console, Verify, Specify, Optimize, runtime and resilience, operations, integrations. Only the console tab has content; the rest read "Not yet populated" | Planned coverage only |

`prospects/aws-akka-capability-map.md` is not a demo but is the most concrete technical
artefact in the slice. Its section "AgentCore and the Akka SDK in detail" explains Akka
mechanisms in docs register: identity-addressed agent instances relocated across nodes; workflows
that persist every step transition and resume at the last completed step; session memory as an
event-sourced entity on the same node (4 ms reads, sub-10 ms writes); views as eventually
consistent read models with `@Query(streamUpdates = true)`; at-least-once consumers;
`TextGuardrail` bound to four boundaries and failing closed; a self-organizing cluster with no
primary node and split-brain resolution; active-active with a primary region per instance and
replication filters for residency.

---

## 7. Inconsistencies, stale claims and conflicting numbers

**Regulation corpus counts.** Seven different counts circulate.

| Count | Where |
|---|---|
| 183 regulations | 11 occurrences across collateral |
| 189 regulations / 962 controls / 574 with a penalty | `_internal/akka-facts.md` (verified 2026-07-03) |
| 190 regulations / 1,040 controls / 671 with a penalty | `prospects/aws-akka-capability-map.md` |
| 190 regulations / 1,230 controls / 742 penalty-bearing | `enablement/04-solution-akka-verify.md:69-76`; `_internal/blog-refresh-2026-08.md`; certification fact check |
| 191 regulations | `prospects/ccs-medical.html`; `demos/governance/governance-specify.html` |
| 193 regulations; 1,239 or 1,254 controls | `prospects/osfi-ai.html`, `prospects/hipaa-ai.html`, `prospects/ccs-medical.html` |
| 227 regulations and frameworks / 1,354 controls | 8–9 occurrences across collateral |
| 714 controls | `demos/governance/governance-demo.html` |

`akka-facts.md` says the corpus grows and is recounted monthly, which explains drift but not
the parallel use of several counts in pages of the same month.

**Throughput.** "1.4M TPS at 9 ms" is the measured heritage figure (`llms/`, `_internal/positioning`,
enablement). "10M TPS" and "10 million agentic transactions per second" appear in `partners/`
(34 files) and PNC Business 8.2. `enablement/01-solution-akka-sdk.md:55-63` puts both side by
side. PNC Business 8.2 attributes "1.4M TPS aggregate" to Swiggy, which no other source does.

**Verizon.** The case study states 1,600 → 12,000 orders/min, which is 7.5× and a 650% increase.
`_internal/akka-facts.md`, `llms/`, enablement and the PNC RFP say "750% increase in
order-processing capacity". A 750% increase would be 8.5×.

**Swiggy.** The case study reports latency and throughput and no token figure. Collateral and
enablement add "while reducing token consumption 22%" and use Swiggy as the Akka Optimize proof
(`battlecards/battlecard-google-gemini-enterprise.md`, `enablement/03-solution-akka-optimize.md`).
The case study's "60% less time to onboard a new model" and "half the compute per prediction"
do not appear elsewhere. `enablement/05-routing.md:114` also uses Swiggy as an Akka SDK
throughput proof.

**Fox and Tubi.** The case study file is `tubi.md` and names Fox; collateral says Tubi.
"5 billion tokens per second" is attached to a recommendation engine where tokens are not
defined. `_internal/blog-plan-ai-cost-2026-09.md` flags "Fox at 150,000 → 22,000 cores has thin
sourcing and is absent from the case study"; the case study has since added the figure.

**Dojo.** `_internal/akka-facts.md` forbids public use; the Specify proof in enablement,
`_internal/blog-refresh-2026-08.md` and the PNC RFP names it. `blog-plan-ai-cost-2026-09.md`
lists this as unresolved.

**Manulife.** Enablement uses Manulife as Akka Verify proof (2,000 developers, 6 countries). The
partner brief uses it as Foundry displacement and as Akka Specify proof ("rewrote 70% of an
existing AI system in weeks with a 70% performance improvement"). `akka-facts.md` carries a
third figure set (300% more concurrency, 30–50% faster).

**Heritage length.** "15 years" (the agentic-frameworks blog entry; older posts), "18 years"
(`akka-facts.md`, comparisons), "since 2007" (enablement). In 2026, since 2007 is 19 years.

**Retro-tagged offerings.** Esdiac, Trust1Team, Coho AI, Yields and Llaama are tagged "Akka
Specify" and described as "delivered and operated through Akka Specify" (for example
`case-studies/coho-ai.md`, `case-studies/deductive-ai.md`). Akka Specify is a 2026 solution;
these customers adopted Akka earlier. Swiggy is tagged Akka Optimize and Fox Akka SDK on the
same basis.

**Platform and solutions wording.** `_internal/blog-refresh-2026-08.md` replacement copy says
"Four solutions run on it … Any one of them can be used on its own". The current house rules
forbid both: solutions are never described as running on the platform or usable on their own
(`.claude/skills/house-voice/SKILL.md`, "Product naming"). `enablement/00-foundation.md:24-37`
also says each solution "can be used alone". `prospects/hipaa-ai.html` and `osfi-ai.html` call
Akka Verify "a continuous evaluation and governance product", and the rules say solutions are
never products.

**Tagline.** "Agentic Systems Platform" (PNC RFP Sourcing 1.1, partner brief, the Akka MCP server
description) against "Akka Agentic AI Platform" (all current collateral).

**Pekko.** PNC Sourcing 1.3 names Apache Pekko as an underlying runtime component. Pekko is the
Apache fork of the Akka library. The statement needs engineering confirmation before it is
repeated anywhere.

**Certifications.** "19 compliance standards" (`akka-facts.md`, 32 occurrences) and "19+ InfoSec
certifications" (PNC; 18 occurrences) count the same list. The list includes the EU AI Act,
GDPR and NIST AI RMF, which are laws and frameworks with no certification scheme. The PNC
answer's "certifications aligned with the EU AI Act" carries that ambiguity into an RFP.

**Cost claims.** "Up to 90% cheaper than Python-based systems" (`akka-facts.md`), "70–90%
reduction … customers consistently report" (PNC §14.1.2), "~80% less compute"
(`akka-facts.md`), "up to 80%" Optimize claim kept separate from Swiggy's 22%
(`enablement/03-solution-akka-optimize.md:74-81`). The case studies add per-customer cost cells
that rules §6 allows to be invented.

**Memory latency for competitors.** "~200 ms" (`00-foundation.md:124-125`) and "150–200 ms"
(`01-solution-akka-sdk.md:49`, `07-competitive.md:188`).

**Enablement internal references.** Broken cross-references and counts: `07:28` cites a routing
failure 8 when there are five; the scenarios README says nine scenarios and lists ten;
`01:192` says "five of the seven discovery questions" against a list of eight; facilitator
timings disagree with the scenario files (`10:71`). Enablement README says the material is
published; commit `d5689d1` removed it from the published site.

**Blog dates and duplicates.** The top-level rewritten copies carry dates that disagree with the
originals: `agentic-release.html` says July 2024 for a July 2025 launch;
`agentic-systems-distributed.html` says 2024-08-14 against 2025-08-19.
`akka-memory-durable-in-memory-and-sharded-data` is dated 2024-11-12 and describes components
released in July 2025. `porting-65-oss-projects-with-akka-specify.html` and
`akka-memory-light.html` duplicate other posts.

**Blog naming and code.** Lightbend appears in 15 posts and Kalix in at least 5; "Akka Platform"
in `how-does-akka-clustering-work` and `agentic-systems-are-distributed-systems`. Deployment
names span "Serverless / BYOC / Self-Hosted", "Akka Automated Operations" and "Akka Optimize's
automated operations infrastructure" (`fast-cheap-agent-decisions`). Code in 2025 posts uses
`@ComponentId` and `@AgentDescription`; the 2026 post uses `@Component(id=…, description=…)`.
`introducing-akka-specify` mixes `/akka:specify` and `/akka.specify`.

**Blog throughput claims.** 1M TPS (`akka-3-frequently-asked-questions`), 2M TPS (InfoQ podcast),
4M req/s (`akka-innovations…`), 10M TPS (2025–2026 posts), "over 1 billion tokens per second"
(`announcing-akkas-agentic-ai-release`). No post documents a 10M TPS benchmark.

**Delivery guarantees.** `akka-orchestration-guide` says "every action happens once and only
once"; `build-and-run-apps-with-6-9s-availability` claims an "only-once guarantee" for
replication; `lowering-the-cost-of-ai` Technique 12 says tool calls can be re-issued and need
idempotency keys; `saga-patterns-in-akka-part-3` builds exactly-once from deduplication over
at-least-once delivery; the AWS map states at-least-once consumers. The docs need one stated
guarantee per component.

**Region loss.** `demo-surviving-the-split` says primary handover requires all regions and a
failed region is downed by an operator. `build-and-run-apps-with-6-9s-availability` says a
system can "lose entire regions for extended periods" and continue. The operator step is the
missing fact in the second statement.

**AWS capability map.** The "What you pay for" table marks "Bedrock model inference: per token"
as "Included" in the Akka fee, while the same page says Bedrock is a configured model provider
(LEVERAGE). The two rows need reconciling before the page is reused.

---

## 8. Implications for the docs

The docs navigation today (`docs-gs/docs/src/modules/ROOT/nav.adoc`) lists About Akka pages for
Agents, Orchestration, Memory, Streaming and Automated Operations. That is the July 2025
four-component release. `_internal/blog-refresh-2026-08.md` treats that framing as superseded
and adds editor's notes to the posts that still carry it. The concepts module
(`docs-gs/docs/src/modules/concepts/nav.adoc`) has Foundations (distributed systems,
architecture model, deployment model), State and execution (state model, declarative effects,
multi-region) and Agentic concepts (agents, orchestration patterns, governance and the runtime).

### 8.1 Framing for About Akka

- Lead with the definition sellers are certified on (`enablement/00-foundation.md:10-12`): one
  runtime runs agents, memory, orchestration, guardrails, evaluations, training and inference,
  and that runtime supplies resilience and scale. The docs version states the mechanism and
  drops "a system that compiles on Akka is ready for production" unless engineering supports it
  as a documented property.
- Name the Akka Agentic AI Platform and the four solutions, Akka SDK, Akka Specify, Akka Optimize
  and Akka Verify, with the component model under Akka SDK. The current Agents / Orchestration /
  Memory / Streaming pages become component or capability pages under that structure.
- State the lineage once: the open-source actor library is the origin of the runtime, and the
  library is a separate thing from the platform (`00-foundation.md:14-17`). Prospects who used
  Akka earlier land on docs pages, and enablement already teaches this answer.
- Carry the "what Akka is not" list and the process-attached definition
  (`_internal/akka-facts.md`). Both narrow the reader's model quickly and neither appears in the
  current nav.

### 8.2 Concepts the Understanding section should explain, with the strongest available framing

| Concept | Best source framing | Docs page it informs |
|---|---|---|
| Component model | `enablement/01-solution-akka-sdk.md:42-45` (one sentence per component type) | `architecture-model.adoc` |
| Durable state and event sourcing | `01-solution-akka-sdk.md:51-52`; AWS map "Agent state and memory" | `state-model.adoc` |
| Durable execution and resumption | Whiteboard at `enablement/08-role-tracks.md:138-139` (node dies, journal replays, run resumes; extended to a deployment and a three-day human wait); AWS map "Multi-step orchestration" (each transition persisted before the next step) | `state-model.adoc`, `ai-orchestration-patterns.adoc` |
| Implicit and explicit durability | `01-solution-akka-sdk.md:91-99`, stated as mechanism: the runtime persists state and retries, and workflows and sagas give the explicit form | `declarative-effects.adoc` |
| Identity-addressed instances and sharding | AWS map "Execution and session lifetime" (requests routed to the node owning the instance; state relocates as nodes join and leave; a waiting run holds no compute) | `distributed-systems.adoc` |
| Cluster behaviour under failure | AWS map "Cluster behaviour under failure" (no primary node, brokerless encrypted gRPC, split-brain resolution, shard rebalancing, circuit breakers) | `distributed-systems.adoc` |
| Multi-region | AWS map (primary region per instance, region-aware routing, replication filters for residency); `08-role-tracks.md:148-150` | `multi-region.adoc` |
| Agent memory | AWS map (session memory is an event-sourced entity on the same node; compaction; `MemoryProvider` options) | `ai-agents.adoc` |
| Streaming and backpressure | AWS map "Streaming and event flow" (at-least-once consumers; backpressure reaches the producer) | `architecture-model.adoc` or a new streaming concept page |
| Governance in the runtime | `04-solution-akka-verify.md:150-165` (observation and enforcement separated; the coverage line); AWS map "Guardrails and policy enforcement" (four boundaries, fail closed) | `governance-and-the-runtime.adoc` |
| Optimize loop | `03-solution-akka-optimize.md:65-72` (one record used to trace, grade, train and serve) | No current page |
| Platform layers | `demos/stack-diagram/index.html` | `architecture-model.adoc`, `deployment-model.adoc` |

The AWS capability map's "AgentCore and the Akka SDK in detail" section
(`prospects/aws-akka-capability-map.md`, from line 126) is written in the register the docs
need: it names classes and annotations, states defaults (5-second step timeout, 100 tool-call
steps, 156 KiB history window), and states delivery guarantees. Each claim needs checking
against the SDK before reuse; the defaults are the kind of figure that drifts.

### 8.3 Proof points safe for About Akka

Primary-sourced and consistent across materials:

- Verizon: 1,600 → 12,000 orders per minute; response time 6 s → 2.4 s. Use the per-minute
  figures and drop "750%".
- Swiggy: P99 144 ms → 71 ms, published by Swiggy engineering. Attach the 22% token figure only
  where its source is cited.
- Capital One: 100 → 486 applications per minute, 180–200 ms.
- CERN: 2.5M+ signals a day, ~100,000 messages per second.
- Doctolib: 2,500 messages per second, built by two engineers, with the attributed quote.
- John Deere: 1,000+ sensors per combine.
- Heritage: in production since 2007, 100,000+ deployments, 2 billion daily users, 52 financial
  services institutions.

Figures to keep out of the docs until sourced: every Cost to Operate cell without a quote or a
published customer source; Fox 150,000 → 22,000 cores; "5 billion tokens per second"; Dojo;
"10M TPS"; any regulation count other than the current recount; the "Akka Specify" tag on
customers who predate it.

### 8.4 Blog explanations that should replace or seed docs text

- Actor model and location transparency: adapt `reactive-programming-versus-reactive-systems`;
  the passage defines actors, asynchronous messaging and location transparency in four
  sentences and connects them to resilience and elasticity.
- Sharding: adapt the worked example in `how-does-akka-clustering-work` (100,000 entities, 100
  shards, 20 → 25 nodes) and pair it with the published sharding benchmark table.
- Durable execution: adapt `lowering-the-cost-of-ai` Technique 12 (journal per step, resume at
  step ten, idempotency keys for external calls).
- Multi-region: adapt `demo-surviving-the-split` for the failure sequence and the 6-9s post for
  the consistency model, and state the operator downing step.
- Memory: adapt the `akka-memory` comparison table and replace `@ComponentId` and
  `@AgentDescription` with the current annotation.

Every adapted passage needs its era-specific names removed (Lightbend, Kalix, "Akka Platform",
Serverless/BYOC) and its delivery guarantee checked against the SDK.

### 8.5 Gaps the docs fill that the field materials do not

Enablement never explains the actor model, clustering mechanics or event sourcing beyond one
line each, and certifies sellers on numbers rather than mechanisms
(`enablement/05-routing.md:145-147`). The Understanding section is the only place in the
company's content where a reader learns why an agent on Akka survives a node failure. The docs
can give sellers a link for every whiteboard in `08-role-tracks.md`.
