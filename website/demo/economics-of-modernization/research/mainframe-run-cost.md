# Mainframe run cost: research notes

Scope: yearly run cost of a mainframe estate, from primary public sources, 2023 to 2026 preferred. Searches used generic terms only. Every row states whether the page was read in full (fetched) or seen only as a search snippet.

Important gap up front: IBM does not publish MLC unit prices per MSU, and no primary public source gives a per-MIPS cost broken into components. The per-MIPS figures below are vendor or secondary. Treat them as ranges, not benchmarks.

## Claims table

| # | Claim | Figure and unit | What it covers | Source URL | Date | Class | Exact quote |
|---|---|---|---|---|---|---|---|
| 1 | Federal IT spend on operations and maintenance | About 80 percent of more than $100 billion a year | US federal IT and cyber investments, all agencies | https://www.gao.gov/products/gao-25-107795 | 2025-07-17 (report date per fetched page) | PUBLIC | "Each year, the federal government spends more than $100 billion on IT and cyber-related investments." / "Of this amount, agencies have typically reported spending about 80 percent on operations and maintenance of existing IT." |
| 2 | FY2025 planned O&M share | $83 billion, 79 percent of planned total IT spend | Federal planned IT spend FY2025 | https://files.gao.gov/reports/GAO-25-107795/index.html (letter, Background section) | 2025-07-17 | PUBLIC | "about $83 billion (79 percent) in planned total IT spending for fiscal year 2025 was intended for operations and maintenance" (fetched; text quoted via tool summary, verify wording on page) |
| 3 | Earlier GAO O&M share | About 75 percent of FY2015 IT budget | Federal IT budget, 12 agencies (over 90 percent of reported federal IT spend) | https://www.gao.gov/products/gao-16-468 | 2016-05-25 (published) | PUBLIC | "spent about 75 percent of the total amount budgeted for information technology (IT) for fiscal year 2015" and "on operations and maintenance (O&M) investments". Outside 2023 to 2026; cited for trend only. |
| 4 | Eleven critical legacy systems, combined annual operating cost | $754 million a year for 11 systems (about $68.6 million average) | 11 federal legacy systems most in need of modernization; includes mainframe and COBOL systems | https://files.gao.gov/reports/GAO-25-107795/index.html (section "Eleven Legacy IT Systems Most in Need of Modernization") | 2025-07-17 | PUBLIC | "collectively cost approximately $754 million annually to operate and maintain." |
| 5 | IRS Business Master File, reported annual operating cost | $331.8 million | Legacy system 9 in GAO-25-107795 (IRS); the page says the systems "were deployed in the 1960s and 1970s in the early days of computer mainframe tax processing data centers" | https://files.gao.gov/reports/GAO-25-107795/index.html (Systems table, System 9) | 2025-07-17 | PUBLIC | "Reported annual operating costs: $331.8 million" |
| 6 | IRS legacy system 10, annual operating cost | $15 million | Legacy system 10; COBOL dependency stated | same | 2025-07-17 | PUBLIC | "Reported annual operating costs: $15 million"; "the system depends on an obsolete programming language, COBOL." |
| 7 | DoD DCMA/DFAS legacy system, annual cost | $8.7 million (DCMA costs only) | Legacy system 3; the page says "The current technology mainframe depends on obsolete programming languages, specifically COBOL and assembly language code." | same | 2025-07-17 | PUBLIC | "Reported annual operating costs: $8.7 million" (footnote: "Defense Contract Management Agency costs only") |
| 8 | USDA National Finance Center annual operating cost | $103.8 million | Legacy system 1 (appendix table) | same | 2025-07-17 | PUBLIC | "Reported annual operating costs: $103.8 million" |
| 9 | Ten federal legacy systems, annual O&M (2019 GAO) | About $337 million a year | Ten systems in GAO-19-471 | https://www.gao.gov/assets/gao-19-471.pdf (cited via AWS blog; GAO PDF not fetched) | 2019 | PUBLIC (outside date range) / SECONDARY for the figure as seen | Only seen in search snippet and AWS blog; not verified against GAO PDF. |
| 10 | WaTech (Washington State) mainframe, annual cost per MIPS | $7.12 thousand per MIPS (about $7,120 per MIPS per year); reference group $4.47 thousand | State mainframe; assessment treated machine as largely depreciated; monthly depreciation payment $39,298 | https://watech.wa.gov/sites/default/files/public/procurements/Appendix-H-ISG-Final-Report.pdf | 2017 | PUBLIC (state government; outside date range) | Search snippet only, not fetched. "annual cost per MIPS of $7.12 (in $000s)" is the snippet's paraphrase; verify the table before use. |
| 11 | Broadcom TCO model, 4,000 MIPS mainframe | About $6.8 million TCO; public cloud over $9.5 million | 4,000 MIPS environment, mainframe vs public cloud | https://mainframe.broadcom.com/blog/discover-the-proven-it-investment-patterns-behind-hybrid-cloud-success | Blog cites 2023 to 2024 data | VENDOR | Search snippet only: "the average TCO for a 4,000 MIPS environment is approximately $6.8 million on a mainframe at that scale". Implied about $1,700 per MIPS per year (6.8 million / 4,000). Not fetched. |
| 12 | CGI annual cost per MIPS and typical running cost | $2,000 to $5,000 per MIPS per year; $6 to $16 million a year for a typical system | Mainframe running cost, vendor benchmark | https://cgi.com/en/viewpoint/retiring-the-mainframe | Date not confirmed | VENDOR | Search snippet only. Not fetched. |
| 13 | IBM TCO case: software cost per MIPS (European financial firm) | About $1,000 per MIPS per year in software | Software cost only | https://share.confex.com/share/122/webprogram/Handout/Session14916/Real%20Cost%20of%20Ownership%20Lessons%20from%20Customer%20Engagements.pdf | Date not confirmed (conference handout) | VENDOR | Search snippet only. Not fetched. |
| 14 | EPAM rule of thumb, large mainframe | About $1,000 to $2,000 per MIPS per year (over 11,000 MIPS) | Unsourced | https://epam.com/insights/blogs/mainframe-modernization-roi-a-cost-focused-guide-for-businesses | Date not confirmed | SECONDARY | Search snippet only. Method not stated; the source says it found no underlying study. |
| 15 | Older IBM presentation, software per incremental MIP | About $59 per incremental MIP (1,400 MIPS system) | Software stack only | https://public.dhe.ibm.com/software/es/events/doc/zdays/costmain.pdf | Undated; likely older than 2023 | VENDOR | Search snippet only. Treat as dated. |
| 16 | MLC charge basis (Tailored Fit / sub-capacity) | Monthly charge set by peak rolling four-hour average (R4HA) MSU in the month | Per-product MLC for z/OS and middleware | https://www.ibm.com/docs/en/SSLTBW_3.1.0/pdf/e0zi100_v3r1.pdf (IBM "Sub-capacity pricing", z/OS; PDF not readable in fetch) | Doc version 3.1.0 | PUBLIC (page not read; claim from snippets) | Snippet from IBM ECS metric paper https://ibm.com/downloads/cas/YMW2JWP4: "peak rolling four-hour average MSU usage sets MLC charges" (SECONDARY because read only as snippet). |
| 17 | R4HA computation | Average of hourly values over twelve five-minute MSU samples, updated continuously | Method for R4HA | https://community.ibm.com/community/user/blogs/camila-vasquez2/2024/09/30/mlc-pricing-101-tailored-fit-sub-capacity-capping | 2024-09-30 | VENDOR (IBM community blog) | Snippet only: "taking hourly averages of twelve five-minute samples". |
| 18 | Same product across LPARs | Charge on combined simultaneous peak of LPARs (product running in both) vs highest single-LPAR R4HA (product in one LPAR) | Example in IBM AWLC document | https://ibm.com/downloads/cas/GX2ROORV | Date not confirmed | SECONDARY (snippet only) | Snippet paraphrase; not fetched. |
| 19 | Tailored Fit Pricing description | "flexible, cloud-like consumption-based pricing for software, hardware and on-premises computing" | Marketing scope; no unit prices | https://www.ibm.com/it-infrastructure/z/pricing-tailored-fit | Page date not shown (blog slug dated 2024-09-30) | PUBLIC (page read) | "flexible, cloud-like consumption-based pricing for software, hardware and on-premises computing" |
| 20 | Tailored Fit Pricing: MLC price per MSU | Not published | n/a | none found | n/a | gap | No IBM public list of MLC rates per MSU was found. The IBM price is per customer contract. |
| 21 | IBM z17 top configuration | Up to 208 cores; up to 43 sub-capacity CPs; full-capacity CP about 2,478 IBM MIPS at top level | ME1 model | https://www.ibm.com/support/pages/system/files/inline-files/Tech%20Bytes%20May%202025%20IBM%20Z%20Hot%20Topics.pdf (IBM Tech Bytes, May 2025) | 2025-05 | PUBLIC (snippet only) | Snippet: "Full-capacity CPs are rated at about 2478 IBM MIPS at the top level, and the deck states that MIPS Tables are NOT adequate for making comparisons." No MSU rating for the 208-engine maximum found. |
| 22 | z17 capacity gain over z16 | Up to 20 percent (IBM claim); Tech Bytes cites 15 to 20 percent | Vendor claim | https://newsroom.ibm.com/z17 | 2025-06 (GA June 18, 2025) | VENDOR | Snippet only. |
| 23 | AWS Transform for mainframe Runtime (Blu Age) list price | $0.31 per 2 vCPU per hour ($0.155 per vCPU-hour) | Managed emulated runtime, on demand, any region | https://aws.amazon.com/mainframe-modernization/pricing | Page footer 2026 (no price date) | VENDOR (page read) | "the Blu Age Runtime price is $0.31 per 2 AWS virtual CPUs per hour (or $0.155 per AWS vCPU per hour)." Page example text says $2.50/hour but calculates at $0.31; internally inconsistent. |
| 24 | AWS Mainframe Modernization Rocket runtime list price | $5.55 per 2 vCPU per hour ($2.755 per vCPU-hour) | Managed runtime with Rocket Software | same | same | VENDOR (page read) | "AWS Mainframe Modernization Rocket Runtime price is $5.55 per AWS CPU core per hour..."; "$5.55 per 2 AWS virtual CPUs per hour (or $2.755 per AWS vCPU per hour)." |
| 25 | AWS rehost data replication and file transfer | $60 per GB (IBM z/OS replication, Precisely); $1.30 per GB (BMC file transfer to S3) | One-time migration costs | same | same | VENDOR (page read) | "IBM z/OS is $60 per GB" / "IBM z/OS is $1.30 per GB." |
| 26 | Emulation licence cost on the mainframe side | No public price found | Emulator licence (e.g., Micro Focus, Rocket) per core or MIPS | none | n/a | gap | Not found in primary public sources. |
| 27 | Rehost peak sizing | IBM says rehost providers tend to underestimate distributed servers needed; dev/test/QA run alongside production at lower priority | Rehosting sizing | https://public.dhe.ibm.com/software/uk/pdf/zEnterprise/redp5032.pdf | Date not confirmed | VENDOR | Snippet only. |
| 28 | Rehost peak-to-average and utilization | 6x peak-to-average; about 17 percent distributed server utilization | IBM internal "Ugly Truths" deck | https://public.dhe.ibm.com/software/os/systemz/pdf/2015summit/Mainframe_Rehosting_Ugly_Truths.pdf | 2015 | VENDOR (outside date range) | Snippet only. |
| 29 | Azure claim: cloud about one-tenth of MIPS infrastructure | About 10 percent | Unstated method | https://docs.microsoft.com/en-us/azure/cloud-adoption-framework/infrastructure/mainframe-migration/migration-strategies | Date not confirmed | VENDOR | Snippet only; no method. Do not use for sizing. |
| 30 | USAF projected saving from mainframe modernization | $25 million a year | Projection | https://aws.amazon.com/ru/blogs/publicsector/analysis-mainframe-migration-can-save-us-federal-government-estimated-1b-by-2030/ | Date not confirmed | VENDOR (AWS blog; secondary to USAF) | Snippet only. |
| 31 | Wage data for computer operators (SOC 43-9011) | Not retrieved for May 2024. 2018 median $22.04 an hour (outdated) | Operations staff | https://www.bls.gov/oes/current/oes439011.htm (fetch returned links only; XLSX oesm24nat.zip not read) | May 2024 data (not read) | PUBLIC (gap) | Fetched page gives no figure: "National(XLSX)" link only. |
| 32 | Computer and IT occupations, median annual wage (broad group) | $105,990 (May 2024) | Broad group, not operators | https://www.bls.gov/ooh/computer-and-information-technology/ | 2024 data | PUBLIC (snippet only) | Snippet: "median annual wage for this group was $105,990 in May 2024". Use only as an upper bound for a skilled IT wage. |
| 33 | GAO legacy system IRS modernization spend | About $1.5 billion FY2024 | Modernization, not run cost | https://www.gao.gov/products/GAO-25-107611 | 2025-09 | PUBLIC (snippet only) | Not run cost; do not combine with O&M. |
| 34 | South Australia Auditor-General, legacy ICT systems review | Not read | Would cover state legacy ICT | https://www.audit.sa.gov.au/reports/review-legacy-ict-systems | 2026 (Report 3 of 2026) | PUBLIC (fetch failed) | Page could not be loaded. Figures unverified. |
| 35 | Mainframe migration project, MIPS reduction and software cost (conference analysis) | 70 percent MIPS cut reduces software cost by no more than 40 percent | One project's analysis; volume-priced software | No URL recorded (conference analysis seen in search results only; Ray Jones IBM handouts are the likely origin, unverified) | Undated | SECONDARY | Snippet only. Supports the point that MLC does not fall in proportion to MIPS removed. |

## How the figures combine into cost per application per year

Structure: annual cost = MLC (peak-R4HA-driven) + hardware and capacity + ISV tools + storage + facilities + operations staff. Only the MLC line is driven by peak load; the others are largely fixed for the estate and must be allocated by share.

1. Whole-estate per-MIPS anchor (vendor-only, no primary public figure):
   - Low: about $1,000 per MIPS per year (IBM software-only case, claim 13; EPAM, claim 14, unsourced).
   - Mid: about $1,700 per MIPS per year (Broadcom 4,000 MIPS model, claim 11: 6.8 million / 4,000).
   - High: about $2,000 to $5,000 per MIPS per year (CGI, claim 12).
   - Range used: $1,000 to $5,000 per MIPS per year, all-in. The 2017 WaTech figure (about $7,120, claim 10) sits above this range and is out of date range.

2. Application share: application MIPS (from SMF or capacity reports, not public) × the per-MIPS range. Example: a 300 MIPS application gives about $0.3 million to $1.5 million a year. Mid estimate about $0.5 million.

3. Load sensitivity (MLC only): MLC scales with peak R4HA MSU, so a rise in peak of x percent raises MLC for each affected product by about x percent, assuming the same pricing tier. Tier boundaries and Tailored Fit rate schedules are not public, so this is linear only as an approximation. Shifting batch away from the monthly peak window adds little MLC cost.

4. Emulation or rehost (cloud list price, excluding licences and migration):
   - Blu Age runtime: $0.155 per vCPU-hour × 8,760 hours = about $1,360 per vCPU per year.
   - Rocket runtime: $2.755 per vCPU-hour × 8,760 hours = about $24,100 per vCPU per year.
   - Example: 100 vCPUs sized for peak and running always on: about $0.14 million a year (Blu Age) or $2.4 million a year (Rocket). Peak sizing is the main driver; the IBM 6x peak-to-average figure (claim 28, 2015) shows how far a peak sizing can exceed average load. Emulator licences, storage, and staff are not in these figures.

5. Scale check against public data: GAO's 11 legacy systems average about $68.6 million a year each (claim 4). These are whole legacy systems, not MIPS-based, and do not cover the enterprise estate. Use them as context only.

Ranges to state in the article: all-in per-MIPS run cost $1,000 to $5,000 a year (vendor-based, low confidence). Component splits, emulator licence prices, storage, facilities, and staff costs have no primary public source found; they must be marked as assumptions in the article.

## Searches run (generic terms only)

- IBM Tailored Fit Pricing z/OS monthly license charge announcement
- GAO legacy IT operations and maintenance share of federal IT spending report
- government audit mainframe COBOL legacy system annual cost MIPS
- mainframe MIPS annual cost per MIPS study 2024 2025 software hardware staff
- mainframe emulation cloud cost estimate COBOL rehosting annual compute sizing peak
- government audit report legacy mainframe systems annual operations maintenance cost 2024 2025 agency
- IBM z17 announcement capacity MSU maximum configuration 2025
- mainframe annual cost MIPS public sector annual report disclosed million per year mainframe contract
- IBM sub-capacity reporting rolling four-hour average MSU monthly license charge definition documentation
- BLS occupational employment wages computer operators median pay May 2024

## Not found

- IBM MLC or Tailored Fit unit prices per MSU (public list).
- z17 MSU rating for the maximum configuration.
- Emulator licence prices (Micro Focus, Rocket).
- Storage, facilities, and ISV tool costs for mainframes, as primary public figures.
- A government audit or company filing that gives a mainframe-wide annual cost with MIPS.
- BLS May 2024 wage for computer operators (file not read).
- South Australia Auditor-General legacy ICT report text (fetch failed).
