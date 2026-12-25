# Battlecard Roadmap

Build order and the unique wedge for each competitor. Every card follows the kit: research-checklist pass → confirm the wedge → draft from `battlecard-template.html` in `battlecard-style-guide.md` voice → render to PDF → apply AEO head. Akka numbers come from `akka-facts.md`. Last updated: 2026-06-19.

## Done
| Competitor | Wedge | Status |
|---|---|---|
| LangChain | A framework, not a platform — you own production | ✅ md + html + pdf, external, AEO |
| Temporal | One part (orchestration); it does not constitute a system | ✅ md + html + pdf |

## Tier 1 — big-vendor agent offerings (highest deal frequency)

**Framing (see style-guide rule 11b):** compare Akka to the **specific product family**, never the company. AWS, Microsoft, Google, and NVIDIA are obviously durable — do NOT argue company viability. Zero in on the *product's* adoption, maturity, age, and churn, and press the structural truth: each is **a collection of services to integrate, not an integrated platform.**

| Product (not company) | Wedge (confirm in research) |
|---|---|
| **Azure AI Foundry** (Agent Service) | 5+ services to stitch together, not a platform; Agent Service has no HA/DR SLA; fragmented governance; Azure lock-in. *(Rebuild existing card; fix stale 704→877.)* |
| **AWS Bedrock** (AgentCore) | Assembled AWS services you wire and operate; AWS-locked; no embedded EU AI Act enforcement; AgentCore is recent / early adoption |
| **Google Gemini Enterprise Agent Platform** (formerly Vertex AI) | A bundle of pieces (ADK, Agent Studio, Agent Engine) under a 2026 rebrand; Google Cloud lock-in; naming/churn risk (Vertex AI → Gemini Enterprise, Cloud Next 2026) |
| **NVIDIA** (NIM / NeMo / NeMo Agent toolkit, AI Enterprise) | Inference + microservice toolkits tied to NVIDIA hardware/CUDA — a serving/assembly layer, not a governed agentic application platform; agent-toolkit adoption is early. Akka is explicitly *not* model serving/inference — position as the governed platform above it. |

## Tier 2 — data / SaaS platforms with agents attached (product-not-company framing applies — see rule 11b)
| Competitor | Wedge |
|---|---|
| **Databricks (Mosaic AI / Agent Bricks)** | Lakehouse with agents bolted on; *partly a layer below Akka* (data/feature/model) — complement + competitor; data governance ≠ runtime AI-Act governance |
| **Salesforce Agentforce** | SaaS app-layer agents locked to the Salesforce data model; per-conversation pricing; not a general agentic runtime |

## Tier 3 — frameworks & orchestration engines
| Competitor | Wedge |
|---|---|
| **CrewAI** | Multi-agent prototyping framework; no runtime, HA/DR, or governance |
| **LlamaIndex** | RAG / data framework, not an agentic runtime |
| **n8n** | Visual workflow automation; doesn't scale to agentic production; no durability or governance |
| **Vercel AI SDK** | TypeScript dev SDK + serverless hosting; excellent DX, but you own production — no enterprise durable runtime, HA/DR, or governance |
| **PydanticAI** | Typed Python agent framework; prototyping-grade; no runtime, HA/DR, or governance (LangChain-class story) |
| **Orkes (Conductor)** | Durable orchestration engine (Netflix Conductor lineage); one layer, not a system — same shape as Temporal; venture-funded ($60M, 2026) |

## Cross-cutting (do once; applies to every card)
1. **Resolve the financial-penalties count** — verify a clean figure from the corpus or drop the sub-claim everywhere.
2. **Confirm canonical URLs** (`akka.io/compare/akka-vs-<x>`) and the publish path — a `/compare` hub linked from `index.html` and `llms.txt`.
3. **Distribution (free, from the AEO research):** `/compare` hub; earned unlinked mentions; presence on Reddit / LinkedIn / YouTube / Wikipedia (platform-specific citation sources).

## Recommended order
Tier 1 (Azure rebuild → Bedrock → Gemini Enterprise → NVIDIA) → Tier 2 (Databricks, Agentforce) → Tier 3 (CrewAI, LlamaIndex, n8n, Vercel AI SDK, PydanticAI, Orkes).
