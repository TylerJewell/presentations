# CrewAI: fact-check of compare-crewai.html (2026-10-26)

Scope: CrewAI open-source framework, CrewAI AMP (Agent Management Platform), Crew Studio, Agent Control Plane, CrewAI Factory. Page facts were last researched 2026-07-26.

## Claims on the page

| # | Claim (quote or close paraphrase) | Status | Correct fact today | Source URL (+ date) |
|---|---|---|---|---|
| 1 | Python framework: Crews and event-driven Flows | CURRENT | New crews default to a declarative `crew.jsonc` | https://docs.crewai.com/en/concepts/crews |
| 2 | AMP adds visual editor, deployment, RBAC, SSO, tracing, task guardrails | CHANGED | AMP also has the Agent Control Plane (GA 2026-10-16), PII trace redaction, a HITL control plane | https://crewai.com/blog/how-to-govern-enterprise-agents-at-runtime-with-the-crewai-agent-control-plane (2026-10-16) |
| 3 | No numeric availability SLA, no active-active HA/DR or RTO/RPO | CURRENT | Pricing page states no SLA. Factory claims "high availability via persistent volumes and database replicas", no figures | https://www.crewai.com/pricing; https://crewai.com/blog/unlocking-agent-native-transformation-with-crewai-factory-and-nvidia (2025-05-19) |
| 4 | `@persist()` saves flow state; team detects failure and triggers replay | CHANGED | Checkpointing covers crew, flow and agent state; default one checkpoint per completed task, `llm_call_completed` configurable; JSON or SQLite providers; resume is explicit (`from_checkpoint=CheckpointConfig(restore_from=...)`); auto-checkpoint writes best-effort | https://docs.crewai.com/en/concepts/checkpointing |
| 5 | Agent's inner reasoning loop not persisted | CHANGED | Checkpoints can be written on every LLM call; mid-loop resume not documented | https://docs.crewai.com/en/concepts/checkpointing |
| 6 | Inline policy enforcement bolted on per project | WRONG | ACP: 13 out-of-the-box org-wide policies toggled across AMP deployments; deterministic blocks for PII masking, tool/model restrictions, execution windows; cost limits notify-only; custom policies evaluated at runtime with no code edit or redeploy; governs only automations on AMP | ACP blog (2026-10-16) |
| 7 | "no human pause of a running process" | WRONG | `@human_feedback` pauses flow execution (CrewAI 1.8.0+); ACP can "pause and resume runs" | https://docs.crewai.com/en/concepts/flows; https://crewai.com/blog/a-missing-layer-in-agentic-systems (2026-01-21); ACP blog |
| 8 | No way for a risk officer to author governance independently of the application | CHANGED | Admins configure ACP policies outside code; RBAC separates read and manage; policy versioning not documented | https://docs-platform.crewai.com/platform/en/features/agent-control-plane/overview |
| 9 | No EU AI Act enforcement, pre-deployment classification, sealed audit artifact | CURRENT | None found on crewai.com or docs; ACP announcement does not mention the EU AI Act | ACP blog |
| 10 | SOC 2, HIPAA, GDPR | UNVERIFIABLE | trust.crewai.com search index lists a SOC 2 Type 2 report (June 2026) and HIPAA report (Feb 2026); page did not render; GDPR not found | https://trust.crewai.com/resources |
| 11 | Large share of Fortune 500; hundreds of millions of executions a month | CURRENT | "Used by 65% of the Fortune 500"; "450M+" agentic workflows per month | https://www.crewai.com/ |
| 12 | Enterprise includes 30,000 runs/month, then $0.50 each | CHANGED | Pricing page lists Basic (free, 50 workflow executions/month) and Enterprise (custom); no execution count or overage price published | https://www.crewai.com/pricing |
| 13 | Portability tied to AMP control plane | CURRENT | Enterprise deploys to CrewAI cloud, customer VPC, or customer infrastructure; Factory self-hosts on EKS, AKS, GKE, OpenShift | https://www.crewai.com/pricing; Factory blog |
| 14 | "Then your team runs it — provisioning the infrastructure" | CHANGED | AMP deploys crews to managed infrastructure ("Crew Deployments") on CrewAI cloud, or to the customer's VPC or infrastructure | https://docs-platform.crewai.com/platform/en/introduction; https://www.crewai.com/pricing |

## New since 2026-07-26

- Crew Studio Flows, 2026-07-28: builds a flow from a plain-language description; any flow can be exported as source — https://crewai.com/blog/crew-studio-automated-agent-builder
- Releases v1.15.8 to v1.15.30 (Jul 28 to Oct 23): WaitTool; conversational flows stable (v1.15.18, 08-27); checkpoint telemetry (09-09); `llm_overlay` (09-16); `crewai eval --models` (10-07); `crewai eval` (10-14); offline guardrail evaluation runner (10-23) — https://docs.crewai.com/en/changelog
- Agent Control Plane GA, 2026-10-16 — ACP blog

## Equivalents

- **Spec-driven:** Crew Studio generates agents, tasks and tools from a stated goal after clarifying questions; code exportable (https://docs-platform.crewai.com/platform/en/features/crew-studio; Studio blog). The result is tested by running it and reading traces; no verification against specs or acceptance criteria documented.
- **Model optimization:** `llm_overlay` routes agent roles to models; `crewai eval --models` tracks cost and time per run (changelog); ACP enforces approved models and version gates (ACP blog). `crewai train` adds human feedback to prompts and changes no model weights (https://docs.crewai.com/en/concepts/training). No fine-tuning, distillation or registry found.
- **Governance:** task guardrails; ACP policies; PII trace redaction (Enterprise); HITL control plane logs "every request, response, and decision" with timestamps (2026-01-21 blog); guardrail and crew evals (changelog). No red teaming, no regulation mapping found.
