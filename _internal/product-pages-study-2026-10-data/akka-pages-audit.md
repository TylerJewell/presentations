# Structural audit of the akka.io product pages

Measured 2026-10-26 against the live site, with the repo sources in `C:\Users\tyler\competition` compared section by section.

## Method

- **Live pages.** Raw HTML for all nine URLs was downloaded with curl into `scratchpad\live-html\` and parsed with BeautifulSoup. Each URL was also read with WebFetch; the headings and CTAs WebFetch reported match the parsed HTML. WebFetch reads the tour page as header and footer only, because the tour's 55 screens are injected by script.
- **Visible words.** A word is a whitespace token holding at least one letter or digit, taken from all DOM text except `<script>`, `<style>`, `<noscript>`, `<template>` and HTML comments. SVG text is included. Site header (124 words) and footer (166 words) are excluded from page totals and reported once.
- **All words** counts every tab panel, every panel of the shared platform slide, and mobile-only duplicate blocks. **At rest** counts what a desktop visitor sees without clicking a tab: inactive tab panels, the shared slide's non-default panels, and mobile-only duplicates are removed.
- **Sections.** A section is a top-level slide (`<section>` or `*-wrapper` div) on the decks, a HubSpot module on the home page, a category on the capabilities page, and a band on the efficiency page.
- **Terms.** A fixed lexicon of 112 product and capability terms (`research\terms.py`), compiled from reading every page, was matched against each page's text. A term with spelling variants (for example "evaluations" and "evals") is one entry. The count separates terms in the page's own sections from terms that appear only inside the shared platform slide. The lexicon uses regular expressions and records presence, so a term counts once per page.
- **Scripts.** `research\extract.py` (sections, words, links), `research\dump_text.py` (readable text per section), `research\atrest.py` (at-rest words), `research\overlap.py` (repeated blocks, 8-word shingles), `research\defs.py` (definition sentences), `research\terms.py` (lexicon), `research\tour_data.py` (tour screens), `research\outline.py` (outline tables). Outputs are in `research\out\`.

## Summary

| Page | URL | Sections | Words, all | Words, at rest | Sections over 70 words | `<h1>` elements | Lexicon terms, own sections | Lexicon terms incl. shared slide | Main-content CTAs |
|---|---|---|---|---|---|---|---|---|---|
| Home | akka.io/ | 11 | 325 | 325 | 0 | 1 | 26 | 26 | 25 links + install chip |
| Overview | akka.io/platform/overview | 10 | 1,944 | 1,203 | 5 | 1 | 62 | 73 | 3 links + install chip |
| SDK | akka.io/platform/sdk | 7 | 2,313 | 629 | 5 | 1 | 38 | 61 | 1 link + 2 install chips |
| Specify | akka.io/platform/specify | 9 | 2,023 | 933 | 5 | 3 | 54 | 75 | 1 link + install chip |
| Verify | akka.io/platform/verify | 8 | 1,700 | 545 | 5 | 1 | 33 | 61 | 2 links + install chip |
| Optimize | akka.io/platform/optimize | 10 | 2,677 | 1,895 | 8 | 1 | 39 | 70 | 1 link |
| Capabilities | akka.io/platform/capabilities | 19 (header + 18 categories) | 2,666 | 2,666 | 14 | 0 | 73 | 73 | none |
| Tour | akka.io/platform/tour | 55 screens in 4 groups | 121 across all screens (9 in static HTML) | 15 on the first screen | 0 | 1 (empty until script runs) | n/a | n/a | install chip |
| Efficiency | akka.io/efficiency | 9 | 1,865 | 1,865 | 8 | 1 | 34 | 34 | 12 links |
| **All nine pages** | | **83 sections + 55 tour screens** | **15,634** | **10,076** | | | **112 lexicon terms across the set; capabilities alone lists 407 distinct item names** | | |

The repo's slide budget is 70 words per slide, 8 words per headline and 25 per subtitle (`CLAUDE.md`). Headlines over 8 words: home 1, overview 1, SDK 0, Specify 2, Verify 2, Optimize 2, efficiency 2. Subtitles over 25 words: home 1, overview 1, SDK 2, Specify 2, Verify 3, Optimize 7, efficiency 6.

## Live pages compared with repo source

| Page | Repo source | Live against source |
|---|---|---|
| Home | No repo source for the page body. The page is built in HubSpot. The console band is `website/console-tour/home-band.html`. | Band text is identical (47 words, same 55-screen table from `tour.js`). |
| Overview | `akka-overview/index.html` | Identical text in all 10 sections. |
| SDK | `akka-sdk/index.html` | Identical text in all 7 sections. |
| Specify | `sales-presentation/generated/specify-draft/index.html` (registry `sales-presentation/builder/specify-draft-registry.json`, 9 slides) | Identical text in all 9 sections. |
| Verify | `akka-verify/index.html` | Identical text in all 8 sections. |
| Optimize | `sales-presentation/generated/optimize/index.html` (registry `optimize-registry.json`, 10 slides) | Identical text in all 10 sections. |
| Capabilities | `capabilities/index.html` | Identical text in all 19 sections. |
| Tour | `website/console-tour/index.html` + `tour.js` | Screen table identical (55 rows). The repo file carries a stand-in site header. |
| Efficiency | `website/efficiency.html` | **8 of 9 sections differ.** Repo 1,862 words, live 1,865. The repo's sixth band ("Total cost: A five-trillion-token year costs $1.67M on Akka and $8.09M on AWS.") is replaced live by "The unit of measure: Cost per verified task." Live rewrites the mechanism band ("Every capability runs on one runtime."), the per-service band ("What a per-service agent stack bills you for."), both customer bands ("What running it costs.", "What building it took.") and five FAQ answers, and changes one sentence each in the hero and the market band. Only "What removes each cost" is unchanged. |
| Header | `website/mega-menu.html` | Repo differs from live. Repo column "OFFERINGS" lists "Akka Agentic AI Platform" and "Akka Specify". Live column "PLATFORM" lists Overview, Specify, Verify, Optimize, SDK. Live compare links use `/compare/akka-vs-<name>` and customer links use `/customer-stories/<name>`; repo uses `/compare/<name>` and `/customers/<name>`. The live logo links to `https://akka.io/old`, which returns 301 to `/`. |
| Footer | `website/mega-footer.html` | Repo differs from live. Repo has no Platform column and no links to Capabilities, Efficiency, Calculator or Guides; it lists an Insurance industry page that live does not. |

## Navigation reach

- Header menu, column PLATFORM: Overview, Specify, Verify, Optimize, SDK. The header bar shows the logo, Contact and a menu control; the column opens from the menu control.
- Footer, column Platform: Overview, Specify, Verify, Optimize, SDK. Footer, column Resources: Platform Capabilities, Efficiency, Calculator, Guides, and others.
- The tour (`/platform/tour`) is linked only from the home page's console band. It is in neither the header nor the footer.
- Capabilities and Efficiency are linked only from the footer. No product page body links to either.
- The header and footer each list the same 13 customer names (Manulife, John Deere, Swiggy, Tubi, Verizon, Capital One, Walmart, Doctolib, Norwegian Cruise Line, CERN, Renault, Amazon eero, Deloitte), so every page carries those names twice.

---

## Home: akka.io/

Source: HubSpot page `210655290656`; console band from `website/console-tour/home-band.html`. The band's breadcrumb line cycles through 55 screens (141 words across the cycle) and is not in the count.

Sections: 11. Words: 325 all, 325 at rest. Sections over 70 words: 0 (0 at rest).

| # | id | words | at rest | eyebrow | headline (words) | subtitle (words) |
|---|---|---|---|---|---|---|
| 1 | `widget_1775678949913` | 7 | 7 | THE AGENTIC SYSTEMS PLATFORM | Scale AI, Efficiently (3) | — |
| 2 | `widget_home_tour_band` | 47 | 47 | — | Built as One (3) | — |
| 3 | `widget_1775684903151` | 27 | 27 | INSURANCE / FINANCE | Manulife Scales Agentic AI Globally (5) | Akka to provide Manulife a secure and scalable software foundation to build hundreds of trusted AI-powered business applications. (18) |
| 4 | `widget_1775685280475` | 41 | 41 | CONSULTING | Deloitte Delivers Agentic AI Outcomes at Scale (7) | “Quite simply, Akka provides the industry’s best way to build agentic AI systems that scale in the enterprise and ensure stability, performance, and outcomes.” -- Applied AI practice leader at Deloitte Canada (31) |
| 5 | `widget_1775685349763` | 27 | 27 | PAYMENTS / FINANCE | Agentic AI Accelerates European Expansion (5) | Dojo onboards thousands of merchants every month by migrating business workflows to agentic architecture with AI-assisted Akka development. (18) |
| 6 | `widget_home_cost_band` | 35 | 35 | AI Spend | What will your AI agents cost you on AWS Azure GCP ? (11) | With Akka $836K vs Integrating it yourself on AWS $5.17M (10) |
| 7 | `widget_1775685236442` | 26 | 26 | FOOD DELIVERY | Swiggy Cuts Prediction Latency by 50% (6) | Akka-powered micro-batching and smarter feature reuse cut Swiggy's order-assignment AI response times to 71ms at scale. (16) |
| 8 | `widget_1775685320626` | 29 | 29 | AGRICULTURE | John Deere Creates Smarter Farms (5) | Akka powers John Deere's Precision Ag platform, turning 1,000+ tractor sensors into real-time insights that boost crop yields and cut costs. (21) |
| 9 | `widget_1775685145617` | 26 | 26 | STREAMING | Hyper-Personalized User Experiences Increases Ad Revenue (6) | "Akka has enabled Tubi to provide customer experiences unlike any other in the video-on-demand space." - Tubi CTO (17) |
| 10 | `widget_1775719546555` | 53 | 53 | — | (no headline; four cards: Total Cost, Compliance, Resilience, Sovereignty) | — |
| 11 | `widget_1775720891298` | 7 | 7 | — | (no headline; buttons: Platform Overview, Request a Demo, Start Building) | — |

**Terms.** The console band shows 16 capability labels (Orchestration, Guardrails, Evaluations, Routing, Inference, Training, Streaming, Factories, Spend, HITL, Sanitizers, Traces, Red Teaming, Memory, Controls, Endpoints) and 4 solution labels with taglines (Platform "A shared AI runtime", Specify "Spec-driven AI delivery", Verify "AI governance", Optimize "AI token management"). The feature grid names Total Cost, Compliance, Resilience, Sovereignty. Further names: "The Agentic Systems Platform", "Built as One", "AI Spend". That is 27 named labels. "Akka SDK" does not appear on the home page.

**Definitions.** No visible sentence on the home page states what Akka is. The nearest are the eyebrow "THE AGENTIC SYSTEMS PLATFORM" and the band heading "Built as One". The browser title reads "Scale AI, Efficiently - Akka is the Agentic AI Platform for Enterprises". The meta description reads "The Akka Agentic AI Platform guarantees resilience and scalability. The platform uses smart shared abstractions to make every AI system as efficient as possible." Each solution gets a two- to four-word label in the band and no sentence.

**Proof points.**
- Manulife: "hundreds of trusted AI-powered business applications" (banner 3).
- Deloitte: quote from "Applied AI practice leader at Deloitte Canada" (banner 4).
- Dojo: "onboards thousands of merchants every month" (banner 5).
- Cost band: "$836K" with Akka against "$5.17M" integrating on AWS, for "Agentic infrastructure for 5 trillion tokens with 80% accuracy".
- Swiggy: prediction latency cut "by 50%", response times "to 71ms" (banner 7).
- John Deere: "1,000+ tractor sensors" (banner 8).
- Tubi: CTO quote (banner 9).
- Compliance card: "EU AI Act and Singapore IMDA".

**CTAs.**
- Six story banners, each with an image link and a "Learn More" button. Manulife → `/blog/manulife-selects-akka-to-operationalize-agentic-ai`; Deloitte → `/blog/news-akka-and-deloitte`; Dojo → `https://dojo.tech/` (off-site). Swiggy, John Deere and Tubi send the image and the button to different URLs: Swiggy `/customer-stories/swiggy` and `/blog/2x-latency-improvement-in-swiggy-ml-and-ai-platform`; John Deere `/customer-stories/john-deere` and `/customer-stories/john-deere-improves-crop-yields-with-precision-agriculture`; Tubi `/customer-stories/tubi` and `/customer-stories/personalized-user-experiences-drive-increased-advertising-revenue-at-tubi`.
- "Calculate your spend" → `/calculator`.
- Feature cards: "Learn More" ×4 (Total Cost → `/calculator`; Compliance, Resilience, Sovereignty → `/platform/overview`).
- Button strip: "Platform Overview" → `/platform/overview`; "Request a Demo" → `/get-started/contact`; "Start Building" → `/install`.
- Console band: Platform → `/platform/tour#canvas`, Specify → `#specs`, Verify → `#risk`, Optimize → `#spend`; the screenshot → `/platform/tour`; install chip (copies "install Akka from akka.ai").

**Repeated blocks.** The console band shares its 55-screen table with the tour page. The install chip also appears on four other content pages, the tour, the header and the footer.

---

## Overview: akka.io/platform/overview

Source: `akka-overview/index.html`. Browser title "Akka Agentic AI Platform — Scale AI, Efficiently". Meta description: "The cost of intelligence is falling up to 10x a year, so execution efficiency decides who scales AI. See how the Akka Agentic AI Platform removes four costs."

Sections: 10. Words: 1,944 all, 1,203 at rest. Sections over 70 words: 5 (5 at rest).

| # | id | words | at rest | eyebrow | headline (words) | subtitle (words) |
|---|---|---|---|---|---|---|
| 1 | `(section)` | 9 | 9 | The Agentic Systems Platform | Akka (1) | Scale AI, Efficiently. (3) |
| 2 | `economics` | 321 | 321 | Supply / Demand / Constraint | (no h2; three column heads) The cost of intelligence is dropping up to 10× each year. · Every capability release multiplies the AI use cases an enterprise can adopt. · Early inefficiencies compound and stall AI adoption. | Every enterprise lives in a market of cheap intelligence and unlimited ideas. (12) |
| 3 | `smallest-scale` | 59 | 59 | Production reliability since 2007 | We make the smallest things efficient, so that AI can scale. (11) | — |
| 4 | `platform` | 227 | 227 | — | Akka Agentic AI Platform (4) | A platform designed to scale AI efficiently across diverse dev teams, projects, and geographies while lowering token costs and enforcing policies. (21) |
| 5 | `architecture` | 137 | 137 | An integrated platform | A platform that guarantees resilience and scalability. (7) | A single system that runs on commodity infrastructure designed to deliver faster AI change velocity while lowering production operation costs. (20) |
| 6 | `largest-scale` | 58 | 58 | Built for enterprise scale | We stay efficient at the largest scale. (7) | — |
| 7 | `resilience` | 41 | 19 | Akka guarantees resilience | Agentic AI that heals itself when nodes fail. (8) | — |
| 8 | `deploy` | 221 | 221 | The packages | Deploy into any cloud. (4) | Leverage Akka’s cloud with a private data link or have Akka installed into your VPC. Sovereign deployments for Europe, Canada, and China available. Local sandboxes for development and testing are free. (31) |
| 9 | `explore` | 855 | 136 | — | Explore our platform. (3) | The platform uses smart shared abstractions to make every AI system as efficient as possible. (15) |
| 10 | `contact` | 16 | 16 | Akka | Scale AI, efficiently. (3) | — |

The `#platform` slide carries two paragraphs (classes `msg-orig` and `msg-fly`), both counted: "Akka Specify is spec-driven development tooling … even for agents not written in Akka." and "The platform learns from every build, control check and request. …". The `#architecture` slide is a labelled platform diagram. The `#deploy` slide lists 12 managed-operations items and 4 packages (Dedicated, Day 2 Ops, Business Continuity, Sovereign Cloud).

**Terms.** 62 lexicon terms in the page's own sections and 11 more only in the shared slide (73). The page's own vocabulary covers all four solution names, the three role groups (Define & Govern, Build & Run, Models & Compute), the 11 SDK component types, the runtime terms of the architecture diagram (Akka Access Surfaces, Akka Clustering, AI Gateway, Model Routing, Kubernetes · Akka Resilience & Scalability Operators, Tracing Logs, Agent Memory, Policy Records), the four packages, "golden paths", "auditors" and "exit conditions". Full list in the term appendix.

**Definitions.**
- Platform: "A platform designed to scale AI efficiently across diverse dev teams, projects, and geographies while lowering token costs and enforcing policies." (`#platform`, the first definition on the page, section 4 of 10).
- Platform: "A platform that guarantees resilience and scalability." and "A single system that runs on commodity infrastructure designed to deliver faster AI change velocity while lowering production operation costs." (`#architecture`).
- Platform: "The platform uses smart shared abstractions to make every AI system as efficient as possible." (`#explore`, shared slide).
- Platform: "The platform learns from every build, control check and request." (`#platform`, alternate paragraph).
- Specify: "Akka Specify is spec-driven development tooling that builds an agentic system from plain-language specifications and checks every change against them." (`#platform` and `#explore`).
- Optimize: "Once there, the platform keeps identifying and training smaller models so your agents cost less to run." and "Akka classifies your AI production traffic to identify better routes and to train smaller, sovereign models." (`#platform`).
- Verify: "The platform enforces your guardrails and policies at runtime, even for agents not written in Akka." and "Policies and controls are continuously evaluated to tune your risk model so that new AI requires fewer human decisions." (`#platform`).
- Verify, Optimize, SDK: the shared-slide definitions (see cross-page definitions).

**Proof points.**
- `#economics`: cost of intelligence "dropping up to 10× each year"; "thirty dollars per million tokens in 2023" to "cents today"; "30–40%" of AI-app revenue spent on COGS against "10–15%" for SaaS; "2× – 3×" GenAI cost overrun; "20–40%" engineering capacity lost to rework; switching cost "Non-linear". Sources line names vendor pricing pages, Stanford AI Index 2025, Epoch AI, Andreessen Horowitz, NVIDIA 10-K filings, Microsoft/Alphabet/Amazon/Meta guidance, McKinsey State of AI 2024, Deloitte, BCG and W. Brian Arthur.
- `#smallest-scale`: "100 K+" production deployments; "2 B+" people rely on Akka daily; "52" financial services firms in production; "1 ⁄ 3" of the Fortune 500; unattributed quote "50% latency improvement and 300% concurrency improvement".
- `#largest-scale`: "10 K" devs on org golden paths; "1,000 s" policies as reusable controls; "400 M" concurrent users; "Petabyte" in-memory streaming; "10 T" tokens / core; unattributed quote about an n8n workflow reaching "1,500 TPS".
- `#resilience`: "6×9s" availability; "<10ms" memory access; "Millions" concurrent txns.
- `#deploy`: "99.9999% availability with HA/DR, backed by indemnities"; "Sub-1 min RTO, zero-byte RPO".
- Shared slide: "227 regulations and frameworks".
- No customer is named in the page body.

**CTAs.** "Open the live demo →" → `/hubfs/demos/resilience.html` (mobile card; desktop embeds the demo); "Local sandboxes for development and testing are free." → `/install`; install chip; "Talk to Akka →" → `/contact-us`.

**Repeated blocks.** `#explore` is the shared platform slide (also on SDK, Specify, Verify, Optimize). `#economics` is repeated verbatim as efficiency `#s-thesis`. `#architecture` shares its diagram with Specify `#sdlc` (Deployment tab). The `#platform` grid (role groups, four solution cards and their sublines) repeats inside `#explore`, so the overview shows that grid twice.

---

## SDK: akka.io/platform/sdk

Source: `akka-sdk/index.html`. Browser title "Akka SDK — Everything an agentic system needs". Meta description: "Akka SDK is the component model for building agentic systems, and the platform's runtime guarantees the resilience and scalability of everything built with it."

Sections: 7. Words: 2,313 all, 629 at rest. Sections over 70 words: 5 (5 at rest).

| # | id | words | at rest | eyebrow | headline (words) | subtitle (words) |
|---|---|---|---|---|---|---|
| 1 | `s0` | 12 | 12 | Behavior · State · Endpoints | Akka SDK (2) | One programming model for agentic systems. (6) |
| 2 | `s1` | 83 | 83 | The design intent | An SDK that models entire AI systems. (7) | Akka components compose into agentic services that have their own APIs, orchestration, durability, and resilience so that an agent that fails mid-task resumes rather than restarts. (26) |
| 3 | `s13-wrapper` | 127 | 127 | The architecture | We’ve been building distributed systems since 2007. (7) | Services built with Akka have embedded clustering to make your AI resilient from failures while scaling to millions of nodes. (20) |
| 4 | `s2` | 1130 | 165 | The components | Create agentic systems from composable parts. (6) | — |
| 5 | `s4` | 76 | 76 | The guarantee | If it compiles, it's production-ready. (5) | You write the domain logic. Resilience and scalability are built into the runtime, so the system that runs on your laptop is the system that runs in production. (28) |
| 6 | `family` | 860 | 141 | The Akka Agentic AI Platform | An integrated platform. (3) | The platform uses smart shared abstractions to make every AI system as efficient as possible. (15) |
| 7 | `s6` | 25 | 25 | Akka SDK | Everything an agentic system needs. (5) | Behavior, state, and endpoints in one model. (7) |

`#s2` has 13 tabs (Akka Specify, Component client, Agents, Autonomous agents, Workflows, Event sourced entities, Key value entities, Views, HTTP endpoints, gRPC endpoints, MCP endpoints, Timed actions, Consumers). The first and default tab is Akka Specify. The shared slide on this page opens on Akka Specify as well. `#s2` also carries 294 words of code and terminal text: a Claude Code session in the Specify tab ("/akka:setup", "/akka:specify", "Inferring definition of done… 17 conditions", "READY_TO_SHIP — completion policy met") and a Java sample in each of the 12 component tabs. These words are in the counts.

**Terms.** 38 lexicon terms in the page's own sections and 23 more only in the shared slide (61). Own vocabulary: the 11 component types plus "component client", "function tools", "session memory", Akka CLI, Akka MCP server, Akka plugin, clustering, actor-based concurrency, durable state, sharding, backpressure, scale-to-zero, active-active HA/DR, and Akka Specify. The `#s1` slide lists eight components under the label "Otherwise you assemble" (Agent framework, Orchestration engine, Message broker, Memory / vector store, Job scheduler, API framework, State database, Cache).

**Definitions.**
- SDK: "One programming model for agentic systems." (`#s0`).
- SDK: "An SDK that models entire AI systems." (`#s1` headline).
- SDK: "One programming model. Every component is a clustered microservice, so the infrastructure you would otherwise integrate is already built in." (`#s1` tile).
- SDK: "Everything an agentic system needs." and "Behavior, state, and endpoints in one model." (`#s6`).
- SDK: "Akka SDK is the component model for building agentic systems. The platform’s runtime guarantees the resilience and scalability of everything built with it." (shared slide).
- Specify: the standard sentence, twice (`#s2` default tab and shared slide).
- Platform: "The platform uses smart shared abstractions …" (shared slide).

**Proof points.** "since 2007"; "4KB" actors; "200M" actors / core; "1M" node clusters; "4ms" reads; "10ms" writes; "PB" cache; "1 min" RTO; "0b" RPO; shared slide "227 regulations and frameworks". No customer is named.

**CTAs.** Install chip in `#s2` (Specify tab) and in `#s6`; "Get started →" → `/install`.

**Repeated blocks.** The 11 component descriptions appear in `#s2` and again in the shared slide on the same page: 418 of 853 eight-word shingles of the shared slide also occur in `#s2` (49%). Wording differs in small ways between the two copies (for example the second paragraph of Autonomous agents, and "— useful for" against ", which is useful for" in Timed actions).

---

## Specify: akka.io/platform/specify

Source: `sales-presentation/generated/specify-draft/index.html`. Browser title "Akka Specify — Spec-driven production AI". Meta description: the standard Specify sentence.

Sections: 9. Words: 2,023 all, 933 at rest. Sections over 70 words: 5 (5 at rest).

| # | id | words | at rest | eyebrow | headline (words) | subtitle (words) |
|---|---|---|---|---|---|---|
| 1 | `title` | 14 | 14 | — | Software that stays free of technical and knowledge debt. (9) | AKKA SPECIFY (2) |
| 2 | `spwhat-wrapper` | 56 | 56 | WHAT IS AKKA SPECIFY | Software, delivered. (2) | Akka Specify is spec-driven development tooling that builds an agentic system from plain-language specifications and checks every change against them. Your specifications become checks that are verified continuously. Any change that drifts fails before it ships. (36) |
| 3 | `spec-wrapper` | 137 | 137 | SPEC-DRIVEN DEVELOPMENT | Specifications and systems that never drift. (6) | Akka Specify generates the system, audits it against your exit conditions, and blocks drift. (14) |
| 4 | `s5-wrapper` | 141 | 126 | GREENFIELD AND MODERNIZATION | Delivered in weeks. (3) | — |
| 5 | `fact-wrapper` | 105 | 105 | WHAT CHANGES | Your software factory, modernized. (4) | How your systems work becomes something the company owns, not something that leaves when people do. Every piece of feedback or improvement your team makes becomes part of the project’s knowledge base and auditor verification. (35) |
| 6 | `sdlc-wrapper` | 629 | 275 | YOUR EXISTING SDLC | Works with the toolchain you already have. (7) | Akka Specify runs inside the tools your teams use today and builds on what they already do. (17) |
| 7 | `proof-wrapper` | 64 | 64 | RESULTS | What teams built with Akka Specify. (6) | — |
| 8 | `family` | 855 | 134 | — | An integrated platform. (3) | The platform uses smart shared abstractions to make every AI system as efficient as possible. (15) |
| 9 | `closing` | 22 | 22 | — | Modernize how you build software, and keep it modern. (9) | AKKA SPECIFY (2) |

`#sdlc` has 6 tabs (Policy, AI assistants, Repos, CI/CD, Security scanning, Deployment). The Policy tab lists 18 exit-condition categories with counts. The AI assistants tab has 5 harness tabs (Claude Code, Gemini CLI, Codex CLI, Cursor, VS Code + Copilot). CI/CD names 19 systems and Security scanning names 15 scanners. The harness tabs hold 73 words of install commands, included in the counts. The page has three `<h1>` elements (title, `#spwhat`, closing). The shared slide on this page opens on Akka Verify.

**Terms.** 54 lexicon terms in the page's own sections and 21 more only in the shared slide (75), the highest of any page. Own vocabulary includes Dev Spec, Eval Matrix, Goals & intent, Functional requirements, Knowledge sources, Risk envelope, Operational envelope, Improvement policy, feedback synchronization, Build track and Govern track, exit conditions, auditors, definition of done, prohibitions, drift, Greenfield, Modernization, Verified parity, software factory, "Akka managed", and the 18 exit-condition category names.

**Definitions.**
- "Akka Specify is spec-driven development tooling that builds an agentic system from plain-language specifications and checks every change against them. Your specifications become checks that are verified continuously. Any change that drifts fails before it ships." (`#spwhat`).
- "Akka Specify generates the system, audits it against your exit conditions, and blocks drift." (`#spec`).
- "Software, delivered." (`#spwhat` headline, eyebrow "WHAT IS AKKA SPECIFY").
- "Software that stays free of technical and knowledge debt." (title) and "Modernize how you build software, and keep it modern." (closing).
- "Akka Specify Prevents drift" (`#spec` diagram hub).
- Shared slide: the standard Specify sentence plus "Specifications carry the exit conditions the system must meet. Any change that drifts from them is blocked before it merges."

**Proof points.**
- `#spwhat`: "UP 99.9999% availability", "CLEAN No debt as it ages", "TRUE Specs match what runs".
- `#sdlc`: "Choose from our catalog of 1,200 exit conditions that Akka uses on our own projects." The 18 category counts on the same tab sum to 1,210.
- `#proof`: "5,000 ONBOARDINGS / MONTH", "Britain’s largest payments provider"; "2 MONTHS TO PARITY", "A $4B APAC bank" (10-year-old mobile application budgeted for 3 years); "$2M PER YEAR REMOVED", "A North American grocer" (4 weeks). No customer is named.

**CTAs.** Install chip and "Get started →" → `/install` (closing). The title slide carries two empty anchors (`href=""` and `href="mailto:"`).

**Repeated blocks.** Shared slide (`#family`). The Deployment tab of `#sdlc` repeats the overview's architecture diagram. The standard Specify sentence occurs twice on this page.

---

## Verify: akka.io/platform/verify

Source: `akka-verify/index.html`. Browser title "Akka Verify — AI, under control". Meta description: the standard Verify sentence.

Sections: 8. Words: 1,700 all, 545 at rest. Sections over 70 words: 5 (4 at rest).

| # | id | words | at rest | eyebrow | headline (words) | subtitle (words) |
|---|---|---|---|---|---|---|
| 1 | `s0` | 9 | 9 | Evaluate · Enforce · Govern | Akka Verify (2) | AI, under control. (3) |
| 2 | `s7` | 28 | 28 | Why it matters | The cost of getting governance wrong. (6) | — |
| 3 | `s1` | 115 | 115 | Production readiness | A working agent is a long way from a production-ready one. (11) | When evaluation, guardrails, and governance are separate systems, you lack a uniform way to see what your agents are doing, stop them, and answer for their actions. (27) |
| 4 | `s3` | 92 | 92 | Akka Verify | Akka Verify is runtime-native evaluation, enforcement, evidence and governance for agents built on Akka or elsewhere. (16) | — |
| 5 | `s-risk` | 71 | 40 | Define your risk | Define policies based upon your risk profile. (7) | Identify policies and controls that are required from 227 regulations and frameworks by answering questions that define your AI risk profile. A selection of risk survey questions are sampled below. (30) |
| 6 | `s5` | 504 | 109 | When your agents run on Akka | Evaluation runs where the agent runs. (6) | Akka can evaluate third party agents using their logs. Agents written in Akka run co-resident with evaluations enabling real-time interrupts and audit-grade evidence. Real execution, as it happens, inside the runtime. (31) |
| 7 | `family` | 860 | 131 | The Akka Agentic AI Platform | An integrated platform. (3) | The platform uses smart shared abstractions to make every AI system as efficient as possible. (15) |
| 8 | `s8` | 21 | 21 | Akka Verify | AI, under control. (3) | Evaluate, enforce, and govern agents. (5) |

`#s3` is a diagram with 6 nodes (Policies, Evaluations, Guardrails, Sanitizers, Human, Audit & attestation) and a trace panel. `#s5` has 7 tabs (Provenance, Fidelity, Actuation, Replay & counterfactual, Data residency, Coverage & economics, Meta-audit), each with an "Off Akka" and "On Akka" line. The shared slide on this page opens on Akka Optimize (panel id `shredder`).

**Terms.** 33 lexicon terms in the page's own sections and 28 more only in the shared slide (61). Own vocabulary includes runtime-native, co-resident, Human (as a capability name), halts, verdicts, tamper-evident audit trail, audit-grade evidence, chain of custody, risk profile, AI Risk Survey, the 7 tab names, OpenTelemetry, SLM grading. `#s1` names 11 third-party products in three categories.

**Definitions.**
- "Akka Verify is runtime-native evaluation, enforcement, evidence and governance for agents built on Akka or elsewhere." (`#s3` headline, and the shared slide).
- "Evaluate · Enforce · Govern" (title eyebrow), "AI, under control." (title tagline and closing headline), "Evaluate, enforce, and govern agents." (closing).
- `#s1` column labels: "Evaluate — Scores every response.", "Enforce — Guardrails, sanitizers, Human, halts.", "Govern — Policies and tamper-evident audit trail."
- Shared slide second paragraph on this page: "Guardrails act inline, sanitizers redact and mask, and Human escalations put a person in the loop." (the other four pages say "HITL escalations").

**Proof points.** `#s7`: "227 regulations and frameworks", "145 carry financial penalties", "7% EU AI Act maximum penalty", "79% of avoidable token spend". `#s-risk`: "227 regulations and frameworks". `#s1` names LangSmith, Braintrust, Arize, Langfuse, Guardrails AI, NVIDIA NeMo, Patronus, Llama Guard, Credo AI, IBM watsonx, Fiddler. No customer is named.

**CTAs.** "Open the risk survey →" → `/hubfs/demos/risk-survey.html` (mobile card; desktop embeds the survey); install chip; "Get started →" → `/install`.

**Repeated blocks.** Shared slide (`#family`); the standard Verify sentence occurs twice on this page.

---

## Optimize: akka.io/platform/optimize

Source: `sales-presentation/generated/optimize/index.html`. Browser title "Akka Optimize — Own Your Intelligence". Meta description: the standard Optimize sentence.

Sections: 10. Words: 2,677 all, 1,895 at rest. Sections over 70 words: 8 (8 at rest).

| # | id | words | at rest | eyebrow | headline (words) | subtitle (words) |
|---|---|---|---|---|---|---|
| 1 | `opt-title` | 29 | 29 | — | Own Your Intelligence. (3) | AKKA OPTIMIZE · Your AI runs in your own environment and keeps getting smarter on your own data. (17) |
| 2 | `ts1-wrapper` | 148 | 148 | The opportunity | The models to build your own intelligence are here. (9) | Open-weight models have reached frontier-level quality, and a comparable one follows every frontier release within a few months. Running them on your own data turns everyday AI work into intelligence you own. (32) |
| 3 | `ts2-wrapper` | 138 | 138 | The engine | One loop that keeps making your AI better. (8) | Akka watches the work that your agents do, routes each task to the model that fits it best, trains specialized models on your own data, and serves them. The loop runs continuously. (32) |
| 4 | `arc-wrapper` | 220 | 220 | Model leverage | Route to the best model, from any vendor. (8) | One gateway routes every request to the best model for the task, chosen from any vendor under your own policies, with frontier models available when the work calls for them. (30) |
| 5 | `ts4-wrapper` | 233 | 202 | Data sovereignty | Build intelligence from your own data. (6) | Akka tunes an open-weight base (4–12B) with reinforcement learning against your interaction data, using your evaluations as the grader. Training runs on GPUs in your own cloud account, in-VPC, sovereign, and air-gapped where required, or with Fireworks.ai. The result is a specialized model you own, a ~50MB adapter that keeps improving as your traffic grows. (55) |
| 6 | `eco-wrapper` | 274 | 242 | Cost governance | Full control over what your AI costs. (7) | See what every AI call costs, attribute it to an owner, and route each task to the cheapest capable model under your budgets. You stay in control of the spend, and specialized models keep bringing it down. (37) |
| 7 | `ts3-wrapper` | 147 | 147 | Targeting | Find the work worth specializing. (5) | The targeting engine continuously scores every agent on task narrowness, traffic volume, outcome verifiability, and token spend, producing a ranked plan of where a specialized model pays off. (28) |
| 8 | `cog-wrapper` | 585 | 585 | The console | One view of quality, cost, and what to do next. (10) | Budget owners, AI owners, and operations each get the view they need: what the AI costs, how quality is moving, which models to train next, and the decisions waiting on a person. (32) |
| 9 | `family` | 855 | 136 | — | An integrated platform. (3) | The platform uses smart shared abstractions to make every AI system as efficient as possible. (15) |
| 10 | `opt-closing` | 48 | 48 | — | Own Your Intelligence. (3) | AKKA OPTIMIZE · The 90-day Optimization Assessment (6) |

`#arc` is an architecture diagram with 177 SVG words. `#ts4` and `#eco` each carry a desktop SVG and a mobile duplicate. `#cog` shows three role views (Budget owner, AI owner, System owner) with 6 pending decisions. The shared slide on this page opens on Akka Specify. The closing slide replaces the install line used by the other solution pages with "The 90-day Optimization Assessment" (Install, Observe, Witness).

**Terms.** 39 lexicon terms in the page's own sections and 31 more only in the shared slide (70). Own vocabulary includes Own Your Intelligence, Observe / Route / Train / Serve, model leverage, data sovereignty, cost governance, targeting engine, frontier fallback, AI Gateway (PROXY), Trace store, Scrub & curate, Judges & evals, RL envs, Synthetic data, SFT · DPO · RL, LoRA adapters, Candidate / GATE / Promote, Improvement Policy, evaluation ladder, cost per verified task, 90-day Optimization Assessment, and model names (GLM-5, DeepSeek V4 Pro, Kimi K2, GPT-5.5, Opus 4.8, GPT-5.6 Sol, Fable 5, Gemma 3 4B, Claude Sonnet 3.7, GPT-4o).

**Definitions.**
- "Own Your Intelligence." with "Your AI runs in your own environment and keeps getting smarter on your own data." (title).
- "Akka watches the work that your agents do, routes each task to the model that fits it best, trains specialized models on your own data, and serves them. The loop runs continuously." (`#ts2`).
- The page has no sentence of the form "Akka Optimize is …". The sentence "Akka Optimize routes traffic to the best open-weight model and trains smaller ones on your data." appears only in the shared slide and the meta description.

**Proof points.** `#ts1`: Google DeepMind Gemmaverse case study for a "23M-subscriber telco" (Gemma 3 4B tuned 0.80, Claude Sonnet 3.7 0.77, GPT-4o 0.76); "Enterprise RAG" (RL-tuned 8B 51%, GPT-4o 29%, tie 20%); "up to 12× lower inference cost". `#ts4`: "4–12B" base, "~50MB adapter", quality "0.87" to "0.89" at "21% tokens". `#eco`: "$60.0M" baseline (2,000 developers × $2,500 per developer-month, assumed), "$48.8M saved · 81%", "crossover ≈ 8 days", "$0.0152 → $0.0031" per verified task, "−80% · +2 pts quality", "3,900 → 760 tokens / task", "57.9B tokens" per developer per 3 months, "≈ $320K" metered against "$1,300" on subscription. `#ts3`: projected fleet savings "−$89K/mo". `#cog`: illustrative console figures. No customer is named.

**CTAs.** "Start the assessment →" → `/contact-us`. No install chip and no `/install` link.

**Repeated blocks.** Shared slide (`#family`). Observe / Route / Train / Serve also opens the Akka Optimize category on the capabilities page.

---

## Capabilities: akka.io/platform/capabilities

Source: `capabilities/index.html`. Browser title "Akka Agentic AI Platform Capabilities Reference". Meta description: "This reference itemizes the capabilities of the Akka Agentic AI Platform across Akka SDK, Akka Specify, Akka Verify and Akka Optimize." The page has no `<h1>`, no headline sentence and no introduction. The header strip reads "AKKA / Agentic AI Platform Capabilities Reference"; the foot reads "Akka Agentic AI Platform · Audited 2026-07-29".

| # | Category | Items | Words |
|---|---|---|---|
| 1 | Platform runtime | 18 | 106 |
| 2 | Akka Actors | 24 | 170 |
| 3 | Development model | 21 | 127 |
| 4 | Akka console | 13 | 94 |
| 5 | Data & state | 13 | 75 |
| 6 | Agentic AI | 17 | 98 |
| 7 | Model support | 12 | 70 |
| 8 | Inference routing | 31 | 228 |
| 9 | Model serving | 32 | 226 |
| 10 | Akka Optimize | 72 | 471 |
| 11 | Akka Verify | 50 | 323 |
| 12 | Adversarial testing | 18 | 124 |
| 13 | Akka Specify | 31 | 213 |
| 14 | Integration & protocols | 11 | 61 |
| 15 | Deployment & operations | 14 | 71 |
| 16 | Identity & access | 10 | 52 |
| 17 | Security & compliance | 14 | 83 |
| 18 | Observability | 12 | 62 |
| | **Total** | **413 items, 407 distinct names** | **2,654 + 12 header and foot** |

Each item is a bold name and a one-line description. Three solutions have a category of their own. Akka SDK has none; its components sit under "Development model". Six names appear in two categories: Rolling updates, Agent-to-agent (A2A), LoRA adapter serving, Improvement policy, Bring-your-own judge, Environment isolation. Near-duplicates across categories include "Value entity" and "Key-value entity", "In-memory grid" and "In-memory state grid", and "Akka console" as an item under Development model and as its own category.

**Terms.** 73 lexicon terms; 407 distinct item names. Conform verdict (READY_TO_SHIP or NOT_READY), Converge, Governance ledger, Smoke verdicts and Three-verdict scoring appear on no other page. Signed bundles, Controls in force, Verdict drift, Evidence packs, Rulesets and Model registry appear elsewhere only as tour screen titles.

**Definitions.** None. The meta description is the only sentence naming the platform and its solutions.

**Proof points.** "4KB actors", "200M actors per core", "1M-node clusters", "227 regulations and frameworks", "22 commands in your AI harness", "20 tested harnesses", SOC 2 Type II, ISO 27001, GDPR, HIPAA readiness.

**CTAs.** None.

---

## Tour: akka.io/platform/tour

Source: `website/console-tour/index.html` and `tour.js`. Browser title "An Integrated Platform | Akka". Meta description: "Orchestration · Guardrails · Evaluations · Routing · Inference · Training · Streaming".

The page is a screenshot player. Static HTML carries 9 words (the install chip). Script adds a rail of 4 group names and one title per screen. No screen has a caption; the caption element exists and stays hidden. There is no headline, introduction or definition.

| Group | Screens | Screen titles |
|---|---|---|
| Platform | 6 | System overview, Agents, Agent identity and cost, AI explorer, Agent playground, Orchestration |
| Specify | 9 | Spec-driven delivery, Self-documenting systems, Self-explaining code, Exit conditions, Integration tests, Evals, Eval results, Adversarial testing, Red team results |
| Verify | 22 | Risk, Regulation corpus, Controls in force, Controls draft, Signed bundles, Historical conversations, Conversation transcript, Conversation flow map, Traces, API trace, Trace replay, HITL console, HITL action, Changes under review, Halts, HITL quality, Control outcomes and drift, Verdict drift, Control evidence, Online evaluations, Compliance, Evidence packs |
| Optimize | 18 | Spend, Token efficiency, A saving, explained, Use cases, A use case, Budgets, Burn and forecast, Variance explained, Changes, Preview a change, Rollouts, Savings, Cost–quality frontier, Rulesets, Model prices, Model registry, Self-hosted model, Training |

The screen titles total 108 words. The tour's groups are Platform, Specify, Verify and Optimize; Akka SDK is not a group. Screens are not in group order: "Agent playground" (Platform) sits between two Specify screens and "Orchestration" (Platform) sits between Verify screens.

**CTAs.** Install chip only.

---

## Efficiency: akka.io/efficiency (live page)

Source: `website/efficiency.html`, which differs from live in 8 of 9 sections (see the comparison table). Everything below is from the live page. Browser title "Efficiency decides which enterprises scale AI | Akka".

Sections: 9. Words: 1,865 all, 1,865 at rest. Sections over 70 words: 8 (8 at rest).

| # | id | words | at rest | eyebrow | headline (words) | subtitle (words) |
|---|---|---|---|---|---|---|
| 1 | `hero` | 61 | 61 | The Agentic Systems Platform | Efficiency decides which enterprises scale AI. (6) | The cost of intelligence is falling up to 10x a year. Demand rises faster than the price falls, so what limits an enterprise is no longer what intelligence costs. It is what the enterprise spends to run what it builds, and that spend compounds with every system it puts into production. (51) |
| 2 | `s-thesis` | 335 | 335 | The market | The price of intelligence is falling and enterprise AI spend is rising. (12) | — |
| 3 | `(band--panel)` | 219 | 219 | What removes each cost | Akka Specify, Akka Optimize and Akka Verify each remove one named cost. (12) | Akka has one offering, the Akka Agentic AI Platform. The savings come from the definition of an AI system, the runtime, the evidence record and the governance model that the four solutions share. (33) |
| 4 | `(band--hair)` | 117 | 117 | The mechanism | Every capability runs on one runtime. (6) | Akka runs every part of an agentic system in one runtime, and that runtime guarantees resilience and scalability. Agents, memory, orchestration, streaming, endpoints, guardrails, evaluations, training, and inference are properties of the same system. Each one draws on the same compute, and each one is billed once. (47) |
| 5 | `(band--panel)` | 216 | 216 | Agent infrastructure cost | What a per-service agent stack bills you for. (8) | A typical enterprise agentic deployment on a hyperscaler requires separately provisioned and separately metered services. Enterprise Agreements reduce the per-service rate. They do not change the architecture, so the bills still compound with scale. (34) |
| 6 | `(band--hair)` | 169 | 169 | The unit of measure | Cost per verified task. (4) | Cost per token prices consumption. A wrong answer consumes few tokens and still costs the business, because the work it failed to do gets done again downstream. (27) |
| 7 | `(band--panel)` | 182 | 182 | Cost, measured in production | What running it costs. (4) | — |
| 8 | `(band--hair)` | 289 | 289 | Delivery, measured in production | What building it took. (4) | Rework is the cost that does not appear on an invoice. It shows up as time to first production release, as the size of the team needed to get there, and as how often that team can ship afterwards. (39) |
| 9 | `(band--panel)` | 277 | 277 | Questions | Common questions about agent efficiency. (5) | — |

The solution table in band 3 has four rows. The Akka SDK row has an empty "Cost removed" cell; the other rows name Rework (Specify), Token spend (Optimize) and Governance effort (Verify).

**Terms.** 34 lexicon terms. Own vocabulary includes one runtime, shared compute ("billed once"), per-service stack, "8 units of consumption" against "1 unit of consumption", cost per verified task, cost per token, Jevons Paradox, Enterprise Agreements, and the named costs Rework, Token spend, Governance effort.

**Definitions.**
- Platform: "Akka has one offering, the Akka Agentic AI Platform. The savings come from the definition of an AI system, the runtime, the evidence record and the governance model that the four solutions share."
- Platform: "Akka runs every part of an agentic system in one runtime, and that runtime guarantees resilience and scalability."
- SDK (How column): "Agents, memory, orchestration, streaming, and endpoints run on shared compute inside one runtime. Actor-based concurrency and that shared model drop operating costs up to 90%."
- Specify: "Developers and non-developers write plain-language specifications, and every change is verified against them, so code never drifts from spec. Technical and knowledge debt stop accumulating."
- Optimize: "Akka routes each task to the best open-weight model, trains smaller ones on your own data, and promotes them once they hold their grade. You own the models."
- Optimize (FAQ): "Akka Optimize reads evaluated traffic to identify work a smaller model can take, trains it on your own data, proves it against those same evaluations, and only then promotes it."
- Verify: "Risk teams define policies once. The runtime enforces them across every agent, against 227 regulations and frameworks and 1,354 controls."
- Cost per verified task: "the total cost of producing an outcome that passed its evaluations."

**Proof points.**
- Solution table: Fox "from 150,000 cores to 22,000"; Dojo "into production in weeks, built by college graduates"; Swiggy "from 144ms to 71ms at 22% fewer tokens"; Manulife "2,000 developers in 6 countries".
- Market band: the overview's economics block, word for word.
- Per-service band: 8 billing meters; sources AWS Bedrock and AgentCore, Azure AI Foundry, Google Vertex AI; "infrastructure cost reduction of up to 90%".
- Cost band: Fox (22,000 cores, 85% fewer, 40% lower cost per session); Swiggy (144ms to 71ms, 2× faster, 22% fewer tokens, 5,000+ predictions per second); Esdiac (stalled at 5,000 customers, 65% lower infrastructure cost, 10× users); Yields (validation cost down up to 90%, 10× lower model management cost, 20× scale).
- Delivery band: Coho AI (2 months, 60% lower overhead); Trust1Team (3× delivery rate, 40+ projects, 15M invoices a year); Leap Rail (5× faster development, 20× fewer developers); Norwegian Cruise Line (65+ deployments in 12 months, zero rollbacks). Note: "Figures reported by each customer to Akka and not independently published."

**CTAs.** Solution names in the table link to the four solution pages. Eight "Read the story →" links to `/customer-stories/<name>`; the Fox card links to `/customer-stories/tubi`. No install link and no contact link.

**Repeated blocks.** Band 2 repeats the overview's `#economics` block; all 319 eight-word shingles of the overview block occur here.

---

## Cross-page findings

### Every definition found, by subject

Counts below are occurrences in visible text across the eight HTML pages (the tour has none). Metadata (browser titles, meta descriptions) is listed separately.

**Akka and the platform: 9 distinct visible statements, plus 5 in metadata.**

| # | Statement (verbatim) | Where |
|---|---|---|
| P1 | "A platform designed to scale AI efficiently across diverse dev teams, projects, and geographies while lowering token costs and enforcing policies." | Overview `#platform` |
| P2 | "A platform that guarantees resilience and scalability." / "A single system that runs on commodity infrastructure designed to deliver faster AI change velocity while lowering production operation costs." | Overview `#architecture` |
| P3 | "The platform uses smart shared abstractions to make every AI system as efficient as possible." | Shared slide on 5 pages (5 occurrences) |
| P4 | "The platform learns from every build, control check and request." | Overview `#platform` |
| P5 | "Akka has one offering, the Akka Agentic AI Platform. The savings come from the definition of an AI system, the runtime, the evidence record and the governance model that the four solutions share." | Efficiency band 3 |
| P6 | "Akka runs every part of an agentic system in one runtime, and that runtime guarantees resilience and scalability." | Efficiency band 4 |
| P7 | "The Agentic Systems Platform" (eyebrow) | Home, overview, efficiency |
| P8 | "Built as One" / "Platform — A shared AI runtime" | Home console band |
| P9 | "An integrated platform." / "Explore our platform." (shared-slide headline) | 5 pages |
| M1 | "Akka is the Agentic AI Platform for Enterprises" | Home `<title>` |
| M2 | "The Akka Agentic AI Platform guarantees resilience and scalability. The platform uses smart shared abstractions …" | Home meta |
| M3 | "See how the Akka Agentic AI Platform removes four costs." | Overview meta |
| M4 | "This reference itemizes the capabilities of the Akka Agentic AI Platform across Akka SDK, Akka Specify, Akka Verify and Akka Optimize." | Capabilities meta |
| M5 | "An Integrated Platform" | Tour `<title>` |

**Akka SDK: 7 distinct statements.**

| # | Statement (verbatim) | Where |
|---|---|---|
| K1 | "Akka SDK is the component model for building agentic systems. The platform’s runtime guarantees the resilience and scalability of everything built with it." | Shared slide (5 occurrences, 5 pages); SDK meta |
| K2 | "One programming model for agentic systems." | SDK `#s0` |
| K3 | "An SDK that models entire AI systems." | SDK `#s1` |
| K4 | "One programming model. Every component is a clustered microservice, so the infrastructure you would otherwise integrate is already built in." | SDK `#s1` |
| K5 | "Everything an agentic system needs." / "Behavior, state, and endpoints in one model." | SDK `#s6`, SDK `<title>` |
| K6 | "Agents, memory, orchestration, streaming, and endpoints run on shared compute inside one runtime. Actor-based concurrency and that shared model drop operating costs up to 90%." | Efficiency band 3 |
| K7 | "Behavior · State · Endpoints" | SDK `#s0` eyebrow |

The home page and the tour put "Platform" in the slot the other pages give to Akka SDK.

**Akka Specify: 10 distinct statements.**

| # | Statement (verbatim) | Where |
|---|---|---|
| S1 | "Akka Specify is spec-driven development tooling that builds an agentic system from plain-language specifications and checks every change against them." | 8 occurrences on 5 pages: overview ×2, SDK ×2, Specify ×2, Verify, Optimize; Specify meta |
| S2 | "Akka Specify generates the system, audits it against your exit conditions, and blocks drift." | Specify `#spec` |
| S3 | "Software, delivered." | Specify `#spwhat` |
| S4 | "Software that stays free of technical and knowledge debt." | Specify title slide |
| S5 | "Modernize how you build software, and keep it modern." | Specify closing |
| S6 | "Spec-driven AI delivery" | Home console band |
| S7 | "Spec-driven production AI" | Specify `<title>` |
| S8 | "Spec-driven delivery" / "Features specified first." | Tour screen title; capabilities item |
| S9 | "specs · generation · modernization" | Shared slide, overview `#platform` |
| S10 | "Developers and non-developers write plain-language specifications, and every change is verified against them, so code never drifts from spec. Technical and knowledge debt stop accumulating." (cost removed: Rework) | Efficiency band 3 |

**Akka Verify: 8 distinct statements.**

| # | Statement (verbatim) | Where |
|---|---|---|
| V1 | "Akka Verify is runtime-native evaluation, enforcement, evidence and governance for agents built on Akka or elsewhere." | 6 occurrences on 5 pages: Verify ×2, overview, SDK, Specify, Optimize; Verify meta |
| V2 | "Evaluate · Enforce · Govern" / "Evaluate, enforce, and govern agents." | Verify `#s0`, `#s8` |
| V3 | "AI, under control." | Verify `#s0`, `#s8`, `<title>` |
| V4 | "AI governance" | Home console band |
| V5 | "evaluations · guardrails · policies · evidence" | Shared slide, overview `#platform` |
| V6 | "The platform enforces your guardrails and policies at runtime, even for agents not written in Akka." | Overview `#platform` |
| V7 | "Policies and controls are continuously evaluated to tune your risk model so that new AI requires fewer human decisions." | Overview `#platform` |
| V8 | "Risk teams define policies once. The runtime enforces them across every agent, against 227 regulations and frameworks and 1,354 controls." (cost removed: Governance effort) | Efficiency band 3 |

**Akka Optimize: 10 distinct statements.**

| # | Statement (verbatim) | Where |
|---|---|---|
| O1 | "Akka Optimize routes traffic to the best open-weight model and trains smaller ones on your data." | Shared slide (5 occurrences, 5 pages); Optimize meta |
| O2 | "Optimize reads evaluated production traffic to find work a smaller model can take, then trains, proves, and promotes it." | Shared slide, 5 pages |
| O3 | "Own Your Intelligence." / "Your AI runs in your own environment and keeps getting smarter on your own data." | Optimize title slide, closing, `<title>` |
| O4 | "Akka watches the work that your agents do, routes each task to the model that fits it best, trains specialized models on your own data, and serves them." | Optimize `#ts2` |
| O5 | "AI token management" | Home console band |
| O6 | "SLMs · training · grading · routing" | Shared slide, overview `#platform` |
| O7 | "Once there, the platform keeps identifying and training smaller models so your agents cost less to run." | Overview `#platform` |
| O8 | "Akka classifies your AI production traffic to identify better routes and to train smaller, sovereign models." | Overview `#platform` |
| O9 | "Akka routes each task to the best open-weight model, trains smaller ones on your own data, and promotes them once they hold their grade. You own the models." (cost removed: Token spend) | Efficiency band 3 |
| O10 | "Akka Optimize reads evaluated traffic to identify work a smaller model can take, trains it on your own data, proves it against those same evaluations, and only then promotes it." | Efficiency FAQ |

The one-sentence definitions S1, V1, O1 and K1 are consistent wherever they appear; each solution also carries six to nine further statements of what it is.

### The same concept named differently

| Concept | Home | Overview | SDK | Specify | Verify | Optimize | Capabilities | Tour | Efficiency |
|---|---|---|---|---|---|---|---|---|---|
| The product | "THE AGENTIC SYSTEMS PLATFORM"; "Built as One" | "The Agentic Systems Platform"; "Akka"; "Akka Agentic AI Platform"; "An integrated platform"; "A single system" | "The Akka Agentic AI Platform"; "An integrated platform." | "An integrated platform."; "Akka managed" | "The Akka Agentic AI Platform"; "An integrated platform." | "An integrated platform."; "AKKA MANAGED PLANE · SINGLE TENANT · SOVEREIGN" | "Akka Agentic AI Platform" | "An Integrated Platform" (title) | "The Agentic Systems Platform"; "Akka Agentic AI Platform"; "one offering" |
| Build-and-run solution | "Platform — A shared AI runtime" | "Akka SDK"; "Build & Run" | "Akka SDK"; "One programming model"; "component model" | "Akka SDK" (shared slide) | "Akka SDK" (shared slide) | "Akka SDK" (shared slide) | no category; "Development model" | group "Platform" | "Akka SDK" |
| Specify's short label | "Spec-driven AI delivery" | "specs · generation · modernization"; "Define & Govern" | default tab of the components slide | "Software, delivered."; title "Spec-driven production AI" | shared slide | shared slide | "Spec-driven delivery" | "Spec-driven delivery" | cost "Rework" |
| Verify's short label | "AI governance" | "evaluations · guardrails · policies · evidence"; "Define & Govern" | shared slide | shared slide | "Evaluate · Enforce · Govern"; "AI, under control." | shared slide | category "Akka Verify" | group "Verify" | cost "Governance effort" |
| Optimize's short label | "AI token management" | "SLMs · training · grading · routing"; "Models & Compute" | shared slide | shared slide | shared slide | "Own Your Intelligence."; "Observe Route Train Serve" | category "Akka Optimize" | group "Optimize" | cost "Token spend" |
| Shared mechanism | "Built as One"; "A shared AI runtime" | "smart shared abstractions"; "A single system" | "smart shared abstractions" | "smart shared abstractions" | "smart shared abstractions"; "Full coverage on shared compute" | "smart shared abstractions" | — | — | "one runtime"; "shared compute, billed once" |
| Human oversight | "HITL" | "HITL escalations" | "HITL escalations" | "HITL escalations" | "Human"; "Human Escalations"; "Human escalations" | "HITL escalations"; "decisions waiting on a person" | "HITL console"; "Human"; "HITL quality"; "Oversight records" | "HITL console", "HITL action", "HITL quality"; crumb "human" | — |
| Pass/fail criteria | — | "exit conditions"; "auditors"; "golden paths" | "exit conditions" (shared slide) | "exit conditions"; "definition of done"; "what done means"; "checks"; "auditors"; "Eval Matrix" | "exit conditions" (shared slide) | "exit conditions" (shared slide); "GATE"; "quality ≥ baseline" | "Exit conditions"; "Definition of done"; "Conform verdict" | "Exit conditions" | "passed its evaluations" |
| Result of a check | — | — | — | — | "verdict" | "scores"; "grade"; "gate" | "Verdict drift"; "Three-verdict scoring"; "Smoke verdicts"; "Conform verdict" | "Verdict drift"; "Control outcomes and drift" | "hold their grade" |
| Control set | "Controls" | "Policies as reusable controls"; "Policy Records" | — | "prohibitions"; "Risk envelope" | "policies and controls" | "Improvement Policy"; "policy" | "Signed bundles"; "Controls in force"; "Controls draft" | "Signed bundles"; "Controls in force"; "Controls draft" | "227 regulations and frameworks and 1,354 controls" |
| Interaction record | "Traces" | "Tracing Logs"; "Policy Records" | "event journal" | — | "Trace"; "interaction logs"; "event-sourced log" | "Trace store"; "interaction data"; "interaction log"; "audit record" | "Trace store"; "Interaction log"; "Governance ledger"; "Evidence log" | "Traces"; "API trace" | "interaction record" |
| Cost unit | "AI Spend"; "Total Cost" | "cost per verified task" (shared slide) | same | same | same | "cost / verified task"; "Cost per task"; "cost/task"; "$/task" | not named; "Per-run cost budget" | "Spend" | "Cost per verified task"; "Cost per token" |
| Small models | — | "distilled SLMs"; "Your SLMs"; "smaller, sovereign models" | "SLMs" (shared slide) | same | "SLM grading" | "your SLM"; "specialized model"; "adapter"; "Candidate" | "LoRA adapter"; "Self-hosted" | "Self-hosted model" | "smaller open-weight models"; "specialized models" |
| Availability | — | "6×9s"; "99.9999% availability"; "Sub-1 min RTO, zero-byte RPO" | "1 min RTO"; "0b RPO"; "active-active HA" | "UP 99.9999% availability" | — | — | "HA / DR. No single point of failure." | — | — |
| Deployment options | "Sovereignty" | "Akka’s Cloud · Your VPC · Your Kubernetes"; "Dedicated · Day 2 Ops · Business Continuity · Sovereign Cloud" | — | "Ship to the Akka Agentic AI Platform, or keep your own deployment system" | "inside your own trust boundary" | "in-VPC, sovereign, and air-gapped"; "Fireworks" | "In-VPC deploy"; "In-account deploy"; "Air-gapped"; "Sovereign" | — | — |
| Start | "Start Building" → `/install` | "Local sandboxes … are free." → `/install` | "Get started →" → `/install` | "Get started →" → `/install` | "Get started →" → `/install` | none | none | install chip | none |
| Contact | "Request a Demo" → `/get-started/contact` | "Talk to Akka →" → `/contact-us` | — | — | — | "Start the assessment →" → `/contact-us` | — | — | — |
| Payments customer | "Dojo" | — | — | "Britain’s largest payments provider" | — | — | — | — | "Dojo" |
| Streaming customer | "Tubi"; "Tubi CTO" | — | — | — | — | — | — | — | "Fox" (card links to the Tubi story) |

Solution order differs by surface:

| Surface | Order |
|---|---|
| Header and footer | Overview, Specify, Verify, Optimize, SDK |
| Home band and tour groups | Platform, Specify, Verify, Optimize |
| Shared slide grid | Specify, Verify (Define & Govern); SDK (Build & Run); Optimize (Models & Compute) |
| Efficiency table | SDK, Specify, Optimize, Verify |
| Efficiency headline | Specify, Optimize, Verify |
| Capabilities categories | Optimize, Verify, Specify (no SDK category) |
| Capabilities meta | SDK, Specify, Verify, Optimize |

### Repeated blocks

| Block | Pages | Words per copy | Total words | Measured overlap |
|---|---|---|---|---|
| Shared platform slide (`#family`, `#explore` on overview): eyebrow, headline, grid of four solutions, 15 tabbed panels (4 solutions + 11 SDK components) | Overview, SDK, Specify, Verify, Optimize | 855–860 (131–141 at rest) | 4,285 | 99–100% of 8-word shingles shared. Differences: overview headline "Explore our platform."; eyebrow "The Akka Agentic AI Platform" on SDK and Verify only; Verify says "Human" where the others say "HITL". Default panel: Specify on overview, SDK and Optimize; Verify on Specify; Optimize on Verify. |
| Market economics block (Supply / Demand / Constraint, three charts, sources) | Overview `#economics`, efficiency band 2 | 321 / 335 | 656 | 319 of 319 shingles of the overview block occur on efficiency |
| SDK component descriptions (11 components) | SDK `#s2` tabs and the shared slide on 5 pages | 1,130 in `#s2` | — | 418 of 853 shingles shared between `#s2` and the shared slide (49%) |
| Platform architecture diagram (Access Surfaces, Clustering, AI Gateway, Kubernetes operators, Tracing Logs, Agent Memory, Policy Records) | Overview `#architecture`, Specify `#sdlc` Deployment tab | 137 / part of 629 | — | 59 of 131 shingles (45%) |
| Solution grid (role groups, four cards, sublines) | Overview `#platform` and the shared slide | — | — | Shown twice on the overview |
| Specify definition S1 | 5 pages | 20 | 8 occurrences | — |
| Verify definition V1 | 5 pages | 16 | 6 occurrences | — |
| "227 regulations and frameworks" | Overview, SDK, Specify, Verify (×3), Optimize, capabilities, efficiency | — | 9 occurrences on 7 pages | — |
| "cost per verified task" | Shared slide on 5 pages, efficiency (×3) | — | 8 occurrences on 6 pages | — |
| Install chip "In your AI harness: install Akka from akka.ai" | Home band, overview, SDK (×2), Specify, Verify, tour, header, footer | 9 | 7 occurrences in page bodies (6 on content pages, 1 on the tour), plus header and footer on every page | — |
| Closing slide (product eyebrow, tagline headline, install chip, "Get started →") | SDK, Specify, Verify; overview uses the same layout with "Talk to Akka →"; Optimize uses an assessment timeline | 21–25 | — | 30–33% of shingles shared |
| Header and footer | Every page | 124 + 166 | 2,610 across nine pages | Same customer list in both |
| Tour screen table | Home band (breadcrumbs) and tour (titles) | — | 55 screens | Same `tour.js` data |

Overview, SDK and Verify are standalone files with one class vocabulary (`eyebrow`, `shead`, `ssub`, `reveal`). Specify and Optimize are built by the sales-presentation deck builder, with sticky scroll wrappers and per-slide class prefixes (`spec-`, `fact-`, `sdlc-`, `ts1-` … `cog-`). Home is a HubSpot page, capabilities is a reference sheet, the tour is a screenshot player, and efficiency uses the band layout (`band--hair`, `band--panel`) that the repo's guides pages also use.

### First-time visitor path from the home page

1. **Home (11 sections, 325 words).** The page states no sentence about what Akka is. The home page's only sentences with Akka as the subject are a partner quote ("Quite simply, Akka provides the industry’s best way to build agentic AI systems that scale in the enterprise and ensure stability, performance, and outcomes.", section 4) and customer results (John Deere, Tubi). The visible links to the overview are the "Learn More" buttons on three feature cards (section 10, the first after 291 words) and the "Platform Overview" button (section 11, after 318 words). The header menu also lists Overview, behind the menu button. The console band (section 2) links to the tour, which has no definition at all.
2. **Overview.** The first statement of what the product is sits in section 4 of 10 (`#platform`): headline "Akka Agentic AI Platform", subtitle "A platform designed to scale AI efficiently across diverse dev teams, projects, and geographies while lowering token costs and enforcing policies." The visitor reads 393 words first: the title slide (9), the market economics block (321), the scale statistics (59) and the 4-word headline.
3. **Total before the first plain definition:** 318 home words + 393 overview words = **711 words**. The definition is in the 15th section the visitor meets (11 on the home page, 4 on the overview) when the visitor reads the home page and takes the bottom button. A visitor who opens the header menu reaches the definition after 393 words, in the overview's 4th section.
4. **First sentence that names Akka as its subject and says what it is:** "Akka has one offering, the Akka Agentic AI Platform." It is on the efficiency page, band 3 of 9, after 411 words, and that page is linked only from the footer. Neither the home page nor the overview contains a sentence of that form. The browser title of the home page ("Akka is the Agentic AI Platform for Enterprises") is the only other one.
5. **First definition of a solution on the path:** the Specify sentence S1, in the same overview section 4, 57 words after the platform subtitle. Verify, SDK and Optimize get their one-sentence definitions in section 9 (`#explore`), behind tabs; at rest that slide shows only the Specify panel.

### Words a visitor meets reading every product page end to end

| Scope | Words |
|---|---|
| All nine pages, every tab and panel opened (home 325, overview 1,944, SDK 2,313, Specify 2,023, Verify 1,700, Optimize 2,677, capabilities 2,666, tour 121, efficiency 1,865) | **15,634** |
| The same, at rest (no tabs clicked; tour counted as 15 words for one screen) | 10,076 |
| The seven `/platform/*` pages only, every panel opened | 13,444 |
| All nine pages with the shared slide counted once and the economics block counted once | 11,888 |
| Header and footer, if read on every page | 2,610 more |

The shared platform slide accounts for 4,285 of the 15,634 words (27%). Four of its five copies repeat what the visitor has already met.

### Numbers and names that disagree between or within pages

- Specify `#sdlc` says "catalog of 1,200 exit conditions"; the 18 category counts on the same tab sum to 1,210.
- The overview meta description says the platform "removes four costs". Efficiency names three costs (Rework, Token spend, Governance effort); its Akka SDK row has an empty "Cost removed" cell, and its lede refers to "the four solutions".
- Dojo is named on the home page and on efficiency and is described as "Britain’s largest payments provider" on Specify.
- The efficiency card labelled "Fox · Streaming" links to `/customer-stories/tubi`; the home page and navigation name Tubi.
- Human oversight is "HITL" on six pages and "Human" on Verify, including Verify's copy of the shared slide.
- RTO is "Sub-1 min" on the overview and "1 min" on the SDK page. Availability is "6×9s" and "99.9999%" on the overview and "UP 99.9999%" on Specify.
- Specify's short label is "Spec-driven AI delivery" (home), "Spec-driven production AI" (browser title) and "Spec-driven delivery" (tour, capabilities).
- Optimize is the only solution page without the install chip or a `/install` link.
- Three home banners send the image and the "Learn More" button to different URLs.
- Contact CTAs point to `/contact-us` everywhere except the home page's "Request a Demo" (`/get-started/contact`).
- The header logo links to `/old`, which redirects to `/`.
- Heading structure: Specify has three `<h1>` elements, capabilities has none, the tour's `<h1>` is empty until script fills it.

### Observations against standing rules

The rules are in `CLAUDE.md`, the house-voice skill and project memory.

- One definition per solution: each solution has one stable sentence (S1, V1, O1, K1) and six to nine further statements of what it is (tables above).
- The SDK carries a cost claim on efficiency: "Actor-based concurrency and that shared model drop operating costs up to 90%."
- "Akka’s cloud" / "Akka’s Cloud" appears four times on the overview (`#architecture`, `#deploy`).
- The home page and the tour present the build-and-run solution as "Platform", so the four solutions appear there as Platform, Specify, Verify, Optimize.

---

## Appendix: lexicon terms per page

- **home**: 26 terms in the page's own sections.
  - Own sections: The Agentic Systems Platform; Built as One; one runtime / shared AI runtime; AI harness; install Akka from akka.ai; model routing; inference; traces / tracing; sovereign (cloud / plane / models); Akka Specify; Akka Verify; Akka Optimize; agents (component); workflows; spec-driven development / delivery; specifications / specs; software factory / factories; evaluations / evals; guardrails; controls; governance; sanitizers; HITL; red teaming / adversarial testing; training; token spend / token management / token efficiency.
- **overview**: 62 terms in the page's own sections, plus 11 found only in the shared platform slide.
  - Own sections: Akka Agentic AI Platform; The Agentic Systems Platform; integrated platform; golden paths; Define & Govern / Build & Run / Models & Compute; Akka console; Akka Access Surfaces; Akka CLI; AI harness; install Akka from akka.ai; Akka Clustering / clustering; actor-based concurrency / actors; durable execution; event sourcing / event journal; split-brain resolution; brokerless messaging; in-memory sharded data / sharding; streaming & backpressure; scale-to-zero; active-active HA/DR; AI Gateway; model routing; inference; agent / session memory; Policy Records; traces / tracing; Resilience & Scalability Operators; sovereign (cloud / plane / models); deployment packages (Dedicated, Day 2 Ops, Business Continuity, Sovereign Cloud); 24/7 SRE; Resilience Tester; Akka SDK; Akka Specify; Akka Verify; Akka Optimize; agents (component); autonomous agents; workflows; event sourced entities; key value entities; views; HTTP / gRPC / MCP endpoints; timed actions / timers; consumers; spec-driven development / delivery; specifications / specs; exit conditions; auditors; drift; Greenfield / Modernization; evaluations / evals; guardrails; policies; controls; evidence (record / packs); governance; replay & counterfactual; OpenTelemetry; grading / graders / judges; SLMs / smaller models; training; Observe / Route / Train / Serve loop.
  - Shared slide only: smart shared abstractions; component model / programming model; function tools; technical and knowledge debt; sanitizers; HITL; regulation corpus (227 regulations); runtime-native; open-weight models; specialized models; cost per verified task.
- **sdk**: 38 terms in the page's own sections, plus 23 found only in the shared platform slide.
  - Own sections: Akka CLI; Akka MCP server; Akka plugin; AI harness; install Akka from akka.ai; Akka Clustering / clustering; actor-based concurrency / actors; durable execution; event sourcing / event journal; split-brain resolution; in-memory sharded data / sharding; streaming & backpressure; scale-to-zero; active-active HA/DR; model routing; agent / session memory; Akka SDK; Akka Specify; Akka Verify; component model / programming model; agents (component); autonomous agents; workflows; event sourced entities; key value entities; views; HTTP / gRPC / MCP endpoints; timed actions / timers; consumers; component client; function tools; spec-driven development / delivery; specifications / specs; definition of done; policies; controls; replay & counterfactual; specialized models.
  - Shared slide only: Akka Agentic AI Platform; integrated platform; smart shared abstractions; Define & Govern / Build & Run / Models & Compute; Akka Optimize; exit conditions; auditors; drift; technical and knowledge debt; Greenfield / Modernization; evaluations / evals; guardrails; evidence (record / packs); governance; sanitizers; HITL; regulation corpus (227 regulations); runtime-native; grading / graders / judges; open-weight models; SLMs / smaller models; training; cost per verified task.
- **specify**: 54 terms in the page's own sections, plus 21 found only in the shared platform slide.
  - Own sections: Akka Agentic AI Platform; Akka console; Akka Access Surfaces; Akka CLI; Akka plugin; AI harness; install Akka from akka.ai; Akka Clustering / clustering; actor-based concurrency / actors; durable execution; event sourcing / event journal; split-brain resolution; brokerless messaging; in-memory sharded data / sharding; streaming & backpressure; active-active HA/DR; AI Gateway; model routing; inference; agent / session memory; Policy Records; traces / tracing; Resilience & Scalability Operators; Akka Specify; Akka Verify; Akka Optimize; agents (component); workflows; views; spec-driven development / delivery; specifications / specs; exit conditions; auditors; drift; technical and knowledge debt; Dev Spec; Eval Matrix; risk / operational envelope; Improvement Policy; feedback bus / feedback sync; Greenfield / Modernization; verified parity; software factory / factories; definition of done; prohibitions; evaluations / evals; guardrails; policies; controls; evidence (record / packs); governance; SLMs / smaller models; training; budgets.
  - Shared slide only: integrated platform; smart shared abstractions; Define & Govern / Build & Run / Models & Compute; Akka SDK; component model / programming model; autonomous agents; event sourced entities; key value entities; HTTP / gRPC / MCP endpoints; timed actions / timers; consumers; function tools; sanitizers; HITL; regulation corpus (227 regulations); runtime-native; replay & counterfactual; grading / graders / judges; open-weight models; specialized models; cost per verified task.
- **verify**: 33 terms in the page's own sections, plus 28 found only in the shared platform slide.
  - Own sections: shared compute; AI harness; install Akka from akka.ai; actor-based concurrency / actors; event sourcing / event journal; agent / session memory; traces / tracing; Akka Verify; Akka Optimize; agents (component); auditors; evaluations / evals; guardrails; policies; controls; evidence (record / packs); governance; sanitizers; Human (capability name); halts; verdicts; regulation corpus (227 regulations); risk profile / risk survey; tamper-evident audit trail; runtime-native; replay & counterfactual; OpenTelemetry; grading / graders / judges; provenance / fidelity / actuation / meta-audit; SLMs / smaller models; Observe / Route / Train / Serve loop; token spend / token management / token efficiency; interaction log / record.
  - Shared slide only: Akka Agentic AI Platform; integrated platform; smart shared abstractions; Define & Govern / Build & Run / Models & Compute; Akka Clustering / clustering; model routing; Akka SDK; Akka Specify; component model / programming model; autonomous agents; workflows; event sourced entities; key value entities; views; HTTP / gRPC / MCP endpoints; timed actions / timers; consumers; function tools; spec-driven development / delivery; specifications / specs; exit conditions; drift; technical and knowledge debt; Greenfield / Modernization; open-weight models; specialized models; training; cost per verified task.
- **optimize**: 39 terms in the page's own sections, plus 31 found only in the shared platform slide.
  - Own sections: Akka Agentic AI Platform; Akka console; AI harness; AI Gateway; model routing; inference; traces / tracing; sovereign (cloud / plane / models); Akka Optimize; agents (component); views; drift; Improvement Policy; evaluations / evals; policies; controls; governance; tamper-evident audit trail; grading / graders / judges; Own Your Intelligence; open-weight models; SLMs / smaller models; specialized models; training; Observe / Route / Train / Serve loop; frontier fallback; targeting engine; model leverage; data sovereignty; cost governance; cost per verified task; LoRA adapters; canary / shadow / promotion; evaluation ladder; 90-day Optimization Assessment; token spend / token management / token efficiency; budgets; reinforcement learning; interaction log / record.
  - Shared slide only: integrated platform; smart shared abstractions; Define & Govern / Build & Run / Models & Compute; Akka Clustering / clustering; event sourcing / event journal; agent / session memory; Akka SDK; Akka Specify; Akka Verify; component model / programming model; autonomous agents; workflows; event sourced entities; key value entities; HTTP / gRPC / MCP endpoints; timed actions / timers; consumers; function tools; spec-driven development / delivery; specifications / specs; exit conditions; auditors; technical and knowledge debt; Greenfield / Modernization; guardrails; evidence (record / packs); sanitizers; HITL; regulation corpus (227 regulations); runtime-native; replay & counterfactual.
- **capabilities**: 73 terms in the page's own sections.
  - Own sections: Akka console; Akka CLI; Akka plugin; AI harness; Akka Clustering / clustering; actor-based concurrency / actors; durable execution; event sourcing / event journal; split-brain resolution; brokerless messaging; in-memory sharded data / sharding; streaming & backpressure; active-active HA/DR; AI Gateway; model routing; inference; agent / session memory; Policy Records; traces / tracing; sovereign (cloud / plane / models); Akka Specify; Akka Verify; Akka Optimize; agents (component); workflows; event sourced entities; key value entities; views; HTTP / gRPC / MCP endpoints; timed actions / timers; consumers; spec-driven development / delivery; specifications / specs; exit conditions; auditors; drift; Dev Spec; Eval Matrix; risk / operational envelope; Improvement Policy; definition of done; Conform verdict / Converge / Inspect; evaluations / evals; guardrails; policies; controls; evidence (record / packs); governance; sanitizers; HITL; halts; verdicts; signed bundles / signed controls; regulation corpus (227 regulations); risk profile / risk survey; tamper-evident audit trail; red teaming / adversarial testing; replay & counterfactual; OpenTelemetry; grading / graders / judges; open-weight models; specialized models; training; Observe / Route / Train / Serve loop; frontier fallback; targeting engine; LoRA adapters; canary / shadow / promotion; 90-day Optimization Assessment; token spend / token management / token efficiency; budgets; reinforcement learning; interaction log / record.
- **efficiency**: 34 terms in the page's own sections.
  - Own sections: Akka Agentic AI Platform; The Agentic Systems Platform; one runtime / shared AI runtime; shared compute; four solutions; actor-based concurrency / actors; scale-to-zero; model routing; inference; traces / tracing; Akka SDK; Akka Specify; Akka Verify; Akka Optimize; agents (component); workflows; specifications / specs; drift; technical and knowledge debt; evaluations / evals; guardrails; policies; controls; evidence (record / packs); governance; regulation corpus (227 regulations); grading / graders / judges; open-weight models; SLMs / smaller models; specialized models; training; cost per verified task; token spend / token management / token efficiency; interaction log / record.

## Appendix: term presence matrix

`O` = in the page's own sections; `f` = only inside the shared platform slide; `.` = absent.

```
page          own  +family-only  total
home            26            0     26
overview        62           11     73
sdk             38           23     61
specify         54           21     75
verify          33           28     61
optimize        39           31     70
capabilities    73            0     73
efficiency      34            0     34

term presence (O = page's own sections, f = only in shared #family slide)
term                                                home over sdk  spec veri opti capa effi  pages
platform:Akka Agentic AI Platform                   .    O    f    O    f    O    .    O     6
platform:The Agentic Systems Platform               O    O    .    .    .    .    .    O     3
platform:Built as One                               O    .    .    .    .    .    .    .     1
platform:integrated platform                        .    O    f    f    f    f    .    .     5
platform:smart shared abstractions                  .    f    f    f    f    f    .    .     5
platform:one runtime / shared AI runtime            O    .    .    .    .    .    .    O     2
platform:shared compute                             .    .    .    .    O    .    .    O     2
platform:golden paths                               .    O    .    .    .    .    .    .     1
platform:four solutions                             .    .    .    .    .    .    .    O     1
platform:Define & Govern / Build & Run / Models & C .    O    f    f    f    f    .    .     5
platform:Akka console                               .    O    .    O    .    O    O    .     4
platform:Akka Access Surfaces                       .    O    .    O    .    .    .    .     2
platform:Akka CLI                                   .    O    O    O    .    .    O    .     4
platform:Akka MCP server                            .    .    O    .    .    .    .    .     1
platform:Akka plugin                                .    .    O    O    .    .    O    .     3
platform:AI harness                                 O    O    O    O    O    O    O    .     7
platform:install Akka from akka.ai                  O    O    O    O    O    .    .    .     5
runtime:Akka Clustering / clustering                .    O    O    O    f    f    O    .     6
runtime:actor-based concurrency / actors            .    O    O    O    O    .    O    O     6
runtime:durable execution                           .    O    O    O    .    .    O    .     4
runtime:event sourcing / event journal              .    O    O    O    O    f    O    .     6
runtime:split-brain resolution                      .    O    O    O    .    .    O    .     4
runtime:brokerless messaging                        .    O    .    O    .    .    O    .     3
runtime:in-memory sharded data / sharding           .    O    O    O    .    .    O    .     4
runtime:streaming & backpressure                    .    O    O    O    .    .    O    .     4
runtime:scale-to-zero                               .    O    O    .    .    .    .    O     3
runtime:active-active HA/DR                         .    O    O    O    .    .    O    .     4
runtime:AI Gateway                                  .    O    .    O    .    O    O    .     4
runtime:model routing                               O    O    O    O    f    O    O    O     8
runtime:inference                                   O    O    .    O    .    O    O    O     6
runtime:agent / session memory                      .    O    O    O    O    f    O    .     6
runtime:Policy Records                              .    O    .    O    .    .    O    .     3
runtime:traces / tracing                            O    O    .    O    O    O    O    O     7
runtime:Resilience & Scalability Operators          .    O    .    O    .    .    .    .     2
runtime:sovereign (cloud / plane / models)          O    O    .    .    .    O    O    .     4
runtime:deployment packages (Dedicated, Day 2 Ops,  .    O    .    .    .    .    .    .     1
runtime:24/7 SRE                                    .    O    .    .    .    .    .    .     1
runtime:Resilience Tester                           .    O    .    .    .    .    .    .     1
solution:Akka SDK                                   .    O    O    f    f    f    .    O     6
solution:Akka Specify                               O    O    O    O    f    f    O    O     8
solution:Akka Verify                                O    O    O    O    O    f    O    O     8
solution:Akka Optimize                              O    O    f    O    O    O    O    O     8
sdk:component model / programming model             .    f    O    f    f    f    .    .     5
sdk:agents (component)                              O    O    O    O    O    O    O    O     8
sdk:autonomous agents                               .    O    O    f    f    f    .    .     5
sdk:workflows                                       O    O    O    O    f    f    O    O     8
sdk:event sourced entities                          .    O    O    f    f    f    O    .     6
sdk:key value entities                              .    O    O    f    f    f    O    .     6
sdk:views                                           .    O    O    O    f    O    O    .     6
sdk:HTTP / gRPC / MCP endpoints                     .    O    O    f    f    f    O    .     6
sdk:timed actions / timers                          .    O    O    f    f    f    O    .     6
sdk:consumers                                       .    O    O    f    f    f    O    .     6
sdk:component client                                .    .    O    .    .    .    .    .     1
sdk:function tools                                  .    f    O    f    f    f    .    .     5
specify:spec-driven development / delivery          O    O    O    O    f    f    O    .     7
specify:specifications / specs                      O    O    O    O    f    f    O    O     8
specify:exit conditions                             .    O    f    O    f    f    O    .     6
specify:auditors                                    .    O    f    O    O    f    O    .     6
specify:drift                                       .    O    f    O    f    O    O    O     7
specify:technical and knowledge debt                .    f    f    O    f    f    .    O     6
specify:Dev Spec                                    .    .    .    O    .    .    O    .     2
specify:Eval Matrix                                 .    .    .    O    .    .    O    .     2
specify:risk / operational envelope                 .    .    .    O    .    .    O    .     2
specify:Improvement Policy                          .    .    .    O    .    O    O    .     3
specify:feedback bus / feedback sync                .    .    .    O    .    .    .    .     1
specify:Greenfield / Modernization                  .    O    f    O    f    f    .    .     5
specify:verified parity                             .    .    .    O    .    .    .    .     1
specify:software factory / factories                O    .    .    O    .    .    .    .     2
specify:definition of done                          .    .    O    O    .    .    O    .     3
specify:prohibitions                                .    .    .    O    .    .    .    .     1
specify:Conform verdict / Converge / Inspect        .    .    .    .    .    .    O    .     1
verify:evaluations / evals                          O    O    f    O    O    O    O    O     8
verify:guardrails                                   O    O    f    O    O    f    O    O     8
verify:policies                                     .    O    O    O    O    O    O    O     7
verify:controls                                     O    O    O    O    O    O    O    O     8
verify:evidence (record / packs)                    .    O    f    O    O    f    O    O     7
verify:governance                                   O    O    f    O    O    O    O    O     8
verify:sanitizers                                   O    f    f    f    O    f    O    .     7
verify:HITL                                         O    f    f    f    .    f    O    .     6
verify:Human (capability name)                      .    .    .    .    O    .    .    .     1
verify:halts                                        .    .    .    .    O    .    O    .     2
verify:verdicts                                     .    .    .    .    O    .    O    .     2
verify:signed bundles / signed controls             .    .    .    .    .    .    O    .     1
verify:regulation corpus (227 regulations)          .    f    f    f    O    f    O    O     7
verify:risk profile / risk survey                   .    .    .    .    O    .    O    .     2
verify:tamper-evident audit trail                   .    .    .    .    O    O    O    .     3
verify:runtime-native                               .    f    f    f    O    f    .    .     5
verify:red teaming / adversarial testing            O    .    .    .    .    .    O    .     2
verify:replay & counterfactual                      .    O    O    f    O    f    O    .     6
verify:OpenTelemetry                                .    O    .    .    O    .    O    .     3
verify:grading / graders / judges                   .    O    f    f    O    O    O    O     7
verify:provenance / fidelity / actuation / meta-aud .    .    .    .    O    .    .    .     1
optimize:Own Your Intelligence                      .    .    .    .    .    O    .    .     1
optimize:open-weight models                         .    f    f    f    f    O    O    O     7
optimize:SLMs / smaller models                      .    O    f    O    O    O    .    O     6
optimize:specialized models                         .    f    O    f    f    O    O    O     7
optimize:training                                   O    O    f    O    f    O    O    O     8
optimize:Observe / Route / Train / Serve loop       .    O    .    .    O    O    O    .     4
optimize:frontier fallback                          .    .    .    .    .    O    O    .     2
optimize:targeting engine                           .    .    .    .    .    O    O    .     2
optimize:model leverage                             .    .    .    .    .    O    .    .     1
optimize:data sovereignty                           .    .    .    .    .    O    .    .     1
optimize:cost governance                            .    .    .    .    .    O    .    .     1
optimize:cost per verified task                     .    f    f    f    f    O    .    O     6
optimize:LoRA adapters                              .    .    .    .    .    O    O    .     2
optimize:canary / shadow / promotion                .    .    .    .    .    O    O    .     2
optimize:evaluation ladder                          .    .    .    .    .    O    .    .     1
optimize:90-day Optimization Assessment             .    .    .    .    .    O    O    .     2
optimize:token spend / token management / token eff O    .    .    .    O    O    O    O     5
optimize:budgets                                    .    .    .    O    .    O    O    .     3
optimize:reinforcement learning                     .    .    .    .    .    O    O    .     2
optimize:interaction log / record                   .    .    .    .    O    O    O    O     4
```
