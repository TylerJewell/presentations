# Target-state run costs and model prices: research notes

Compiled 2026-11-25. Each row names what the figure covers. Classes: PUBLIC (government, arXiv, or a provider's own pricing or engineering page), VENDOR-NAMED (vendor case study that names the customer), VENDOR (vendor case study, customer anonymous or the vendor's own work), SECONDARY (seen only in a search excerpt or a press report, not fetched or not verified).

Fetch note: quotes marked "(fetch summary)" came through a summarising fetch and should be checked against the page before publication. Verbatim quotes are marked "(verbatim)".

## 1. Claims table: run costs after a move off a mainframe or legacy platform

| # | Claim | Figure and unit | What it covers | Source URL | Date | Class | Exact quote |
|---|---|---|---|---|---|---|---|
| 1 | Federal audit of legacy-modernisation savings (not mainframe-specific) | 2 of 6 completed projects that expected savings met or were on track; 4 did not | GAO review of the Technology Modernization Fund, all agencies. Savings measured against expectation | https://www.gao.gov/products/gao-26-107737 | 2026-07-23 | PUBLIC | "Of the six completed TMF projects that expected cost savings, two met or were on track to meet their expected savings" and "four did not meet or were not on track to meet their savings." (verbatim). Title: "Small Savings Achieved So Far, but Substantial Future Savings Expected" |
| 2 | State agency mainframe shutdown | $25,500/month (2016) to $350/month (2019) for the unit's mainframe costs | Missouri DOLIR mainframe housing unit's electronic files and applications. Reported costs, not an audit | https://labor.mo.gov/news/press-releases/mainframe-decommissioning-saves-state-missouri-thousands-dollars | 2019-10-04 | PUBLIC | "from $25,500 a month in 2016 to $350 a month in 2019" (fetch summary) |
| 3 | Same release: annual saving | almost $302,000 per year | Projected. The release says the mainframe "will cost approximately $4,200 a year" after completion | same URL | 2019-10-04 | PUBLIC | "This is a cost savings of almost $302,000 annually." (verbatim) |
| 4 | State data-centre exit cost | Budget over $30 million; "more than 50% cost reduction" against that budget | Utah DTS data-centre exit (project cost, not run cost). Achieved per the article | https://govops.utah.gov/mission-possible-how-utahs-it-team-completed-an-impossible-data-center-exit | 2025-09-12 (article); completion announced 2022-06-16 | PUBLIC | "Originally budgeted at over $30 million, the project was completed with a more than 50% cost reduction." (fetch summary) |
| 5 | State mainframe-as-a-service move, annual saving | More than $4.5 million per year | Washington WaTech MFaaS move. Projected | https://watech.wa.gov/node/941 | 2020-09-02 | PUBLIC | "This will represent more than $4.5 million in annual savings for the state" (fetch summary). Future tense; a forecast |
| 6 | State mainframe software and operations via vendor, annual saving | 20%, approximately $1.8 million per year | State of Kansas IBM mainframe, multiple agencies. Timing and measurement not stated | https://ensono.com/case-studies/ensono-saves-state-kansas-18-million-annually-and-more | undated (footer 2024) | VENDOR-NAMED | "Ensono is helping the state realize annual savings of 20%, or approximately $1.8 million per year." (fetch summary) |
| 7 | Federal agency, one application moved off mainframe | About $1.25 million per year | One application: 1M lines of code, 100GB, 12 interdependent applications. Basis: reduction in MIPS. Agency not named; no before/after dollar figures | https://www.boozallen.com/insights/data-optimization/phased-approach-to-the-cloud-beyond-the-mainframe.html | undated | VENDOR | "The agency is saving about $1.25 million annually by moving the application off their mainframe" (fetch summary). Same page: "Application response times have risen to 50%" |
| 8 | State COBOL system to cloud, duration | 18 months to complete | Utah Office of Recovery Services, one 25-year-old COBOL system with more than 100 surrounding systems. No run-cost figures given. Customer named | https://www2.deloitte.com/us/en/insights/focus/tech-trends/2024/legacy-modernization-mainframe-case-study.html | 2023-10-04 | VENDOR-NAMED | "ORS was able to complete the project in 18 months." (fetch summary). Also: "The cloud-based system is vastly more economical to maintain than its predecessor." (fetch summary) |
| 9 | Hospital, mainframe to cloud | 95% projected cost saving | Large US hospital; typical mainframe cost about $1 million. Projected | Deloitte case study (search excerpt, not fetched): https://www.deloitte.com/content/dam/assets-shared/docs/services/consulting/2024/large-us-hospital-cloud-case-study.pdf | 2024 (file path) | VENDOR | Search excerpt only: "95% projected cost savings". Not fetched; do not use without checking |
| 10 | Insurer, mainframe to cloud | 40% operating-cost reduction; migration in 8 months | Insurer, not named. Vendor-reported | https://dxc.com/us/en/insights/customer-stories/insurer-grows-services-and-profitability-moving-from-mainframe-to-dxc-insurance-platform-on-aws | undated | VENDOR | Search excerpt only: "the insurer cut operating costs by 40 percent" and "completed the complex migration to the cloud in just 8 months". Not fetched |
| 11 | Replatform to Azure, annual run cost | $2.8M to $1.2M per year (about 57%) | 12 million lines of legacy code, 16 months. Customer not named in the excerpt | https://hexaware.com/case-study/replatforming-legacy-mainframe-applications-to-azure-cloud | undated | VENDOR | Search excerpt only. Not fetched |
| 12 | Rehost to Azure with decommissioning, annual TCO | 60% annual TCO saving | Client not named. Vendor-reported | https://www.infosys.com/services/cloud-cobalt/case-studies/cloud-native.html (search index only) | undated | VENDOR | Search excerpt only: "60% annual savings in annual total cost of ownership (TCO) with mainframe decommissioning". Not fetched |
| 13 | Credit union or bank, operational IT cost | More than 80% of operational IT cost saved (self-reported) | Laboral Kutxa, counting licence, maintenance and support. Years not stated | https://www.opentext.com/customers/laboral-kutxa | undated | VENDOR-NAMED | Fetch failed (HTTP 490). Search excerpt only: "moving away from the mainframe has saved us over 80 percent of our operational IT costs". Unverified |
| 14 | European bank, decommissioning a site and ending a third-party maintenance contract | EUR 5 million per year | Dutch multinational; iSeries systems. Customer not named | https://www.infosys.com/services/application-modernization/case-studies/mainframe-modernization/dutch-multinational-bank-legacy-systems.html (search index only) | undated | VENDOR | Search excerpt only. Not fetched |
| 15 | Large US bank, annualised savings after mainframe exit | About $45 million per year (claimed) | Citizens Financial. The figure appears in the search excerpt of American Banker but the fetched article did not contain it. Not verified; not used in ranges | https://www.americanbanker.com/news/citizen-financials-michael-ruttledge-is-43-on-the-most-innovative-people-in-finance-ranking | 2026-06-01 | SECONDARY | Fetched text: "Forty years later, as CIO of Citizens Financial, he's about to unplug the last one." and "The bank says it's the first of its super-regional peers to move entirely to the cloud." No savings figure in fetched text. The bank's filing was not located |
| 16 | Vendor claim, mainframe processing cost cut by offloading | 90% cut; "saves over $1 million a year" | One global bank; vendor is the supplier | https://www.ververica.com/blog/global-bank-achieves-90-cost-savings-with-mainframe-offloading | undated | VENDOR | Search excerpt only. Not fetched |
| 17 | AWS one-year milestone for transformation tool | "1.6 million hours saved" across 4.5 billion lines | Aggregate across customers; vendor. No method stated on the fetched part | https://aws.amazon.com/blogs/migration-and-modernization/aws-transform-one-year-milestone/ | undated (about one year after launch) | VENDOR | "One year. 4.5 billion lines of code. 1.6 million hours saved." (fetch summary, page headline) |
| 18 | Vendor: Amazon internal Java upgrades | About 4,500 developer-years | Amazon internal upgrades. Found only on a third-party reproduction of an executive post. Not verified | https://belfius.be/retail/nl/ext-linkedin-jassy-post-nl (third-party copy) | undated | SECONDARY | Not used in ranges; primary post not located |

### Mainframe-specific evidence on timing of decommissioning and savings

| Claim | Figure | Source URL | Date | Class | Note |
|---|---|---|---|---|---|
| Utah ORS migration completed | 18 months | Row 8 | 2023-10-04 | VENDOR-NAMED | Migration duration, not the decommissioning date |
| DXC insurer migration completed | 8 months | Row 10 | undated | VENDOR | Excerpt only |
| Hexaware replatform | 16 months | Row 11 | undated | VENDOR | Excerpt only |
| Washington MFaaS | Forecast; move in December per the 2020 article | https://watech.wa.gov/node/941 | 2020-09-02 | PUBLIC | "Ensono has taken over operations of the Olympia mainframe and will move the state's enterprise workloads to its Omaha, Nebraska data center in December" (fetch summary). No decommissioning date stated |
| Missouri monthly cost trend | Monthly cost fell from $25,500 (2016) to $350 (2019) | Row 2 | 2019-10-04 | PUBLIC | A three-year span; the release does not say which month the mainframe was switched off |

Where a source says whether savings came after decommissioning: none of the sources above states that the savings arrived only after decommissioning. Row 2 is the only one that ties a saving to shutting the unit's mainframe off. The GAO finding (row 1) is that realised savings lagged expectations for most federal projects.

### Migration of tools for AI-assisted code changes

| # | Claim | Figure and unit | What it covers | Source URL | Date | Class | Exact quote |
|---|---|---|---|---|---|---|---|
| A1 | Google, LLM-assisted migrations, 12 months | 39 migrations, 595 code changes, 93,574 edits; 74.45% of changes and 69.46% of edits LLM-generated | Three developers, 39 migrations, Google internal | https://arxiv.org/abs/2504.09691 | 2025-04-13 (submitted) | PUBLIC | "Our case study on 39 distinct migrations undertaken by three developers over twelve months" (verbatim); "a total of 595 code changes with 93,574 edits have been submitted" (verbatim); "where 74.45% of the code changes and 69.46% of the edits were generated by the LLM" (verbatim) |
| A2 | Google, time saving on migrations | Estimated 50% reduction in total time vs earlier manual migrations | Same paper. Estimated by developers, not measured end to end | https://arxiv.org/abs/2504.09691 | 2025-04-13 | PUBLIC | "estimated a 50% reduction on the total time spent on the migration compared to earlier manual migrations" (verbatim) |
| A3 | Google, success criterion | At least 50% time saving end to end | Experience report; defines success this way | https://arxiv.org/abs/2501.06972 | 2025-01 | PUBLIC | Search excerpt only, not fetched. Sentence: "defines success as AI saving at least 50% of the time for the end-to-end work" |
| A4 | Airbnb, test-file migration | Nearly 3.5K test files; 6 weeks; 1.5 years estimated by hand | Enzyme to React Testing Library migration | https://airbnb.tech/?p=366 (Accelerating Large-Scale Test Migration with LLMs) | Page has no date; InfoQ reports it 2025-03 (SECONDARY date) | PUBLIC | "updating nearly 3.5K React component test files from Enzyme to use React Testing Library (RTL) instead." (verbatim); "we finished the entire migration in just 6 weeks." (verbatim); "We'd originally estimated this would take 1.5 years of engineering time to do by hand" (verbatim); "we successfully migrated 75% of our target files in just four hours" (verbatim); "retry steps multiple times until they passed or we reached a limit." (verbatim) |
| A5 | Anthropic, Bun port (Zig to Rust) | 5.9 billion uncached input tokens; 690 million output tokens; about $165,000 at API pricing | One project; a published estimate. Method: "at API pricing" | https://claude.com/blog/ai-code-migration | 2026-07-16 | VENDOR | "consumed 5.9 billion uncached input tokens and 690 million output tokens" (verbatim); "around $165,000 at API pricing" (verbatim). The post does not explain how most figures were measured |
| A6 | Anthropic, cost framing for large migrations | "$3 to $4 million in engineering resources over the course of a four year project" (prior cost) | Comparison figure. No source or method given | https://claude.com/blog/ai-code-migration | 2026-07-16 | VENDOR | "no longer cost $3 to $4 million in engineering resources over the course of a four year project" (verbatim). Use only with attribution to the post |
| A7 | Academic study, ERP features migrated by an LLM | Low-complexity features about 1.47M tokens (about $1.66); high-complexity about 9.09M tokens (about $10.28); mean 4 min 54 s | Per-feature tokens and cost | https://monografias.dcc.ufmg.br/wp-content/uploads/2026_SCAM__Software_Migration.pdf | 2026 (SCAM) | PUBLIC | Search excerpt only, not fetched. Verify before use |

## 2. Defensible ranges: run-cost change after a move off a mainframe

Usable evidence is thin, and most of it is vendor-reported. The ranges below are for a net run-cost reduction on the legacy platform's cost, stated as a share of the prior annual run cost.

| Range | Basis | Sources (table row) |
|---|---|---|
| 20% to 30% | Lower end. A state moving a multi-agency mainframe, ongoing, vendor-named | Kansas (row 6); Washington forecast of 30% for most agency customers, projected (row 5) |
| 40% to 60% | Middle to upper range. Insurer 40% (unnamed, vendor); Infosys 60% TCO and Hexaware 57% (unnamed, vendor, excerpts only) | Rows 10, 11, 12 |
| Not used | Above 60%: 90% to 95% claims are projections or one-unit figures (Deloitte hospital row 9 is projected; Ververica row 16 is a vendor claim; Missouri monthly drop of about 98.6% row 2 covers one small unit) | Rows 2, 9, 16 |

Caveats for an article:
- No government audit measures a before-and-after mainframe run cost. GAO row 1 covers federal modernisation savings overall and finds they lag expectations.
- Several figures are projections. Rows 3 and 5 are projections; row 7 is a single-application basis.
- Dual running during migration reduces early savings. None of the sources quantifies this. Treat it as an assumption, not a finding.
- Decommissioning duration seen in sources: 8 months (row 10, insurer), 16 months (row 11, replatform), 18 months (row 8, Utah ORS, migration only). Use 8 to 18 months as the stated range, with the caveat that these are vendor-reported.
- Savings timing: no source states that savings arrived only after decommissioning, except the Missouri trend (row 2), which spans 2016 to 2019 and does not give the switch-off date. Treat "savings follow decommissioning" as an assumption to be stated as such.

## 3. Current model list prices (USD per million tokens)

Read 2026-11-25.

### Anthropic (verbatim from the fetched table)

Source: https://platform.claude.com/docs/en/about-claude/pricing (redirected from docs.anthropic.com). Columns: base input, 5m cache write, 1h cache write, cache hit, output.

| Model | Input | 5m cache write | 1h cache write | Cache hit | Output |
|---|---|---|---|---|---|
| Claude Fable 5.2 | $8 | $10 | $16 | $0.20 | $40 |
| Claude Opus 5.5 | $4 | $5 | $8 | $0.20 | $20 |
| Claude Opus 5 | $5 | $6.25 | $10 | $0.50 | $25 |
| Claude Sonnet 5.5 | $2 | $2.50 | $4 | $0.10 | $10 |
| Claude Sonnet 5 | $2 | $2.50 | $4 | $0.20 | $10 |
| Claude Sonnet 4.6 | $3 | $3.75 | $6 | $0.30 | $15 |
| Claude Haiku 5.5 (prompts up to 100,000 tokens) | $0.10 | $0.125 | $0.20 | $0.01 | $0.50 |
| Claude Haiku 5.5 (prompts over 100,000 tokens) | $0.50 | $0.625 | $1 | $0.05 | $2.50 |
| Claude Haiku 4.5 | $1 | $1.25 | $2 | $0.10 | $5 |

Notes from the same page:
- Cache hits on Fable 5.2 are 0.025x base input; on Opus 5.5 and Sonnet 5.5, 0.05x; other models 0.1x.
- Sonnet 5 at $2/$10 "is now the standard price. The previously scheduled increase to $3/$15 per million input/output tokens on September 1, 2026 will not occur."
- Batch API: 50% off input and output. Examples: Fable 5.2 $4 / $20; Opus 5.5 $2 / $10; Sonnet 5.5 $1 / $5; Haiku 5.5 (up to 100k) $0.05 / $0.25.
- Fast mode (premium): Opus 5.5 $8 input / $40 output. Not available with Batch.
- Data residency with inference_geo "us": 1.1x on all token categories.
- Web search: $10 per 1,000 searches, plus tokens.
- The tokenizer for Claude 4.7 and later "produces approximately 30% more tokens for the same text" (vs earlier models), which affects token counts, not the price per token.

### OpenAI (fetch summary; verify against the page)

Source: https://developers.openai.com/api/docs/pricing (summary of the page). Short-context (up to 272K input). Columns: input, cached input, output.

| Model | Input | Cached input | Output | Tier as grouped in the summary |
|---|---|---|---|---|
| gpt-6.2-astra | $8.00 | $0.40 | $40.00 | Frontier |
| gpt-6-astra | $10.00 | $1.00 | $50.00 | Frontier |
| gpt-6.2-sol | $2.00 | $0.10 | $10.00 | Frontier |
| gpt-5.6-sol | $4.00 | $0.40 | $20.00 | Frontier (promotional until 2026-11-30) |
| gpt-5.5 | $5.00 | $0.50 | $30.00 | Frontier (under 272K) |
| gpt-5.5-pro | $30.00 | not listed | $180.00 | Frontier (pro) |
| gpt-6.1-terra | $1.00 | $0.05 | $5.00 | Mid-tier |
| gpt-5.6-terra | $2.00 | $0.20 | $12.00 | Mid-tier |
| gpt-5.4 | $2.50 | $0.25 | $15.00 | Mid-tier (under 272K) |
| gpt-5.4-mini | $0.75 | $0.075 | $4.50 | Mid-tier |

Discounts (fetch summary): Batch example gpt-6.2-sol $1.00 / $0.05 / $5.00 (50%). Flex examples gpt-6.1-sol $1.00 / $0.05 / $5.00; gpt-5.6-terra $1.00 / $0.10 / $6.00. Flex is "remains available on the models listed here as we wind down the beta" and "We won't be adding Flex to new models." Background requests for some models 30% below Standard (2-hour window) or 40% below (8-hour window). The page does not define "frontier" or "mid-tier"; the grouping above is the summariser's.

### Google Gemini (fetch summary; verify against the page)

Source: https://aistudio.google.com/docs/pricing (redirected from ai.google.dev). Standard tier, per million tokens. Two values where a price changes on a date.

| Model | Input | Output (incl. thinking) | Context cache read | Cache storage | Batch |
|---|---|---|---|---|---|
| Gemini 4 Carbon (frontier) | $2.00 to 2026-11-30; $4.00 from 2026-12-01 | $10.00 to 11-30; $20.00 from 12-01 | $0.10 to 11-30; $0.20 from 12-01 | not listed | 50% (input $1.00, output $5.00 at current price) |
| Gemini 4 Argon (frontier) | same as Carbon | same as Carbon | same as Carbon | not listed | 50% |
| Gemini 4 Neon | $3.00 | $15.00 | $0.15 | not listed | 50% |
| Gemini 3.1 Pro Preview (prompts up to 200k) | $2.00 | $12.00 | $0.20 | $4.50 per 1M tokens per hour | 50% |
| Gemini 4 Hydrogen (mid-tier) | $1.50 | $7.50 | $0.075 | not listed | 50% |
| Gemini 3.8 Flash (mid-tier) | $0.75 to 2026-12-31; $1.50 from 2027-01-01 | $3.75; $7.50 from 2027-01-01 | $0.075; $0.15 from 2027-01-01 | $0.50 per hour; $1.00 from 2027-01-01 | 50% through 2026-12-31 |
| Gemini 3.6 Flash (mid-tier) | same as 3.8 Flash | same | same | same | 50% |

Note from the summary: Gemini 3.1 Pro above 200k prompts is $4.00 input, $18.00 output, $0.40 cache read.

### Discount summary

- Anthropic: Batch 50% on input and output. Cache hit 0.1x (0.05x or 0.025x on the newest models). Cache write 1.25x (5m) or 2x (1h). Caching breaks even after one read (5m) or two reads (1h).
- OpenAI: Batch 50% (fetch summary). Flex is a separate, lower rate on some models. Background requests 30% to 40% below Standard.
- Google: Batch 50% for listed models. Cache storage billed per hour where listed.

Caveat: the OpenAI and Google rows come from a summarising fetch. They are not verbatim quotes. The Anthropic table is as fetched from the provider's page. Re-read each provider page and confirm before the article publishes.

## 4. Source notes

- Searches used generic terms only. No company name of ours, no personal name, no local file path. Provider names appear in pricing URLs and in search terms for vendor cases, as needed.
- No API key was used and no model call was made.
- Items marked SECONDARY or "search excerpt only" were not fetched in full. Do not cite them in the article without checking the page.
