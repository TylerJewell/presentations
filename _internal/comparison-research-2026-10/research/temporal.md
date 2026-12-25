# Temporal: fact-check, 2026-10-26

Page: `comparisons/compare-temporal.html`. Prior research date: 2026-07-26.

## Claims on the page

| # | Claim | Status | Correct fact today | Source |
|---|---|---|---|---|
| 1 | 99.99% SLA on HA / multi-region namespaces; 99.9% standard (battlecard) | CURRENT | 99.99% for all HA types (same-region, multi-region, multi-cloud). SLA counts only StartWorkflowExecution, SignalWorkflowExecution, SignalWithStartWorkflowExecution. | https://temporal.io/sla (version date 2026-09-15) |
| 2 | ~20-min RTO, sub-1-min RPO | CURRENT | Published targets, not SLA terms; apply only with automatic failover on. Same-region replication covers cell outages only and is Public Preview. Multi-region and multi-cloud replication GA 2026-05-06. | https://docs.temporal.io/cloud/rpo-rto (undated); https://docs.temporal.io/cloud/high-availability; https://temporal.io/blog/replay-2026-product-announcements (2026-05-06) |
| 3 | Per-action billing; every step, signal, query, timer metered; $50 to $25 per million | CURRENT | Signals, queries (incl. UI call-stack views), timers (incl. implicit SDK timers), activity starts/retries, updates are billed. $50/M first 5M, stepping to $25/M at 100–200M; >200M by sales. HA namespaces bill 2x Actions and storage. | https://docs.temporal.io/cloud/actions; https://docs.temporal.io/cloud/pricing (undated) |
| 4 | Workflow code must be deterministic; LLM calls wrapped in activities | CURRENT | ADK and OpenAI Agents SDK integrations run LLM and tool calls as Activities. Standalone Activities (GA 2026-09-15) run durable jobs without a workflow, so no determinism constraint on that path. | https://temporal.io/blog/replay-2026-product-announcements; https://temporal.io/change-log |
| 5 | No native memory; bolt-on memory adds ~200 ms per access | UNVERIFIABLE (200 ms) | No Temporal source gives a latency figure. Workflow state persists in the Event History. Temporal docs list xMemory, a third-party agent-memory integration. | https://docs.temporal.io/develop/python/integrations/; https://docs.temporal.io/workflow-execution/event |
| 6 | Agents, memory, streaming, APIs, governance are layers you select and integrate | CHANGED (streaming) | Workflow Streams, first-party durable streaming of agent tokens/status/tool calls to a UI, Public Preview (Python, TypeScript) since 2026-06-17, with plugins for OpenAI Agents SDK, ADK, LangGraph. Agent frameworks remain integrations (OpenAI Agents SDK GA, ADK, Pydantic AI, LangGraph, Strands). | https://temporal.io/blog/workflow-streams-live-interactivity-agents-other-applications (2026-06-17) |
| 7 | SOC 2 Type II, GDPR, HIPAA | CURRENT | No ISO 27001/42001 listed. | https://temporal.io/security |
| 8 | No AI-policy enforcement; AI governance is a separate tool you add | CURRENT | No first-party AI-policy feature. Temporal docs list two third-party governance integrations: OpenBox, Tenuo. | https://docs.temporal.io/develop/python/integrations/ |
| 9 | Add-on tools read logs after the fact and cannot stop an action | WRONG for a listed integration | Tenuo verifies authorization in a worker interceptor before every Activity and fails closed. | https://tenuo.ai/temporal |
| 10 | No human pause or override of a running process | WRONG | Workflow Pause (Pre-release, server 1.30+) halts dispatch without losing state; Activity Pause; Signals/Updates, Cancel, Terminate. | https://docs.temporal.io/encyclopedia/workflow/workflow-pause; https://docs.temporal.io/activity-operations/pause |
| 11 | No immutable interaction ledger | WRONG as phrased | Event History is "an append-only log", durably persisted, that "serves as an audit log". Not AI-specific; not described as tamper-evident. Cloud Audit Logs cover control plane only, 30-day retention. | https://docs.temporal.io/workflow-execution/event; https://docs.temporal.io/cloud/audit-logging |
| 12 | No explainability; no pre-deployment classification | CURRENT | No first-party feature found. Tracing/evals via third parties: Braintrust (Public Preview), LangSmith, Langfuse, Laminar. | https://temporal.io/blog/building-observable-ai-agents-temporal-now-integrates-with-braintrust (2026-01-20) |
| 13 | Battlecard: $300M Series D at $5B | CHANGED | $550M Series E at $12.55B, 2026-09-14, led by Lightspeed; run-rate revenue >$250M; 4,300+ paying customers. | https://temporal.io/news/temporal-raises-550m-at-a-12-55b-valuation (2026-09-14) |

## New since 2026-07-26

- Serverless Workers: AWS Lambda Public Preview 2026-08-03; GCP Cloud Run pre-release 2026-08-06, Public Preview 2026-10-05; AWS Bedrock AgentCore pre-release 2026-09-18. https://temporal.io/change-log
- Projects for Temporal Cloud, pre-release, 2026-08-07 (change-log).
- GCP Marketplace pay-as-you-go, 2026-08-26 (change-log).
- Rust SDK GA, 2026-09-04 (change-log).
- Paygo with Developer Support, 2026-09-14: no base fee or spend minimum; $50/M Actions; Developer support at 10% of usage; $150 credits. The pricing page now shows Pay-As-You-Go plus Business, Enterprise and Mission Critical support tiers. https://temporal.io/blog/paygo-developer-support; https://temporal.io/pricing
- SLA document re-versioned 2026-09-15; figures unchanged.
- Standalone Activities GA, 2026-09-15 (server v1.32.0).
- Cloud UI Strict Session Mode GA, 2026-09-18.
- Pricing docs (undated): Fairness meter (+0.1 Action per Action per hour when enabled); Provisioned Capacity minimum of 360,000 Actions/hour per extra TRU; egress charge announced, not active.
- Dated before 2026-07-26 but absent from the page: OpenAI Agents SDK GA, SCIM GA and Principal Attribution pre-release (2026-05-06); Workflow Streams (2026-06-17); Workflow Pause.

## Equivalents

- Spec-driven: none. "Develop with AI" ships coding-agent skills (Developer; Ops and Serverless in Public Preview; Cloud) and a knowledge-base MCP server. None builds a system from specs or verifies against acceptance criteria. https://docs.temporal.io/with-ai
- Model optimization: none first-party. Integrations: OpenRouter (multi-model calls from Activities), Baseten, Fireworks AI, Together AI (open-weight serving). No routing policy, distillation, fine-tuning or model registry. https://docs.temporal.io/develop/python/integrations/
- Governance: first-party SOC 2 Type II, GDPR, HIPAA; SSO/RBAC; SCIM GA; control-plane audit logs (30 days); Principal Attribution and Workflow Pause in pre-release. Third-party: OpenBox and Tenuo guardrails; Braintrust evals. No red teaming, regulation mapping or audit-evidence product found. https://temporal.io/blog/replay-2026-product-announcements; https://docs.temporal.io/develop/python/integrations/
