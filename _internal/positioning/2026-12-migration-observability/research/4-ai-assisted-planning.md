# AI-assisted migration and release planning

## Summary

Several vendors now plan migrations with AI agents. The clearest documented case is the Azure Catalyst agent (formerly the Azure Copilot migration agent), whose wave planning engine is deterministic: it groups workloads, applies seven ordered planning conditions with a constraint solver, and reports the conditions it could not satisfy as risks. Its wave plan is a proposal with explicit states (Proposed and Committed), and committing a wave does not start a migration. Its weakest documented behavior is regeneration: selecting Regenerate overwrites edits to the proposed plan unless the user exports the mapping first. AWS Transform describes a similar flow (wave plans from inventory, human review and sign-off), but the pages that document it in detail could not be read, so its specifics are unverified. AWS Migration Hub Strategy Recommendations no longer accepts new customers, so it is a reference only. Google Cloud Migration Center documents dependency-aware grouping and cost estimates, and its August 2026 Quick Assessments post describes Gemini-assisted TCO work without published accuracy figures. Vendor tools that decompose code (vFunction, CAST Highlight) report dependency and effort analysis, and CAST Highlight lists monolith decomposition as not available. Public evidence on LLM plans points one way: when a model draws boundaries from its own reading, it misses dependencies that static analysis finds, and an LLM decomposition can look plausible while failing structurally. No public source found addresses LLM pre-mortems for software releases. The published FMEA work concerns physical products. Deferral is handled in the products only as a proposal that is regenerated or left partly defined. Specify should keep the proposal and the committed state separate, make regeneration non-destructive, and show each risk with the condition that failed.

## 1. Products

### 1.1 Azure Catalyst agent (formerly Azure Copilot migration agent)

- **What it plans.** Discovery and inventory, application boundaries, readiness, 6R strategy per workload, landing zones, and wave plans. Wave planning is marked preview in the documentation.
- **Inputs.** Workload inventory and size, lifecycle and support status, assessment results (readiness, target services, cost), dependency mapping from network data, application mappings and properties (criticality, complexity), environment tags (dev, test, production), and existing wave assignments. The engine can run with incomplete data and reports the gaps.
- **What it recommends.** A grouping and sequence of waves. Each wave has reasoning, applications, dependencies on other waves, risks and recommendations, and an estimated Azure cost.
- **Method.** The engine is documented as deterministic. It removes noise from network dependencies with a threshold, groups strongly dependent workloads, scores groups by lifecycle, size, complexity, criticality, readiness and cost, then runs constraint optimization (CP-SAT) over seven conditions in priority order: keep strong dependencies together, keep application components together, respect dependency order, migrate development and test before production, separate production from nonproduction, move high-criticality applications later, and move high-complexity applications later. When conditions conflict, the higher-priority condition wins, and the unmet condition is reported. Generated waves target 50 workloads, which the user cannot override.
- **Evidence and alternatives.** Each wave report explains grouping, dependencies and the assumptions behind estimates. Risks count the planning conditions that could not be satisfied or where data was missing. The agent's chat answers the question "which migration path should I choose" by comparing the 6R paths in a business case, and the business case shows several strategies side by side.
- **What a person does.** Reviews the Waves table, reasons and risks. Edits proposed wave assignments by exporting an inventory-to-wave CSV, changing the Wave name column, and importing and validating it. Downloads a ZIP of CSVs and Markdown reports for stakeholder approval. Commits selected waves. Committed waves do not change on regeneration.
- **Mid-plan change.** Regenerate rebuilds the proposal from current project data and overwrites edits to proposed waves. Saving an imported mapping keeps proposed assignments, reassesses risks, and leaves committed waves unchanged.
- **Stated limits.** Wave planning ends at commitment. Migration method selection, execution prerequisites and tracking are separate activities. Constraint optimization does not guarantee that every condition is met. Assessments must be recalculated before the plan is regenerated for it to be current.

### 1.2 AWS Transform

- **What it plans.** Migration planning for VMware estates through a chat-based planning step that uses AWS Prescriptive Guidance. Wave planning is the final step of the planning process.
- **Inputs.** Spreadsheets, CMDB exports, RVTools output, and the AWS Transform discovery tool. The AWS Transform blog describes uploading an inventory and unstructured notes or documents. Business priorities are supplied by the user during wave planning.
- **What it recommends.** Applications with TCO projections, right-sized targets and a strategy, and wave plans that keep dependent applications together. A dependency map is part of planning.
- **Evidence and alternatives.** What-if comparison of migration paths. A live dashboard shows the inventory and status to teams, partners and leadership. The user can move between the business case and the plan.
- **What a person does.** Application owners confirm application scope through surveys. Users review, reassign applications, adjust sequence and sign off, according to the AWS migration blog (not verified in the documentation, which could not be read). The product page does not describe a formal approval gate for waves.
- **Mid-migration change.** Natural-language requests can ask the agent to update wave plans. Per search results, changes can recalculate the plan, so an approved plan can shift.
- **Published limits (from search snippets, unverified).** The VMware user guide lists no support for EC2 Dedicated Hosts or BYOL licensing. A missing dependency or an incorrect sequence can cause downtime and failed cutovers, according to an AWS-hosted article.
- **Vendor results (customer-reported).** Migrations "in half the time," Itau planned about 2,200 servers "in days instead of months," and CSL reports 10.5 weeks saved in wave planning. These are not measurements.

### 1.3 AWS Migration Hub Strategy Recommendations

- **Status.** The AWS documentation states that Migration Hub stopped accepting new customers on November 7, 2025, and points users to AWS Transform.
- **What it did.** Assessed servers and applications from Application Discovery Service data, recommended rehost, replatform or refactor strategies with destinations and tools, and assessed source code and databases for refactoring recommendations and incompatibilities. Output could be downloaded as Excel.
- **Relevance.** A reference only. It has no migration sequencing documented in the overview.

### 1.4 Azure Migrate Copilot (superseded by 1.1)

The Azure Copilot migration agent page now redirects to the Azure Catalyst agent. Its earlier scope (VMware, Hyper-V and physical servers) is included in 1.1.

### 1.5 Google Cloud Migration Center

- **What it plans.** Discovery, assessment, service mapping, and TCO reports. The documentation describes dependency identification "so related components can be migrated together."
- **Inputs.** Automatic scans of on-premises servers and SQL Server, MySQL and PostgreSQL databases, or uploaded infrastructure data. The August 2026 Quick Assessments post also accepts raw infrastructure data, cloud billing reports, and VMware exports such as RVTools.
- **What it recommends.** Suggested Google Cloud products per asset with costs shown in advance, a target bill of materials, service mapping coverage, projected savings, TCO, and ROI.
- **Gemini use.** The Quick Assessments post says the features are "Gemini-powered" and that an "agentic assistant" explains financial assumptions and recommends cost optimizations tied to constraints such as regional or compliance needs. The main documentation page does not mention Gemini or AI.
- **Review.** Users can adjust on-premises baseline costs through "customizable financial controls." They review the assumptions, the optimizations, and the business case before sharing. The post does not describe a sequencing or wave output.
- **Limits.** The post gives no accuracy figures, supported regions or pricing, and does not state whether Quick Assessments is preview or generally available. The documentation notes cost estimation is in Preview. It says planning "without making changes to your applications or workloads."

### 1.6 vFunction

- **What it plans.** Decomposition of Java and .NET monoliths and a refactoring plan from the current state to a target architecture the user sets.
- **Inputs.** Static and dynamic data from an agent installed on servers, with flows and dependencies mapped to code level.
- **What it recommends.** Candidate microservices from classes, objects, functions and stored procedures, with impact analysis; framework migration with compatibility reports and proposed code; effort estimates for change; predictive outcome ratings (risk, effort, confidence) from aggregated anonymized data; prioritized modernization plans with prompts for code assistants.
- **Evidence and alternatives.** Diagrams that update as the architecture changes. Weighted analysis lets users weight performance, resilience and cost, and change those weights over time.
- **What a person does.** Validates extracted domains against business meaning. A third-party review states that the quality of the result depends on how thoroughly production or QA flows exercise the application.
- **Limits.** Per the AWS guidance listing (vendor-reported), cost of change for target architecture and utilization data collection are not available. Vendor claims are not independently benchmarked in the sources read.

### 1.7 CAST Highlight (and CAST Imaging)

- **What it plans.** Portfolio triage from source code. Highlight is SaaS.
- **Inputs.** Source code scanning across 50 or more languages. It does not discover servers, databases or dependencies at runtime (listed as not available in the AWS guidance).
- **What it recommends.** Cloud and containerization blockers, 5R disposition, migration and modernization waves, remediation effort estimates, and open source risks, benchmarked against peers.
- **Monolith decomposition.** Listed as not available in the AWS guidance. Framework migration is also listed as not available. Effort-of-change estimates are available.
- **Handoff.** AWS documents a flow from CAST outputs to AWS Transform for detailed assessment. The AWS blog page on this handoff could not be read.
- **Limits.** The vendor reports a five-times faster assessment and a 75 percent reduction in migration time. These are vendor claims.

### 1.8 IBM watsonx Code Assistant for Z and IBM Bob for Z

- **What the sources show.** IBM describes an end-to-end lifecycle with stages including Understand, Recommend, Refactor, Transform, Validate and Observe, with automated discovery. A partner describes a readiness assessment built on portfolio discovery and dependency mapping, which is a service, not a product feature.
- **IBM Bob Premium Package for Z (the page that was read).** It says Bob can "assess modernization impact before making changes," "identify the programs and dependencies that matter before implementation begins," and "create implementation plans," and that it uses "developer checkpoints" and "developer oversight and validation." It does not describe how sequences are recommended or how review is recorded.
- **Limit.** No IBM planning or wave documentation was read. Treat the planning capability as unverified.

### 1.9 Moderne and OpenRewrite

- **What it plans.** Large-scale code changes. Planning is expressed as recipes that compose into larger migrations, with a hierarchy that determines order. Recipes can be preconditions that limit where a change applies. The FAQ recommends preconditions to split a large migration into reviewable runs.
- **Inputs.** Source trees and their types. Data tables record results: SourcesFileResults, SourcesFileErrors, RecipeRunStats, and MavenMetadataFailures for repository problems. Moderne's ExtractDependencyUsage recipe reports which library types the code uses (search snippet, unverified).
- **What it recommends.** Nothing as a plan. The recipe changes code only when it can do so "with full confidence." There is no documented dry-run or approval step in the FAQ.
- **Ordering caveat.** The FAQ states that the Gradle ChangeDependency recipe is unsafe as a precondition because it invokes the package manager and shares per-project state, which matters when dependency recipes must run in order.
- **Limits.** The FAQ does not describe ordering across repositories. The OpenRewrite scanning-recipes page could not be read.

## 2. Methods

### 2.1 Decision rules and decision tables

- The Azure engine is the clearest public example. Its seven conditions form a priority table, and higher-priority conditions win on conflict. This is a documented rule set applied per plan, and each unmet rule appears as a named risk.
- OpenRewrite's preconditions are rules that gate a change on the presence of a dependency or file type, for example applying a Spring Boot migration only to projects that use the starter.

### 2.2 Constraint checking across choices

- Azure uses CP-SAT over wave membership and ordering. The solver reports unsatisfiable conditions rather than hiding them.
- The sources do not describe compatibility matrices or feature models in any of the products read. This is a gap for the stage-by-stage check in the Specify process (prerequisites and conflicts across six stages).

### 2.3 AI-generated pre-mortems and failure-mode analysis

- Published work on LLM-assisted FMEA (El Hassani et al., Design Science 2025; Diwakaruni and Krishnamurthy, SAE 2026) concerns physical or safety-critical systems. The SAE paper reports roughly 70 to 90 percent accuracy with prompt scoping (search snippet, unverified in full).
- No public source read addresses a software release pre-mortem, change-risk scoring, or an AI-generated pre-mortem with evidence. Treat this method as unproven for this use.

### 2.4 Risk-based ordering

- Azure orders by readiness, lifecycle, criticality, complexity and environment, with dependencies overriding the risk order where they conflict. Simpler, lower-criticality and nonproduction workloads move first. This is a documented heuristic, not a measured outcome.

### 2.5 Estimation with ranges

- Azure attaches a point estimate of Azure cost to each wave and states its assumptions in the wave reasoning. No range is documented.
- vFunction reports predictive outcome ratings with a confidence level for risk, effort and success (vendor-reported). The sources read do not state how the confidence is derived.

### 2.6 Rolling-wave planning

- The PMI-related definitions (search snippets: Wikipedia, PMI, project-management-knowledge.com) describe rolling-wave planning as progressive elaboration: near-term work is detailed, later work stays at a higher level, and the plan is re-evaluated as facts change.
- Azure's "Regenerate" and "Refresh" cycle and its statement that the plan must be regenerated when assessments change are a rolling-wave pattern, applied to a proposed plan.

### 2.7 Facts before AI for dependency boundaries

- A practitioner article by an AWS employee (read) argues that a model asked where a capability starts and stops "answers with total confidence" and misses reflection-loaded classes, SQL reaching into other modules, and extra callers. The author recommends that static analysis (CodeQL in the example) fix the boundaries first, and that the model work from them. The article reports one example: an extraction where 34 outbound call edges contained 4 that crossed a capability boundary. This is an opinion piece, not a study.
- A 2026 arXiv paper (Silva et al., arXiv:2607.28331) argues that a decomposition can be plausible and still structurally infeasible, and proposes checking LLM decompositions against source-code dependency graphs. Only the metadata was read.
- An arXiv study (arXiv:2607.28307, o3, two sample systems, one run per condition) reports that zero-shot output had high recall and low precision for communication links, which points to unsupported dependencies. Few-shot output raised the communication F1 from 0.61 to 0.82. The authors state that the findings are model- and context-specific.

## 3. Plan steps against products

| Plan step | Azure Catalyst agent | AWS Transform | Google Migration Center | vFunction | CAST Highlight | OpenRewrite / Moderne |
|---|---|---|---|---|---|---|
| Facts (discovery) | Inventory, dependency mapping, assessment; uses workload data | Discovery tool, spreadsheets, CMDB exports | Automatic scans or uploads | Agent-based runtime discovery; code-level dependency | Source code scan only | Not a discovery product |
| Questions only a person answers | Business priority, criticality, environment tags, application boundaries | Business priorities at wave planning; application owner surveys | Financial controls, accounting baseline | Target architecture; domain validation | Not documented | Recipe choice and preconditions |
| Capability split and order | Application groups; waves ordered by seven conditions | Applications and dependencies kept together in waves | Application and network dependencies noted | Candidate services from code | Waves as a recommendation; no decomposition | Recipe hierarchy and preconditions |
| Choice per stage (replacement, traffic, data, proof, rollback, retirement) | Not in the wave plan; migration method is a separate step | Not documented in sources read | Product suggestions per asset | Refactoring path, not migration stages | 5R disposition per app | Not applicable |
| Compatibility or constraint check | CP-SAT over conditions; unmet conditions shown as risks | Dependency checks; plan shifts on change | Not documented | Impact analysis; compatibility reports for framework moves | Blockers and remediation | Precondition ordering; known unsafe dependency recipe |
| Signals and sources (measured or attested) | Risks from missing data; no per-signal owner documented | Not documented in sources read | Not documented | Predictive ratings (vendor source) | Vendor benchmarks | Data tables (measured per run) |
| Pre-mortem | Not documented | Not documented | Not documented | Not documented | Not documented | Not documented |
| Estimate | Azure cost per wave; no range | Per-app TCO | TCO and ROI report | Effort and outcome ratings | Effort estimates | Not documented |
| Approval | Download reports, commit waves | Sign-off per migration blog (unverified) | Review before sharing | Human validation of domains | Not documented | Not documented; no dry run in FAQ |
| Living plan | Regenerate, Refresh; overwrites edits | Plan shifts on natural-language change | Not documented | Diagrams update with architecture | Re-scan | Re-run recipes |

Rating of fit for the Specify process (judgment from the sources read): Azure is the strongest reference for steps 4 (choices per condition, unmet ones shown), 5 (risks), 7 (approval) and 9 (living plan). No product documents a pre-mortem, a stage-level choice across the six migration stages, or range estimates.

## 4. Human-AI interaction

- **Evidence and alternatives.** Azure shows the reasoning per wave, the dependency list, and the risks with recommendations. Its business case compares strategies side by side. The agent answers "which path should I choose" with a comparison, not a single answer.
- **Acceptance and override.** Azure's human override is a file round trip (export CSV, edit one column, import, validate). Validation rejects a file that changes workload rows, so the person cannot add or drop workloads in that path. Committed waves cannot be changed by import.
- **Partial plans.** Azure commits waves one at a time, and a plan can be committed in part while other waves stay proposed. Committed waves stay fixed through regeneration.
- **Failure modes reported.** Overconfident output is named in the practitioner article and in the arXiv work (high recall with low precision means many unsupported links). Generic plans appear in the sense that boundaries from a model are plausible but not checked against code. Missing prerequisites appear as the AWS-hosted warning about missing dependencies and wrong sequence. Silent overwrite appears in Azure's Regenerate behavior, which is documented as a warning.
- **Analyst caution.** Network World reports analysts saying CIOs still need deep technical validation before moving workloads (search snippet, Google topic).

## 5. What a Specify design should take and avoid

Take:
- The split between a proposed plan and a committed plan, with each wave showing which state it is in. Azure's Proposed and Committed states are the model.
- A wave's risks as a count with a reason per risk, each naming the planning condition or data gap that failed. Azure counts risks this way.
- A deterministic plan generation over stated conditions in priority order. Same inputs give the same plan. Azure documents this property.
- Regeneration that never overwrites a person's reviewed decisions without a prompt. Azure's overwrite is a documented pitfall.
- Dependencies taken from facts (probes, code analysis, network data) rather than from the model's reading. The practitioner article and the arXiv work support this.

Avoid:
- A single recommended answer without the alternatives and the unmet conditions.
- A model-drawn dependency graph presented as a fact.
- Automatic commitment. Azure commits only on person action, and says that commitment does not start migration.
- Precise cost or savings figures without a stated basis. The Google and vendor claims in this file are not measured.
- Presenting AI-written pre-mortems as evidence. No source reviewed shows that they catch real failures.

## 6. Deferral: how a plan can be partly defined and resumed

- **Rolling-wave precedent.** Near-term work is detailed and later work stays at a higher level, and the plan is re-evaluated as facts change (PMI-related definitions, search snippets).
- **Azure's model.** Committed waves are fixed and proposed waves are reworked on regeneration. Assessments and inventory changes mark the plan as outdated, and the person refreshes it before committing. The plan can be partly committed.
- **Rules that follow.** A deferred item keeps its state (not yet planned, proposed, committed). A regeneration never changes a committed item. Facts that change after a plan is approved mark the affected items stale, and do not silently edit them. The resume point is the first item in the state that is not complete.
- **Limit.** No source reviewed documents how a pre-mortem or the approval is re-run when a deferred stage is later completed.

## Design implications

1. Show every wave or stage in one of three states: proposed, committed, or stale. Azure's Proposed and Committed states are the precedent; stale is added for facts that changed after approval.
2. Make regeneration non-destructive. Keep reviewed decisions unless a person chooses to reset them, and say how many decisions a reset would overwrite before it runs. Azure's Regenerate overwrite is the failure to avoid.
3. Show each risk as a count with its reason and the rule or data gap that caused it. Azure counts unsatisfied planning conditions and missing data. Specify should name the failed condition, for example "prerequisite not ready" or "no source for signal RC-xx."
4. Keep dependencies traceable to their source: a probe, a code analysis result, or a stated attestation. A dependency from a model has a different label. Support: the practitioner article, the arXiv work on dependency recall and precision, and the Azure dependency threshold.
5. Set the plan order by documented rules, applied in priority order, and show which rule decided each position. Azure's seven conditions are the model.
6. Present a choice as a comparison of options with the trade-off named (for example, rehost versus modernize). Azure's strategy comparison is the model. Do not show one recommendation alone.
7. Commit waves one at a time. A committed wave does not start execution. State this on the commit control, because Azure states it in its documentation.
8. Show the estimate with its basis (data used, assumptions). Do not show a single figure without its assumptions. No source reviewed supports a range method, so a range is a Specify proposal, not an existing practice.
9. Treat the pre-mortem as unproven. Specify may generate one, but it shows it as "proposed risks, not evidence" and requires a person to accept, reject or annotate each item. Nothing in the reviewed sources supports AI pre-mortems as a reliable input.
10. Allow a partial plan. A plan with unset stages is valid. Show the unset stages as "not yet defined" and list them at the top of the plan view. Resume from the first unset stage.
11. Export a reviewed plan (Markdown and CSV, as Azure does) so a stakeholder can review it outside the tool, and re-import only the fields a person may change.
12. Limit automated ordering to what facts support. Azure's constraint solver works from data it has. Where data is missing, Specify shows the gap and does not guess the order.

## Sources

Read in full or in substantial part:
- https://learn.microsoft.com/en-us/azure/migrate/azure-copilot-migration-agent (redirects to the Azure Catalyst agent page; updated 2026-11-24): agent scope, wave planning preview, commit-only boundary, 6R comparison.
- https://learn.microsoft.com/en-us/azure/migrate/wave-plan-overview (updated 2026-11-24): planning engine, five phases, seven planning conditions with priorities, CP-SAT, 50-workload target, risks, committed-wave behavior, determinism.
- https://learn.microsoft.com/en-us/azure/migrate/how-to-configure-wave-plan (updated 2026-11-24): export, edit, import and validate flow; Regenerate overwrites edits; commit steps; download contents.
- https://docs.aws.amazon.com/migrationhub-strategy/latest/userguide/overview.html: Migration Hub closure to new customers on 2025-11-07; Strategy Recommendations outputs for servers, applications, source code and databases.
- https://docs.cloud.google.com/migration-center/docs/migration-center-overview: discovery inputs, recommendations, TCO, dependency identification, Preview status of cost estimation; no Gemini mention.
- https://cloud.google.com/blog/products/infrastructure-modernization/ai-powered-quick-assessments-in-migration-center (dated 2026-08-24): Quick Assessments inputs, outputs, Gemini and agentic assistant claims, review controls.
- https://aws.amazon.com/transform/migrations/: inputs, wave plans keeping dependent applications together, dashboard, what-if comparison, customer-reported time savings (vendor claims).
- https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-tools/discovery-vfunction.html (last updated 2024-10-22): vFunction capabilities and not-available items; vendor-reported.
- https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-tools/discovery-cast-highlight.html (last updated 2024-10-22): CAST Highlight capabilities and not-available items; vendor-reported.
- https://docs.openrewrite.org/reference/faq: data tables, preconditions, full-confidence rule, ChangeDependency precondition caveat, lack of a dry-run step.
- https://builder.aws.com/content/3HGWYj6ofDpCz53dEA8VCNX4Tfj/dont-let-ai-guess-where-your-monolith-breaks: practitioner argument for static analysis before model decisions on boundaries; one example (34 edges, 4 crossing); opinion, not a study.
- https://arxiv.org/abs/2607.28307: o3-based microservice design from requirements; zero-shot and few-shot results; scope limits.
- https://ibm.com/products/watsonx-code-assistant-z (the page returned describes IBM Bob Premium Package for Z): planning claims, developer checkpoints.

Read in part or from search snippets only (unverified in full):
- https://docs.aws.amazon.com/transform/latest/userguide/transform-vmware-migrate-waves.html: fetched, returned no body. Wave planning details are from search snippets.
- https://aws.amazon.com/blogs/migration-and-modernization/agile-migration-planning-accelerate-wave-planning-with-aws-transform/: fetched, body truncated. Inputs and sign-off process from search snippet of the AWS Transform blog and VMware user guide.
- https://aws.amazon.com/blogs/migration-and-modernization/application-agentic-transformation-launching-ai-acceleration-insights-in-cast-highlight-for-portfolio-scale-agentic-readiness-assessment/: fetched, body truncated. CAST to AWS Transform handoff is from a search snippet.
- https://docs.openrewrite.org/reference/scanning-recipes: fetched, empty. Not used.
- https://www.computerweekly.com/blog/CW-Developer-Network/The-recipe-and-dependency-ingredients-for-code-migration: returned HTTP 403. Search snippet only, not used for claims.
- https://arxiv.org/pdf/2607.28331 (Silva et al., structural validation of LLM decompositions): fetched; only metadata was readable. Described from title and keywords only.
- Search snippets only: El Hassani et al. (Cambridge, LLM FMEA, physical products); Diwakaruni and Krishnamurthy (SAE 2026, roughly 70 to 90 percent accuracy); a Sol SBC GPT-4 decomposition paper (precision about 0.76, recall 1.00; not verified); PMI and Wikipedia rolling-wave definitions; IBM watsonx Code Assistant for Z lifecycle stages (IBM community deck); AWS Partner Network and CAST pages on Highlight outputs (5R, waves, 5x faster assessment); Moderne ExtractDependencyUsage recipe; Network World analyst caution; Azure and AWS limitations on BYOL and Dedicated Hosts (search snippet of AWS VMware user guide).
- Not found: a public source on AI-generated software release pre-mortems; a public source on range estimation from historical migration data; a public source on compatibility matrices or feature models in migration planning.
