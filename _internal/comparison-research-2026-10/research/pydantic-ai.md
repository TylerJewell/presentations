# Pydantic AI: competitor fact-check, 2026-10-26

Page: `comparisons/compare-pydantic-ai.html`. Battlecard: `battlecards/battlecard-pydantic-ai.md`. Previous research date: 2026-07-26.

## Claims on the page

| # | Claim | Status | Correct fact today | Source |
|---|---|---|---|---|
| 1 | Typed Python agent library from the Pydantic team: model-agnostic agents, structured outputs, dependency injection, MCP, graph workflows | CURRENT | V2 rebuilt the library around "capabilities". Memory, guardrails and context management ship in Pydantic AI Harness (0.x). pydantic-graph is a typed state machine; V2 removed its persistence module. | https://pydantic.dev/articles/pydantic-ai-v2 (2026-06-23); https://pydantic.dev/articles/the-code-is-the-graph (2026-10-13) |
| 2 | No application-level SLA; contractual SLA only on Logfire Enterprise | CURRENT | SLA listed only on Enterprise Cloud, Dedicated and Self-hosted | https://pydantic.dev/pricing (fetched 2026-10-26) |
| 3 | Durability delegated to Temporal, DBOS, Prefect or Restate | CHANGED | Eight engines: Temporal, DBOS, Prefect, Restate, AWS Lambda, Absurd, pgtask, Apache Airflow, plus a builder for others. AWS Lambda, Absurd and pgtask ship in Pydantic AI Harness. | https://pydantic.dev/docs/ai/integrations/durable_execution/overview/ |
| 4 | Agent state lives in process memory | CHANGED | Harness `StepPersistence` snapshots every settled step to a chosen store for save, resume and fork without an engine; `PostgresStepStore` added in v2.55. Crash recovery still needs one of the engines. | same overview page; https://github.com/pydantic/pydantic-ai/releases (v2.55.0, 2026-10-09) |
| 5 | Inline blocking and human override are the customer's to build; Logfire scores after execution | WRONG | Harness guardrails block or redact a prompt before the model call, block tool arguments before execution or require human approval, and block, redact or retry output. v2.57 added `ApprovalReviewer`. No hash-chained evidence or pre-deployment classification found. | https://pydantic.dev/docs/ai/harness/guardrails/index.md; https://github.com/pydantic/pydantic-ai/releases (v2.57.0, 2026-10-15) |
| 6 | Evaluation is a dataset job with nothing gating production | CHANGED | Logfire online evals score sampled live production traffic with the same Evaluator classes. The article describes no blocking or deploy gating. | https://pydantic.dev/articles/online-evals-pydantic-logfire (2026-04-30) |
| 7 | First major version in September 2025 | CURRENT | 1.0.0 uploaded 2025-09-05 | https://pypi.org/pypi/pydantic-ai/1.0.0/json |
| 8 | Stable release June 2026, V2 in beta (battlecard: 1.107.0, 2.0.0b7) | WRONG | 2.0.0 GA 2026-06-23. Latest 2.61.0 (2026-10-23/24). 1.x gets security fixes only (1.107.9, 2026-10-20). | https://pypi.org/project/pydantic-ai/; https://github.com/pydantic/pydantic-ai/releases |
| 9 | Logfire: SOC 2 Type II, HIPAA, GDPR, EU data region | CURRENT | SOC 2 Type II on Enterprise; HIPAA BAA from Growth; self-serve GDPR deletion; EU or US region. Security page names SOC 2 Type 2, GDPR, HIPAA and no AI regulation. | https://pydantic.dev/pricing; https://pydantic.dev/security |
| 10 | Production depends on the hosted Logfire service | CHANGED | Enterprise Dedicated (single-tenant, any GCP region) and Self-hosted (open-source Helm chart on customer Kubernetes); AI Gateway also runs on self-hosted Logfire | https://pydantic.dev/pricing; https://pydantic.dev/docs/ai/gateway/ |
| 11 | Battlecard: Team $49, Growth $249, $2 per million spans | CURRENT | Meter is "records" (logs, spans or metrics): 10M included, $2 per extra million. Retention 30 days (Personal, Team), up to 90 days (Growth), custom (Enterprise). | https://pydantic.dev/pricing |
| 12 | Battlecard: $12.5M Series A (Oct 2024) | CURRENT | No later round found | https://techcrunch.com/2024/10/01/sequoia-backs-pydantic-to-expand-beyond-its-open-source-data-validation-framework (search result) |

## New since 2026-07-26

- v2.55 to v2.61 (2026-10-09 to 10-24): `PostgresStepStore`, `PGTaskDurability`, Render Workflows integration, `ApprovalReviewer`, run timeouts, Docker, Daytona and Smol sandboxes, Temporal continue-as-new. v2.58 and v2.59 carry security advisories, one a high-severity `web_fetch` fix. https://github.com/pydantic/pydantic-ai/releases
- Logfire managed variables (2026-08-18): typed, versioned model, prompt and tool settings with percentage rollout, A/B labels, targeting rules and rollback without redeploy. https://pydantic.dev/articles/feature-flags-for-production-ai
- AWS Lambda durability (2026-09-09), voice agents (2026-08-26), image generation (2026-09-14), Jev decision model in Pydantic AI Gateway (2026-09-25). https://pydantic.dev/articles

## Equivalents

- Spec-driven: Agent Specs define an agent's model, instructions and capabilities in YAML or JSON, loaded with `Agent.from_file`. Configuration only; no code generation or acceptance-criteria verification. Pydantic Evals scores agents against datasets offline and, through Logfire, on live traffic. No spec-to-system builder found. https://pydantic.dev/docs/ai/core-concepts/agent-spec/; https://pydantic.dev/articles/online-evals-pydantic-logfire
- Model optimization: Pydantic AI Gateway fails over by provider priority, load-balances by weight, and caps spend per project, user and key; 5% markup (3% Growth and up), 0% BYOK; available self-hosted. Logfire managed variables route user segments to different models. Logfire agent optimizer proposes prompt changes from production traces; advisory, a person accepts each change. No first-party fine-tuning, distillation or model registry found; the pricing page lists Logfire and AI Gateway only. https://pydantic.dev/docs/ai/gateway/; https://pydantic.dev/pricing; https://pydantic.dev/articles/feature-flags-for-production-ai; https://pydantic.dev/logfire/prompt-optimization
- Governance: Harness guardrails (input, tool, output; block, redact, require human approval), `ApprovalReviewer`, Logfire online evals and Pydantic Evals, Logfire SOC 2 Type II, HIPAA, GDPR, EU region, self-hosted option. Harness is 0.x and its API may change between minor releases. No red teaming, EU AI Act mapping, policy authoring outside code, or tamper-evident audit evidence found. https://pydantic.dev/docs/ai/harness/guardrails/index.md; https://pydantic.dev/security
