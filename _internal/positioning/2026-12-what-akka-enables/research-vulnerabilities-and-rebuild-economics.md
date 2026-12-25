# Research: vulnerability growth and the rebuild-versus-patch claim (2026-12-05)

Research agent report, kept as written. "Fetched" means the page was read; "snippet" means only search-result text was
seen. Classes: PUBLIC, ACADEMIC, VENDOR, SECONDARY.

## 1. CVE volume, 2020 to 2026

- CVE.org official 2020 total: 18,395 CVE records (6% over 2019's 17,309). CVE Program Q4 2020 report, 2021-01-26.
  PUBLIC. Snippet only.
- Epoch AI annual sums from the CVE List V5 monthly table: 2020 14,287; 2021 19,862; 2022 24,647; 2023 28,312; 2024
  39,718; 2025 47,801; 2026 to date 109,348 (106,057 through November). https://epoch.ai/data/cve, updated 2026-12-05.
  SECONDARY (third-party sums). Fetched. Conflicts with FIRST below; do not mix series.
- FIRST 2026 Vulnerability Forecast (2026-02-11): median 59,427 for 2026, 90% CI 30,012 to 117,673. Secondary coverage
  only (SecureWorld, SC World), snippet.
- FIRST forecast update, "Navigating the AI Epoch" (2026-06-15): 2026 projection raised to "near 66,000 CVEs".
  https://www.helpnetsecurity.com/2026/06/15/first-2026-cve-forecast/ (SECONDARY report of a PUBLIC forecast). Fetched.
- NVD-based count (Stingrai, snippet): 2025 48,150 against 2020 18,322; growth 38.6% in 2024 and 20.5% in 2025.
- Growth: Epoch's sums give about 3.3x from 2020 to 2025 (14,287 to 47,801). The CVE.org 2020 total (18,395) against the NVD-based 2025 count (48,150) gives about 2.6x; the two series count differently.

## 2. AI-discovered vulnerabilities

- Google Big Sleep (2025-07-15): found SQLite CVE-2025-6965, "known only to threat actors"; "the first time an AI
  agent has been used to directly foil efforts to exploit a vulnerability in the wild."
  https://blog.google/technology/safety-security/cybersecurity-updates-summer-2025/ VENDOR. Fetched.
- OpenAI Aardvark (2025-10-30; renamed Codex Security 2026-03-06): "identified 92% of known and
  synthetically-introduced vulnerabilities" on benchmark repositories; ten findings received CVE identifiers.
  https://openai.com/index/introducing-aardvark/ VENDOR. Fetched.
- Anthropic (2026-02-05): "we've found and validated more than 500 high-severity vulnerabilities"; "Industry-standard
  90-day windows may not hold up against the speed and volume of LLM-discovered bugs."
  https://www.anthropic.com/research/zero-days VENDOR. Fetched.
- Anthropic coordinated disclosure dashboard (updated 2026-11-02): "we've disclosed 5,087 vulnerabilities across 680
  open source projects"; "629 of these have been patched"; 37,966 candidate findings; "human triage is the
  rate-limiting step"; "The patched count is a lagging indicator." https://red.anthropic.com/2026/cvd/ VENDOR. Fetched.
- XBOW on the HackerOne US leaderboard (mid-2025): about 1,060 vulnerabilities submitted (VENDOR); leaderboard
  coverage SECONDARY.
- DARPA AIxCC final (2025-08-08): 54 synthetic vulnerabilities found and 43 patched across 63 challenges; 18 real
  vulnerabilities found and 11 patched; about $152 per competition task. https://www.darpa.mil/news/2025/aixcc-results
  PUBLIC. Fetched.

## 3. Time to exploit

- Mandiant M-Trends 2026 (2026-03-23, 2025 data): "the mean time to exploit vulnerabilities dropped to an estimated
  -7 days, meaning exploitation is routinely occurring before a patch is even released." Exploits were the most common
  initial infection vector for the sixth year, 32% of intrusions.
  https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026 VENDOR. Fetched.
- Google GTIG (2024-10-15): average time to exploit 63 days (2018-19), 44 (2020-21), 32 (2021-22), 5 (2023).
  https://cloud.google.com/blog/topics/threat-intelligence/time-to-exploit-trends-2023 VENDOR. Fetched.
- Verizon DBIR 2026: exploitation about 31% of initial access; median time to remediate all vulnerabilities 43 days in
  2025, up from 32. SECONDARY coverage only; PDF not read.
- CISA KEV catalog: 1,814 entries on 2026-12-05. PUBLIC. Fetched.

## 4. Patching backlog and outdated components

- Black Duck OSSRA 2026 (March 2026): 92% of audited codebases contain components 4+ years out of date (90% the year
  before); 93% contain components with no development in 2+ years; median component age 45 months; 7% of components
  are on the latest version. VENDOR (its audit sample). Fetched.
- Datadog Java report (InfoQ, 2026-12-02, Datadog customers only): Java 8 7%, Java 11 9%, Java 17 31%, Java 21 40%,
  Java 25 9%. VENDOR via SECONDARY. Fetched.
- New Relic: Java 8 at 46% of applications (2022), about 33% (2023), under 30% (2024). Snippets only.
- Spring Boot 2.7: Broadcom extends commercial support "until the end of 2026" (spring.io, 2024-09-27). VENDOR.
  Fetched.

## 5. Regulation

- EU Cyber Resilience Act (Regulation (EU) 2024/2847): reporting of actively exploited vulnerabilities applies from
  2026-09-11; main obligations from 2027-12-11; manufacturers "handle vulnerabilities during the lifecycle of their
  products." https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act PUBLIC. Fetched.
- EU DORA (Regulation (EU) 2022/2554), recital 48: "financial entities should maintain updated ICT systems that are
  reliable and capable." PUBLIC. Application date not verified in this pass.
- SEC Form 8-K Item 1.05: material cyber incidents disclosed within four business days of the materiality
  determination. PUBLIC. Snippet only.
- CISA BOD 22-01 revoked and superseded by BOD 26-04 (2026-06-10); BOD 26-04 terms not read.

## 6. Run-versus-change budget

- GAO-25-107795 (2025-07-17): "agencies have typically reported spending about 80 percent on operations and
  maintenance of existing IT," of more than $100 billion a year. PUBLIC. Fetched.
- No private-sector figure with a primary source was found.

## 7. Counter-evidence

- FIRST (June 2026, via Help Net): the share of CVEs needing fast action is "a small slice" and "has held steady."
- Anthropic: 629 of 5,087 disclosed findings patched. Triage and patch throughput is the stated bottleneck.
- No primary study compares the cost of patching with the cost of rebuilding. Common figures ("70% of rewrites fail")
  have no primary source.

## What the evidence supports

- Supported: vulnerability discovery is accelerating, AI is a major driver of 2026 volume, exploitation now often
  precedes the patch for the vulnerabilities attackers use, and outdated components are present in most audited
  codebases.
- Not supported by public data: "for many organizations it is cheaper to rebuild than to keep patching." That claim
  needs an organization's own patch cost against a measured rebuild cost. Akka's measured rebuild costs (the insurer's
  mainframe port, the 65 open-source ports, the loan-servicing rebuild) supply one side of the comparison.
