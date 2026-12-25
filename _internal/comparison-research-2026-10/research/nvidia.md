# NVIDIA (NIM, NeMo, Agent Toolkit, AI Enterprise): fact-check 2026-10-26

Page: `comparisons/compare-nvidia.html`. Competitor facts last researched 2026-07-26.

## Claims on the page

| # | Claim | Status | Correct fact today | Source URL (+date) |
|---|---|---|---|---|
| 1 | Stack = NIM, NeMo, NeMo Agent toolkit, AI Enterprise | CHANGED | NVIDIA now markets the "NVIDIA Agent Toolkit" (OpenShell runtime, AI-Q blueprint, Nemotron models; NemoClaw blueprints later). NeMo Helix (docs v0.9) registers, deploys, observes, and optimizes agents via the NeMo Fabric runtime. | https://nvidianews.nvidia.com/news/ai-agents (2026-03-16); https://docs.nvidia.com/nemo-helix/latest/documentation/agents |
| 2 | Self-run, optimized for and dependent on NVIDIA GPUs/CUDA | CURRENT | NIM deploys on "any NVIDIA-accelerated infrastructure"; production needs an AI Enterprise license. | https://www.nvidia.com/en-us/ai-data-science/products/nim-microservices/ |
| 3 | Support-response SLA: 4-hour initial response, 8x5; no uptime SLA | CURRENT | Business Standard: Sev-1 4 business hours, 8 AM–5 PM; Business Critical 1 h, 24x7. Policy makes no availability commitment. | https://www.nvidia.com/en-us/agreements/enterprise-services/nvidia-enterprise-support-policy/ (last modified 2026-08-12) |
| 4 | No managed durable agent memory | CURRENT | Memory only via plugins (MemMachine experimental, Synap, Redis). | https://github.com/NVIDIA/NeMo-Agent-Toolkit/releases |
| 5 | NeMo Guardrails = content and topic rails | CHANGED | Rails: input, retrieval, dialog, execution, output; execution rails validate tool inputs and outputs. Toolkit v1.8 added Guardrails policy middleware. | https://docs.nvidia.com/nemo/guardrails/latest/index.html; GitHub releases |
| 6 | No inline runtime policy enforcement | WRONG | OpenShell (open source, early preview) enforces policy at filesystem, network, and process layers outside the agent; NVIDIA Sentry on BlueField-4 "quarantines and stops" an agent leaving its boundary. | https://blogs.nvidia.com/blog/secure-autonomous-ai-agents-openshell (2026-03-23); https://nvidianews.nvidia.com/news/openshell-reference-architecture (2026-10-21) |
| 7 | No immutable interaction ledger | CHANGED | OpenShell keeps "a full audit trail of every allow and deny decision"; immutability not stated. | OpenShell blog |
| 8 | No human pause/override of a running process | CHANGED | OpenShell applies policy updates live as approvals are granted; toolkit v1.5 added HTTP human-in-the-loop. | OpenShell blog; GitHub releases |
| 9 | No decision explainability | CHANGED | AI-Q evaluation "explains how each AI answer is produced." | nvidianews ai-agents, above |
| 10 | No pre-deployment classification | CURRENT | None found; safety recipe names no regulation. | https://developer.nvidia.com/blog/safeguard-agentic-ai-systems-with-the-nvidia-safety-recipe/ (2025-07-17) |
| 11 | Agent toolkit: open-source library first released March 2025 | CURRENT | Intro posts 2025-03-18; renamed 2025-06-11; latest v1.9.0 (10 Sep). | https://forums.developer.nvidia.com/t/nvidia-agent-intelligence-toolkit-is-now-the-nvidia-nemo-agent-toolkit/335881; GitHub releases |
| 12 | AI Enterprise $4,500/GPU/year | CURRENT | Also $1/GPU/hour on cloud marketplaces; perpetual $22,500/GPU. | https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/latest/pricing.html (2026-09-02) |

## New since 2026-07-26

- 2026-08-12 NeMo Helix v0.4.0: "research-preview optimization loop," Customizer full-weight DPO, Studio Guardrails surface. https://docs.nvidia.com/nemo-helix/documentation/reference/release-notes/release-0-4-0/
- 2026-08-14 NeMo Switchyard routing library. https://www.infoworld.com/article/4209825/nvidia-moves-into-hot-market-for-model-routers.html
- 10 Sep NeMo Agent Toolkit v1.9.0 (`fail_closed` output verifiers).
- 2026-10-21 GTC Berlin: OpenShell Reference Architecture with Sentry; Agent Toolkit adds Agent Knowledge Foundation, NemoClaw agent-optimization blueprint, NeMo Relay, NeMo Compass. https://blogs.nvidia.com/blog/enterprise-platforms-agent-toolkit/
- NeMo Auditor is now "NeMo garak" inside NeMo Helix, early access. https://docs.nvidia.com/nemo-platform/documentation/vulnerability-scanning

## Equivalents

- **Spec-driven:** none found in NVIDIA docs, newsroom, or blogs.
- **Model optimization:** Switchyard (above); LLM Router blueprint deprecated in favour of Switchyard (https://github.com/NVIDIA-AI-Blueprints/llm-router). Data Flywheel blueprint (LoRA distillation via NeMo Customizer, LLM-judge on NeMo Evaluator, human promotion) deprecated April 2026 (https://github.com/NVIDIA-AI-Blueprints/data-flywheel). NeMo Helix optimization loop compares candidate agents; no model registry named. AI-Q claims >50% query-cost cut by mixing frontier and Nemotron models (nvidianews ai-agents).
- **Governance:** NeMo Guardrails, NeMo garak, OpenShell + Sentry (above); Verified Agent Skills "cataloged, scanned, signed, and documented" (https://developer.nvidia.com/blog/nvidia-verified-agent-skills-provide-capability-governance-for-ai-agents/, 2026-05-19); no named-regulation mapping found.
