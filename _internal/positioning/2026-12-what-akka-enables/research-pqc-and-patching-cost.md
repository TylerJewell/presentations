# Research: post-quantum cryptography and the cost of patching legacy systems

Prepared 2026-12-05. Scope: the six items in the research brief. Each fact lists its source, publisher and date. Where I read the primary page, the entry says so. Where I relied on a search summary or secondary coverage, the entry says that too.

## Summary of what the evidence carries

The standards and dates for post-quantum migration are well sourced. NIST published FIPS 203, 204 and 205 on 13 August 2024. NIST published final IR 8547 on 27 October 2026. The EU, the UK NCSC and the G7 Cyber Expert Group have each published dated migration milestones. Gidney's 2025 resource estimate is primary and specific. Patch-latency data from Verizon's DBIR is published and recent.

Three things the evidence does not carry. First, there is no sourced count of cryptographic instances in a large enterprise, and no sourced share of hard-coded cryptography. Second, there is no sourced figure for hours of human verification per change, or for months per migration of one application. Third, there is no evidence that AI speeds up cryptanalysis. The AI evidence found is about AI finding bugs in code and about the quality of AI-written cryptographic code.

The per-patch figures in the brief ("months" and "hundreds of hours") are not supported by any source found. The closest sourced material is patch-latency medians measured on vulnerabilities in general, which is a different quantity from the human effort of a cryptographic change.

Confidence labels used below: **Primary** means the page was opened and read. **Secondary** means the fact came from a search summary or third-party coverage, and the original should be checked before it is published.

---

## 1. The quantum threat and its timeline

**NIST FIPS 203, 204 and 205, published 13 August 2024.** FIPS 203 is ML-KEM for key encapsulation. FIPS 204 is ML-DSA for signatures. FIPS 205 is SLH-DSA, a hash-based signature scheme.
- Source: https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards
- Publisher: NIST. Date: 13 August 2024 (page later updated 29 August 2025).
- Confidence: Primary.
- Supports: publication date and the three standard names and numbers.
- Does not support: any migration deadline. The page sets none.

**HQC selected as a backup key-encapsulation standard, announced 11 March 2025.** NIST said it plans a draft "for public comment in about a year" and finalization "in 2027."
- Source: https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption
- Publisher: NIST. Date: 11 March 2025.
- Confidence: Primary.
- Supports: the selection and the planned schedule as of March 2025.
- Does not support: that the draft (FIPS 207) has been published. A draft IETF document dated October 2026 says FIPS 207 has not been published, not even as an initial public draft. Source: https://www.ietf.org/archive/id/draft-preussmattsson-tls-hqckem-03.html (secondary, found in search; I did not open the NIST csrc page for FIPS 207 because the cited URL returned 404). The schedule appears to have slipped.

**NIST IR 8547, final, dated 27 October 2026.** NIST's document history lists "10/27/26: IR 8547 (Final)," after an initial public draft dated 12 November 2024. The NIST page also says the report supports Executive Order 14412 and OMB M-26-15.
- Source: https://csrc.nist.gov/pubs/ir/8547/final
- Publisher: NIST. Date: October 2026 (final 27 October 2026).
- Confidence: Primary for the date and status. The deprecation and disallowance dates below are secondary.
- Supports: the final status and date.
- Does not support from this page: any RSA or ECC date. The page does not name either algorithm.
- Secondary reading of the report text (search summaries; the PDF could not be rendered here): quantum-vulnerable public-key algorithms are deprecated after 2030 and disallowed after 2035, for key establishment and signatures (RSA, ECDSA, EdDSA, finite-field and elliptic-curve DH). Source of the summary: https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-ir8547-pqc-transition-20261030-csa-st/ and https://sslinsights.com/nist-ir-8547/ (both secondary). The same summaries say the final report deprecates the 128-bit-and-above classical parameters after 2030, which differs from the 2024 draft. The 2024 draft is at https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8547.ipd.pdf.
- Open point: one summary says NIST expects no transition away from its 112-bit symmetric standards. That statement needs the full text before it is quoted.

**NSA CNSA 2.0 deadlines.** No primary NSA document was found in search. Every result was a vendor summary, mostly from Entrust.
- Secondary (Entrust summaries, published 2022 and later): networking equipment to prefer CNSA 2.0 by 2026 and use it exclusively by 2030; operating systems to prefer by 2027 and use exclusively by 2033; web browsers, servers and cloud to prefer by 2025 and use exclusively by 2033; software and firmware signing to use exclusively by 2030; all National Security Systems quantum-resistant by 2035.
- Example source: https://www.entrust.com/resources/learn/what-is-cnsa-2-0 (secondary).
- Conflict: one summary gives a 2025 start for signing and a 2030 exclusive date; another gives 2025 and 2033 for browsers and cloud. These dates must be checked against the NSA advisory before use. The NSA page itself was not located.

**UK NCSC milestones: 2028, 2031, 2035.** The NCSC timeline sets three milestones. 2028: define migration goals, run a full discovery exercise, build an initial plan. 2031: complete early, highest-priority migration work and refine the plan into a full roadmap. 2035: complete migration of all systems, services and products, with a small set of rarely used technologies that may be harder.
- Source: https://www.ncsc.gov.uk/guidance/pqc-migration-timelines
- Publisher: UK National Cyber Security Centre. Date: news coverage dates the original to 20 March 2025. A later version appears under a path dated 2026-08.
- Confidence: Secondary. The guidance page appeared in search results with this content, but I did not open it.

**EU Coordinated Implementation Roadmap for PQC, June 2025, with 2026 and 2030 dates.** The Commission's Recommendation dates from 11 April 2024. The roadmap was published on 23 June 2025.
- Source for dates: https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography
- Publisher: European Commission. Date: 23 June 2025.
- Confidence: Primary for the publication date. The milestones below are secondary.
- Milestones (from the ENISA slides, https://www.enisa.europa.eu/media/57522, and the Commission news release, https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography): all Member States begin transition by end of 2026, with national roadmaps defined; critical infrastructure including finance transitions for high-risk use cases no later than end of 2030; all migrations finished by 2035 (2035 comes from the ENISA slides only).
- Discrepancy: one ENISA deck dates the 2030 milestone as 21 December 2030. Other sources give 31 December 2030. The official roadmap text should settle this.
- Pending: proposal COM(2026) 13 would add an explicit PQC requirement to NIS2 (secondary, ENISA slides). The Commission page says a Quantum Act proposal was adopted in November 2026 (secondary, search summary; not verified).

**US: NSM-10, OMB M-23-02, and the $7.1 billion estimate.**
- OMB M-23-02 (November 2022) required agency inventories and migration cost assessments. Source: https://www.whitehouse.gov/wp-content/uploads/2022/11/M-23-02-M-Memo-on-Migrating-to-Post-Quantum-Cryptography.pdf (the PDF was not opened; search summary only).
- The $7.1 billion figure: OMB's July 2024 report estimated the government-wide cost of migrating prioritized systems at about $7.1 billion for 2025 to 2035. The report calls the figure a rough order of magnitude. It excludes national security systems. Source: search summary of the OMB report (secondary). The primary OMB report was not located. Source to cite if retrieved: https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/REF_PQC-Report_FINAL_Send.pdf (listed in search; not opened).
- Superseded: OMB M-26-15 (published 24 June 2026, per search summary) implements Executive Order 14412 (22 June 2026, per search summary). NIST IR 8547 cites both. Source for the M-26-15 existence: https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf (listed in search; not opened). The M-26-15 deadline for high-value systems is 31 December 2030 for quantum-resistant key establishment, per the NIST IR 8547 summaries (secondary).
- The $7.1 billion figure predates M-26-15 and may not reflect current federal planning.

---

## 2. How close a quantum attack is

**Gidney, RSA-2048 with fewer than one million noisy qubits in under a week, May 2025.**
- Source: https://arxiv.org/abs/2505.15917
- Publisher: arXiv, author Craig Gidney (Google Quantum AI). Submitted 21 May 2025.
- Confidence: Primary (abstract opened).
- Supports: the abstract's claim that "a 2048 bit RSA integer could be factored in less than a week by a quantum computer with less than a million noisy qubits." The estimate assumes a uniform gate error rate of 0.1%, a surface-code cycle time of 1 microsecond, and a control reaction time of 10 microseconds.
- Does not support: that such a machine exists or has been built. The paper is a resource estimate. The 2019 Gidney and Ekerå estimate was about 8 hours on 20 million qubits (secondary, from search listings).

**Expert survey: Global Risk Institute, Quantum Threat Timeline 2025.**
- Source: https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/
- Publisher: Global Risk Institute with evolutionQ. Date: 2025 edition (one source dates a report to April 2026 and calls it the seventh edition; the date labels conflict).
- Confidence: Secondary. The publisher page was cited in search, but I did not open it.
- Reported figures (secondary): 26 experts surveyed; probability of a cryptographically relevant quantum computer 28 to 49% within 10 years and 51 to 70% within 15 years. Co-author Michele Mosca cited 33% for arrival before 2035 (https://www.telecomtv.com/content/security/could-q-day-be-an-existential-threat-to-digital-economies-52754/amp/, secondary).
- Does not support: that any of these probabilities is a measured quantity. They are expert judgments.

**Harvest now, decrypt later.** Europol's Quantum Safe Financial Forum named store-now-decrypt-later attacks as its main concern in its call to action of 7 February 2025.
- Source: https://europol.europa.eu/media-press/newsroom/news/call-for-action-urgent-plan-needed-to-transition-to-post-quantum-cryptography-together
- Publisher: Europol. Date: 7 February 2025.
- Confidence: Secondary for the content (search summary of the Europol release and coverage). The Europol release itself was not opened.
- Supports: the named threat and the call for a plan. Europol estimates capable quantum computers could arrive in 10 to 15 years (secondary).
- Does not support: any specific date for a capable machine.

---

## 3. How AI affects it

No credible source found shows AI accelerating cryptanalysis. Searches for LLM-based or AI-based attacks on cryptographic algorithms returned nothing with a primary source.

What the search did find:
- **LLM-generated cryptographic code is often insecure.** An empirical study of LLM-generated Rust cryptographic code found vulnerabilities in 32 of 56 compiled samples, or 57.1%. Source: https://arxiv.org/abs/2604.27001 (arXiv, EASE 2026 per the listing; preprint; not opened in full). This supports a claim about AI-written code, not about AI attacks.
- **LLM-based vulnerability discovery is an active research area.** The OpenAnt paper describes an LLM pipeline that produced 190 vulnerability candidates across the repositories it evaluated, including OpenSSL, where it reported relatively few confirmed findings (https://arxiv.org/abs/2606.19149, arXiv preprint, 2026, not opened in full). The Chai paper (https://arxiv.org/pdf/2606.26933) is on agentic discovery of cryptographic misuse. Its text was not readable in search, so I make no claim about its results.
- **Peer review.** These are preprints. Their peer-review status was not checked.

Report honestly: the evidence that AI changes the pace of cryptanalysis is thin. The evidence that AI tools find bugs in cryptographic and general code is preprint-level.

---

## 4. Financial-sector statements

**G7 Cyber Expert Group statement on a coordinated roadmap for PQC in finance, January 2026.**
- Source: https://www.gov.uk/government/publications/advancing-a-coordinated-roadmap-for-the-transition-to-post-quantum-cryptography-in-the-financial-sector
- Publisher: UK HM Treasury on behalf of the G7 Cyber Expert Group (US Treasury announced it on 12 January 2026). Date: published 13 January 2026 (UK page).
- Confidence: Secondary. Not opened.
- Supports: the roadmap exists, is dated January 2026, and has a six-phase framework that starts with a comprehensive cryptographic asset inventory (secondary). It names 2035 as a widely cited target (secondary).
- Does not support: that it creates binding obligations. The roadmap is non-binding and does not set regulatory expectations (secondary, search summaries).

**BIS Project Leap Phase 2, "Quantum-proofing payment systems," 11 December 2025.**
- Source: https://www.bis.org/publications/project-leap-phase-2-quantum-proofing-payment-systems
- Publisher: BIS Innovation Hub with Banque de France, Bank of Italy, Deutsche Bundesbank, Nexi-Colt and Swift. Date: 11 December 2025.
- Confidence: Secondary for the content. Not opened.
- Supports: post-quantum signatures were tested in a live Eurosystem TARGET2 liquidity-transfer flow. The report states "All test scenarios were successfully executed, demonstrating the feasibility of migrating payment systems to post-quantum cryptography" (quoted in search summary). The tests found significant performance differences between classical and post-quantum algorithms (secondary).
- Does not support: that migration is complete or cheap. The project page lists the project as ongoing.

**Europol Quantum Safe Financial Forum.** Call to action, 7 February 2025 (see section 2). Membership includes central banks in the US, Europe and the UK, plus firms such as Barclays, BNP Paribas and Mastercard (secondary). A 2026 Europol report, "Prioritising Post-Quantum Cryptography Migration Activities in Financial Services," was produced with the FS-ISAC PQC working group (secondary; title and date only, not opened).

**FS-ISAC PQC papers.**
- "The Timeline for Post-Quantum Cryptographic Migration," September 2025. Position paper with FS-ISAC's PQC working group, Canada's CFDIR quantum-readiness group and the Quantum Safe Financial Forum. Argues for a synchronized sector plan and notes dependence on vendors. Source: https://www.fsisac.com/hubfs/Knowledge/PQC/PQC%20Timelines.pdf (listed in search; not opened). Confidence: secondary.
- "Building Cryptographic Agility in the Financial Sector," October 2024. Source: https://www.fsisac.com/pqc-crypto-agility (secondary).
- "The Impact of Quantum Computing on the Payment Card Industry," 2025 (secondary).
- Does not support: a 2026 FS-ISAC PQC paper. None was found.

**PCI DSS 4.0 Requirement 12.3.3: cryptographic inventory.** The requirement calls for a documented, reviewed inventory of cipher suites and protocols in use, reviewed at least every 12 months, with purpose and location recorded. It also expects a documented strategy for responding to changing cryptographic vulnerabilities.
- Source: PCI SSC document for PCI DSS v4.0 (https://www.pcisecuritystandards.org/day-1_t2_7_pci-dss-v4-0_final/ was listed in search; not opened).
- Publisher: PCI Security Standards Council.
- Confidence: Secondary for the requirement text.
- Timing: sources disagree. One says the requirement became mandatory on 31 March 2025, and another says it was a best practice until that date. The PCI SSC text should settle this.

**DORA (Regulation (EU) 2022/2554) Article 6 and the encryption RTS.** Article 6 requires policies and protocols for strong authentication and for protecting cryptographic keys, with encryption set by data classification and ICT risk assessment results. Delegated Regulation (EU) 2024/1774 requires financial entities to adopt a documented encryption and cryptographic controls policy covering data at rest and in transit, and network connections.
- Sources: https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng (DORA, Official Journal) and https://eur-lex.europa.eu/eli/reg_del/2024/1774 (RTS).
- Publisher: European Union, Official Journal.
- Confidence: Secondary. The search returned fragments with uncertain paragraph numbers. I did not read the full text.
- Does not support: an explicit cryptographic inventory requirement in DORA. The encryption policy and ICT asset identification are adjacent to inventory. The exact article numbers must be verified in the Official Journal text before any claim is made about DORA.

**Regulator deadlines that apply to banks or insurers.** The sources found set no binding post-quantum date for banks or insurers. The EU roadmap's 2030 date for critical infrastructure includes finance (secondary, ENISA slides). The G7 roadmap is non-binding (secondary). The US federal dates in M-26-15 apply to federal systems, not private banks (secondary). Gap: no national banking supervisor's binding deadline was found. Insurance regulators were not searched.

---

## 5. Why legacy systems are hard to migrate

**Cryptographic inventory and discovery counts.** No source found gives how many cryptographic instances a large enterprise holds, or what share of cryptography is hard-coded. Vendor pages (Sectigo, Encryption Consulting, Keyfactor) describe blind spots qualitatively. The academic benchmark Cryben (https://arxiv.org/pdf/2608.04857, 2026) evaluates occurrence-level discovery, but its results were not readable. HSBC Ventures published "Cryptographic Inventory: Deriving Value Today, Preparing for Tomorrow" in 2025 (https://www.ventures.hsbc.com/-/media/ventures/250602-cryptographic-inventory-deriving-value-today-preparing-for-tomorrow-2025.pdf). That document was not opened, and it may contain counts. Check it.

**Mainframe and COBOL specifics.** No sourced quantitative material found. The 2026 arXiv case study on Bankdata (a Danish IT provider, https://arxiv.org/html/2604.00936v1) says COBOL and mainframe environments are associated with rigidity, proprietary toolchains and long release cycles. It states this as a general observation, not as measured data.

**Crypto-agility gaps and hardware security modules.** FS-ISAC's "Building Cryptographic Agility" paper defines the term for finance (secondary). ABI Research has a market report on HSM vendors' PQC support and FIPS status (https://www.abiresearch.com/market-research/insight/7786733-the-state-of-pqc-support-from-hsm-oems-fip), which is gated and was not read.

**FIPS 140-3 validation queue at CMVP.** This is the least consistent set of figures found.
- FedRAMP FAQ (official, secondary): as of July 2026, 285 modules in active review and 234 in laboratory testing. Source: https://help.fedramp.gov/hc/en-us/articles/53386638354843-Q-Will-FedRAMP-provide-guidance-on-the-sunsetting-of-FIPS-140-2-What-do-I-do-if-our-planned-140-3-Module-is-not-yet-approved
- A summary of CMVP reporting (secondary, not confirmed on csrc.nist.gov) gives a queue backlog of 180 days in January 2026, with a target of near-zero backlog by 1 July 2026.
- A 2025 OpenSSL conference deck projected about six months of queue by end of 2025 (https://archive.openssl-conference.org/2025/presentations/Jason_Lawlor_OpenSSL_Presentation_JL_October_5_2025.pdf, not opened).
- Consultancy and vendor pieces give 12 to 18 months of queue and 18 to 30 months end to end. These are marketing sources and should not be cited as official.
- Gap: the current CMVP queue figure must be taken from csrc.nist.gov/projects/cmvp directly.

**Time or cost to migrate one application or one enterprise.** No peer-reviewed or government per-application figure found. The sources found:
- A vendor PQC migration guide (search result from a vendor blog; the author was not confirmed; secondary): code changes of about $50K for a modern microservice with abstracted crypto calls, and $500K or more for a legacy system with embedded cryptography. The same source says algorithm changes are 10 to 20% of cost. Source type: vendor. Not usable as evidence without a primary study.
- A vendor budget calculator (secondary): $7M to $12M for an organization with 2,500 certificates, 100+ HSMs and 200+ applications. Source type: vendor. It covers more than applications.
- An academic framework paper (https://arxiv.org/pdf/2307.06520) states that the exact cost and time of such migration is unknown. Source type: academic. This is the only neutral statement of uncertainty found.
- The OMB $7.1 billion figure (section 1) is the only government estimate. It is program-wide, not per application.

---

## 6. Manual verification and change control in regulated companies

**Patch latency, Verizon DBIR.**
- 2025 DBIR: median time to fully remediate edge-device vulnerabilities was 32 days, and 54% of edge-device vulnerabilities were fully remediated. The median for all known exploited vulnerabilities (KEVs) was 38 days, with 38% fully remediated. Source: Verizon 2025 DBIR, via secondary coverage (https://blog.qualys.com/qualys-insights/2025/04/22/the-verizon-2025-data-breach-investigations-report-dbir-six-trends-you-cant-ignore; https://www.greynoise.io/blog/verizon-dbir-2025-edge-kevs-increasingly-left-unpatched-exploited). Publisher: Verizon. Date: April 2025. Confidence: secondary.
- 2026 DBIR: 26% of KEV vulnerabilities fully remediated in 2025, down from 38%. The median remediation time rose from 32 days to 43 days. Source: 2026 DBIR coverage by Tenable (https://tenable.com/blog/key-findings-from-the-verizon-dbir-2026), TechTarget (https://www.techtarget.com/cybersecurity/news/366643420/Verizon-2026-DBIR-6-key-takeaways-for-CISOs?amp=1) and SecurityWeek (https://www.securityweek.com/verizon-dbir-2026-vulnerability-exploitation-overtakes-credential-theft-as-top-breach-vector/). Confidence: secondary. The 2026 report page was opened and confirms the reporting window (1 November 2024 to 31 October 2025, https://www.verizon.com/business/resources/reports/dbir/).
- Tenable's analysis of 17 edge-device CVEs named in the DBIR gives an average remediation of 213 days (https://ar.tenable.com/blog/verizon-2025-dbir-tenable-research-collaboration). This is an average, not a median, and it is not comparable to Verizon's median.
- Does not support: any figure for cryptographic change. These are times to remediate vulnerabilities in general, not the time to test and approve a cryptographic change.

**Patch latency, Edgescan.**
- 2025 Vulnerability Statistics Report: mean time to remediate was 74.3 days for application vulnerabilities and 54.8 days for network and infrastructure vulnerabilities. 45.4% of discovered vulnerabilities remained unpatched after 12 months (secondary: Edgescan article, https://www.edgescan.com/inside-the-2025-verizon-dbir/ and related Edgescan pages). Source report: https://www.edgescan.com/intel-hub/stats-report/ (PDF not read past its contents). Publisher: Edgescan. Date: April 2025.
- Edgescan 2026 report: 54.81 days mean time to remediate for high and critical application and API vulnerabilities in 2025 (secondary).

**Change control, release cycles, and testing effort in banks.** No survey or study was found that measures bank change-approval board cycle length, testing hours per change, or approval time per change. The sources found are:
- The Bankdata case study (arXiv 2604.00936, 2026, academic): changes to COBOL source or deployment procedures "must undergo rigorous testing, review, and auditing." General observation, no figures.
- A teaching case in a COBOL textbook (datafield.dev, search result): an average test cycle of five business days for a single batch program change, and three to four weeks for complex multi-program changes. Source type: textbook illustration. The source describes itself as illustrative, so it cannot be cited as data.
- Another teaching case: one bank's deployment cycle fell from 14 days to 3 days after moving to Git-based CI/CD. Source type: textbook illustration.
- ING's COBOL-to-Java case: side-by-side testing with more than 2 billion transactions extended a full migration to 18 months (secondary, softwaremining.com).

**Regulator expectations behind manual sign-off.** Not researched in depth in this pass. DORA Article 9 and the RTS on ICT change management would be the next source to check. No text was read for this item.

**Tyler's figures.** The claim that each patch can take months and hundreds of hours of human verification is not supported by any source found. The DBIR medians support "weeks to about six weeks" for remediating known exploited vulnerabilities, and "months" for the tail of unpatched items (Edgescan: 45.4% unpatched after 12 months). They do not measure verification hours.

---

## Claims the evidence does not support

1. Any figure for hours of human verification per cryptographic change. No source found.
2. Any figure for months per cryptographic migration of one application. No primary source found. Vendor estimates exist and are not usable.
3. That a large enterprise has a specific count of cryptographic instances, or a specific share of hard-coded cryptography. No source found.
4. That AI accelerates cryptanalysis. No credible source found. AI-based vulnerability discovery is preprint-level evidence. LLM-written cryptographic code was found insecure in 57.1% of one study's samples. That is a claim about AI-written code.
5. That a cryptographically relevant quantum computer exists or is near-certain by a given year. The Gidney paper is an estimate, and the GRI figures are expert opinion.
6. That the 2035 NIST disallowance is confirmed in primary text. The 2030 and 2035 dates come from secondary summaries of the report. The PDF could not be read here.
7. That DORA contains an explicit cryptographic inventory requirement. The article text was not read in full.
8. That PCI DSS 12.3.3 has been mandatory since 31 March 2025 without qualification. Sources disagree.
9. That the $7.1 billion federal estimate reflects 2026 planning. It predates EO 14412 and M-26-15.
10. That the CMVP queue is a specific number of days today. The sources conflict and the official queue page was not read.
11. That the CNSA 2.0 signing deadline is 2025 or 2030. Sources conflict, and no NSA primary document was located.
12. That binding bank or insurance regulators have set a post-quantum deadline. None found.
13. That the Verizon 2025 edge-device median applies to cryptographic changes. It measures vulnerability remediation.
14. That the Tenable 213-day figure is a median. It is an average.

---

## Candidate on-screen statements (proposals only, 15 words or fewer)

1. "NIST published the first three post-quantum standards on 13 August 2024." (9 words.) Source: https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards (NIST, 13 August 2024, primary.)

2. "One 2025 estimate puts breaking RSA-2048 under a week with fewer than one million qubits." (15 words.) Source: https://arxiv.org/abs/2505.15917 (Gidney, arXiv, 21 May 2025, primary. Note: an estimate, not a demonstrated machine.)

3. "Only 26% of known exploited flaws were fully remediated in 2025." (11 words.) Source: 2026 Verizon DBIR, via Tenable and SecurityWeek coverage (secondary; verify against the DBIR PDF before use).

4. "The EU asks member states to protect critical infrastructure against quantum attack by 2030." (14 words.) Source: https://www.enisa.europa.eu/media/57522 (ENISA slides; roadmap published 23 June 2025 per https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography). Verify the 2030 wording against the roadmap text.

5. "NIST's final transition report sets 2030 and 2035 deadlines for quantum-vulnerable public-key algorithms." (14 words.) Source: https://csrc.nist.gov/pubs/ir/8547/final (NIST, 27 October 2026). Verify the deadlines in the PDF before use; the page itself gives no dates.

---

## Gaps to close before any of this is published

- NIST IR 8547 PDF: confirm the 2030 and 2035 sentences and the 112-bit symmetric statement. The PDF could not be rendered in this session.
- NIST csrc page for FIPS 207 (HQC): confirm the current draft status. The cited URL returned 404.
- NSA CNSA 2.0 advisory on nsa.gov: confirm each date. Current sources are vendor summaries and conflict.
- EU roadmap PDF: confirm the 2026, 2030 and 2035 milestones and the 2030 date (21 or 31 December).
- NCSC timelines page: confirm the 2028, 2031 and 2035 wording and the current version.
- GRI Quantum Threat Timeline 2025 report: confirm the survey figures and the edition date.
- G7 CEG roadmap PDF and BIS Leap Phase 2 report: read the text rather than summaries.
- DORA Article 6 and 9 and the RTS 2024/1774 articles: confirm paragraph numbers.
- PCI DSS v4.0.1 text: confirm 12.3.3 and its effective date.
- CMVP queue page (csrc.nist.gov/projects/cmvp): current queue count.
- Verizon 2026 DBIR PDF: confirm 43-day KEV median and 26% figure; find any edge-device 2026 figure.
- Edgescan 2025 PDF: confirm the overall MTTR.
- HSBC Ventures cryptographic inventory report (2025): check for counts of cryptographic assets.
- Cryben benchmark (arXiv 2608.04857): check for enterprise counts or hard-coded share.
- Any bank or insurer change-management survey (Gartner, Forrester, regulator publications): none found. This is the largest gap for item 6.
- Any AI-cryptanalysis study: none found after two rounds of search.
