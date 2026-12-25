# Orkes: fact-check, 2026-10-26

Page: `comparisons/compare-orkes.html`. Prior research date: 2026-07-26.

## Claims on the page

| # | Claim | Status | Correct fact today | Source |
|---|---|---|---|---|
| 1 | Durable, event-driven engine for workflows and agents, descended from Netflix Conductor | CURRENT | — | https://orkes.io/platform; https://github.com/conductor-oss/conductor |
| 2 | An agent is a workflow that calls an LLM to decide its next step | CURRENT | Agent definition compiles into a ReAct-loop workflow; LLM_CHAT_COMPLETE proposes, the engine decides whether tools run. | https://orkes.io/blog/agents-on-conductor-architecture-for-production-ai (2026-08-26) |
| 3 | Up to 99.99% SLA on multi-region clusters | UNVERIFIABLE (multi-region part) | "Up to 99.99%" appears on pricing (Enterprise) and cloud pages without naming multi-region. Multi-region and multi-cloud deployments announced as upcoming at Shift '26. | https://orkes.io/pricing; https://orkes.io/cloud; https://orkes.io/blog/orkes-shift-2026-ai-agents-in-production (2026-10-17) |
| 4 | 99.9% on managed clusters, service credits on breach | CHANGED (incomplete) | SLA document: Plan A 99.9%, Plan B 99.0%. Credits are the sole remedy, claimed within 5 days of month end, expire after 6 months. Developer Edition has no SLA. | https://orkes.io/cloud-service-level-agreement (undated) |
| 5 | RTO/RPO not published | CURRENT | — | same |
| 6 | State in external datastores you operate: Redis default, Elasticsearch, pluggable Postgres/MySQL/Cassandra | CHANGED | OSS default is SQLite (dev only); docs recommend PostgreSQL for production (database, queue, index); Redis + ES/OpenSearch is the high-throughput stack. On Orkes Hosted, Orkes runs the environment; customers operate datastores in OSS or customer-hosted deployments. | https://docs.conductor-oss.org/devguide/running/deploy.html; https://orkes.io/cloud |
| 7 | No native memory; memory via external vector DBs | CHANGED | Agent session state is held in workflow variables, persisted on every transition. Vector DBs (Pinecone, pgvector, MongoDB Atlas) serve RAG. | https://orkes.io/blog/conductor-now-runs-agents-alongside-your-workflows (2026-09-01); https://orkes.io/content/developer-guides/ai-orchestration |
| 8 | Agentspan runtime plus MCP/API gateway | CHANGED (naming) | Agentspan (MIT) is now part of Orkes Conductor; install links point to the Conductor Agents SDK. Conductor agent runtime and AGENT task (2026-09-07) are new. MCP/API Gateway current. | https://orkes.io/agentspan (updated 2026-09-12); https://orkes.io/content/developer-guides/mcp-api-gateway |
| 9 | Governance = RBAC, audit logs, secrets | CHANGED (incomplete) | All exist (config audit logs 2026-08-08; three new RBAC roles 2026-09-08), plus AI guardrails (#10). | https://orkes.io/changelog |
| 10 | No AI-policy enforcement; AI governance reads logs after the fact | WRONG | Agent Guardrails run inline as durable steps on input, output, tool input and tool output (regex, LLM judge, custom, external policy worker); modes retry, raise, fix, human; verdict recorded in the trace. PII Guardrails on LLM tasks run pre- and post-call with a FAIL mode (2026-08-08). | https://docs.conductor-oss.org/devguide/ai/agent-guardrails.html; https://orkes.io/changelog |
| 11 | No explainability | CHANGED | Orkes markets "Explainability Beyond Observability": inspect agent decisions, data and tool use; Orkes Assistant explains runs; export to auditing systems. | https://orkes.io/platform |
| 12 | No human pause or override of a running agent | WRONG | `approval_required` pauses the agent and holds state indefinitely; HUMAN tasks; guardrail `human` mode; signals into a running agent. | https://orkes.io/agentspan; https://orkes.io/blog/agents-on-conductor-architecture-for-production-ai |
| 13 | No immutable interaction ledger | UNVERIFIABLE | Every LLM call, tool call, decision and token is stored and replayable. Not described as tamper-evident. | https://orkes.io/agentspan |
| 14 | No pre-deployment classification | CURRENT | Guardrail docs map to no regulation. Agent Evals gate promotion of an agent version (testing, not classification). | https://docs.conductor-oss.org/devguide/ai/agent-evals.html |
| 15 | SOC 2 Type II, and HIPAA via isolated-cloud deployment | SOC 2 CURRENT; HIPAA UNVERIFIABLE | Orkes security pages list SOC 2 Type 2 only. No HIPAA, BAA or isolated-cloud statement found. | https://orkes.io/security; https://docs.orkes.io/security |
| 16 | Managed-cluster or consumption pricing | CHANGED | Pricing lists Developer Edition (free, no SLA, not for production) and Enterprise (custom, up to 99.99%). No meter or cluster price published. | https://orkes.io/pricing |
| 17 | Orkes governance block says "Temporal publishes no AI-governance capability…" | WRONG | Copy error naming Temporal on the Orkes page. | compare-orkes.html |
| 18 | Runs in production at large enterprises | CURRENT | LinkedIn, Bumble, Twilio presented at Shift '26. | https://orkes.io/blog/orkes-shift-2026-ai-agents-in-production |
| 19 | Battlecard: 13,000+ GitHub stars | CHANGED | conductor-oss repo shows 32.4k stars. | https://github.com/conductor-oss/conductor |
| 20 | Battlecard: $60M Series B, April 2026 | CURRENT | 2026-04-23, led by AVP. | https://www.fenwick.com/insights/experience/fenwick-represents-orkes-in-60m-series-b-funding |

## New since 2026-07-26

- 2026-08-08: PII Guardrails for LLM tasks; audit logs for configuration changes. https://orkes.io/changelog
- 2026-08-26 to 2026-09-07: Conductor agent runtime (agents compile into workflows; brings LangChain, LangGraph, OpenAI, Vercel, ADK agents) and the AGENT task. https://orkes.io/blog/
- 2026-09-08: three new RBAC roles (changelog).
- 2026-09-12: Agentspan folded into Conductor as the Conductor Agents SDK. https://orkes.io/agentspan
- 2026-10-15/17, Shift '26, announced as upcoming: worker and tool hosting; multi-region and multi-cloud deployments; Particle DB ("agentic database", early access). https://orkes.io/blog/orkes-shift-2026-ai-agents-in-production
- 2026-10-20: Jepsen test (Orkes-funded) of Conductor 5.3.2 found nine issues, three of which abandoned workflows or marked them complete without running tasks. Seven are closed; v5.5.0 added a transactional outbox; task delivery is at-least-once. https://orkes.io/blog/orkes-conductor-jepsen-testing

## Equivalents

- Spec-driven: Conductor Skills teaches coding agents to build and run workflows (updated 2026-05-29). https://orkes.io/blog/how-conductor-skills-teaches-ai-agents-to-build-workflows. AI Assistant builds workflows (changelog 2026-01-27). Agent Evals assert agent behavior before promotion. Nothing builds a system from written specs or verifies against spec acceptance criteria.
- Model optimization: each LLM task selects its provider (12 providers). Agentspan switches models with one string. `deploy()` versions agents, not models. No routing policy, fine-tuning, distillation or model registry found. https://orkes.io/content/developer-guides/ai-orchestration; https://orkes.io/agentspan
- Governance: Agent Guardrails and PII Guardrails (#10, #12); HITL; Agent Evals (CI, promotion gates, production monitoring); config audit logs, RBAC, secrets; SOC 2 Type II. No red teaming, EU AI Act or other regulation mapping, or audit-evidence product found. https://docs.conductor-oss.org/devguide/ai/agent-evals.html; https://docs.conductor-oss.org/devguide/ai/agent-guardrails.html
