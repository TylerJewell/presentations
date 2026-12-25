# Google Gemini Enterprise (Agent Platform): fact-check, 2026-10-26

Checked against vendor sources. Page facts were last researched 2026-07-26.

## Claims on the page

| # | Claim | Status | Correct fact today | Source |
|---|---|---|---|---|
| 1 | "Gemini Enterprise is the name Google gave Vertex AI at Cloud Next 2026" | WRONG | Vertex AI evolved into the "Gemini Enterprise Agent Platform" on 2026-04-22. "Gemini Enterprise" is the separate employee app. All Vertex AI services now ship only through the Agent Platform. | https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform |
| 2 | ADK, Agent Studio, Agent Garden, managed Agent Engine runtime, Model Garden | CHANGED | Agent Engine is now the re-engineered "Agent Runtime". The platform adds Memory Bank, Agent Identity, Registry, Gateway, Simulation, Evaluation, Observability and Agent Optimizer. Model Garden has 200+ models. | same |
| 3 | 99.9% SLA on online inference for custom models on 2+ nodes (~8.8 h/yr) | WRONG | Custom Model Online Prediction on 2+ nodes is 99.5% (Vertex SLA, modified 2026-02-12). 99.9% applies to training, deployment, batch and AutoML prediction. Gemini Online Inference API is 99.5% (modified 2026-06-30), about 43.8 h/yr. | https://cloud.google.com/vertex-ai/sla; https://cloud.google.com/vertex-ai/generative-ai/sla |
| 4 | Agent Runtime excluded from the SLA | CURRENT | The Gemini Enterprise app SLA (Stream Assist 99.5%, Search 99.9%; modified 2026-04-22) excludes agent requests via Agent Runtime. No Agent Runtime SLA is published. | https://cloud.google.com/terms/gemini-enterprise/sla |
| 5 | Memory Bank $0.25 per 1,000 stored memories | CHANGED | Since 2026-09-01: $0.30/GiB-month storage plus read/write operations billed as Agent Compute vCPU-h, plus model tokens | https://cloud.google.com/products/gemini-enterprise-agent-platform/pricing |
| 6 | Runtime $0.0864/vCPU-h, $0.0090/GB-h | CHANGED | $0.085/vCPU-h, $0.009/GiB-h; idle time between turns is not billed | same |
| 7 | Bound to Google Cloud IAM, GCP project, GCP-served models | CURRENT | Agent Gateway for EKS, AKS and OpenShift is "coming soon" (early preview). | https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview (2026-10-22) |
| 8 | Infrastructure governance only; no inline AI-policy enforcement | WRONG | Agent Gateway enforces default-deny IAM access policies; Unified Access Policies GA 2026-08-31. Model Armor on the gateway blocks prompt injection, jailbreaks and data leakage on ingress and egress. | same; https://docs.cloud.google.com/model-armor/model-armor-agent-gateway-integration |
| 9 | No real-time guardrail or judge layer | WRONG | Semantic governance policies (preview since 2026-06-29) evaluate each proposed tool call against natural-language rules and deny violations. | https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/policies/semantic-governance-overview |
| 10 | No decision explainability | CHANGED (partial) | Denials return a rationale; custom denial messages added 2026-09-29. | same; https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes |
| 11 | No pre-deployment classification against a regulatory corpus | CURRENT | Compliance Manager frameworks: "Google Recommended AI Essentials – Agent Platform" and NIST AI 600-1 privacy controls (preview). No EU AI Act framework. | https://docs.cloud.google.com/security-command-center/docs/compliance-manager-frameworks (2026-10-22) |
| 12 | No human pause/override; no immutable ledger | UNVERIFIABLE | No human-approval primitive found. Spend caps pause a project's agent; the Gemini agent writes an agent-attributed audit trail. | https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026 |
| 13 | Seat, Apigee, Model Armor, inference, eval, tuning, Workflows, databases, Pub/Sub, Dataflow, Logging, GKE, GCE, GPU, Cloud SQL, GCS meters | Not re-checked | Agent Gateway billing started 2026-07-13 (1 vCPU-h per 15,000 calls); the page's table lacks this meter. | pricing page |

## New since 2026-07-26

- From the release notes (https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes):
  - IAM Unified Access Policies GA, with dry-run and enforcement modes (2026-08-31).
  - Session and Memory Bank metering took effect (2026-09-01).
  - Computer Use and Shell sandboxes GA (2026-09-09).
  - Agent Gateway added VPC-SC and multiple registries (2026-09-09).
  - RL fine-tuning in the console, preview (2026-09-15).
  - Semantic governance added VPC-SC (2026-09-25) and custom denial messages (2026-09-29).
  - Agent Gateway Cloud Trace integration (2026-09-30).
  - Gemini 3.7 Flash GA (2026-08-13) and 3.8 Flash GA (2026-09-02).
- Gemini at Work (2026-10-08): the Gemini agent with Smart Routing across Gemini and Claude, real-time spend caps, and agent identities.

## Equivalents

- Spec-driven: Conductor, a Gemini CLI extension in preview since 2025-12-17, keeps specs and plans as Markdown in the repo and runs setup, newTrack and implement (https://developers.googleblog.com/conductor-introducing-context-driven-development-for-gemini-cli/). Agent Studio, ADK, and Agent Simulation/Evaluation are also available. The Gemini agent builds coworker agents from role descriptions.
- Model optimization: Smart Routing runs work on Gemini and Claude models (Gemini at Work). Agent Optimizer suggests system instructions. Gemini models get SFT and RL tuning. Open models get distillation, with teachers such as DeepSeek R1 and Kimi K2 Thinking and students such as Qwen 3 and Gemma 3 (https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning/open-model-tuning). No model registry checked.
- Governance: Agent Gateway, Model Armor and semantic governance (rows 8–9). Agent Identity and Registry. SCC AI Protection with the AI Essentials and NIST AI 600-1 frameworks. No EU AI Act mapping.
