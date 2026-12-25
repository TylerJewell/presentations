# AWS Bedrock (incl. AgentCore): fact-check, 2026-10-26

Checked against vendor sources. Page facts were last researched 2026-07-26.

## Claims on the page

| # | Claim | Status | Correct fact today | Source |
|---|---|---|---|---|
| 1 | Seven AgentCore services (Runtime, Memory, Gateway, Identity, Code Interpreter, Browser, Observability) plus Guardrails and Knowledge Bases | CHANGED | The pricing page also lists Policy, Evaluations, Web Search, Optimization, AWS Agent Registry and Payments. The managed harness reached GA 2026-06-17. | https://aws.amazon.com/bedrock/agentcore/pricing/ (fetched 2026-10-26); https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-agentcore-harness-generally-available |
| 2 | Bedrock SLA 99.9% monthly on model APIs, request errors, service credits | CURRENT | 5-minute intervals, 500 errors; credits 10/25/100%, sole remedy; last updated 2023-10-04 | https://aws.amazon.com/bedrock/sla/ |
| 3 | Agent layer has no dedicated SLA | CURRENT (commercial regions) | The AWS SLA index lists Amazon Bedrock only. AWS China (Ningxia, Beijing) published a 99.9% AgentCore API SLA dated 2026-09-30. | https://aws.amazon.com/legal/service-level-agreements/; https://www.amazonaws.cn/en/agentcore/sla/ningxia/ |
| 4 | AWS only: IAM service-linked roles, VPC/PrivateLink, CloudFormation, CloudWatch | CURRENT | Runtime instances (GA 2026-08-06) run agents on EC2 types the customer chooses, inside AWS. | https://aws.amazon.com/about-aws/whats-new/2026/08/aws-bedrock-agentcore-runtime-instances-generally-available/ |
| 5 | Guardrails and AgentCore Policy assembled as separate services | CHANGED | Since 2026-06-17 Guardrails run inside AgentCore Policy at the Gateway perimeter, on inputs to every gateway target and outputs of authorized actions. | https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-agentcore-policy-guardrails-generally-available |
| 6 | Governance cards labelled "Observe / After the fact" | WRONG | Policy intercepts each tool call and allows or denies it before execution (GA 2026-03-03). Temporal policies (2026-08-06) enforce sequencing and can require human approval before privileged actions. | https://aws.amazon.com/about-aws/whats-new/2026/03/policy-amazon-bedrock-agentcore-generally-available/; https://aws.amazon.com/about-aws/whats-new/2026/08/temporal-policies-agentcore/ |
| 7 | No classification against named regulations | CURRENT | Audit Manager Generative AI Best Practices v2 has 72 automated and 38 manual controls of AWS best practice, and Audit Manager is closed to new customers. Security Hub CSPM AI Security Best Practices has 31 controls (2026-06-30). | https://docs.aws.amazon.com/audit-manager/latest/userguide/aws-generative-ai-best-practices.html; https://aws.amazon.com/about-aws/whats-new/2026/06/aws-security-hub-cspm-ai-security/ |
| 8 | No pre-deployment governance gate | CHANGED (partial) | Agent Registry (GA 2026-08-31) has approval workflows for records. Optimization changes need customer approval and an A/B significance result before promotion. | https://aws.amazon.com/about-aws/whats-new/2026/08/aws-agent-registry-generally-available; https://aws.amazon.com/about-aws/whats-new/2026/05/bedrock-agentcore-optimization-preview/ |
| 9 | No immutable evidence ledger; no sealed audit artifact | UNVERIFIABLE | Not checked. Policy evaluations are logged to AgentCore Observability. | — |
| 10 | AgentCore GA Oct 2025; Evaluations GA Mar 2026 | CURRENT | AgentCore GA 2025-10-13; Evaluations GA 2026-03-31 | https://aws.amazon.com/about-aws/whats-new/2026/03/agentcore-evaluations-generally-available/ |
| 11 | Policy and Guardrails GA June 2026 | WRONG | Policy GA 2026-03-03; Guardrails-in-Policy GA 2026-06-17 | rows 5–6 |
| 12 | Runtime per vCPU-hour, per GB-hour | CURRENT | v1 $0.0895/vCPU-h, $0.00945/GB-h; v2 $0.1276 and $0.0169. Runtime instances bill the EC2 instance-hour plus a management fee. | AgentCore pricing |
| 13 | Memory per record stored, per retrieval | CHANGED | Short-term memory: $1.00/GB ingested, $0.20/GB retrieved, $0.10/GB-month (from 2026-10-06). Long-term memory: $0.75 per 1,000 records, $0.50 per 1,000 retrievals. | https://aws.amazon.com/about-aws/whats-new/2026/10/agentcore-memory-consumption-based-pricing |
| 14 | Gateway per tool call and search; Observability per GB in CloudWatch; Policy per decision | CURRENT | Gateway $0.005 per 1,000 invocations; Policy $0.000025 per authorization request | AgentCore pricing |
| 15 | Evaluations per evaluation | CHANGED | Built-in evaluators bill per input and output token; custom evaluators bill $1.50 per 1,000 evaluations. | AgentCore pricing |
| 16 | Guardrails per text unit | CURRENT | $0.15 per 1,000 text units for content filters; $0.17 for Automated Reasoning, per policy | https://aws.amazon.com/bedrock/pricing/ |
| 17 | Model Distillation per training run | WRONG | Teacher inference at on-demand token rates, plus student fine-tuning per training token, plus monthly model storage | https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html; https://aws.amazon.com/bedrock/pricing/ |
| 18 | Step Functions, DynamoDB, ElastiCache, Kinesis, Flink, EventBridge, EKS, EC2, RDS, S3 meters | Not re-checked | — | — |

## New since 2026-07-26

- 2026-08-06: runtime instances GA, with sessions up to 14 days. Temporal policies and rate limiting launched the same day.
- 2026-08-18: AgentCore Payments GA. https://aws.amazon.com/about-aws/whats-new/2026/08/bedrock-agentcore-payments-ga/
- 2026-08-31: AWS Agent Registry GA.
- 2026-09-18: new AgentCore Runtime (v2), P75 cold start 1.9–2.0 s. https://aws.amazon.com/about-aws/whats-new/2026/09/new-agentcore-runtime-generally-available
- 2026-09-30: AWS China published an AgentCore SLA.
- 2026-10-12: short-term memory moved to consumption pricing.
- 2026-10-22: Gateway added InvokeModel and model fallback routing. https://aws.amazon.com/about-aws/whats-new/2026/10/agentcore-gateway-invokemodel-fallback/

## Equivalents

- Spec-driven: Kiro, built and operated by AWS, turns prompts into requirements, designs and sequenced tasks, checks requirements with automated reasoning, and runs property-based tests (https://kiro.dev/). AgentCore Evaluations Ground Truth scores agents against reference answers, behavioural assertions and expected tool sequences. AgentCore harness defines an agent in configuration.
- Model optimization: Intelligent Prompt Routing costs $1 per 1,000 requests and routes within one model family (Bedrock pricing). Gateway model fallback routing launched 2026-10-22. Model Distillation can train from production invocation logs. Fine-tuning and RFT are offered; RFT bills per training hour, $80/h in the pricing examples. AgentCore Optimization recommends prompt and tool-description changes and tests them with batch evals and A/B tests (https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-agentcore-new-optimization-capabilities).
- Governance: Guardrails covers content, denied topics, PII, grounding, Automated Reasoning and code; ApplyGuardrail also works with non-Bedrock models (https://aws.amazon.com/bedrock/guardrails/). Policy uses Cedar, temporal rules and human approval. Evaluations has 13 built-in evaluators. Audit Manager and Security Hub standards are in row 7. Agent Registry keeps a CloudTrail audit trail. No native red-teaming service and no EU AI Act mapping found.
