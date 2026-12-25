# Worked examples for the savings analysis

Draft of 2026-11-25, for scenes 3, 5, 6, 7, 11, 12 and 13 of `storyboard.md`. Every input is labelled with its source file and
class, or as an assumption. Classes follow the research files: PUBLIC, ACADEMIC, VENDOR, VENDOR-NAMED, SECONDARY,
and AKKA for Akka's own programs. An assumption is stated as one in the article.

Common inputs:

| Input | Value | Source |
|---|---|---|
| Loaded hourly cost of a software developer | $93.50 an hour ($135,980 median wage × 1.43 loading ÷ 2,080 hours) | BLS OOH May 2025 and BLS ECEC June 2026, PUBLIC (`research/legacy-workforce-cost.md`). The ECEC figures need a check against the release tables. |
| Yearly cost of one person maintaining a legacy application | $115,000 (contract COBOL average) to $194,000 (loaded software developer) | `research/legacy-workforce-cost.md`; the contract rate is SECONDARY |
| Mainframe platform cost per MIPS per year | $1,000 to $5,000, typically $1,700 | VENDOR only, low confidence (`research/mainframe-run-cost.md`, section "How the figures combine") |
| Run-cost reduction after a move off the mainframe | 20% to 60% of the prior run cost | VENDOR and VENDOR-NAMED (`research/target-state-and-model-cost.md`, section 2). The 20% case is a managed-services contract for a state's mainframe, not a move off it, so the low end is weak. |
| Time from start to decommissioning the old platform | 8 to 18 months | VENDOR (`research/target-state-and-model-cost.md`, section 2) |
| Tokens per source line in a full rebuild | about 41,000 (11,597M tokens ÷ 280,837 source lines, ten full ports) | AKKA, akka.io/blog/we-ported-65-oss-projects; `../roi/research/roi-1-specify.md:20` |
| Blended model price | $0.50 to $2.00 per million tokens, because most tokens are cache reads | Assumption from `../roi/research/roi-1-specify.md:80`, consistent with current list prices: cache hits $0.10 to $0.20, output $10 to $20 on the mid-tier and frontier models (Anthropic pricing page, read 2026-11-25) |

## Example 1: one 21,000-line service

The service is the median size of the ten full ports. The method and range are those of
`../roi/research/roi-1-specify.md:74-89`, recomputed at the 1.43 loading. The percentages do not change, because the
loading applies to both sides.

| | Traditional rewrite | Rebuild with Akka Specify |
|---|---|---|
| People | 4 engineers for 6 to 12 months: 4,160 to 8,320 hours, $389,000 to $778,000 (assumption; no public dataset) | 160 to 640 hours, $15,000 to $60,000 (assumption; people's hours were not measured in the port program) |
| Model usage | none | $600 to $2,400 (AKKA tokens × the blended price) |
| Total | $389,000 to $778,000 | $16,000 to $62,000 |

- The rebuild costs 84% to 98% less.
- If people's hours on the rebuild are four times the assumption (2,560 hours, for integration, data migration, security
  review and cutover), the rebuild costs $242,000 and the reduction falls to 38% to 69%.
- The decisive input is people's hours on the rebuild. The insurer's mainframe port is the first project where they
  will be logged.

## Example 2: one mainframe application

Example inputs: an application using 300 MIPS, maintained by 3 people, with 500,000 lines of COBOL. The three sizes
are assumptions chosen to illustrate the arithmetic.

**Legacy run cost per year**

| Line | Low | Typical | High |
|---|---|---|---|
| Platform (300 MIPS × $1,000 / $1,700 / $5,000) | $300,000 | $510,000 | $1,500,000 |
| Application team (3 × $115,000 / $155,000 / $194,000) | $345,000 | $465,000 | $583,000 |
| Total | $645,000 | $975,000 | $2,083,000 |

The vendor per-MIPS figures may include operations staff. The application team is a separate line, so the high case
may count some operations staff twice.

**Modernization cost with Akka Specify**

| Line | Low | High |
|---|---|---|
| Model usage (500,000 lines × 41,000 tokens = 20.5B tokens × $0.50 / $2.00 per million) | $10,000 | $41,000 |
| People (about 200 hours × $93.50) | $18,700 | $18,700 |
| Total, before the platform fee | $29,000 | $60,000 |

The people line is measured: the Fortune Global 500 insurer's mainframe port (895 COBOL programs, 1,109 copybooks,
309 jobs) took about 200 hours of people's time in total (Tyler, 2026-11-25; customer data). The model usage is
estimated from the open-source ports, because the port's own usage is not recorded here. Data migration, cutover and
decommissioning are outside both lines. The Akka platform fee exists and is not stated, under the rule against prices
in positioning copy. The insurer does not disclose its run cost, so the run-cost lines above remain the vendor-based
inputs.

**What the company gets**

- The modernization costs the equivalent of about one week to one month of the application's legacy run cost. In a
  typical case ($44,300 against $975,000 a year) it costs about two and a half weeks of running the application.
- After decommissioning, the yearly run cost falls by $129,000 (20% of the low case) to $1,250,000 (60% of the high
  case), typically $390,000 (40% of the typical case). In a typical case the modernization's cost is recovered in
  under two months of those savings.
- The old platform's cost continues until it is decommissioned, 8 to 18 months after the start in the vendor-reported
  cases. The time to decommission, not the cost of the rebuild, sets when the savings arrive.

## The cost of a system the company cannot change (scene 3)

The larger cost of a legacy system is the change the company cannot make to it. Some systems are black boxes: a vendor
package with no source, or code nobody left can explain. Public evidence of what that costs:

- In 2020, state unemployment insurance systems "ranged from 7 to about 50 years old", and most states lacked "staff
  with the necessary expertise" to change them when new federal programs had to be delivered (GAO-23-105478, 2023,
  PUBLIC; `research/legacy-workforce-cost.md`).
- Federal agencies run COBOL systems with a "dwindling number of people" and "have had difficulty finding employees"
  (GAO-25-107795, 2025-07-17, PUBLIC; `research/legacy-workforce-cost.md`).
- A failed migration of a bank's core platform in 2018 cost £330.2 million after the migration (TSB release,
  2019-02-01, PUBLIC; `research/modernization-program-cost.md`).

The probes observe a black box from outside, through the interfaces it already has, so a system with no source and no
remaining experts can still be specified, rebuilt and checked against the original.

## Example 3: a portfolio, from public data

GAO lists 11 federal legacy systems most in need of modernization. Together they cost $754 million a year to
operate (GAO-25-107795, 2025-07-17, PUBLIC; `research/mainframe-run-cost.md`, row 4). At a 20% to 60% run-cost
reduction they would cost $151 million to $452 million a year less. GAO does not give the systems' sizes, so the
modernization cost cannot be computed for them.

The federal government spends about 80% of its IT budget on operating and maintaining existing systems
(GAO-25-107795, PUBLIC). That share is the budget a lower modernization cost releases for new work.

## Agent access and load (scene 5)

IBM's monthly licence charge follows the peak rolling four-hour average of capacity used. Within one pricing tier, a
rise of a given percentage in that peak raises the charge for each affected product by about the same percentage
(`research/mainframe-run-cost.md`; the IBM wording was read through search snippets and needs a check). Agent traffic
that raises the peak therefore raises the licence bill, and traffic in the batch window adds little.

## Context for program risk (scenes 6 and 7)

- Public-sector IT projects take 24% longer than planned on average, and about 18% overrun their cost by more than
  25% (Flyvbjerg and Budzier, 1,355 projects, ACADEMIC; `research/modernization-program-cost.md`).
- Of six completed federal modernization projects that expected savings, two met or were on track to meet them and
  four were not (GAO-26-107737, 2026-07-23, PUBLIC; `research/target-state-and-model-cost.md`).
- No primary source gives a cost per line for a traditional modernization. The article states no per-line baseline.
- The repeated claim that 70% of mainframe modernizations fail has no primary original. Gartner's June 2026 prediction
  covers mainframe exit projects started in 2026 failing to produce their intended benefits, and was read only as a
  search snippet. The article does not use it.
