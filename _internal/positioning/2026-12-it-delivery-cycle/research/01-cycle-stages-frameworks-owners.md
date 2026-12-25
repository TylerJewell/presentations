# Research 01: What defines the enterprise IT solutions delivery cycle

Date of research: 2026-12-12.
Scope: stages, frameworks that codify them, owners, gating, and planning calendar. Measured durations and vendor language are out of scope for this thread.

Status key used below: READ (page fetched and text seen), SNIPPET (search-result text only), SECONDARY (figure or text reported by a third party; the third party is named).

Several primary sources returned HTTP 403, 404, or a login redirect. Those are listed in the source register and in "Could not confirm." No figure in this file rests on a page that was not read or seen as a snippet.

---

## 1. Stage table

The stage list below merges the candidate list in the brief. Where a stage is not named in any source read, the row says so.

| Stage | Names used | Owner / approver | Artifact produced | Gate that ends it | Framework references |
|---|---|---|---|---|---|
| Demand intake and portfolio planning | "Portfolio planning," "portfolio kanban" (SAFe), "Strategy and investment funding" (SAFe LPM) | Portfolio or investment body. Owner named in source: "Lean Portfolio Management" function (SAFe). CIO/PMO owner is not confirmed in a read source. | Portfolio backlog; funding decision | Investment or funding decision. Exact gate form not confirmed. | SAFe LPM (READ, see section 2); COBIT APO05 (not confirmed in a read source) |
| Business case | "Business case" (general usage; not confirmed in a read framework page) | Business owner sponsors. Approval body not confirmed. | Business case | Funding gate (Stage-Gate "Gate" definition, READ) | Stage-Gate (READ) |
| Annual budgeting and funding | "Annual budget," "rolling forecast" (BBRT, SNIPPET) | CFO / FP&A; investment committee (role not confirmed in a read source) | Budget; funding allocation | Budget approval (annual) | BBRT rolling forecast (SNIPPET, SECONDARY); COBIT APO06 (not confirmed) |
| Resourcing, allocation, and vendor procurement | "Capacity allocation" (SAFe guardrail, SNIPPET); "procurement" (general) | Portfolio or value-stream owner; procurement / vendor management (owner not confirmed) | Allocation plan; contract | Not confirmed | SAFe Lean Budget Guardrails (SNIPPET) |
| Requirements | "Requirements," "requirements management" (TOGAF ADM, Phase Preliminary/Requirements Management, name only, SNIPPET) | Business owner; product owner. | Requirements specification | Requirements sign-off (general practice; not confirmed in a read source) | COBIT BAI02 (not confirmed in a read source) |
| Architecture and design review | "Architecture review," "design authority," "Architecture Board" (TOGAF, SNIPPET) | Enterprise architecture board / design authority | Architecture decision record; compliance recommendation or dispensation (TOGAF Phase G outputs, SNIPPET) | Architecture compliance review. Architecture Board sign-off (SNIPPET, vendor guide) | TOGAF ADM Phase G (SNIPPET) |
| Build | "Build," "solution build" (COBIT BAI03, not confirmed in a read source) | Delivery team; product owner | Code; build record | Code review and merge (general practice; not confirmed) | DORA "change lead time" starts at commit (READ) |
| Testing, QA, UAT | "Testing," "QA," "UAT" | QA; business owner for UAT (general practice; not confirmed in a read source) | Test evidence | Test exit criteria (not confirmed in a read source) | SOX ITGC change evidence (SNIPPET); FFIEC DA&M (SNIPPET) |
| Security review and risk / compliance review | "Security review," "risk assessment" (EU DORA Art. 9(4)(e), SECONDARY); "Authorization" (NIST SP 800-37, name only) | CISO / security architecture; second-line risk and compliance (role not confirmed in a read source) | Security assessment; risk assessment | Security review sign-off (not confirmed) | NIST SP 800-218 SSDF (SNIPPET); NIST SP 800-37 Rev. 2 (READ, name and year only) |
| Change advisory board and release management | "Change enablement" (ITIL 4, SNIPPET); "change authority" (ITIL, SNIPPET); "CAB" (SNIPPET); "release management" (ITIL 4, SNIPPET) | Change authority; CAB; release manager (ITIL 4 roles, SNIPPET) | Change request; change approval record | Change authorization. ITIL names three change types: standard (pre-approved), normal (needs change authority), emergency (separate authority) (SNIPPET) | ITIL 4 change enablement (SNIPPET); DORA EU Art. 9(4)(e) "approved by appropriate lines of management" (SECONDARY) |
| Deployment | "Deployment management" (ITIL 4, SNIPPET); "deployment" | Deployment management; release manager (SNIPPET) | Deployment record | Go/no-go decision (SNIPPET: release and go/no-go terms appear in vendor summaries; primary ITIL text not read) | ITIL 4 deployment management (SNIPPET); DORA change lead time ends at production deployment (READ) |
| Data migration and cutover | "Cutover" (general usage) | Data owners; operations (not confirmed in a read source) | Migration plan; reconciliation evidence | Cutover approval (not confirmed) | Not confirmed in any read source |
| Hypercare / early life support | "Early life support" (ITIL 4, SNIPPET); "hypercare" (general usage) | Deployment management is responsible for ELS for each deployment (SNIPPET). Handoff to service operations ends it (SNIPPET). | Handoff record | Formal transition of support to Operations (SNIPPET) | ITIL 4 (SNIPPET) |
| Operate and maintain | "Service operations," "operate" (ITIL 4, name only) | Service owner; operations / SRE (role not confirmed in a read source) | Service records; incident and change records | Not applicable (ongoing) | DORA change fail rate and recovery time (READ) |
| Decommission | "Retirement," "decommission" (general usage; NIST SP 800-37 system life cycle, name only) | Service owner; CIO (not confirmed) | Retirement record | Not confirmed | Not confirmed in any read source |

Note on the table: owner and artifact cells that are not marked READ or SNIPPET come from general practice. They are not sourced in this file. They need a source before they appear in the positioning study.

---

## 2. Framework entries

**ITIL 4 (AXELOS / PeopleCert, 2019).** ITIL 4 names change enablement as a management practice. It replaced the ITIL v3 change management process (SNIPPET, vendor summaries only). It defines change types as standard, normal, and emergency changes, with a change authority approving normal changes (SNIPPET). Release management and deployment management are separate practices. Deployment management is responsible for early life support for each deployment (SNIPPET). The AXELOS primary page was read as a title only (READ, empty body). Primary ITIL text was not confirmed.

**SAFe (Scaled Agile, Inc.).** Lean Portfolio Management "aligns strategy and execution by applying Lean and systems thinking approaches" and covers "strategy and investment funding, Agile portfolio operations, and governance" (READ, framework.scaledagile.com, page notes it is superseded). SAFe funds value streams rather than projects (SNIPPET). Lean Budget Guardrails set spending policy within a portfolio (SNIPPET). PI planning cadence is reported as 8 to 12 weeks in one vendor source and 10 to 12 weeks in another (SNIPPET, sources disagree; SAFe primary text on PI length not read).

**PMBOK / PMI.** The PMBOK Guide 7th edition is organized around 12 principles and 8 performance domains (SNIPPET, third-party summaries). The 7th edition states that the framework applies to predictive, agile, and hybrid approaches (SNIPPET). The 7th edition describes life cycles as linear, iterative, or hybrid (SNIPPET). The pmi.org pages returned HTTP 403. The phrase "phase gate" was not found in any PMI text read. Phase gate language in this file therefore comes from Stage-Gate, not PMI.

**TOGAF ADM (The Open Group).** The ADM has a preliminary phase, phases A through H, and requirements management (SNIPPET). Phase G is Implementation Governance. Its objective is that implementation projects conform to the target architecture (SNIPPET, opengroup.org chapter 11 via search summary). Compliance reviews and dispensations are Phase G outputs (SNIPPET). Phase G closes with a post-implementation review (SNIPPET). The opengroup.org ADM chapter 2 page redirected to a login and was not read.

**Stage-Gate (Robert Cooper).** A stage is "a prescribed set of parallel, cross-functional tasks" (READ, stage-gate.com overview). A gate is "a go/kill and resource-allocation decision point" (READ, same page). Typical gate outcomes are Go, Kill, Hold, or Recycle (READ). The model is described as "logical, linear and sequential," and the same page says "there is much iteration and circling around" (READ). The page also says gates are "forward-looking" and not status reviews (READ).

**COBIT 2019 (ISACA).** The ISACA COBIT page read was the COBIT 7 page, not COBIT 2019 (READ, isaca.org/resources/cobit; it names five domains and forty objectives for COBIT 7). BAI01 through BAI07 and APO05 and APO06 were not confirmed in any read source.

**DORA metrics (DevOps Research and Assessment, dora.dev).** The current metric is "change lead time," defined as "The amount of time it takes for a change to go from committed to version control to deployed in production." (READ, dora.dev/guides/dora-metrics, last updated January 5, 2026). The clock starts at commit to version control and stops at production deployment (READ). The page does not state what the metric excludes. By the wording read, the metric does not cover time before the commit: requirements, funding, design, and approval before the first commit fall outside it. DORA has five metrics as of this page: change lead time, deployment frequency, failed deployment recovery time, change fail rate, and deployment rework rate (READ). The four-metric set in the 2018 book Accelerate is cited by name only (READ, itrevolution.com; book published 2018, March 27).

**Value stream management and Flow Framework (Mik Kersten).** The Flow Framework has four flow metrics: Flow Time, Flow Efficiency, Flow Velocity, and Flow Load (SNIPPET, flowframework.org search result and vendor summaries). Flow Time runs from "work start" to "work complete," including wait time (SNIPPET). Flow Efficiency is active time divided by total flow time (SNIPPET; one source gives the formula). The book is *Project to Product* (READ, itrevolution.com product page, published November 20, 2018 per the page; the page also records the March 2018 date for Accelerate). Gartner glossary defines a value stream as "the sequence of activities needed to deliver a product, service, or experience to a customer" (SNIPPET, gartner.com glossary result). A Gartner definition of value stream management was not found (SNIPPET search summary).

**Product operating model (Gartner).** A 2019 Gartner press release reports that product-centric delivery was used for 40 percent of work in 2018 and was predicted to reach 80 percent by 2022 (SNIPPET, gartner.com press release search summary). Gartner's 2019 survey headline is "85 percent of organizations favor a product" (SNIPPET, title only). A Gartner 2026 roadmap on IT operating model redesign exists (SNIPPET, gartner.com document search). No current Gartner adoption percentage was read.

**NIST SP 800-218 (SSDF).** Version 1.1 is the final version, published February 2022 (SNIPPET, csrc.nist.gov and CISA search results). It is a set of "fundamental, sound practices for secure software development" (SNIPPET, CISA). A Rev. 1 initial public draft carries a document history entry dated 12/17/25 (SNIPPET). SP 800-218A covers generative AI, released July 2024 (SNIPPET).

**NIST SP 800-64 (SDLC security).** Rev. 2 was withdrawn on May 31, 2019 (SNIPPET, csrc.nist.gov withdrawal notice). The notice points to SP 800-160 Volume 1 for current system life cycle guidance (SNIPPET).

**NIST SP 800-37 Rev. 2 (RMF).** Published December 2018 (READ, csrc.nist.gov/pubs/sp/800/37/r2/final). The title is "Risk Management Framework for Information Systems and Organizations: A System Life Cycle Approach for Security and Privacy" (READ). The fetched abstract page mentions "system and common control authorizations" (READ). The Authorize step's text was not read.

**SR 11-7 and its replacement (Federal Reserve, OCC, FDIC).** SR 26-2, "Revised Guidance on Model Risk Management," is dated April 17, 2026 (READ, federalreserve.gov/supervisionreg/srletters/SR2602.htm). It "supersedes and replaces SR letter 11-7, Guidance on Model Risk Management (issued April 4, 2011)" (READ). It also supersedes SR 21-8 (READ). SR 11-7 itself was not read; its text was reported by search summary only (SNIPPET): three elements are development/implementation/use, validation, and governance/policies/controls.

**FFIEC IT Examination Handbook, Development, Acquisition, and Maintenance (DA&M) booklet.** Issued August 2024 and replaces the 2004 Development and Acquisition booklet (SNIPPET, FDIC FIL-60-2024 and OCC Bulletin 2024-26 search summaries). The FDIC describes its scope as "governance of DA&M risks, enterprise IT development planning and design, acquisition of IT systems and components, and maintenance and change control" (SNIPPET). The booklet itself returned HTTP 403 and was not read.

**EU DORA (Regulation (EU) 2022/2554), Article 9(4)(e).** The EUR-Lex page returned an empty body. The text below comes from a third-party site, digital-operational-resilience-act.com, which does not claim official status (SECONDARY). Quoted text: "implement documented policies, procedures and controls for ICT change management, including changes to software, hardware, firmware components, systems or security parameters, that are based on a risk assessment approach and are an integral part of the financial entity's overall change management process, in order to ensure that all changes to ICT systems are recorded, tested, assessed, approved, implemented and verified in a controlled manner" (SECONDARY). Also: "the ICT change management process shall be approved by appropriate lines of management and shall have specific protocols in place" (SECONDARY). The text must be checked against EUR-Lex before use.

**SOX ITGC change management.** Practitioner sources describe the change domain as covering request, approval, testing, and production steps, with approval before deployment and independence between builder and approver (SNIPPET, vendor blogs). No PCAOB or COSO primary text was read.

---

## 3. Owners (where a source supports them)

| Owner | Source status |
|---|---|
| Change authority (person, team, or rule) | ITIL 4 change enablement (SNIPPET, vendor summaries) |
| CAB | ITIL 4 normal change evaluation (SNIPPET) |
| Release manager, deployment management | ITIL 4 (SNIPPET) |
| Architecture Board (compliance approval) | TOGAF Phase G (SNIPPET, vendor guides) |
| Investment or steering body | SAFe LPM "strategy and investment funding" (READ, role name only) |
| Second-line risk and first-line approver separation | SOX ITGC practitioner sources (SNIPPET) |
| Approval by appropriate lines of management | EU DORA Art. 9(4)(e) (SECONDARY) |
| CIO, PMO / EPMO, CFO / FP&A, procurement, CISO, internal audit, business owner for UAT, data owners | No framework source read that assigns these roles. COBIT RACI charts were not read. Treat as unconfirmed. |

---

## 4. Series and gates

- Stage-Gate describes gates as decision points between stages (READ). It describes stages as parallel tasks inside a stage (READ).
- The same Stage-Gate page describes the model as "logical, linear and sequential" and then states that iteration occurs (READ).
- ITIL change types differ by approval path. Standard changes are pre-approved. Normal changes require change authority evaluation. Emergency changes use a separate authority (SNIPPET).
- EU DORA requires approval of the ICT change management process by management lines (SECONDARY).
- PMI sequential phase-gate wording was not confirmed.

---

## 5. Annual planning and budget calendar

| Figure | Source | Status |
|---|---|---|
| Top performers complete the annual budget in 25 days or less; survey base more than 3,900 organizations | APQC blog, "4 tips faster and more effective budgeting process" (apqc.org; page returned 403) | SNIPPET |
| Top-quartile finance functions complete budgeting in about four weeks | BCG CFO Excellence database, as reported in a search result | SNIPPET |
| Annual budgeting typically takes one to three months | Venasolutions blog (vendor) | SNIPPET, vendor |
| Most finance teams need three months or more from kickoff to approval; 78 percent need three revisions | Getaleph 2026 survey (vendor) | SNIPPET, vendor |
| Some companies take six months or longer | Bain, as reported in a search result | SNIPPET |
| Some organizations start in June or earlier | CFO.com, as reported in a search result | SNIPPET |
| Rolling forecast extends at least five quarters; many go six | Beyond Budgeting Round Table (BBRT), as reported in secondary articles | SECONDARY; BBRT primary not read |
| A BCG publication says many companies use quarterly rolling forecasts with a five-quarter horizon | BCG 2021, "The Future Is Beyond Budgeting" (search result) | SNIPPET |

No source read gives the start month of the IT budget cycle for a typical enterprise. The Deloitte, PMI Pulse, and McKinsey planning-cycle pages returned 403 or did not yield a figure.

---

## 6. Source register

| # | Publisher | Title | Date / edition | URL | Figure or definition taken | Status |
|---|---|---|---|---|---|---|
| 1 | DORA (dora.dev) | DORA metrics guide | Last updated January 5, 2026 | https://dora.dev/guides/dora-metrics/ | "The amount of time it takes for a change to go from committed to version control to deployed in production." Five metrics named. | READ |
| 2 | NIST | SP 800-37 Rev. 2, RMF | December 2018 | https://csrc.nist.gov/pubs/sp/800/37/r2/final | Title and year. Authorize step text not read. | READ |
| 3 | Federal Reserve | SR 26-2, Revised Guidance on Model Risk Management | April 17, 2026 | https://federalreserve.gov/supervisionreg/srletters/SR2602.htm | "supersedes and replaces SR letter 11-7, Guidance on Model Risk Management (issued April 4, 2011)" | READ |
| 4 | Stage-Gate International | The Stage-Gate Model: an overview | Undated; copyright 2000-2026 | https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/ | "a go/kill and resource-allocation decision point"; "logical, linear and sequential"; "there is much iteration and circling around" | READ |
| 5 | Scaled Agile | Lean Portfolio Management | Undated; copyright 2026; page notes superseded | https://framework.scaledagile.com/lean-portfolio-management/ | "aligns strategy and execution by applying Lean and systems thinking approaches" | READ |
| 6 | ISACA | COBIT page | Undated | https://www.isaca.org/resources/cobit | Page covers COBIT 7: five domains, forty objectives. No COBIT 2019 text. | READ (wrong edition for the brief) |
| 7 | IT Revolution | Accelerate (book page) | 2018 (March 27) | https://www.itrevolution.com/product/accelerate/ | Names DORA metrics; four metrics not named on the page | READ |
| 8 | IT Revolution | Project to Product (book page) | 2018 (November 20) | https://itrevolution.com/product/project-to-product/ | "from project-oriented dinosaur to product-centric innovator" (book description) | READ |
| 9 | NIST | SP 800-64 Rev. 2 withdrawal notice | May 31, 2019 | https://csrc.nist.gov/news/2019/withdrawal-of-sp-800-64-rev-2 | Withdrawn; points to SP 800-160 Vol. 1 | SNIPPET |
| 10 | NIST | SP 800-218 SSDF | Final v1.1, February 2022 | https://csrc.nist.gov/pubs/sp/800/218/final | "a set of fundamental, sound practices for secure software development" (CISA summary) | SNIPPET |
| 11 | CISA | NIST SP 800-218 SSDF v1.1 recommendations | Undated | https://www.cisa.gov/resources-tools/resources/nist-sp-800-218-secure-software-development-framework-v11-recommendations-mitigating-risk-software | Recommends folding SSDF into development processes | SNIPPET |
| 12 | Gartner | Product-centric delivery press release | February 19, 2019 | https://www.gartner.com/en/newsroom/press-releases/2019-02-19-gartner-survey-finds-85-percent-of-organizations-favor-a-product | 40 percent of work in 2018; predicted 80 percent by 2022 | SNIPPET |
| 13 | Gartner | Glossary: value stream | Undated | https://gcom.pdo.aws.gartner.com/en/information-technology/glossary/value-stream | "the sequence of activities needed to deliver a product, service, or experience to a customer" | SNIPPET |
| 14 | Flow Framework | What is the Flow Framework? | Undated | https://flowframework.org/?p=346 | Flow Time, Flow Efficiency, Flow Velocity, Flow Load | SNIPPET (search result) |
| 15 | Planview (secondary, vendor) | Flow efficiency blog | Undated | https://blog.planview.com/flow-efficiency | Flow Efficiency as active time over total time | SECONDARY |
| 16 | AXELOS | ITIL page (change enablement) | Undated | https://www.axelos.com/certifications/itil-service-management/itil-4-practitioner-change-enablement | Page returned title only | READ (empty body) |
| 17 | AWS (well-architected) | Change enablement in ITIL 4 | Undated | https://docs.aws.amazon.com/wellarchitected/latest/change-enablement-in-the-cloud/change-enablement-in-itil4.html | Official ITIL purpose wording quoted there, per search summary | SECONDARY; not read |
| 18 | ITIL 4 release and deployment (vendor summaries) | Various | Undated | e.g. https://www.givainc.com/resources/itil/release-and-deployment-management/ | Release and deployment are separate practices; deployment owns ELS | SECONDARY |
| 19 | The Open Group | TOGAF Standard, Phase G | Undated | https://pubs.opengroup.org/togaf-standard/adm/chap11.html | Phase G conformance and post-implementation review (search summary) | SNIPPET |
| 20 | The Open Group | TOGAF ADM overview | Undated | https://pubs.opengroup.org/togaf-standard/adm/chap02.html | Redirected to login; not read | Not read |
| 21 | PMI | PMBOK Guide 7th edition | 2021 | https://www.pmi.org/standards/pmbok | HTTP 403 | Not read |
| 22 | PMI | Pulse of the Profession | Undated | https://www.pmi.org/learning/thought-leadership/pulse | HTTP 403 | Not read |
| 23 | PMBOK 7th edition summaries (third party) | 12 principles, 8 domains | 2021 | https://www.projecttimes.com/?p=11634 | 12 principles and 8 performance domains | SECONDARY |
| 24 | Federal Reserve | SR 11-7 | April 4, 2011 | https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm | HTTP 404 on fetch; text reported by search summary: development/implementation/use, validation, governance | SNIPPET; superseded by row 3 |
| 25 | FFIEC | IT Handbook, DA&M booklet | August 2024 | https://ithandbook.ffiec.gov/it-booklets/development-acquisition-and-maintenance/ | HTTP 403 | Not read |
| 26 | FDIC | FIL-60-2024 | 2024 | https://fdic.gov/news/financial-institution-letters/2024/updated-ffiec-it-examination-handbook-development | DA&M scope sentence | SNIPPET |
| 27 | EUR-Lex | Regulation (EU) 2022/2554 (DORA) | 2022 | https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng | Empty body on fetch | Not read |
| 28 | digital-operational-resilience-act.com (third party, not official) | DORA Article 9 | Undated | https://www.digital-operational-resilience-act.com/Article_9.html | Art. 9(4)(e) quoted in section 2 | SECONDARY |
| 29 | SAFe / Scaled Agile | Lean Budgets | Undated | https://framework.scaledagile.com/budgets/ | Redirect; not read. Search summary: value streams funded, not projects | SNIPPET |
| 30 | APQC | Budgeting tips blog | Undated | https://www.apqc.org/blog/4-tips-faster-and-more-effective-budgeting-process | HTTP 403; 25-day figure from search summary | SNIPPET |
| 31 | BCG | The Future Is Beyond Budgeting | 2021 | https://www.bcg.com/publications/2021/the-future-is-beyond-budgeting | Five-quarter rolling forecast horizon (search summary) | SNIPPET |
| 32 | Beyond Budgeting Round Table | Rolling forecast guidance | Undated | Not located as primary | Five quarters minimum (secondary articles) | SECONDARY; primary not found |
| 33 | Getaleph (vendor) | 2026 budgeting benchmarks | 2026 | https://www.getaleph.com/answers/how-long-does-budgeting-take-benchmarks | Three months or more; 78 percent need three revisions | SNIPPET, vendor |
| 34 | CFO.com | Metric of the month: annual budget cycle times | 2021 | https://www.cfo.com/corporate-finance/2021/11/cycle-time-to-complete-the-annual-budget-metric-of-the-month/ | Process may start June or earlier | SNIPPET |

---

## Unconfirmed recollections

These items come from memory. None was read or seen in a fetched page or snippet. They must be checked before use.

- DORA applies from January 17, 2025. Not confirmed.
- DORA regulation adopted November 2022. Not confirmed.
- COBIT 2019 domain names (EDM, APO, BAI, DSS, MEA) and the 40 objectives. Not confirmed. The ISACA page read covered COBIT 7.
- ITIL 4 published 2019. Not confirmed in a read source.
- SAFe PI length. Sources disagree (8 to 12 weeks; 10 to 12 weeks). Not resolved.
- PMI "phase gate" language. Not found.
- FFIEC DA&M booklet internal life-cycle stages. Not read.
- NIST SP 800-37 Rev. 2 Authorize step and authorizing official role. Not read.

## Could not confirm

- Primary text of ITIL 4 change enablement, release management, and deployment management (AXELOS page returned only a title).
- Primary text of PMBOK 7 principles and life cycle sections (pmi.org returned 403).
- Primary text of TOGAF ADM overview (login redirect).
- Primary text of COBIT 2019 BAI01 to BAI07 and APO05 and APO06 (no read source).
- Primary text of SAFe Lean Budgets and PI planning (redirect or snippet only).
- Primary text of the FFIEC DA&M booklet (403).
- EUR-Lex text of DORA Article 9 (empty body).
- A planning calendar that names the start month of the IT budget cycle.
- Gartner adoption figures after 2019 (no read source).
- Owner assignments for CIO, PMO, CFO, procurement, CISO, internal audit, business owner for UAT, and data owners (no framework source read).
