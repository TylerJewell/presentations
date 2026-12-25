# Vercel AI SDK: competitor fact-check, 2026-10-26

Page: `comparisons/compare-vercel-ai-sdk.html`. Battlecard: `battlecards/battlecard-vercel-ai-sdk.md`. Previous research date: 2026-07-26.

Page defect: the "Choose the toolkit when" block says "Temporal fits when your team is ready to own the durable runtime…".

## Claims on the page

| # | Claim | Status | Correct fact today | Source |
|---|---|---|---|---|
| 1 | TypeScript library: provider abstraction, tool loops, streaming, UI hooks, MCP | CURRENT | AI SDK 7 shipped 2026-06-25; npm latest 7.0.154. Adds `HarnessAgent` (Claude Code, Codex, Pi) and `WorkflowAgent`. | https://vercel.com/blog/ai-sdk-7; https://registry.npmjs.org/ai/latest |
| 2 | SDK runs inside serverless functions you deploy | CHANGED | AI Gateway docs: "Your application does not need to run on Vercel." | https://vercel.com/docs/ai-gateway (updated 2026-09-14) |
| 3 | 99.99% on commercially reasonable efforts, Excused Downtime excluded, credits capped at 50% | CURRENT | SLA names no plan; excludes APIs and CLI; claims need written notice within 30 days with log files. Last updated 2024-07-18. | https://vercel.com/legal/sla |
| 4 | Functions capped at 800 s, then 504 | CHANGED | 800 s is the GA maximum on Pro and Enterprise; 1800 s extended maximum in beta; Hobby 300 s. 504 `FUNCTION_INVOCATION_TIMEOUT`. Workflows have no duration limit. | https://vercel.com/docs/functions/limitations (updated 2026-08-24) |
| 5 | Durability from Workflow DevKit event-log replay | CHANGED | Renamed the open-source Workflow SDK; the product is Vercel Workflows, GA in April 2026. Python support; runs pinned to a home region with multi-region support (2026-07-20); managed persistence. | https://vercel.com/docs/workflows (updated 2026-09-04); https://community.vercel.com/t/vercel-weekly-2026-04-20/38580; https://vercel.com/changelog/configure-where-run-state-lives-in-vercel-workflows |
| 6 | Workflow DevKit and DurableAgent are recent additions | CHANGED | The durable agent is `WorkflowAgent` in `@ai-sdk/workflow`; current docs do not use DurableAgent | https://workflow-sdk.dev/docs/ai; https://vercel.com/blog/ai-sdk-7 |
| 7 | SDK has no inline AI-policy enforcement | CHANGED | AI SDK 7: per-tool approvals, function-based auto-approve or deny, opt-in HMAC-signed approvals. AI Gateway: model and provider allowlists, Deny routing rules (403), ZDR enforcement, request logs. No classification, immutable ledger or sealed audit artifact found. | https://vercel.com/blog/ai-sdk-7; https://vercel.com/docs/ai-gateway/security-and-compliance; https://vercel.com/changelog/ai-gateway-routing-rules (2026-07-02) |
| 8 | Certifications cover the hosting platform | CURRENT | SOC 2 Type 2 (Security, Confidentiality, Availability), ISO 27001:2022, PCI DSS, HIPAA BAA, GDPR, EU-US DPF, TISAX AL2. No EU AI Act statement. Battlecard omits DPF and TISAX. | https://vercel.com/docs/security/compliance (updated 2026-09-08) |
| 9 | TypeScript and JavaScript only | CURRENT | True for the AI SDK; Vercel Workflows also supports Python | https://ai-sdk.dev/docs/introduction; https://vercel.com/docs/workflows |
| 10 | Meter is Active CPU plus provisioned memory | CHANGED | Invocations also metered ($0.60 per 1M). Pro from $0.128/CPU-hr and $0.0106/GB-hr. Workflows: $20 per 1M events, $0.50/GB written, $0.50/GB-month retained. | https://vercel.com/pricing |
| 11 | Production depends on Vercel hosting | CHANGED | Workflow SDK Postgres World runs on the customer's own infrastructure; BYOC on AWS in private beta (2026-06-16) | https://workflow-sdk.dev/worlds/postgres; https://vercel.com/blog/vercel-for-enterprise-apps-and-agents |
| 12 | No built-in path for a risk officer to author a governance contract | CURRENT | Nothing found | none |
| 13 | Battlecard: "AI SDK 6" | CHANGED | Current major is AI SDK 7 | https://vercel.com/blog/ai-sdk-7 |

## New since 2026-07-26

- Functions limits update (2026-08-24): 1800 s extended maximum and 5 GB large functions, both beta. https://vercel.com/docs/functions/limitations
- Workflows docs (2026-09-04): Python SDK, dynamic workflows (experimental), "Workflow Run Data Viewer" permission. https://vercel.com/docs/workflows
- Guide (2026-09-19): Jev auto-approval for eve tool calls through the AI SDK `experimental_evaluate` API; "caution" falls back to human approval. https://vercel.com/kb/guide/auto-approve-tool-calls-eve-jev
- Changelog 2026-10-26: Scale AI AgentEnv evals on Vercel Sandbox; Vercel Agent validates alerts. https://vercel.com/changelog
- Launched before 07-26 and absent from the page: eve agent framework (2026-06-17, Apache 2.0); Passport (beta), Connect (beta), Enterprise Managed Users (private beta), BYOC on AWS (private beta), all 2026-06-16; AI SDK 7 (2026-06-25). https://www.devclass.com/devops/2026/06/23/vercel-debuts-eve-open-source-agent-framework-tries-to-fix-shadow-ai-with-passport/5260169; https://vercel.com/blog/vercel-for-enterprise-apps-and-agents

## Equivalents

- Spec-driven: v0 builds full-stack apps and agents from prompts and deploys them or opens a PR; its docs show no spec, acceptance-criteria or verification workflow. eve agents are directories of Markdown and TypeScript; eve evals have hard gates and `eve eval --strict` exits non-zero for CI. https://v0.app/docs; https://eve.dev/docs/evals/overview
- Model optimization: AI Gateway provider ordering, model fallbacks, Rewrite and Deny routing rules, budgets per team, project, key or member, zero markup including BYOK. No fine-tuning, distillation or model registry found. https://vercel.com/docs/ai-gateway; https://vercel.com/changelog/ai-gateway-routing-rules
- Governance: AI SDK 7 signed tool approvals; AI Gateway ZDR (default deletion of prompts and responses), training opt-out, model and provider allowlists; Passport puts internal apps and agents behind the company IdP with centrally set policy ("every entry is auditable"); Connect per-task short-lived credentials; eve evals. No Vercel statement on red teaming or the EU AI Act; no tamper-evident evidence found. https://vercel.com/blog/ai-sdk-7; https://vercel.com/docs/ai-gateway/security-and-compliance; https://vercel.com/blog/vercel-for-enterprise-apps-and-agents; https://vercel.com/docs/security/compliance
