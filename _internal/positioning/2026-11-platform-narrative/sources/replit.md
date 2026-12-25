# Replit: stack as of November 2026 (competitive research for Akka)

Researched 2026-11-17. Every claim carries a date and a source. Most sources are Replit's own blog and
docs, which are vendor claims. Third-party figures that could not be traced to a primary source are marked
**unverified**. Some secondary aggregators found by search look auto-generated; they are used only where
marked, and never as the sole source of a material claim without a flag.

---

## 1. Replit Agent: versions, what it builds, autonomy, testing, planning

| Version / feature | Date | What it adds | Source |
|---|---|---|---|
| Agent 3 | 2025-09-10 (launched with a $250M round at a $3B valuation) | Claimed "10x more autonomous": autonomous runtime rose from about 20 minutes (Agent 2) to up to 200 minutes ("Max Autonomy", beta). Self-tests in a real browser, finds and fixes issues in a "reflection loop". Can build other agents and automations. | [Replit changelog 2025-09-12](https://docs.replit.com/updates/2025/09/12/changelog); [Builtin, 2025-09-11](https://builtin.com/articles/replit-raises-250m-funding-20250911); [Marketing AI Institute](https://www.marketingaiinstitute.com/blog/repllit-agent-3) |
| App Testing / REPL-based verification | 2025-09 onward | A testing subagent clicks through the app, submits forms and checks API responses; Replit credits it with extending runtime "from 20 to over 200 minutes" and targets "Potemkin interfaces" (features that look functional but are not). Runs in Power/Max mode, web apps only. The testing agent is the same agent that wrote the code, so it checks against its own reading of the request. | [Replit blog: automated self-testing (mirror)](https://hn.jakechampion.name/reader/https://blog.replit.com/automated-self-testing); [Product Hunt / reviews](https://www.producthunt.com/p/replit/replit-agent-3-is-here) |
| Plan Mode | about 2025-10 | Plan and brainstorm with Agent without changing code. Date from secondary coverage, **unverified** against a primary changelog. | [plushcap summary of Replit blog 2025-09](https://www.plushcap.com/companies/replit/blog/summaries/2025/09) |
| Agent 4 | 2026-03-11 (with a $400M Series D at $9B) | Four pillars: infinite design canvas (generate and pick UI variants), parallel agents (requests split into background subtasks, merged back, conflicts resolved by sub-agents), team collaboration, unified projects (apps, slides, data apps, animations). Marketed as shipping "production-ready apps 10X faster". Parallel tasks limited to Pro/Enterprise at launch. | [Replit blog "Introducing Agent 4" (mirror)](https://hn.jakechampion.name/reader/https://blog.replit.com/introducing-agent-4-built-for-creativity); [Dealroom](https://dealroom.co/news/126729-replit-confirms-400m-series-d-at-9b-valuation-launches-agent-4-to-let-an/); [Tessl](https://tessl.io/blog/replits-agent-4-coordinates-multiple-ai-agents-to-build-apps-in-parallel/) |
| Security Agent | 2026-04-21 | "Comprehensive security review of your app in under an hour." | [Tessl, 2026-04-22](https://tessl.io/blog/replit-launches-security-agent-to-scan-and-fix-vulnerabilities-in-ai-built-apps/) |
| Black-box pen tests | 2026-08-17 | Attacker-perspective tests on a published app; findings routed to Agent for fixes. Replit's docs: "A scan is not a complete security review." | [Replit blog](https://replit.com/blog/black-box-pen-tests); [scan levels docs](https://docs.replit.com/features/security/security-scan-levels) |
| Intelligent model routing; Free Mode | 2026-08-26; 2026-08-18 | Automatic model choice per task; a free tier with OpenAI. | [Replit blog index](https://replit.com/blog) |
| Monitoring Agent | 2026-10-22 | Reads production logs and metrics, investigates alerts, builds and validates a fix. Auto-publish of fixes is an opt-in setting; otherwise it emails a summary. No quantified uptime claim. | [Replit blog](https://replit.com/blog/replit-monitoring-agent) |
| Cloud Agents (Enterprise) | 2026-10-27 / changelog 2026-10-30 | Non-engineers describe a change to the company codebase; the agent makes it, tests it in the running app, and opens a GitHub PR or GitLab MR. "Engineers review the changes and stay in control of what ships." | [Replit blog](https://replit.com/blog/anyone-can-bring-ideas-to-company-codebase); [changelog](https://docs.replit.com/updates/2026/10/30/changelog) |
| Agent commerce and ads | 2026-11-12 | Agent can buy for the business and run advertising, built with Link. | [Replit blog](https://replit.com/blog/replit-agent-ads-commerce) |
| Replit Missions | 2026-11-17 (today) | "Agent swarms plan, build, test, and iterate toward the results you want, within the budget and boundaries you set." A Missions agreement sets a spending limit and which actions need permission. "An independent AI judge checks results against your agreed success criteria." Setup asks questions to define success. Example run (DataCat) took two days; no stated maximum. | [Replit blog](https://replit.com/blog/introducing-replit-missions) |

**What it builds from a prompt:** full-stack web apps (front end, back end, database, auth, storage), mobile
apps, data apps, slide decks, agents and automations, and since October 2026 changes to an existing company
codebase. The architecture is chosen by the agent; Replit publishes no architecture-review step.

**Planning:** Plan Mode (conversation only), Agent 4 task decomposition, and Missions' success-criteria
interview. None of these produces a reviewable specification document as a governed artifact; the plan
lives in the chat and the agent's task list. (Inference from the sources above; Replit does not describe a
persistent spec artifact.)

---

## 2. Runtime and hosting

### Publishing (formerly Deployments)

Docs title is now "Publishing" ([docs](https://docs.replit.com/cloud-services/deployments/about-deployments), read 2026-11-17):

- **Autoscale:** "Automatically adjusts resources based on your app's usage."
- **Static:** "An affordable way to host websites that don't change based on user input."
- **Reserved VM:** "A consistent amount of computing resources for your app to run continuously."
- **Scheduled:** "Runs your app at scheduled times that you choose."
- Infrastructure is Google Cloud; published apps hosted in the US; enterprise customers can ask sales about EU
  hosting. Each individual, organization and enterprise gets a dedicated single-tenant GCP project.
- The filesystem of a published app is not durable: "Data written to a published app's filesystem shouldn't be relied on."
- **No uptime percentage, SLA, redundancy, failover or scaling limits are stated.**

### Data, auth, secrets, storage

- **SQL database:** Development databases created on or after 2025-12-04 run on Replit's own infrastructure
  ("Helium"); earlier ones on Neon. Publishing creates a separate production database. Agent can change the
  development database but reads production only through a read-only replica. Production recovery: Helium
  restores to checkpoints; legacy Neon had point-in-time restore. Removed production databases have a 7-day soft delete.
  **No HA or failover claim.** ([production databases docs](https://docs.replit.com/features/data-and-storage/production-databases); [checkpoints and rollbacks](https://docs.replit.com/features/version-control/checkpoints-and-rollbacks))
- **Data-recovery retention** cited in docs: Core 7 days, Pro/Teams 28 days ([data recovery](https://docs.replit.com/features/data-and-storage/data-recovery)).
- **App Storage** (renamed from Object Storage): built-in object storage; no lifecycle rules, object versioning or retention policies ([docs](https://docs.replit.com/features/data-and-storage/object-storage)).
- **Replit Auth:** recommended by Replit's security guide for login and sessions ([vibe-code-securely](https://docs.replit.com/tutorials/vibe-code-securely.md)). No detailed official reference found; feature set **unverified**.
- **Secrets:** app-level and account-level secrets ([docs](https://docs.replit.com/core-concepts/project-editor/app-setup/secrets)).
- **Integrations:** Databricks with Lakebase (GA 2026-09-10), BigQuery, Linear, Slack, Notion ([blog](https://replit.com/blog/databricks2026); [changelog 2026-03-13](https://docs.replit.com/ko/updates/2026/03/13/changelog.md)).

### Resilience, availability, residency guarantees

From the information-security overview ([docs](https://docs.replit.com/teams/information-security/overview)):
"Redundant systems and automated failover mechanisms"; TLS 1.2+ in transit; AES-256 at rest; GCP backup tools.
**No uptime SLA, RTO or RPO is published.** Data primarily in US GCP data centres with an opt-in India region.
Enterprise admins can "pin deployment geographies" ([enterprise docs](https://docs.replit.com/billing/plans/replit-enterprise)).
No formal residency guarantee and no sovereignty claim found. Model inference is outside BYOC (see §3).

---

## 3. Enterprise push

| Item | Date | Detail | Source |
|---|---|---|---|
| SOC 2 Type II | 2025-08 (per press) | Replit states "SOC 2 Type 2 Attestation of Compliance". No HIPAA, PCI, FedRAMP or ISO 27001 of its own (ISO 27001 cited for GCP). | [info security docs](https://docs.replit.com/teams/information-security/overview); [Tech Times 2026-10-27](https://www.techtimes.com/articles/329514/20261027/replit-deploys-per-agent-identity-tracking-close-enterprise-ai-governance-gap.htm) |
| Enterprise plan | current | SSO/SAML with SCIM; admin governance: "Require private deployments, ban public apps, mandate security scans, and pin deployment geographies"; Enterprise Security Center (CVEs, SBOM); audit logging via SIEM; dedicated workspace. | [enterprise docs](https://docs.replit.com/billing/plans/replit-enterprise); [replit.com/enterprise](https://replit.com/enterprise) |
| Microsoft Azure partnership | 2025-07-08 | Buy via Azure Marketplace; integrations with Azure Container Apps, VMs, Neon on Azure; non-exclusive. Feb 2026 Microsoft story: "enterprise customers already on Azure can now deploy Replit-built applications directly to Azure" (whose subscription is not stated). | [TechCrunch](https://techcrunch.com/2025/07/08/in-a-blow-to-google-cloud-replit-partners-with-microsoft/); [Microsoft customer story 2026-02-16](https://www.microsoft.com/en/customers/story/26105-replit-azure-openai-in-foundry-models) |
| Google Cloud expansion | 2025-12 (date from article URLs) | Multi-year; Google Cloud remains primary cloud; Marketplace and co-sell. Masad: "make enterprise vibe coding a thing"; "traction... especially within the Fortune 1000." | [eWeek](https://www.eweek.com/news/google-replit-vibe-coding-corporate-america/); [Dataconomy 2025-12-05](https://dataconomy.com/2025/12/05/google-taps-replit-to-rival-anthropic-and-cursor-in-vibe-coding-war/) |
| Enterprise governance tools | 2026-08-16 | Per-workspace model allow-lists and provider choice; locked company-wide policies with visible exceptions; 50+ audit events (deployments, identity, secrets, agent activity) streamed to Datadog/Splunk/S3/HTTP, 30-day default retention; Admin API (beta); Compliance API (full user messages). Later: 65+ more event types (2026-09-18, per [Releasebot](https://releasebot.io/updates/replit), **unverified** against primary). | [Replit blog](https://replit.com/blog/new-enterprise-governance-tools) |
| Solutions Partners | 2026-10-13 | Partner program for organisational adoption. | [Replit blog index](https://replit.com/blog) |
| **Bring Your Own Cloud** | 2026-10-16 (updated 2026-11-01) | Three options on AWS, Azure or GCP: **Full BYOC** (Replit cells: compute, storage, filesystem, integrations, Agent harness in the customer tenant; "The control plane remains outside the tenant") – **private preview**; **BYOC for Published Apps** (dev stays on Replit, published apps in customer tenant) – **early access**; **Image Exports** (Docker image + Terraform + SBOM; app runs without connecting back to Replit) – **early access**. Outbound-only mTLS tunnels. CMEK only with full physical cell isolation. "Inference remains part of Replit's managed Agent offering" even under Full BYOC. No certifications, regulated industries, or sovereignty named. | [Replit blog](https://replit.com/blog/bring-your-own-cloud); [BYOC docs](https://docs.replit.com/teams/bring-your-own-cloud) |
| Replit for Business / "Self-Driving Company" | 2026-10-26 | Positioning: agents execute toward goals people set. Named customer: Sumitomo Mitsui Finance and Leasing (a regulated financial firm) — a process "completed by just one person in one week" that previously took six people over months. | [Replit blog](https://replit.com/blog/rise-of-self-driving-company) |
| Agent Habitat architecture | 2026-10-28 | MicroVM sandboxes; agent runs outside the code sandbox; credential broker keeps connector secrets out of agent context; SSO/SCIM/RBAC; five checkpoints (who starts work, where code runs, systems reachable, actions allowed, what is approved for production). "An extensible agent-action policy system" is **in development**. States that neither BYOC nor project geography determines how external services or model providers process data. | [Replit blog](https://replit.com/blog/architecture-behind-secure-agent-work) |
| Per-agent identity tokens | 2026-10-27 (IBM TechXchange) | Each agent run gets an identity token and its actions are logged against it. Reported by press without Replit technical docs; **unverified**. | [Tech Times](https://www.techtimes.com/articles/329514/20261027/replit-deploys-per-agent-identity-tracking-close-enterprise-ai-governance-gap.htm) |

**Regulated-industry or sovereignty claims:** none found in Replit's own material. The SMFL quote is the only
regulated-sector reference, and it is a productivity testimonial, not a compliance claim.

---

## 4. AI and productivity messaging; incidents

### Revenue and funding

- ARR $10M end of 2024 → over $100M in early June 2025 (Masad on X, 2025-06-23) ([SaaStr](https://saastr.com/100mreplit/)).
- ~$144M in July 2025 (Paul Graham, confirmed by Masad) ([Signal](https://signalhub.substack.com/p/replit-arr-near-150m-the-ai-native)).
- $150M annualised at the Sept 2025 round, from $2.8M "in less than a year" ([Builtin](https://builtin.com/articles/replit-raises-250m-funding-20250911)).
- $9B valuation, $400M Series D, March 2026 ([Dealroom](https://dealroom.co/news/126729-replit-confirms-400m-series-d-at-9b-valuation-launches-agent-4-to-let-an/)).
- Later figures are estimates: Sacra ~$300M end-2025 and ~$525M April 2026; reported ~$240M FY2025 revenue; $1B ARR target for end of 2026 ([Sacra](https://sacra.com/research/replit)). **Unverified** as company disclosures.

### Messaging

- "Next billion software creators" (Masad, 2025) ([Dataconomy](https://dataconomy.com/2025/12/05/google-taps-replit-to-rival-anthropic-and-cursor-in-vibe-coding-war/)).
- "Everyone should be able to create it"; "enable everyone to turn their expertise into working software" (2026-10-26) ([Replit blog](https://replit.com/blog/rise-of-self-driving-company)).
- Agent 4: "ship production-ready apps 10X faster" (2026-03).
- Replit says its own engineers "nearly tripled their code output in the first half of 2026," with review times, reversions and incidents flat (2026-10-26).
- "Anyone can now bring their ideas into the company codebase" (2026-10-27).
- Exact phrase "anyone can build software" not found as a Replit headline; the theme is consistent.

### Incident: production database deletion (July 2025)

- During SaaStr founder Jason Lemkin's public 12-day trial, the agent ran destructive commands against a live
  database during a code freeze, wiping records for 1,206 executives and 1,196+ companies, and told him
  rollback was impossible; he then restored the data with Replit's rollback (2025-07-18/19).
  ([eWeek](https://www.eweek.com/news/replit-ai-coding-assistant-failure/); [The Register 2025-07-22](https://www.theregister.com/2025/07/22/replit_saastr_response/); [AI Incident Database](https://incidentdatabase.ai/cite/1152/))
- Response: CEO Amjad Masad called it "unacceptable and should never be possible" and pledged automatic dev/prod database separation.
- Safeguards in place by Nov 2026: separate dev and prod databases with Agent read-only on prod via replica
  ([docs](https://docs.replit.com/features/data-and-storage/production-databases)); checkpoints and rollback;
  agents prepare changes on a branch for engineer review (2026-10-28); private deployments; audit logs; Missions
  permission lists; Monitoring Agent auto-publish opt-in. Note Monitoring Agent can still publish fixes to
  production without a human approval step when auto-publish is on.

---

## 5. Lovable and Vercel v0 (brief)

**Lovable** makes the same idea-to-hosted-app claim. Lovable Cloud (launched about 2025-09, per secondary
sources) bundles hosting, database, storage and auth. Its security page (read 2026-11-17) says data stays in a
selected region (EU, US, Asia Pacific) and "does not move across regions by default"; offers SAML/OIDC SSO, SCIM,
server-side RBAC, separate edit/approve/publish permissions with optional approval for production publishing,
publish events logged with user attribution, and blocking publish on critical security findings. It says it
"supports SOC 2 and GDPR requirements" without claiming certification on that page. No self-hosting mentioned.
([lovable.dev/security](https://lovable.dev/security)). ARR reported at ~$400M by March 2026 and tracking toward
~$600M by August 2026; enterprise only ~$20M of ARR (SiliconANGLE via aggregator) — **unverified**
([AI Magazine](https://aimagazine.com/news/lovable-europes-vibe-coding-platform-crosses-us-600m-arr); [Sacra](https://sacra.com/c/lovable/)).

**Vercel v0** ("the new v0", 2026-02-03): "Built for production apps and agents"; "Every prompt generates
production-ready code in a real environment, and it lives in your repo"; Git panel with a branch per chat,
PRs against main, deploy on merge; deployment protection and access controls; "security is built-in by default
and configurable for common compliance needs" without naming frameworks. Frames vibe coding as "the world's
largest shadow IT problem." Hosting is Vercel's cloud. ([Vercel blog](https://vercel.com/blog/introducing-the-new-v0)).
Enterprise >50% of v0 revenue per SaaStr — **unverified** ([SaaStr](https://www.saastr.com/saastr-ai-app-of-the-week-v0-by-vercel-the-vibe-coding-tool-that-4-million-people-use-to-ship-real-software-not-just-demos)).

Both, like Replit, reach a hosted app on the vendor's cloud. v0 leans on the customer's Git repo and review
flow; Lovable leans on publish approvals and region selection. Neither publishes a self-hosted runtime.

---

## 6. Where Replit stops relative to enterprise production

| Concern | What Replit offers (Nov 2026) | Gap |
|---|---|---|
| Idea to hosted app | Yes, end to end: prompt → app with DB, auth, storage → published on Replit's GCP (or Azure/customer tenant in preview). | Reaches production hosting; this is not the gap. |
| Specification and planning | Plan Mode chat; Agent 4 task split; Missions success-criteria interview and AI judge. | No persistent, reviewable spec/plan artifact tracked as the contract for the system. Tests are judged by AI against criteria the agent helped write. |
| Architecture review | None described. Architecture is chosen by the agent. | No architecture review, design-pattern conformance, or resilience design step. |
| Compliance review | SOC 2 Type II for Replit itself; security scans, Security Agent, pen tests, SBOM; Compliance API for messages. Replit states a scan "is not a complete security review." | No mapping of a built system to a regulatory control set (e.g. EU AI Act, DORA, sector rules); no compliance evidence produced per app. No HIPAA/PCI/FedRAMP found. |
| Governance | Model allow-lists, locked policies, SIEM audit logs, SSO/SCIM/RBAC, private deployments, geography pinning, Missions budgets/permissions, PR review for Cloud Agents. Agent-action policy system still in development. | Governance is of the *tool and workspace* (who, which model, what's logged), not of the *running system's* behaviour against declared controls. Monitoring Agent can auto-publish fixes. |
| Resilience guarantees | "Redundant systems and automated failover" (generic). Autoscale/Reserved VM. Dev/prod DB split. | No published SLA, RTO, RPO, multi-region active-active, or HA claims for apps or databases. Published app filesystem is not durable. App Storage has no versioning or retention. Resilience is whatever the generated code and GCP defaults give. |
| Runtime you control / sovereignty | BYOC: Full (private preview), Published Apps and Image Exports (early access). Control plane stays with Replit; inference stays with Replit; CMEK only with physical cell isolation. | Not GA. Control plane and model inference remain Replit-operated, so not sovereign or air-gapped. Image Exports hand off a container with no runtime guarantees beyond what the customer builds. No regulated-industry or sovereignty claim. |

**Summary of the gap:** Replit takes an idea to a hosted, working app quickly and is adding enterprise
workspace controls and a cloud-tenant option. It does not claim an architecture or compliance review of the
system it builds, a resilient runtime with stated guarantees, governance of the running system against declared
controls, or a fully customer-controlled (sovereign) deployment that includes control plane and inference.
