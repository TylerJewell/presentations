# LangChain: fact-check of compare-langchain.html (2026-10-26)

Scope: LangChain, LangGraph, LangSmith (Deployment, Fleet, Engine, LLM Gateway, Fine-Tuning), Managed Deep Agents. Page facts were last researched 2026-07-26.

## Claims on the page

| # | Claim (quote or close paraphrase) | Status | Correct fact today | Source URL (+ date) |
|---|---|---|---|---|
| 1 | "LangChain hands you libraries for orchestration and integrations, plus LangSmith for observability" | CHANGED | LangSmith also sells Deployment, Fleet (no-code agents), Engine, LLM Gateway, Sandboxes, Tuned Evaluators and Fine-Tuning; LangChain also runs Managed Deep Agents | https://www.langchain.com/enterprise-pricing (updated 2026-10-01); https://www.langchain.com/blog/langsmith-engine-agents-fine-tuning-trajectories (2026-09-25) |
| 2 | No application-level SLA | CURRENT | No SLA covers customer agents | https://www.langchain.com/support-plans (fetched 2026-10-26) |
| 3 | "your team runs it — scaling, failover, recovery" | CHANGED (BYOC, Cloud) | BYOC: "LangChain provisions and operates the deployment" (upgrades, scaling, monitoring, backups). Cloud: "Fully managed by LangChain on AWS and GCP". Agent Server "handles persistence infrastructure" | https://langchain.com/blog/langsmith-byoc-is-now-generally-available-on-aws (2026-08-12); https://docs.langchain.com/langsmith/deployments; https://docs.langchain.com/oss/python/langgraph/persistence |
| 4 | 99.5% SLA covers the control plane, ~44 h/yr | CURRENT | 99.5% API uptime for SaaS and the BYOC control plane, measured quarterly; credits 10% below 99.5%, 20% below 99%. New: LLM Gateway 99.9% per 5-minute intervals per month | https://www.langchain.com/support-plans |
| 5 | Checkpointed to Postgres/SQLite on each step | CURRENT (persistence exists) | Durability modes: `sync` (persist before next step), `async` (persist while next step runs; Agent Server default), `exit` (persist at graph exit). On LangSmith Deployment the database is provisioned by LangChain and metered (0.177 LSU/DB vCPU-hr, 0.025 LSU/DB GiB-hr) | https://reference.langchain.com/python/langgraph/types/Durability; https://www.langchain.com/enterprise-pricing |
| 6 | Developers code safeguards inline | CHANGED | `PIIMiddleware` (redact, mask, hash, block) and `HumanInTheLoopMiddleware` are built in, configured in application code. LLM Gateway (public beta) enforces spend caps, rate limits, model fallbacks and PII/secret redaction at org/workspace/user/key level without agent code changes; redaction is Enterprise-only; it governs model calls; "broader guardrails" listed as upcoming | https://docs.langchain.com/oss/python/langchain/guardrails; https://langchain.com/blog/langsmith-llm-gateway-runtime-controls-for-production-agents (2026-07-30) |
| 7 | Tamper-evident logging and sign-offs built per project | CHANGED (partly) | Enterprise audit logs: "tamper-resistant record of administrative and configuration actions", up to 400 days; admin actions, not agent actions. No sign-off workflow found | https://docs.langchain.com/langsmith/audit-logs |
| 8 | Evaluators score bias, toxicity, PII leakage, prompt injection, then alert | CURRENT | — | https://www.langchain.com/blog/langsmith-langchain-oss-eu-ai-act (2026-04-27) |
| 9 | "Evaluation is a job you run against datasets offline, after production has moved on" | WRONG | Online evaluations give "real-time feedback on your production traces" with sampling; they score after the run and do not block | https://docs.langchain.com/langsmith/online-evaluations |
| 10 | Durable runtime first stable release late 2025 | CURRENT | langgraph 1.0.0 on 2025-10-17; latest 1.2.18 on 2026-10-26 | https://pypi.org/project/langgraph/ |
| 11 | BYOC currently AWS-only | CURRENT | BYOC GA on AWS 2026-08-12; other clouds "planned for the second half of 2026". Hybrid (Enterprise) runs the data plane "on any Kubernetes cluster" | https://docs.langchain.com/langsmith/byoc; https://docs.langchain.com/langsmith/deploy-hybrid |
| 12 | Metered per trace and run | CHANGED | Cloud Deployment billed by resource-hours (0.0675 LSU/vCPU-hr, 0.0090 LSU/GiB-hr, DB 0.177 LSU/vCPU-hr, 0.025 LSU/GiB-hr); traces 0.0075 LSU/trace; self-managed deployment 0.01 LSU/Agent Run; Fleet 0.05 LSU/run; 1 LSU = $1 | https://www.langchain.com/enterprise-pricing (2026-10-01) |
| 13 | Portability: hosted observability plus framework-specific state layer | CURRENT | Self-hosted LangSmith offered on Enterprise | https://docs.langchain.com/langsmith/deployments |

## New since 2026-07-26

- LLM Gateway public beta, 2026-07-30 (Plus/Enterprise) — https://langchain.com/blog/langsmith-llm-gateway-runtime-controls-for-production-agents
- BYOC GA on AWS, 2026-08-12 (15 regions per blog, 16 per docs) — https://langchain.com/blog/langsmith-byoc-is-now-generally-available-on-aws
- Extended trace retention capped at 180 days from 2026-09-14 (battlecard says 400) — https://docs.langchain.com/langsmith/administration-overview
- Fine-Tuning public beta, 2026-09-24 — https://www.langchain.com/blog/langsmith-fine-tuning
- Engine v2 (red teaming, expanded issue detection, fix validation), Managed Deep Agents 0.8, Trajectories, Custom Apps, 2026-09-25 — https://www.langchain.com/blog/langsmith-engine-agents-fine-tuning-trajectories
- AI Search, Managed Deep Agents 0.9, LangChain v1.4.0 (FastMCP), newsletter 2026-10-15 — https://langchain.com/blog/october-2026-langchain-newsletter
- Pricing stated in LSU; Deployment on resource-hour meters — https://www.langchain.com/enterprise-pricing

## Equivalents

- **Spec-driven:** no spec-driven product found. Fleet: "Describe the agent you want to create and let Fleet build it"; the docs do not mention specs, acceptance criteria or tests (https://docs.langchain.com/langsmith/fleet). Engine drafts PRs and proposes evaluators from production failures (https://langchain.com/blog/introducing-langsmith-engine, 2026-05-13); Engine v2 reruns offending inputs to validate fixes before human review (2026-09-25 post).
- **Model optimization:** Gateway routing and fallbacks across OpenAI, Anthropic, Fireworks and compatible endpoints (2026-07-30 post). Fine-Tuning: `smithtune` turns trajectories into a dataset, runs SFT/LoRA on Fireworks or Baseten, replay-evaluates against the base model, and `smithtune deploy` serves it; no model registry or promotion workflow described (https://www.langchain.com/blog/langsmith-fine-tuning).
- **Governance:** guardrail middleware (guardrails doc); Gateway policies; online evaluators; Engine v2 red teaming, private beta, LangSmith Cloud deployments only (https://docs.langchain.com/langsmith/engine-red-teaming); EU AI Act crosswalk in published guidance mapping Articles 9, 10, 12, 13, 14, 15 and 72 (2026-04-27 blog); Enterprise audit logs (admin/config actions, 400 days). No pre-deployment classification or tamper-evident log of agent actions found.
