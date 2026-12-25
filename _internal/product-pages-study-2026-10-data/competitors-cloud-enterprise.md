# Cloud and enterprise AI-agent platforms: website positioning survey

Fetch date for every page: 2026-10-26.

## Method and notation

Each page was downloaded with curl and its static HTML was converted to text in document order, keeping headings, buttons, links and image alt text. WebFetch caps quotations at 125 characters, so it served only as a first pass on two pages. Text that a page renders only through JavaScript is absent from the static HTML. Animated counters, some logo strips and some navigation menus fall in that category, and each gap is marked where it occurs.

- Text in quotation marks is verbatim from the page.
- **[inferred]** marks a reading of layout or intent that the page does not state.
- Section counts exclude the hero, the global navigation, the cookie banner and the site footer.

Pages fetched:

| Vendor | Page | URL | Result |
|---|---|---|---|
| AWS | AgentCore overview | https://aws.amazon.com/bedrock/agentcore/ | 200 |
| AWS | AgentCore pricing | https://aws.amazon.com/bedrock/agentcore/pricing/ | 200 |
| AWS | AgentCore FAQs | https://aws.amazon.com/bedrock/agentcore/faqs/ | 200 |
| AWS | Bedrock overview | https://aws.amazon.com/bedrock/ | 200 |
| Microsoft | Foundry overview | https://azure.microsoft.com/en-us/products/ai-foundry/ | First request 503 ("Your request timed out"); retry 200 |
| Microsoft | Foundry Agent Service | https://azure.microsoft.com/en-us/products/ai-foundry/agent-service | 200 |
| Google | Gemini for business | https://cloud.google.com/gemini-enterprise | 200 |
| Google | Gemini for business, Agents tab | https://cloud.google.com/gemini-enterprise/agents | 200 |
| Google | Gemini platform | https://cloud.google.com/vertex-ai and https://cloud.google.com/products/agent-builder both redirect to https://cloud.google.com/products/gemini-enterprise-agent-platform | 200 |
| Google | Agent Platform release notes | https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes | 200 |
| Databricks | Agent Bricks | https://www.databricks.com/product/artificial-intelligence/agent-bricks | 200 |
| Databricks | Artificial Intelligence | https://www.databricks.com/product/artificial-intelligence | 200 |
| Salesforce | Agentforce | https://www.salesforce.com/agentforce/ (redirects to `?bc=OTH`) | 200 |
| Salesforce | How Agentforce Works | https://www.salesforce.com/agentforce/how-it-works/ | 200 |
| Salesforce | Home page | https://www.salesforce.com/ | 200 |
| NVIDIA | AI Enterprise | https://www.nvidia.com/en-us/data-center/products/ai-enterprise/ | 200 |
| NVIDIA | NeMo | https://www.nvidia.com/en-us/ai-data-science/products/nemo/ | 200 |
| NVIDIA | Agent Toolkit | https://developer.nvidia.com/agent-toolkit and https://www.nvidia.com/en-us/ai/agent-toolkit/ | Both 404. Used the Agentic AI Solutions page instead, which carries the Agent Toolkit presentation |
| NVIDIA | Agentic AI Solutions | https://www.nvidia.com/en-us/solutions/ai/agentic-ai/ | 200 |
| IBM | watsonx Orchestrate | https://www.ibm.com/products/watsonx-orchestrate | 200 |
| IBM | watsonx.governance | https://www.ibm.com/products/watsonx-governance | 200 |
| IBM | watsonx (portfolio page) | https://www.ibm.com/watsonx (redirects to /products/watsonx) | 200 |

---

## 1. AWS: Amazon Bedrock AgentCore and Amazon Bedrock

### 1a. Amazon Bedrock AgentCore (overview page)

**Hero.** H1: "Amazon Bedrock AgentCore". Subhead: "The platform for production AI agents. Any framework. Any model. Secure at scale."

**Category noun.** "The platform for production AI agents." The first section heading calls it "One platform to build, connect and optimize agents". The FAQ says "Amazon Bedrock AgentCore is the platform to build, connect, and optimize AI agents at scale." The Bedrock page calls it "the end-to-end platform to build, connect and optimize highly capable agents".

**Structure.** One platform. The overview body names no AgentCore component. The four capability sections are organised by job, each with a two-sentence headline. The only component names on the overview are inside "Learn more" link targets, which point to the developer guide pages for Harness, Gateway and Evaluations.

The component list appears one click down. The pricing page names 13 features under "AgentCore features": "Runtime", "Browser", "Code Interpreter", "Web Search on AgentCore", "Gateway", "Policy", "Identity", "Memory", "Observability", "Evaluations", "Optimization", "AWS Agent Registry", "Payments". The FAQ introduces them with "AgentCore provides composable capabilities that work together or independently. Use what you need today and add more as your agents take on more responsibility." The Bedrock page repeats the point: "AgentCore capabilities are designed to work together or independently, giving you the flexibility to adopt what you need, when you need it".

**Navigation.** Global top nav: "Discover AWS", "Products", "Solutions", "Pricing", "Resources". Breadcrumb: "Generative AI" > "Amazon Bedrock" > "AgentCore". Product sub-nav: "Overview", "Pricing", "Resources", "FAQs". The global Featured Products menu lists Bedrock as "The end-to-end platform for building generative AI applications and agents"; AgentCore has no entry of its own in that menu.

**Section sequence (9 sections after the hero).**
1. "One platform to build, connect and optimize agents" (video)
2. "Ship fast. Evolve on your terms."
3. "Connect across your stack. Control every call."
4. "Debug faster. Optimize smarter."
5. "Built on AWS. Secure from day one."
6. "More time building agents. Less time fighting infrastructure." (statistics)
7. "Customer stories"
8. "Why developers build on AgentCore" (tabs: "Flexibility", "Confidence and control", "Breadth and depth")
9. "Ready to take the next step?"

**Lead audience.** Developer. The primary CTA names a CLI, section 2 lists agent frameworks by name ("LangChain, OpenAI Agents SDK, Claude Agent SDK, Strands SDK, or your own framework"), and section 8 is titled for developers.

**Proof.**
- Statistics, rendered by JavaScript and recovered from the page's embedded JSON: "75%" "less time spent on infrastructure and integrations", "5.2x" "faster deployment speed", "2.1x" "faster end-to-end agent development", sourced "Source: Signal65, compared to custom development".
- Customer stories: Cox Automotive ("How an enterprise scaled from zero to 17 production AI agents in under a year"), Druva ("Druva solves 68 percent of support issues without human intervention."), Thomson Reuters ("Thomson Reuters transformed platform engineering with 70% automation").
- No analyst badge on the page body. The global menu carries a promo: "AWS named a Leader in the 2026 Gartner Magic Quadrant for SCPS".

**CTAs.** Primary: "Get started with the AgentCore CLI". Secondary: "See it in action". Closing: "Read the docs" ("Go from zero to your first agent in minutes."), "Chat with us".

**Governance, evaluation, observability.**
- "Debug faster. Optimize smarter.": "When something goes wrong, you can see what steps your agent took, what it called, and where it went off track. When something works, you can test variations against real traffic and let the data tell you what to ship next."
- "Built on AWS. Secure from day one.": "Security controls are enforced at the platform layer with access policies verified by automated reasoning, the same technology behind IAM and S3."
- "Confidence and control" tab: "Ship to production knowing AgentCore helps you authorize your agents tool calls, trace their decisions, and enforce security boundaries even when your agents behave unexpectedly."
- FAQ definitions: "Observability: Gives developers complete visibility into agent workflows to trace, debug, and monitor agents' performance." "Evaluations: Helps teams improve agent quality through continuous performance monitoring and real-time quality scoring". "Policy: Gives you comprehensive control over actions agents take, helping agents to stay within defined boundaries without slowing down".

**Cost, routing, fine-tuning.** The overview page says nothing on cost or routing. Model choice is a phrase: "deploy with any model". The FAQ defines "Optimization" as a quality loop: "Turns production traces into continuous improvement, helping teams surface failure, intent and trajectory insights, generate data-grounded fixes, and validate them before they ship." The FAQ contains the question "How do I control AI agent costs through AgentCore Gateway?". "Payments (Preview)" offers "per-session spending limits".

**Presentation notes.**
- The overview reads as four jobs (ship, connect, debug, secure) with no product nouns. Thirteen named components sit on the pricing and FAQ pages.
- Every section headline is two short sentences with parallel verbs ("Ship fast. Evolve on your terms.").
- AWS uses "Optimization" for agent quality improvement from traces, which is the territory of evaluation more than cost.
- The "work together or independently" claim is stated on three AWS pages.

### 1b. Amazon Bedrock (overview page)

**Hero.** H1: "Amazon Bedrock". Subhead: "The platform for building generative AI applications and agents at production scale".

**Category noun.** "The platform for building generative AI applications and agents"; the global menu says "The end-to-end platform for building generative AI applications and agents"; the capabilities intro says "a comprehensive platform".

**Structure.** One platform shown as five capability tabs: "Model choice", "Agent development", "Customization", "Safety and guardrails", "Cost optimization". Named features inside the tabs: Amazon Bedrock AgentCore; "Amazon Bedrock Managed Agents, powered by OpenAI"; "Knowledge Bases, Bedrock Data Automation, prompt engineering, and fine-tuning"; "Bedrock Guardrails"; "Automated Reasoning checks"; "Model Distillation, Prompt caching, and Intelligent Prompt Routing".

**Navigation.** Breadcrumb: "Artificial Intelligence" > "Generative AI" > "Amazon Bedrock". Sub-nav: "Overview", "Getting Started", "Capabilities", "Agents", "Pricing", "Resources", "More".

**Section sequence (8 sections after the hero).**
1. "Drive real business impact"
2. "Meet Amazon Bedrock" ("The core capabilities you need for building production AI in one platform.")
3. "Capabilities" (five tabs, each with an H3: "Choose the best model for your use case", "Build and deploy agents", "Securely customize with your data", "Apply security, privacy, and responsible AI checks", "Optimize for cost, latency, and accuracy")
4. "Accelerate agents to production with full control" (AgentCore)
5. "Do more with Amazon Bedrock" (six use cases)
6. "Real results, real customers"
7. "Try AWS AI for Free"
8. "Next steps"

**Lead audience.** Business buyer first, with a scale claim in section 1; capability tabs follow.

**Proof.** "Amazon Bedrock powers generative AI for more than 100,000 organizations worldwide". Robinhood: "scaling from 500 million to 5 billion tokens daily in just six months—while slashing AI costs by 80% and cutting development time in half." Epsilon: "accelerated their agent development from months to weeks". Compliance list: "ISO, SOC, CSA STAR Level 2, GDPR, FedRAMP High, and is HIPAA eligible." No analyst badge.

**CTAs.** Primary: "Get started with Amazon Bedrock". Secondary: "Latest Foundation Models". Section CTAs: "Explore interactive demo", "Learn more about ..." per tab, "Get started for free" (up to $200 in AWS credits).

**Governance, evaluation, observability.** "Bedrock Guardrails can help block up to 88% of harmful content and identify correct model responses with up to 99% accuracy to minimize hallucinations and data ambiguity using Automated Reasoning checks." "Bedrock provides comprehensive monitoring and logging capabilities that can support your governance and audit requirements." Model choice comes "along with evaluation tools to pick the best model based on your unique performance and cost needs."

**Cost, routing, fine-tuning.** Its own capability tab, "Cost optimization": "Features like Model Distillation, Prompt caching, and Intelligent Prompt Routing can reduce expenses while maintaining performance. For example, distilled models run up to 500% faster and cost up to 75% less, with minimal impact on accuracy. Intelligent Prompt Routing can cut costs by up to 30% while maintaining quality." Fine-tuning sits under "Customization".

**Presentation notes.** Bedrock gives cost optimization the same tab weight as model choice and safety, with figures attached to each claim. AgentCore appears inside Bedrock twice: as a tab and as its own section.

---

## 2. Microsoft: Microsoft Foundry and Foundry Agent Service

### 2a. Microsoft Foundry (overview page)

**Hero.** H1: "Microsoft Foundry". The static HTML carries two hero blocks with different subheads [inferred: responsive or test variants]:
- "Microsoft Foundry is a unified platform to build, ground, and govern AI apps and agents that understand your business context. It brings together the full agent lifecycle with open development, built-in intelligence, and consistent security, compliance, and policy controls across every agent."
- "Microsoft Foundry is the enterprise AI platform to build, ground, and govern AI apps and agents at scale. It brings together your full agent lifecycle with open development, built-in intelligence, and consistent security, compliance, and policy controls across every agent."

**Category noun.** "unified platform" and "the enterprise AI platform". The first section heading claims "The AI app and agent factory", subtitled "Open by design, intelligent by default, and trusted by architecture." The FAQ says "Foundry (formerly Azure AI Studio) is an interoperable AI platform".

**Structure.** One platform whose parts all carry the "Foundry" prefix. The part count differs by location:
- The overview tab strip shows 5 groups: "Models", "Agent Service and frameworks", "Knowledge and Tools", "Observability and trust", "Local and edge". The groups hold 13 items, each an H3 with one sentence and an "Explore ..." link: Foundry Models, model fine-tuning, model router, Foundry Agent Service, Microsoft Agent Framework, hosted agents, Foundry IQ, Azure Logic Apps integration, Foundry Tools, Foundry Control Plane, Observability in Foundry Control Plane, Content Safety in Foundry Control Plane, Foundry Local.
- The FAQ answer "What products are available in Foundry?" lists 7 "Natively integrated services": "Foundry Models, Foundry Agent Service, Foundry Tools, Foundry IQ (our evolution of Azure AI Search), Azure Machine Learning, Foundry Control Plane, Foundry Local." It then lists 15 more Azure and Microsoft services "made accessible via Foundry".
- The Integrations section shows 5 tabs with 21 services.

**Navigation.** Azure global nav "Products" menu. The "Popular" group lists "Microsoft Foundry" first. The next group, labelled "AI + Machine learning" in the page's analytics attributes (the visible heading text is not in the static HTML), lists: "Foundry Models", "Foundry Agent Service", "Foundry IQ", "Foundry Tools", "Foundry Control Plane", "Observability in Foundry Control Plane", "Azure OpenAI in Foundry Models", "Azure Speech in Foundry Tools", "Azure Machine Learning". The page's own sub-nav: "Foundry Overview", "Use cases", "Pricing", "Integrations", "Customer stories", "Resources", "FAQ".

**Section sequence (9 sections after the hero).**
1. "The AI app and agent factory" (five capability tabs)
2. "Discover templates for popular use cases"
3. "Flexible, consumption-based pricing"
4. "Built-in security and compliance" (statistics)
5. "Take advantage of the Microsoft ecosystem" (integration tabs)
6. "Innovative companies create with Foundry" (logos)
7. "Get the latest Foundry news and resources"
8. "Frequently asked questions"
9. "Choose the Azure account that is right for you"

**Lead audience.** Mixed. The hero names governance and the business context, and the first section is a developer-facing catalogue of models, SDKs and tools. CTAs point to an Azure account.

**Proof.** "80K": "Foundry is used by developers at more than 80,000 enterprises and digital natives, including 80% of Fortune 500 companies." "3B": "Daily enterprise search queries". "11K+": "Foundry Models to choose from". Logo strip of 12: Pantone, AT&T, Audi, Commerzbank, Bayer, Carvana, Fujitsu, Aon, KPMG, Accenture, Astra Tech, SK telecom. A commissioned study: "Read the Total Economic Impact™ of Microsoft Foundry, a commissioned study conducted by Forrester Consulting." No analyst ranking badge.

**CTAs.** "Get started with Azure", "Build with Foundry", "See Foundry in action". Closing: "Get started with Azure", "Explore Foundry".

**Governance, evaluation, observability.** Grouped under one name, "Foundry Control Plane", with three items:
- "Govern every agent, tool, and knowledge source from a unified control plane": "A single governed control plane integrated natively with Entra, Purview and Defender."
- "Monitor, evaluate, and optimize every agent in real-time": "End-to-end tracing built on OpenTelemetry captures every agent interaction in production with built-in evaluators for coherence, relevance, groundedness, and safety."
- "Protect every agent with customizable trust controls": "Simulate, detect, and mitigate content and security risks at runtime, including prompt attacks, hallucinations, and sensitive data leakage."

**Cost, routing, fine-tuning.** In the "Models" tab: "Customize and upgrade models with ease" ("Train, fine-tune, distill, and automatically upgrade models with minimal coding.") and "Optimize performance and costs with real-time model routing" ("Intelligent model routing dynamically selects the best model for each task, enabling real-time optimization without application rewrites."). Pricing: "Foundry pricing is based on the individual services and features you access and use. Each service has its own billing model and price."

**Presentation notes.**
- The "Foundry" prefix on every part makes the parts read as one product family.
- Each capability item is one headline, one sentence and one link.
- The part count reads 5, 7, 9 or 13 depending on whether the reader is in the tabs, the FAQ, the nav or the tab contents.
- Two different hero subheads exist in the same document.
- Image alt text and link labels still say "Azure AI Foundry".

### 2b. Foundry Agent Service

**Hero.** H1: "Foundry Agent Service". Subhead: "Build, connect, and scale intelligent agents—open, integrated, and enterprise-ready." Second line: "Deploy and orchestrate AI agents at scale with governance, observability, and enterprise integration."

**Sections.** "Run production agents on a trusted, managed platform"; "Discover tools and capabilities to build your own agents" (9 features: "Hosted agents", "Open standards", "Built-in memory", "Toolbox", "Voice Live integration", "Entra Agent ID integration", "Observability and guardrails", "One-click publishing", "Private networking"); "Built-in security and compliance"; pricing; "Azure products work better together"; customer quotes; resources.

**Proof.** Quotes from BMW, AON, KPMG and Commerzbank. KPMG: "the governance and observability in Azure AI Foundry provide what KPMG firms need to be successful in a regulated industry."

**CTAs.** "Get started with Azure", "Create with Microsoft Foundry".

**Notes.** The first section states the runtime offer in one sentence: "Bring your preferred framework and model, then deploy with one command to a session-isolated managed runtime with built-in identity and observability so teams ship faster with less infrastructure glue."

---

## 3. Google: Gemini for business (Gemini Enterprise) and Gemini platform (Vertex AI and Agent Builder)

Google renamed both products. The release notes state: "Vertex AI is now part of Gemini Enterprise Agent Platform." "Agent Builder is now part of Gemini Enterprise Agent Platform." "Agent Engine is now Agent Runtime." "Memory Bank is now Agent Platform Memory Bank." The marketing pages use shorter names: "Gemini for business" at `/gemini-enterprise` and "Gemini platform" at `/products/gemini-enterprise-agent-platform`.

### 3a. Gemini for business

**Hero.** Page title: "Gemini for Business: The Universal Work Agent | Google Cloud". H1: "Meet Gemini. One universal agent for the way you work." Subhead: "Gemini works across your email, docs, code, data, and business apps, so you can hand off the work instead of supervising it."

**Category noun.** "One universal agent" and "The Universal Work Agent". The global nav describes it as "Secure platform to discover, create, run, and govern AI agents for employees." The page body rejects the platform frame: "There is no platform to stand up and no agent to assemble. You turn it on and it starts working with what you already have."

**Structure.** One product with no named components on the overview page. Editions appear only in the FAQ and footnotes: "Gemini Enterprise Plus edition" and "Available in Gemini Enterprise Standard and Plus editions." The Agents tab groups agents by who made them: "Google-made agents", "Make your own agents", "Partner-made agents". Its H1 is "Create, deploy, and govern AI agents on our single, secure platform".

**Navigation.** Product sub-nav: "Overview", "Agents", "Connectors", "Resources", "Contact sales". Global "Products" > "Featured Products" lists "Gemini for business" and "Gemini platform" first. The "AI and Machine Learning" group lists "Gemini platform", "Gemini for business", "Gemini for customer experience", "Model Garden", "Customer Experience Agent Studio", "Agent Search" and others. The "Solutions" > "Artificial Intelligence" group lists "Gemini for enterprise" ("Unified agentic portfolio for your entire organization").

**Section sequence (8 sections after the hero).**
1. "Don’t let more agents make more work for you."
2. "Gemini is always up to speed."
3. "You hold the keys."
4. "The best model for the job. Even when it isn't ours."
5. "Any role, any industry. Gemini wears many hats." (Sales, Marketing, Engineering and operations, Financial services, Legal)
6. "An agent is only as good as the stack it's built on."
7. "Gemini plugs into what you’re already using."
8. FAQ

**Lead audience.** Business user and business buyer. The page opens on a problem the buyer has: "Today almost every tool has an agent. Each one knows a sliver of your business and none of them talk to each other. You end up managing agents instead of the agents managing the work."

**Proof.** No customer logos, customer stories, statistics or analyst badges in the static HTML. The integration list stands in for proof: "Microsoft 365, Slack, Confluence, Google Workspace, GitHub, Jira, Salesforce, ServiceNow, BigQuery, HubSpot, Notion, Asana." The FAQ cites "Over 100 supported integrations".

**CTAs.** Hero: "Contact sales" only. FAQ: "try Gemini Enterprise Plus edition at no cost for 30 days without sales assistance."

**Governance, evaluation, observability.** "You hold the keys.": "Gemini runs under each person's existing permissions, approved by your security team, and leaves a complete audit trail."

**Cost, routing, fine-tuning.** "Set a budget cap per project and your agent pauses instead of overspending. Any costs track to each team." "The best model for the job. Even when it isn't ours.": "Frontier models, open models, or the one you trained yourself, all under one set of permissions and one bill. Gemini routes each job to whichever fits, so you pay frontier rates only where they earn it while smaller models return routine work faster."

**Presentation notes.**
- Every H2 is written in the buyer's terms, for example "You hold the keys." and "Gemini is always up to speed."
- Routing and budget caps are written as buyer outcomes ("your agent pauses instead of overspending") with no feature name.
- Long-running work appears as an outcome: "Lengthy jobs run on their own secure machine in Google Cloud. So even if you log off for the day, you know Gemini will have it done when you get back."
- A disclaimer states: "Not every feature shown on this page is available right now."
- Five names appear for related things: "Gemini for business", "Gemini Enterprise" editions, "Gemini for enterprise", "Gemini platform" and "Gemini Enterprise Agent Platform". "Gemini" also names the model family.

### 3b. Gemini platform (formerly Vertex AI and Agent Builder)

**Hero.** Page title: "Gemini platform | Google Cloud". H1: "Gemini platform". H2: "Innovate, build, and deploy enterprise-ready agents and apps". Subhead: "Gemini platform enables technical teams to build agents that can transform enterprise applications and workflows into powerful agentic systems."

**Category noun.** "our open and comprehensive platform that empowers businesses to rapidly build, scale, govern and optimize enterprise-grade agents grounded in your enterprise data." Global nav: "Unified platform for ML models, generative AI, and agent building."

**Structure.** One platform with many named tools. "Product highlights" shows 3 links: "Accelerate agent development with unified data and AI", "Build generative AI apps quickly with Gemini", "Train, test, and tune ML models on a single platform". "How It Works" lists 4 "options": "Gemini platform", "Agent Studio", "Model Garden", "Custom training". The features section names Google Antigravity, Model Garden, Model Evaluation service, Notebooks (Colab Enterprise or Workbench), Training, Prediction, Pipelines, Model Registry, Feature Store and the Agent Development Kit (ADK).

**Navigation.** Page header links: "Try Gemini platform", "Documentation", "Sample code and notebooks", "Release notes". Global nav as in 3a.

**Section sequence (11 sections after the hero).**
1. "Product highlights"
2. Features: "Build, scale, govern, and optimize enterprise grade AI agents"; "Agent-powered development and workflows"; "200+ Google and third-party AI models and tools"; "Open and integrated AI platform"; "MLOps for predictive and generative AI"
3. How It Works
4. Common Uses (five tabs, with a Python code sample)
5. Generate a solution (AI-generated architecture tool)
6. Pricing (table)
7. Proof-of-concept CTAs
8. Business Case (GA Telesis quote)
9. Related content
10. Analyst reports
11. FAQ

**Lead audience.** Developer and data scientist ("technical teams"). The page shows a code sample, notebooks, MLOps tools and per-unit prices.

**Proof.** GA Telesis CEO quote. Analyst reports: "Google named a Leader in the 2025 IDC MarketScape for Worldwide GenAI Life-Cycle Foundation Model Software." "Google Named a Leader in the Gartner Magic Quadrant™ for AI Application Development Platforms, Q4 2025." "Google named a leader in the Forrester Wave™: AI/ML Platforms, Q3 2024."

**CTAs.** "Build in Gemini platform", "Contact sales"; "Get started for free" ("New customers get up to $300 in free credits").

**Governance, evaluation, observability.** "Our Model Evaluation service provides enterprise-grade tools for objective, data-driven assessment of generative AI models." "Scale agents from Gemini platform to your organization": "Use Gemini to securely register, manage, and govern your custom-built agents." The pricing FAQ names "Model Armor" and "Observability" as separately metered.

**Cost, routing, fine-tuning.** "customize models to your use case with a variety of tuning options". Pricing FAQ: "standard Pay-as-you-go (PayGo), discounted Flex PayGo for latency-tolerant jobs, and premium Priority PayGo for higher reliability—or via Provisioned Throughput subscriptions". Infrastructure is "metered via three unified dimensions: Agent Compute (vCPU), Agent Memory (RAM), and Agent Storage (GiB)".

**Presentation notes.**
- Agent copy sits next to custom training, notebooks and MLOps [inferred: the Vertex AI page layout carried over under the new name].
- "How It Works" lists "Gemini platform" as one of the options inside Gemini platform.
- Google splits its audience across two pages. Gemini for business addresses employees and buyers. Gemini platform addresses technical teams. The Agents tab connects them: "Build custom agents using the new Agent Studio or Agent Development Kit (ADK) in Gemini platform and govern them in Gemini."

---

## 4. Databricks: Agent Bricks and Databricks AI

### 4a. Agent Bricks

**Hero.** Eyebrow: "AGENT BRICKS". H1: "Production AI agents". Subhead: "Unified platform to build and govern AI agents that continuously improve."

**Category noun.** "Unified platform". FAQ: "Agent Bricks is a unified platform for building and governing AI agents that continuously improve." Agent Bricks sits inside the "Databricks Data + AI Platform".

**Structure.** A named product inside a larger platform. Benefits block, 3 items: "Agents that know your data", "Use OpenAI, Anthropic, Google and open source models", "Govern every agent, model and tool from one place". Platform block, 7 tabs: "Omnigent on Databricks", "Model Choice", "Develop AI Agents", "AI-Ready Data", "Integrate External Systems", "Unified Governance", "Deploy Agents". Named parts inside the tabs: Omnigent, Unity AI Gateway, MLflow, Supervisor Agent, Knowledge Assistant, AI Playground, Lakebase, Unity Catalog, Databricks Apps. Related products: Genie One, Document Intelligence, Databricks Apps, Model Serving, AI Search, Unity Catalog.

**Navigation.** Top nav: "Why Databricks", "Product", "Solutions", "Resources", "About". "Product" > "Databricks Data + AI Platform" lists 12 entries, including "Artificial Intelligence" ("Build and deploy ML and GenAI applications") and "Governance" ("Unified governance for all data, analytics and AI assets"). "Solutions" > "Cross Industry Solutions" lists "AI Agents" and "AI Governance". Agent Bricks has no top-level nav entry; it is reached through "Artificial Intelligence". Page sub-nav: "Benefits", "Use Cases", "Customer Stories", "Related Products", "Related Content".

**Section sequence (12 sections after the hero).**
1. "Manage agent sprawl and build agents with confidence"
2. "Operationalizing Agent Fleets at Scale" (promo) and webinar
3. "TOP TEAMS SUCCEED WITH AGENT BRICKS" (logo strip; logos not in the static HTML)
4. "Build, govern and scale agents with Agent Bricks" (7 tabs)
5. Customer and resource cards
6. "Explore Agent Bricks demos"
7. "Usage-based pricing keeps spending in check"
8. "Discover more" (related products)
9. "Take the next step"
10. "Related content"
11. "Agent Bricks FAQ"
12. "Ready to become a data + AI company?"

**Lead audience.** Buyer problem first ("Manage agent sprawl"), then developer detail in the tabs ("Build your way with your preferred IDE and frameworks like LangChain, LangGraph or LlamaIndex").

**Proof.** The logo strip header is present; logo names are not in the static HTML. The customer cards on this page are marketing-themed: "PetSmart used AI-powered marketing to lift bookings 22% and autoship transactions 13%"; "Reckitt cut concept creation by up to 60% and sped localization by 30% with Databricks"; Adobe. The same cards appear on the Databricks AI page [inferred: a shared site component, unrelated to Agent Bricks]. No analyst badge.

**CTAs.** Hero: "Explore Demos", "Learn More". Header: "Try Databricks". Closing: "Try for free", "Contact Sales".

**Governance, evaluation, observability.**
- "Govern every agent, model and tool from one place": "Only Databricks governs the full stack — from data to AI models — in a single system of record."
- "Govern data and AI agents together in Unity Catalog": "Set organization-wide policies for prompt injection prevention, sensitive data detection and content filtering — all within a single control plane."
- "Launch, scale and evaluate agents with LLM-as-judge": "Capture every interaction, tool call and model invocation with zero code changes. Continuously evaluate quality with LLM-as-judge, custom metrics and human feedback loops."
- Omnigent: "Contextual policies (e.g., progressive safety and cost controls) are enforced at runtime through Unity AI Gateway, and every session is traced in MLflow".

**Cost, routing, fine-tuning.** "Agent Bricks lets you switch models instantly to optimize cost, quality and performance without re-architecting your stack." "Intelligent routing and automatic fallbacks keep agents running even when providers go down." FAQ: "Agent Bricks automatically generates task-specific synthetic data to help optimize agent quality". Pricing: "Only pay for the products you use at per-second granularity."

**Presentation notes.**
- The H1 is three words naming the outcome, and the product name sits in the eyebrow above it.
- The gateway carries four names across the two Databricks pages: "Unity AI Gateway", "Unity Gateway", "AI Gateway" and "Agent Bricks AI Gateway".
- The first platform tab promotes Omnigent, a new item that "runs your agents above the harnesses you already use".

### 4b. Databricks Artificial Intelligence page

**Hero.** H1: "Build and deploy quality AI agent systems". Subhead: "Securely connect your data with any AI model to create accurate, domain-specific applications."

**Category noun.** "AI agent systems"; section heading "A unified platform for building AI agent systems".

**Structure.** Benefits, 3 items: "Agents built on your data", "Custom evaluation", "Governance". Product list, "Tools for end-to-end AI agent systems", with 10 products and a platform link: Agent Bricks, Document Intelligence, Unity Gateway, AI Search, Agent Framework and Evaluation, Model Serving, Model Training, Databricks Notebooks, Managed MLflow, Data Quality Monitoring. Lifecycle tabs, "Build high-quality agent systems": "Prepare Data", "Build Agents", "Deploy Agents", "Evaluate Agents", "Govern Agents".

**Section sequence (10 sections after the hero).** Logo strip ("TOP TEAMS SUCCEED WITH DATABRICKS") and a webinar promo titled "AI Agents at Scale: Governance and Cost Control"; benefits; four customer-result headings; marketing cards; product list; lifecycle tabs; trial promo; training; resources; FAQ.

**Proof.** Customer results as H2 headings: "FactSet: 44% more accurate with an AI agent system"; "Block: $10M in productivity gains from AI agents"; "Intercontinental Exchange: 96% accuracy with AI agents"; "Comcast: 10x lower ML costs for personalized viewing".

**CTAs.** "See AI Use Cases", "Free GenAI Training".

**Governance and evaluation.** "Custom evaluation": "Databricks offers built-in evaluation for agents, supporting any AI model. Measure agent output quality with AI judges, evaluate fixes and redeploy quickly." "Governance": "Enforce guardrails for all of your models, automate access controls, set rate limits and track data lineage across your entire workflow." Unity Gateway: "The control plane for access, security and cost across models, agents, MCPs, tools and coding agents."

**Presentation notes.** Customer results are written as headings that open with the customer name and a number. The lifecycle tabs are five verbs with "Agents" or "Data" as the object.

---

## 5. Salesforce: Agentforce

**Hero.** Page title: "Agentforce: The AI Agent Platform | Salesforce". H1: "Agentforce". A display line reads "with Agentforce", followed by a list "Drive outcomes", "Scale service", "Resolve cases" [inferred: a rotating headline that reads "Drive outcomes with Agentforce", "Scale service with Agentforce", "Resolve cases with Agentforce"]. Body: "Agentforce is the AI agent platform that delivers 24/7 autonomous support at enterprise scale. Lose the rigid chatbots and hold times. Extend agents anywhere customers are: On the web, on the phone, or in apps. Let humans do what they do best, and let Agentforce do the rest." Six demo tiles follow, each with three actions: Customer Service, Contact Center, Field Service, Employee Service, Sales Service, IT Service.

**Category noun.** "the AI agent platform". The FAQ also calls it "a proactive, autonomous AI application". The home page labels Agentforce "Digital Workforce" and defines it as "The platform for building and running agents."

**Structure.** One named product with named features.
- "Five new ways to put agents to work": "Purpose-built agents", "Long-Horizon Runtime", "Agent Optimizer", "AI Skills in Coworker", "Multi-Agent Orchestration". Each has an eyebrow (the feature name) and a verb headline ("Start ready for the job", "Keep work moving", "Improve every agent", "Teach once, work everywhere", "Turn agents into teams").
- "Learn more about the Agentforce Platform.", 7 items: "Agent Development Lifecycle", "Agent Builder", "Agent Script", "Agentforce Voice", "Agentforce Observability", "Agentforce MCP Support", "Multi-Agent Orchestration".

The Salesforce home page presents the company offering as a layered stack, each layer with an eyebrow and a one-sentence definition:

| Layer | Eyebrow on the home page | Definition (verbatim) |
|---|---|---|
| AIforce | "Live Interface" | "The harness that lets any agent work inside Salesforce data, rules, and permissions from wherever teams already choose to work." |
| Agentforce | "Digital Workforce" | "The platform for building and running agents." |
| Customer 360 | "Apps, Semantics & Workflow Intelligence" | "The application layer of business rules, workflows, semantics, and operating logic." |
| Data 360 | "Integration, Federation, and Harmonization" | "Federates, integrates, and harmonizes enterprise data so agents have trusted context to work from." |
| Salesforce Platform | "Platform" | "Everything your business runs on, your data, models, and workflows, are connected from the start with trust that is built-in, not bolted on." |

The stack image's alt text: "An infographic describing the architecture of Salesforce products. The base in the Salesforce platform, with workflows, AI, and security."

**Navigation.** Global nav "Products" > "Agentforce", tagline "Humans with Agents drive customer success together.", entries: "Explore Agentforce", "How Agentforce works", "Why Agentforce?", "Agentforce Builder", "Agentforce Voice", "Agentforce Dev Tools", "AgentExchange", "Agentforce Operations", "Customer Stories", "Use Cases", "Agentforce Pricing". Agentforce is the first entry in the Products menu, ahead of Sales, Service, Marketing, Commerce, Analytics, Slack, Small Business, Data and Platform. "Platform" lists "Headless Toolkit", "AIforce", "Agentforce & AI App Development", "Informatica", "MuleSoft", "Flow Automation", "Heroku".

**Section sequence (9 sections after the hero).**
1. "Five new ways to put agents to work"
2. "Over 18K companies already run on Agentforce. Join them." (12 logos)
3. Four link cards: "Why Agentforce", "How Agentforce Works", "Experience Agentforce", "Explore Customer Proof"
4. "Better outcomes for everyone. That's the point." (six use cases, each with a "Benefit:" line)
5. "Learn more about the Agentforce Platform." (7 features)
6. Analyst block: IDC MarketScape and G2
7. "Unlock your Agentforce potential." (resources)
8. "Ready to take the next step with Agentforce?" ("Build agents fast.", "Get expert guidance.", "Talk to a rep.")
9. "Agentforce Frequently Asked Questions"

**Lead audience.** Business buyer. The hero names service outcomes and the demo tiles list business tasks ("Resolving open case | Drafting follow-up email | Escalating to specialist").

**Proof.** "Over 18K companies already run on Agentforce." Logos: OpenTable, SharkNinja, Indeed, 1800 Accountant, Heathrow, Equinox, Bionic, Fujitsu, Finnair, Prudential, Engine, Good360. "Salesforce is a Leader in Agentic AI Platforms": "Discover Salesforce’s position in the IDC MarketScape: Worldwide Agentic AI Platforms 2026 Vendor Assessment." G2: "The #1 Leader by G2 for: AI Agents, AI Customer Support Agents, AI Agent Builders, Conversational Interface Agents". Home page: "33 % increase in employee productivity" ("Source: 2025 Salesforce Success Metrics Global Highlights").

**CTAs.** Hero: "Access all demos". Closing: "Watch demos", "See how", "Contact us". Home page: "Start for free", "Watch demo".

**Governance, evaluation, observability.** "Agentforce Observability": "Monitor, analyze, and optimize agent performance in near real time so you can deliver faster resolutions, higher accuracy, and better customer experiences." "Agent Optimizer": "Find bottlenecks, understand performance, and get actionable recommendations from a built-in tuning partner." The How Agentforce Works page has four H2s in lifecycle order: "Build reliable, powerful AI agents", "Test AI agents thoroughly and deploy with confidence", "Monitor, analyze, and optimize AI agents", "Trusted AI, built-in".

**Cost, routing, fine-tuning.** Pricing appears only in the FAQ: "Every Salesforce customer can get started with Agentforce for free, for any use case, with Salesforce Foundations. Our pricing options include Flex Credits, Resolutions, or per-user licensing". No model routing or fine-tuning copy on the page.

**Presentation notes.**
- Long-running work is a named feature with an outcome headline: "Long-Horizon Runtime", "Keep work moving", "Let agents pursue goals across days and weeks, retain context, adapt their plans, and complete multi-touch workflows with human oversight."
- Feature cards pair a product-name eyebrow with a plain verb headline.
- The "Product Recommendation" use case carries the same body text as "Event Support".
- The FAQ still explains "Agentforce (formerly Einstein Copilot)" and Einstein.

---

## 6. NVIDIA: AI Enterprise, NeMo and Agent Toolkit

### 6a. NVIDIA AI Enterprise

**Hero.** Page title: "NVIDIA AI Enterprise | Cloud-native Software Platform | NVIDIA". H1: "NVIDIA AI Enterprise". Subhead: "Accelerate and optimize your production AI development and deployment."

**Category noun.** "a fully supported, production-ready, commercial software suite". Nav: "Enterprise AI software suite for data center deployments".

**Structure.** A suite. The section "Accelerate Agentic and Physical AI With Supported, Secure Components" names three components: NVIDIA NeMo ("Build and Manage Agentic AI"), NVIDIA Omniverse ("Develop and Simulate Digital Twins"), NVIDIA Run:ai ("Run AI Workloads at Scale"). NIM microservices and NVIDIA Blueprints appear throughout. The section "Production-Ready Software for Agentic and Physical AI" is a stack diagram image (alt "AI Enterprise software stack") whose labels are not in the HTML.

**Navigation.** "Cloud and Data Center" > "Software" > "AI Enterprise Suite". The Artificial Intelligence nav lists it under "Platforms" > "NVIDIA AI Enterprise". Page sub-nav: "Overview", "Benefits", "Reference Architectures", "Production-Ready AI", "Use Cases", "Starting Options", "Resources", "Next Steps".

**Section sequence (11 sections after the hero).** "The Reliable and Secure Path for AI in Production"; "Accelerate and Simplify Production AI" (4 benefits); "Production-Ready Software for Agentic and Physical AI" (diagram); "Full-Stack NVIDIA Validated Designs"; "Smarter Business. Accelerated With NVIDIA AI."; "Accelerate Agentic and Physical AI With Supported, Secure Components"; "Reference Workflows for Production Agentic and Physical AI"; "Powered by NVIDIA AI Enterprise" (customer stories); "Get Started With NVIDIA AI Enterprise" ("Try", "Build", "Deploy"); "Find More NVIDIA AI Enterprise Resources"; "Next Steps".

**Lead audience.** Infrastructure and IT buyer. Benefit copy is about GPUs: "Increase GPU availability for data scientists by up to 10x", "Maximize GPU utilization up to 5x", "Increase AI workload throughput by up to 20x on existing infrastructure."

**Proof.** Amgen, ServiceNow, Amdocs stories. No analyst badge.

**CTAs.** "Get Started", "Activate Your License". Starting options: "Go to Free APIs", "Explore Catalog", "Request a Free 90-Day License".

**Governance and cost.** "Centralize policy, governance, and visibility to support efficient, cost-controlled, and high-performance scaling." NeMo "includes powerful, ready-to-use microservices, model training, evaluation, and guardrailing tools".

### 6b. NVIDIA NeMo

**Hero.** Page title: "NeMo | Optimize, Specialize, and Govern AI Agents | NVIDIA". H1: "NVIDIA NeMo". Subhead: "Accelerate AI agent specialization, optimization, and governance with an open suite of libraries and agent skills."

**Category noun.** "NVIDIA NeMo™ is a collection of modular, open libraries with skills for accelerating AI agent specialization, optimization, and governance." Nav: "AI Agents - NeMo", "Software suite to build, monitor, and optimize AI agents across their lifecycle".

**Structure.** Lifecycle groups with 20 named libraries:
- "Build"
  - "Prepare AI-ready data": NeMo Anonymizer, NeMo Curator, NeMo Data Designer, NeMo Safe Synthesizer, NeMo User Sim
  - "Select the right model": NVIDIA Nemotron, NeMo Evaluator, NeMo Switchyard
- "Deploy and Govern"
  - "Deploy your agent with maximum performance": NVIDIA NIM
  - "Stay grounded in data and apply guardrails": NeMo Guardrails
  - "Validate agent and model safety before launch": garak
- "Train and Optimize"
  - "Train your model with reinforcement learning": NeMo AutoModel, NeMo Gym, NeMo Megatron Bridge, NeMo RL
  - "Optimize your AI agent": NeMo Compass, NeMo Eval Author, NeMo Fabric, NeMo Helix, NeMo Relay

**Navigation.** "Artificial Intelligence" top menu: "Solutions", "Software", "Platforms", "Use Cases", "Resources". Software entries pair a job with a brand: "Agentic AI Models - Nemotron", "AI Agents - NeMo", "AI Blueprints", "AI Inference - Dynamo", "AI Inference - NIM", "AI Microservices - CUDA-X", "Decision Optimization - cuOpt", "Physical AI - Cosmos".

**Section sequence (9 sections after the hero).** "What Is NVIDIA NeMo?"; "Tools and Skills for Accelerating Specialized AI Agent Optimization"; "How NeMo Is Being Used"; "Explore the Benefits of NVIDIA NeMo for Agentic AI"; "Ways to Get Started With NVIDIA NeMo" (numbered 1, 2, 3); "How Industry Leaders Are Driving Innovation With NeMo"; "Leading Adopters Across All Industries"; "The Latest in NVIDIA NeMo Resources"; "Ready to Get Started?".

**Lead audience.** Developer and ML engineer. CTAs point to documentation and GitHub.

**Proof.** Customer stories in the carousel include Shell, AI Sweden, Amazon, Amdocs, AT&T, AWS, Accenture, Azure, Bria, Cohesity, CrowdStrike and Dell. AT&T: "AT&T turned to NVIDIA NeMo™ microservices to build a feedback-driven AI platform that continuously improves performance while optimizing cost, speed, and compliance."

**CTAs.** "Get Started", "Documentation", "GitHub".

**Governance, evaluation, observability.** "NeMo Evaluator": "Benchmark and test models and agents using academic, LLM-as-a-judge, and custom evaluations." "NeMo Guardrails": "Enhance safety, compliance, and control across AI interactions." "garak": "LLM and agent vulnerability scanner." "NeMo Relay": "Capture agent trajectories across tools, models, memory, and handoffs to debug, govern, and optimize runs."

**Cost, routing, fine-tuning.** "NeMo Switchyard": "Dynamically route each AI request to the right model based on cost, latency, and quality." "Optimize your AI agent": "Observe every agent run from end to end, then turn those traces into improvements. Debug faster, identify bottlenecks, and optimize cost, latency, and accuracy without changing your framework." "NeMo AutoModel": "Fine-tuning library for model customization of day-zero Hugging Face models."

**Presentation notes.** NeMo is the closest structural match to Akka Verify and Akka Optimize among the pages surveyed. It presents evaluation, guardrails, routing and trace-driven optimization as one lifecycle, and names 20 libraries on one page to do it.

### 6c. NVIDIA Agent Toolkit (Agentic AI Solutions page)

**Hero.** H1: "Transform Your Business With Agentic AI". Subhead: "Build specialized AI agents that use your enterprise knowledge and operate within boundaries you define—with NVIDIA Agent Toolkit."

**Category noun.** "agentic AI" as the category; "NVIDIA Agent Toolkit—open models, tools, skills, and libraries, along with a secure runtime".

**Structure.** "Build With NVIDIA Agent Toolkit" shows four parts, each labelled with a plain noun, with brand names inside the description:
- "Models": NVIDIA Nemotron, NVIDIA Cosmos, NVIDIA NIM
- "Tools and Skills": NVIDIA verified skills, NVIDIA Agent Knowledge Foundation, NVIDIA NeMo Agent Tools, NVIDIA BioNeMo, NVIDIA Omniverse, NVIDIA PhysicsNeMo
- "Blueprints": NVIDIA NemoClaw, NVIDIA AI Factory
- "Runtime": NVIDIA OpenShell ("an open source runtime with policy-based controls over files, networks, credentials, and tools"), NVIDIA NemoClaw

Benefits block, 4 items: "Faster Time to Production", "Built for Enterprise Scale", "Modular by Design" ("Take the whole stack or layer in individual components—either way, you're building on a foundation that scales."), "Trust Through Transparency".

**Section sequence (7 sections after the hero).** "What Is Agentic AI?"; "Agentic AI Is Transforming Every Enterprise" (videos); "Build AI Agents You Can Customize and Control"; "Build With NVIDIA Agent Toolkit"; "Digital Coworkers at Work Across Industries"; "How Industry Leaders Are Driving Innovation With Agentic AI"; "The Latest in Agentic AI Resources".

**CTAs.** "Get Started"; secondary links "Video", "Blog", "For Developers".

**Presentation notes.** NVIDIA uses three overlapping names on its pages: "NeMo", "NeMo Agent Tools" and "NVIDIA Agent Toolkit". Search results also surface "NeMo Agent Toolkit" (formerly AgentIQ). The toolkit has four parts and about 12 brand names inside them.

---

## 7. IBM: watsonx Orchestrate and watsonx.governance

### 7a. IBM watsonx Orchestrate

**Hero.** H1: "IBM watsonx Orchestrate". Subhead: "A comprehensive agent management platform to build and manage all your AI agents in one control plane."

**Category noun.** "agent management platform" and "control plane". Secondary hero link: "Insights on the agentic control plane". Overview: "IBM watsonx Orchestrate is an agent management platform designed to help build, deploy, orchestrate, manage and govern AI agents — wherever they are built or run."

**Structure.** One product, presented three ways on one page:
- Five outcome statements under "More agents shouldn't mean more chaos": "Orchestrate everything" ("All your agents, working together seamlessly."), "Create total visibility", "Set the rules", "Control cost and risk", "Scale what works".
- Six feature tabs under "Bring every agent under control": "Discover more AI agents", "Orchestrate AI agents and workflows", "Evaluate AI agent quality", "Govern all of your AI agents", "Control costs", "Mitigate risk".
- Four pricing tiers: "Trial" (free trial), "Essentials" ("Starting at $530.00 USD Per month"), "Standard" ("Starting at $6,360.00 USD Per month"), "Premium" ("Contact us"). "Control plane" appears in every tier's feature list; "Evaluation/observability" appears in the Trial list.

**Navigation.** IBM masthead (from the page's embedded nav JSON): "Software" > "Artificial intelligence": "AI coding agent", "Maximo Application Suite", "watsonx", "watsonx Orchestrate", "watsonx.data", "watsonx.data integration", "watsonx.data intelligence", "watsonx.governance". Page sub-nav: "Overview", "Features", "Use cases", "Case studies", "Pricing", "Resources", with a sticky "Book a live demo". The same masthead lists "Verify" under "Security".

**Section sequence (10 sections after the hero).**
1. Overview: "More agents shouldn't mean more chaos" (5 outcomes, IDC badge)
2. "Built for the leaders responsible for AI at scale" ("Different priorities. One platform."; personas "IT leaders", "Information security leaders", "AI leaders")
3. Features: "Bring every agent under control" (6 tabs)
4. "See watsonx Orchestrate in action" (interactive demo)
5. Use cases: "Start where work gets stuck" (7 functions)
6. Case studies: "Real work. Measurable results."
7. "Keep your stack. Add control."
8. Pricing: "Find the right plan for you"
9. Resources: "Find the support you need"
10. Closing: "See your agent estate under control"

**Lead audience.** Business and IT leadership. The page names three buyer personas before it shows features.

**Proof.** IDC: "See why IBM watsonx Orchestrate was named a Leader in the IDC MarketScape for Worldwide Agentic AI Platform Software". Case studies with one number each: Riyadh Air "59" "workstreams integrated across a growing parter ecosystem"; UFC "3x" "estimated increase in the volume of insights generated"; Recording Academy "80%" "increase in ticketing efficiency". Resources: "2025 Gartner® Magic Quadrant™ for AI Application Development Platforms" (Leader); an Omdia report on "a Unified Control Plane".

**CTAs.** Hero: "Start free trial", "Insights on the agentic control plane". Sticky and closing: "Book a live demo", "Start free trial".

**Governance, evaluation, observability.** "Evaluate AI agent quality": "Track response reliability and tool-call success to identify where agents succeed, fail and need improvement." "Govern all of your AI agents": "Govern agents centrally instead of one environment at a time." "Mitigate risk": "Enforce controls for risks such as sensitive or personally identifiable information as work is executed."

**Cost, routing, fine-tuning.** "Control costs": "See where agent activity is driving AI consumption with visibility into token usage and LLM calls. Track usage over time to better understand and manage the cost of your agent portfolio." No routing or fine-tuning copy.

**Presentation notes.**
- The page sells management of agents built elsewhere: "including agents running in environments such as Amazon Bedrock"; "Keep your stack. Add control."
- Outcome statements are verb phrases a buyer can repeat.
- Dollar pricing is on the product page.
- The Orchestrate page body does not name watsonx.governance; that name appears only in the embedded nav data. Orchestrate presents its own governance and evaluation features.

### 7b. IBM watsonx.governance

**Hero.** H1: "IBM watsonx.governance". Subhead: "Governance that transforms AI investments into measurable business value".

**Category noun.** Overview: "The catalyst for AI growth". "IBM watsonx.governance helps enterprises govern any AI, anywhere with real-time visibility, enterprise controls, and continuous accountability, powered by AI-native governance and enterprise-grade GRC."

**Structure.** Three feature tabs under "AI governance, reimagined": "Visibility", "Control", "Accountability". Eight use cases.

**Section sequence (12 sections after the hero).** Overview; "Recognized by analysts"; "Prepare for the next era of AI governance"; Features; "watsonx.governance in action"; "AI value. Proven at scale."; Specifications ("The widest range of governance frameworks"); Use cases; Integrations; Case studies; Resources; Pricing.

**Proof.** Analyst block placed second: "IBM recognized as a Leader in 2026 Gartner® Magic Quadrant™ for AI Governance Platforms" ("Gartner’s first-ever Magic Quadrant for AI Governance Platforms"); "IBM named a Leader in the 2026 IDC MarketScape for Worldwide AI-Enabled Financial Governance, Risk, and Compliance"; "IDC Marketscape named IBM a Leader in Unified AI Governance Platforms"; "IBM named a Leader in The Forrester Wave™: AI Governance Solutions"; iF "GOLD AWARD 2025". Statistics: "150% increase in operational efficiency", "2,700+ AI use cases governed at scale", "62% reduction in processing time", "50% reduction in internal audit fees". Framework logos: EU AI Act, NIST AI, ISO 42001, Data & Trust Alliance. Case studies: Zurich, Infosys, Careerforce Pro, US Open, IBM, Banco do Brasil.

**CTAs.** "Start free trial", "Book a live demo".

### 7c. IBM watsonx portfolio page

H1: "IBM watsonx". The page groups 10 products under four H2 labels: "Generative AI" (watsonx.ai), "Data and analytics" (watsonx.data, watsonx.data integration, watsonx.data intelligence, watsonx BI), "AI assistants and agents" (watsonx Orchestrate, IBM Bob, watsonx Code Assistant Ansible Lightspeed, watsonx Code Assistant for Z), "Governance" (watsonx.governance). Each product has a one-line tagline, for example watsonx.governance: "Mitigate the risks. Meet the regulations."

**Positioning of governance beside Orchestrate.** IBM sells watsonx.governance as a separate product under its own "Governance" group, and gives Orchestrate its own control-plane governance. The two pages do not cross-reference each other in body copy.

---

## Synthesis

### Hero formula

| Vendor page | H1 | Subhead pattern |
|---|---|---|
| AWS AgentCore | Product name | "The platform for production AI agents." plus three fragments |
| AWS Bedrock | Product name | "The platform for building ... at production scale" |
| Microsoft Foundry | Product name | "[Product] is a unified platform to build, ground, and govern ..." |
| Foundry Agent Service | Product name | Verb triplet plus three adjectives |
| Gemini for business | Claim ("Meet Gemini. One universal agent for the way you work.") | What it does, in user terms |
| Gemini platform | Product name | Verb list, audience named ("technical teams") |
| Databricks Agent Bricks | Outcome ("Production AI agents") | "Unified platform to build and govern AI agents that continuously improve." |
| Databricks AI | Outcome ("Build and deploy quality AI agent systems") | Data plus any model |
| Salesforce Agentforce | Product name, with rotating outcome line [inferred] | "the AI agent platform that delivers ..." |
| NVIDIA AI Enterprise | Product name | Verb pair ("Accelerate and optimize ...") |
| NVIDIA NeMo | Product name | "Accelerate AI agent specialization, optimization, and governance ..." |
| NVIDIA Agentic AI | Outcome ("Transform Your Business With Agentic AI") | Product named at the end ("with NVIDIA Agent Toolkit") |
| IBM watsonx Orchestrate | Product name | "A comprehensive agent management platform to ..." |
| IBM watsonx.governance | Product name | Business value claim |

- Ten of the 14 pages use the product name as the H1 and put the category claim in the subhead.
- The subhead follows one template on most pages: category noun, then a verb list, then "agents". Verb lists: "build, connect and optimize" (AWS); "build, ground, and govern" (Microsoft); "build, scale, govern and optimize" (Google, in the first feature heading); "build and govern" (Databricks); "build, deploy, orchestrate, manage and govern" (IBM, in the overview); "specialization, optimization, and governance" (NVIDIA NeMo).
- "Govern" or "governance" appears in the hero or first section of Microsoft, Google (Gemini platform and the Agents tab), Databricks, NVIDIA NeMo and IBM. AWS uses "Secure at scale" and "Control every call" instead. Salesforce uses neither in the hero.
- Model choice is a headline claim on the AWS, Microsoft, Google and Databricks pages: "Any framework. Any model." (AWS); "Leverage the widest selection of models on any cloud" (Microsoft); "The best model for the job. Even when it isn't ours." (Google); "Use OpenAI, Anthropic, Google and open source models" (Databricks).

### Named parts shown up front

| Vendor page | First structured block | Parts named on the page | Where the full parts list lives |
|---|---|---|---|
| AWS AgentCore | 4 job sections | 0 component names in body copy | Pricing page (13) and FAQ |
| AWS Bedrock | 5 capability tabs | About 10 feature names | Same page |
| Microsoft Foundry | 5 tabs, 13 items | 7 native services plus 15 Azure services | FAQ |
| Gemini for business | Narrative sections | 0 | Agents tab (3 agent sources) |
| Gemini platform | 3 highlights | 4 "options" plus about 10 tools | Same page |
| Databricks Agent Bricks | 3 benefits, then 7 tabs | About 9 | Same page |
| Databricks AI | 3 benefits | 10 products, 5 lifecycle tabs | Same page |
| Salesforce Agentforce | 5 "new ways" | 7 platform features | Global nav (11 entries) |
| Salesforce home | 4 layers on a platform | 5 | Same page |
| NVIDIA AI Enterprise | 4 benefits | 3 components plus NIM and Blueprints | Stack diagram image |
| NVIDIA NeMo | 3 lifecycle groups | 20 libraries | Same page |
| NVIDIA Agent Toolkit | 4 parts | About 12 brands | Same page |
| IBM Orchestrate | 5 outcomes, then 6 feature tabs | 6 features, 4 tiers | Same page |
| IBM watsonx.governance | 3 features | 3 | Same page |

- The first structured block holds between 3 and 7 items on every page that has one. Tabs are the most common container (AWS Bedrock, Microsoft, Databricks, IBM).
- Pages that show fewer parts up front move the full list to a second location: AWS to pricing and FAQ, Microsoft to the FAQ, Salesforce to the nav.

### Section order

The recurring sequence is: hero, problem or value statement, capability block, proof, use cases, pricing, resources, FAQ, closing CTA. Pages have between 7 and 12 sections after the hero.

- **Problem first.** Three vendors open with the agent-proliferation problem. Databricks: "Manage agent sprawl and build agents with confidence". IBM: "More agents shouldn't mean more chaos". Google: "Don’t let more agents make more work for you."
- **Proof placement.** Proof comes within the first three sections on AWS Bedrock (100,000 organizations in section 1), Salesforce (18K companies and 12 logos in section 2), Databricks (logo strip in section 3) and IBM Orchestrate (IDC badge in section 1). AWS AgentCore and Microsoft place statistics and logos after the capability sections. Gemini for business shows no proof.
- **Pricing on the product page.** Microsoft, Gemini platform, Databricks and IBM show a pricing section; IBM prints dollar figures. AWS links to a separate pricing page. Salesforce mentions pricing only in the FAQ.
- **FAQ at the end.** Microsoft, Google (both pages), Databricks (both pages) and Salesforce end with an FAQ. AWS keeps the FAQ on its own page. NVIDIA and IBM Orchestrate have none.
- **Persona section.** IBM is the only vendor with a section addressed to named buyer roles.

### Developer-led and buyer-led pages

- Developer-led: AWS AgentCore, Gemini platform, NVIDIA NeMo, Foundry Agent Service. Signals: CLI or documentation as the primary CTA, framework names in the first sections, a code sample (Google).
- Buyer-led: Gemini for business, Salesforce Agentforce, IBM Orchestrate, IBM watsonx.governance, NVIDIA Agentic AI. Signals: outcome headlines, use cases by business function, "Contact sales" or "Book a live demo".
- Mixed: Microsoft Foundry (governance in the hero, developer catalogue below), AWS Bedrock (scale claim first, then capabilities), Databricks (buyer problem first, developer detail in tabs).
- Google separates the two audiences into two products and two pages, and links them with one sentence on the Agents tab.

### Primary and secondary CTAs

- "Get started" is the most frequent primary CTA wording: AWS (2 pages), Microsoft ("Get started with Azure"), NVIDIA (3 pages).
- A demo is the most frequent secondary CTA: "See it in action" (AWS), "See Foundry in action" (Microsoft), "Explore Demos" (Databricks), "Access all demos" (Salesforce), "Book a live demo" (IBM).
- Only Gemini for business uses "Contact sales" as the sole hero CTA.

### Governance, evaluation and observability (the Akka Verify territory)

| Vendor | Name used for the governance and evaluation surface |
|---|---|
| AWS | Separate AgentCore components: "Policy", "Observability", "Evaluations"; Bedrock "Guardrails" and "Automated Reasoning checks" |
| Microsoft | One umbrella: "Foundry Control Plane", with "Observability in Foundry Control Plane" and "Content Safety in Foundry Control Plane" |
| Google | "Model Evaluation service"; governance in Gemini for business; "Model Armor" in the pricing FAQ |
| Databricks | "Unity Catalog" ("a single control plane"), "MLflow", "LLM-as-judge", "Unity AI Gateway" |
| Salesforce | "Agentforce Observability"; testing in "How Agentforce Works" |
| NVIDIA | "NeMo Evaluator", "NeMo Guardrails", "garak", "NeMo Relay", "OpenShell" |
| IBM | Orchestrate features "Evaluate AI agent quality", "Govern all of your AI agents", "Mitigate risk"; separate product watsonx.governance |

- Microsoft, IBM and Databricks converge on the term "control plane" for governance.
- AWS, Microsoft, Databricks, NVIDIA and IBM put evaluation in the same block as tracing or monitoring. Salesforce gives testing and monitoring separate sections on "How Agentforce Works". LLM-as-judge appears by name at Databricks and NVIDIA.

### Cost, routing and fine-tuning (the Akka Optimize territory)

| Vendor | Cost and routing copy |
|---|---|
| AWS Bedrock | Tab "Cost optimization": Model Distillation, Prompt caching, Intelligent Prompt Routing, with percentages |
| AWS AgentCore | "Optimization" names a quality loop from traces, with no cost claim |
| Microsoft | "model router" and fine-tuning inside the Models tab |
| Google | Routing and per-project budget caps written as buyer outcomes; tuning options; PayGo tiers |
| Databricks | Model switching "to optimize cost, quality and performance"; "Intelligent routing and automatic fallbacks"; Unity Gateway covers "access, security and cost" |
| Salesforce | "Agent Optimizer" for performance; no cost or routing copy |
| NVIDIA | "NeMo Switchyard" routes "based on cost, latency, and quality"; trace-driven optimization of "cost, latency, and accuracy" |
| IBM | "Control costs" through token and LLM-call visibility |

- No vendor names a cost product. Cost appears as a tab (AWS Bedrock), a feature line (Microsoft, Databricks, IBM) or a buyer outcome (Google).
- "Optimize" is in use at AWS ("build, connect and optimize", "Optimization"), Salesforce ("Agent Optimizer"), Google ("build, scale, govern and optimize") and NVIDIA ("optimization"). At AWS and Salesforce the word refers to agent quality.

### Presentations that explain a multi-part offering in the fewest steps

**AWS AgentCore overview: organise by job and move the parts list one click down.** The overview has four sections, each named for a job with a two-sentence headline: "Ship fast. Evolve on your terms.", "Connect across your stack. Control every call.", "Debug faster. Optimize smarter.", "Built on AWS. Secure from day one." No section names a component. The 13 component names live on the pricing page and in the FAQ. The hero carries the verb list "build, connect and optimize" that the sections expand.

**Salesforce home page: one line per part, stacked as layers of one platform.** Each part gets a functional eyebrow and a one-sentence definition: "Agentforce" / "Digital Workforce" / "The platform for building and running agents."; "Data 360" / "Integration, Federation, and Harmonization" / "Federates, integrates, and harmonizes enterprise data so agents have trusted context to work from." The reader learns what each named part does before reading any feature.

**NVIDIA Agent Toolkit and the NVIDIA nav: label the slot, then name the brand inside it.** The toolkit is four plain nouns ("Models", "Tools and Skills", "Blueprints", "Runtime"), and product brands appear only inside each description. The nav applies the same rule as "job - brand": "AI Agents - NeMo", "Agentic AI Models - Nemotron", "AI Inference - NIM", "Physical AI - Cosmos".

**IBM Orchestrate: outcomes in the buyer's verbs before features.** Five short verb phrases ("Orchestrate everything", "Create total visibility", "Set the rules", "Control cost and risk", "Scale what works") come before the six feature tabs. IBM also shows dollar prices per tier on the product page.

### Presentations that add steps for the reader

- **Microsoft Foundry.** The part count is 5, 7, 9 or 13 depending on where the reader looks, and two hero subheads coexist in the HTML. Nested names such as "Observability in Foundry Control Plane" make a feature of a feature.
- **Google.** A reader of the Google pages meets "Gemini for business", "Gemini Enterprise" editions, "Gemini for enterprise", "Gemini platform" and "Gemini Enterprise Agent Platform", and "Gemini" also names the model family. "Gemini platform" is listed as an option inside Gemini platform.
- **NVIDIA.** AI Enterprise, NeMo, NeMo Agent Tools and Agent Toolkit overlap, and NeMo alone names 20 libraries.
- **Databricks.** The gateway has four names across two pages.

### Category language

Terms the vendors converge on:
- "platform": in the hero or subhead of AWS (both pages), Microsoft, Gemini platform, Databricks, Salesforce and IBM. NVIDIA says "suite" and "toolkit". Gemini for business rejects the word: "There is no platform to stand up".
- "unified": Microsoft ("unified platform", "unified control plane") and Databricks ("Unified platform", "Unified Governance").
- "production": AWS ("production AI agents", "production scale"), Databricks ("Production AI agents"), NVIDIA ("production AI", "Production-Ready"), Microsoft ("Run production agents").
- "govern" and "governance": Microsoft, Google, Databricks, NVIDIA, IBM.
- "control plane": Microsoft, IBM, Databricks.
- "any model", "any framework": AWS, Databricks, Microsoft, Google.
- Agent proliferation as the problem: "agent sprawl" (Databricks, IBM), "more agents" (Google, IBM).
- "factory": Microsoft "The AI app and agent factory"; NVIDIA "AI Factory" (infrastructure).

Terms the vendors avoid or use only in borrowed form:
- "agentic AI platform" as a self-description. The phrase appears only inside analyst category names: Salesforce cites the "IDC MarketScape: Worldwide Agentic AI Platforms 2026"; IBM cites the "IDC MarketScape for Worldwide Agentic AI Platform Software". Heroes say "AI agents" or "AI agent platform". NVIDIA's solutions page is the one hero that says "Agentic AI".
- "durable", "durability" and "stateful": absent from the body copy of every page fetched. The only occurrence is the Google nav description of Cloud Storage. Long-running work is written as an outcome or a feature name instead: Salesforce "Long-Horizon Runtime" ("pursue goals across days and weeks"); Google "Lengthy jobs run on their own secure machine"; NVIDIA "autonomous, long-running agents".
- "framework" as a self-description. Vendors name third-party frameworks they accept (LangChain, LangGraph, LlamaIndex, OpenAI Agents SDK, Claude Agent SDK, Strands). Microsoft Agent Framework and Google ADK appear as components inside a platform.
- "SDK" as the name of the offering. SDKs appear only as one component.
- "Verify" and "Specify" as product names. IBM's masthead lists a security product named "Verify" under "Security".

### Points that bear on the Akka Agentic AI Platform

- Microsoft's prefix naming ("Foundry Models", "Foundry Agent Service", "Foundry Control Plane") is the closest analogue to the Akka naming (Akka SDK, Akka Specify, Akka Verify, Akka Optimize).
- AWS ("work together or independently"), NVIDIA ("Take the whole stack or layer in individual components") and the Salesforce layer diagram (parts built on a platform base) each present parts as separable or as sitting on a base. Akka product naming rules forbid both framings for the four solutions. The structure of those presentations (job-first sections, slot labels, one-line definitions) can be used without their separability claims.
- Three of the four Akka solution names are verbs (Specify, Verify, Optimize). AWS and Google already build their heroes from verb lists, and "optimize" is the verb with the most competitor use.
- No competitor page uses "durable" or "stateful". Competitors describe the same property in outcome terms ("Keep work moving", "Gemini will have it done when you get back").
