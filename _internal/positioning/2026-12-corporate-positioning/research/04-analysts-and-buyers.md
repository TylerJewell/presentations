# Analysts and buyers: how the market is categorized and named

Research as of 2026-12-10. Prior work read before this pass: `research-market-positioning.md` (2026-12-05), `strategist-take.md` (2026-12-05) and the `storyboard.md` facts section (2026-12-06). Where this file repeats a figure from that work, it says so and does not claim a fresh check.

## How to read the sources

- Gartner press pages (gartner.com/en/newsroom) and Gartner articles returned HTTP 403 to direct fetch on 2026-12-10. Gartner figures below come from search-result text and are marked **snippet**. Gartner report abstracts are paywalled; their titles and dates were read from search results.
- Forrester blog posts were fetched on 2026-12-10 and are marked **fetched**.
- Vendor press releases (Google, IBM, Microsoft, Oracle, BMC, OutSystems) report analyst placements in their own words. These are marked **vendor claim**.
- Survey figures come from the publisher's page or from coverage. Coverage is marked **secondary**.
- Source list with URLs is at the end. Each source carries a fetch or search date of 2026-12-10 unless it says otherwise.

## 1. Analyst categories

### 1.1 Categories that cover this space in 2026

| Category | Publisher and date | What the source says | Known placements | Fit for Akka |
|---|---|---|---|---|
| AI Application Development Platforms (Magic Quadrant) | Gartner, published 2026-11-03 [S1] | Abstract lists the market as AI application development platforms. A Critical Capabilities report exists [S1]. | Partial vendor list in the abstract: Alibaba Cloud, AWS, BytePlus, CoreWeave, Databricks, Google, IBM, LangChain, Microsoft, OpenAI, Palantir, Scale AI, Tencent Cloud [S1, snippet]. Google and IBM claim Leader [S1, vendor claim]. Akka is not in the partial list. | Partial. Akka builds agent and workflow runtime code. The category frames it against model-builder and agent-framework vendors. |
| AI-Augmented Code Modernization Tools (Magic Quadrant, inaugural) | Gartner, 2026-08-03 [S10] | Gartner defines these as software that uses AI agents, generative AI and deterministic analysis to speed legacy system transformation [S10, vendor claim via BMC]. Eight vendors evaluated on Ability to Execute and Completeness of Vision [S10]. A Market Guide preceded it on 2026-02-02 [S10]. | Microsoft Leader; BMC and Rocket Software Challengers [S10, vendor claims]. Akka not named. | Partial. It covers the existing-systems half of the roadmap. The category assumes a legacy-to-language conversion tool, and Akka rebuilds onto its own runtime. |
| AI software factories | Gartner, 2026: Innovation Insight (2026-09-17), Emerging Tech note (2026-09-28), Market Overview for AI Software Factory Platforms (2026-12-01) [S9] | The Innovation Insight calls software factories the "North Star" for agentic software engineering. The Market Overview says these platforms cut the engineering capacity needed for delivery and manage agent fleets [S9, abstract]. | No placements retrieved. | Best fit for Akka Specify. The term matches the deck's "software factory per idea or system". The Gartner definition so far is scoped to software engineering, which is narrower than Specify. |
| Agentic AI platforms (inaugural MarketScape) | IDC, published October 2026, IDC #US54140926 [S13] | IDC describes platforms that let organizations build, deploy, govern and orchestrate AI agents [S13, vendor-hosted summary]. About 25 vendors evaluated [S13]. | Leaders: Salesforce, Oracle, Google. Major Player: SAS [S13, vendor claims]. Akka not named in retrieved text. | Good fit for the runtime and Verify layer. Akka's presence in the MarketScape is unknown. |
| Agentic AI Platforms (Hype Cycle) | Gartner, inaugural edition, 2026-04-02 [S2] | Agentic AI sits at the Peak of Inflated Expectations. Mechanisms for managing risk, trust and cost are still maturing [S2, snippet]. Governance, security and cost profiles (including FinOps for agentic AI) sit beside core agent technologies [S2, snippet]. | Not a placement list. | Supports the deck's claim that governance and cost gate rollout. Does not name a category Akka sits in. |
| AI Platforms (Wave) | Forrester, Q3 2026, published 2026-08-06 [S11] | Fifteen vendors evaluated [S11, fetched]. Forrester states that agentic AI "has redefined the category and the evaluation" and that platforms are judged on how well they model and execute enterprise processes [S11, fetched]. | AWS, C3 AI, Databricks, Dataiku, DataRobot, Google, IBM, Microsoft, Oracle, Palantir, Pegasystems, Salesforce, SAS, ServiceNow, UiPath [S11, fetched]. Akka is not in this list. | Weak fit for the Wave as an evaluated vendor. The category definition still matches the runtime story. |
| Agentic Development Platforms (landscape) | Forrester, Q3 2026 [S12] | Forrester describes these as software development platforms that use agentic AI to build software of all kinds [S12, fetched]. A Wave is planned for Q4 2026 per a Forrester blog [S12, secondary]. | No vendor list retrieved. | Partial. Specify competes for the same engineering budget. |
| AI Governance Platforms (Market Guide and Magic Quadrant) | Gartner Market Guide, November 2025; press release 2026-02-17 [S16] | Gartner describes these as an emerging market for central AI oversight, risk frameworks and controls [S16, snippet]. A survey of 360 organizations found those that deployed these platforms were 3.4 times more likely to reach high AI governance effectiveness [S16, snippet]. | A 2026 Magic Quadrant is reported only in LinkedIn posts: 13 vendors, Leaders IBM, ServiceNow and Truyo [S17, unverified]. | Good fit for Verify ("any control on any AI system"). The MQ placement is unverified. |
| AI TRiSM | Gartner Market Guide, February 2025 [S17] | Four technical layers that enforce AI governance policy [S17, snippet]. | Not retrieved. | Older label. Gartner now uses "AI governance platforms" for the same concern. |
| AI Gateways | Gartner Market Overview, 2026-05-13 [S15]; Market Guide, 2025-10-13 [S15, via IBM summary] | Gateways govern how agents reach models and MCP servers. Policy covers routing, load balancing, data protection, cost visibility, security and identity [S15, snippet]. | An AI Gateways Magic Quadrant is listed on Gartner's index with date 11/20/26; publication not confirmed [S15, unverified]. | Overlaps Optimize (cost visibility and routing). Akka is not a gateway. A buyer may file Optimize under this category. |
| Platform Engineering Hype Cycle | Gartner, 2026-05-14 [S2 family; abstract snippet] | Self-service internal developer platforms, positioned as AI-augmented practice [snippet]. | Not a placement list. | Adjacent to Specify and the "platform" noun. Gartner ties the category to internal developer portals. |
| AI-Augmented Low-Code Application Platforms (Critical Capabilities) | Gartner, 2026-09-28 [snippet] | Use cases include AI-driven application modernization [snippet]. | OutSystems claims a #1 rank in that use case [vendor claim, OutSystems page]. | Adjacent. Shows that Gartner now files modernization inside low-code and AI app platforms. |
| Peer Insights | Gartner Peer Insights, Application Platforms [S14] | Akka has one review and an overall rating of 4.0 [S14, search snippet]. | Peer listing only. | Not an analyst placement. |

No source retrieved names Akka in a Gartner Magic Quadrant, Wave or MarketScape for 2026. The partial vendor lists above do not include Akka, and this research did not retrieve any full list.

### 1.2 Which category a buyer would use

An executive or analyst who hears "Akka" will most likely file it as an agentic AI platform, a category IDC and Forrester both describe in 2026 [S11, S13]. The runtime, durable state and agent governance each match that definition.

The deck's own story is different. It covers new ideas and existing systems, and it is paid for per roadmap. Two categories match parts of that:

- The Gartner AI-Augmented Code Modernization Tools category matches the existing-systems half [S10]. Its vendors sell conversion tools. An analyst placing Akka there would compare it with BMC and Rocket, and that comparison does not show Akka's runtime or governance.
- The Gartner AI software factory category matches the whole roadmap, from idea to running system [S9]. It is new, and its definition so far is scoped to software engineering.

## 2. Executive priorities

### 2.1 Adoption and value

- Gartner CIO survey, published 2026-10-19: 13% of CIOs say their enterprise has realized significant or transformational value from AI. The survey covered 2,002 CIOs and technology executives, fielded May to July 2026 [S3, snippet]. Only 31% have rules for stopping an unsuccessful AI pilot. Only 17% have criteria for abandoning a low-value initiative already in production [S3, snippet]. Gartner reports an association, not a cause, between exit rules and top-performing status: 2.3 times for pilot rules and 2.6 times for production rules [S3, snippet; caveat from eWEEK, S3b].
- Gartner, 2026-09-01: 22% of organizations have successfully scaled AI across multiple business units or adopted an AI-first approach [S4, snippet].
- Gartner, 2025-06-25: more than 40% of agentic AI projects will be canceled by the end of 2027 because of cost, unclear value or weak risk controls [S5, title and date from prior research; URL not retrieved].
- McKinsey, "The state of AI in 2026: On the road to ROI" (fielded May to June 2026): 40% of companies above $1 billion in revenue are scaling AI agents, up from 27%. Smaller organizations are flat at 22%. 37% report a positive EBIT contribution from AI, unchanged from 2025. About 20% report AI operating costs, including token costs, constrained their use [S19, snippet].
- IBM CEO Study 2026 (15th edition; 2,000 CEOs in 33 geographies, fielded February to April 2026): 10% say advanced or agentic AI is primarily driving growth. Productivity and profitability rank first among CEO priorities. Technology modernization ranks second [S18, snippet]. 76% of surveyed organizations have a Chief AI Officer, up from 26% a year earlier [S18, snippet].
- BCG, AI at Work 2026 (June 2026, 11,749 workers in 14 markets): 30% say agents are already integrated into their workflows, up from 13% [S22, snippet]. 47% spend more time managing and directing AI than doing the underlying work [S22, snippet].
- BCG, "The Widening AI Value Gap" (2025-09-30, 1,250 executives): 5% are future-built, 35% are scalers, 60% are laggards [carried from prior research; read directly in that pass, not re-fetched].

### 2.2 Pilots reaching production

- Deloitte, State of AI in the Enterprise 2026 (about 3,235 leaders, 24 countries): 25% have moved 40% or more of their AI pilots into production. 23% use agentic AI at least moderately. 74% plan to deploy agentic AI within two years [S20, snippet].
- KPMG AI Quarterly Pulse (US organizations): 54% actively deploying AI agents in Q1 2026 [S21, snippet]. Q2 2026 reports 53%, against 55% in the prior quarter [S21, snippet]. KPMG's Q4 2025 figures conflict across its own pages. The PDF reports are the authoritative version [S21].
- MIT NANDA, "The GenAI Divide" (July 2025): 5% of custom enterprise AI tools reach production. The report is labeled preliminary, and its figures come from interviews. No 2026 follow-up was found [S28, secondary]. The "95%" figure is disputed, as the prior research notes. Do not use it.
- Gartner, 2026-04-28: 13% of organizations believe they have the right AI agent governance in place [S8, snippet].
- Gartner, 2026-11-16 (survey of 298 I&O leaders, June to July 2026): 95% of organizations had at least one agent-related incident in the past 12 months. 57% say their governance is weak [S6, snippet].
- Gartner, 2026-05-26: by 2027, 40% of enterprises will demote or decommission autonomous agents because of governance gaps [S7, snippet].
- A Gartner CIO survey (Q2 2026, more than 2,000 respondents) reports 71% expect to deploy agentic AI within 12 months and 21% have agentic AI governance capabilities [secondary via CDO Magazine, S7b]. NewsBytes reports the rollout figure as 74% [secondary, S7c]. The two figures conflict. Use the Gartner release once read.

### 2.3 Legacy modernization and technical debt

- Gartner's 2025 Legacy Tech Modernization Survey is cited in 2026 abstracts. No headline figure was retrieved [S27, abstract only].
- Gartner's Research Board for Global CIOs (18 members, September 2026) covers application rationalization and modernization investment priorities. Full text is paywalled [S27, abstract only].
- Gartner modernization figures carried from prior research and not re-verified in this pass: 73% plan to increase modernization investment over two years; application modernization costs expected to fall 30% through 2028 [from `research-market-positioning.md`, section 3].
- The deck's claim that rollout stalls on "production readiness (parity, migration, HA/DR)" has no retrieved survey figure. Parity and migration are not measured in any source above.

### 2.4 AI governance

- Gartner's 2026 figures are in section 2.2. The strongest measured governance gap is 57% weak governance among I&O leaders [S6].
- Gartner, 2026-02-17: organizations that deployed AI governance platforms are 3.4 times more likely to reach high governance effectiveness (Q2 2025 survey, 360 organizations) [S16, snippet].

### 2.5 AI spend and ROI

- Bain (April 2026, more than 100 CFOs): 31% are satisfied with AI outcomes [S23, secondary]. **Conflict.** The Bain release URL reads "42% of CFOs plan to increase AI investment by over 30%", while the search summary reads "83% plan to increase by more than 15%". Do not use the Bain figure until the release is read.
- CloudZero (fielded August to September 2026, 252 finance leaders): 36% could not produce a credible ROI number when the board asked [S24, secondary].
- Gartner CFO survey, 2026-07-20: 45% of AI investments lean toward productivity, 20% toward decision quality [S25b, title only; the sample of 204 finance leaders is from secondary coverage].
- PwC, via CFO Dive: 12% of CEOs say AI delivered both cost and revenue benefits [secondary, not re-read].

### 2.6 Sovereignty and residency

- Deloitte 2026: 83% of companies rate sovereign AI at least moderately important to strategic planning [S20, secondary via a Fortune-hosted sponsored piece; treat as the sponsor's framing].
- IBM study, June 2026: 68% find meeting data residency and sovereignty rules across geographies hard [S26, secondary; not verified against IBM].
- IDC for Cohere (n = 508; large enterprises in Canada, the US, the UK and Germany; April to May 2026): one in three respondents found sovereign AI hard to describe in their own words [S25, secondary].
- Gartner, May 2026: regulatory uncertainty and data residency rank as top leadership concerns. No percentage retrieved [secondary].
- NTT DATA 2026 Global AI Report (about 5,000 decision-makers, more than 30 markets): sovereignty and localization rules constrain enterprise AI. No residency percentage retrieved [secondary].
- No retrieved source gives a CIO-level percentage for data residency as a top concern. The Omdia 2026 Sovereign AI survey exists, and its figures were not retrieved.

## 3. Buyer language

### 3.1 Evidence limit

No search-volume source for "legacy modernization", "AI governance" or "software factory" was retrieved. Google Trends was not reachable. The one search-volume figure found is third-party: US monthly searches for "agentic ai" at about 110,000, up 39% year over year [S29, third-party, not verified]. Treat it as the only evidence on search demand for this research.

### 3.2 Terms in use by analysts and vendors in 2026

These terms appear in analyst category names or vendor copy this year. They are what a buyer's shortlist reads.

- "AI application development platforms," "AI-augmented code modernization tools," "AI-augmented low-code application platforms" (Gartner category names) [S1, S10, S9].
- "AI software factory" (Gartner, 2026) [S9].
- "Agentic AI platform" and "agentic development platform" (IDC, Forrester) [S13, S12].
- "AI governance platform" (Gartner) [S16].
- "AI gateway" (Gartner) [S15].
- "Agent sprawl" (Gartner, 2026-04-28) [S8].
- "AI-driven application modernization" (Gartner category use; ISG service series) [S9, S38].
- "Mainframe application modernization software" (ISG) [S38].
- "Agentic legacy modernization" (Infosys, February 2026) and "services-as-software" (Kyndryl, 2026-08-06) [from `research-market-positioning.md`, not re-verified].
- "Pilots that reach production" and "exit rules" (Gartner CIO survey) [S3]. Buyers use "production" as a measured state, and the surveys count it.

### 3.3 Phrases now worn out

Evidence for these comes from analyst cautions and from how often vendors use them. The judgment is marked.

- "Agentic AI" as a standalone label. Gartner questioned in May 2026 how overused the terms "AI agents" and "agentic AI" have become [snippet, Gartner note].
- "Agent washing," a Gartner term from its January 2026 Emerging Tech Impact Radar, for relabeled products [snippet].
- "The agentic enterprise" and "AI-ready" (Databricks, Snowflake, AWS) and "Frontier Firm" (Microsoft). Vendor copy in 2026 uses these widely [from prior research; judgment on wear].
- "AI transformation" and "digital transformation." The prior strategist recommendation already drops "transformation" because it has no unit of measure [strategist-take.md, section 1]. This pass finds no external source that tests the word. The judgment is the prior work's, carried forward.
- "Scaling AI." Gartner measures it as a state, with 22% of organizations having scaled AI across units [S4]. McKinsey measures agent scaling by revenue band [S19]. Used loosely, the word carries no measurement.

## 4. The roadmap framing

No vendor found in this research uses "compress the roadmap", "accelerate the roadmap" or "every idea" as a positioning claim. The search for "every idea" with backlog or roadmap language returned no product copy. Related framings found:

- IDC argues that vendors can tie modernization roadmaps to AI goals and measured business outcomes [S36, snippet, 2025-12-04].
- KPMG publishes "enterprise AI roadmap for CIOs" and "SDLC for enterprise AI scale" pieces in 2026 [S35, title only].
- Gartner's software factory notes argue that software factories will increase the separation between platform and product teams [S9, abstract].
- Gartner's "Dark Factories" note (2026-05-26) argues that teams must redesign into small blended units to keep throughput [snippet].
- A Vertesia survey reports that 71.9% of respondents see vendor timelines constrain their AI strategy [vendor survey; no URL retained].

How the framing lands against the alternatives, as judgment and not a tested result:

- "Modernization" is a known buyer term, used by AWS, Infosys, Kyndryl and Gartner's own category [S10, S38, prior research]. It names a bounded program. A buyer can budget it and an analyst can place it.
- "AI transformation" is a generic label used by many vendors and has no unit. The prior strategist work reached the same conclusion.
- "Roadmap" is the buyer's own planning term. A CIO already owns an IT roadmap with time units. A claim about compressing that roadmap is measured against something the buyer already tracks. No source tests whether buyers react to the word.

## 5. Naming risks

- **Software factory.** Gartner now uses "AI software factory" as a category, with a Market Overview dated 2026-12-01 [S9]. Vendors such as Factory, Port, Warp, Coder and JFrog use the label for coding-agent products [S32, secondary]. The term predates AI agents and originates in a 1968 proposal by R. W. Bemer [S32, secondary]. Risk: Gartner's definition is software-engineering scoped. Akka's Specify covers any idea or any system. Buyers may read Specify as a coding tool.
- **AI factory.** NVIDIA uses "AI Factory" as an enterprise and government branding family: the Enterprise AI Factory validated design, AI Factory for Government and DSX POD [S31]. Trademark status was not found. Risk: a buyer hears GPU infrastructure when they hear the bare term. Avoid "AI factory" without a qualifier.
- **Ideation.** No crowded meaning was found in this search. Coverage was not exhaustive. Treat as unverified.
- **Innovation engine.** Common consulting phrase. No specific product or analyst conflict was retrieved. Treat as unverified and generic.
- **Scaling AI efficiently.** The canon sentence uses "scaling" in a sense Gartner and McKinsey measure as a state [S4, S19]. "Efficiently" has no measure in the sentence. A buyer who reads the Gartner survey will ask what "efficiently" means. Akka's own figures (time to production, token cost) answer the question in the deck, not in the canon sentence.
- **Specify.** Akka's plugin already uses "Spec-Driven Development" internally (the `/akka:specify` workflow). An external crowding check was not run. Treat as unverified. Spec-driven development is a common phrase in coding-agent tooling in 2025 and 2026 by the researcher's general knowledge, not by a source retrieved here.
- **Verify.** Verification and evaluation vendors use the word. An external check was not run. Gartner's AI governance and TRiSM categories are the nearest analyst labels [S16, S17]. Treat the crowding as unverified.
- **Optimize.** Crowded. Gartner's Hype Cycle has a FinOps-for-agentic-AI profile [S2, snippet]. Gartner's AI Gateway overview lists cost visibility as a gateway function [S15, snippet]. A buyer searching for LLM cost tools will reach both. Akka's Optimize claim (token spend) competes with those categories for the same budget line.

## 6. Recommendation

**Category.** Lead Specify with the Gartner AI software factory category, and lead the runtime and governance layers with the agentic AI platform category [S9, S13]. Reasons:

- The deck's story covers new ideas and existing systems. The software factory category is the only one retrieved that covers both. The modernization category covers only existing systems [S10].
- The agentic AI platform category matches the runtime and the governance argument (Verify) [S13, S11].
- The software factory definition is still forming. Akka can help shape it. The risk is that Gartner's first definition is narrower than Specify, so the deck should say what Specify covers beyond coding.

Do not lead with the Gartner Magic Quadrant for AI Application Development Platforms. Akka is not named in the retrieved partial list [S1], and the category puts it beside model vendors.

Do not place Akka under AI gateways. The overlap with Optimize is real, but Akka does not route traffic [S15].

**Buyer language.** Use the words a buyer's survey already counts:

- "Pilots reaching production" and "production exit rules" (the Gartner CIO survey measures both) [S3].
- "Existing systems" and "modernization" as the buyer's own nouns [S10, S38].
- "Governance" and "controls" as the measured gap (57% weak governance, 13% with the right agent governance) [S6, S8].
- "Token cost" or "AI operating cost" as the measured spend line [S19].

Retire or qualify: "AI transformation" (no unit), "scaling AI efficiently" (no measure in the sentence), bare "AI factory" (NVIDIA's term), and "agentic" as a standalone adjective.

**Figures to verify before any buyer-facing use.** The Gartner figures above come from snippets. Before publication, read these directly: the Gartner CIO 13% release [S3], the Gartner AI Software Factory Market Overview [S9], the AI Application Development Platforms Magic Quadrant [S1], the IDC MarketScape placements [S13], the Bain CFO release (the figure conflicts) and the KPMG Q2 PDF. Gartner's own pages need a client login or an analyst-relations copy.

**Open question for Tyler.** Whether Akka holds, or should seek, a placement in the IDC MarketScape for agentic AI platforms or the Gartner AI software factory research. No retrieved source shows Akka in either. Akka's analyst relations contact would settle that.

## Sources

- [S1] Gartner, AI Application Development Platforms Magic Quadrant, abstract (publication date 2026-11-03). https://www.gartner.com/en/documents/8595637 (search, 2026-12-10). Vendor-hosted summary: https://cloud.google.com/resources/content/gartneraiapplicationanddevelopment (landing page fetched 2026-12-10; no quadrant content returned).
- [S2] Gartner, "What the 2026 Hype Cycle for Agentic AI Reveals." https://www.gartner.com/en/articles/hype-cycle-for-agentic-ai (search, 2026-12-10; direct fetch HTTP 403, 2026-12-10). Gartner Hype Cycle for AI article, https://www.gartner.com/en/articles/hype-cycle-for-artificial-intelligence (search, 2026-12-10).
- [S3] Gartner press release, 2026-10-19, "Only 13% of CIOs Say Their Enterprise Has Realized Significant or Transformational Value from AI." https://www.gartner.com/en/newsroom/press-releases/2026-10-19-gartner-survey-finds-only-13-percent-of-cios-say-their-enterprise-has-realized-significant-or-transformational-value-from-ai (search snippets, 2026-12-10; direct fetch HTTP 403, 2026-12-10). S3b, eWEEK caveat: https://www.eweek.com/news/gartner-cio-ai-value-rules/ (search, 2026-12-10).
- [S4] Gartner press release, 2026-09-01, "Only 22% of organizations have successfully scaled AI across multiple business units." https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-22-percent-of-organizations-have-successfully-scaled-ai-across-multiple-business-units (search, 2026-12-10; direct fetch HTTP 403).
- [S5] Gartner press release, 2025-06-25, "Over 40% of Agentic AI Projects Will Be Canceled by End of 2027." URL not retrieved; title and date from `research-market-positioning.md`, read in the 2026-12-05 pass.
- [S6] Gartner press release, 2026-11-16, weak AI governance and I&O service disruption. https://www.gartner.com/en/newsroom/press-releases/2026-11-16-gartner-weak-artificial-intelligence-governance-will-lead-to-business-critical-service-disruptions-for-40-percent-of-infrastructure-and-operations-organizations-by-2028 (search, 2026-12-10).
- [S7] Gartner press release, 2026-05-26, uniform governance across AI agents. https://gartner.com/en/newsroom/press-releases/2026-05-26-gartner-says-applying-uniform-governance-across-ai-agents-will-lead-to-enterprise-ai-agent-failure (search, 2026-12-10). S7b, CDO Magazine on a Gartner Q2 2026 CIO survey: https://www.cdomagazine.tech/aiml/gartner-agentic-ai-adoption-is-outpacing-enterprise-governance (search, 2026-12-10). S7c, NewsBytes: https://www.newsbytesapp.com/news/science/gartner-finds-74-plan-agentic-ai-rollout-while-governance-lags/tldr (search, 2026-12-10).
- [S8] Gartner press release, 2026-04-28, six steps to manage AI agent sprawl. https://www.gartner.com/en/newsroom/press-releases/2026-04-28-gartner-identifies-six-steps-to-manage-artificial-intelligence-agent-sprawl (search, 2026-12-10).
- [S9] Gartner Insights abstracts, search 2026-12-10: AI software factories and AI Software Factory Platforms, IDs 8688525, 8397881, 8436113 among others. Title-to-ID mapping not confirmed for each. Dates from the search summaries.
- [S10] Gartner Magic Quadrant for AI-Augmented Code Modernization Tools (2026-08-03), as reported in vendor releases. https://azure.microsoft.com/en-us/blog/microsoft-named-a-leader-in-the-2026-gartner-magic-quadrant-for-ai-augmented-code-modernization-tools/ and https://www.bmc.com/documents/analyst-reports/gartner-mq-ai-code-modernization.html (search, 2026-12-10). Vendor claims.
- [S11] Forrester, "The Forrester Wave: AI Platforms, Q3 2026 Is Live: Prepare To Recalibrate." https://www.forrester.com/blogs/the-forrester-wave-ai-platforms-q3-2026-is-live-prepare-to-recalibrate/ (fetched 2026-12-10). Wave published 2026-08-06 per search summary.
- [S12] Forrester, "Launching The Agentic Development Platforms Vendor Landscape, Q3 2026." https://www.forrester.com/blogs/launching-the-agentic-development-platforms-vendor-landscape-q3-2026/ (search, 2026-12-10).
- [S13] IDC MarketScape: Worldwide Agentic AI Platforms 2026 Vendor Assessment (IDC #US54140926). Vendor-hosted: https://www.oracle.com/artificial-intelligence/idc-marketscape-agentic-ai-platform/ and https://cloud.google.com/resources/content/2026-idc-marketscape-agentic-ai-platforms (search, 2026-12-10).
- [S14] Gartner Peer Insights, Akka vendor page. https://www.gartner.com/reviews/vendor/akka (search, 2026-12-10).
- [S15] Gartner, "AI Gateways" Market Overview (2026-05-13). https://www.gartner.com/en/documents/7855181 (search, 2026-12-10). Market Guide summary via IBM: https://www.ibm.com/fr-fr/forms/mkt-94b570 (search, 2026-12-10).
- [S16] Gartner press release, 2026-02-17, AI governance platforms market. https://gartner.com/en/newsroom/press-releases/2026-02-17-gartner-global-ai-regulations-fuel-billion-dollar-market-for-ai-governance-platforms (search, 2026-12-10).
- [S17] Gartner Market Guide for AI TRiSM (February 2025) summaries, and a LinkedIn-reported 2026 AI Governance Platforms Magic Quadrant (unverified, 13 vendors). Search, 2026-12-10. Not verified against Gartner.
- [S18] IBM Newsroom, 2026-05-04, IBM CEO Study 2026. https://newsroom.ibm.com/2026-05-04-ibm-study-ceos-are-reshaping-c-suite-roles-for-the-ai-era (search, 2026-12-10).
- [S19] McKinsey, "The state of AI in 2026: On the road to ROI." https://www.mckinsey.com/en/our-insights/the-state-of-ai (search, 2026-12-10; excerpts only).
- [S20] Deloitte, State of AI in the Enterprise 2026. https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026 (search, 2026-12-10). Sovereignty figure via Fortune-hosted sponsored content: https://fortune.com/brandstudio/deloitte-ai/how-sovereign-ai-is-impacting-the-global-enterprise-landscape/ (search, 2026-12-10).
- [S21] KPMG AI Quarterly Pulse. Q1 2026: https://kpmg.com/us/en/media/news/q1-ai-pulse2026.html; Q2 2026 PDF: https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/aipulsesurvey-q2.pdf (search, 2026-12-10). Q2 PDF content not fetched.
- [S22] BCG, press release 2026-06-03, AI at Work 2026. https://www.bcg.com/press/3june2026-ai-reshaping-jobs-faster-than-companies-reshaping-work (search, 2026-12-10).
- [S23] Bain, CFO AI investment press release (2026). https://www.bain.com/about/media-center/press-releases/2026/42-of-cfos-plan-to-increase-ai-investment-by-over-30-within-two-yearsbain--company/ (search, 2026-12-10). Figures conflict, see section 2.5.
- [S24] CloudZero, FY2027 AI spend survey report. https://www.cloudzero.com/fy2027-ai-spend-survey-report/ (search, 2026-12-10; secondary).
- [S25] IDC for Cohere, "State of Sovereign AI Adoption 2026." https://cohere.com/reports/state-of-sovereign-ai-adoption-2026 (search, 2026-12-10; secondary).
- [S25b] Gartner press release, 2026-07-20, CFO AI investment productivity vs decision quality. https://www.gartner.com/en/newsroom/press-releases/2026-07-20-gartner-survey-shows-45-percent-of-cfos-say-their-ai-investments-lean-towwards-productivity-while-20-percent-say-these-investments-lean-towards-decision-quality (search, 2026-12-10; title only).
- [S26] IT Brief UK, 2026-06-19, IBM sovereignty study. https://itbrief.co.uk/story/ibm-study-finds-executives-struggle-with-ai-sovereignty (search, 2026-12-10; secondary).
- [S27] Gartner abstracts on legacy tech modernization and the CIO Research Board (2026). Search, 2026-12-10; abstracts only.
- [S28] The Register, 2025-08-18, coverage of the MIT NANDA report. https://www.theregister.com/software/2025/08/18/generative-ai-does-nothing-for-95-percent-of-companies/1118115 (search, 2026-12-10; secondary).
- [S29] Lilach Bullock, AI search demand report 2026 (third-party keyword estimates). https://www.lilachbullock.com/ai-search-demand-2026/ (search, 2026-12-10; not verified).
- [S31] NVIDIA, AI Factories branding. https://blogs.nvidia.com/blog/ai-factory and https://docs.nvidia.com/ai-enterprise/planning-resource/ai-factory-white-paper/latest/ai-factory-overview.html (search, 2026-12-10).
- [S32] Factory, "What is a software factory." https://factory.ai/articles/what-is-a-software-factory (search, 2026-12-10; vendor content). Definitions vary across the vendor and buyer-guide pages retrieved.
- [S35] KPMG, "Enterprise AI roadmap for CIOs" (2026). https://kpmg.com/us/en/articles/2026/enterprise-ai-roadmap-for-cios.html (search, 2026-12-10; title only).
- [S36] IDC, "Turning technical debt into an AI enabler" (2025-12-04). https://idc.com/resource-center/blog/turning-technical-debt-into-an-ai-enabler (search, 2026-12-10).
- [S38] ISG Provider Lens, mainframe and AI-driven modernization releases (April 2026). https://www.businesswire.com/news/home/20260413199483/en (search, 2026-12-10).

Figures carried from `research-market-positioning.md` and `strategist-take.md` (2026-12-05) are marked where they appear. They were not re-fetched in this pass.
