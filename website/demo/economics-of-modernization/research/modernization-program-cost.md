# Legacy modernization program cost and duration: research notes

Research date: 2026-11-25. Searches used generic terms only.

## Access limits

- Gartner press release (2026-06-18): the page returned HTTP 403. The quote below comes from the search snippet, not the page.
- NAO "Modernising ageing digital services" summary (2022): the PDF did not decode. The figures below come from news coverage of NAO work, not the report text.
- Auditor General of Canada Phoenix pages (2018): both URLs returned 404. Phoenix figures come from CBC coverage (SECONDARY).
- Standish CHAOS 2020: not opened. Figures come from secondary posts only.
- IRS Individual Master File, Social Security Administration COBOL conversion, and state UI systems: no program-level cost figure was found in the sources reached.
- No peer-reviewed study giving cost per line of code or per function point for mainframe migration was found.

## Claims table

Class key: PUBLIC = government or regulator primary document; ACADEMIC = peer-reviewed or arXiv; ANALYST = analyst firm; VENDOR = vendor or vendor-sponsored; SECONDARY = seen only in a news or secondary report, not checked against the original.

| # | Claim | Figure and unit | What it covers | Source URL | Date | Class | Exact quote |
|---|---|---|---|---|---|---|---|
| 1 | Share of mainframe exit projects predicted to fail | More than 70 percent (of projects started in 2026) | Mainframe exit projects only; failure defined as not producing intended benefits | https://www.gartner.com/en/newsroom/press-releases/2026-06-18-gartner-predicts-more-than-70-percent-of-mainframe-exit-projects-will-fail-due-to-overestimation-of-generative-ais-capabilities | 2026-06-18 | ANALYST (text from search snippet; page 403) | "More than 70% of mainframe exit projects initiated in 2026 will fail to produce the intended benefits due to an overestimation of generative AI (GenAI) tooling capabilities." |
| 2 | Origin of the general "70% of modernization projects fail" claim | Not found | No primary source located. A Rocket Software whitepaper says "over 70% of large-scale transformation projects fail to deliver" and gives no study. A DEV Community post says "up to 70%" with no analyst named. | https://www.rocketsoftware.com/sites/default/files/media/documents/modernization-paradox-whitepaper.pdf | undated | VENDOR (search snippet) | Treat the general 70% claim as unsourced. Do not attribute it to any named source. |
| 3 | Other modernization failure survey figures | Pega: over 75%; IBM: 86% initiated, 22% reported success; Advanced: 74% started, failed to complete | Varies by survey and definition | https://www.pega.com/node/463961 ; https://betanews.com/article/legacy-system-modernization-failures/ | undated | VENDOR / SECONDARY | Survey methods not verified. Use only with the stated definition. |
| 4 | Standish CHAOS 2020, failure share | 66 percent "partial or total failure", about 50,000 projects | Technology projects, software; method per Standish | https://medium.com/leadership-and-agility/project-managers-fail-to-help-software-projects-standish-group-chaos-2020-e65d803e99f2 | 2020 | SECONDARY | Attributed to the 2020 report in a secondary post. Not verified against the Standish report. |
| 5 | Standish CHAOS 2020, success share | 31 percent | Software projects | https://queue.acm.org/detail.cfm?id=3687999 | 2020 | SECONDARY | Snippet cut off mid-sentence. Not verified. |
| 6 | Standish 2017 data, outright failure | About 19 percent failed outright; over 50 percent "Challenged" | Software projects, 2017 CHAOS data | https://pmworldjournal.com/article/comparative-research-on-it-project-failure-rates | 2025 (2025 academic update) | ACADEMIC / SECONDARY | "approximately 19% of projects failed outright (cancellations) and over 50% were 'Challenged.'" (per search snippet) |
| 7 | Public-sector IT overruns, sample and outliers | 1,355 public-sector IT projects; 18 percent are outliers with cost overruns above 25 percent | Public-sector IT projects, Flyvbjerg, Budzier and co-authors (Oxford Saïd BT Centre) | https://arxiv.org/abs/1304.4525 | Submitted April 2013; in Commonwealth Governance Handbook 2012/13 (Dec 2012) | ACADEMIC | "We analysed a sample of 1,355 public sector IT projects." / "a staggering 18% of all projects are outliers with cost overruns >25%." |
| 8 | Public-sector IT schedule overrun | Typical project took on average 24 percent longer than expected; typical project had no cost overrun | Same sample as row 7 | https://arxiv.org/abs/1304.4525 | 2012/2013 | ACADEMIC | "Our findings showed that the typical project had no cost overruns and took on average 24% longer than initially expected." |
| 9 | IT cost overrun distribution, large sample | 5,392 IT projects completed 2002 to 2014; overruns follow a power-law distribution | All IT projects in the sample (Lee, Keil, Lunn, Bester, Flyvbjerg, Budzier) | https://arxiv.org/abs/2210.01573 | Submitted 2022-09-30; Journal of Management Information Systems vol. 39 no. 3 (2022) | ACADEMIC | "we collect and analyze a large sample comprised of 5,392 IT projects" / "IT project cost overruns follow a power-law distribution" |
| 10 | HBR 2011 overrun average | Average overrun 27 percent across 1,471 IT projects | IT projects; Flyvbjerg and Budzier | https://papers.ssrn.com/abstract=2229735 | 2011-09 (HBR vol. 89 no. 9) | ACADEMIC / SECONDARY | Sample and 27 percent figure are from search summaries only. Not verified against the article. |
| 11 | US federal IT spending, operate-versus-build split | $95 billion planned FY2024 across 26 agencies: $74 billion to operate and maintain, $21 billion for new development and modernization | Federal IT, all systems | https://www.gao.gov/products/gao-24-106693 | FY2024 (report GAO-24-106693) | PUBLIC (search snippet) | "For FY 2024, 26 agencies plan to spend approximately $95 billion on IT—$74 billion to operate and maintain existing systems, and $21 billion to pay for new development and modernization projects." |
| 12 | GAO legacy systems review | 69 systems submitted; 11 most critical; legacy spend about 80 percent of IT funds on operations and maintenance (paraphrased by the fetch tool) | Federal legacy systems | https://www.gao.gov/products/gao-25-107795 | 2025-07-17 | PUBLIC | "their modernization initiatives will have an increased likelihood of cost overruns" (Highlights). The 80 percent figure is a paraphrase; check the report text before quoting. |
| 13 | GAO on incomplete modernization plans | Likelihood of overruns and delays for critical systems without documented plans | Federal critical legacy systems | https://www.gao.gov/products/gao-25-107795 | 2025-07-17 | PUBLIC | "until agencies fully document modernization plans for critical legacy IT systems, their modernization initiatives will have an increased likelihood of cost overruns, schedule delays, and overall project failure" (per search snippet) |
| 14 | IRS CADE 2 cost and schedule overrun (2015 review) | $183.6 million over plan; delivered 10 months late | CADE 2, which replaces the Individual Master File; the IMF itself has no separate figure found | https://gao.gov/products/gao-15-297 (cited via search snippet) | 2015 | PUBLIC (SECONDARY from snippet) | "A 2015 GAO review found CADE 2 was delivered 10 months late and $183.6 million over plan" (summary of GAO-15-297; verify text) |
| 15 | CADE 2 history and revisions | Began 2009; cost, schedule and scope goals revised seven times 2016 to 2019 | CADE 2 | https://gao.gov/products/gao-22-104387 | 2021-10 | PUBLIC (snippet) | "Since 2009, IRS has revised the program's cost, schedule, and scope goals on numerous occasions, including seven times between 2016 and 2019." |
| 16 | CADE 2 full deployment target | Full deployment planned by fiscal year 2028 | CADE 2 | https://www.tigta.gov/sites/default/files/reports/2025-08/2025ier029fr.pdf | 2025-08 | PUBLIC (snippet) | Stated in search summary of the TIGTA report; verify exact wording. |
| 17 | IRS modernization estimate, secondary | $549 million initial estimate; independent assessment $1.25 billion (April 2024) | Broader IRS modernization, not IMF specifically | https://www.ntu.org/foundation/detail/the-irs-must-accelerate-modernization-of-its-critical-legacy-systems | 2024 | SECONDARY | Not verified against GAO or CRS. Do not use without checking. |
| 18 | UK reset programmes whole-life cost | Whole-life costs rose 60 to 390 percent; lives extended 21 to 36 months | UK government programmes reset or extended (NAO) | https://www.nao.org.uk/wp-content/uploads/2022/12/Modernising-ageing-digital-services-Summary.pdf | 2022-12 (report date not confirmed) | PUBLIC / SECONDARY | Figures from news coverage of the NAO work; the PDF did not decode. Verify before use. |
| 19 | UK HMRC cost to run digital tax systems | £785 million, 2023-24 | HMRC digital tax systems running cost | https://www.theregister.com/2025/02/10/legacy_costs_hmrc/ | 2025 | SECONDARY | Not verified against NAO text. |
| 20 | UK Defra legacy share | 76 percent of total digital, data and technology spend on ageing systems | Defra | https://www.itpro.com/uk/business/business-strategy/369647/defra-legacy-software-problem-threatens-uk-gov-cyber-security | 2025 | SECONDARY | Attributed to Defra estimates. Not verified. |
| 21 | Canada Phoenix pay transformation | C$310 million; seven years | Pay transformation initiative (pre-Phoenix pay system build) | https://www.oag-bvg.gc.ca/internet/English/parl_oag_201805_01_e_43033.html (404; cited via CBC) | 2017 (fall AG report) | SECONDARY | "The pay transformation initiative, which took seven years to complete, cost $310 million." (search snippet) |
| 22 | Canada Phoenix pay errors | C$615 million as of 2018-03-31 (C$369m owed to employees, C$246m owed to government) | Pay errors, not build cost | https://www.cbc.ca/1.4872833 | 2018 | SECONDARY | "The mistakes add up to $615 million as of March 31, 2018." (CBC snippet) |
| 23 | Canada Phoenix operating estimate | C$160.0 million planned operating cost, excluding alternatives | Treasury Board estimate | https://www.canada.ca/en/treasury-board-secretariat/corporate/reports/tbs-response-oag-report-phoenix-pay-problems-introduction.html | 2018 | PUBLIC (snippet, not opened) | "The planned estimate of $160.0 million to operate the pay system will need to be reassessed once stabilization is reached." |
| 24 | Queensland Health payroll | A$101.96 million to date at the Auditor-General report (2010); another source gives A$181 million end-of-project cost and about A$1.2 billion ongoing over eight years | Queensland Health payroll replacement | https://www.itnews.com.au/news/qld-health-payroll-bungle-to-cost-125-billion-303888 | 2010 | SECONDARY | Sources conflict. Use the Queensland Audit Office report directly. |
| 25 | TSB migration fallout | £330.2 million post-migration costs and foregone income in 2018 (£125.2m redress; £49.1m fraud and operational losses; £122.4m remediation resource; £33.5m foregone income); £153.0 million provisional recovery from IT provider | Cutover failure, not a rewrite budget | https://www.tsb.co.uk/news-releases/tsb-announces-2018-full-year-results/ | 2019-02-01 | PUBLIC (company results release) | "In 2018 TSB recognised additional post-migration costs and foregone income to the value of £330.2 million, including:" / "These additional costs were partially offset by the provisional recovery of £153.0 million from TSB's IT provider, Sabis." |
| 26 | Commonwealth Bank core banking modernisation | About A$1.1 billion; reported overrun of A$370 million; earlier A$580 million four-year figure | Bank-wide core banking replacement, cloud move | https://www.finextra.com/newsarticle/23982/cba-reaps-the-benefits-of-11-billion-technology-upgrade-programme | 2025-2026 | SECONDARY | Not verified against CBA annual report. |
| 27 | US critical-system legacy cost context | Over $100 billion IT spend per year; about 80 percent on existing systems (paraphrase) | US government IT overall | https://www.gao.gov/products/gao-25-107795 | 2025-07-17 | PUBLIC | "The government spends over $100 billion on IT each year." (Fast Facts; differs from row 11, which is FY2024 planned) |
| 28 | Poor software quality cost, US | $2.08 trillion (2020), $2.41 trillion (2022); legacy-system problems $520 billion (2020) | All US software quality costs; legacy is a subset | https://it-cisq.org/cisq-files/pdf/CPSQ-2020-report.pdf | 2020 and 2022 | VENDOR (sponsored by Synopsys) | "The cost of poor software quality in the US in 2020 was approximately $2.08 trillion" (per search snippet) |
| 29 | Rewrite cost per line of code | $6 to $26 per line | Manual rewrite; attributed to Gartner (1999) | https://uploads-ssl.webflow.com/5fca3edc4d742f4335256725/5fcedda6566cb43d7aaa931b_Anubex%20-%20COBOL%20to%20Java%20Transformation%20White%20Paper.pdf (Anubex white paper, cited via search) | 1999 (original), cited in a 2021-era white paper | SECONDARY | "Gartner rewrite estimate (1999): An Anubex white paper cites a Gartner note putting manual rewrite costs at between $6 and $26 per Line of Code" (secondary summary; original Gartner note not found) |
| 30 | Rehosting, replatforming and refactoring cost per function point | Rehosting $800 to $1,500; replatforming $1,000 to $2,200; refactoring $1,200 to $3,500 (per function point) | Mainframe approaches; attributed to Capers Jones benchmarks 2022-2023 | https://tech-stack.com/blog/mainframe-modernization/ | 2022-2023 | VENDOR / SECONDARY | Not verified against Capers Jones publications. Indicative only. |
| 31 | Parallel running cost uplift | Running old and new systems in parallel raises migration cost by 30 to 50 percent | Dual licensing and staffing | Vendor migration playbook (URL not recorded; claim is unsourced) | undated | VENDOR (unsourced) | "Maintaining parallel systems can increase migration costs by 30 to 50% due to dual licensing and staffing" (search snippet; the playbook cites no source) |
| 32 | Mainframe migration effort case study | No effort, cost or size figures in the abstract | Warranty system migration, IBM Z to cloud | https://www.scitepress.org/PublishedPapers/2025/132895 | 2025 (ICEIS 2025, pp. 845-850) | ACADEMIC | "The abstract says the authors 'present a pragmatic approach taken to ballpark migration efforts.'" No figures found. |
| 33 | AI-assisted migration agent token cost | $1.66 for 1.47M tokens (low-level features); $10.28 for 9.09M tokens (high-level features); 12 features from a Visual Basic 6 ERP | Agent token spend only, not labour or total program cost | https://arxiv.org/abs/2608.28972 | 2026-08-29 (preprint) | ACADEMIC (preprint, not peer-reviewed) | "low-level features consumed 1.47M tokens ($1.66), whereas high-level ones used 9.09M ($10.28)." Not a cost-per-LOC basis. |

## Derived ranges

These are the defensible figures from this research. Per-line and per-function-point ranges are not established by any primary source.

### Cost per line of code

No defensible range. The only per-line figure found is row 29 ($6 to $26 per line, Gartner 1999, secondary). It is 27 years old. It is not dated to the scope it covers, and it does not say whether it includes program management, testing or cutover.

A check against documented outcomes shows the gap. At $6 to $26 per line, a 1 million line system costs $6 million to $26 million in 1999 dollars. The documented programs in rows 21, 22, 25 and 26 are one to two orders of magnitude larger. Use the program-level ranges below. Do not publish a per-line figure in the article without a primary source.

### Cost per function point

No defensible range from primary sources. Row 30 is a vendor blog citing Capers Jones, not verified. Use it only if labelled as indicative.

### Cost per program

Documented programs with a verified or traceable total:

- Canada Phoenix pay transformation: C$310 million build, seven years (row 21, secondary). Pay errors and operating costs are separate (rows 22 and 23).
- TSB migration: £330.2 million post-migration cost in 2018 (row 25, primary). This is a cutover failure cost, not a total program budget.
- Commonwealth Bank core banking: about A$1.1 billion (row 26, secondary).
- Queensland Health payroll: A$101.96 million to date in 2010; sources conflict on the total (row 24, secondary).
- IRS CADE 2: $183.6 million over plan in 2015 (row 14, secondary from GAO). Program started 2009, full deployment planned FY2028 (rows 15 and 16).

Defensible range for a traditional program of one large application: wide. The documented outcomes in this research run from about C$100 million to over A$1 billion. No primary source here gives a budget for a single application rewrite.

### Duration

- Public-sector IT projects typically take 24 percent longer than planned (row 8, ACADEMIC, Flyvbjerg and Budzier).
- Documented large programs ran 7 years (Phoenix pay transformation) to about 19 years (CADE 2, 2009 to planned 2028).
- The overrun tail is heavy. About 18 percent of public projects exceed cost overrun of 25 percent (row 7). IT overruns follow a power-law distribution (row 9).

### Overrun and failure rates

- Failure rates vary from about 19 percent outright cancellation (Standish 2017 data, secondary) to over 70 percent (Gartner, mainframe exit projects started 2026, which is a prediction for a narrow class). No primary study gives a general failure rate for legacy modernization.
- The general "70 percent of mainframe modernization projects fail" claim has no primary source. Do not attribute it to Gartner as a general finding. Gartner's figure is narrower.

### Parallel running

No primary cost figure. The 30 to 50 percent uplift (row 31) is unsourced vendor material. Treat it as a hypothesis, not a result.
