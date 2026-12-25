# LlamaIndex: fact-check of compare-llamaindex.html (2026-10-26)

Scope: LlamaIndex open-source framework, Workflows / LlamaAgents, LlamaParse (formerly LlamaCloud). Page facts were last researched 2026-07-26.

## Claims on the page

| # | Claim (quote or close paraphrase) | Status | Correct fact today | Source URL (+ date) |
|---|---|---|---|---|
| 1 | "a data framework for retrieval-augmented generation" | CHANGED (positioning) | Company describes itself as "an applied AI lab building frontier models for document parsing and extraction"; framework and Workflows still listed | https://www.llamaindex.ai/ (fetched 2026-10-26) |
| 2 | "LlamaCloud for managed parsing and indexing" | WRONG (name) | LlamaCloud renamed LlamaParse (announced 2026-02-24); platform covers Parse, Extract, Split, Classify, Index | https://www.llamaindex.ai/blog/llamaindex-newsletter-2026-02-24 |
| 3 | No numeric SLA; "uptime SLAs" for enterprise only, no percentage | CHANGED | Homepage and pricing page state "99.9% uptime"; docs: contractual commitments "negotiated as part of your Enterprise agreement"; no RTO/RPO; figure covers the LlamaParse service, not customer agents | https://www.llamaindex.ai/pricing; https://developers.llamaindex.ai/llamaparse/general/enterprise-readiness/support/ |
| 4 | Workflows do not auto-checkpoint; DBOS replay-based, at-least-once | CURRENT | "Workflows are ephemeral by default"; "There is no built-in checkpointer"; `llama-agents-dbos` (LlamaIndex-published) journals to SQLite/Postgres; steps "may execute more than once" | https://developers.llamaindex.ai/python/llamaagents/workflows/durable_workflows; https://developers.llamaindex.ai/python/llamaagents/workflows/dbos/ |
| 5 | Observability/evaluation only; no enforcement, evidence, classification | CURRENT | Evaluation modules and partner tools score quality; no guardrail or policy enforcement documented | https://developers.llamaindex.ai/python/framework/module_guides/evaluating/ |
| 6 | Agentic constructs and managed hosting recent | CURRENT | LlamaAgents Builder beta 2026-01-28; `llamactl` deploys workflows to the hosted platform | https://www.llamaindex.ai/blog/llamaagents-builder-idea-to-deployed-agent-in-minutes; https://developers.llamaindex.ai/python/llamaagents/ |
| 7 | Credit-metered parsing/indexing | CURRENT | "1,000 credits = $1.25" (battlecard says $1); Free 10K, Starter $50 (40K), Pro $500 (400K), Enterprise custom | https://www.llamaindex.ai/pricing |
| 8 | Hosted observability "metered per trace" | UNVERIFIABLE | LlamaIndex sells no per-trace meter; observability is third-party | https://www.llamaindex.ai/pricing |
| 9 | HA/DR customer-built | CHANGED (options) | Managed SaaS (NA, EU), single-tenant SaaS, BYOC (AWS, Azure, GCP), self-hosting | https://developers.llamaindex.ai/llamaparse/general/enterprise-readiness/ |
| 10 | Governance card: "human pause or override of a running process ... not provided" | WRONG | Agent Workflows offer "human-in-the-loop review" | https://developers.llamaindex.ai/python/llamaagents/ |

## New since 2026-07-26

- Temporal used internally for LlamaParse orchestration, 2026-08-17; not offered for customer Workflows — https://www.llamaindex.ai/blog/temporal-scale-document-orchestration
- OpenDocRouter, 2026-10-07: hosted API over frontier and open-source document models; model chosen per request; token billing — https://www.llamaindex.ai/blog/introducing-opendocrouter
- OCRia-1 (blog listing 2026-10-22): 4B-parameter VLM, SFT + RLVR post-training, powers LlamaParse — https://www.llamaindex.ai/blog/parse-ocria-1
- Extract v2.5 (2026-10-01), Turbo extraction tier (2026-09-03) — https://www.llamaindex.ai/blog

## Equivalents

- **Spec-driven:** LlamaAgents Builder (beta) "compiles your natural language description into actual Python code" as a Workflow, pushes it to GitHub and deploys it; no tests or acceptance criteria (2026-01-28 post). Extract runs schema-based agents (https://www.llamaindex.ai/).
- **Model optimization:** OpenDocRouter offers manual per-request model choice with ParseBench cost data; Auto Mode routes each page to a parsing tier, savings "up to 80%" (pricing page). Open-source guides cover embedding fine-tuning and GPT-4 to gpt-3.5 distillation through OpenAI; no managed fine-tuning or registry (https://developers.llamaindex.ai/python/framework/optimizing/fine-tuning/fine-tuning/).
- **Governance:** LLM-based evaluation modules (faithfulness, relevancy, guideline adherence); partner tools (UpTrain, Tonic Validate, DeepEval, Ragas, RAGChecker, Cleanlab); HITL review in Agent Workflows; SOC 2 Type II, HIPAA BAA, EU DPA (https://developers.llamaindex.ai/llamaparse/general/enterprise-readiness/compliance/). A LlamaIndex comparison page claims "audit logs" in marketing copy; no audit-log documentation found. No red teaming, EU AI Act mapping or policy enforcement found.
