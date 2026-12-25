# Salesforce Agentforce: fact-check 2026-10-26

Page: `comparisons/compare-salesforce-agentforce.html`. Competitor facts last researched 2026-07-26.

## Claims on the page

| # | Claim | Status | Correct fact today | Source URL (+date) |
|---|---|---|---|---|
| 1 | Runs only on Salesforce-hosted infrastructure | CURRENT | No customer-hosted option found. Claudeforce (Beta), Slackforce, hosted-MCP rendering bring Agentforce into other clients. | https://www.salesforce.com/blog/dreamforce-2026-announcements/ (2026-09-28) |
| 2 | Compiled by Agent Script into Salesforce metadata, executed by Atlas | CHANGED | "The Salesforce compiler transforms your Agent Script into an Agent Graph"; Atlas executes it. Agent Script now described as open source. | https://architect.salesforce.com/docs/architect/fundamentals/guide/hybrid-reasoning-agentforce-builder-agent-script; https://www.salesforce.com/news/stories/agentforce-job-ready-ai-agents/ (2026-09-11) |
| 3 | Data Cloud is a technical prerequisite | CHANGED (name) | Data Cloud is now Data 360. "Data 360 must be provisioned and enabled for all Agentforce use." | https://www.salesforce.com/ap/data/guide/; https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/explore-data-cloud-and-agentforce |
| 4 | Add-on to Salesforce licenses | CURRENT | Add-ons $125/user/month; Industries $150. | https://www.salesforce.com/agentforce/pricing/ |
| 5 | External systems via Flow and API callouts | CHANGED | MuleSoft Agent Fabric exposes Agentforce agents over A2A and governs MCP traffic; Dreamforce "Superagent" orchestrates third-party A2A agents. | https://docs.mulesoft.com/general/agent-fabric-overview; Dreamforce blog |
| 6 | Reasoning and state stay inside Salesforce | CURRENT | Long-horizon runtime adds memory and durable execution (Pilot; GA Nov 2026 per Dreamforce recap); hosting not stated. | https://www.salesforce.com/blog/long-horizon-agents/ (2026-09-16) |
| 7 | No contractual uptime SLA; "commercially reasonable efforts"; no automatic credits | CURRENT | MSA: "commercially reasonable efforts to make the online Purchased Services available 24 hours a day, 7 days a week"; no service-credit terms. The agreement is now titled "Main Services Agreement". | https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Salesforce_MSA.pdf (file 20260901) |
| 8 | "Roughly 99.9% in practice" | UNVERIFIABLE | No Salesforce source. | — |
| 9 | Trust Layer detects toxicity and bias | CURRENT | Trailhead names toxicity detection; Salesforce EU AI Act guide names "bias detection". | https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer; https://www.salesforce.com/blog/guide-to-eu-ai-act/ (2025-04-28) |
| 10 | Trust Layer masks prompts and responses | WRONG | "Data masking for LLMs is disabled for agents." Masking applies to embedded features (Service Replies). | https://trailhead.salesforce.com/content/learn/modules/llm-data-masking-in-the-einstein-trust-layer/explore-llm-data-masking |
| 11 | Zero-retention gateway; audit trail to Data Cloud | CHANGED (name) | Zero retention and audit trail current; Data 360, which the Trust Layer requires. | Trailhead pages, above |
| 12 | Governance scoped to Salesforce; no EU AI Act classification, deployment gate | CHANGED (partly) | Trust Layer: no EU AI Act classification found; Salesforce tells customers to map systems themselves. MuleSoft Agent Fabric governs agents built on any platform (tool limits, audit trail, Rogue Agent Detection, Agent Kill Switch). | guide-to-eu-ai-act; agent-fabric-overview, above |
| 13 | $0.10/action (20 Flex Credits) or $2/conversation | CURRENT | $500 per 100k credits; voice 30 credits; Conversations not combinable with Flex Credits in one org. | pricing page |
| 14 | "The meter moves with every action or conversation" | CHANGED | Per-user options: unmetered employee add-ons $125–150/user/month; Agentforce User License $5 + credits; Coworker $50; Max Edition from $550 with 2.75M credits. | pricing page |

## New since 2026-07-26

- 2026-09-01 MSA revision; availability wording unchanged.
- 2026-09-11 job-ready agents, long-horizon runtime; Agent Optimizer GA October.
- 2026-09-28 Dreamforce recap: Koa CRM reasoning model on NVIDIA Nemotron (Pilot; Salesforce owns weights); Coworker GA; Claudeforce Beta; Slackforce GA Oct; Superagent orchestration incl. third-party A2A; A/B Experimentation Beta; Voice and Conversation Testing Beta; Custom Scorers API GA; Agent Health Monitoring GA.

## Equivalents

- **Spec-driven:** no spec-driven product. Agent Script combines deterministic logic with prompt instructions (architect guide). Agentforce Vibes Plan mode gives a roadmap; Act mode writes code and Jest tests (https://trailhead.salesforce.com/content/learn/modules/agentforce-vibes-ide-fundamentals/get-started-with-agentforce-vibes-ide). Testing Center tests specify expected subagent, actions, and a natural-language expected response (https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria).
- **Model optimization:** Agent Optimizer "reads thousands of production sessions" and ranks failure patterns; A/B traffic splits (Beta); Koa model (Pilot) (Dreamforce blog). Agent Fabric model proxies support routing and per-caller budgets. No customer-facing fine-tuning or distillation found.
- **Governance:** Trust Layer; Testing Center; Custom Scorers; Health Monitoring; human-approval checkpoints in long-horizon plans; Agent Fabric governance; EU AI Act guidance only (2025-04-28 blog); no customer red-teaming product found.
