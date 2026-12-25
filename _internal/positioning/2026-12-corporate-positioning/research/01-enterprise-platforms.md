# Enterprise AI and agent platforms: corporate positioning, December 2026

Internal research, gitignored under `_internal/`. Fetch date for every vendor page cited below: 2026-12-10, unless a
line states otherwise. Search-snippet material is marked "search snippet". Material carried from the earlier study is
marked "carried from 2026-10 study" and was not re-read this session.

Scope: AWS, Microsoft, Google, Databricks, Snowflake, Palantir, ServiceNow, Salesforce, IBM. Oracle, Amazon Quick Suite,
Microsoft Copilot Studio and GitHub were not researched in this pass.

## 1. Vendor by vendor

### AWS

- **Corporate line.** No corporate hero was read this session. The AgentCore page H1 is "Amazon Bedrock AgentCore". The
  Transform page H1 is "AWS Transform". Source: https://aws.amazon.com/bedrock/agentcore/ and https://aws.amazon.com/transform/ (both 2026-12-10).
- **Product lines.** AgentCore (Runtime, Gateway, Policy, Identity, Memory, Observability, Evaluations, Optimization and
  seven others, per the 2026-10 pricing read). Bedrock. Kiro. Transform, with variants for infrastructure, Windows, mainframe,
  custom code and continuous modernization. Greenlight, Continuum and Ergo appear in the re:Invent briefing (Section 2).
- **AgentCore page anatomy.** H1, then the subhead "The platform for production AI agents. Any framework. Any model. Secure
  at scale." Then sections: "One platform to build, connect and optimize agents"; "Ship fast. Evolve on your terms.";
  "Connect across your stack. Control every call."; "Debug faster. Optimize smarter."; "Built on AWS. Secure from day one.";
  "Customer stories"; "Why developers build on AgentCore"; "Ready to take the next step?". Primary CTA: "Get started with
  the AgentCore CLI". Proof: three customer stories and a stats block. The stats are "75%" less time on infrastructure and
  integrations (source: Signal65, compared to custom development), "5.2x" faster deployment and "2.1x" faster end-to-end
  agent development. No analyst badge appears on the page.
- **Transform page anatomy.** Subhead "Get modern. Stay modern: reduce technical debt and get AI-ready." Sections: "Accelerate
  enterprise modernization with agentic AI"; "Capabilities for every stage of your journey"; "Benefits", including "Reduce
  licensing, infrastructure, and modernization costs" and "Modernize with less risk"; "Impact by the numbers"; "Customer
  success"; "Get started". Proof: "3,500,000 hours of manual effort" and "15B lines of code analyzed by customers"; case
  titles such as "Bridgestone modernizes its mainframe in seven months with AWS Transform". The use-case list includes
  "Continuous modernization for technical debt remediation". Analyst recognition appears only as a Gartner 2026 Magic
  Quadrant mention in a banner.
- **Executive story.** Transform: problem is technical debt; promise is "Stay modern"; proof is hours saved and case
  titles with a customer, a time and an outcome.
- **Re:Invent 2026 (Dec 1, 2026).** Source: https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates (last
  updated 2026-12-04). Headings quoted verbatim: "AWS Greenlight lets organizations trust AI agents with their most complex
  work" (preview); "New cost controls and smart routing in Amazon Bedrock give companies even more confidence to scale AI in
  production" (gated preview); "AWS Continuum now provides end-to-end security for AI agents and software at machine speed";
  "Simplified external tool integration for Amazon Bedrock AgentCore" (preview); "Amazon Bedrock AgentCore adds cost
  visibility" (URL dated 2026/12); "AI Cost Governance" (URL dated 2026/12, no date on page); "AWS IAM for agents" (URL dated
  2026/12); "Kiro launches a shared, self-learning AI workspace to help teams ship software faster" (Kiro Crews); "AWS
  Transform for mainframe modernization build agent" (URL dated 2026/11); "Cognition Launches Devin in AWS Transform to Help
  Enterprises Modernize More Software at Scale" (URL dated 2026/12). Dates in brackets are read from URL paths, not from the page.
- **Overlap with Akka.** Modernization (Transform), governance of agents (IAM for agents, Greenlight, Continuum), cost
  (cost visibility, cost governance, smart routing), scale ("production", "Secure at scale").
- **Contrast still open.** Transform states "months, not years" in the 2026-10 read. Its current case titles name seven months
  for a mainframe. No AWS page read claims a week-scale rewrite. Kiro has no self-hosted option (carried from 2026-11 study).

### Microsoft

- **Corporate line.** Foundry H1 "Microsoft Foundry". Subhead: "Microsoft Foundry is the enterprise AI platform to build,
  ground, and govern AI apps and agents at scale." Source: https://azure.microsoft.com/en-us/products/ai-foundry (2026-12-10).
- **Product lines.** Foundry Models, Foundry Agent Service, Foundry IQ, Foundry Tools, Foundry Control Plane, Microsoft Agent
  Framework, Foundry Local. Agent 365 sits beside them as a separate product.
- **Foundry page anatomy.** H2 "The AI app and agent factory". Five capability tabs: "Models", "Agent Service and frameworks",
  "Knowledge and Tools", "Observability and trust", "Local and edge". Then "Discover templates for popular use cases",
  "Flexible, consumption-based pricing", "Take advantage of the Microsoft ecosystem", "Innovative companies create with
  Foundry", "Frequently asked questions", "Choose the Azure account that is right for you". Proof: "80K" ("Foundry is used
  by developers at more than 80,000 enterprises and digital natives, including 80% of Fortune 500 companies"), "3B" (daily
  enterprise search queries), "11K+" (models). A commissioned Forrester Total Economic Impact study is linked (carried from
  2026-10 study). No analyst badge.
- **Agent 365.** Microsoft describes it as "the control plane for IT and security leaders to observe, secure, and govern
  agents across the organization" (search snippet, Microsoft Security blog and learn.microsoft.com, read 2026-12-10).
  Generally available May 2026 (Microsoft Security blog, 2026/05/01). Licensed per user and included in Microsoft 365 E7
  (search snippet). Discovery of shadow agents uses Defender and Intune (search snippet).
- **Ignite 2026 (November 2026).** Search snippets, not primary pages: Agent Optimizer, multi-turn evaluation and production
  insights described as generally available in Foundry; Agent 365 Business Analytics and Cost Management revamped; Dynamic
  Agent Risk in preview; Model Router generally available. No official Ignite 2026 announcement page was read.
- **Executive story.** Problem not stated on the Foundry page. Promise "build, ground, and govern". Proof is scale of
  adoption (80,000 enterprises).
- **Overlap with Akka.** Governance ("govern" in the subhead and in Agent 365), factory language ("The AI app and agent
  factory"), cost (Cost Management), "Agent Optimizer" (name overlap with Akka Optimize).
- **Contrast still open.** The Foundry page describes factory language for building agents, not for modernizing existing
  systems. Not verified: whether Foundry or Agent 365 is hosted in a customer's VPC or air-gapped.

### Google

- **Corporate line.** Gemini for business H1 "Meet Gemini. One universal agent for the way you work." Subhead "Gemini works
  across your email, docs, code, data, and business apps, so you can hand off the work instead of supervising it." Carried
  from 2026-10 study; the 2026-12-10 fetch returned only the page title, so this is unverified against the live page today.
- **Gemini Enterprise Agent Platform.** Vertex AI is now part of it. Google's description, read in the 2026-12 search
  snippets of the Next '26 wrap-up: "the central place where developers can build, scale, govern, and optimize fleets of
  agents." Components named: Agent Studio, Agent Development Kit, Agent Runtime ("redesigned ... for long-running agents"),
  Memory Bank, Agent Gateway, Agent Identity. "Model Garden" with "more than 200 models". Sources: Google Cloud blog
  https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up (search snippet).
- **Proof.** Carried from 2026-10 study: no customer logos or metrics on the Gemini for business page. The integration list
  stands in for proof. Analyst badges appear on the Gemini platform page (IDC 2025, Gartner Q4 2025 Magic Quadrant for AI
  Application Development Platforms, Forrester Q3 2024).
- **Overlap with Akka.** "Govern and optimize fleets" (Google's own words), long-running agents, memory.
- **Naming.** Four overlapping names for one platform: "Gemini for business", "Gemini Enterprise", "Gemini platform",
  "Gemini Enterprise Agent Platform". Carried from 2026-10 study.

### Databricks

- **Corporate line.** Agent Bricks H1 "Build AI that you own." Subhead: "Build self-improving agents with AI, context and
  memory you own." Source: https://www.databricks.com/product/artificial-intelligence/agent-bricks (2026-12-10).
- **Product lines.** Agent Bricks (inside the Data + AI Platform) with Omnigent, Agent Runtime, Agent Memory, Agent Bricks
  Evaluation, Unity Gateway, MLflow Tracing, Databricks Sandbox. Related: AI Search, Genie One, Document AI, Decision AI,
  Databricks Apps, Unity Catalog, Lakebase Postgres.
- **Page anatomy.** Sections: "One platform for the agent development lifecycle"; "Build, govern and scale agents with Agent
  Bricks"; tutorials; "Usage-based pricing keeps spending in check"; related products; "Get started with Agent Bricks"; FAQ.
  Proof: PetSmart (bookings up 22%, autoship transactions up 13%) and Reckitt (concept creation cut by up to 60%, localization
  sped up by 30%). No analyst badge on the page.
- **Carried from 2026-10 study.** Unity Catalog is "a single control plane"; "Manage agent sprawl and build agents with
  confidence" is an earlier headline.
- **Overlap with Akka.** Cost framed as "keeps spending in check"; self-improvement ("self-improving"); memory and runtime
  names; "build, govern and scale".
- **Event.** Data + AI Summit 2026. The Bain summary calls Databricks "the agentic enterprise control plane" (Bain's wording,
  search snippet, not Databricks').

### Snowflake

- **Corporate line.** Press release title (Summit 2026, search snippet): "Snowflake Expands Snowflake Intelligence and Cortex
  Code to Power the Control Plane for the Agentic Enterprise." Source: https://www.snowflake.com/en/news/press-releases/snowflake-expands-snowflake-intelligence-and-cortex-code-to-power-the-control-plane-for-the-agentic-enterprise/
  (the page returned 403 on fetch; read from search results; date not retrieved).
- **Product lines (search snippet, secondary).** Snowflake Intelligence renamed CoWork; Cortex Code renamed CoCo; Cortex
  Agents; Cortex AI Gateway; Agent Identity; Trust Center; MCP client for registering third-party MCP servers. The English
  press release and a Korean blog disagree on whether Cloud Agents for CoCo are in private preview or generally available.
- **Governance language.** Cortex AI Gateway "applies access policies, authentication, and permissions to agent actions"
  (search snippet). This is an enforcement claim, not an observation claim.
- **Overlap with Akka.** "Control plane" (the same term as IBM and Microsoft); governance of agent actions; the data
  platform as the AI platform.

### Palantir

- **Corporate line.** Only the page title was read: "Palantir Artificial Intelligence Platform" (https://www.palantir.com/platforms/aip/,
  fetched 2026-12-10 and returned title and sitemap link only). H1, subhead, sections and proof were not read.
- **Bootcamp motion (search snippets, unverified primary).** AIP Bootcamps are described as sessions in which customers go "from
  zero to use case in one to five days", building alongside Palantir engineers. Source not named in the snippet. The Q3 FY2026
  earnings call summary reports a "Sovereign AI" framing: post-training open-weight models on a customer's data inside AIP
  (GuruFocus, Futurum; secondary).
- **Financials (secondary).** Q3 FY2026: total revenue $2.313 billion, up 96%; U.S. commercial customers 686, up 29%
  (GuruFocus call summary, Futurum; reported 2026-11-02). Quoted as vendor-reported figures.
- **Forward deployed engineers.** Palantir job postings describe the FDE role and AIP Agent Studio work. Deloitte has
  launched an FDE delivery pool modelled on this approach (search snippet, Deloitte; secondary).
- **Overlap with Akka.** The bootcamp format, a one-to-five-day path to a working system, is close to Akka's "under a week"
  close. Sovereign framing overlaps "where it runs" and "sovereign".

### ServiceNow

- **Corporate line (Knowledge 2026, May 5, 2026, search snippet from investor relations).** "ServiceNow turns enterprise AI chaos
  into control with the platform for governed, autonomous work."
- **AI Control Tower press release (2026-05-05).** Source: https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-expands-AI-Control-Tower-to-discover-observe-govern-secure-and-measure-AI-deployed-across-any-system-in-the-enterprise/default.aspx
  (fetched 2026-12-10). Headline: "ServiceNow expands AI Control Tower to discover, observe, govern, secure, and measure AI
  deployed across any system in the enterprise." Subhead: "AI-native experiences, voice, and intelligent approvals show
  customers where AI drives the most value". Verbatim: AI Control Tower gives enterprises "control over every AI system, agent,
  and workflow, regardless of where it runs." Five capability areas: Discover, Observe, Govern, Secure, Measure.
- **Proof.** Rolls-Royce: "Adoption has nearly tripled, with 38,000 tickets deflected in a year and resolution times reduced by
  34%." AI Evaluation Suite: "More than 150 customers have already used it across approximately 1 million AI interactions."
  Platform scale: "100 billion workflows and 7 trillion workflow transactions annually." National Hockey League cited.
- **Partners.** Control Tower Alliance, launched 2026-10-28 with 11 founding members, including Anthropic, AWS, NVIDIA, OpenAI
  (search snippet, ServiceNow investor relations; the snippet also says later materials use "Super Intelligence Control
  Tower"; not verified on the primary page).
- **Action Fabric (search snippet, unverified in the release).** Routes external agent actions through AI Control Tower for
  identity checks and permission scoping. The May release read this session does not name Action Fabric.
- **Overlap with Akka.** The five verbs of the capability list are a direct structural parallel to Akka's named solutions.
  "Regardless of where it runs" is a claim about governance reach.

### Salesforce

- **Corporate line.** H1 "Agentforce". Subhead: "Agentforce is the AI agent platform that delivers 24/7 autonomous support at
  enterprise scale." Source: https://www.salesforce.com/agentforce/ (fetched 2026-12-10). Agentforce 360 was launched at
  Dreamforce, October 2025 (search snippet, Salesforce investor relations); the page read this session did not use "360".
- **Product lines.** Agentforce, with components Agent Builder, Agent Script, Agent Development Lifecycle, Agentforce Voice,
  Agentforce Observability, Agentforce MCP Support, Multi-Agent Orchestration. Named in "Five new ways to put agents to work":
  "Purpose-built agents", "Long-Horizon Runtime", "Agent Optimizer", "AI Skills in Coworker", "Multi-Agent Orchestration".
  Headless 360 is generally available (Q4 FY26 release notes, search snippet).
- **Page anatomy.** Sections in order: "Explore what's new"; "Five new ways to put agents to work"; "Over 18K companies already
  run on Agentforce. Join them."; "Why Agentforce"; "How Agentforce Works"; "Experience Agentforce"; "Explore Customer Proof";
  "Better outcomes for everyone. That's the point."; "Salesforce is a Leader in Agentic AI Platforms"; "Unlock your Agentforce
  potential."; "Ready to take the next step with Agentforce?"; FAQ. Badges: "The #1 Leader by G2 for:" (AI Agents, AI Customer
  Support Agents, AI Agent Builders, Conversational Interface Agents) and the IDC MarketScape: Worldwide Agentic AI Platforms
  2026 Leader. CTAs: "Access all demos", "Watch demo", "Get the guide", "Contact us".
- **Executive story.** Problem: not stated in the hero. Promise: 24/7 autonomous support. Proof: "Over 18K companies already
  run on Agentforce."
- **Overlap with Akka.** "Agent Optimizer" (name overlap with Akka Optimize); long-running work ("Long-Horizon Runtime", which
  "pursue[s] goals across days and weeks", carried from 2026-10 study); observability.

### IBM

- **Corporate line.** H1 "IBM watsonx Orchestrate". Subhead: "A comprehensive agent management platform to build and manage all
  your AI agents in one control plane." Source: https://www.ibm.com/products/watsonx-orchestrate (fetched 2026-12-10).
- **Product lines.** watsonx family: watsonx Orchestrate, watsonx.governance (separate product), IBM Agent Identity, HashiCorp
  Vault, watsonx Code Assistant for Z (mainframe COBOL to Java, carried from 2026-10 study).
- **Page anatomy.** Sections in order: "Overview"; "More agents shouldn't mean more chaos"; "Built for the leaders responsible for
  AI at scale"; "Features" with tabs "Bring every agent under control", "AI agent discovery and observability", "AI agent control
  plane", "AI agent observability and optimization", "AI agent governance and security", "AI agent building and orchestration";
  "See watsonx Orchestrate in action"; "Use cases"; "Start where work gets stuck"; "Case studies"; "Real work. Measurable
  results."; "Keep your stack. Add control."; "Pricing"; "Find the right plan for you"; "Resources"; "See your agent estate
  under control".
- **Pricing on page.** Trial "Free for a 30-day period"; Essentials "Starting at $578.00 USD per month"; Standard "Starting at
  $6,930.00 USD per month"; Premium "Contact us". This is competitor pricing, recorded as published.
- **Proof.** Riyadh Air: "59 workstreams integrated across a growing parter ecosystem" (the source spells "parter"); UFC: "3x"
  estimated increase in insights generated; Recording Academy: "80%" increase in ticketing efficiency. Analyst badges: Gartner
  "IBM named a Leader in AI agent management" (body: "The first Gartner Magic Quadrant for AI Agent Management Platforms", no
  year on page); IDC "IBM named a Leader in agentic AI platform software"; Gartner 2025 Magic Quadrant for AI Application
  Development Platforms.
- **Executive story.** Problem: "More agents shouldn't mean more chaos." Promise: "A comprehensive agent management platform to
  build and manage all your AI agents in one control plane." Proof: Riyadh Air's 59 workstreams and two percentage metrics.
- **Overlap with Akka.** Governance ("control", "governance and security"), "chaos" framing (same word as ServiceNow),
  observability, cost ("control cost and risk" in the 2026-10 read).

### Oracle

- Not researched in this pass. The brief marked it "if relevant". No claims recorded.

## 2. Category claims, headline shapes and proof, across the set

**Category nouns in use (2026-12-10 reads).** "Platform" (AWS, Microsoft, Salesforce, Databricks, IBM, ServiceNow).
"Control plane" (IBM, Microsoft Agent 365, Snowflake, ServiceNow, Databricks Unity Catalog, Google per Bain). "Factory"
(Microsoft Foundry H2, "The AI app and agent factory"). "Enterprise AI platform" (Microsoft). "Agentic enterprise"
(Snowflake, Google Next '26 wording in French blog title, Bain). Akka's "a platform for scaling AI, efficiently" uses none
of the control-plane or factory nouns in the headline position.

**Headline shapes.**
- Product name as H1, category claim in subhead: AWS, Microsoft, Salesforce, IBM.
- Outcome as H1: Databricks ("Build AI that you own"); Google Gemini for business ("Meet Gemini. One universal agent...").
- Problem as the first section heading: IBM ("More agents shouldn't mean more chaos"); ServiceNow ("AI chaos" in the Knowledge
  headline); Databricks (carried, "Manage agent sprawl").
- Verb list in the subhead or first section: AWS ("build, connect and optimize"); Microsoft ("build, ground, and govern");
  Google ("build, scale, govern, and optimize"); ServiceNow (five verbs: discover, observe, govern, secure, measure).

**How product families are presented.**
- Prefix naming: Microsoft ("Foundry Models", "Foundry Agent Service", "Foundry Control Plane"), IBM ("watsonx Orchestrate",
  "watsonx.governance"), AWS ("Amazon Bedrock AgentCore"). Google and NVIDIA produce overlapping names.
- Named parts up front: a list of three to seven items in the first structured block on most pages (carried from 2026-10 study).
- Verb-led capability areas: ServiceNow (five verbs). This is the closest structural match to Akka's named solutions, and a
  rival already uses it for governance.

**Proof style.**
- Percentages and multipliers with named customers: Rolls-Royce, PetSmart, Reckitt, Riyadh Air, UFC, Recording Academy, Cox
  Automotive, Druva, Thomson Reuters, Bridgestone (AWS Transform).
- Adoption counts: Microsoft "80K", Salesforce "Over 18K companies", ServiceNow "150 customers" on the evaluation suite.
- Analyst badges as headline proof: IBM (Gartner and IDC), Salesforce (IDC and G2), Google (IDC, Gartner, Forrester in the 2026-10 read).
  Microsoft cites a commissioned Forrester TEI study.
- Vendor-commissioned statistics: AWS (Signal65 for the 75%).
- No vendor page read this session states a time to production with a named customer in weeks or days, except AWS Transform's
  seven-month case title.

**Cost language.** AWS ("AI Cost Governance", "cost visibility", "reduce ... modernization costs"), Databricks ("usage-based
pricing keeps spending in check"), Microsoft (Agent 365 Cost Management, secondary), Palantir (no cost claim read), IBM
("control cost and risk", carried). Cost is now claimed by at least four vendors in the set, and it has moved into
governance products.

## 3. Overlap with Akka's claims

| Akka claim | Who makes a similar claim | Evidence |
|---|---|---|
| Speed to production | AWS AgentCore (5.2x faster deployment), AWS Transform (seven-month mainframe case), Salesforce "Long-Horizon Runtime" | Vendor metrics, no week-scale claim |
| Modernization and legacy | AWS Transform (mainframe build agent, continuous modernization, Devin in Transform), IBM Code Assistant for Z (carried), Palantir bootcamp format (unverified for modernization) | AWS is the closest; its time claim is months |
| Governance of AI | ServiceNow AI Control Tower, Microsoft Agent 365, IBM watsonx.governance, Snowflake Cortex AI Gateway, AWS IAM for agents and Greenlight | Every vendor in the set claims governance |
| Cost of AI | AWS cost governance, Databricks usage pricing, Agent 365 cost management, IBM cost control | Crowded |
| Where it runs | ServiceNow ("regardless of where it runs", governance reach), Palantir (Sovereign AI on customer data), Microsoft (multi-cloud governance) | Deployment location not verified for most |
| Scale and resilience | AWS ("Secure at scale", production), Google ("long-running agents"), Databricks | No throughput figure in any set page |

## 4. Corrections to the earlier study

The 2026-11 study ("Where others stop") and the 2026-12 market research said that no vendor governs the running system. Two
statements in those documents need revising against this session's reads.

1. **Enforcement.** The 2026-10 study said "observe vs enforce" is no longer a valid contrast, and this session agrees. Snowflake
   states that Cortex AI Gateway "applies access policies, authentication, and permissions to agent actions" (search snippet).
   AWS Policy evaluates tool calls (carried). ServiceNow's Action Fabric routes actions through its control tower (search
   snippet, unverified in the release).
2. **Continuous modernization.** The 2026-12 market research listed white space in "modernize, run and govern together". AWS
   Transform lists "Continuous modernization for technical debt remediation" as a use case, and its subhead reads "Stay
   modern". A continuous-modernization claim is therefore not unique to Akka. The claim that is still open is a named time
   for a complete rewrite.

## 5. White space

Claims in the Akka deck that no vendor page in this set makes, based on reads of 2026-12-10:

- **A week-scale rewrite with a named customer.** AWS Transform's best case in this set is seven months. The Akka deck's
  "under a week" close and its John Hancock "3 days" and airline "36 hours" examples are not matched by any page read here.
  The Akka figures themselves are not verified in this session.
- **A runtime with a stated throughput.** No page in the set states a transactions-per-second figure for its agent runtime.
  Akka's 5M+ transactions per second is unmatched in this set. Coupang's over one million transactions per second is an Akka
  customer figure (carried in the deck).
- **Factories for existing systems.** Microsoft's "The AI app and agent factory" is for building agents. No vendor page
  describes a factory that runs against a legacy system's existing behaviour. The Akka deck's "a factory for every idea" with
  the brownfield roadmap is not matched.
- **Durable agent state named as a property.** "Durable" does not appear on any page read this session (carried from 2026-10 study).
  Competitors describe long-running work as an outcome or as a feature name ("Long-Horizon Runtime", "Agent Runtime").

Claims the deck makes that are not white space: governance, cost of AI, control plane, model choice ("Any framework. Any model."
on AWS), and continuous modernization.

## 6. Patterns to copy and to avoid

**Copy.**
- ServiceNow's five-verb capability list under one headline product. It is a clean structure for a product page with one named
  verb per solution. Akka's Specify, Verify and Optimize are verbs already.
- AWS Transform's case titles: customer, verb, time, outcome. "Bridgestone modernizes its mainframe in seven months with AWS
  Transform." The Akka deck's customer results fit this pattern.
- IBM's "Real work. Measurable results." as a proof heading. It names what the proof is, in three words.
- AWS AgentCore's section headings as two-sentence pairs ("Ship fast. Evolve on your terms."). Short, declarative, job-named.
- Microsoft's H2 "The AI app and agent factory". The term is already in use in the category, so it does not need to be introduced.

**Avoid.**
- "AI chaos" and "agent sprawl" framing (ServiceNow, IBM, Databricks). Fear-led headings sit against Akka's register.
- Pricing on the product page (IBM). Akka rules also forbid it in positioning copy.
- Four overlapping names for one platform (Google). Akka keeps "Akka Agentic AI Platform" with four solution names.
- Analyst badges as the first proof a reader sees on the product page. IBM places them in its first sections.
- Unit-free efficiency claims ("keeps spending in check", "scale AI in production") without a measure.

**Name collisions to decide before the pages are rewritten.** "Agent Optimizer" (Salesforce; Microsoft Foundry, generally
available per search snippet) and "Optimize" (AWS "Optimization", Google "optimize") appear in the same category as Akka Optimize.
"Verify" is an IBM product name (carried). "Specify" is used for spec-driven tooling by others, not verified in this pass.

## 7. Unverified items and gaps

- Palantir: the AIP page returned only its title. Bootcamp figures are from search snippets with no primary source named.
- Google: the Gemini for business page returned only its title on 2026-12-10. Its quoted lines are carried from the 2026-10 study.
- Microsoft: the Agent 365 product page returned 404. Agent 365 descriptions come from Microsoft Security blog and learn.microsoft.com
  search snippets. Ignite 2026 claims are from secondary coverage.
- Snowflake: press release returned 403. The product rename (CoWork, CoCo) and Cloud Agents status are from search snippets and conflict.
- ServiceNow: product page returned 403. Control Tower Alliance and "Super Intelligence Control Tower" are from search snippets.
- AWS re:Invent 2026 is covered by the Amazon briefing (last updated 2026-12-04), which the page says will update through the week.
- Databricks: the page gives no year-stamped metric beyond the PetSmart and Reckitt teasers.
- Not researched: Oracle, Amazon Quick Suite, Microsoft Copilot Studio, GitHub Copilot, NVIDIA (outside scope list).
- Analyst opinion versus vendor claim: every analyst badge above is the vendor's citation. No analyst report was read in full.

## Sources

- https://aws.amazon.com/bedrock/agentcore/ (fetched 2026-12-10)
- https://aws.amazon.com/transform/ (fetched 2026-12-10)
- https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates (fetched 2026-12-10)
- https://azure.microsoft.com/en-us/products/ai-foundry (fetched 2026-12-10)
- https://www.microsoft.com/en-us/microsoft-365-copilot/microsoft-agent-365 (404 on fetch, 2026-12-10); https://www.microsoft.com/en-us/microsoft-agent-365 (search snippet, 2026-12-10)
- https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations (search snippet, 2026-12-10)
- https://www.databricks.com/product/artificial-intelligence/agent-bricks (fetched 2026-12-10)
- https://www.salesforce.com/agentforce/ (fetched 2026-12-10)
- https://www.ibm.com/products/watsonx-orchestrate (fetched 2026-12-10)
- https://newsroom.servicenow.com/press-releases/details/2026/ServiceNow-expands-AI-Control-Tower-to-discover-observe-govern-secure-and-measure-AI-deployed-across-any-system-in-the-enterprise/default.aspx (fetched 2026-12-10)
- https://investor.servicenow.com/news/news-details/2026/ServiceNow-launches-Control-Tower-Alliance-to-help-enterprises-adopt-AI-safely-at-scale/default.aspx (search snippet, 2026-12-10)
- https://www.snowflake.com/en/news/press-releases/snowflake-expands-snowflake-intelligence-and-cortex-code-to-power-the-control-plane-for-the-agentic-enterprise/ (403 on fetch; search snippet, 2026-12-10)
- https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up (search snippet, 2026-12-10)
- https://cloud.google.com/gemini-enterprise (title only on fetch, 2026-12-10)
- https://www.palantir.com/platforms/aip/ and https://www.palantir.com/aip/ (title or sitemap only, 2026-12-10)
- https://futurumgroup.com/insights/palantir-q3-fy-2026-earnings-us-commercial-revenue-overtakes-us-government/ (search snippet, 2026-12-10)
- https://www.salesforce.com/news/stories/fy26-q4-highlights/salesforce-q4-fy26-product-highlights-and-corporate-announcements/ (search snippet, 2026-12-10)
- https://www.bain.com/zh/insights/google_cloud_next_2026_the_agentic_enterprise_control_plane_comes_into_view/ (search snippet, Bain wording, 2026-12-10)
- Carried from `_internal/product-pages-study-2026-10-data/competitors-cloud-enterprise.md` and
  `_internal/positioning/2026-12-what-akka-enables/research-market-positioning.md`, not re-read this session.
