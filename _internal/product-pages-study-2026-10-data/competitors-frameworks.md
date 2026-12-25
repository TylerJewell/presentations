# Website positioning of AI-agent frameworks and durable-execution runtimes

Survey of nine vendor websites, fetched 2026-10-26. Purpose: inform how akka.io presents the Akka Agentic AI Platform and its four solutions (Akka SDK, Akka Specify, Akka Verify, Akka Optimize).

## Method and limits

- Every page listed below was downloaded on 2026-10-26 with `curl` and a desktop Chrome user agent, then parsed to text with headings, links, buttons and code blocks marked. The raw HTML is in `C:\Users\tyler\AppData\Local\Temp\claude\C--Users-tyler-competition\c821d8ee-a846-4faf-823d-fb80f73a09ec\scratchpad\research\raw\` and the extracted text in `C:\Users\tyler\AppData\Local\Temp\claude\C--Users-tyler-competition\c821d8ee-a846-4faf-823d-fb80f73a09ec\scratchpad\research\txt\`.
- WebFetch was run on each vendor home page as a cross-check. Where WebFetch and the raw HTML disagree, this file follows the raw HTML. WebFetch reported the `<title>` as the hero headline for Pydantic and Mastra; the real `<h1>` differs and is recorded below.
- Static HTML omits content that JavaScript renders after load: some dropdown menus, animated counters and tab panels. Each place this applies is marked. Where a value was recovered from an embedded JSON payload, the entry says so.
- No page was rendered in a browser. "Above the fold" means "inside the hero block in DOM order, before the first section heading". That is an inference about layout.
- Quoted copy is verbatim from the fetched HTML, including the vendors' own typos (marked [sic]). Text marked **Inferred** is my reading, not page copy.

### Pages that could not be fetched as requested

| Requested URL | Result | Used instead |
|---|---|---|
| vercel.com/ai-cloud | 404 | vercel.com, vercel.com/ai. The phrase "AI Cloud" appears zero times on the five Vercel pages fetched. A web search on 2026-10-26 still returns older home-page copy "Build and deploy on the AI Cloud" from the search index. |
| pydantic.dev/ai | 404 | pydantic.dev/pydantic-ai |
| crewai.com/enterprise | 404 | crewai.com/agent-management-platform (the target of the nav item "Enterprise"; crewai.com/amp redirects there) |
| orkes.io/agentic | 404 | orkes.io/platform |
| mastra.ai/platform | 404 | mastra.ai/ai-agent-deployment (the target of mastra.ai/cloud) and mastra.ai/pricing |
| llamaindex.ai/framework | redirects to /workflows | llamaindex.ai/llamaindex for the framework page |
| llamaindex.ai/llamacloud | 200, but the page is titled "AI Document Parsing, Extraction & Indexing Software \| LlamaParse" | Recorded as the LlamaParse platform page |
| langchain.com/langsmith | redirects to /langsmith/observability | langchain.com/langsmith-platform for the platform page |

---

## Summary table

| Vendor | Home-page H1 (verbatim) | Category noun claimed | Offering structure | Product entries in top nav | Code or install line in home hero | Primary / secondary hero CTA |
|---|---|---|---|---|---|---|
| LangChain | "Meet LangSmith Engine" | "agent engineering platform" | OSS frameworks + commercial platform under a second brand (LangSmith) | 10 (7 LangSmith + 3 OSS) | No | "Start building" / "Get a demo" |
| CrewAI | "The Enterprise Agent Build & Runtime for the work your business runs on" | "Enterprise Agent Build & Runtime"; meta "The Leading Multi-Agent Platform" | OSS framework + commercial platform, same brand | 2 ("Enterprise", "Open Source") | No | "Book a Demo" / none |
| LlamaIndex | "Turn Any Document Into AI-Ready Context" | "applied AI lab"; "Agentic document processing" | One commercial product (LlamaParse) + OSS parser; framework moved to footer | 2 (LlamaParse, LiteParse) | No | "Try for Free" / "Book a Demo" |
| Pydantic | "Pydantic AI" (product word cycles) + "Build agents you'll actually ship to production" | "the end-to-end AI engineering stack" | OSS libraries + commercial observability + commercial gateway | 3 (Logfire, AI Gateway, Pydantic AI) + a Products dropdown | Yes: `uvx logfire-cli wizard` | "Start Free" / "Explore Enterprise" |
| Vercel | "Agentic Infrastructure" | "Agentic Infrastructure"; "Agent Stack" | Suite of named products, some OSS | 18 in the Products menu (6 under "Agent Stack") | No | "Deploy now" / "Talk to sales" |
| Temporal | "The world's best AI runs on Temporal" | "Durable Execution" | One OSS project + managed hosting (Temporal Cloud) | 2 (Temporal, Temporal Cloud) | No (AI page: yes) | "Get Started for Free" / "Run Locally" |
| Orkes | "Trusted Platform for Production AI" | "Agentic Workflow Platform" | OSS engine + commercial platform + hosting + SDK | 3 (Orkes Conductor, Orkes Cloud, Conductor OSS) | Yes: JSON workflow definition | "Start for free" / "Get a demo" |
| n8n | "Build the agent. Understand its workflow." | "the platform for agents and workflows" | One product; hosting and licence are options | 1 product; menu lists features | No | "Get Started" / "Talk to sales" |
| Mastra | "Build AI agents" | "the leading TypeScript agent framework" | OSS framework + hosted platform + source-available enterprise features | 4 (Framework, Deployment, Observability, FDE / Support) | No (project tree mock-up; code in section 2) | "Get a demo" / "Quickstart" |

---

## 1. LangChain

**Pages (fetched 2026-10-26):** https://www.langchain.com/ · https://www.langchain.com/langsmith-platform · https://www.langchain.com/langsmith/observability · https://www.langchain.com/oss-overview · https://www.langchain.com/langgraph · https://www.langchain.com/langsmith/llm-gateway

### Hero copy

- Home `<h1>`: "Meet LangSmith Engine". The words "LangSmith Engine" link to /langsmith/engine. Three lines follow with no subhead sentence: "Put insights to work" / "Smarter after every launch" / "We catch your drift".
- Home `<title>`: "LangChain: the open agent platform to own your intelligence".
- LangSmith Platform page `<h1>`: "LangSmith: The Agent Engineering Platform". H2: "Ship great agents faster with LangSmith". Body: "LangSmith is the framework agnostic agent engineering platform for observing, evaluating, and deploying agents."
- Open-source page `<h1>`: "The open source stack for building agents". Subhead: "Start with proven agent patterns when speed matters and drop down to lower-level primitives when you need more control."
- LangGraph page `<h1>`: "Balance agent control with agency".

### Category noun

"agent engineering platform" (LangSmith). The home page organises everything under "Agent Development Lifecycle". The site title uses "open agent platform". LangGraph is "an agent runtime and low-level orchestration framework".

### Offering structure

LangChain sells open-source frameworks plus a commercial platform under a second brand. The company is LangChain, the commercial platform is LangSmith, and one of the open-source frameworks is also named langchain.

Top-nav Products menu, verbatim, with each item's one-line descriptor:

- **LangSmith Platform**
  - Agent Improvement: "Engine" ("Improve agents autonomously"), "Observability" ("See exactly what your agents are doing"), "Evaluation" ("Score and improve agent performance")
  - Agent Infrastructure: "Deployment" ("Ship and scale agents in production"), "Sandboxes" ("Run agent-generated code safely"), "LLM Gateway" ("Control agent model calls")
  - No-Code Agents: "Fleet" ("Agents for the whole company")
- **Open Source**
  - Agent Frameworks: "deepagents" ("Build long-running agents for complex tasks"), "langgraph" ("Build agents with low-level control"), "langchain" ("Quick start agents with any model provider")

The nav names 10 parts: 7 LangSmith products and 3 open-source frameworks. The footer adds "Deep Agents Code". The home page Deploy stage adds a "Context Hub" button. Named features inside products include SmithDB, Polly and Insights Agent. The nav writes open-source package names in lowercase and commercial products in title case.

The open-source page explains the frameworks as layers: "Deep Agents, LangChain, and LangGraph form one open source agent stack. Each layer builds on the one below it, so you can choose the right balance of abstraction and control for your use case."

### Top navigation

Products · Learn · Docs · Company · Pricing · "Try LangSmith" · "Get a demo". The Products menu groups commercial products by job (Agent Improvement, Agent Infrastructure, No-Code Agents) and open-source frameworks under "Agent Frameworks".

### Home-page sections, in order (7)

1. Hero: "Meet LangSmith Engine"
2. Customer logo strip with "Video ↗" and "Case study ↗" links (no heading)
3. "Accelerating the Agent Development Lifecycle". Six tabs, each an H2 with one sentence, three bullets and product buttons:
   - "Build": "Build agents fast with or without code. Choose your model. Own your harness." Buttons: Deep Agents, LangGraph, LangChain, Fleet
   - "Test": "Validate behavior before you ship. Turn traces into realistic datasets and eval every step." Buttons: Observability, Evaluation
   - "Deploy": "Ship agents on infra built for long-running tasks, persistent state, and secure execution." Buttons: Deployment, Sandboxes, Context Hub
   - "Monitor": "Catch issues in production with online evals, dashboards, and alerts built for agents." Buttons: Observability, Evaluation
   - "Iterate": "Compound agent intelligence through a feedback loop you own." Button: Engine
   - "Govern": "Enforce cost limits and detect sensitive data before damage happens." Button: LLM Gateway
4. "Build with our open source frameworks": "Build agents fast with any model provider. Choose the right framework for the job from batteries included to low-level control."
5. "Learn from teams running agents in production"
6. "Trusted by the largest builder community in AI"
7. "Get started with LangSmith": "Use LangSmith, the agent engineering platform, to improve every step of the agent development lifecycle."

### LangSmith Platform page sections, in order (10)

Hero · "Powering the Agent Development Lifecycle" · "Improve agents faster with LangSmith Engine" · "Understand what your agents are doing" (Observability) · "Iteratively improve agent quality with evals" (Evaluation) · "Deploy and manage agents" (Deployment) · "No-code agents for your entire team" (Fleet) · "Standardize without lock in" (Model choice / Infrastructure choice / Framework choice / Open interoperability) · "Compliance and controls for enterprise teams" · "Start shipping better agents today".

### Code versus outcomes

The home page leads with a product launch and outcomes. No code, snippet or install command appears on the home page or the LangSmith Platform page. The open-source page shows only the inline identifier `create_agent`.

### Proof

- Home: "350M+" "Monthly open source downloads"; "7K+" "Active LangSmith customers"; "5" "Of the Fortune 10 are LangSmith customers".
- Open-source page: "200M+" "Monthly Downloads"; "63%" "Of Fortune 500 Using LangChain OSS".
- Logos (alt text): ABRIDGE, Autodesk, BRIDGEWATER, Bristol Myers Squibb, CISCO, Expedia, Harvey, Listen, Mercor, NU, Nvidia, RIPPLING, Rillet, Vanta, clay, coinbase, lyft, monday.com, servicenow, workday.
- Stories: "Klarna's AI assistant reduced case resolution time by 80% with LangSmith"; "Monday Service achieved 8.7x faster feedback loops for evals with LangSmith"; "Podium reduced engineering escalations by 90% with LangSmith"; "C.H. Robinson automated 5,500 orders per day, saving 600+ hours daily with LangSmith"; "ServiceNow orchestrates agents across 8 customer stages using LangSmith".
- No GitHub star count on any page fetched.

### CTAs

Primary "Start building"; secondary "Get a demo". Nav: "Try LangSmith", "Get a demo".

### Evaluation, observability, governance (Verify analog)

Evaluation and observability are separately named products: LangSmith Evaluation and LangSmith Observability. A third product, Engine, is described as "the agent for agent engineering" and "clusters production failures into prioritized issues, finds the root cause in your traces and code, and proposes the fix for your review." Evaluation copy: "Run LLM-as-judge, code-based, or multi-turn evaluators on real production traces. Calibrate LLM judges to match human preferences." The Observability FAQ states the products are separable: "Observability and Evaluation work well together but don't require each other."

### Cost and model routing (Optimize analog)

Cost and routing sit under "Govern" and the LLM Gateway product. LLM Gateway hero: "Control every model call" / "LLM Gateway is the governance layer between your agents and model providers. Enforce spend limits, rate limits, model fallbacks, and sensitive data protection across any model or provider." Sections: "Keep model costs within budget", "Keep agents running when model providers fail", "Keep sensitive data from reaching model providers", "Enforce controls across models". The page frames routing as governance and failover. It does not describe routing requests to cheaper models by task. LLM Gateway is "currently available in Public Beta" and "available with LangSmith Plus and Enterprise plans". The open-source page lists "Govern token spend, rate routing, and sensitive data".

### Notably simple

- The lifecycle tabs (Build, Test, Deploy, Monitor, Iterate, Govern) map every product to a stage, and each stage ends with buttons naming the products that serve it.
- Every nav item carries a five-to-seven-word job descriptor.

### Notably confusing

- The home hero announces one feature (Engine) and does not state what LangChain or LangSmith is.
- LangChain the company, LangSmith the platform and langchain the framework are three names for three things.
- The nav carries 10 product names before any extras.
- The heading "Three ways to build, from full harness to full control" with the line "Each package solves a different problem" appears on the LangSmith Platform, Observability and LLM Gateway pages, where it does not match the surrounding content. **Inferred:** a reused Webflow component that may be hidden when rendered.
- The home page says "350M+" monthly open-source downloads and the open-source page says "200M+".

---

## 2. CrewAI

**Pages (fetched 2026-10-26):** https://www.crewai.com/ (redirects to crewai.com) · https://crewai.com/open-source · https://crewai.com/agent-management-platform · https://crewai.com/pricing

### Hero copy

- Home `<h1>`: "The Enterprise Agent Build & Runtime for the work your business runs on". Subhead: "Enabling business and technical teams to build agents while giving platform teams the control to govern them". One CTA: "Book a Demo".
- Open-source page `<h1>`: "The open source, multi-agent platform". Subhead: "The agent harness powering agentic systems used by 63% of the Fortune 500". CTAs: "Install OSS", "Quickstart".
- Agent management platform page `<h1>`: "Simplify and accelerate enterprise agent adoption". Subhead: "CrewAI tells you where to automate to help you quickly build, deploy, and govern automations with any LLM or deployment mode." Mid-page label: "CREW AI AMP" / "The agent management platform".

### Category noun

"Enterprise Agent Build & Runtime". Every page carries the meta description "The Leading Multi-Agent Platform". Other nouns: "open source, multi-agent platform", "agent harness", "agent management platform", "a unified build and runtime platform thats centrally governed" [sic].

### Offering structure

CrewAI sells an open-source framework plus a commercial platform under the same brand. The top nav has two product entries: "Enterprise" and "Open Source". Named parts across the pages: CrewAI OSS, CrewAI AMP, CrewAI Discovery, Control Plane, and Studio (pricing table: "Studio (visual editor)"). The home page names CrewAI Discovery and Control Plane and never names AMP. Pricing has two tiers: "Basic" (Free) and "Enterprise" (Custom).

### Top navigation

"Enterprise" · "Open Source" · "Docs" · "Resources" (Case Studies, Webinars, Events, Blog) · "Pricing" · "Sign In". A banner above the nav promotes a webinar series, "Where Work Waits".

### Home-page sections, in order (9)

1. Hero
2. "CrewAI unblocks the enterprise agent backlog by giving both business teams and engineers a unified build and runtime platform thats centrally governed" [sic] / "Loved by AI builders. Trusted by AI leaders. Used by 65% of the Fortune 500." (logo strip)
3. "Discover": "Know what to automate before you build" / "CrewAI Discovery matches patterns observed over billions of agent runs against your tickets, chats, apps, and workflows. You get a list of automation opportunities ranked by effort, value, and readiness."
4. "Build": "Automated multi-agent builder" / "Build complex operational agents that automate long horizon work using simple prompt and canvas style builder, intelligently guided by 700k agent workflow patterns." Bullets include "No-code visual editor, exportable to Python" and "Code-first API built for total control".
5. "Govern": "Manage enterprise-grade agents with control and confidence" / "CrewAI's Control Plane sits in the execution path of every workflow, ensuring every agent interaction is observable, compliant, and reversible"
6. "Optimize": "Run agents that improve automatically" / "CrewAI turns every production run into training data to sharpen accuracy, save money, and surface the next workflow to build"
7. "Proven Results": "The future is here, right now."
8. "Testimonials": "Our clients love us"
9. "Get Started": "CrewAI supports any stage of your agentic journey", with three columns: "Starting out" ("You're ready for agents. You need a solid foundation to start building." → "Try Now"), "Scaling up" ("You've launched pilots. Now you need agents in production." → "Meet with us"), "At scale" ("Agents are running. You need to manage the sprawl." → "Meet with us").

The agent management platform page numbers its stages: "01 Discover", "02 Build automatically", "03 Deploy with observability", "04 Govern", "05 Scale and improve".

### Code versus outcomes

The home and AMP pages carry no code and no install command. The open-source page has no install command in its static HTML. "Install OSS" links to the docs installation page. Three tab buttons ("Define agents", "Define tasks", "Define the crew") control a panel whose content is not in the static HTML. The home page leads with outcomes.

### Proof

- Counters (values read from the embedded JSON; static HTML renders them as 0 before animation): 450 "M+" "Agentic workflows ran per month"; 4000 "+" "Sign ups per week"; 65 "%" "of the Fortune 500".
- The open-source hero says "63% of the Fortune 500". The logo strip under it says "65% of the Fortune 500".
- Open-source page: "Backed by more than 100,000 developers".
- Logos (alt text): ABInBev, Gelato, General Assembly, Konecta, Piracanjuba, Shell, chg, "docusing" [sic], experian, ibm, pepsico.
- Story results: Gelato "3,000+ leads enriched per month"; General Assembly "90% reduction in development time"; Docusign "75% faster first contact with leads"; Piracanjuba "95% response accuracy for customer support"; an unnamed food-ordering service "96% reduction in QA time" ("reduce QA from 74 to 3 hours").
- No GitHub star count on any page fetched.

### CTAs

Primary "Book a Demo" (the only hero button). Stage-based CTAs at the bottom: "Try Now" and "Meet with us".

### Evaluation, observability, governance (Verify analog)

Governance is a named home-page stage. Govern bullets: "Real-time tracing of every LLM call, tool call, and memory read is observable with full cost accounting"; "RBAC and audit provide granular control, immutable audit trails, and Enterprise IAM"; "Human-in-the-loop approval gates and intervention during execution"; "Runtime hooks inject PII redaction and policy checks at every LLM and tool call". Evaluation sits under Optimize and is delegated to partners: "Evaluation for native tracking with expanded sophistication powered by Arize, Galileo, DataDog, and Patronus".

### Cost and model routing (Optimize analog)

CrewAI names a home-page stage "Optimize", the same word as Akka Optimize. Optimize bullets: "Automated and human-guided training for continuous improvement"; "Multi-LLM testing for model swapping at runtime, find the right model for every workflow"; the evaluation bullet above; and a repeat of the tracing-with-cost bullet. The Optimize image alt text is "Optimize flywheel".

### Notably simple

- The nav has two product entries, "Enterprise" and "Open Source".
- The home page presents one platform as four verb-named stages: Discover, Build, Govern, Optimize. Each stage has one headline, one sentence and four bullets.
- The closing section segments visitors by maturity ("Starting out", "Scaling up", "At scale") and gives each a different CTA.

### Notably confusing

- The commercial product's name, AMP, appears only on the AMP page. The home page and nav call it "Enterprise".
- 63% and 65% of the Fortune 500 appear on the same open-source page.
- The meta description "The Leading Multi-Agent Platform" is identical on every page, including the 404 page.

---

## 3. LlamaIndex

**Pages (fetched 2026-10-26):** https://www.llamaindex.ai/ · https://www.llamaindex.ai/llamacloud · https://www.llamaindex.ai/llamaparse · https://www.llamaindex.ai/llamaindex · https://www.llamaindex.ai/workflows

### Hero copy

- Home `<h1>`: "Turn Any Document Into AI-Ready Context". Subhead: "We're an applied AI lab building frontier models for document parsing and extraction." CTAs: "Try for Free" (with Global / EU links), "Book a Demo". Banner above the nav: "Introducing OCRia-1: SOTA 4B Model for Document Parsing ->".
- Home `<title>`: "LlamaIndex | AI Agents for Document OCR + Workflows".
- /llamacloud `<h1>`: "Your document automation platform for unstructured data" / "LlamaParse provides end-to-end document understanding with AI-powered parsing, extraction, and indexing."
- /llamaindex (framework) `<h1>`: "The developer-trusted framework for building context-aware AI agents" / "LlamaIndex empowers developers with everything needed to go from concept to AI application—all in a few lines of code."
- /workflows `<h1>`: "The orchestrator for your multi-step AI workflow".

### Category noun

"applied AI lab"; nav descriptor for LlamaParse: "Agentic document processing at the frontier of cost and accuracy"; "document automation platform".

### Offering structure

LlamaIndex has repositioned around one commercial product, LlamaParse, with modules Parse, Extract, Split, Classify and Index. An open-source parser (LiteParse) and a parsing model (OCRia-1) sit beside it. The nav Product menu names 2 products: "LlamaParse" (sub-items Parse, Extract, Index) and "LiteParse" ("VLM-free fast and local OSS parsing"). The LlamaIndex framework and Workflows appear only in the footer under "Products". The name "LlamaCloud" appears in no visible text on the five LlamaIndex pages fetched; it survives only in URLs and one customer-story slug. **Inferred:** LlamaCloud has been renamed LlamaParse without an announcement on these pages.

### Top navigation

Product · Solutions (Persona: Engineering & R&D, Administrative Operations, Financial Analysts; Industry: Insurance, Finance, Manufacturing, Healthcare & Pharma; Use cases: Financial Due Diligence, Invoice Processing, Technical Document Search, Customer Support) · Company · Docs · Customers · Blog · Pricing · "Book a demo" · "Sign in" (Global, EU).

### Home-page sections, in order (14)

1. Hero
2. "Get started with LlamaParse for free" (free plan: "10,000 free credits per month (~1000 pages)")
3. "Introducing OCRia-1": "Our most capable document parsing model, with industry-leading accuracy on complex tables and charts."
4. "We parse your most complex docs" (How it works: Agentic Understanding, Specialized experts, Auto-Correction Loops; then Handwritten Text, Tables, Charts)
5. Stats row (no heading)
6. "Unrivaled performance across complex documents" (benchmark: LlamaParse vs "VLM - Proprietary", "Commercial - IDP", "Open Source OCR")
7. 01 LlamaParse: Parse, Extract, Split, Classify, Index
8. 02 LiteParse: "Parse Any Document. Locally. Fast."
9. "How leading teams use document intelligence"
10. "Built for every document-heavy industry"
11. "Enterprise Ready"
12. "Trusted by leading AI teams"
13. "Upgrade your document processing today"
14. "Build document agents that understand, reason, and act" (footer CTA)

### Code versus outcomes

The home page leads with outcomes and a benchmark. The only code is `npm install @llamaindex/liteparse`, placed mid-page between the LlamaParse modules and the LiteParse block. The framework page lists "Pip install llama-index" and "npm install llamaindex" as links.

### Proof

- Home: "1B+" "Documents processed"; "25M+" "package downloads a month"; "300k+" "LlamaParse users"; "99.9% uptime"; "HIPAA, GDPR, and SOC2 compliant out-of-the-box".
- Framework page: "25M+" "package downloads a month"; "1.5k+" "contributors"; "20k+" "community members".
- Testimonials: Manuel De Juan (NttData), Alvin Alaphat (Delphi), Dean Barr (Carlyle).
- Logos (from the WebFetch summary): Lovable, Tabs, Thesis, Vantager, Delphi, Carlyle, KPMG, Pepsico, Lazard, Guidehouse, Salient, Michelin, Man Power Group, LaborAi, Foxen, Intel, Quatr, Adherent, Sandisk, Loan Light, Cemex.
- No GitHub star count.

### CTAs

Primary "Try for Free"; secondary "Book a Demo". "Book a demo" is the most repeated link on the home page: 10 occurrences in the HTML, one of them in a duplicated mobile nav.

### Evaluation, observability, governance (Verify analog)

No agent evaluation or observability appears. The closest copy is the parsing benchmark and "Auto-Correction Loops": "Recursive checks that detect and fix errors automatically, delivering high pass-through rates even on messy scans and multi-modal documents." Governance is limited to "Granular access controls, enhanced data encryption" and "Run in our secure cloud or deploy fully in your VPC".

### Cost and model routing (Optimize analog)

Cost is a headline claim for parsing: OCRia-1 replaces other approaches "for less than half a cent per page"; LiteParse runs with "no cloud, no LLM tokens, no limits". No model routing for agents appears. Inside parsing, "Task-specific agents break down content such as text, charts, tables, and more, routing it to the right expert."

### Notably simple

- One product, with modules named by verb: Parse, Extract, Split, Classify, Index.

### Notably confusing

- The company name (LlamaIndex) differs from the product name (LlamaParse), and the framework that carries the company name is in the footer.
- The old platform name, LlamaCloud, has disappeared from visible copy while /llamacloud still resolves.

---

## 4. Pydantic

**Pages (fetched 2026-10-26):** https://pydantic.dev/ · https://pydantic.dev/pydantic-ai · https://pydantic.dev/logfire

### Hero copy

- Home `<h1>` markup: `Pydantic <span>AI</span><br><span>Build agents you'll actually ship to production</span>`. The word after "Pydantic" cycles through "AI", "Logfire", "Evals", "AI Gateway", "Validation" every 4,000 ms (`data-words` attribute).
- Subhead: "Trace production agents, turn failures into eval cases, and improve what ships with Pydantic Logfire. Bring your agents written in Python or TypeScript." Second paragraph: "Continuously improve your agents with insights from your traces and evals. Protect your data and control your spend with Logfire AI Gateway."
- Below the CTAs: "No credit card required · 10M telemetry records free every month" and "Set up Logfire with your coding agent:" `uvx logfire-cli wizard`.
- Pydantic AI page `<h1>`: "Build agents that go the distance." Subhead: "Give agents a workspace, a plan, memory, and subagents. Pydantic AI Harness is built for work that runs for hours, with tool and output validation to catch invalid data and durable execution to recover from interruptions." Line under CTAs: "Open source. MIT licensed. Your models, your infrastructure."
- Logfire page `<h1>`: "The AI observability platform that sees your whole app".

### Category noun

`<title>`: "Pydantic | The end-to-end AI engineering stack". Meta description: "Pydantic is the AI engineering stack for teams building with AI. Observe with Logfire, evaluate with Pydantic Evals, build type-safe agents with Pydantic AI, and track LLM costs with AI Gateway."

### Offering structure

Pydantic sells a commercial observability platform (Logfire) and a commercial gateway (AI Gateway) alongside open-source libraries, all under the company name. The top nav names 3 products: "Logfire", "AI Gateway", "Pydantic AI", plus a "Products" dropdown that is client-rendered and was not captured. The footer splits two columns:

- "Product": Logfire, AI Gateway, Pydantic AI, Enterprise, Pricing
- "Open source": Pydantic Validation, Pydantic AI, Pydantic Evals, Monty

Other named parts: Pydantic AI Harness ("Companion open source package"), FusionFire (Logfire's query engine). Pydantic AI appears in both footer columns.

The Pydantic AI page tags each part with its status in an eyebrow label:

- "Open source · Pydantic Evals": "Make quality a release check."
- "Optional platform · Logfire": "Understand the whole run."
- "Optional service · AI Gateway": "Control provider access and spend."

Its FAQ states the split in one answer: "Pydantic AI and Pydantic AI Harness are open source under the MIT license. You pay your model providers and hosting services. Logfire and AI Gateway are optional Pydantic products with their own pricing."

### Top navigation

"Logfire" · "AI Gateway" · "Pydantic AI" · "Products" (dropdown) · "Enterprise" · "Pricing" · "Resources" · "Contact us" · "Sign up" · "Sign in".

### Home-page sections, in order (10)

1. Hero
2. "From the team behind Pydantic Validation" (stars, downloads, three customer statistics)
3. Problem: "AI applications fail in production in ways existing tools can't see" / "The answer can be wrong even when every service is healthy."
4. Solution: "One trace across your agent, model calls, APIs, and database"
5. Outcome: "One trace gives every team a better decision" (cards: Evaluation, Engineering, Cost, Security)
6. "Logfire brings evidence to AI engineering"
7. "Logfire works with your entire stack" (agent frameworks, Python, JavaScript / TypeScript, Rust, any language via OpenTelemetry, infrastructure)
8. Customer quote and CTAs
9. "Building the best developer experience on planet earth"
10. "Latest articles"

### Pydantic AI page sections, in order (12)

"Build agents that go the distance." · illustrated run (Plan, Work, Approve, Resume, Deliver) · customer stories (Datalayer, Overjoy, Mixam) · "Give your agent a whole working environment." · "A restart shouldn't restart the work." · "Catch errors before the next step depends on them." · "Same tools. Now you can talk to them." · "Ship it. Test it. See what happens." · "Readable enough to make it your own." · "Choose the pieces your application needs." (FAQ) · "Build your next agent with Harness." · footer.

### Code versus outcomes

The home hero carries one install line, `uvx logfire-cli wizard`, addressed to the reader's coding agent. The Pydantic AI hero carries a `uv add pydantic-ai` copy button, and its body has code excerpts. The Logfire hero repeats the CLI line and the page shows a SQL query. The home page otherwise leads with a problem–solution–outcome sequence.

### Proof

- "60K+ GitHub stars"; "1BN+ monthly downloads".
- "12×" "faster issue resolution across more than 50,000 AI research workflows." (Boosted.ai); "150×" "faster trace queries, making live evaluation and agent self-correction possible." (GIC); "20×" "cost spike caught before it burned through the team's budget." (Overjoy).
- Quote: "You can tell that Pydantic Logfire was built by people who use it." (Dennis Griffin, VP of Engineering at Sophos).
- Logfire page: a list of 23 companies starting "Boosted.ai, DeepScribe, Airbyte"; "Dosu cut agent debugging time 90% and saved $30k a year."; "We migrated from LangSmith to Logfire and the time it took to query our agent traces went down by 96.2%."
- The footer has 11 "Logfire vs" comparison pages, including Braintrust, Langfuse, LangSmith, Arize and Datadog.

### CTAs

Primary "Start Free"; secondary "Explore Enterprise". Closing: "Start for free" / "Book a demo".

### Evaluation, observability, governance (Verify analog)

Evaluation leads the home page. The Outcome card reads: "Synthetic test sets miss the failures users actually hit. Turn production failures into eval cases and verify the fix." The Logfire page heading is "Evals that live inside the trace, not in a tool beside it", with three evaluator types: "Programmatic checks", "LLM judges, one job each", "Human review as ground truth". The Security card reads: "Sensitive data can cross more systems than expected. Inspect the path, enforce policy, and retain the evidence."

### Cost and model routing (Optimize analog)

The Cost card reads: "Retries and model choices quietly burn budget. See cost in context and cut what is not earning its keep." AI Gateway on the Pydantic AI page: "Route model requests through a shared gateway with spend controls. Keep the agent code and the operational policy separate." The Pydantic AI page also links "Explore providers and fallbacks".

### Notably simple

- The meta description assigns one verb to each product in one sentence: observe → Logfire, evaluate → Pydantic Evals, build → Pydantic AI, track costs → AI Gateway.
- Each part on the Pydantic AI page carries an inline status label ("Open source", "Optional platform", "Optional service").

### Notably confusing

- The hero `<h1>` rotates five product names while the subhead sells Logfire.
- The gateway is "AI Gateway" in the nav and "Logfire AI Gateway" in the hero.
- Pydantic AI is listed under both "Product" and "Open source" in the footer.

---

## 5. Vercel (AI SDK, AI Gateway, agent pages)

**Pages (fetched 2026-10-26):** https://vercel.com/ · https://vercel.com/ai · https://vercel.com/ai-gateway · https://vercel.com/ai-sdk · https://ai-sdk.dev/

### Hero copy

- Home `<h1>`: "Agentic Infrastructure", followed by a rotating line: "To ship apps and agents" / "For coding agents" / "Automated by agents". The hero's sub-navigation expands each: "For coding agents to deploy in their native language, with Vercel's API, CLI, MCP, and Skills." / "To ship apps and agents in Sandboxed VMs, with durable backends, powered by 400+ models." / "Automated by agents who autonomously investigate errors, plan fixes, and open PRs." CTAs: "Deploy now", "Talk to sales".
- Home `<title>`: "Agentic Infrastructure - Vercel". Meta: "The autonomous stack for every app and agent."
- /ai `<h1>`: "Build frontier agents and AI apps on Vercel". Meta: "Everything you need to build, run, and govern frontier agents. From the framework to model routing, secure execution, and identity." CTAs: "Deploy now", "Read the docs".
- /ai-gateway `<h1>`: "The AI Gateway for developers" / "400+ models at provider speed with near-zero overhead. One API key, no markup. Text, image, video, audio, realtime, retrieval, decisions, and tools."
- ai-sdk.dev `<h1>`: "Universal AI layer for building frameworks and agents" / "A unified TypeScript SDK for building AI apps with modern streaming, fallbacks, and multi-model support—powered by Vercel". vercel.com/ai-sdk `<h1>`: "The AI layer for building frameworks and agents on Vercel".

### The "AI Cloud" name

vercel.com/ai-cloud returns 404, and "AI Cloud" appears zero times on the five Vercel pages fetched. A web search on 2026-10-26 returns an indexed home-page snippet "Build and deploy on the AI Cloud". **Inferred:** Vercel has replaced "AI Cloud" with "Agentic Infrastructure" on its live pages.

### Category noun

"Agentic Infrastructure"; "The autonomous stack for every app and agent"; nav group "Agent Stack"; /ai section "The all-in-one platform for AI".

### Offering structure

Vercel sells a commercial cloud platform presented as a suite of named products. Some are open source: eve ("Open source framework to build agents in minutes"), the AI SDK ("The open-source AI toolkit designed to help developers build AI-powered applications and agents"), and Next.js. The Products menu names 18 entries:

- "Agent Stack": AI SDK, AI Gateway, Sandbox, Passport, Connect, eve
- "Core Platform": Security, Content Delivery, Fluid Compute, Observability, Workflows, CI/CD
- "Tools": Next.js, Vercel Agent, Vercel Plugin, Open Source, Domains, v0

The footer adds an "SDKs" group (Vercel SDK, Workflow SDK, Flags SDK, Chat SDK, Queues SDK, Streamdown). ai-sdk.dev labels its cross-links "Vercel OSS".

### Top navigation

"Products" (above) · "Resources" (Learn, Build, Explore) · "Enterprise" · "Pricing" · "Get a Demo" · "Log In" · "Sign Up" · "Ask AI".

### Home-page sections, in order (6)

1. Hero: "Agentic Infrastructure"
2. "Build agents on infrastructure that thinks like them" (proof: "Notion powers millions of agent conversations daily on Vercel."; features: Durable Orchestration, Sandboxed Environments, AI Model Gateway, Fluid Compute)
3. "Ship apps that scale from zero to millions instantly" ("Zapier serves over 100 million monthly website visits on Vercel.")
4. "Host platforms that serve every customer" ("Mintlify powers documentation for over 20,000 companies on Vercel.")
5. "Recently shipped" (Backends, Agents, Sandbox)
6. "Built by you, or your agents" ("Deploy now"; "Onboard your agent" / "Paste to your agent")

### /ai sections, in order (10)

"Build frontier agents and AI apps on Vercel" · "Powered by our agentic infrastructure" (AI Gateway, Vercel Sandbox, eve, each with "Start now" plus "Read the docs" or "Learn more") · "Start building at the frontier of AI" · "The all-in-one platform for AI" (three lines: "Build agents where the frontier is the starting point." / "Run agents and apps with optimal performance and economics at fleet scale." / "Govern with unrivaled deployment, access, and usage controls.") · "Secure every agent and AI app" (Identify, Protect, Detect, Respond, Recover) · "Common use cases" · customer quotes · "Build with the AI SDK today" · "Get started" (templates) · "Continue your AI journey".

### Code versus outcomes

The home page has no code. Its last section offers a button that copies onboarding instructions for a coding agent ("Paste to your agent"). /ai shows `npm i ai` near the bottom. The AI Gateway hero shows a `streamText` snippet in tabs (API, Claude Code, Codex and others; AI SDK, Chat Completions, Messages, Responses; TypeScript, Python). The ai-sdk.dev hero shows `npm install ai` and a `generateText` snippet with "For humans" / "For agents" toggles.

### Proof

- Home: Notion, Zapier and Mintlify statistics quoted above.
- /ai: quotes from Okara ("What used to take days now takes minutes.") and Leonardo.Ai ("cutting build times from 10 minutes to just 2 minutes").
- AI Gateway: Zo Computer "20x" "Improvement in AI reliability after switching"; "30s" "To adopt a new model, down from an hour of code"; "25%" "Improvement in average latency on model calls".
- ai-sdk.dev: "Weekly downloads 19.8M"; "GitHub stars 27.5K"; "Contributors 750+"; "Models supported 100+". (vercel.com/ai-sdk says AI Gateway gives access to "400+ models".)

### CTAs

Home: "Deploy now" / "Talk to sales". /ai: "Deploy now" / "Read the docs". Each product block: "Start now" / "Read the docs".

### Evaluation, observability, governance (Verify analog)

/ai does not mention agent evaluation. Observability and audit logs appear as features under "Detect" ("Flag malicious activity and unexpected agent behavior."). Governance appears as the third platform line ("Govern with unrivaled deployment, access, and usage controls.") and as the five security functions Identify, Protect, Detect, Respond, Recover.

### Cost and model routing (Optimize analog)

The AI Gateway page has the clearest routing presentation in the set. Heading: "Optimize routing for availability, cost, or latency", with three tabs:

- Availability: "If a provider degrades, the Gateway fails over to the same model on another provider. Identical output, no downtime."
- Costs: "Everyday requests route to a cost-efficient open model. Complex jobs escalate to a frontier model only when needed."
- Latency: "Latency-sensitive requests route to the fastest-responding model for the lowest time to first token. Heavier requests fall through to a larger model."

Pricing claims: "No markup on tokens" / "Pay provider prices, never a cent more." Second heading: "Routing, billing, and observability in one place".

### Notably simple

- Every product block on /ai is one sentence plus a "Start now" / "Read the docs" pair.
- The platform is summarised in three verbs: Build, Run, Govern.
- AI Gateway explains routing as three goals, one sentence each.

### Notably confusing

- The Products menu lists 18 entries in three groups, plus an "SDKs" footer group.
- "Workflows" sits under Core Platform while "Workflow SDK" sits in the footer SDKs and "Durable Orchestration" is the home-page feature name for the same area. **Inferred:** these refer to one capability.
- The home `<h1>` is a category noun with rotating fragments, so no single sentence on the home page says what Vercel sells.

---

## 6. Temporal

**Pages (fetched 2026-10-26):** https://temporal.io/ · https://temporal.io/solutions/ai · https://temporal.io/product · https://temporal.io/cloud

### Hero copy

- Home `<h1>`: "The world's best AI runs on Temporal". Subhead: "Build applications the way OpenAI, Lovable, Replit, Cursor, and Retool do with our open-source platform. Add agentic capabilities to any application with your framework of choice." CTAs: "Get Started for Free", "Run Locally". Banner: "We're heading to Vegas for AWS re:Invent | Booth #738 | Book a meeting ›".
- Home `<title>`: "Durable Execution Solutions | Temporal". Meta: "Build invincible apps with Temporal's open source durable execution platform."
- /solutions/ai `<h1>`: "Build and run the most capable AI" / "Orchestrate your workflows, AI apps, and agents across any models, tools, systems, and length of time. Reliably complete complex work at any scale with Durable Execution."
- /product `<h1>`: "A durable execution platform that lets you write the code you want".
- /cloud `<h1>`: "Run Temporal reliably at any scale" / "Temporal Cloud is the fully managed Temporal Service for running critical applications securely at scale."

### Category noun

"Durable Execution", capitalised as a proper term and linked from the home page ("Watch how we guarantee the Durable Execution of your code in the face of any failure.").

### Offering structure

One open-source project plus managed hosting. The home page states it in one section: "One platform, two great hosting paths" / "Temporal is an open-source project that you are free to use and host in your own environment. You can also let us host the Temporal Service for you with Temporal Cloud. Either way, we never see your code." Named offering parts: Temporal (MIT-licensed) and Temporal Cloud. Named concepts: Workflows, Activities, Temporal Service, SDKs.

### Top navigation

Utility bar: "About", "Careers", "Talk to Sales". Main: "Platform" (Overview, How Temporal Works, Temporal Cloud, Security) · "Docs" · "Pricing" · "Use Cases" (Customer Stories; By Industry: AI, Financial Services; By Audience: Platform Engineering, Startups, Partners) · "Resources" (Resource Library, Learn Temporal, Community, Code Exchange, Blog, Changelog) · "Try Free" · "Log In". AI is an industry entry under Use Cases, not a product.

### Home-page sections, in order (11)

1. Hero
2. "Write code as if failure doesn't exist"
3. "You have to see it to believe it" ("Watch a Demo")
4. How It Works: "Create failproof apps using our SDKs", "Build Workflows that handle failures for you", "Write Activities to handle and retry failure-prone logic", "Replace your brittle state machines", "Get full visibility into your running code"
5. "Common patterns and use cases" (nine tiles; the first is "Agents, MCP, & AI Pipelines": "Develop agents that survive real-world chaos, reliable MCP & orchestrate training pipelines.")
6. "Global enterprises and top startups choose Temporal" (video stories)
7. Testimonials (OpenAI, HashiCorp)
8. "100% open-source"
9. "Fully battle tested, 9 years in production"
10. "One platform, two great hosting paths"
11. "Build invincible applications"

### /solutions/ai sections, in order (11)

Hero · "AI Requires Durable Execution To Run" · "Powerful Abstractions To Ship Complex AI" · quotes (Retool, Gorgias) · "AI Built On Durable Execution" (tabs: Workflow engine, Development primitives, Observability and scale) · "Build On An Open Foundation Of AI Frameworks" (14 integrations, including OpenAI Agents SDK, Pydantic AI, Vercel AI SDK, Google ADK, Mastra, Braintrust, Langfuse) · "AI Cookbook: Hands-on recipes" · "Success story: Replit" · "Temporal use cases in AI" (Agents, MCP, Inference & RAG, Context engineering) · "Learn more about Temporal for AI" · "Get started today".

### Code versus outcomes

The home page has no code and no install command; "Run Locally" links to the quickstarts. The /solutions/ai hero carries three tabs: "CODING AGENT", "MAC", "WINDOWS/LINUX". The coding-agent tab is a prompt beginning "Install the Temporal CLI and start the dev server in the background. Set up the hello-world-litellm-python example from github.com/temporalio/ai-cookbook." The Mac tab begins `brew install temporal`. /product carries code samples.

### Proof

- "23,979 Stars" (GitHub, on home and /product).
- "9 years in production"; "over 20 years of development from the minds behind AWS SQS, AWS SWF, Azure Durable functions, and the Cadence project that powers Uber"; "99.999% trailing 30-day uptime" (footer status).
- Logos (alt text): Abridge, Bentley Systems, Bestseller, Checkr, Cloudflare, Deloitte, DoorDash, GitLab, Hebbia, Lovable, Macquarie, Mollie, OpenAI, Qualtrics, REA Group, Remitly, Snap, and others.
- Video stories: "NVIDIA manages their GPU fleet across clouds with Temporal"; "Salesforce migrated their monolith to Temporal"; "Twilio left their homegrown systems for Temporal Cloud"; "Descript improved their AI uptime with Temporal".
- Quote from Venkat Venkataramani, VP of App Infrastructure, OpenAI: "Durable execution is a core requirement for modern AI systems, and Temporal offers a compelling platform to help build it in from the start."
- No download counts.

### CTAs

Primary "Get Started for Free"; secondary "Run Locally". Nav: "Try Free", "Log In", "Talk to Sales". Mid-page: "Sign up for Temporal Cloud and get $150 in free credits ›".

### Evaluation, observability, governance (Verify analog)

Visibility is the only quality claim on the home page: "Get visibility into the exact state of each of your Workflow executions." /solutions/ai adds "Easily testable: Step-debug your AI application's execution, and test thousands of outcomes using your preferred tools." and "Strong observability: Inspect and troubleshoot an AI application's performance, inputs, and outputs from a detailed UI." Evaluation and governance are delegated to integrations (Braintrust AI Observability, Langfuse, OpenBox Governance, Parseable).

### Cost and model routing (Optimize analog)

None as a capability. /solutions/ai lists cost among problems every team rebuilds: "Every AI team is rebuilding the same abstractions. Long running sessions, state persistence, storage & cost optimization, massive scale, visibility into execution, and resilience to external failures."

### Notably simple

- Open source and Temporal Cloud are one platform with two hosting paths.
- One category term, "Durable Execution", runs through every page.

### Notably confusing

- The home hero claims AI ("The world's best AI runs on Temporal"), while the body covers general durable execution; AI is one of nine use-case tiles.

---

## 7. Orkes

**Pages (fetched 2026-10-26):** https://orkes.io/ · https://orkes.io/platform

### Hero copy

- Home `<h1>`: "Trusted Platform for Production AI". Subhead: "Make your AI agents deterministic, durable, and explainable." Tagline: "On the World's most battle-tested Agentic Workflow Platform." CTAs: "Start for free", "Get a demo".
- /platform eyebrow "Orkes Conductor"; `<h1>`: "One Platform. Agents and Workflows." Subhead: "Your business processes need to span agents and deterministic workflows. Build and scale durably across both."

### Category noun

"Agentic Workflow Platform"; "Trusted Platform for Production AI"; "Unified platform for agents and workflows".

### Offering structure

Orkes sells a commercial platform built on an open-source engine. "Explore the Platform" names 4 parts:

- "Orkes Conductor": "Unified platform for agents and workflows. Enables you to build AI powered applications that combine AI reasoning with determinism."
- "Orkes Cloud": "Fully managed orchestration without operational overhead."
- "Conductor OSS": "The open-source orchestration engine trusted by thousands of developers worldwide"
- "Conductor SDK": "Build durable, production ready AI agents that are framework, model, and cloud agnostic"

The open-source origin is stated as: "Built on battle-tested Conductor OSS, originally open sourced by Netflix".

### Top navigation

"Product" (Platform: Orkes Conductor, Orkes Cloud; Open Source: Conductor OSS) · "Use cases" · "Docs" · "Developers" · "Learn" · "Pricing" · "Get a demo" · "Signup".

### Home-page sections, in order (11, excluding the conference banner)

1. Hero
2. "Powering thousands of teams and countless use cases" (logos)
3. "Why Orkes Conductor": Deterministic ("Combine AI reasoning with deterministic execution"), Explainability ("Decisions you can trust and understand"), Durability ("Built for Critical Operations"), Open Source ("Open Source and Enterprise Ready")
4. "Build Agents and Workflows": Design Processes, Open and Extensible ("Build with the Conductor SDK or bring LangGraph, OpenAI Agents SDK, Google ADK, CrewAI, or your own agents."), Composable by Design
5. "Run them durably": Durable execution, Event-Driven Execution, Human-in-the-Loop
6. "Observe and Govern": "Complete visibility and control over your entire orchestration platform"
7. "Developer First by Design" (eyebrow "Powered by Open Source")
8. "Enterprise Ready, Battle Tested"
9. "What our users say"
10. "Explore the Platform"
11. "Ready to Build Something Amazing?"

### Code versus outcomes

Orkes leads with code. The hero shows a JSON workflow definition named "ProcessTransaction" with a Copy button. The Developer section shows SDK code in seven language tabs (Python, Java, TypeScript, CSharp, JavaScript, Ruby, Rust). The Developer section also says: "AI Coding Agent Ready: Use skills.md to give Claude Code, Codex, Cursor and other coding agents the context they need to build agents and workflows correctly." No install command appears.

### Proof

- /platform: "50,000+" "Orkes Developers"; "1,200+" "Companies using Conductor"; "32,000+" "Github stars".
- Home: "Up to 99.99%" "Automatic state persistence and recovery on failures."; "1B+" "Workflows Executed Daily".
- Logos (alt text): American Express, Bumble, Coupang, Florida Blue, Foxtel, JP Morgan, LinkedIn, Netflix, Normalyze, Payoneer, Redfin, Stonex, Swiggy, Tesla; WebFetch also reported VMware and United Wholesale Mortgage.
- Quotes: Foxtel, Normalyze, United Wholesale Mortgage, Florence Healthcare.

### CTAs

Primary "Start for free"; secondary "Get a demo".

### Evaluation, observability, governance (Verify analog)

"Observe and Govern" lists six features: Real-time Monitoring ("Track every execution in real-time"), Explainability ("Understand decisions taken"), Analytics ("Detailed performance metrics"), Access Control ("Fine-grained RBAC policies"), Audit Logs ("Complete audit trail"), Guardrails ("Validate every input and output"). /platform adds "Explainability Beyond Observability": "Tracing shows what happened. Explainability reveals why." No evaluation appears.

### Cost and model routing (Optimize analog)

None as a feature. /platform states that Orkes "helps harden repeated agent behaviors into predictable execution paths over time, making agents more trustworthy, efficient, and" (sentence truncated in extraction). The hero JSON sets an LLM provider and model per task.

### Notably simple

- The nav separates "Platform" from "Open Source".
- The /platform `<h1>` names the scope in five words: "One Platform. Agents and Workflows."

### Notably confusing

- Four product names are built from two roots: Orkes Conductor, Orkes Cloud, Conductor OSS, Conductor SDK.

---

## 8. n8n

**Pages (fetched 2026-10-26):** https://n8n.io/ · https://n8n.io/ai-agents/ · https://n8n.io/enterprise/ · https://n8n.io/pricing/ · https://n8n.io/llms.txt

### Hero copy

- Home `<h1>`: "Build the agent. Understand its workflow." Subhead: "n8n is the platform for agents and workflows you can follow." / "Open any step, see what it does, and explain to anyone who runs it." CTAs: "Get Started", "Talk to sales". Above the hero: "See llms.txt for all machine-readable content."
- The hero visual is an animated workflow canvas generated from a prompt: "When a refund request comes in, look up the order. Then ask me in Slack whether to refund it or open a ticket."
- /ai-agents `<h1>`: "Agent, workflow, or both?" / "The less of the process you can define, the more agent you need. You pick the point on the dial." Tabs: Deterministic, Agentic, Autonomous.
- /enterprise `<h1>`: "AI you can trust at scale" / "Turn your teams' expertise into AI they build and trust, and stay in control as it scales."

### Category noun

`<title>`: "AI Workflow Automation Platform - n8n". Meta: "n8n is a workflow automation platform that uniquely combines AI capabilities with business process automation, giving technical teams the flexibility of code with the speed of no-code." Hero: "the platform for agents and workflows".

### Offering structure

One product, one name. Hosting is an option: "Managed Cloud" ("Use n8n Cloud"), "Self-hosted", "Air-gapped". Licence: a docs link titled "Our license" ("What you can and can't do under n8n's fair-code license"); the enterprise page says "source-available". Pricing tiers: Starter, Pro, Business, Enterprise, plus a "Community Edition" ("A standard, self-hosted version of n8n is available on GitHub.").

### Top navigation

"Product" · "Use cases" · "Docs" · "Community" · "Enterprise" · "Pricing" · "Sign in" · "Get started". The dropdowns are client-rendered; their contents were read from the page's embedded Nuxt payload. Product menu, verbatim:

- "Product overview": "See inside every agent and workflow you run"
- "Agents": "Build agents, set their tools, review every step"
- "MCP": "Create n8n workflows from inside your AI app"
- "Integrations": "Connect 500+ apps or call any API over HTTP"
- "Templates": "Start from one of 13k+ community workflows"

### Home-page sections, in order (12)

1. Hero
2. "Trusted by Fortune 500 companies to build smarter workflows." with persona tabs: "How Mark automated new user onboarding", "How Deborah automated threat investigation", "How Olu automated alert triage", "How Alix automated lead qualification"
3. Proof row (GitHub, G2, community)
4. "The USB-C for your AI stack": "Connect n8n to just about any tool you can think of. 500+ native integrations."
5. "See + understand + trust your agents": "Connect any model, see every decision, and add human approval when needed."
6. "Built by you + readable by anyone"
7. "Move fast + break nothing": "Shipped months ago. Still in control."
8. "Enterprise-ready for teams of any size": "Scale AI without losing control. Security, governance, and handoff built in."
9. "Huel saved 1,000 hours with an AI-first culture"
10. "Vodafone delivers £2.2M security operations win"
11. Community quotes
12. "Build workflows the way you actually think"

### Code versus outcomes

No code and no install command on any n8n page fetched. The hero shows a visual workflow. The home page leads with outcomes and persona stories.

### Proof

- "Top 50 Github project with 208.6k stars"; "Rated 4.7/5 from real users on G2"; "Join 200k+ developers in our community".
- "500+ native integrations" (home) and "600+ native integrations" (/ai-agents); "13k+ community workflows" (nav) and "7,500+ community-built templates" (/ai-agents).
- Huel "1,000 hours"; Vodafone "£2.2M"; /enterprise "more than a third of F500 companies".
- Logos (from WebFetch, read from image file names): Meta, Zendesk, Mistral AI, Vodafone, Mercedes, Dell, Liberty, Sixt.

### CTAs

Primary "Get Started"; secondary "Talk to sales". Persona CTAs: "See how Mark did it" and three more.

### Evaluation, observability, governance (Verify analog)

Home enterprise block: "AI governance: Human-in-the-loop, guardrails, evaluations." and "Observability + transparency: Audit logs and log streaming to your SIEM, workflow history, real-time alerts, usage dashboards." /ai-agents: "Agents you can audit, always" / "Test how your agents behave before you hit publish. Open any step to see the inputs and outputs. Open up any session, any tool call. Replay any run to find where it broke." Pricing: "Metric-based evaluations" in the Pro tier. /enterprise heading: "Nothing happens without a record you can audit".

### Cost and model routing (Optimize analog)

n8n presents cost control as choosing deterministic steps over agent steps. /ai-agents: "Your token spend, tamed" / "Not every action needs an agent. So n8n doesn't force you to use one. Mix deterministic logic with judgment only where it earns it — and stop burning AI budget on everything else." /enterprise problem statement: "AI costs are scaling but the value is not" and "Budgets are burned on tasks that don't need autonomous AI". Model choice: "Use any AI model: Switch between frontier, open-weight, and gateway models, including those running on your own infrastructure." No routing feature appears.

### Notably simple

- One product name; every capability is a feature of n8n.
- Hosting appears as a choice of where n8n runs (Managed Cloud, Self-hosted, Air-gapped).
- The /ai-agents dial (Deterministic, Agentic, Autonomous) explains when to use an agent.
- The home page uses named people with job roles ("Mark, IT", "Deborah, Security") instead of logos for its first proof.

### Notably confusing

- Integration and template counts differ between pages (500+ and 600+; 13k+ and 7,500+).

---

## 9. Mastra

**Pages (fetched 2026-10-26):** https://mastra.ai/ · https://mastra.ai/ai-agent-deployment (target of /cloud) · https://mastra.ai/pricing

### Hero copy

- Home `<h1>`: "Build AI agents". Subhead: "Build, observe, and improve agents that run for days with Mastra, the leading TypeScript agent framework". CTAs: "Get a demo", "Quickstart". Banner: "29 Oct • Build, Deploy, Observe TypeScript Agents on Mastra".
- Home `<title>`: "TypeScript AI Framework for Agents and Apps | Mastra". Meta: "Ship AI agents that reason, remember, and act in TypeScript. Mastra provides memory, tools, MCP, and observability to go from prototype to production."
- Deployment page `<h1>`: "Mastra Server - Deploy your Mastra agents and workflows" / "Ship Your Mastra Agent in One Command" / "Push code, get a URL. Routing, scaling, and infrastructure are handled for you."
- Pricing `<h1>`: "Pricing that scales with your agents" / "Build your agent with our open source framework."

### Category noun

"the leading TypeScript agent framework"; "TypeScript AI Framework".

### Offering structure

Mastra sells hosted deployment and observability around an open-source framework. FAQ: "Mastra's core framework is open source under the Apache 2.0 license. Enterprise features are source-available under the Mastra Enterprise License. Mastra is free to start with no seats or usage tiers."

- Nav Product menu (4): "Framework" ("Build agents"), "Deployment", "Observability", "FDE / Support".
- Footer Product list (6): Factory, Studio, Observability, Agent Builder, Server, FDE + Support.
- Home tabs (6): Agents, Workflows, Harness, Memory, Server, Factory.
- The hosted product carries three names across three pages: "Mastra Cloud" on the home page ("deploy the same app to Mastra Cloud"), "Mastra Server" on the deployment page (14 mentions), and "Mastra Platform" on the pricing toggle ("Mastra Platform" / "Self-Hosted").
- Pricing meters observability: Starter $0 ("100K observability events"), Teams $250/month ("1M observability events"), Enterprise custom.

### Top navigation

"Product" · "Solutions" (Sales agents, Marketing agents, Company Brain, Financial Services, Healthcare, Customer-facing agents, Developer Infra) · "Resources" (Blog, Templates, Principles book, Workshops, Research) · "Pricing" · "Customers" · "Docs" · GitHub "29K" · "Get Demo".

### Home-page sections, in order (8)

1. Hero, with a mock-up of a project tree (agents, tools, workflows, scorers, index.ts) and an Observability panel (Traces, Metrics, Logs, Evals, Experiments, Scorers, Datasets)
2. "Workflows. Memory. Harness. Mastra agents have the tools you need to ship fast." (six code tabs)
3. "Best-in-class, built-in observability. You can always see exactly what your Mastra agents are doing." (Evals, Metrics, Datasets, Traces, Signals)
4. "Great AI teams move fast. From fast-scaling startups to large global organizations, you're in good company." (case studies)
5. "Empower your customers, turbo-charge your company. Mastra agents can do it all." (Real-world agents, Customer-facing agents, Developer Infra)
6. "Resources" (books, release notes)
7. "Frequently asked questions" (11 questions)
8. "Start building with Mastra today" ("Copy agent prompt", "Quickstart")

### Code versus outcomes

Mastra leads with the developer artifact. The hero shows a project tree; section 2 shows six code files (agent.ts, workflow.ts, harness.ts, memory.ts, server.ts, factory.ts). The closing section's "Copy agent prompt" contains the install command `npm create mastra@latest <project-name> -- --llm <provider>` inside instructions for a coding agent. The WebFetch summary also reported `npx skills add mastra-ai/skills`; that string is not in the static HTML fetched.

### Proof

- GitHub "29K" in the nav.
- Logos (aria-label): Brex, Elastic, Factorial, Marsh McLennan, MongoDB, PayPal, Range, Replit, Salesforce, Sanity, SoftBank, WorkOS.
- Stories: "How Range Built an AI-Native Investment Adviser Managing $17B"; "How Salesforce Built Their Harness for 100k Developers on Mastra"; "How Sanity Built a Content Agent for a CMS Used by 1M+ Users"; "How WorkOS Went From Evaluating Mastra to Using It in Prod in ~1 Month"; "How MongoDB Built Sage, Its Internal Agent Platform for 20+ Eng Teams".
- Books: "Principles of Building AI Agents" "240K+ copies distributed"; "Patterns of Building AI Agents" "100K+ copies distributed".

### CTAs

Primary "Get a demo"; secondary "Quickstart". Nav: "Get Demo".

### Evaluation, observability, governance (Verify analog)

Observability is the paid product and has its own home-page section. Tabs: "Evals" ("Score agent runs against repeatable checks before changes reach production."), "Metrics", "Datasets" ("Capture traces and user feedback into versioned datasets for repeatable evaluation."), "Traces", "Signals". Governance appears only in the FAQ (guardrails) and the Enterprise tier ("RBAC, audit logs").

### Cost and model routing (Optimize analog)

Metrics: "Track latency, cost, model calls, and tool usage across every production agent run." FAQ: "Mastra's model routing connects to 90+ providers through one standard interface." Mastra names routing and does not attach a cost claim to it.

### Notably simple

- The framework is the product. The home page shows six files of code before any customer logo.
- The paid part is metered on one unit, observability events.

### Notably confusing

- The hosted product is called Mastra Cloud, Mastra Server and Mastra Platform on three pages.
- The nav Product menu (4 items) and the footer Product list (6 items) name different parts.

---

## Synthesis

### Hero formulas

Home-page `<h1>` shapes across the nine vendors:

| Shape | Vendors | Examples |
|---|---|---|
| Imperative verb + object | LlamaIndex, Pydantic, n8n, Mastra | "Build AI agents"; "Build the agent. Understand its workflow."; "Build agents you'll actually ship to production"; "Turn Any Document Into AI-Ready Context" |
| Category definition ("The ... platform / Build & Runtime") | CrewAI, Orkes, Vercel | "The Enterprise Agent Build & Runtime for the work your business runs on"; "Trusted Platform for Production AI"; "Agentic Infrastructure" |
| Customer-proof claim | Temporal | "The world's best AI runs on Temporal" |
| Feature launch | LangChain | "Meet LangSmith Engine" |

- The verb "Build" opens 6 of the 31 hero headlines recorded in this survey, counting the second line of Pydantic's two-line `<h1>`. Three of the six are home pages (Pydantic, n8n, Mastra).
- Product and platform pages use the category-definition shape: "LangSmith: The Agent Engineering Platform", "The open source stack for building agents", "The AI observability platform that sees your whole app", "The AI Gateway for developers", "A durable execution platform that lets you write the code you want", "One Platform. Agents and Workflows."
- Subheads list three or more lifecycle verbs: Mastra "Build, observe, and improve"; LangSmith "observing, evaluating, and deploying"; CrewAI AMP "build, deploy, and govern"; Pydantic "Trace … turn failures into eval cases, and improve"; Vercel meta "build, run, and govern"; Orkes "deterministic, durable, and explainable".
- Three vendors rotate or stack short fragments inside the hero: Pydantic (product names), Vercel (three audience fragments), LangChain (three taglines). Vercel's hero contains no sentence stating what Vercel sells.

### Separation of open source and commercial parts

- **Separate nav columns:** LangChain ("LangSmith Platform" and "Open Source"), Orkes ("Platform" and "Open Source"), CrewAI ("Enterprise" and "Open Source" as top-level items), Pydantic footer ("Product" and "Open source").
- **Separate brands:** LangChain and LangSmith; Conductor and Orkes. Both force the reader to learn two names.
- **One name, two hosting paths:** Temporal ("One platform, two great hosting paths"), n8n (Managed Cloud, Self-hosted, Air-gapped), Mastra pricing toggle ("Mastra Platform" / "Self-Hosted").
- **Inline status labels:** Pydantic AI page ("Open source · Pydantic Evals", "Optional platform · Logfire", "Optional service · AI Gateway").
- **Commercial-first home pages:** LangChain, CrewAI, LlamaIndex, Pydantic and Orkes lead with the paid product and place open source in one section or the footer. Mastra and Temporal lead with the open-source framework or project. n8n presents one product.
- LlamaIndex lists its namesake framework only in the footer.

### Number of named parts presented up front

| Vendor | Product entries in top nav | Named parts found across the pages fetched |
|---|---|---|
| n8n | 1 product (menu lists features) | 1 |
| Temporal | 2 | 2 (Temporal, Temporal Cloud) |
| CrewAI | 2 | 5 (CrewAI OSS, AMP, Discovery, Control Plane, Studio) |
| LlamaIndex | 2 | 5 product names (LlamaParse, LiteParse, OCRia-1, LlamaIndex, Workflows) plus 5 LlamaParse modules |
| Pydantic | 3 + dropdown | 7 (Logfire, AI Gateway, Pydantic AI, Pydantic AI Harness, Pydantic Evals, Pydantic Validation, Monty) |
| Orkes | 3 | 4 |
| Mastra | 4 | 8 or more (Framework, Server/Cloud/Platform, Studio, Observability, Factory, Agent Builder, Harness, FDE) |
| LangChain | 10 | 12 or more |
| Vercel | 18 | 24 or more including footer SDKs |

The vendors with 1 or 2 nav entries (n8n, Temporal, CrewAI) name capabilities as features or stages beneath one product. LangChain and Vercel name each capability as a product.

### Where code appears

- **Code or install line in the home hero:** Orkes (JSON workflow definition) and Pydantic (`uvx logfire-cli wizard`).
- **Code in the hero of a product page:** Vercel AI Gateway and ai-sdk.dev, Temporal /solutions/ai, Pydantic AI (`uv add pydantic-ai`).
- **Code in the first section after the hero:** Mastra (six files).
- **No code on the home page:** LangChain, CrewAI, Vercel, Temporal, n8n. LlamaIndex has one npm line mid-page.
- **Install instructions written for coding agents:** Pydantic ("Set up Logfire with your coding agent:"), Temporal /solutions/ai ("CODING AGENT" tab with a prompt), Vercel ("Onboard your agent" / "Paste to your agent"), Mastra ("Copy agent prompt"), Orkes ("Use skills.md to give Claude Code, Codex, Cursor and other coding agents the context they need"). n8n and LlamaIndex point agents at llms.txt. Five of the nine vendors address the reader's coding agent directly on a home or main product page.

### Presentation of evaluation, observability and governance (Akka Verify analog)

- Named products: LangSmith Evaluation and LangSmith Observability (LangChain), Logfire and Pydantic Evals (Pydantic), Observability (Mastra).
- Named stage of one platform: "Test" and "Monitor" (LangChain lifecycle), "Govern" (CrewAI), "Observe and Govern" (Orkes).
- Feature line only: n8n ("AI governance: Human-in-the-loop, guardrails, evaluations."), Vercel (Observability and Audit logs under "Detect"), Temporal ("Get full visibility into your running code").
- Delegated to partners: CrewAI ("powered by Arize, Galileo, DataDog, and Patronus"), Temporal (Braintrust, Langfuse, OpenBox Governance integrations).
- Production traces as the source of test cases recurs: LangSmith "Turn traces into realistic datasets and eval every step"; Pydantic "turn failures into eval cases"; Mastra "Capture traces and user feedback into versioned datasets"; CrewAI "turns every production run into training data".
- No vendor uses "verify" as a product or stage name. The only use is Pydantic's "verify the fix".

### Presentation of cost and model routing (Akka Optimize analog)

- **Gateway product:** LangSmith LLM Gateway (spend limits, fallbacks, PII redaction; framed as governance), Pydantic AI Gateway ("spend controls"), Vercel AI Gateway (routing for availability, cost or latency; "No markup on tokens").
- **Named stage:** CrewAI "Optimize" ("Multi-LLM testing for model swapping at runtime, find the right model for every workflow"; "save money").
- **Design choice:** n8n ("Your token spend, tamed": use deterministic steps where an agent is not needed); Orkes (harden repeated agent behaviour into deterministic paths).
- **Metric only:** Mastra ("Track latency, cost, model calls, and tool usage"), LangSmith Monitor ("Track cost, latency, errors, and tool behavior").
- **Absent:** Temporal and LlamaIndex present no agent cost or routing capability.
- Vercel AI Gateway is the only page that explains routing as cost reduction by task: "Everyday requests route to a cost-efficient open model. Complex jobs escalate to a frontier model only when needed."

### The simplest presentations of a multi-part offering

**1. CrewAI home page: one platform presented as verb-named stages.**
Technique: the nav carries two entries ("Enterprise", "Open Source"). The home page explains the paid platform as four stages named by a single verb each (Discover, Build, Govern, Optimize). Each stage has one headline, one sentence and four bullets, and names a component only where needed (CrewAI Discovery, Control Plane). The paid product's own name (AMP) never appears on the home page. **Inferred relevance:** this matches the Akka rule that solutions are capabilities of one platform. CrewAI already uses "Optimize" as a stage name.

**2. Pydantic: one sentence that assigns a verb to each named part.**
Technique: the meta description reads "Observe with Logfire, evaluate with Pydantic Evals, build type-safe agents with Pydantic AI, and track LLM costs with AI Gateway." Each name is attached to the job it does, so the reader learns all four names from one sentence. On the Pydantic AI page each part carries an inline status label ("Open source · Pydantic Evals", "Optional platform · Logfire", "Optional service · AI Gateway"). **Inferred relevance:** the verb-to-name sentence transfers to the four Akka solutions. The "Optional" labels conflict with the Akka rule that no solution is presented as usable on its own.

**3. Temporal: open source and hosted service as two hosting paths of one platform.**
Technique: one section, one sentence per path, one shared guarantee: "Temporal is an open-source project that you are free to use and host in your own environment. You can also let us host the Temporal Service for you with Temporal Cloud. Either way, we never see your code." The nav lists Temporal Cloud under "Platform", beside "Overview" and "How Temporal Works". n8n does the same with "Managed Cloud", "Self-hosted" and "Air-gapped".

**Technique for many parts: LangChain's lifecycle spine.** LangChain names 10 products in its nav, more than any vendor except Vercel. The home page still makes them navigable with one tabbed section, "Accelerating the Agent Development Lifecycle", whose six stages (Build, Test, Deploy, Monitor, Iterate, Govern) each end in buttons naming the products for that stage. The nav attaches a five-to-seven-word job descriptor to every product.

### Category language the vendors converge on

- **"agents and workflows"** as a pair: Orkes ("One Platform. Agents and Workflows."), n8n ("the platform for agents and workflows"), Mastra ("Deploy your Mastra agents and workflows"), Temporal ("Orchestrate your workflows, AI apps, and agents").
- **"durable" / "Durable Execution":** Temporal (the category term), Orkes ("Run them durably"), Pydantic AI ("durable execution to recover from interruptions"), LangSmith Deployment ("a durable runtime with exactly-once execution"), Vercel ("durable backends"), LlamaIndex ("Build durable agents that automate knowledge work").
- **"harness":** LangChain ("Own your harness"), CrewAI ("The agent harness"), Pydantic AI Harness, Mastra Harness, Vercel Sandbox ("an entire agent harness").
- **"govern":** LangChain stage, CrewAI stage, Vercel platform line, Orkes "Observe and Govern", n8n "AI governance".
- **"gateway":** LangSmith LLM Gateway, Pydantic AI Gateway, Vercel AI Gateway.
- **"deterministic"** set against agent behaviour: Orkes, n8n (dial), LangGraph ("a balance of deterministic and agentic steps"), CrewAI ("Create deterministic agent workflows").
- **"production"** in heroes: Pydantic, Orkes, Mastra meta ("from prototype to production"), LangChain ("teams running agents in production").
- **"human-in-the-loop"**: LangChain, CrewAI, Orkes, n8n, Temporal, Pydantic AI.
- **"agent engineering" / "AI engineering":** LangChain ("agent engineering platform"), Pydantic ("AI engineering stack").

### Language the vendors avoid

- **"agentic AI":** one visible occurrence across the pages fetched, on CrewAI pricing ("Scale agentic AI across the organization"). "Agentic AI platform" appears zero times. "agentic" appears as an adjective on specific nouns: "Agentic Infrastructure" (Vercel), "Agentic Workflow Platform" (Orkes), "Agentic document processing" (LlamaIndex), "agentic workflows" (CrewAI, n8n).
- **"verify" and "specify"** as product or stage words: unused. "Optimize" is used once as a stage name (CrewAI).
- **"AI-native":** appears in visible text only inside a Mastra customer-story title (Range) and an AI SDK component description. LangChain uses it only in a blog URL slug (Rippling).
- **Plain "platform" without a qualifier** in a home `<h1>`: every vendor that uses "platform" in a hero qualifies it ("Trusted Platform for Production AI", "The Agent Engineering Platform", "One Platform. Agents and Workflows.").
- **Plan prices on home pages:** none of the nine home pages shows a plan price. LlamaIndex quotes a unit cost for its model ("for less than half a cent per page"). Free-tier allowances appear in CTA sub-lines (Pydantic "10M telemetry records free every month"; LlamaIndex "10,000 free credits per month"; Temporal "$150 in free credits").
