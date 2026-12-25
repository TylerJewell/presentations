# Point-solution competitors: website messaging survey

Fetch date for every page: 2026-10-26.

## Method and conventions

- Each page was downloaded as raw HTML with `curl`, and its visible text was extracted with a local HTML parser. Quotes below are copied from that extracted text. WebFetch summaries were used as a cross-check only; where a WebFetch summary and the raw HTML disagreed, the raw HTML is recorded.
- Text inside quotation marks is verbatim, including the vendor's capitalisation, punctuation and typos.
- **[inferred]** marks anything not read directly from the page: section order taken from DOM order, what sits above the fold, the company behind a quote when the page prints only a name, and the purpose of a mechanism.
- "Above the fold" is inferred from DOM order. No page was rendered in a browser.
- Animated counters and tab panels that render client-side are recorded as they appear in the static HTML. Where a hidden tab's copy was recovered from the page's embedded data, the entry says so.
- Raw HTML and extracted text are kept under `scratchpad/research/ps-raw/<vendor>/`.

## Vendors and the Akka solution each one maps to

| Akka solution | Vendor | Page used |
|---|---|---|
| Akka Verify | Arize AI | https://arize.com/ |
| Akka Verify | Braintrust | https://www.braintrust.dev/ |
| Akka Verify | Galileo | https://galileo.ai/ |
| Akka Verify | Credo AI | https://www.credo.ai/ |
| Akka Optimize | Portkey (now Prisma AIRS AI Gateway, Palo Alto Networks) | https://portkey.ai/ and https://www.paloaltonetworks.com/ai-security/ai-gateway |
| Akka Optimize | OpenPipe (now CoreWeave Forge) | https://openpipe.ai/, https://www.coreweave.com/products/coreweave-forge, https://www.coreweave.com/products/coreweave-forge/model-distillation, https://www.coreweave.com/products/coreweave-forge/serverless-rl, https://www.coreweave.com/products/coreweave-forge/serverless-sft |
| Akka Optimize | Fireworks AI | https://fireworks.ai/ |
| Akka Specify | Kiro (AWS) | https://kiro.dev/ |
| Akka Specify | Tessl | https://tessl.io/ |
| Akka Specify | GitHub Spec Kit | https://github.com/github/spec-kit (README via raw.githubusercontent.com), https://github.github.io/spec-kit/, https://github.github.io/spec-kit/concepts/sdd.html, GitHub REST API for stars and release |

## Hero copy at a glance

Word counts were taken with `wc -w` on the verbatim strings, with stray dash tokens removed.

| Vendor | Hero headline | Words | Subhead | Words |
|---|---|---|---|---|
| Arize | "The agent observability and evaluation platform." | 6 | "Turn production signals into continual learning so your agents improve with every interaction." | 13 |
| Braintrust | "Ship quality agents at scale" | 5 | "Discover patterns in production, turn them into evals, and improve quality with every release." | 14 |
| Galileo | "Don't just monitor AI failures. Stop them." | 7 | "Galileo is the AI observability and eval engineering platform where offline evals become production guardrails." | 15 |
| Credo AI | "AI Governance, Built for the Agentic Era" | 7 | Two-sentence paragraph (quoted in the Credo entry) | 57 |
| Portkey (portkey.ai) | "Portkey is now PRISMA AIRS AI Gateway" | 7 | "Observe, govern, and secure every AI interaction across your enterprise. Now generally available." | 13 |
| Prisma AIRS AI Gateway | "The AI Control Plane for the Enterprise" | 7 | "Discover, govern, and secure your AI with the Prisma AIRS AI Gateway" | 12 |
| CoreWeave Forge | "CoreWeave Forge" | 2 | "Run, observe, curate, improve, and evaluate models and agents in one connected AI development platform without locking your work to one cloud, model, or framework." | 25 |
| CoreWeave Model Distillation | "CoreWeave Model Distillation" | 3 | "Train a smaller model for the task you already run in production. Turn real examples into training data, compare candidates against your current model, and move traffic when the results meet your quality bar." | 34 |
| Fireworks AI | "Intelligence is power. Own yours." | 5 | "One platform to run, orchestrate, and train open models with world-class researchers and uncompromising quality." | 15 |
| Kiro | "Move beyond AI coding to agentic engineering" | 7 | "Kiro helps developers and teams do their best work: turn prompts into executable specs, validate code correctness to find bugs unit tests miss, and build across large codebases with parallel agents that learn from every session." | 36 |
| Tessl | "Build your software factory, one skill at a time" | 9 | "From skills to loops to factory. Composable and built to grow with you." | 13 |
| Spec Kit | "🌱 Spec Kit" (README H1) / "GitHub Spec Kit" (docs H1) | 2–3 | "Build with a spec, fix a bug, or assess an idea — with your coding agent." | 15 |

---

# Verify-adjacent vendors

## Arize AI

URL: https://arize.com/ (fetched 2026-10-26). Page title: "Agent Observability, Evaluation & Improvement Platform | Arize AI".

**Hero.**
- Headline (H1): "The agent observability and evaluation platform."
- Subhead: "Turn production signals into continual learning so your agents improve with every interaction."
- Banner above the header: "Signal is here:" with the link "Find issues. Get proposed fixes".

**Problem statement and category noun.**
- No section is labelled as the problem. The closest statement opens the section "Infrastructure for self‑improving agents.": "Teams can build agents faster than they can review traces. Signal surfaces what matters, uncovers root causes, and generates review-ready fixes."
- The three pillars are introduced by questions an engineer asks: "What did my agent actually do?", "Is my agent getting better or worse?", "Will this fix actually make things better?"
- Category nouns: "agent observability and evaluation platform" (H1); "Improvement Platform" (page title); Arize AX is "the managed AI engineering platform" and Phoenix is "the leading open-source platform for AI observability and evaluation" (FAQ).

**Named parts.**
- Header nav shows 2 products: "Arize AX", "Phoenix OSS".
- The tab strip directly under the hero shows 4: "Observe", "Evaluate", "Learn", "Alyx".
- Further named parts: "Signal", "Alyx" ("Your AI engineering agent"), "ADB"/"adb" ("The datastore for GenAI traces"), "DataFabric", "OpenInference", "Self-hosted Arize AX", "Phoenix Open Source", newsletter "The Evaluator".

**Section sequence** (DOM order).
1. Banner "Signal is here: Find issues. Get proposed fixes"
2. Hero
3. "Powering the world’s leading AI teams" (logo marquee)
4. Tab strip: Observe / Evaluate / Learn / Alyx
5. Stats row
6. Eyebrow "Arize AX: The Agent Experience"; H2 "Agent debugging needs end-to-end workflows" (Observe, Evaluate, Learn, each under its question heading)
7. Eyebrow "Built for AI Engineers"; H2 "Infrastructure for self‑improving agents." with H3s "Alyx: Your AI engineering agent", "AI-native: Agent-first debugging for coding agents", "ADB: The datastore for GenAI traces"
8. H2 "Your data stays yours. And stays secure."
9. H2 "Built on open source & open standards."
10. Three testimonials
11. H2 "Get the latest on AI & Observability" (newsletter)
12. FAQ, H2 "Everything you need to know about Arize AX and Phoenix."
13. H2 "Don’t ship vibes." (closing CTA)

**Value quantification.**
- "1 Trillion spans processed", "1 Billion evals per year", "5 Million downloads per month".
- FAQ: "integrates with 40+ models, frameworks, and AI tools".
- Every figure measures Arize's scale or adoption. No figure measures a customer outcome in cost, quality, speed or risk. Speed is implied in copy ("debug, evaluate, and improve agents faster").

**Proof.**
- Logo marquee of two rows. The logos are unlabeled inline SVGs, so the company names are not recoverable from the HTML.
- Testimonials: Roger Bock, Staff Engineer, Wayfair ("We rely on Arize for both pre-launch development and post-launch debugging."); Ralph Bird, Principal Engineer, Pager Duty ("The ability to run real-time online evaluations has been crucial as we've developed our agents."); Rahul Todkar, Head of Data and AI, TripAdvisor ("For anybody who is building AI products or AI solutions, Arize AX is a must for your production system.").
- No named case studies on the home page. No analyst badges. Compliance badges: SOC 2, PCI, ISO, GDPR, HIPAA.

**CTAs, free tier, install, code.**
- Hero CTAs: "Start free", "Book a demo". A toggle offers "Start in the product" or "Start in your terminal".
- Hero install command with a Copy button: `npx evals`. Alternatives in the page script: `bash <(curl -fsSL https://cdn.jsdelivr.net/npm/evals/start.sh)` and `irm https://cdn.jsdelivr.net/npm/evals/start.ps1 | iex`.
- "What does this run?" explains: "Runs the Arize AX CLI via npx, creates a free account, and walks you through setup in Claude Code, Codex, Cursor, GitHub Copilot, or Gemini. Trace, evaluate, and improve your AI agents with your coding agent."
- Free tier, install command and a coding-agent onboarding path all sit in the hero **[inferred from DOM order]**. No code sample.

**Platform or standalone; works-with claims.**
- Positions as a platform with a managed product and an open-source product.
- "Arize integrates with 40+ models, frameworks, and AI tools, including OpenAI, Anthropic, Google, Amazon Bedrock, LangGraph, LangChain, LlamaIndex, CrewAI, OpenAI Agents SDK, DSPy, and more."
- "Built on OpenInference and OpenTelemetry standards, Arize works across Google Cloud, AWS, Azure, and self-hosted environments."
- OpenInference: "Built on OpenTelemetry. Instrument once, no proprietary trace format."

**Notably simple.** The three pillars are introduced by the three questions an engineer asks, and each question has one sentence of answer.

**Notably confusing.**
- The category noun differs across title, H1 and FAQ ("Improvement Platform", "evaluation platform", "AI engineering platform").
- Two products need a FAQ entry, "What’s the difference between Arize products?"
- "Signal" is named in the top banner and is not explained until the seventh section.
- "Alyx" sits as a fourth tab beside three verbs.

## Braintrust

URL: https://www.braintrust.dev/ (fetched 2026-10-26). Page title: "Braintrust - The active observability platform for agents". Meta description: "Ship quality agents at scale. Braintrust is the AI observability platform for tracing production, running evals, and catching regressions before they reach users."

**Hero.**
- Eyebrow link: "One platform for agent observability"
- Headline (H1): "Ship quality agents at scale"
- Subhead (H2): "Discover patterns in production, turn them into evals, and improve quality with every release."

**Problem statement and category noun.**
- H3: "Agents fail differently than normal software. You need active observability to monitor and fix them."
- Body: "AI drifts and regresses silently. With patterns surfaced automatically, the best teams can evaluate against expectations and iterate continuously."
- Category nouns: "active observability platform for agents" (title), "agent observability" (eyebrow), "AI observability platform" (meta).

**Named parts.**
- Product nav shows 3, each with a two-word gloss: "Observe" / "Trace everything", "Evaluate" / "Test what ships", "Discover" / "Find behaviors".
- Body names the same 3 as "Observability", "Evals", "Discovery".
- Features: "Loop agent", "Pattern automations" ("Patterns"), "Task-specific trace views", "Trace to dataset", "MCP", "Framework agnostic", "Native SDKs", "Brainstore", "Nitro" (Brainstore's query engine).

**Section sequence** (DOM order).
1. Eyebrow and hero, with a "Build with agents" button carrying Claude, Codex and Cursor icons
2. H2 "Trusted by the best AI teams" (logo strip)
3. "Inspect agent traces in real time" (product visual)
4. Tab row: Workflow / Platform / Scale / Security / Customers
5. H3 "Agents fail differently than normal software. You need active observability to monitor and fix them." with items "Trace everything", "Measure quality with evals", "Catch issues early"
6. H3 "Agent observability and evals for the whole team. From engineering to product, in one platform." with H4 Observability, Evals, Discovery
7. H4 "Everything you need to build smarter, faster" (feature grid)
8. H3 "Brainstore, the database built for AI data at scale. Faster investigations with Nitro." (benchmark against "Competitor A" and "Competitor B")
9. H3 "Secure by default. Compliant from day one."
10. H3 "Built for teams running agents in production. From first ship to enterprise scale." (testimonials and stories)
11. H3 "Trace everything" with "Sign up" (closing)

**Value quantification.**
- "<24hrs To deploy a new frontier model" (Notion story card).
- "5% Reduction in negative rules" (Graphite story card).
- "How Notion evaluates AI at scale across 70 engineers" (story title).
- Brainstore benchmark multipliers render as "0.00×" and "0 MS" in static HTML; the values fill in client-side and were not captured.
- Quality leads ("Ship quality agents", "improve quality with every release"). Speed is second.

**Proof.**
- Logo strip (aria-labels, in order): Airtable, Notion, Lovable, Instacart, Stripe, Suno, Vercel, Dropbox, Coursera, Replit, Superhuman, Granola, Dia.
- Named stories: "How Notion evaluates AI at scale across 70 engineers", "How Graphite builds reliable AI code review at scale".
- Quotes print name and title only. The company for each is taken from the adjacent logo **[inferred]**: Kylie Czajkowski, Agent Experience Manager, Cloudflare ("We get to iterate directly in development and then ship it to production."); Fred Zhao, Software Engineer, Pylon ("This discipline is what Braintrust was built for."); Torehan Sharman, ML Engineer, Eve ("When it comes to resolving issues for our agents, Patterns helped us become more proactive instead of reactive."); Matt Terrell & Sidharth Srinivasan, Product Management, Box ("Braintrust is our single source of truth for all of our datasets."); Luis Héctor Chávez, CTO, Replit ("Braintrust helped us identify several patterns that we wouldn't have found."); Allen Kleiner, AI Engineering Lead, Retool ("Loop helps us understand trace details that would be impossible to scan manually.").
- No analyst badges. Compliance: "SOC 2 Type II certified. GDPR compliant. SSO, RBAC, HIPAA compliant, and hybrid deployment options out of the box."

**CTAs, free tier, install, code.**
- Hero CTAs: "Start building", "Contact sales". Secondary hero control: "Build with agents".
- Deeper CTAs name first actions: "Log your first trace", "Run your first eval", "Investigate your production traces", "Set up MCP", "Read SDK docs".
- No code sample, no install command, no free-tier mention on the home page.

**Platform or standalone; works-with claims.**
- "in one platform".
- "Framework agnostic. Works with any stack you're already using. No framework lock-in, no rewrites, no vendor dependencies to manage."
- "SDKs for Python, TypeScript, Go, Ruby, C#, and more."
- "Hybrid deployment. Deploy Brainstore data plane on your own infrastructure."
- No model providers named. OpenTelemetry not mentioned.

**Notably simple.** The subhead is the workflow in three verbs. The nav uses three verbs, each with a two-word outcome. The problem is one sentence.

**Notably confusing.**
- The pillars are named twice with different word forms ("Discover"/"Discovery", "Evaluate"/"Evals").
- "Active observability" appears in the title and the problem statement without a definition.
- The tab row (Workflow, Platform, Scale, Security, Customers) is a second navigation scheme beside the three pillars.

## Galileo

URL: https://galileo.ai/ (fetched 2026-10-26). Page title: "Galileo AI: The AI Observability and Evaluation Platform". Meta description: "Galileo's AI observability and evaluation platform empowers AI teams to evaluate, monitor, and protect GenAI applications and agents at enterprise scale."

**Hero.**
- Headline (H1): "Don't just monitor AI failures. Stop them."
- Subhead: "Galileo is the AI observability and eval engineering platform where offline evals become production guardrails."

**Problem statement and category noun.**
- "You can't ship when you're flying blind." (opens "Solve the AI measurement problem")
- "Don't settle for generic evals with less than 70% F1 scores." (opens "Build accurate evals")
- "Don't use separate systems for offline testing and online safety." (opens "Turn complexity into confidence")
- "Developers need to know what to fix." (opens "Accelerate your deployments")
- Category nouns: "AI observability and eval engineering platform" (subhead), "Agent Reliability platform" (closing section), "the AI measurement problem" (section heading), "eval engineering" (coined term, used without definition).

**Named parts.**
- The first three sections after the hero are three steps: "Capture your groundtruth", "Build accurate evals", "Go from evals to guardrails".
- Footer products: "Agent Reliability", "Signals", "Luna-2", "Protect". Body names "insights engine" and links "Learn about Insights". Diagram names "Galileo Evaluation Engine".
- Eval families: "RAG Evals", "Agent Evals", "Safety Evals", "Security Evals", "Custom Evals".

**Section sequence** (DOM order).
1. Hero
2. H5 "Capture your groundtruth" / "Build accurate evals" / "Go from evals to guardrails"
3. H5 "Trusted by enterprises, loved by developers" (logo strip)
4. H3 "Solve the AI measurement problem"
5. H3 "Accelerate your deployments"
6. H3 "Turn complexity into confidence"
7. H3 "Run the full eval engineering lifecycle"
8. H3 "Deploy how you want" (01 SaaS, 02 Virtual Private Cloud, 03 On-Premises)
9. Testimonials
10. H2 "Ready to ship with confidence?"

**Body copy of the three steps.**
- "Build your datasets from synthetic, development, and live production data. Capture subject matter expert annotations to create a living asset that continuously grounds your AI systems."
- "Don't settle for generic evals with less than 70% F1 scores. Galileo auto-tunes metrics from live feedback to create evals that are fit to your environments."
- "Today’s evals are tomorrow’s guardrails. But only if you can run them at scale. Distill your optimized evals into Luna models that monitor 100% of your traffic at 96% lower cost."

**The guardrail claim, verbatim.** "Galileo brings unit testing and CI/CD rigor into the AI development lifecycle through the eval-to-guardrail lifecycle. Pre-production evals become production governance. Eval scores automatically control agent actions, tool access, and escalation paths. No glue-code required."

**Value quantification.**
- "70% F1" (the accuracy level generic evals fall below), "100% of your traffic", "96% lower cost", "20+ out-of-box evals".
- Product diagram figures: "15%", "67%", "100%", "0%", "$0.0733", "3 Judges".
- Quote figures: "Before Galileo, we could go three days before knowing if something bad is happening. With Galileo, we can know in minutes." (Clearwater Analytics); "getting from 70% to 100% accuracy" (Satisfi Labs).
- Risk leads the headline ("Stop them"). Quality (F1) and cost (96%) lead the body.

**Proof.**
- Logo strip of 7 unlabeled SVGs; names not recoverable from the HTML.
- 11 attributed testimonials: Waseem Alshikh (Writer), Vijoy Pandey (Outshift by Cisco), Surojit Chatterjee (Ema), Santiago Pombo (NVIDIA), Randall Newman (Satisfi Labs), Mikiko Chandrasekhar (MongoDB), João Moura (CrewAI), Jim Nottingham (HP), Giovanna Carofiglio (Outshift by Cisco), Darrel Cherry (Clearwater Analytics), Alex Klug (HP).
- No named case study on the home page ("Case Studies" in the footer). No analyst badges.

**CTAs, free tier, install, code.**
- Header: "Login", "Get Started for Free", "Book a Demo".
- Hero: "Book a Demo" only.
- Body: "Learn About The Platform", "Learn about Insights", "Read More", "Learn About Eval Engineering". Closing: "Sign Up", "Book a Demo".
- No code sample or install command. Free tier appears only as the header label.

**Platform or standalone; works-with claims.**
- "our complete Agent Reliability platform".
- No framework-agnostic or provider-agnostic claim on the home page. Partner quotes name NVIDIA NeMo and NIM, CrewAI and MongoDB, which implies integrations **[inferred]**.

**Notably simple.** The subhead names one mechanism (offline evals become production guardrails), and the first three sections are that mechanism's steps in order, each carrying a number.

**Notably confusing.**
- "Eval engineering" is never defined.
- "Insights" in the body and "Signals" in the footer appear to name the same engine **[inferred]**.
- The body of "Run the full eval engineering lifecycle" is animated one letter per element; the static HTML reassembles to "Galileo is built to support the workflows deployed in some of the world's most advanced AI teams. Leverage best practices honed in high-stakes environments with autotune feedback loops and cutting-edge data science." A non-JS reader (search crawler, answer engine) sees single letters.

## Credo AI

URL: https://www.credo.ai/ (fetched 2026-10-26). Page title: "Credo AI - The Trusted Leader in AI Governance". Meta description: "Operationalize Trusted AI governance with Credo AI: discover AI, enforce policies, prove compliance, and manage risk across every model, agent, and application."

**Hero.**
- Pre-hero elements: banner "Register Your Interest for the Upcoming Credo AI Trust Summit 2026 in NY | October 22" (an event four days before the fetch date); popup H2 "We Made the List!" ("Fast Company just named Credo AI one of the Most Innovative Companies of 2026."); webinar banner "AI Governance Connectors: Common Integration Types and the Need for Flexibility".
- Eyebrow: "The Platform and Experts Behind Trusted AI"
- Headline (H1): "AI Governance, Built for the Agentic Era"
- Subhead (57 words): "Credo AI created the AI governance category, and is defining it for the agentic era. Powered by a Knowledge Graph fusing global regulatory intelligence with your business context, and backed by forward-deployed experts, our platform helps enterprises discover their AI, enforce policy, manage AI risk and achieve Measurable Trust across every agent, application, model, and AI vendor."

**Problem statement and category noun.**
- Eyebrow "The Challenge". H2: "AI is Scaling Faster Than You Can Govern It. Agents Just Made It Autonomous."
- Body: "Enterprises are deploying agents, models, and applications at unprecedented speed – and agents now act autonomously, in milliseconds, thousands of times an hour. Governance is still manual, fragmented, and stuck in spreadsheets. You cannot govern a system that acts in milliseconds with a monthly audit."
- Stat pair: "60% of enterprise are scaling AI" / "Only 4% are governing it." linked to "Credo AI: State of AI Governance 2026 Report".
- Category nouns: "AI governance" (claims to have created the category), "Agent Governance", "Measurable Trust" (coined, undefined), "The Only Pure-Play Platform Governing Every Layer, Including Agents".

**Named parts.**
- Home page platform section shows 3: "AI Registry", "Risk Intelligence", "Policy Engine". GAIA ("Govern AI Assistant") is named in the section intro.
- Product menu shows 6 capabilities: "AI Registry", "Shadow AI Discovery", "Risk & Compliance Management", "Regulatory & Policy Intelligence", "Govern AI Assistant (GAIA)", "Agent Governance" (with "Agent Governor Research Preview").
- Also named: "Knowledge Graph", "Advisory", "Policy Packs", "Insights Hub".
- Policy packs listed: "EU AI Act", "NIST AI RMF", "ISO-42001", "OMB M-25", "CO ADMT", "NAIC AI".

**Section sequence** (DOM order).
1. Banners and popup
2. Hero
3. Eyebrow "The Challenge"; H2 "AI is Scaling Faster Than You Can Govern It. Agents Just Made It Autonomous."
4. Eyebrow "The Standard for Trusted AI"; H2 "Defining AI Governance Since 2020. Now Defining Agent Governance." ("Supports all Systems": Agents, Models, Applications, Workflows; policy packs)
5. Eyebrow "Platform"; H2 "One Platform to Govern Every AI Entity" (integrations; H3 AI Registry, Risk Intelligence, Policy Engine)
6. Eyebrow "Why Credo AI"; H2 "Purpose-Built for AI Governance" ("We didn't bolt AI features onto a GRC tool."), with a Credo AI column against an "Alternatives" column under H3s "The Only Pure-Play Platform Governing Every Layer, Including Agents", "Continuous, Not Point-in-Time", "Contextual: A Governance Knowledge Graph That Knows Your Business", "Six Years of Regulatory Authority, Out of the Box"
7. H2 "Recognized for Our Pioneering Work in AI Governance" (testimonial carousel)
8. H2 "The Agentic Enterprise Runs on Governed AI" ("Every platform shift produces its trust layer. Cloud had security. Data had governance. AI has Credo AI and enterprises across insurance, financial services, federal, and healthcare are already scaling on it.")

**The "Alternatives" column, verbatim.**
- "Security tools watch agents but can't sanction them. GRC tools document AI but can't see agents at all."
- "Snapshot compliance – already outdated by deployment."
- "Generic checklists with no awareness of your context."
- "Manual policy mapping, months of work."

**Value quantification.**
- "60%" / "4%" (the governance gap), "143B+ Transactions Protected" (AdeptID card), "300+ integrations", "by at least 10x the speed of trying to do it manually" (EU AI Act compliance, quote), "Since 2020", "#6 Overall Rank" (Fast Company 2026, Applied AI).
- Risk leads.

**Proof.**
- Logos (from image file names): AdeptID, Amazon, Booz Allen, Northrop, Mastercard, Databricks, Microsoft (sponsor), IBM, McKinsey, Madrigal Pharmaceuticals, Principal, Autodesk.
- Named quotes: Andrew Reiskind, Chief Data Officer at Mastercard; Renee Langeness, Director of Data Governance at Principal; Heather Gentile, Director of Product (IBM named in the quote); Roger Roberts, Principal, Digital Technology (McKinsey logo adjacent **[inferred]**); Sarah Bird, Chief Product Officer for Responsible AI, and Mehrnoosh Sameki, Principal PM Manager (employer not printed; Microsoft logo adjacent **[inferred]**); Kathleen Cachel, Parth Patel, Brad Mallard (no employer printed).
- Attribution error on the page: the quote "Using the Credo AI Platform, Mastercard is able to manage AI risk…" is printed with the label "Chief Data Scientist, AdeptID" in the carousel.
- Analyst badges: "Forrester Wave™ Leader" and "Fast Company Most Innovative" (footer, "Industry Recognitions").

**CTAs, free tier, install, code.**
- Hero CTAs: "Explore Platform", "Talk to a Governance Expert", "View Case Study".
- Nav: "Talk to an Expert", "Request demo". Closing: "Talk to an Expert", "Read the State of AI Governance 2026 Report", with "No credit card required" printed beside them.
- No code sample, install command or platform free tier. Free tools listed in nav: "AI Governance Insights Hub", "AI Glossary", "AI-Conic Minds", "AI Vendor Risk Profiles", "Generative AI Ops Tools".

**Platform or standalone; works-with claims.**
- "One Platform to Govern Every AI Entity"; "pure-play".
- "Integrates With: Snowflake, Databricks, AWS, Azure, ServiceNow, Jira, Confluence, Slack, GitHub, MLflow"; "300+ integrations".
- Monitoring depends on other tools: "Continuous monitoring, drift detection and real-time alerts by connecting to your observability and monitoring tools."
- Evidence depends on other tools: "Governance across the entire lifecycle – design, development, and production – with evidence flowing back through your monitoring and security stack."
- No model providers named. No open-source or OpenTelemetry claim.

**Notably simple.** One stat pair (60% scaling, 4% governing) and one sentence ("You cannot govern a system that acts in milliseconds with a monthly audit.") state the problem. The Credo-against-Alternatives rows name what the buyer has today.

**Notably confusing.**
- The 57-word hero subhead carries five claims (category creator, Knowledge Graph, forward-deployed experts, four verbs, Measurable Trust).
- "Measurable Trust" is used as a proper noun and never defined.
- A misattributed quote, a stale event banner, a popup ahead of the hero, and "No credit card required" beside demo CTAs.

---

# Optimize-adjacent vendors

## Portkey, now Prisma AIRS AI Gateway (Palo Alto Networks)

URLs: https://portkey.ai/ and https://www.paloaltonetworks.com/ai-security/ai-gateway (both fetched 2026-10-26).

**Where it lives today.** Press coverage found by search reports that Palo Alto Networks announced its intent to acquire Portkey around 30 April–1 May 2026, making Portkey the AI Gateway for Prisma AIRS (sources: pulse2.com, cybermagazine.com, nand-research.com). The Palo Alto page FAQ states: "Prisma AIRS AI Gateway is generally available starting July 16, 2026." The portkey.ai home page remains live. Its hero CTAs link to paloaltonetworks.com.

### portkey.ai

Page title: "Production Stack for Gen AI Builders|Portkey".

**Hero.**
- Top banner: "Portkey is now PRISMA AIRS AI Gateway, generally available for all enterprises. Read More."
- First H1: "Portkey is now PRISMA AIRS AI Gateway". Subhead: "Observe, govern, and secure every AI interaction across your enterprise. Now generally available."
- Second H1 (the earlier hero, retained below the first **[inferred]**): "Production Stack for Gen AI Builders". Subhead: "Portkey equips AI teams with everything they need to go to production - AI Gateway, Observability, Guardrails, Governance, and Prompt Management, all in one platform."

**Problem statement and category noun.**
- No problem section. The closest problem statements are section bodies: "Stop wasting time integrating models" (H6) and "LLM pricing changes frequently, models launch, names shift, billing rules expand, and documentation often lags behind reality."
- Category nouns: "Production Stack for Gen AI Builders", "AI Gateway", "the AI Gateway Pattern", "full-stack LLMOps platform", "The last platform you’ll need in your AI stack".

**Named parts.**
- Subhead names 5: "AI Gateway", "Observability", "Guardrails", "Governance", "Prompt Management".
- Tab row shows 5: "Observability", "Model Catalog", "Guardrails", "Prompt", "AI Governance".
- Also: "MCP Gateway", "Prompt Engineering Studio", RBAC, SSO, "PII redaction", audit logs.

**Section sequence** (DOM order; Framer duplicates each block per breakpoint).
1. Banner; H1 "Portkey is now PRISMA AIRS AI Gateway"; H1 "Production Stack for Gen AI Builders"; tab row
2. "Powering 3000+ GenAI teams" (counters)
3. Testimonial; "Why Portkey ♥" chips
4. H2 "Introducing the AI Gateway Pattern"; H3 "End-to-end LLM Orchestration" (H6 "Stop wasting time integrating models", "Eliminate the guesswork", "Keep AI outputs in check", "No need to hard-code prompts", "Production-ready agent workflows")
5. Eyebrow "Model Context Protocol"; H2 "Secure access to MCP tools"
6. Eyebrow "Plug & Play"; H2 "Integrate in a minute"
7. H2 "A reliable source of truth for LLM pricing"
8. Eyebrow "Democratized Access"; H2 "Take the driver's seat with AI Governance" (H6 "Collaborate while staying secure", "Cut costs, not corners", "Keep it secure with PII redaction", "Stay in control with full visibility", "Single Sign-On")
9. Eyebrow "Backed by experts"; H2 "Recognised by industry leaders"
10. H2 "Trusted by Fortune 500s & Startups"
11. H2 "Latest guides and resources"
12. H2 "The last platform you’ll need in your AI stack"

**Value quantification.**
- "Powering 3000+ GenAI teams"; "access 1,600+ LLMs via a unified API"; "Integrate Portkey in just 3 lines of code".
- Animated counters render as zero in static HTML: "0Tn+ tokens processed daily", "0+ github stars and counting", "LLMs supported", "0% faster Time-to-Market", "annual cost optimization", "0.999% uptime". The intended values were not captured.
- Quote figures: "Portkey has saved us thousands of dollars by caching tests" (Ario); "With 30 million policies a month, managing over 25 GenAI use cases became a pain." (Qoala).
- Cost and operations lead ("Cut costs, not corners", "Monitor performance and costs in real time. Set budget limits and optimize resource allocation to reduce AI expenses.").

**Proof.**
- Quotes: Kiran Prasad (Ario), Tim Manik (Internet2), Eric Walk (Perficient), JD Fiscus (RVO Health), Shae Selix (Snorkel AI), Patrick L (QA.tech), Prateek Jogani (Qoala), Oras Al-Kubaisi (Figg), "AI Leader, Fortune 500 Pharma Company".
- "Top-rated on G2 by developers and AI teams building secure, production-grade GenAI applications." (no score); "Featured in analyst discussions on emerging AI infrastructure and tooling." (no firm named); Product Hunt badge; "HIPAA COMPLIANT".

**CTAs, free tier, install, code.**
- Hero CTAs: "Watch the webinar", "Contact us" (both go to paloaltonetworks.com). Closing: "Book a demo", "Get started for free".
- Code sample mid-page with tabs Node.js / Python / OpenAI JS / OpenAI Py / cURL: `import Portkey from "portkey-ai"; const portkey = new Portkey(); … model: "@openai/gpt-4.1" …`. Not above the fold **[inferred]**.

**Works-with claims.** "1,600+ LLMs via a unified API"; "no changes to your existing stack"; "We have open-sourced the dataset we use internally to keep pricing accurate across providers."; hybrid deployment quote: "the gateway in our network with the control plane SaaS".

### Prisma AIRS AI Gateway page (paloaltonetworks.com)

- H1: "The AI Control Plane for the Enterprise". Subhead: "Discover, govern, and secure your AI with the Prisma AIRS AI Gateway". Hero CTAs: "Watch videos", "Read our blog".
- "Trusted by": Phreesia, swiggy, brainbase, qure, cyera, qoala.
- Problem (eyebrow "CHALLENGES"): H2 "AI Is Moving Faster Than You Can Govern It". "The faster your teams adopt AI, the wider the gaps in what you can see, govern, and secure". Three items: "Shadow AI. You can't see the AI your teams already use or what it costs." "Data Exposure. AI interactions can bypass policies, expose sensitive data and trigger unsafe outputs." "Agents Overstep. Agents act across systems without clear identity, permission or accountability."
- Use cases: "Coding Assistants", "Enterprise Agents", "Copilots".
- "What We Offer": "Prisma AIRS AI Gateway brings AI governance, identity and runtime controls together in one place." Three verbs: "Discover AI usage", "Govern AI interactions", "Secure every agent".
- Key capabilities (6): "Observability", "Governance", "Universal API" ("Get secure access to more than 3000 LLMs, MCP servers and tools."), "Operational Controls", "Identity Verification" ("Verify which agent is acting, what it can access and who authorized the action."), "Runtime Security".
- "By the numbers": "8.3B requests processed through the gateway each month"; "107T tokens transacted monthly across all enterprise customers"; "14T tokens served via Anthropic each month, the #1 model provider on the AI Gateway" (source link: portkey.ai/rankings/monthly).
- Analyst: "Palo Alto Networks Named a current "Company to Beat" in the June 2026 Gartner® AI Vendor Race".
- FAQ on cost: "Firstly, AI Gateway enables you to see all AI traffic, which helps reduce cost overflows due to unidentified AI usage. Secondly, once the usage patterns are identified, you can impose controls such as which team can access which model, set rate limits and set quotas for models. … Additionally, AI Gateway supports caching capabilities to help reduce LLM usage costs and improve efficiency."
- FAQ on latency: "typically less than 1 ms at p50 for prompts".
- FAQ on lock-in: "The AI Gateway acts as a universal bridge between your enterprise and any AI provider. … This gives you the freedom to swap AI vendors instantly without having to rewrite any of your internal applications."

**Platform or standalone.** Portkey presented itself as "all in one platform". Under Palo Alto it is one part of Prisma AIRS. The cost and routing message moved from the hero to the FAQ, and security and governance now lead.

**Notably simple.** The Palo Alto page states three problems as three short noun labels ("Shadow AI", "Data Exposure", "Agents Overstep") with one sentence each.

**Notably confusing.**
- portkey.ai carries two H1 heroes with two category nouns.
- Counters render as zero for any non-JS reader.
- Footer reads "© 2025 Portkey, Inc."
- Routing to cheaper models, the original Portkey value, is no longer stated in either hero.

## OpenPipe, now part of CoreWeave Forge

URLs (fetched 2026-10-26): https://openpipe.ai/; https://www.coreweave.com/products/coreweave-forge; https://www.coreweave.com/products/coreweave-forge/model-distillation; https://www.coreweave.com/products/coreweave-forge/serverless-rl; https://www.coreweave.com/products/coreweave-forge/serverless-sft.

**Where it lives today.**
- openpipe.ai is a single-page app. Its static HTML carries only the title "OpenPipe" and the meta description "The OpenPipe platform has migrated to Weights & Biases and CoreWeave. Browse migration details and the OpenPipe technical archive." The visible copy was read from the page's JavaScript bundle: "Following our acquisition by CoreWeave in 2025, we successfully migrated OpenPipe's core functionality, including model distillation, to the CoreWeave platform. We also continue to support the open-source ART trainer." and "We've preserved OpenPipe's technical posts and published research in our blog archive."
- Archived post "OpenPipe training and inference migrating to W&B" (dated May 18, 2026, from the same bundle): "Effective July 30, 2026, it will no longer be possible to train new models or perform inference on existing models on OpenPipe.ai."
- https://wandb.ai/site/wb-training and https://wandb.ai/site/serverless-rl both redirect to https://www.coreweave.com/products/coreweave-forge/serverless-rl.
- The CoreWeave Forge FAQ: "CoreWeave Forge is the development layer of the CoreWeave platform, bringing together the former Weights & Biases, OpenPipe, and Marimo products in one connected environment."
- OpenPipe's capabilities are now sold as CoreWeave Forge products: Serverless SFT, Serverless RL (with ART and RULER), Model Distillation, Serverless Inference. Model Distillation is the closest match to Akka Optimize and is recorded in full.

### CoreWeave Forge (overview)

Page title: "CoreWeave Forge | Your AI Loop, Connected". Banner: "CoreWeave Forge is here: connect your AI loop and compound every improvement."

**Hero.**
- H1: "CoreWeave Forge"
- Subhead: "Run, observe, curate, improve, and evaluate models and agents in one connected AI development platform without locking your work to one cloud, model, or framework."
- CTAs: "Start building", "Read the launch blog".

**Problem statement.** Eyebrow "The AI loop"; H2 "Every run makes the next one better". Body: "Most teams already run the same basic cycle: serve a model or agent, watch what it does, turn that signal into data, improve the system, and evaluate that the new version is better before it ships. The problem? They run it on a set of tools that were never built to work well together, so the loop only moves on copy and paste. CoreWeave Forge connects all five stages on one AI development platform, so your progress continually carries from one step to the next."

**Category noun.** "one connected AI development platform"; "the development layer of the CoreWeave platform"; "the AI loop".

**Named parts.**
- Loop stages, 5: "Run", "Observe", "Curate", "Improve", "Evaluate".
- Products, 11: "Weights & Biases Models", "Serverless SFT", "Serverless RL", "Model Distillation", "Serverless Inference", "Dedicated Inference", "CoreWeave Agent Lens", "CoreWeave Sandboxes", "CoreWeave ARIA", "CoreWeave Registry", "CoreWeave Notebooks". Grouped as Training, Tools, Inference, Agent Development.

**Section sequence.**
1. Hero
2. "The AI loop" (5 stages)
3. "WATCH"; H2 "Built for continuous AI improvement"
4. H2 "Three promises, one connected environment" (H3 "Your best work goes into the agent, not wiring tools together", "Confidence is earned on your own workload", "Production behavior fuels what you build next")
5. "Products in Forge"; H2 "Everything you need to close the loop"
6. "Connected, not closed"; H2 "Bring your stack,keep your options" ("Any model", "Any framework", "Any cloud")
7. Related resources
8. FAQ
9. Pricing: "Forge Free $0/mo"; "Forge Pro Starts at $60/month, billed monthly"; "Forge Enterprise Custom plans"
10. H2 "Ship it, observe it, keep making it better"

**Integration claim, verbatim.** "Training, tracking, evaluation, agent development, and serving have traditionally lived as separate products, with a different login, tab, and data handoff required for tool. Forge connects your whole loop under one account and makes it accessible via one navigation."

**Works-with claims.** "its SDK is framework and LLM agnostic"; "connects to workloads wherever they run (including on-prem infrastructure and other cloud providers)"; "everything the loop produces kept in open, portable formats in CoreWeave Registry".

### CoreWeave Model Distillation

**Hero.**
- Eyebrow: "TASK-SPECIFIC MODEL TRAINING"
- H1: "CoreWeave Model Distillation"
- Subhead: "Train a smaller model for the task you already run in production. Turn real examples into training data, compare candidates against your current model, and move traffic when the results meet your quality bar."
- CTAs: "Request preview access", "Read the docs".

**Problem statement.** H2 "From production traffic to a specialized model": "Once you've iterated on your prompt until a frontier model delivers the quality you want in production, you can test whether a smaller model is a better fit. CoreWeave Model Distillation connects production examples, managed training, and evaluation against the model you run today, so you can make that decision before moving traffic."

**Named parts and section sequence.**
1. Hero
2. H2 "From production traffic to a specialized model", with H3s "Fit the model to the task", "Prove it on your own traffic", "Close the production loop"
3. Eyebrow "Deploy"; H2 "Your model, your move" ("Roll out traffic in slices, roll back with one change, and build on open-weight models that stay portable."), with H3s "Move traffic gradually", "Keep your current model as a reference", "Keep your model portable", "No separate fee"
4. "Model Distillation is part of CoreWeave Forge"; H2 "Turn production evidence into model improvement"
5. FAQ (8 questions)
6. Related resources

**Key copy, verbatim.**
- "Compare candidates against the model you run today on held-out examples from your own traffic. Inspect individual judgments and behavioral differences, not just aggregate scores, before deciding whether to switch."
- "Keep the model you are replacing available as a reference stream. Continue comparing behavior on live traffic and shift traffic back if the candidate does not meet your quality bar."
- "Every candidate starts from an open-weight base model, so the model you ship isn't tied to one vendor's model family."
- "Model Distillation isn't billed separately. You pay standard rates for the services the workflow uses, including Serverless SFT at $2.70 per GPU-hour, prorated by active training time, plus Serverless Inference, Agent Lens, Weights & Biases Models, and artifact storage."
- FAQ limit statement: "These steps improve the training data; they do not guarantee that the trained model will avoid every error."
- FAQ: "You decide whether it meets your quality bar."

### CoreWeave Serverless RL (formerly OpenPipe ART and RULER)

- Eyebrow "REINFORCEMENT LEARNING"; H1 "Serverless RL"; subhead: "Post-train LLMs for multi-turn agentic tasks while keeping control of examples, environments, rewards, and hyperparameters. CoreWeave manages elastic GPU capacity and distributed training so you can focus on agent behavior." CTAs: "Copy notebook", "Read the docs".
- The first section says when not to use the product. H2 "Reinforcement learning for agents that learn from outcomes": "Not every agent problem needs reinforcement learning (RL). Prompts, tools, and context are faster to change and often resolve the issue. RL is for what instruction can’t fix: multi-turn tasks where success depends on a sequence of decisions, and the only way to improve the agent is to let it try and score how it did."
- Named parts, 3: "Serverless RL", "Agent Reinforcement Trainer", "RULER".
- Closing H2 "Let your agents learn from every run".

### CoreWeave Serverless SFT

- H1 "Serverless SFT"; subhead: "Fine-tune LLMs on examples of the behavior you want while CoreWeave manages elastic GPU capacity and distributed training. Move between supervised fine-tuning (SFT) and reinforcement learning (RL) in one workflow without shuttling artifacts across systems."
- FAQ: "Serverless SFT trains low-rank adapters (LoRAs) that specialize a base model for your task." "Models trained through Serverless SFT are automatically available through Serverless Inference."

**Value quantification across the CoreWeave pages.** Prices only: "$2.70 per GPU-hour", "$0/mo", "$60/month". No percentage, speed or quality figure appears on the Forge, Model Distillation, Serverless RL or Serverless SFT pages.

**Proof.** No customer logos, quotes or stories in the body of any of the four CoreWeave pages. The site chrome carries a partner grid (NVIDIA, CrowdStrike, VAST Data, Fireworks AI, OpenRouter and others).

**CTAs, free tier, install, code.** "Start building", "Copy notebook", "Request preview access", "Read the docs", "Talk to us". Free tier: "Forge Free $0/mo". No code sample in page copy; the primary developer CTA is a notebook.

**Notably simple.** The Model Distillation subhead states the whole procedure and the decision rule in two sentences. The Serverless RL page opens by naming the cases where RL is the wrong tool. The FAQ states a limit of the product.

**Notably confusing.**
- Three brand layers for one capability (OpenPipe → Weights & Biases → CoreWeave Forge), with wandb.ai URLs redirecting to coreweave.com.
- 11 product names with three naming prefixes ("CoreWeave …", "Weights & Biases Models", "Serverless …") sit under a 5-stage loop.
- Fireworks runs a conference also named "Forge 2026".

## Fireworks AI

URL: https://fireworks.ai/ (fetched 2026-10-26). Page title: "Own your specialized intelligence | Fireworks".

**Hero.**
- Banner: "Join us for our inaugural conference, Forge 2026"
- Headline (H1): "Intelligence is power. Own yours."
- Subhead: "One platform to run, orchestrate, and train open models with world-class researchers and uncompromising quality."

**Problem statement and category noun.**
- The second section's H2 is an animated rotating word. Static HTML reads "Own your models.models.models., data., AI economics.Own your future."; the intended reading is "Own your models. / data. / AI economics. Own your future." **[inferred from the animation markup]**.
- Body: "Build intelligence that sets you apart. Start with state-of-the-art open models. Orchestrate to lower costs. Train on what makes your business unique."
- Problem, stated as three remedies: "Diversify your models. Unshackle from closed frontier pricing and run open model inference for workloads where they meet the performance bar." "Orchestrate your models. Further improve your AI economics by intelligently routing models at each turn, optimizing for accuracy and cost per task." "Train your models. Build a durable competitive advantage by leading the frontier on your domain. Protect your AI and data sovereignty."
- Category nouns: "The specialized intelligence platform"; "specialized intelligence".

**Named parts.**
- Hero names 3 verbs: run, orchestrate, train.
- Tabs show 4: "Inference", "Orchestration", "Training", "Fireworks Lab".
- Products: "Fireworks Inference", "Fireworks Nexus" ("for code and co-work"), "Fireworks Platform" ("for agents and apps"), "Fireworks Training".

**Tab copy.** Only the Inference tab renders in static HTML. The other tabs' copy was read from the page's embedded data, and the tab each line belongs to is **[inferred]** from its order.
- Inference: "Exceptional inference for the multi-model organization. Optimized for speed, quality, and cost from kernels to cache. Your cloud or ours." Bullets: "Run the latest open models and your own at up to 4x the throughput of providers wrapping vLLM." "Get lab-designed quality. Every model is rigorously tested against the lab’s reference (KLD <0.007)." "Pay less per finished task. Achieve up to 99.6% cache hits. Cached input costs half or less." "Scale globally. Keep data local. One endpoint, 30+ regions, with policy-aligned data residency. Start serverless; reserve throughput as you grow."
- Orchestration: "Orchestrate every model powering your teams and your products. Pay frontier prices only where the task earns it." "Fireworks Nexus, for code and co-work." "Save 50% or more on AI. Route routine work to open models and reserve closed models for the hardest tasks." "Keep your tools. Nexus works with leading harnesses. Set spend limits and track savings."
- Training: "Outperform general models on your tasks. Train on your data. Measure every run against your benchmarks." "Train your way. Run managed SFT, DPO and RL, or build custom loops. Scale from LoRA to full-parameter on the largest MoE models." "Deploy with training fidelity. Shared numerics, kernels and MoE expert routing preserve checkpoint behavior in production. Deploy in one click." "Iterate faster on the same budget. Train, deploy, evaluate and retrain on one platform. No GPUs to procure. Teams report 2–4x faster iterations."
- Fireworks Lab: "Start with a clear path to value. Assess capabilities, baselines and data readiness. Define success." "Hill climb the metrics your business runs on. Co-design evals with your domain experts, then train to exceed performance targets." "Get to market faster. …" "Own everything we build. Your model, eval harness, data pipelines, training loop and recipes."

**Section sequence** (DOM order).
1. Banner and hero
2. Logo strip
3. H2 "Own your models. / data. / AI economics. Own your future."; H3 "Diversify your models", "Orchestrate your models", "Train your models"
4. H2 "The specialized intelligence platform trusted by 10,000+ companies globally" (tabs)
5. H2 "Your specialized intelligence lives here" ("Build a model system that’s uniquely yours and operates at peak performance through co-optimized inference, orchestration and training.")
6. H2 "Run the latest open models as leading labs designed them." (model cards with prices)
7. Video: "“Fireworks is the TSMC of AI Factories”" (Jensen Huang)
8. H2 "What our customers are saying"
9. H2 "Build your own frontier." ("Start running open models in minutes. Then orchestrate, train and climb toward intelligence no one else can rent.")

**Value quantification.**
- "10,000+ companies globally"; "up to 4x the throughput of providers wrapping vLLM"; "KLD <0.007"; "up to 99.6% cache hits"; "Cached input costs half or less"; "30+ regions"; "Save 50% or more on AI" (Nexus); "2–4x faster iterations".
- Model cards print per-token prices on the home page, e.g. "Qwen 3.8 Max $2/M Input • $6/M Output", "Kimi K3 $3/M Input • $15/M Output", "DeepSeek V4.1 Flash 1017 $0.3/M Input • $1.2/M Output", "MiniMax M3.1 Flash $0.15/M Input • $0.6/M Output".
- Cost leads ("AI economics", "closed frontier pricing", "Pay less per finished task"). Speed and quality follow with measured figures.

**Proof.**
- Logos (16): Samsung, Uber, MongoDB, Notion, Genspark, Microsoft, DoorDash, Vercel, HubSpot, Harvey, Cursor, Lovable, Unity, Mercado Libre, Shopify, Zillow.
- Kay Zhu, CTO, Genspark: "Fireworks enabled us to own our AI journey, and unlock better quality in just four weeks." with "Read customer story".
- Jensen Huang, Founder & CEO, NVIDIA: "Fireworks is the TSMC of AI Factories".
- Image-only testimonials: Sualeh Asif (Cursor), Malte Ubl (Vercel), Leo Tchourakov (Factory AI). One more quote appears in page data with no attribution recoverable: "Open-weight models are going to be the main way engineering teams keep automating more while managing cost in a sustainable way. Fireworks is what enables us to deliver on that mission."
- No analyst badges. Compliance: SOC 2 Type 2, ISO 27001, ISO 27701, ISO 42001.

**CTAs, free tier, install, code.** Hero: "Get started", "Talk to experts". Body: "Explore the platform", "Explore inference", "Product overview", "Browse models", "Read customer story". Closing repeats the hero pair. No code sample, no install command, no stated free tier ("Start serverless").

**Platform or standalone; works-with claims.** "One platform"; "Your cloud or ours"; "Nexus works with leading harnesses"; runs "the latest open models and your own". The page uses "open models" and never "open source".

**Notably simple.** Three verbs (Diversify, Orchestrate, Train) form an ordered path, each with a one-line economic reason. Prices sit on the home page.

**Notably confusing.**
- The rotating H2 reads as "models.models.models., data., AI economics." to any non-JS reader.
- "Specialized intelligence" is coined and undefined.
- "Fireworks Lab", a services offering, sits as a tab beside three products.

---

# Specify-adjacent vendors

## Kiro (AWS)

URL: https://kiro.dev/ (fetched 2026-10-26). Page title: "Kiro: Move beyond AI coding to agentic engineering".

**Hero.**
- Headline (H1): "Move beyond AI coding to agentic engineering"
- Subhead: "Kiro helps developers and teams do their best work: turn prompts into executable specs, validate code correctness to find bugs unit tests miss, and build across large codebases with parallel agents that learn from every session."
- Hero also carries "Install CLI" with `curl -fsSL https://cli.kiro.dev/install | bash` and a "What’s New" list: "🔥 $20 credit when you first sign up for a paid plan using social login or Builder ID ↗", "🎃 Build something wicked: Kiroween hackathon ↗", "Memory in IDE, CLI".

**Problem statement and category noun.**
- "“All tests passed” doesn’t mean the code matches your intent." (opens "Check correctness to catch issues missed by unit tests")
- FAQ, "What is spec-driven development? How is it different from vibe coding?": "Developing with specs keeps the fun of vibe coding, but fixes some of its limitations: vibe coding can require too much guidance on complex tasks or when building on top of large codebases, and it can misinterpret context. When implementing a task with vibe coding, it’s difficult to keep track of all the decisions that were made along the way, and document them for your team. By using specs, Kiro works alongside you to define requirements, system design, and tasks to be implemented before writing any code. This approach explicitly documents the reasoning and implementation decisions, so Kiro can implement more complex tasks in fewer shots."
- Category nouns: "agentic engineering" (H1); "Kiro is an agentic AI with an IDE, CLI, web interface, mobile app, and Kiro Crew" (FAQ). "Spec-driven development" names the first feature section and is not in the H1.

**Named parts.**
- Hero names 3 capabilities: executable specs, code-correctness validation, parallel agents.
- Surfaces, 5: IDE, CLI, Web, mobile app, Kiro Crew.
- Features: specs ("requirements, architectural designs, and sequenced tasks"), "Property-based tests", automated reasoning, "parallel agents" (subagents), hooks, "Steering files", "Powers" (Figma, Terraform), "Auto" model selection, cloud sessions, "autonomous mode", memory, "Trust" setting.

**Section sequence** (DOM order).
1. Hero with install command and "What’s New"
2. Product visuals (Kiro Crew workspace, CLI cast, spec task list)
3. H3 "Bring structure to AI coding with spec-driven development"
4. H3 "Check correctness to catch issues missed by unit tests"
5. H3 "Alongside you from plan to PR"
6. Interactive model picker; H3 "Powered by your favorite models"
7. H2 "Built for the way you work" (H3 "Built on open standards", "Enterprise-ready", "Predictable pricing")
8. H2 "Trusted by engineers worldwide"
9. H2 "Get started fast with quick guides"
10. H2 "Common questions"
11. H2 "Build something real in minutes"

**Key copy, verbatim.**
- "Kiro turns your prompts into requirements, architectural designs, and sequenced tasks, then implements them with parallel agents. Property-based tests catch the edge cases that pass unit tests but break in production. With spec-driven development, you ship maintainable code that matches what you specified."
- "Before writing code, Kiro checks your requirements for contradictions and gaps using automated reasoning techniques. Then it checks behavior with property-based tests (like fuzz testing) which assert rules that must hold across all inputs instead of checking a few examples."
- "Plan with specs. Implement with parallel agents, on your local machine or in the cloud. Catch bugs with property-based tests, or pull context from tools like Figma or Terraform. Run the headless CLI in CI/CD to review PRs and fix bugs without opening an editor."
- Image alt for the spec card: "Kiro spec card titled Property 2: Ticket uniqueness. Description reads: For any sequence of parking operations, all generated ticket IDs should be unique. Validates Requirement 1.2. Implementation task: 3.2 Write property test for ticket uniqueness."

**Value quantification.**
- Model credit multipliers relative to "Auto" ("1.0x baseline credit cost"), from "claude-fable-5.1 6.0x" to "qwen3-coder-next 0.05x".
- "over 500 popular CLIs"; "trusted by millions of customers" (AWS).
- Testimonial durations: "reducing time to customer value from weeks to days", "In roughly two days", "in a single weekend", "In just four lines into a spec … saving me several days of work".
- Quality and correctness lead the copy. Speed leads the testimonials.

**Proof.**
- 15 testimonials with name and title and no company (Rolf Koski, Håkon Eriksen Drange, Kento Ikeda, Adit Modi, Vivek Velso, Farah Abdirahman, Ihor Sasovets, Darya Petrashka, Michael Walmsley, Danielle Heberling, Blake Romano, Dakota Lewallen, Sathiesh Veera, Anuj Tyagi, Sreekesh Iyer).
- The logo strip shows integrations: "Logos of Figma, Postman, Datadog, Miro, Stripe, Supabase, ElevenLabs, Google Firebase - GitHub, GitLab, CI/CD".
- "Built and operated by AWS". No analyst badges. "Case studies" appears in the footer only.

**CTAs, free tier, install, code.**
- Hero: "Download Kiro Crew" (GitHub releases), "Downloads". The CLI install command is in the hero.
- Body: "Learn about models", "Kiro for enterprise", "View pricing". Closing: "Get started for free".
- FAQ: "Kiro Crew is an open-source development workspace that runs on your machine and keeps working across sessions, it’s free".

**Platform or standalone; works-with claims.**
- AWS product: "Built and operated by AWS, Kiro benefits from the same security, reliability, and privacy standards and controls trusted by millions of customers." "You do not need an AWS account to use Kiro."
- Models: "Anthropic Claude, OpenAI GPT, open-weight models like DeepSeek and Qwen, or Auto, which picks the best model for the task based on complexity, factoring in model quality, latency, and cost."
- Standards: "The Kiro agent is compatible with Agent Client Protocol (ACP) so you can bring it to your favorite tools. It supports AGENTS.md, Skills.md, and MCP. The Kiro IDE supports Open VSX extensions, themes, and VS Code settings."

**Notably simple.** One sentence names the incumbent failure ("“All tests passed” doesn’t mean the code matches your intent."). The spec card image ties a property test to "Requirement 1.2", so the artifact proves the claim.

**Notably confusing.**
- Five surfaces need a long FAQ entry, "How is Kiro Web different from Kiro IDE, CLI, and Kiro Crew?"
- The hero's first CTA downloads Kiro Crew. The IDE download sits behind the second CTA, "Downloads".
- The H1 category ("agentic engineering") and the first section's category ("spec-driven development") differ.

## Tessl

URL: https://tessl.io/ (fetched 2026-10-26). Page title: "Tessl - Agent Enablement Platform".

**Hero.**
- Banner: "AI can write code. What does it take to ship?" with "Join AI DevCon, Nov 2-4"
- Headline (H1): "Build your software factory, one skill at a time"
- Subhead: "From skills to loops to factory. Composable and built to grow with you."
- Under the CTAs: "Start free with 1,000 credits a month"

**Problem statement and category noun.**
- H2 "The factory runs on context": "Factories succeed because of the context you provide them, not because of the infra they run on. Tessl puts context at the center, making it easy to design agentic workflows with your team and optimize them over time."
- H2 "Your control plane for agent context." ("Ship faster, without losing control of what your agents are running.") states three problems with "WITHOUT TESSL" and "WITH TESSL" copy:
  - "01 Fix skill sprawl". Without: "Every duplicate skill is time and tokens spent solving something someone already solved. In two weeks you can go from zero skills to hundreds of duplicates nobody trusts." With: "Tessl Registry gives you one searchable index across your org and your private workspace, so you find what exists before you write something new."
  - "02 Eliminate blind spots". Without: "Low quality skills hurt the productivity of every developer on the project. A new version can silently regress the performance of a critical skill. Just because a skill is written doesn't mean agents are using it." With: "See context activation across your registry and projects, and run before-and-after evals on every change. Catch regressions before they compound."
  - "03 Secure your agent context". Without: "One in seven skills carries a critical security risk. Every skill runs with the same access as your developers." With: "Find and fix vulnerabilities before they reach your environment. Set your own standards once. Every check runs against them automatically, no fixed policy to work around."
- Category nouns: "Agent Enablement Platform" (title); FAQ: "Tessl is the agent enablement platform. It's the management layer between your developers and the agents they use, so you can build, test, distribute, and optimize agent skills with the security and governance of enterprise software."; "control plane for agent context"; "software factory".
- The home page does not use the words "spec" or "spec-driven development" except in one AI DevCon talk title by Baz ("Executable Specs: Building a Verification Layer for Agentic Coding").

**Named parts.**
- Pillars, 3: "Context", "Loops", "Factory". FAQ: "A skill is a standard your team writes once, like a review policy or a coding convention. A loop puts that skill to work on a schedule, like automated code review or security review. A factory is what you get once you're running several loops together, each one making the others sharper."
- Products, 3 (footer): "Tessl Platform", "Tessl Agent", "Tessl Registry".
- Loop cards, 8: "Automated Code Review", "Skill Optimization", "Security scanning", "Documentation maintenance", "Model & agent harness evaluation", "Agent cost benchmarking", "Test-and-fix", "Incident post mortem".

**Section sequence** (DOM order).
1. Banner and hero
2. H2 "TRUSTED BY TEAMS BUILDING WITH TESSL"
3. H2 "The factory runs on context" (Context / Loops / Factory)
4. H2 "Your control plane for agent context." (01–03)
5. H2 "One loop. Many more when you're ready." (8 loop cards)
6. Eyebrow "MODELS"; H2 "Build your factory, your way."
7. Eyebrow "TESSL PLATFORM"; H2 "Built for enterprise." with H3 "Cisco controls context quality and cost in an automated pipeline with Tessl"
8. Podcast episode
9. H2 "Built by you, or your agents"
10. H2 "AI DevCon recordings"
11. H2 "Questions, answered."
12. Newsletter

**Value quantification.**
- Automated Code Review: "74% of findings are real defects, not noise, up from 50%."
- Skill Optimization: "94% task success, up from 67%, Fastify."
- "One in seven skills carries a critical security risk."
- "1,000 credits a month" (free tier); "tens of thousands of engineers using AI tools daily" (Cisco quote).
- Quality leads, stated as before→after pairs. Risk is second.

**Proof.**
- Logos (11): JustEat, Cisco, Zillow, DoubleVerify, RakutenTV, Intercom, Sonatype, JetBrains, DeepL, RingCentral, ByteDance.
- Named story: "Cisco controls context quality and cost in an automated pipeline with Tessl". Quote: "We have tens of thousands of engineers using AI tools daily who need support to shift from prompting to context engineering." (John Groetzinger, Principal Engineer, Cisco).
- AI DevCon speaker cards (Netlify, Baz, tldraw, re:cinq, Snyk, Google, Anthropic, Tessl, Cisco, Stanford, Nearform, Docker, Meta). No analyst badges.

**CTAs, free tier, install, code.**
- Hero: "Talk to us", "Get started free". Nav: "Book a Demo", "Log in".
- Mid-page: "Install" (links to docs), "Onboard your agent" (links to login).
- Free tier: "The free tier includes 1,000 credits a month on a single workspace, no credit card required. Publishing and installing skills is always free."
- No code sample; no install command printed.

**Works-with claims.** "Tessl is agent-agnostic. It works with Claude Code, Cursor, GitHub Copilot, Gemini, and others, so there's no lock-in to a single vendor's agent." Agent logos: Claude Code, Cursor, Codex, Antigravity, "+ any agent you run". "Switch providers with a config change. Bring your own model. Evaluate it against real tasks, not turns, so you always have the best model and agent harness for the job."

**Notably simple.** The WITHOUT TESSL / WITH TESSL pairs state each problem and its remedy side by side. Each loop card carries one before→after metric.

**Notably confusing.**
- The hero rests on a metaphor ("software factory") and three abstract nouns (skills, loops, factory) that the FAQ has to define.
- Three category nouns: "agent enablement platform", "control plane for agent context", "software factory".
- The "Incident post mortem" card, labelled "OPTIMIZE", has the body "Route routine work to the cheapest model that holds quality, and save the expensive one for what needs it.", which does not match its title.
- The home page no longer presents Tessl as spec-driven development tooling. Its current subject is managing the skills and context that coding agents consume.

## GitHub Spec Kit

URLs (fetched 2026-10-26): https://github.com/github/spec-kit (README fetched from raw.githubusercontent.com; metadata from api.github.com); https://github.github.io/spec-kit/; https://github.github.io/spec-kit/concepts/sdd.html.

**Hero.**
- Repository description: "💫 Toolkit to help you get started with SDD or any other process!"
- README H1: "🌱 Spec Kit"; tagline (H3): "Build with a spec, fix a bug, or assess an idea — with your coding agent."
- README opening: "Spec Kit is an open source toolkit that gives AI coding agents structured processes, reusable templates, and documented outcomes. Start with a ready-made process, customize it, or bring your own."
- Docs landing H1: "GitHub Spec Kit". Opening: "Spec Kit gives your coding agent structured processes that keep intent and evidence ahead of implementation. Start with Spec-Driven Development (SDD), bug fixing, or idea assessment. Run a process step by step, automate it, or shape one of your own — including processes beyond software development."

**Problem statement and category noun.**
- The README states no problem; it opens with a process-selection table.
- SDD concept page: "Spec-Driven Development flips the script on traditional software development. For decades, code has been king — specifications were just scaffolding we built and discarded once the "real work" of coding began. Spec-Driven Development changes this: specifications become executable, directly generating working implementations rather than just guiding them."
- Category nouns: "open source toolkit"; docs footer "A specification-driven development toolkit".

**Named parts.**
- Processes shown up front, 3 plus a fourth row: "Spec-Driven Development", "Bug fixing", "Idea assessment", "Your own process".
- SDD steps (docs): "Specify → Plan → Tasks → Implement → Converge". Commands: `/speckit-constitution`, `/speckit-specify`, `/speckit-plan`, `/speckit-tasks`, `/speckit-implement`, `/speckit-converge`. Bug fixing: `/speckit-bug-assess`, `/speckit-bug-fix`, `/speckit-bug-test`. Assessment: `/speckit-assess-intake`, `/speckit-assess-research`, `/speckit-assess-define`, `/speckit-assess-shape`, `/speckit-assess-decide`.
- CLI: `specify` (package `specify-cli`).
- Mechanisms in the README Capabilities table: Integration, Extension, Extension runtime event, Extension hook, Preset, Project-local override, Workflow, Workflow overlay, Workflow step, Bundle, Catalog, Authentication, Local sources and self-hosted catalogs, Artifact inventory.

**The process table, verbatim (README "Choose your process").**

| What you need | Process | Outcome |
|---|---|---|
| Build a feature or application | Spec-Driven Development | A specification carried through planning, implementation, and convergence |
| Diagnose and repair broken behavior | Bug fixing | An assessed cause, scoped fix, and recorded verification |
| Decide whether an idea deserves investment | Idea assessment | An evidence-backed go, clarify, or stop decision |
| Adopt or create a different process | Your own process | A process adapted or assembled from reusable primitives |

**Section sequence.**
- README: "Choose your process"; "Capabilities"; "Get started"; "Spec-Driven Development"; "Bug fixing"; "Idea assessment"; "Customize or bring your own process"; "Documentation"; "In the news"; "Star history"; "Support and contributing".
- Docs landing: H2 "Choose your process"; H3 "Spec-driven by default"; H3 "Use any coding agent"; H3 "Make it your own"; H3 "Integrate into your organization"; H2 "Built by the community"; H2 "Explore the docs".

**Value quantification.**
- GitHub API on 2026-10-26: 142,960 stars, 12,809 forks; latest release v1.2.3 published 2026-10-22.
- Docs landing (last updated September 28, 2026): "130K+ GitHub stars", "270+ Contributors", "38 Integrations", "157 Extensions", "33 Presets", "7 Friends projects"; "157 community extensions (90+ authors)".
- Every figure measures adoption or ecosystem size. No outcome figure.

**Proof.** Star count and contributors; "In the news" (two Open Source Friday videos, May 8 and October 16, 2026). No logos, no customer stories, no analyst badges. MIT licence.

**CTAs, free tier, install, code.** The install commands are the primary CTA, at the top of the README and docs:

```
uv tool install specify-cli
specify init my-project --integration copilot
cd my-project
```

The SDD section prints the full command sequence with example arguments, e.g. `/speckit-specify Build a photo organizer with albums grouped by date and a tile preview of each album.` Free and open source.

**Works-with claims.** "38 integrations — Copilot, Gemini, Codex, Kilo Code, Zed, Claude, Forge, Kiro, and more. Switch freely between agents with a single command. No lock-in." "If your agent isn't listed, the generic integration is an escape hatch for any tool."

**Notably simple.** The process table pairs each need with the artifact the process produces. The command sequence is the explanation of the method. Install is three lines.

**Notably confusing.**
- The repository description and docs now generalise beyond spec-driven development ("SDD or any other process", "including processes beyond software development"), and the docs list community processes that include "Fiction Book Writing".
- The Capabilities table lists 14 distinct mechanisms across 17 rows before the reader reaches "Get started".

---

# Synthesis

## Akka Verify: evaluation, observability and AI governance vendors

### How the category describes the problem

- **Agents change faster than people can review or govern them.** Arize: "Teams can build agents faster than they can review traces." Credo AI: "AI is Scaling Faster Than You Can Govern It. Agents Just Made It Autonomous." Prisma AIRS: "AI Is Moving Faster Than You Can Govern It". Credo AI and Palo Alto Networks use near-identical headlines.
- **Agents fail without an error.** Braintrust: "Agents fail differently than normal software." and "AI drifts and regresses silently." Galileo: "You can't ship when you're flying blind." Tessl, on skills: "A new version can silently regress the performance of a critical skill."
- **Testing and governance happen at a different time from execution.** Credo AI: "You cannot govern a system that acts in milliseconds with a monthly audit." Galileo: "Don't use separate systems for offline testing and online safety."

### How the category describes the outcome

- Continuous improvement: "so your agents improve with every interaction" (Arize); "improve quality with every release" (Braintrust).
- Enforcement from evaluation: "where offline evals become production guardrails" and "Pre-production evals become production governance" (Galileo).
- A governed state: "Measurable Trust" (Credo AI); "Ready to ship with confidence?" (Galileo).

### Words the vendors converge on

observability, evals, production, traces, patterns, guardrails, governance, continuous or continual, improve, agent, platform, loop.

Three of the four use "observability and evaluation platform" as the category noun (Arize, Braintrust, Galileo). Credo AI uses "AI governance" and claims to have created the category.

### Shared presentation patterns

- **Three verbs as the product.** Arize uses Observe / Evaluate / Learn, Braintrust uses Observe / Evaluate / Discover, and Galileo uses Capture / Build / Go from evals to guardrails. Credo AI uses discover / enforce / manage plus "achieve Measurable Trust".
- **An assistant inside the product:** Alyx (Arize), Loop (Braintrust), Insights/Signals (Galileo), GAIA (Credo AI).
- **Onboarding through the buyer's coding agent.** Arize's hero command "walks you through setup in Claude Code, Codex, Cursor, GitHub Copilot, or Gemini". Braintrust's hero has a "Build with agents" control and an MCP server. Galileo's diagram names an MCP server.
- **Scale numbers in place of outcome numbers.** Arize leads with spans, evals and downloads. Credo AI leads with a market survey (60%/4%). Galileo and Braintrust are the two that print customer outcome figures.

### Vendor claims that depend on systems the vendor does not run

Each item records what the vendor claims and what the claim depends on. A platform whose evaluation, enforcement and evidence share one runtime could state each mechanism by name instead of by integration.

- **Galileo** claims "Eval scores automatically control agent actions, tool access, and escalation paths. No glue-code required." The enforcement happens where the application calls Galileo's guardrail product (Protect) **[inferred from product naming; the home page does not describe the call path]**. The claim holds only for actions the application routes through that call.
- **Credo AI** states that evidence comes "flowing back through your monitoring and security stack" and that monitoring works "by connecting to your observability and monitoring tools" across "300+ integrations". The governance record is assembled from other systems' telemetry, so its completeness depends on those integrations.
- **Arize** states "Instrument once, no proprietary trace format." Coverage of what an agent did depends on instrumentation through OpenInference. A runtime that records every step can state coverage as a property of execution.
- **Braintrust** claims "Block bad releases before they hit production" and "Turn production traces into eval datasets with one click." Both depend on traces being shipped into Brainstore, and the release block is a gate outside the runtime that executes the agent.
- **Prisma AIRS** claims "Verify which agent is acting, what it can access and who authorized the action." The gateway sees model and tool traffic. It does not see the agent's state between calls **[inferred]**.
- **Arize, Braintrust and Galileo** each draw a loop from production through evaluation to improvement. The improvement step (a new prompt, a new model, a retrained model) happens in another product or another vendor. Arize's "Learn" step is "Test prompts and harnesses faster before deploying to production." Galileo's closing line is "Observe, evaluate, guardrail, and improve agent behavior in minutes". None of the three home pages names the system that turns a verdict into a cheaper or retrained model. A platform where the same verdict record feeds model routing and training can name that handoff.

### Most effective single-purpose presentations

1. **Galileo: the subhead names one mechanism and the next three sections are its steps.** The subhead is "where offline evals become production guardrails". Directly below the hero, three sections walk through that mechanism in order: "Capture your groundtruth", "Build accurate evals", "Go from evals to guardrails". Each step carries a measured figure (70% F1, 100% of traffic, 96% lower cost). A reader who stops after the first screen knows what the product does and in what order. The headline uses an antithesis shape ("Don't just monitor AI failures. Stop them."), which works for Galileo and is a construction the Akka house voice bans.
2. **Braintrust: the subhead is the workflow, and the same three verbs label the navigation and the sections.** The subhead "Discover patterns in production, turn them into evals, and improve quality with every release." matches the nav (Observe / Evaluate / Discover, each glossed in two words: "Trace everything", "Test what ships", "Find behaviors") and the body sections. The problem is one sentence: "Agents fail differently than normal software." Story cards carry one figure each ("<24hrs To deploy a new frontier model", "5% Reduction in negative rules").

Credo AI's problem section uses a third technique: one survey stat pair (60% scaling, 4% governing) and one sentence ("You cannot govern a system that acts in milliseconds with a monthly audit.") state the gap.

## Akka Optimize: gateway, routing, fine-tuning and inference vendors

### How the category describes the problem

- **Closed frontier models cost too much for routine work.** Fireworks: "Unshackle from closed frontier pricing" and "Pay frontier prices only where the task earns it." Fireworks Nexus: "Route routine work to open models and reserve closed models for the hardest tasks." Tessl (loop card): "Route routine work to the cheapest model that holds quality". Fireworks and Tessl both open the sentence with "Route routine work".
- **The improvement cycle runs on disconnected tools.** CoreWeave Forge: "They run it on a set of tools that were never built to work well together, so the loop only moves on copy and paste."
- **Nobody can see what AI is used or what it costs.** Prisma AIRS: "Shadow AI. You can't see the AI your teams already use or what it costs."

### How the category describes the outcome

- **Ownership:** "Intelligence is power. Own yours." and "Own everything we build." (Fireworks); "Your model, your move" and "Keep your model portable" (CoreWeave).
- **Cost per task:** "optimizing for accuracy and cost per task" and "Pay less per finished task" (Fireworks).
- **A quality threshold that gates the switch:** "move traffic when the results meet your quality bar" (CoreWeave); "where they meet the performance bar" (Fireworks); "the cheapest model that holds quality" (Tessl).

### Words the vendors converge on

open models, open-weight, own, route, per task, quality bar, performance bar, portable, frontier, specialized, production traffic, loop.

### Category shifts visible on the live sites

- **Gateways are now sold as security.** Portkey's routing and cost story ("Production Stack for Gen AI Builders", "Cut costs, not corners") is now "The AI Control Plane for the Enterprise" under Palo Alto Networks. Cost appears in the Prisma AIRS FAQ, and security and governance lead the page.
- **Fine-tuning is folded into a development loop.** OpenPipe's fine-tuning and distillation are now products inside CoreWeave Forge, which sells a connected loop (Run, Observe, Curate, Improve, Evaluate) across 11 products.
- **Routing for cost now appears on inference and developer-tool pages** (Fireworks Nexus, Tessl loop cards) more than on gateway pages.

### Vendor claims that a shared runtime, evidence record and governance model could state more concretely

Each entry records an observation about a vendor's claim.

- **CoreWeave Model Distillation** compares candidates "on held-out examples from your own traffic" and then says "You decide whether it meets your quality bar." The comparison report is separate from production evaluation and governance, so the decision to move traffic is a manual judgement on a dedicated report. A platform where the verdict that governs production also gates the traffic shift could state the gate as a rule.
- **Fireworks** says "Pay less per finished task" and "optimizing for accuracy and cost per task" without defining a finished task on the page. Evaluation appears as a service ("Co-design evals with your domain experts", Fireworks Lab). Cost per task needs a per-task completion verdict, and the page does not say where that verdict comes from.
- **Tessl** says "the cheapest model that holds quality". The quality test named on the page is a Tessl loop that evaluates the coding agent.
- **CoreWeave Forge** claims integration as "Forge connects your whole loop under one account and makes it accessible via one navigation." The integration is at the level of account and navigation across acquired products (Weights & Biases, OpenPipe, Marimo). A runtime-level claim (one state store, one record, one policy model) is more specific than one account and one navigation.
- **Prisma AIRS** routes across "more than 3000 LLMs, MCP servers and tools" and reduces cost through visibility, quotas and caching. The gateway has request and token data and no task-outcome data **[inferred]**, so its cost controls are visibility, quotas, rate limits and caching.

### Most effective single-purpose presentations

1. **CoreWeave Model Distillation: the subhead is the whole procedure, including the decision rule.** The subhead reads "Train a smaller model for the task you already run in production. Turn real examples into training data, compare candidates against your current model, and move traffic when the results meet your quality bar." The sections repeat that procedure: "Fit the model to the task", "Prove it on your own traffic", "Close the production loop", "Move traffic gradually", "Keep your current model as a reference". The page prints a price ("$2.70 per GPU-hour") and states a limit in the FAQ ("they do not guarantee that the trained model will avoid every error"). The companion Serverless RL page opens by saying when RL is the wrong tool. Both pages state where the product stops.
2. **Fireworks: an ordered path of three verbs, each with an economic reason and a measured figure.** "Start with state-of-the-art open models. Orchestrate to lower costs. Train on what makes your business unique." expands into Diversify / Orchestrate / Train, and each step names what it costs or saves ("closed frontier pricing", "cost per task", "durable competitive advantage"). The tabs carry measured figures (4x throughput, KLD <0.007, 99.6% cache hits, "Save 50% or more on AI"), and per-token prices sit on the home page. The rotating H2 breaks for non-JS readers, which is the main defect.

## Akka Specify: spec-driven development tooling vendors

### How the category describes the problem

- **Passing tests are not proof of intent.** Kiro: "“All tests passed” doesn’t mean the code matches your intent."
- **Vibe coding loses decisions.** Kiro FAQ: "it’s difficult to keep track of all the decisions that were made along the way, and document them for your team."
- **Specifications are discarded.** Spec Kit: "For decades, code has been king — specifications were just scaffolding we built and discarded once the "real work" of coding began."
- **Unmanaged agent context.** Tessl: "In two weeks you can go from zero skills to hundreds of duplicates nobody trusts." and "AI can write code. What does it take to ship?"

### How the category describes the outcome

- Kiro: "you ship maintainable code that matches what you specified".
- Spec Kit: "structured processes that keep intent and evidence ahead of implementation"; "A specification carried through planning, implementation, and convergence".
- Tessl: "Ship faster, without losing control of what your agents are running."

### Words the vendors converge on

intent, structure, specs, requirements, tasks, correctness, verify or converge, context, skills, agent, any agent, no lock-in.

### Category drift on the live sites

None of Kiro, Tessl or Spec Kit puts "spec-driven development" in its H1 or page title.

- **Kiro** leads with "agentic engineering" and makes spec-driven development its first feature section.
- **Spec Kit** keeps SDD as the default process and now describes itself as a toolkit for "SDD or any other process".
- **Tessl** no longer mentions specs on its home page. It sells an "agent enablement platform" for skills, loops and a "software factory".

Kiro, Tessl and Spec Kit all claim to work with any coding agent: Kiro through ACP, AGENTS.md and MCP; Tessl as "agent-agnostic"; Spec Kit through "38 integrations".

### Vendor claims that a shared runtime, evidence record and governance model could state more concretely

Each entry records an observation about a vendor's claim.

- **Kiro** ties a property test to a requirement ("Validates Requirement 1.2") and says it finds "bugs unit tests miss". The trace from requirement to evidence ends at the pull request. The page says nothing about the deployed system's behavior against the same requirement.
- **Spec Kit** keeps "intent and evidence ahead of implementation" and repeats implement and converge "until convergence reports `Converged`". The evidence is Markdown artifacts in the repository. Convergence is measured against the code, and nothing on the page connects the specification to production behavior.
- **Tessl** runs "before-and-after evals on every change" and "Model & agent harness evaluation". These evaluate the coding agent and its skills. The page describes no evaluation of the agentic system the team ships.
- **Kiro, Spec Kit and Tessl** are agnostic about the target runtime. None of their home pages names what the specification compiles to or which component model the generated code uses. A spec toolkit tied to one component model can state the artifacts the spec produces and the runtime checks those artifacts feed.

### Most effective single-purpose presentations

1. **GitHub Spec Kit: a table pairs each need with the artifact the process produces, and the commands are the explanation.** "Choose your process" has three columns (What you need | Process | Outcome), and every outcome is a concrete artifact or decision: "An assessed cause, scoped fix, and recorded verification", "An evidence-backed go, clarify, or stop decision". The SDD section prints the six commands in order with example arguments, so the method is readable as a sequence. Install is three lines at the top.
2. **Kiro: one sentence names the failure of the incumbent practice, and an artifact image proves the alternative.** "“All tests passed” doesn’t mean the code matches your intent." opens the correctness section. The adjacent spec card shows "Property 2: Ticket uniqueness … Validates Requirement 1.2", a requirement linked to a property test, which demonstrates the claim without further copy. The CLI install command sits in the hero.

## Observations across the categories

- **Nearly every single-purpose vendor calls itself a platform.** "One platform" or "in one platform" appears on Braintrust, Galileo, Credo AI, Portkey, Fireworks, CoreWeave Forge and Tessl pages. Spec Kit ("toolkit") and Kiro ("agentic AI with an IDE, CLI…") are the exceptions. On these pages the single-purpose message is carried by the subhead's verb chain.
- **Continuous improvement is the shared promise across categories.** "improve with every interaction" (Arize), "with every release" (Braintrust), "Every run makes the next one better" (CoreWeave), "parallel agents that learn from every session" (Kiro), "gets sharper every time it runs" (Tessl). Each vendor owns one segment of that loop and draws the whole loop on its home page.
- **Point solutions are being absorbed into larger platforms.** Portkey went to Palo Alto Networks (Prisma AIRS). OpenPipe went to CoreWeave Forge with Weights & Biases and Marimo. The acquirers describe the result as a "control plane" (Palo Alto) or a "connected" loop (CoreWeave).
- **Onboarding through the buyer's coding agent is common.** Arize (`npx evals` sets up in Claude Code and others), Braintrust ("Build with agents", MCP server), Tessl ("Onboard your agent"), Spec Kit (commands run in the agent's chat).
- **Services sit beside software.** Credo AI has "forward-deployed experts", Fireworks has "Fireworks Lab", and Tessl says "Our engineers guide you from your first loop to a full factory."
- **Several pages lose copy for non-JS readers.** Portkey's counters render as zero, Braintrust's benchmark multipliers render as "0.00×", Galileo's lifecycle paragraph renders one letter per element, and Fireworks' rotating H2 renders as "models.models.models.". Search crawlers and answer engines that do not execute JavaScript read those strings.

## Pages that could not be fetched as intended

- **openpipe.ai** returns a JavaScript shell. Its copy was read from the JavaScript bundle (`/assets/index-CPC2DrwX.js`), and the product pages it points to were fetched at coreweave.com.
- **https://www.paloaltonetworks.com/prisma/airs/ai-gateway** returned 404. The Prisma AIRS AI Gateway page was found at https://www.paloaltonetworks.com/ai-security/ai-gateway, the target of the portkey.ai CTAs.
- **Logo names** for Arize's marquee and Galileo's strip are unlabeled inline SVGs or images without alt text. The company names are not recoverable from the HTML.
- **Animated values** (Portkey counters, Braintrust benchmark figures) render client-side and were not captured.
