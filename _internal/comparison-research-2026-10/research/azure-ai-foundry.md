# Azure AI Foundry (now Microsoft Foundry): fact-check, 2026-10-26

Checked against vendor sources. Page facts were last researched 2026-07-26.

## Claims on the page

| # | Claim | Status | Correct fact today | Source |
|---|---|---|---|---|
| 1 | Product name "Azure AI Foundry" | CHANGED | Docs use "Microsoft Foundry" and "Foundry Agent Service". | https://learn.microsoft.com/en-us/azure/foundry/how-to/high-availability-resiliency (ms.date 2026-09-21) |
| 2 | Standard setup: BYO Cosmos DB, AI Search, Storage, Key Vault; Cosmos at least 3,000 RU/s | CURRENT | Cosmos serverless mode is also supported. | https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/standard-agent-setup (2026-07-09) |
| 3 | Agent Service has no availability or state-durability SLA | UNVERIFIABLE | The quoted sentence no longer appears on the HA/DR page (revised 2026-09-21). No Agent Service SLA located. The Microsoft SLA doc (2026-10-01) was not machine-readable. | HA/DR page; https://www.microsoft.com/licensing/docs/view/Service-Level-Agreements-SLA-for-Online-Services |
| 4 | No automatic failover or built-in DR | CURRENT | "Foundry itself doesn't provide automatic failover or disaster recovery." | HA/DR page |
| 5 | Recovery point "can be total loss"; standby state lost on failback; warm-standby reconstruction | CURRENT | Stated on the DR page | https://learn.microsoft.com/en-us/azure/foundry/how-to/agent-service-disaster-recovery (2026-05-12) |
| 6 | Agent Service has no native memory | WRONG | Memory (preview) is a managed long-term store with user-profile, chat-summary and procedural memory, billed through model tokens. Thread state stays in BYO Cosmos DB in Standard mode. | https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-memory (2026-06-02) |
| 7 | Governance spread across Purview, Content Safety, APIM, Monitor, Entra | CHANGED | Foundry Control Plane unifies inventory, guardrail policies and compliance, with Azure Policy, Defender and Purview integration. | https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview (updated 2026-10-23) |
| 8 | Purview Compliance Manager maps the EU AI Act and syncs Foundry evaluations | CURRENT | AI templates: EU AI Act, ISO/IEC 23894, ISO/IEC 42001, NIST AI RMF. Foundry provides 75 actions, 15 of them automated and synced. | https://learn.microsoft.com/en-us/purview/compliance-manager-assessments (2026-07-01) |
| 9 | No enforcement plane in agent execution; evaluations score after the run | CHANGED | Agent guardrails (preview) annotate and block at user input, tool call, tool response and output; hosted-agent egress controls. Guardrails apply only to agents developed in Foundry Agent Service. | https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview (updated 2026-10-14) |
| 10 | No built-in way to pause or override a running agent | CHANGED | Control Plane can start and stop hosted and published agents and block registered custom agents. Stop does not end existing runs. | https://learn.microsoft.com/en-us/azure/foundry/control-plane/how-to-manage-agents (2026-07-15) |
| 11 | No gate on pre-deployment classification | CHANGED (partial) | The AI Red Teaming Agent produces a pre-deployment scorecard covering prohibited actions, data leakage and task adherence. Compliance Manager lists "predeployment compliance (preview)". | https://learn.microsoft.com/en-us/azure/foundry/concepts/ai-red-teaming-agent (2026-08-19) |
| 12 | Routing, evaluation and fine-tuning assembled from separate Azure services | CHANGED | Model router is one Foundry deployment across 35 models (OpenAI, Anthropic, xAI, DeepSeek, Meta, Fireworks), with failover, billed on input tokens. Agent Optimizer (preview) tunes instructions, skills, model choice and tool descriptions. | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router (2026-09-01); https://devblogs.microsoft.com/foundry/agent-optimizer-build2026/ |
| 13 | Agent Service per token, per tool call | CHANGED | Foundry-native orchestration has no charge. Hosted agents bill per vCPU-hour and GiB-hour. Tools bill per session, per 1,000 transactions or per GB-day. Models bill separately. | https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service/ |
| 14 | Fine-tuning per training hour, per hosting hour | CHANGED | SFT and DPO bill per training token × epochs; RFT per training hour plus grader tokens. Hosting is hourly or PTU-hours; the Developer tier has no hosting fee. | https://learn.microsoft.com/en-us/azure/foundry/fine-tuning/cost-management (2026-10-05) |
| 15 | Foundry Models per token | CURRENT | — | pricing page above |
| 16 | Other Azure meters (Content Safety, AI Search, Cosmos, Redis, Logic Apps, messaging, Stream Analytics, APIM, Monitor, evaluations, AKS, VMs, PostgreSQL, Blob) | Not re-checked | — | — |

## New since 2026-07-26

- July–August: hosted agents GA (2026-07-09), Toolboxes GA, model router agentic routing for Anthropic and open-source models, GPT-5.6 GA. https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-july-august-2026/
- September: Routines, Tool Search and A2A GA (2026-09-24). Insights in preview. Model router added session affinity and fallback metadata (preview) and reached 32 regions. GPT-6 Astra, Luna and Sol GA. New deployment pricing policy from 2026-09-01. Agent Optimizer and rubric evaluation targeted for GA. https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-september-2026/
- 2026-09-21: HA/DR doc revised without the "no SLA" sentence.
- 2026-10-19: browser automation tool GA. https://devblogs.microsoft.com/foundry/browser-automation-tool-ga/

## Equivalents

- Spec-driven: GitHub Spec Kit (github/spec-kit, 143k stars) is open source and runs constitution, specify, plan, tasks, implement and converge (https://github.com/github/spec-kit). Build 2026 added a rubric evaluator (preview), ASSERT (open source) and the Agent Control Specification (open source; deterministic controls at five checkpoints). https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-build-2026/
- Model optimization: model router with Balanced, Cost and Quality modes and model subsets. Agent Optimizer. Fine-tuning with SFT, DPO and RFT. No model registry checked.
- Governance: guardrails, Control Plane and the AI Red Teaming Agent (PyRIT strategies, agentic risks, scheduled scans). Evaluations GA 2026-03-16 (https://devblogs.microsoft.com/foundry/foundry-agent-service-ga/). Purview provides templates, audit, retention and eDiscovery (https://learn.microsoft.com/en-us/purview/ai-azure-foundry).
