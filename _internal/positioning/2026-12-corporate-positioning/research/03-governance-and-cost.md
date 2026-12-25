# Governance, risk, security and cost vendors: positioning read, December 2026

Research for the corporate positioning review. Covers the Verify scope (AI governance, risk and security) and the Optimize scope (AI cost, routing, gateways and model optimization). Prior research is updated here, not repeated.

## Method and limits

- Fetch date for every vendor page read directly: 2026-12-10.
- WebFetch returned a small-model summary of each page, not the raw text. Headlines and subheads marked "quoted" come from that summary. Check each one against the live page before it appears in copy.
- Pages that could not be read are marked in each entry and listed under "Not verified" at the end.
- Vendor claims are reported as the vendor makes them. Analyst opinion is marked as such.
- Items carried from the 2026-10 study (`_internal/product-pages-study-2026-10-data/competitors-point-solutions.md`) are marked "carried". They were not re-fetched.

## Governance, risk and security vendors

### IBM watsonx.governance
- Source: https://www.ibm.com/products/watsonx-governance (fetched 2026-12-10)
- Category: AI governance platform.
- Hero (quoted): "IBM watsonx.governance". Subhead (quoted): "Govern any AI, anywhere, with trusted enterprise assurance at scale."
- Audience: "AI, Risk, and Security managers and executives". The IDC item addresses "finance, risk and audit teams". No CISO, CRO or CAIO is named.
- Page anatomy in order: Overview ("Scale AI with confidence"), Features ("AI governance, reimagined"), Use cases ("Govern AI across workflows"), Specifications ("Tap into a wide range of governance frameworks"), Integrations, Case studies, Resources, Pricing.
- Proof: analyst recognition, case studies, IDC research.
- AI built elsewhere: yes. The page says "Govern any AI, anywhere" and lists integrations with Amazon Bedrock AgentCore and Microsoft Foundry.
- Regulations: EU AI Act, NIST AI RMF, ISO 42001, and a "Regulatory compliance" use case.
- Runtime: "Continuous monitoring" and "Policy enforcement" are named. The page does not describe enforcement at runtime.
- Evidence: "end-to-end traceability for reporting and accountability". The page does not describe audit-grade evidence.

### ServiceNow AI Control Tower (now "Super Intelligence Control Tower" in trade coverage)
- Source: https://www.servicenow.com/products/ai-control-tower.html returned HTTP 403. Not fetched. Trade coverage via search, 2026-12-10: https://theregister.com/2026/05/05/servicenow_clears_agents_for_landing/ and https://www.infoworld.com/article/4235886/ . ServiceNow product page in an alternate locale: https://www.servicenow.com/au/products/ai-control-tower.html (search result only).
- Hero: not verified. The Knowledge 2026 release line recorded in `_internal/positioning/2026-12-what-akka-enables/research-market-positioning.md` reads "ServiceNow turns enterprise AI chaos into control with the platform for governed, autonomous work" (dated 2026-05-05 in that file). Carried from that file, not re-verified.
- Scope per trade coverage (search snippets, not fetched): discovery, observation, governance, security and measurement. The Veza acquisition adds identity governance for hyperscaler AI environments.
- AI built elsewhere: the April 2026 ServiceNow blog says the Amazon Bedrock AgentCore integration gives visibility into agents on that platform. A community post asks whether policies are unified across native and third-party agents. No authoritative answer was found.
- Runtime: a ServiceNow editorial says the tower enforces least privilege so agents act only inside granted permissions.
- Evidence: audit trails are named in the April 2026 blog. Not verified further.

### Credo AI
- Source: https://www.credo.ai/ (fetched 2026-12-10)
- Category: AI governance. The page says Credo AI "created the AI governance category, and is defining it for the agentic era" (vendor claim).
- Hero (quoted): "AI Governance, Built for the Agentic Era". Subhead opens: "Credo AI created the AI governance category, and is defining it for the agentic era."
- Audience: enterprises. Insurance, financial services, federal agencies and healthcare are named as sectors.
- Page anatomy in order: "We Made the List!", "The Challenge", "The Standard for Trusted AI", "One Platform to Govern Every AI Entity", the three modules (AI Registry, Risk Intelligence, Policy Engine), "Why Credo AI", recognition, "The Agentic Enterprise Runs on Governed AI".
- The challenge section uses the vendor's own survey: 4% of enterprises govern their AI against 60% scaling it (vendor survey, cited as its 2026 report; not verified). The page also says EU AI Act compliance can be reached "at least 10x faster" (customer quote).
- AI built elsewhere: shadow AI detection and agent discovery are named.
- Regulations: EU AI Act, NIST AI RMF, ISO 42001, OMB M-25, Colorado ADMT, NAIC AI, SOC 2.
- Runtime: the subhead says the platform helps "enforce policy". The page describes runtime monitoring, drift detection and alerts through connected observability tools. It does not say whether it blocks an action.
- Evidence: audit trails, evidence recording, "audit-ready" outputs.

### Holistic AI
- Source: https://www.holisticai.com/ (fetched 2026-12-10)
- Hero (quoted): "Govern AI across your enterprise." Subhead opens: "Discover every model, agent, and application."
- Audience: enterprises. Security, Legal and Boards are named as needing compliance proof. Auditors and regulators are referenced.
- Page anatomy in order: The challenge, "Most enterprise AI runs outside governance", Solution, AI discovery and inventory, AI risk management, AI policy enforcement and compliance, "AI that governs AI", Guardian Agents ("real-time oversight for autonomous AI"), insights, "Why AI Governance Matters", The Holistic AI Approach, Why Choose Holistic AI, "Clarity, Safety, and Control", "Scalable Governance for Every Stage", "Business Value and Optimization".
- Regulations: EU AI Act, NIST AI RMF, ISO/IEC 42001.
- Pre-release: red teaming and 40+ bias, hallucination, privacy and robustness tests before launch. Deployment gates apply.
- Runtime: production drift monitoring. Guardian Agents "block, redirect, or escalate actions" (vendor claim).
- Evidence: "Audit-ready evidence is collected automatically", linked to governance frameworks, with a full audit trail.

### OneTrust AI governance
- Source: https://www.onetrust.com/products/ai-governance/ (fetched 2026-12-10)
- Hero (quoted): "Ship AI Faster With Risk Control Where AI Runs". Subhead, truncated in the summary: "OneTrust AI Governance is an independent layer across platforms that helps organizations move policy-aligned AI from idea to".
- Audience: people who set AI policy, build or buy AI, and oversee risk. Security leaders, auditors, regulators and the board appear in proof sections.
- Page anatomy in order: "How OneTrust AI Governance Works Across the AI Lifecycle", "Manage AI Risk", "Observe AI at Runtime", "Control AI Actions and Use", "Prove Governance in Production", proven results, partners, responsible AI, FAQ.
- The four lifecycle headings are the closest published parallel to the Verify commercial's sequence (define, enforce, prove).
- Regulations: EU AI Act, NIST AI RMF, ISO 42001.
- Runtime: guardrails that "block, redact, or route" AI actions, PII detection in prompts and outputs, production monitoring. Pre-release work is described as risk tiering, approval gates and validation "during build". Pre-release testing is not detailed.
- Evidence: audit-ready evidence generated from "assessments, approvals, attestations, policies, telemetry, and enforcement actions", with policy history and exception tracking.

### Fiddler AI
- Source: https://www.fiddler.ai/ (fetched 2026-12-10)
- Hero (quoted): "The Control Plane for Enterprise AI Agents". Subhead (quoted): "Monitoring and evals, enforcement, and governance across the lifecycle and in one system."
- Audience: software and AI engineers, data scientists, platform and DevOps teams, security and compliance teams. Financial services, healthcare, insurance and government are highlighted.
- Page anatomy in order: "Trusted by Industry Leaders and Developers", "Building Trust with AI Builders and Guardians", "Your Mission Control View Of Every Agent", "No Runaway Token Costs", "The Only Inline Enforcement At The Agent's Request and Response Path" (quoted), "Auditable Governance", "Visibility, Context, and Control", FAQ.
- The page puts token cost, inline enforcement and audit on one page. This is the closest published example of governance and cost sold together (see synthesis).
- AI built elsewhere: first-party, third-party and coding agents are named. The page names Azure OpenAI, Amazon Bedrock, LangGraph and "100+ other providers" (vendor claims).
- Runtime: guardrails enforce policy inline on the request and response path "in under 80ms" (vendor figure). The page contrasts this with tools that flag issues after the fact. "The only" claim is the vendor's.
- Evidence: "every enforcement decision is recorded with who triggered it and what happened". A living inventory of connected agents is kept. No independent certification is cited.

### Arthur
- Source: https://www.arthur.ai/ (fetched 2026-12-10)
- Hero (quoted): "Secure and Govern Every Agent". Subhead opens: "Arthur's discovery capabilities find every agent running on endpoints, cloud, private data centers..."
- Audience: named per section, a pattern unique among pages read: "Detection and runtime security (CISO & Security)", "Prove control, on demand (Governance, Audit & Compliance)", "Ship reliable AI you can trust (CAIOs, Product Builders, Engineering Leaders)".
- Page anatomy in order: hero, "A centralized view to oversee every AI initiative in the enterprise", the three role sections, "See every agent. Understand how it works." (Arthur Governance), "Live in minutes. Watching around the clock." (Arthur Runtime Security), "Token costs, back under control." (Cost control), customer stories.
- AI built elsewhere: discovery covers agents on endpoints, cloud and private data centers. The scanner graphic names Bedrock, Vertex and Foundry agents.
- Runtime: guardrails and security policies "for real-time protection". The demo shows a prompt injection "Blocked". Behavioral analytics are described as monitoring and alerting.
- Evidence: "full audit logs and lineage", "continuous risk assessment behind each policy decision", step-level traces of reasoning, tool calls and retrieval.
- Regulations: not named on the page read.

### Zenity
- Source: https://www.zenity.io/ (fetched 2026-12-10)
- Hero (quoted): "Secure AI Agents Everywhere". Subhead opens: "Zenity secures long-horizon AI agents at the decision, the exact point where context and intent come together". Subhead continues in the summary "to create the highest risk."
- Audience: "forward-looking security leaders", and the business teams whose employees build agents.
- Page anatomy in order: hero, "By the Time Anyone Notices, the Agent Already Decided", "The Platform Behind the Decision" (Surface, Enforce, Protect), "Context Answers What, Intent Answers Why", "What Changes When the Decision Gets Watched", "Modern Defense in Depth, Reimagined for AI Agents", research, contact.
- AI built elsewhere: SaaS applications and "home-grown agentic platforms" are named.
- Runtime: the page says it can "stop harmful actions before they land".
- Evidence: audit logs, audit trails and compliance evidence are not mentioned. The page names visibility, threat signals and incident response context.

### Noma Security
- Source: https://noma.security/ (fetched 2026-12-10)
- Hero (quoted): "Secure AI. Control your agents." Subhead (quoted): "The Agent Security & Governance Platform that helps enterprise security teams enable agent adoption without losing control."
- Audience: enterprise security teams.
- Page anatomy in order: "Agent governance happens at runtime." (quoted), "Context on every agent action", "One control plane for every risk", "Governance that scales with infrastructure", "Coverage for every agent environment", "Control agent behavior at runtime", "Decide what every agent is allowed to do", analyst recognition, "Open Enforcement", "TAKE CONTROL TODAY".
- AI built elsewhere: "Noma for SaaS Agents" and "Noma for Endpoint AI Agents".
- Runtime: stops destructive actions, steers the agent, alerts a human, masks data, or triggers a killswitch.
- Evidence: not mentioned on the page read.

### Lakera (Check Point)
- Source: https://www.lakera.ai/ (fetched 2026-12-10)
- Hero (quoted): "The leading security platform to secure your AI future". Subhead (quoted): "Stay ahead of emerging threats while accelerating GenAI, agents, and MCPs for enterprise teams."
- Ownership: the page does not state it. Check Point is inferred from the logo file name, the footer copyright and the footer links. Inferred, not confirmed.
- Audience: enterprise teams, "from Fortune 500 companies to startups".
- Runtime: real-time threat detection, prompt attack prevention, data leakage protection, sub-50 ms latency, central policy control.
- Evidence: "1M+ hackers", "100+ languages", "0.01% production false positive rate" (customer testimonial), Gartner TRiSM recognition.

### Cisco AI Defense
- Source: https://www.cisco.com/site/us/en/products/security/ai-defense/index.html (fetched 2026-12-10)
- Hero (quoted): "Cisco AI Defense". Subhead (quoted): "Comprehensive security for the AI era".
- Audience: enterprises. AI builders are addressed through Explorer Edition and reference architectures.
- Page anatomy in order: "Companies must contend with complex AI risks in a multi-cloud, multi-model world", "Comprehensive AI security to keep your enterprise safe and secure", AI red teaming CTA, "The essential components for comprehensive AI security", "Introducing Hybrid Mesh Firewall", "Cisco is shaping AI security standards", the State of AI Security report, "Purpose-built to secure AI", "The enterprise choice for AI security".
- AI built elsewhere: third-party AI applications used across the organization, governed through AI Access.
- Runtime: AI Runtime Protection uses guardrails "embedded in the network" to block attacks and harmful responses, without agents or libraries.
- Pre-release: AI Model and Application Validation performs algorithmic red teaming. Explorer Edition red-teams applications before rollout.
- Regulations: none named. NIST, MITRE ATLAS and the OWASP LLM Top 10 are cited.
- Evidence: no audit-grade evidence is described. An annual report and an assessment are named without contents.

### Microsoft Agent 365 and Microsoft Entra Agent ID
- Direct fetch of https://www.microsoft.com/en-us/security/business/ai-agent-security returned HTTP 404. Not fetched.
- Search, 2026-12-10: https://techcommunity.microsoft.com/blog/agent-365-blog/agent365-the-identity-first-control-plane-for-scalable-ai-agents/4519921 and https://www.microsoft.com/en-us/microsoft-agent-365 (search result title "Stay in control as agents become part of everyday work"; not fetched).
- Positioning per search snippets: Agent 365 is a control plane for governing agents. Entra Agent ID is the identity layer, described by Microsoft as "the identity foundation, Zero Trust policy engine, and enforcer of least privilege access for Agent 365".
- AI built elsewhere (search snippets, preview labels noted by the sources): third-party platforms including Salesforce Agentforce, Amazon AgentCore, Google Vertex AI, Databricks and Snowflake. Local agents found by Defender, including GitHub Copilot CLI and Claude Code, are in preview.
- Hero, runtime and evidence language: not verified.
- Purview is not fetched in this pass.

### AWS Bedrock AgentCore (and AgentCore Policy)
- Source: https://aws.amazon.com/bedrock/agentcore/ (fetched 2026-12-10)
- Hero (quoted): "Amazon Bedrock AgentCore". Subhead (quoted): "The platform for production AI agents. Any framework. Any model. Secure at scale."
- Page anatomy in order: "One platform to build, connect and optimize agents", "Ship fast. Evolve on your terms.", "Connect across your stack. Control every call.", "Debug faster. Optimize smarter.", "Built on AWS. Secure from day one.", customer stories (Cox Automotive, Druva, Thomson Reuters), "Why developers build on AgentCore".
- AgentCore Policy is not named on this page. Its enforcement mechanism, its language and any audit claim are not verified. A separate AgentCore Policy page was not fetched.
- The page says "security controls are enforced at the platform layer with access policies verified by automated reasoning" (generic, not tied to a product).
- Regulation language is "alignment with numerous AWS compliance programs". No audit evidence claim.

### Google Cloud Model Armor and Agent Gateway
- Source: https://cloud.google.com/security/products/model-armor (fetched 2026-12-10, summary truncated; no verbatim headline).
- Search, 2026-12-10: https://docs.cloud.google.com/model-armor/model-armor-agent-gateway-integration and https://cloud.google.com/blog/products/identity-security/introducing-agent-gateway-isv-ecosystem-for-security-and-governance (May 2026 per search summary).
- Mechanism (docs): the gateway sends prompts and responses to Model Armor, which checks them against templates. The gateway allows or blocks. Templates can redact or block content. Targets: prompt injection, jailbreaks, sensitive data leakage, harmful output.
- Limits in docs: inline ingress protection works only for agents built with ADK. Model Armor and related services must be in the same region.
- Wider 2026 claims: an Agent Security dashboard covering discovery, vulnerability scanning and runtime threat detection (preview). An ISV ecosystem for Agent Gateway with Palo Alto Networks (Prisma AIRS), Thales, Exabeam and Saviynt.

### Galileo (carried)
- Carried from the 2026-10 study, not re-fetched. Hero: "Don't just monitor AI failures. Stop them." Subhead: "Galileo is the AI observability and eval engineering platform where offline evals become production guardrails." Source: https://galileo.ai/ as cited in the study.

### Patronus AI
- Source: https://www.patronus.ai/ (fetched 2026-12-10)
- Hero (quoted): "A behavioral research lab for AI". Subhead (quoted): "We study where models fail and how to improve them."
- Page anatomy: "Behavioral alignment is the next frontier of AI", "Agents learn judgment on the job", "We build worlds for agents to practice", "We study what agents do", "Research comes first", research listings, careers.
- Evaluation type: offline. No runtime enforcement is described. No audience is named. No outcome metrics are shown.
- The homepage now positions the company as a research lab. The 2026-10 study does not record Patronus, so no earlier comparison is possible here.

### Guardrails AI
- Source: https://www.guardrailsai.com/ returned HTTP 404. Not verified.

### Protect AI
- Not fetched in this pass. The 2026-10 study does not record it either. Its ownership change to Palo Alto Networks is not verified here.

## AI cost, routing and gateway vendors

### Portkey, now Prisma AIRS AI Gateway (Palo Alto Networks)
- Source: https://portkey.ai/ (fetched 2026-12-10)
- Hero (quoted): "Portkey is now PRISMA AIRS AI Gateway". Subhead (quoted): "Observe, govern, and secure every AI interaction across your enterprise. Now generally available."
- Audience: AI teams and GenAI builders. Enterprises and developers.
- Page anatomy in order: "Production Stack for Gen AI Builders", "Introducing the AI Gateway Pattern", "End-to-end LLM Orchestration", "Secure access to MCP tools", "Integrate in a minute", "A reliable source of truth for LLM pricing", "Take the driver's seat with AI Governance", recognition, customers, resources.
- Cost framing: "Cut costs, not corners" and an "annual cost optimization" claim. Security and governance dominate the hero, the MCP section and the PII redaction feature.
- Ownership: the banner and the CTAs point to paloaltonetworks.com.
- Gateway on a separate page (https://www.paloaltonetworks.com/ai-security/ai-gateway, carried from the 2026-10 study): hero "The AI Control Plane for the Enterprise"; subhead "Discover, govern, and secure your AI with the Prisma AIRS AI Gateway". Not re-fetched.

### Kong AI Gateway
- Source: https://konghq.com/products/kong-ai-gateway (fetched 2026-12-10)
- Hero (quoted): "Govern all AI traffic with one gateway." Subhead (quoted): "Govern LLM, MCP, and agent-to-agent (A2A) traffic with the same Kong AI Gateway."
- Audience: none named in the body. Navigation has "For AI Teams".
- Page anatomy in order: "Fragmented API & AI traffic", "APIs. LLMs. Agents. One platform for API and AI traffic.", "Build agents faster. Optimize token spend. Mitigate AI risks.", Gartner Leader, product demo, routing, "Secure your AI with layered guardrails", "Cut AI costs without cutting corners", "Enforce advanced LLM policies", MCP, multi-agent governance, quotas, L7 observability for cost, FAQ.
- Cost: token quotas by user, model and time. Showback and chargeback. Semantic caching and routing. No savings figures.
- Governance: audit trails tied to caller identity. Centralized authentication and authorization for A2A traffic.
- Guardrails: PII sanitization, semantic prompt guards, prompt and content guardrails for LLM traffic.
- Scope: gateway traffic only. The page does not describe the agent's state, its tools or its build-time spend.

### Cloudflare AI Gateway
- Source: https://www.cloudflare.com/ai-gateway/ returned HTTP 404. Not verified.

### LiteLLM
- Source: https://www.litellm.ai/ (fetched 2026-12-10)
- Hero (quoted): "The AI Gateway for platform teams". Subhead (quoted): "Put your full AI stack behind one key."
- Audience: platform teams. Developers are also named.
- Cost: spend tracking per key, user, team, org, tool, agent and MCP. Chargeback attribution. Hard budgets per key, team, org and model, with requests stopped at the cap. A customer testimonial (AT&T) credits LiteLLM with cutting some coding costs "by up to 56%". This is a customer's self-reported claim.
- Guardrails: PII masking, prompt-injection protection, secret detection. Integrations named: Presidio and Lakera.

### OpenRouter
- Source: https://openrouter.ai/ (fetched 2026-12-10)
- Hero (quoted): "OpenRouter". Subhead (quoted, first sentence): "One API for text, image, video, and audio models."
- Audience: companies (Enterprise page), researchers and journalists (Data page), coding agents (Skills and Ori).
- Cost: pay-as-you-go with no markup on provider prices. Free models rate-limited. Automatic fallbacks, without figures.
- Governance: not a theme on the page read. EU in-region routing is stated.

### Martian
- Source: https://withmartian.com/ (fetched 2026-12-10)
- Hero (quoted): "Understanding Intelligence". Subhead (quoted): "We're a team of researchers who've left the big labs to focus on understanding machine intelligence."
- The homepage makes no cost or routing claim and gives no figures. It does not present a product on the page read.

### Not Diamond
- Source: https://www.notdiamond.ai/ (fetched 2026-12-10)
- Hero (quoted): "Not Diamond is the world's most powerful intelligent model router for coding agents." Subhead (quoted): "We help engineering teams achieve frontier quality at a fraction of the price."
- Audience: engineering teams and "the most sophisticated AI teams".
- Page anatomy in order: "FOR DEVELOPERS AT THE FRONTIER", "SOLVING THE AGENT COST PROBLEM", "INTELLIGENT MODEL ROUTING", "SEAMLESS INTEGRATION", "DESIGNED FOR PRODUCTION-GRADE WORKLOADS", "How much could you save?", "Frontier quality at a fraction of the price".
- Stated figures: accuracy gains of 5% or more, cost savings of 50% or more, 2x faster dev cycles.
- Savings calculator, with stated inputs: 1,000 engineers at $300 a month. Spend falls from $4.8M to $3.6M a year, an estimated $1.2M (25%), "modeled at equivalent output quality". The model is the vendor's.
- Build-time: the product is sold to coding-agent spend.

### Together AI
- Source: https://www.together.ai/ (fetched 2026-12-10)
- Hero (quoted): "Build what's next on the AI Native Cloud". Subhead (quoted): "Full-stack AI platform, powered by cutting-edge research."
- Audience: AI-native companies.
- Figures on the page: batch inference to 30 billion tokens per model; a 99% uptime SLA on provisioned throughput; preemptible compute at 50% of on-demand rate (blog teaser); Together Link "over 50% lower model spend" (blog teaser, with no method).
- Customer figures: Decagon, "6x cost reduction per turn versus gpt-5 mini"; Vercept, "11x faster inference". Vendor-published case studies.
- Post-training (SFT and RL on open models) is named. No figures for training outcomes.

### Databricks Unity Gateway (AI Gateway)
- Source: https://www.databricks.com/product/ai-gateway (fetched 2026-12-10)
- Hero (quoted): "Lower AI costs without losing productivity". Subhead (quoted): "Control AI costs and security while giving developers the best AI for every task".
- Audience: "engineering and platform teams that need to govern AI adoption at scale" (FAQ).
- Page anatomy in order: Benefits, smart routing, "How does Unity Gateway reduce coding agent costs?", "AI cost, security and observability in one platform", "Manage your entire AI estate on one gateway", usage-based pricing, "Build governed AI with Databricks", FAQ.
- Reduction, stated as percentages with no methodology or baseline: lower-cost models "about 50%+", smart routing "about 30%", spend controls "about 10%", context optimization "about 10%".
- Visibility: spend tracking, attribution, budgets, live spend.
- Governance: access policies and guardrails across models, agents, MCP servers and tools. PII and PHI filtering. Audit logging of prompts, responses, tool activity and policy decisions.
- Build-time: the page names coding-agent cost as a section.

### Vantage
- Source: https://www.vantage.sh/ (fetched 2026-12-10)
- Hero (quoted): "Understand every dollar across AI, Cloud and SaaS". Subhead (quoted): "Understand, allocate, and optimize every dollar of cloud, AI, and SaaS spend - all in one place."
- Audience: FinOps and engineering teams. Navigation lists developers, finance, management and MSPs.
- Page anatomy in order: "The best FinOps teams choose Vantage", "Reduce costs, then build efficiency into your DNA", "Find immediate savings", "Eliminate cost overruns", "Build a FinOps culture", "Loved by Engineering Teams", AI-enabled FinOps, Kubernetes efficiency, FinOps as code, "A FinOps platform built for the era of AI", "Interact with your cost data via LLMs".
- AI spend: "Track AI spend", LLM token allocation, OpenAI and Anthropic integrations.
- Reduction: explicit ("Reduce costs", "Find immediate savings"). No quantified figure.

### CloudZero
- Source: https://www.cloudzero.com/ (fetched 2026-12-10)
- Hero (quoted): "Every AI dollar. Every outcome. Connected." Subhead (quoted): "Unify AI spend and business context to understand the ROI of all your AI investments."
- Category: "CloudZero is the AI ROI Company" (section heading, quoted).
- Audience: CFOs, FP&A and controllers are the lead audience. Engineering leaders and platform teams follow.
- Page anatomy in order: "Allocation / Value / Optimization", "Connected to the systems that power your business", "CloudZero delivers the financial control plane for AI", "AI outcome attribution / Multi-dimensional allocation / Real-time spend", "From raw spend to real answers", three finance-facing lines ("Find what drives costs." "Make costs board-ready." "Stop spend anomalies fast."), FAQ.
- AI spend: named providers Anthropic, OpenAI and Gemini. Per-model, per-prompt and per-AI-call cost. Coding agents named: Cursor, Claude Code and GitHub Copilot. This is the build-time spend case.
- Reduction: visibility and attribution. "Optimizing AI spend" is mentioned without a figure.

### Finout
- Source: https://www.finout.io/ (fetched 2026-12-10)
- Hero (quoted): "FinOps platform for the agentic era". Subhead, truncated: "The FinOps platform for cloud and AI spend, with Agents that find the savings and act on them".
- Section heading (quoted): "Every AI dollar. Visible, allocated, controlled."
- Audience: FinOps teams. Finance, engineering and executives appear in testimonials.
- Page anatomy in order: hero, "The best FinOps teams run on Finout", "Turn cloud and AI spend into a growth lever", "Meet the Agents (Detection, Investigation, Orchestration)", "Every AI dollar. Visible, allocated, controlled.", success stories, "How AI-first companies keep AI spend in check", enterprise security, FAQ.
- AI spend: connects to OpenAI and Anthropic APIs. Breaks usage down by model, endpoint and token count. Cost per token and per request.
- Reduction: the agents "find the savings and act on them" (vendor claim). No quantified figure.

### Datadog LLM Observability
- Source: https://www.datadoghq.com/product/llm-observability/ (fetched 2026-12-10)
- Hero (quoted): "Ship AI agents faster, with confidence". Subhead (quoted): "Evaluate, improve, and trace your AI agents with offline experimentation and production observability in one platform."
- Audience: AI engineers, data scientists, SRE and DevOps engineers, engineering leadership.
- Page anatomy in order: monitoring at scale, one trace from backend to end-user, "Bring every team together in one platform", "Ship improvements backed by evidence", "Turn evaluation into a repeatable system", "Prove ROI while reducing production risk", pricing, FAQ.
- Cost views: token usage, latency and cost, with comparisons across releases. Pricing is based on LLM spans.
- Reduction: only in a customer testimonial ("40% lower token usage per task").

### Fireworks AI, OpenPipe (CoreWeave Forge and Model Distillation), Predibase (Rubrik)
- Carried from the 2026-10 study, not re-fetched: Fireworks ("Intelligence is power. Own yours."; "Pay less per finished task", without defining a finished task). OpenPipe, now CoreWeave Forge and Model Distillation ("Train a smaller model for the task you already run in production..."; "move traffic when the results meet your quality bar").
- Predibase: search result only, 2026-12-10. Rubrik announced its acquisition of Predibase on 2025-06-25 (https://techcrunch.com/2025/06/25/rubrik-acquires-predibase-to-accelerate-adoption-of-ai-agents/). Price is not disclosed. Predibase fine-tunes and serves open models. The 2026 closing status was not found.

## Synthesis

### What executives in risk and finance are hearing

Words recurring across the governance pages read:
- "control": "The Control Plane for Enterprise AI Agents" (Fiddler), "Secure AI. Control your agents." (Noma), "AI Control Plane for the Enterprise" (Prisma AIRS), "CloudZero delivers the financial control plane for AI".
- "govern" and "every agent": "Secure and Govern Every Agent" (Arthur), "Govern AI across your enterprise." (Holistic), "Govern all AI traffic with one gateway." (Kong).
- "agentic era": Credo AI, Finout.
- "every AI dollar": CloudZero's hero and Finout's section heading. The Akka Optimize commercial uses the same phrase.
- "discover" or "inventory": Holistic, Credo, Arthur, Zenity, Microsoft Agent 365.
- "shadow AI": Prisma AIRS and Credo AI.

Promises made to risk and finance buyers:
- Every agent is found and inventoried (discovery).
- Policy is enforced at the moment of the action (runtime enforcement, on most governance pages read).
- Audit-ready evidence is produced automatically (Holistic, OneTrust, Arthur, Fiddler).
- Token spend is visible, allocated and, on some pages, reduced (Finout, Vantage, Databricks, LiteLLM).
- Cost is tied to business outcomes (CloudZero "AI ROI Company").

Analyst opinion, not vendor claim: the 2026-12-05 research file (`_internal/positioning/2026-12-what-akka-enables/research-market-positioning.md`) records Gartner (2025-06-25) forecasting that over 40% of agentic AI projects will be canceled by end of 2027 for rising costs, unclear value and weak risk controls. That file reads the title and date directly and records it as confirmed. This pairing is the risk and finance frame in the market.

### White space for Verify

Confirmed by this pass:
- Observe versus enforce is not a contrast. Fiddler ("Only Inline Enforcement"), Noma ("Agent governance happens at runtime"), OneTrust ("Control AI Actions"), Holistic (Guardian Agents "block, redirect, or escalate"), Arthur ("Blocked"), Cisco (guardrails "embedded in the network"), Kong, Lakera and Zenity each claim runtime enforcement on the page read. Credo AI and IBM do not describe enforcement.
- "Any AI system" is claimed by several vendors. IBM says "Govern any AI, anywhere." Holistic says "Discover every model, agent, and application." Fiddler says 100+ providers. OneTrust says "an independent layer across platforms." Arthur discovers agents on endpoints, cloud and private data centers. "Applies any control to any AI system" is therefore not unique as a phrase.
- Named regulations are shared. IBM, Holistic and OneTrust cite the EU AI Act, NIST AI RMF and ISO 42001. Credo AI adds OMB M-25, Colorado ADMT and NAIC. No page read states a regulation count. Akka's 241 corpus has no published comparable in the pages read.

Candidate white space, not yet confirmed across the whole field:
- Guaranteed enforcement. No page read says enforcement is guaranteed. Pages say "stop", "block", "enforce" and "Only Inline Enforcement". None states a coverage guarantee (which traffic is covered, and what happens when a system bypasses the control point). Fiddler's inline claim covers only its request and response path. The Google Model Armor docs limit inline protection to ADK agents in the same region. Those limits are the gap a guarantee would address.
- Tamper-evident evidence. No page read says its evidence is tamper-resistant or signed. Fiddler records "every enforcement decision". Arthur keeps "full audit logs and lineage". Holistic keeps "a full audit trail". Kong ties audit trails to caller identity. None claims tamper resistance.
- Controls in the same vocabulary as the corpus. Holistic and Credo name policies and risk tiers. No page read names five control kinds (guardrails, human oversight, sanitizers, evaluations, testing gates) as the unit a risk officer writes.

Verification needed before the white space holds: the AWS AgentCore Policy page, Microsoft Purview, the ServiceNow page (blocked at fetch), the Google Model Armor headline, and Guardrails AI (blocked at fetch) were not read. A tamper-evidence claim in any of them would remove the candidate.

### White space for Optimize

Crowded (claimed by several vendors on pages read):
- Spend visibility and attribution: CloudZero, Vantage, Finout, Datadog, Kong, LiteLLM, Databricks.
- Routing to the cheapest model that holds quality: Not Diamond, Databricks, Fireworks, Tessl (2026-10 study).
- Caching and quotas at the gateway: Kong, LiteLLM, Databricks.
- A small model trained on customer data: CoreWeave Model Distillation, Together post-training, Predibase, Fireworks.
- Experiments that move traffic on a quality bar: CoreWeave (carried).

Less common in pages read:
- A ledger that sets each estimated saving beside the saving realized. No page read has one. Not verified across the whole field.
- Avoidable-cost categories with named kinds (prompts without cache, failed attempts, duplicate requests, reasoning above median, tool definitions never called). The pages read name caching, quotas and routing, not these classes.
- Build-time spend and production spend in one record. CloudZero and Databricks name coding agents. Vantage, Finout and Kong do not name build-time spend as a separate category. No page read ties a modernization project's cost to its stages.

Akka's cost-claim boundary (carried from the Optimize research): the gateway has no quality limit on an experiment. Its limits are cost per thousand requests and failed share. Quality-gated switching is shared with CoreWeave, so it is not a differentiator. The Optimize pages should not claim it.

### Governance and cost on one platform

Vendors that sell governance and cost together on one page or platform, from pages read:
- Fiddler: monitoring, inline enforcement, auditable governance and a "No Runaway Token Costs" section on one page.
- Arthur: runtime security, audit and a "Token costs, back under control" section on one page.
- Kong: governance, quotas, audit and cost monitoring on one gateway.
- Databricks: cost, security and observability on one gateway.
- Datadog: evaluations and cost views in one platform.
- Prisma AIRS (Portkey): observe, govern and secure with cost optimization in the hero.

Implication: governance and cost on one platform is already a shared claim. Akka's claim is stronger only where it covers build-time, runtime and governance in one record. No page read claims all three. Databricks comes closest (coding agent cost plus governed AI). The Akka claim holds if the record is shown per station, from idea to production, and the governance verdict sits in the same record as the cost. The pairing alone does not hold as a distinctive claim.

Strength of the Akka story as it stands: moderate. The build-time element is the distinctive part, and it needs the Specify station data to be visible on the page.

### Product-page patterns worth copying

For a governance page aimed at executives:
- OneTrust's lifecycle headings (manage risk, observe at runtime, control actions, prove governance in production) match the Verify sequence and name each stage in a verb.
- Arthur's role-labelled sections ("Governance, Audit & Compliance") let each executive find their section. The label gives the audience, not the feature.
- Fiddler's per-decision evidence sentence ("every enforcement decision is recorded with who triggered it and what happened") states a property an auditor can check.
- Fiddler's enforcement latency figure ("under 80ms") is a measured number that an engineering reader can verify.
- Avoid: Credo AI's survey pair (60% and 4%) and Holistic's "40+ tests". Both need a primary source before Akka could use them, and Akka's pages must carry a source for every figure.

For a cost page aimed at executives:
- CloudZero's three finance lines ("Find what drives costs." "Make costs board-ready." "Stop spend anomalies fast.") are short, one verb each, and aimed at a CFO.
- Vantage's "Find immediate savings" and "Build a FinOps culture" name the outcome and the operating change.
- Not Diamond's savings calculator states its inputs and says the output is "modeled at equivalent output quality". The method is visible. Akka can use the same format only with counted figures from its own fixtures.
- Avoid: Databricks' percentages with no method, and Datadog's testimonial figure as a page claim.

## Not verified

- ServiceNow AI Control Tower: page returned HTTP 403. Headline and runtime claims come from search snippets and the 2026-12-05 research file.
- Microsoft Agent 365, Entra Agent ID, Purview: direct page returned HTTP 404. Claims come from search snippets.
- Google Model Armor: page summary truncated. Headline not verified. Mechanism from Google docs in search results.
- AWS AgentCore Policy: not named on the AgentCore page. Separate page not fetched.
- Guardrails AI and Cloudflare AI Gateway: pages returned HTTP 404.
- Protect AI: not fetched. Ownership not verified in this pass.
- Lakera ownership by Check Point: inferred from logo and footer, not stated.
- Galileo, Fireworks, OpenPipe and CoreWeave, Predibase: carried from the 2026-10 study or search, not re-fetched.
- Predibase 2026 closing status: not found.
- Vendor headlines marked "quoted" came from a model summary of each page. Each must be checked against the live page before copy use.
- Analyst figures (Gartner 40%) are carried from `_internal/positioning/2026-12-what-akka-enables/research-market-positioning.md`.

## Sources (all fetched or searched 2026-12-10)

- https://www.ibm.com/products/watsonx-governance
- https://www.credo.ai/
- https://www.holisticai.com/
- https://www.onetrust.com/products/ai-governance/
- https://www.fiddler.ai/
- https://www.arthur.ai/
- https://www.zenity.io/
- https://noma.security/
- https://www.lakera.ai/
- https://www.cisco.com/site/us/en/products/security/ai-defense/index.html
- https://www.patronus.ai/
- https://aws.amazon.com/bedrock/agentcore/
- https://cloud.google.com/security/products/model-armor
- https://docs.cloud.google.com/model-armor/model-armor-agent-gateway-integration
- https://cloud.google.com/blog/products/identity-security/introducing-agent-gateway-isv-ecosystem-for-security-and-governance
- https://techcommunity.microsoft.com/blog/agent-365-blog/agent365-the-identity-first-control-plane-for-scalable-ai-agents/4519921
- https://theregister.com/2026/05/05/servicenow_clears_agents_for_landing/
- https://www.infoworld.com/article/4235886/
- https://portkey.ai/
- https://konghq.com/products/kong-ai-gateway
- https://www.litellm.ai/
- https://openrouter.ai/
- https://withmartian.com/
- https://www.notdiamond.ai/
- https://www.together.ai/
- https://www.databricks.com/product/ai-gateway
- https://www.vantage.sh/
- https://www.cloudzero.com/
- https://www.finout.io/
- https://www.datadoghq.com/product/llm-observability/
- https://techcrunch.com/2025/06/25/rubrik-acquires-predibase-to-accelerate-adoption-of-ai-agents/
