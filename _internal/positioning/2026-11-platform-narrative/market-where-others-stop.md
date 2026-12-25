# Where others stop (research of 2026-11-17)

Vendor statements are vendor claims, dated. Full notes with URLs: `sources/aws.md`, `sources/tessl.md`,
`sources/replit.md`, `sources/rd-productivity-and-ai.md`.

| Vendor | Furthest point | Runtime guarantees for the built system | Governance | Regulated and sovereign |
|---|---|---|---|---|
| AWS: Kiro (GA 2025-11-17), Transform, Security Agent, AgentCore | Kiro writes requirements, design and tasks and stops at a PR. Transform's mainframe flow deploys microservices to AWS for testing. | None stated for the generated system; resilience depends on the AWS services the generated infrastructure picks. AgentCore hosts agents in sessions without durable execution. | Cedar policies on agents' tool calls | FedRAMP High for the Kiro tool in GovCloud. No self-hosted option. The authorizations cover the tools. |
| Tessl | A checked PR (Software Factory, 2026-11-06). Spec-as-source gave way to a registry of agent skills in 2026. | None; Tessl owns no runtime | Which skills agents may use | SOC 2 for Tessl itself |
| Replit: Agent 4, Missions (2026-11-17) | A hosted app on Replit's Google Cloud projects | No SLA, RTO or RPO published | Workspace roles, model allow-lists, audit logs | SOC 2. BYOC in preview; control plane and models stay with Replit |
| Lovable, Vercel v0 | A hosted app on the vendor's cloud | None published | Approval before publishing (Lovable) | No self-hosting |
| GitHub, Atlassian (Rovo, DX), Linear, Cursor, Factory | A PR | None | None for the built system | None for the built system |
| GitLab, Harness | Pipelines, scans, deployment of what others built | Depend on the target | Pipeline policy | Varies |
| DX, Jellyfish, LinearB | Measurement up to the merged PR; change failure rate is the only production measure | n/a | n/a | n/a |

## The pattern

The coding and measurement vendors stop at the PR. The vendors that reach production state no resilience guarantees
for the system the AI built. No vendor governs the running system against the same policy the build was checked
against.

## Public evidence on AI and delivery

- DORA 2025 and vendor studies report faster coding with flat or worse delivery stability, because review, testing,
  security and deployment absorb the gain (details and sources in `sources/rd-productivity-and-ai.md`).
- Harness's 2025 survey: 45% of deployments involving AI code lead to problems; 72% had at least one production
  incident tied to AI code. Vendor survey.
