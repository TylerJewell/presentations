# 8. Discovery and probes: market survey and proportionality

Research date: 2026-12-07. Scope: how Akka Specify discovery and probes work on current main, how competitors and adjacent tools examine an existing system, and how discovery can stay proportionate to the size and risk of a change.

## 1. Summary

Specify's discovery runs the same sequence for every topic on the modernization track. The `system` step asks up to five questions, the probe picker lists all 19 built-in probes, and the run has no time estimate and no size gate. A small change on the ideation track skips probes entirely, but a change to an existing system does not scale down with its size. Nothing is cached between runs, and every run re-walks the source.

Competitors keep discovery proportionate in four ways, and none of them measure the change automatically. Some reuse data that already exists (traces, gateway traffic, the repository itself). Some scope the work to a module, application, server or time window chosen by a person. Some offer a quick tier before a full run. Some make the expensive step once and persist it (a wiki, an index, a steering file). The most common control is a person choosing the workflow, not the tool sizing it.

Recommendation: Specify should choose a discovery weight (skip, scoped read, targeted run, full diff) from the topic's track and declared scope, show a time and request estimate before any probe runs, select probes from the open questions rather than from the catalogue, cache passive results by source-tree hash, and make the gap reporting honest about files it cannot read. Binary RPC, HL7, CICS, 3270, MQ and MUMPS adapters belong in extension packs. Core should report those files as gaps and import inventories from tools that already parse them.

## 2. Current state on main

Sources are origin/main of akka/cli (`internal/discovery`, `docs/design-discovery-probes.md`, `docs/design-legacy-discovery.md`, `internal/companion/specify`) and akka/ai-marketplace (`plugins/akka/commands/discover.md`), read 2026-12-07.

### 2.1 The 19 built-in probes

| Group | Probes | Default at (read / run / diff) |
|---|---|---|
| Interface | surface, reachability, size, coverage, schema, dependencies | surface, size, schema, dependencies run at read; reachability at run; coverage at none |
| Behaviour | sequence, ordering, clock, concurrency, distribution, adverse, traffic | sequence, ordering, distribution, traffic at run; clock, concurrency, adverse at none |
| Comparison | answers, stream-cut | answers at run; stream-cut at diff |
| Confidence | mutation, determinism | mutation at run; determinism at none |
| Surface | appearance, timing | both at run |

Source: `Catalogue()` in `internal/discovery/probe.go`. A probe with no default at a level runs only when asked for. Two comparison probes need a rebuild.

### 2.2 Verified behaviour

- The picker (`RenderPicker`, `internal/discovery/record.go`) lists every available probe with its one-line answer, marks defaults with a dot, and prints an "Unavailable for this system" block with one line per withheld probe, for example `needs source`. The text names a capability, not the flag that supplies it. A missing `--source` or `--target` reads as a property of the system.
- There is no time estimate, request estimate or cost figure in the picker, the run record or the plugin command. `grep` for estimate, budget, sampling and tier across the discovery code finds nothing relevant.
- No result caching exists. Every run walks the source tree again. The run record (`run.json`) is written, not read back to skip work.
- The file walk (`Surface`, `internal/discovery/surface.go`) returns silently for any file whose extension has no adapter. The adapter table covers Python, Go, Node, Java, .NET and SQL. A `.m` (MUMPS), `.cbl` (COBOL) or `.rpg` file produces no element and no gap. A gap is recorded only for a recognised ecosystem that yields no routes, or for a file over 2 MB (`MaxFileSize`).
- Nothing on origin/main names COBOL, RPG, MUMPS, HL7, MLLP, CICS, 3270 or copybook. The "reported as a gap only" statement for COBOL and RPG in `docs/design-legacy-discovery.md` section 2 is design, not code.
- Live probes speak HTTP only (`CapHTTP`). The only target kind on main is `copy` (`internal/discovery/target.go`). The `production` kind and read-only target handling appear only in `docs/design-legacy-discovery.md` section 7.
- Plugin `discover.md` (885 lines) gates work by track. Ideation runs research, scan (if chosen), landscape and concepts. Modernization runs research, system, concepts, then landscape and scan if the person wants them. There is no size or risk gate. The `system` step asks the person five questions at most before it runs. The `probes:` choice is asked once and recorded in `topic.md`, and the command says "Never run a built-in probe the person has not allowed." Fan-out uses up to eight sub-agents, and the command says probes are not threads.
- Approval is required for declared (project or company) probes, not for built-ins. Company probes carry a SHA-256 digest, not a signature (`docs/design-company-probes.md`).

### 2.3 Cost of discovery today

Small idea (ideation track, no existing system): research, landscape and concepts run as conversation and file writes. No probe runs and no source is walked. Cost is person time for the questions and the file writes. Probe cost is zero.

Modernization of a single service: the `system` step asks for the source path, a target address, the study level and the database variable name. Then the person answers the probe picker, the run walks the source for the file-based probes (surface, size, schema, dependencies, reachability), and the run starts the live probes (sequence, ordering, distribution, answers, mutation, traffic) against the target. The run time for the live probes depends on the number of requests each probe makes. Neither the command nor the code states that number, and the picker gives no estimate. The person cannot see what the run will cost before it starts.

Modernization of an estate with several services: the same steps are repeated per topic. The probe catalogue, the picker and the target declaration are re-entered each time. Nothing from the first run is reused by the second.

The mismatch is clear. A one-line change to a field in a modernized service gets the same question set and the same 19-probe picker as the full service. Discovery size follows the system, not the change.

## 3. Market survey

Verification key: "fetched" means the page was read in full by a research agent. "search" means only search-result snippets were seen. "unverified" means the item came from memory or was not read, and it is not used as a claim below.

### 3.1 Legacy and application assessment

| Product | Discovers | How | Languages and protocols | Scale and effort | Human confirms | Output | Read |
|---|---|---|---|---|---|---|---|
| CAST Imaging | architecture, dependencies, data access, transaction and data lineage | static (vendor says "deterministically maps"); runtime not stated | vendor claims 450+ languages; database coverage narrower | run time and scope not stated | not stated | interactive map; insights served to AI agents over MCP | fetched, vendor page |
| CAST Highlight | code problems, resiliency, CVEs in libraries, cloud readiness; benchmarks against 2,000+ apps | source scan; mechanics not detailed | list not opened | run time not stated | from snippet: portfolio manager and app leads answer surveys | portfolio metrics via REST; cloud segment (rehost, refactor, rebuild) | partial |
| IBM watsonx Code Assistant for Z (incl. ADDI) | metadata, dependencies, control flow, business rules, documentation | ADDI scans source to relate programs; LLM generation | COBOL, PL/I | not stated | developer checkpoints; incremental governed workflow | documentation, business-rule lists, logic-flow diagrams; metadata DB feeding a refactoring assistant | IBM page fetched returned the wrong product; ADDI snippets only |
| AWS Transform, mainframe | COBOL, PL/I, JCL dependency graphs; missing artifacts; business rules | mixed; LLM agents stated; deterministic step not stated | COBOL, PL/I, JCL, copybooks | run time not stated; one blog claims deterministic data-path discovery | not stated | documentation, prioritised plan, converted code | fetched (launch guide, search summaries for mainframe detail) |
| AWS Transform, VMware | server inventory, wave planning, server exclusion | inventory-driven (RVTools, discovery tool, CMDB) | n/a | not stated | exclusion list chosen by person | wave plan | search |
| AWS Transform custom track (MODA) | repository analysis | not stated | not stated | "5 to 30 minutes per repository" (AWS figure) | not stated | analysis separate from transformation | search |
| AWS Mainframe Modernization Enterprise Analyzer (Rocket) | object types, cyclomatic complexity, control and data flows, business rules | static, with CICS CSD and DB2 definitions | COBOL, CICS, DB2 | "depends on size" | not stated | reports, stored in PostgreSQL | fetched (AWS page); AWS says self-managed experience is closed to new customers |
| Azure Migrate, dependency analysis | server TCP connections | agentless: appliance captures, sends every 6 hours; agent-based (Service Map) deprecated | any server with TCP | agent-based map limited to one hour | person groups servers into applications by tag | dependency map; application assessment with target SKUs and cost | fetched (Microsoft docs, via search results) |
| Azure Migrate with Copilot code insights | ASP.NET and Java web-app scan | Copilot scan reports, uploaded via CLI, ZIP or GitHub issue | ASP.NET, Java | "a few minutes" (CLI); "about 40%" effort reduction (Microsoft figure) | recommended or custom assessment chosen in VS Code | mapping to AKS, Container Apps or App Service | fetched (Microsoft Learn) |
| Google Cloud Mainframe Assessment Tool | call and data dependencies, technology stack, documentation, business rules | zip upload (400 MB cap); dependency identification is LLM-based per support matrix | COBOL, JCL, HLASM, BMS, RPG, Easytrieve, Natural GA; PL/I, REXX, Fortran preview | run time and sampling not stated | none described | HTML and JSON reports; migration units; call graph; missing-module list | fetched (overview and support matrix) |
| vFunction | code structure, call trees, service boundaries, runtime data, business domains | static and dynamic (requires local server for runtime) | Java, .NET | collect 1 to 3 days, analyse 1 to 3 days (vendor) | person sets target architecture | C4 and sequence diagrams, modernization plans, extracted services | fetched (vendor platform page) |
| Rocket Enterprise Analyzer (formerly Micro Focus) | hidden logic, impact, business rules via Business Rule Manager | static, with system definitions | not confirmed | not stated | not stated | reports | search; vendor page 403 |
| Blu Age and Blu Insights | mainframe inventory; dependency graphs for COBOL, PL/I, NATURAL, RPG | not stated | COBOL, PL/I, NATURAL, RPG | "a few minutes" for inventory (AWS snippet) | not stated | flags for manual conversion (Assembler) | search only |
| Heirloom, mLogica, Thoughtworks CodeConcise | Heirloom: business functions (aggregator only); mLogica: not documented; CodeConcise: annotated legacy docs from AST plus knowledge graph | LLM plus AST (CodeConcise) | COBOL first for CodeConcise; one ingestion tool per language | CodeConcise reports two-thirds reduction in reverse engineering time (vendor blog) | not stated | documentation | unverified (search only) |
| Moderne and OpenRewrite | source and dependency markers per module (ModuleHasDependency); recipes | build-tool and LST parsing; LST is rebuilt per run and is slow on large projects (OpenRewrite FAQ); Moderne pre-serialises LSTs for multi-repo runs | Java and others by module; some modules need a Moderne licence | per-run LST build; Moderne CLI suggested for speed | not stated | patch files | OpenRewrite docs and FAQ (fetched); scanning-recipe page snippet only |

### 3.2 AI coding agents and spec tools

| Product | What it builds about existing code | How | Quick path | Human confirms | Output |
|---|---|---|---|---|---|
| GitHub Spec Kit | no scan on init (`specify init --here --force`); constitution from README, ADRs, CI config; planning checks existing architecture | human-written constitution, then specify, plan, tasks, analyze commands; no index | bug-fix and idea-check entry points are "not mandatory phases"; no size-based skip for feature work | each phase is a user command | spec.md, plan.md, tasks.md, .specify files (fetched: repo and existing-projects guide) |
| AWS Kiro | steering files product.md, tech.md, structure.md in .kiro/steering; whether generation analyses code is unverified | steering and spec markdown | "Quick Spec" drops approval gates for well-understood features; bugfix.md path | gates between requirements, design and tasks; requirement analysis optional | requirements.md, design.md, tasks.md, steering (fetched: Kiro docs and AWS Builder posts) |
| Tessl | spec registry (10,000+ usage specs for libraries); a marker that documents existing code rather than generating it; "vibe specing" backfill of specs | registry tiles and framework (closed beta at last check) | none found | not stated | spec files and tiles (search; tessl.io snippets) |
| Devin with DeepWiki | repository index and generated wiki with architecture diagrams and source links | automatic indexing at onboarding; `.devin/wiki.json` can name up to 30 pages (80 enterprise) and 100 notes | effort level (low, medium, high) is the only size control; low is free; medium about 5 to 10 ACUs per wiki, high about 20 to 40 (vendor docs) | none stated | wiki pages (fetched: docs.devin.ai) |
| Cursor | semantic index; Merkle tree of file hashes finds changed entries; embeddings cached by chunk content | background embedding | semantic search unavailable until about 80% indexed | none | index on vendor servers; no human document (vendor blog, Jan 2026; Cursor docs not read) |
| Claude Code | per-task exploration with Read, Glob, Grep; `/init` writes CLAUDE.md; auto memory per repo (first 200 lines or 25 KB) | human-written CLAUDE.md and AGENTS.md read in place; no index | plan mode is optional; Claude reads and proposes with no edits until approval | plan approval or per-edit approval | CLAUDE.md, plan text (fetched: code.claude.com docs) |
| Sourcegraph Cody | context from Sourcegraph Search API over local and remote repos | server-side search | not stated | not stated | context in chat (partial read) |
| Amp | not verified | not verified | not verified | not verified | not verified (manual page gave no detail) |
| Swimm | docs tied to code by file, block, line or snippet; Verify on each commit; auto-sync suggests changes on merge; "Review required" when unresolved | avoids static analysis to stay language-agnostic (vendor claim) | auto-sync for simple changes (renames, moves, deletes); auto-approval can be set | person reviews unresolved changes | Swimm docs (vendor overview; search summaries) |
| Factory (Droids) | AGENTS.md loaded at startup (80,000 characters cap) and per tool call (40,000) | human-written AGENTS.md | none found | not stated | not found beyond AGENTS.md (fetched: docs.factory.com) |

### 3.3 Runtime, traffic and lineage discovery

| Product or standard | What it discovers | How | Protocols | Cost and scope control | Human confirms | Output |
|---|---|---|---|---|---|---|
| Dynatrace Smartscape | service, process, host and cloud topology | collection method not established in what was read; detection covers more than 100 entity types (search) | not stated | not stated | not stated | interactive graph, up to 4,000 nodes and 10,000 edges; PNG export (fetched concepts page) |
| Datadog Service Map and APM | service-to-service edges from traces, real time | uses existing APM instrumentation; edges age out after 30 days without traces | whatever APM instruments | time range selection; no sampling described | not stated; edges can be incomplete when spans are dropped | interactive graph (fetched docs) |
| OpenTelemetry servicegraph and spanmetrics connectors | client-server and producer-consumer edges; RED metrics | collector connectors on the traces pipeline; unpaired spans held 2 s, up to 1,000 items by default | any OTel-emitting service | collector CPU and memory; all spans of a trace must reach one collector instance (fetched README) | none | Prometheus-style metrics; graph built in backend |
| Akto, Salt Security, Postman Insights | API inventory from traffic; shadow and zombie APIs; drift against OpenAPI | traffic connectors or agent alongside the container; Akto also reads source | REST primarily | Postman: Enterprise plans only; Akto and Salt: gateway or environment scope; sampling not stated | Postman: user checks the Endpoints tab and gives hints | endpoint inventory, API catalogue (Postman fetched; Akto and Salt search) |
| GoReplay | recorded HTTP requests (not a dependency map) | packet capture of HTTP, written to file or forwarded | HTTP | URL filter; split across replay instances | none | raw request files (search) |
| Speedscale | recorded request and response pairs for replay and mocks | in-cluster forwarder; eBPF collector for encrypted traffic (search) | HTTP and API traffic | capture per snapshot; capture filters | none | snapshots; masked values become stable hash tokens so replays still match (DLP page fetched) |
| Keploy | captured calls to generate tests and mocks | eBPF capture; Linux with elevated privileges | not confirmed | per recorded run | none | YAML tests and mocks (search) |
| Manta (IBM) | technical column-level lineage from SQL, ETL and reports | metadata scanning; no runtime capture | SQL, ETL artefacts | licensed separately; per-source scan | not stated | lineage graph (search) |
| IBM Knowledge Catalog lineage | business lineage per asset | metadata import; lineage only for assets imported after the knowledge graph is enabled | not applicable | per asset | not stated | Asset Lineage tab (search) |
| Collibra lineage harvester | column-level lineage from SQL and ETL files | CLI harvester near the data; full sync | SQL, ETL | per source | not stated | Collibra lineage; the harvester is listed as deprecated with end-of-life 31 July 2026, and Collibra recommends Edge (search; not verified) |
| OpenLineage | run-level lineage events for jobs and datasets | integrations inside schedulers and frameworks (Airflow, Spark, dbt) emit events | not applicable | per job | none | JSON events against an OpenAPI and JSON Schema spec (fetched: openlineage.io) |
| Celonis | business process paths from event logs | event-log extraction from ERP and system tables; task mining on desktops | not applicable | per process and log | not stated | process models (search only) |

## 4. How competitors keep discovery proportionate

Each pattern below has a verified example. None of these tools measures the size of a change and sizes its discovery automatically.

1. **Reuse data that already exists.** Datadog Service Map builds from APM traces the team already emits. The OTel servicegraph connector does the same for any OTel-instrumented estate. Cost is the collector, not a new discovery run. Azure Migrate agentless analysis reads TCP connections from appliances that are already deployed.
2. **Scope to a unit the person chooses.** Azure Migrate asks the person to group servers into an application. vFunction recommends module-level scope. Datadog limits the map by time range. The OpenRewrite recipe `ModuleHasDependency` limits a scan to modules with a dependency marker.
3. **Quick tier, then full run.** AWS Transform separates a 5 to 30 minute repository analysis (MODA) from full transformation. Azure Migrate separates a recommended assessment from a custom one. Spec Kit and Kiro let a bug fix or a well-understood feature skip the full phase gates.
4. **Persist the expensive step once.** Devin's DeepWiki indexes a repository once at onboarding and reuses the wiki. Cursor reuses an index across clones (vendor figures: 99th percentile time to first query falls from 4.03 hours to 21 seconds). Claude Code and Kiro keep a human-readable steering file that is loaded every session. Swimm keeps docs current on commit so the expensive regeneration is incremental.
5. **Cap the work with declared limits.** Devin's `wiki.json` caps pages and notes. Dynatrace caps graph size at 4,000 nodes and 10,000 edges. Google's Mainframe Assessment Tool caps upload at 400 MB. Factory caps AGENTS.md loading at 80,000 characters.
6. **Choose the depth.** Devin's effort level (low, medium, high) sets the cost per wiki. Plan mode in Claude Code makes reading a step with no edits.
7. **Keep discovery and transformation apart.** Google's assessment tool groups code into migration units and leaves code rewriting to a separate product. AWS Transform's custom track analyses a repository before any transformation runs.

The tools do not give reliable run times for a small scan. Only AWS (5 to 30 minutes for MODA), Microsoft (a few minutes for the CLI), vFunction (1 to 3 days for collect and 1 to 3 days for analyse) and Devin (a few minutes for indexing, per its docs) state anything. Those figures are vendor figures and are not comparable.

## 5. Proportionality design for Specify

### 5.1 Principle

Discovery effort follows the change, and the person sets the depth. Specify chooses a default from the track and the declared scope, then shows what the run will cost. The person can accept or change it. Specify never runs a probe the person has not allowed.

### 5.2 Discovery weight

A topic gets one weight, recorded in `topic.md` as `weight:`, chosen at creation from the track and a scope question.

| Weight | When the default applies | What runs |
|---|---|---|
| skip | ideation track, or a modernization change that touches no existing code or data | nothing; the topic records one line naming the reason and who chose it |
| scoped read | a change limited to named files, modules or tables | file-based probes restricted to a slice (`discovery/slice.json`): surface, size, schema, dependencies. No live probes |
| targeted run | a change that alters behaviour of one capability | file-based probes on the slice, plus only the live probes that answer an open question (section 5.5) |
| full diff | a cutover or a replacement of a whole capability, or a change to the data a migration moves | all study levels: read, run and diff, with comparison probes |

The default for a modernization is "targeted run," and a cutover is "full diff." A person can change the weight. A downgrade from full diff needs a recorded reason, because the cutover plan depends on it.

### 5.3 When discovery is skipped

Skip is the default for an ideation topic, and for a modernization change that the person says touches no existing code, data or interface. The topic keeps a line in `topic.md`: "discovery skipped: <reason>, chosen by <person>." The conform gate treats a skipped topic as having no discovery claims, so nothing in a specification may cite a probe for it.

### 5.4 When it reads only the code the spec touches

The `size` probe already accepts a `slice.json` (design doc section 6). The same slice should restrict `surface`, `schema` and `dependencies`. The slice comes from the spec's file list or from the migration unit (section 5.8). Passive probes need no run time beyond a file walk, so the cost is bounded by the slice.

### 5.5 When it runs live probes

A live probe runs only when an open question names it. Each open Unknown in the discovery record maps to one or more probes. Example: "Which routes return 404 for a deleted record" maps to `answers`. A probe with no open question does not run. This turns the picker into a short list derived from the record, not from the 19-probe catalogue.

### 5.6 When it runs a full diff

Full diff runs comparison probes (`answers`, `stream-cut`) against a rebuild. It is reserved for a cutover, because each comparison needs two running systems and a long soak. The weight, not the person's enthusiasm, decides it.

### 5.7 Estimate before probes run

Before the first probe runs, the command prints a plan with three numbers: the probes selected and the open question each answers, the estimated time, and the request count for live probes. The estimate comes from the last run of the same probe against a source tree with the same hash. With no prior run, the command says "no prior run" and shows the request count only. The person confirms the plan. A `--yes` flag skips the prompt for scripted runs.

### 5.8 Lazy probing and migration units

Probes run per migration unit, not per estate. A unit is a set of files and tables with its own open questions. The Google Mainframe Assessment Tool groups code into sequenced units from call and data dependencies, which is the same grouping Specify needs. Specify can take unit boundaries from a dependency inventory (section 6.2) and run discovery one unit at a time.

### 5.9 Probe selection

The picker shows at most five probes by default, each mapped to an open question. The other 14 sit behind "more." The catalogue stays unchanged, so an existing `--probe +name` keeps working.

### 5.10 Caching

Passive probes (`surface`, `size`, `schema`, `dependencies`) are keyed by a hash of the source tree and the probe version. A run reuses the result when both match. `--fresh` forces a re-run. Live probes are not cached, because their results depend on the running system. Traffic fixtures are cached by their own set, as the design doc already describes (section 3).

### 5.11 What to cut or merge among the 19

| Probe | Recommendation | Reason |
|---|---|---|
| `size` | fold into `surface` output as a count per element, keep the name as an alias | a separate probe for one number adds a pick |
| `determinism` | run inside `mutation` when `mutation` runs | both answer confidence in the checker and the same input is replayed |
| `reachability` and `coverage` | keep both, default off for `coverage` | `reachability` is the executable answer; `coverage` is slow and optional |
| `sequence`, `ordering`, `distribution` | keep, default only in the full-diff weight | each makes many requests |
| `clock`, `concurrency`, `adverse` | default off; run only when an open question names them | these change state and need a copy target |
| `appearance`, `timing` | move to a separate surface group, default off | need a browser or a noise floor; rarely needed for a specification |
| `answers`, `stream-cut` | keep; `stream-cut` only in full diff | they need a rebuild |
| `traffic` | keep | it is the only passive way to observe behaviour |

Merging `size` into `surface` and `determinism` into `mutation` takes the count from 19 to 17. Default-off changes leave the catalogue intact. Net effect: a person sees at most five probes unless they ask for more.

## 6. Gaps: fix in core, or leave to packs

### 6.1 Recommendation

Core fixes these, because each is small and affects every run:

- Unrecognised source files are reported as gaps, with the count by extension and one example, rather than skipped silently.
- The picker says `needs --source <path>` or `needs --target <url>`, not `needs source`.
- The plan and estimate described in section 5.7.
- Caching for passive probes (section 5.10).
- Probe selection from open questions (section 5.9).
- Held-out fixtures, as an option that is off by default. Specify has no held-out set for grading parity today.

Extension packs cover these, because each needs a language or protocol parser that is large and specific:

- MUMPS and FileMan data dictionary (`^DD`), VistA routines.
- COBOL and copybooks, CICS, IMS DBDs, JCL.
- HL7 over MLLP, binary RPC, MQ.
- 3270 screen capture.
- RPG.
- Read-only production target handling for each pack's probes.

Core does not parse these. It reports them as gaps and accepts an inventory file that the pack or an existing tool produced (for example the Google Mainframe Assessment Tool export, the AWS Transform inventory, or ADDI output). An import is cheaper than a parser and uses the parser already built by the vendor.

### 6.2 How a company or partner ships a legacy pack

A pack is a directory with a manifest and probe programs. The probe contract already exists: a probe is a command that reads JSON on stdin and writes JSON on stdout (`design-discovery-probes.md`). A pack adds:

- `markers`: files whose presence turns the pack on (for example `*.m` plus a `^DD` export, or `*.cbl` plus a JCL file).
- `extensions`: the file types it reads.
- `probes`: declared commands, each with capabilities and an effects tag (`passive`, `read`, `change`).
- `inventory`: an optional import path, so an existing vendor tool can feed the result.

The pack is loaded only when a marker matches the source tree. A MUMPS pack adds nothing to a Python service. The default path stays the same. A pack's probes need the same approval as any declared probe, and a pack with no signature is marked as unsigned in the picker. Signing is backlog item D-11.

## 7. Backlog

Each item notes where it lands and whether it is proposed or already on main. Sizes: S, M, L. Acceptance criteria are written as checks a test or a reviewer can run.

**D-01: Report unrecognised source files as gaps** (akka/cli, `internal/discovery/surface.go`). Problem: a `.m` or `.cbl` file yields no element and no gap, so a run reads as complete. Proposal: count files whose extension has no adapter, group them by extension, and add one gap line per extension with the first path. Acceptance: a fixture with `.m` and `.cbl` files produces two gap lines naming the extension and count; the existing corpus test reports the same element counts as before; a unit test covers a file with an extension that has an adapter (no gap). Depends on: none. Size: S.

**D-02: Name the flag in the picker's unavailable reasons** (akka/cli, `internal/discovery/record.go`, `probe.go`). Problem: "needs source" reads as a property of the system. Proposal: map each capability to its flag (`source` to `--source <path>`, `http` and `declared` to `--target <url>`, `database` to `--database-var <NAME>`, `traffic` to `--traffic-file <path>`) and print that. Acceptance: with no `--source`, the picker line reads `needs --source <path>`; with no `--target`, the HTTP probes read `needs --target <url>`; a golden test covers each capability. Depends on: none. Size: S.

**D-03: Show a plan and estimate before probes run** (akka/cli, `cmd/akka/sdd_probes.go`, `internal/discovery/run.go`). Problem: the person cannot see what a run will cost. Proposal: `probes run` prints the selected probes, the open question each answers, the request count for live probes, and a time estimate from the last run with the same source hash; it asks for confirmation unless `--yes` is given. Acceptance: a run with no prior record prints "no prior run" and the request count; a run with a prior record prints a time figure from that record; `--yes` runs with no prompt; a non-interactive run without `--yes` exits without running probes. Depends on: D-05 for the time figure. Size: M.

**D-04: Select probes from open questions** (akka/cli `probes list --recommend`; akka/ai-marketplace `discover.md`). Problem: the picker lists 19 probes whatever the question. Proposal: each probe declares the question kinds it answers. `probes list --recommend` returns the probes that answer the open Unknowns named in the record, capped at five by default. Acceptance: with one open Unknown about routes, `--recommend` returns `surface` and not `sequence`; with no open Unknowns it returns none and says so; `--all` restores the full list. Depends on: D-06 (weight). Size: M.

**D-05: Cache passive probe results by source-tree hash** (akka/cli, `internal/discovery/run.go`, `surface.go`, `dependencies.go`, `schema.go`, `size.go`). Problem: every run re-walks the source. Proposal: key each passive result by a hash of the source tree and the probe version; reuse when both match; `--fresh` bypasses. Live probes are not cached. Acceptance: a second run with an unchanged tree reports each reused result and does not re-read the files (a test counts file reads); a changed file invalidates only the results that read that tree; `--fresh` re-runs all; a cached result records its hash in `run.json`. Depends on: none. Size: M.

**D-06: Discovery weight per topic** (akka/ai-marketplace, `plugins/akka/commands/discover.md`; akka/cli `topic.md` schema if validated there). Problem: discovery scales with the system, not the change. Proposal: add a `weight:` field to `topic.md` with skip, scoped, targeted and full, chosen from track and a scope question; the `system` step runs only the work the weight allows; a skip writes one reason line. Acceptance: an ideation topic records `weight: skip` without a probe step; a modernization topic defaults to `targeted`; a downgrade from `full` requires a recorded reason; a skipped topic cannot cite a probe in a finding (checked by `PROC-FINDINGS-PROBE-RAN` or a new condition). Depends on: none. Size: M.

**D-07: Restrict passive probes to a slice** (akka/cli `size` and the three passive probes; akka/ai-marketplace `discover.md`). Problem: the slice exists for `size` only. Proposal: `surface`, `schema` and `dependencies` read `discovery/slice.json` when present and report the slice in their output. Acceptance: with a slice naming two files, `surface` returns elements only from those files and records the slice in its result; with no slice, the output is unchanged (corpus test passes); a finding that cites a slice-scoped result states the slice. Depends on: D-06. Size: M.

**D-08: Map each open Unknown to the probe that answers it** (akka/ai-marketplace `discover.md`, `system` step). Problem: the `system` step decides probes by reading the command, not the question. Proposal: an Unknown line names the probe that would answer it, or "no probe." Acceptance: each Unknown created in the `system` step names a probe from the catalogue or says "no probe"; a `confirm` item can't close an Unknown that names an unrun probe. Depends on: D-04. Size: S.

**D-09: Fold `size` into `surface` and `determinism` into `mutation`** (akka/cli `probe.go`). Problem: 19 probes, two of which add a pick and no evidence. Proposal: `surface` output carries per-element counts; `mutation` runs `determinism` when selected; keep the old names as aliases so existing commands and records still work. Acceptance: `probes list` shows 17 probes; `--probe +size` and `--probe +determinism` still run and produce the same result files; the corpus count test is unchanged. Depends on: none. Size: M.

**D-10: Read-only production target kind** (akka/cli `target.go`, `probes target`). Problem: targets are copy-only, and the production kind exists only in the design doc. Proposal: add `production`, which resolves only passive and read capabilities. A change probe needs `copy`. Acceptance: a `probes run` against a `production` target runs `surface` and `schema` and withholds `sequence` with reason "needs copy: the target is declared production"; `traffic` imports a log file and refuses to proxy to a production target; both outcomes are recorded in `run.json`. Depends on: none. Size: M.

**D-11: Sign probe packs** (akka/cli `internal/exitconditions/probe_approval.go`, `docs/design-company-probes.md`). Problem: company and project probes carry a SHA-256 digest, not a signature, so a changed program is detected only by re-approval. Proposal: a detached signature over the manifest and program digest, verified at approval. Acceptance: a pack with a tampered program fails approval; a pack signed by an unknown key is refused with the key name; an unsigned pack is listed as unsigned in the picker. Depends on: D-12. Size: L.

**D-12: Pack contract for legacy extensions** (akka/cli, `docs/design-legacy-discovery.md`, new section). Problem: the design says COBOL and RPG are "gap only," with no path for a pack. Proposal: specify the manifest (`markers`, `extensions`, `probes`, `inventory`), the load rule (a pack is loaded only when a marker matches), and the inventory import format. Acceptance: a fixture pack with a `.m` marker is loaded for a MUMPS tree and not for a Python tree; a pack with an inventory file contributes its elements to `surface.json` with `via` set to the pack; the default corpus counts are unchanged. Depends on: D-01. Size: M.

**D-13: Gap list and estimate in the local console** (local console System map and probe picker; proposed, not verified against the console repo). Problem: the console shows probe availability without the reason, and it shows no gap list. Proposal: show the gap list from D-01 with the extension and count, the unavailable reason from D-02, and the plan from D-03 before a run starts. Acceptance: a run with `.cbl` files shows a gap line in the System map; a pick that needs `--source` shows the flag name; the console run shows the plan and waits for confirmation. Depends on: D-01, D-02, D-03. Size: S to M. Note: console code was not inspected in this study.

**D-14: Held-out fixtures for parity** (akka/cli `fixtures.go`, `internal/exitconditions`). Problem: Specify has no held-out set for grading parity, so a parity claim can rest on the cases it was tuned to. Proposal: `fixtures freeze --holdout <pct>` splits a fixture set with a recorded seed, freezes the held-out part separately, and reports the held-out result on its own line. Off by default. Acceptance: the split is reproducible from the recorded seed; a report shows the held-out pass rate beside the full pass rate; a held-out set is never used by `traffic` to create a fixture. Depends on: none. Size: M. Note: this belongs with the migration-service parity work (stage 4), so the item may move there.

## 8. Limits of this study

- Competitor coverage is partial. Verified against primary pages or fetched documents: CAST Imaging (vendor page), vFunction (vendor page), Azure Migrate, Google Mainframe Assessment Tool, AWS Transform (launch guide and search summaries for mainframe detail), Spec Kit, Kiro, Devin DeepWiki, Claude Code, Swimm (vendor overview), Factory, Dynatrace, Datadog, the OTel connector, Postman Insights, Speedscale, OpenLineage, OpenRewrite. Search snippets only: IBM ADDI, Rocket, Blu Age, Akto, Salt, GoReplay, Keploy, Manta, IBM Knowledge Catalog, Collibra, Celonis, Cursor (vendor blog only). Unverified: Heirloom, mLogica, Tessl's current state, Amp, Cody internals, CAST Highlight's language list.
- The vendor claims about speed and savings (10x, two-thirds, 40%, 90%) are vendor figures and are not used as evidence for any Specify decision.
- The IBM product page fetched returned different content, so IBM's watsonx Code Assistant for Z coverage rests on snippets.
- The console repo was not read. D-13 is a proposal.
- The three background survey agents returned no output file content before this study; the survey was completed by direct research and by two later agent reports that arrived as messages.

## 9. Sources

Repository (origin/main, read 2026-12-07):
- akka/cli `internal/discovery/probe.go` (Catalogue, DefaultAt, capabilities), `record.go` (RenderPicker, "Unavailable for this system"), `surface.go` (Surface walk, adapter table, markers, gap rules, MaxFileSize), `target.go` (TargetCopy as the only kind), `run.go`.
- akka/cli `docs/design-discovery-probes.md` (probe contract, capabilities, catalogue), `docs/design-legacy-discovery.md` (adapters, COBOL and RPG as gap only, safety rules, implementation plan), `docs/design-company-probes.md` (SHA-256 digest, not signed).
- akka/ai-marketplace `plugins/akka/commands/discover.md` (track gating, system step, five-question rule, probes: choice, sub-agent fan-out).

Primary and vendor sources read (URL and what it supports):
- https://docs.dynatrace.com/docs/analyze-explore-automate/smartscape/smartscape-concepts (Smartscape graph limits)
- https://docs.datadoghq.com/tracing/visualization/services_map/ (edges from APM traces, 30-day age-out)
- https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/connector/servicegraphconnector (servicegraph pairing, in-memory store, trace affinity)
- https://learning.postman.com/docs/insights/overview (Postman Insights agent and Enterprise plan)
- https://docs.speedscale.com/guides/dlp (masking at the forwarder, stable hash tokens)
- https://openlineage.io/docs/ (run-level lineage events)
- https://docs.openrewrite.org/concepts-and-explanations/lossless-semantic-trees and the OpenRewrite FAQ (LST build cost)
- https://docs.cloud.google.com/mainframe-assessment-tool/docs/overview and its support matrix (zip upload cap, LLM-based dependency identification, languages)
- https://learn.microsoft.com/en-us/azure/migrate/concepts-dependency-visualization and https://learn.microsoft.com/azure/migrate/add-copilot-code-insights (agentless dependency analysis, six-hour upload, application grouping, Copilot code insights)
- https://docs.aws.amazon.com/transform/latest/launchguide/aws-transform.html (AWS Transform tracks, MODA 5 to 30 minutes)
- https://docs.aws.amazon.com/m2/latest/userguide/set-up-ea.html (Enterprise Analyzer outputs, closed to new customers)
- https://vfunction.com/platform/ (static and dynamic analysis, Java and .NET, phase durations as vendor figures)
- https://www.castsoftware.com/products/imaging (vendor claims, MCP output)
- https://github.com/github/spec-kit (init in place, no inference of existing behaviour) and https://github.com/github/spec-kit/blob/main/spec-driven.md
- https://kiro.dev/docs/steering/ and https://kiro.dev/docs/specs/ (steering and spec files; Quick Spec from a community source)
- https://docs.devin.ai/work-with-devin/deepwiki (indexing, wiki.json limits, effort and ACU figures)
- https://cursor.com/blog/secure-codebase-indexing (Merkle tree, index reuse; vendor figures)
- https://code.claude.com/docs/en/memory and https://code.claude.com/docs/en/permission-modes (CLAUDE.md, /init, plan mode)
- https://docs.swimm.io/ (overview; Verify and auto-sync described in search summaries)
- https://docs.factory.com/cli/configuration/agents-md (AGENTS.md loading caps)
- https://www.ibm.com/think/architectures/patterns/genai-code-generation-z and IBM announcement snippets (ADDI relates programs; not fetched as a primary product page)
- https://github.com/buger/goreplay/wiki/Getting-Started, https://keploy.io/docs/, https://salt.security/use-cases/discover-all-apis, https://www.ibm.com/docs/SSNFH6_5.4.x/svc-welcome/manta.html (search snippets only)
- https://docs.tessl.io/ and https://tessl.io/blog/tessl-launches-spec-driven-framework-and-registry/ (search snippets; Tessl's current state unverified)
- https://www.celonis.com/blog/how-process-mining-modernizes-process-discovery (search snippet only)
