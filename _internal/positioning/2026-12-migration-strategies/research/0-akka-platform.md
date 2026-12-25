# 0. Akka platform capabilities relevant to migration

Research date: 2026-12-07. Sources: doc.akka.io (llms-full.txt and individual pages), the akka/akka-sdk repository (main, via `gh api`), the akka/cli repository (origin/main at 401a48b, 2026-12-06), and the akka/ai-marketplace repository (origin/main at f81da95, 2026-12-03). Items marked **[unverified]** come from memory or were not read in a primary source.

## 1. Summary

The Akka platform gives a migration service the parts it needs to hold state, run long processes, react to events and expose an API: Event Sourced Entities, Key Value Entities, Workflows with pause, timeout and compensation, Timed Actions, Consumers that read entity events, other services' streams and Kafka or Pub/Sub topics, Views, HTTP, gRPC and MCP endpoints, OpenTelemetry export, and multi-region replication with per-entity replication filters. Specify has a ship pipeline with organization-declared steps, exit conditions of three forms (command, test, sign-off), a probe framework that speaks HTTP to a declared copy, and gates including a `cutover-plan` kind.

The platform does not give a migration router. Ingress routes match on hostname and path prefix only, and each rule sends to one Akka service. The route descriptor has no weights, no header match, no mirroring and no canary. Traffic can therefore move between old and new code by path prefix, but not by percentage, header, or cohort at the ingress. A percentage split exists only for model traffic through the inference gateway (Akka Optimize `canary` outcome), which is not a service route.

Services can run side by side during a rolling update, and the docs say calls by service name can reach an instance running an older version of the service. Multi-region replication is documented, including a read-only mode (`primarySelectionMode: none`) that is an intermediate step for changing the primary, and project-level primary changes. Service-level freeze or read-only mode does not exist.

Specify's ship pipeline has tiers (author, review, release) but no stage model. Ship steps are shell commands declared in the organization's policy file and run only with `--execute` after a dry run. Adding a stage model (shadow, canary, cutover, rollback, decommission) would attach at the ship tier and gate layer. Nothing in the CLI or the marketplace plugin treats a stage.

The deciding factor from the brief holds: the Akka side can carry out the new system's side only if customer traffic reaches Akka first. If traffic reaches the old system first, the traffic split has to happen at the customer's edge, and Akka's role shrinks to the new system and the migration service's own state.

Totals: 13 backlog candidates (S0-01 to S0-13).

## 2. Verified platform facts by area

### 2.1 Routes and ingress

- **Route descriptor** (`reference/descriptors/route-descriptor`). Fields: `host` (required, must be a project hostname); `routes` (list of rules: `name`, `prefix` (required, starts with `/`), `route.service` (a service in the project), `allowStreaming`); `tls` (`clientValidationCa`, `serverCertificate`); `validation` (`clientCertificate.subjectMatches`, `httpBasic`); `corsPolicy`. No weight, header, method, or mirror field. Verified.
- **Streaming limit.** A request or SSE stream ends after 60 seconds unless its rule sets `allowStreaming: true` (up to 30 minutes). Verified in the route descriptor and HTTP endpoint docs.
- **Hostnames.** Added to a project with `akka hostnames`-style commands (`akka project hostnames`, cli `project_hostnames.go`). A CNAME points to the value Akka returns. Akka provisions a Let's Encrypt certificate for hostnames it serves. Verified in the HTTP endpoint docs and cli source.
- **Multi-region routes.** Routes are global by default and replicate to each new region. A route can be regional (`--region`) so a region serves a different hostname. Verified in the multi-region setup doc.
- **Route CLI.** `akka routes create|list|get|update|delete|apply|edit|export`. `akka services expose SERVICE --uri-prefix ... --hostname ...`, `unexpose`, `pause` (scales to zero, keeps data), `resume`, `restart` (rolling by default, `--force` kills instances). Verified in `cmd/akka/routes.go` and `cmd/akka/service.go` on origin/main.
- **Route change propagation time.** Not documented in the pages read. **[unverified]** The invoke-service page that would state it was not reachable at the URL in the index (404 on the `.html.md` path).
- **Hostname-to-service mapping across services.** A prefix can map to one service only. An Akka route cannot forward to a non-Akka URL. An old system outside Akka is reached only through an Akka service that calls it over HTTP (`HttpClientProvider`), or through an edge outside Akka. Egress rules are managed with `akka project network-policy add egress-rule`. Verified in cli `network_policy.go`.

### 2.2 Service deployment, versions and rolling updates

- **Deploy.** `akka service deploy NAME IMAGE` for experiments; `akka service apply -f service.yaml` with a service descriptor for production (the descriptor is the complete configuration, and `apply` removes settings not in it). Verified in cli and the service descriptor reference.
- **Service descriptor fields.** `image`, `env` (including `valueFrom.secretKeyRef`), `resources` (instance type, autoscaling 1 to 10 instances, CPU threshold), `telemetry` (tracing, resource attributes), `replication` (`replicated-read`, primary selection mode), `workloadIdentity`, `tls`. Verified.
- **Rolling updates.** The runtime rolls new versions in waves, and old and new versions run side by side during the transition. The platform's own statement: "Old and new versions run side by side." Verified (AAO capabilities table, deployment and operations concept page).
- **Stale routing during a rolling update.** A service instance that has not finished `onStartup` is not ready. Calls by service name can reach "another instance that runs an older version of the service." Verified (`sdk` service setup docs).
- **Version identity.** A deployed version is identified by its container image tag or digest. No service revision object, no rollback command, and no traffic-weighted version exists in the CLI. Verified by searching origin/main for `rollback` in the service and route commands (no matches).
- **Pausing.** `akka service pause` scales to zero and keeps data, which is the closest documented primitive to a whole-service stop. Verified.
- **Deleted service recovery.** `akka service restore` recovers a service deleted within two weeks. Verified.
- **Regions.** `akka regions list`, `akka project regions add|list|set-primary`, `akka project settings down-region`, `akka service pause --region`. A new region requires redeploying services because images are per-region unless a global registry is used. Verified in the multi-region setup doc.
- **Primary selection.** `request-region` (default) or `pinned-region`. A third value, `none`, makes all regions read-only and rejects writes. Changing primary requires the `none` step first, then the change. Verified in the multi-region setup doc and service descriptor reference.
- **Replication lag.** Shown in the Control Tower replication section (console). Metrics for replication lag in the telemetry reference **[unverified]**.
- **Active-active.** Stateful components replicate across regions with asynchronous replication. A primary accepts writes per component instance (request-region) or per project (pinned-region). The concepts page also says Event Sourced Entities can take "replicated writes" with conflict-free replicated data types for state that can be merged. The descriptor field for that mode was not found. **[unverified]** as a configurable mode.
- **Replication filter.** Event Sourced Entities and Key Value Entities can limit which regions replicate them, changed at runtime by the entity (`@EnableReplicationFilter`, `updateReplicationFilter`). Verified in the SDK source (`akka-javasdk/src/main/java/akka/javasdk/annotations/EnableReplicationFilter.java`) and the SDK docs.
- **Entity origin and writes.** Writes forwarded to the primary region. A Workflow's primary is fixed at its creation region. Verified in the multi-region operations concept page.

### 2.3 Components

| Component | Relevant facts (verified unless marked) |
|---|---|
| Event Sourced Entity | Append-only journal, snapshots, per-entity primary region, optional replication filter. The journal is the source for Consumers. |
| Key Value Entity | Latest state per key. Consumers receive state changes, with the latest state guaranteed and intermediate states not. |
| Workflow | Durable steps with a persisted transition before each advance. Retries until the recovery strategy limit. Step timeouts (`defaultStepTimeout`). `pause` with a `pauseSetting` duration and a timeout handler (human acceptance pattern). `suspend` and `resume` from outside. Compensation is application code. External calls are not idempotent by default; the docs require deduplication tokens. Workflow state is consumable. |
| Timed Action | Scheduled or delayed call; survives restarts; payload should carry only an ID. Verified (concept and timed action docs). |
| View | Read projection built from entity events, service streams, or topic messages; queryable through endpoints; updated asynchronously. |
| Consumer | Sources: Event Sourced Entity journal (`@Consume.FromEventSourcedEntity`), Key Value Entity state (`@Consume.FromKeyValueEntity`), Workflow state (`@Consume.FromWorkflow`), another Akka service's stream (`@Consume.FromServiceStream`, requires a producing `@Produce.ServiceStream` and an ACL), a topic (`@Consume.FromTopic`: Kafka, Google Pub/Sub, Azure Event Hubs). Delivery is at-least-once. A consumer that throws redelivers the same message and stalls until the fix is deployed, unless the handler returns `effects().ignore()`. `@Consume.StartFrom(latest=true | timestamp=...)` is supported for all sources except topics. Verified in the consuming-and-producing docs. |
| Endpoints | HTTP (`@HttpEndpoint("/prefix")`, with OpenAPI, SSE, WebSocket, static web app assets), gRPC, MCP (tools, resources and prompt templates for MCP clients), webhooks through HTTP. Service ACLs (`@Acl`) control inter-service calls. |
| Brokers | Kafka (Confluent, AWS MSK, Aiven, self-hosted), Google Pub/Sub, Azure Event Hubs. Topic names are independent of the broker technology. Broker connection details live at the project level. CloudEvents format. Verified. |

Consumer stall is the main failure mode for a dual-write or reverse-sync design. A message that always fails blocks that consumer. A message type that the producer adds before the consumer knows it also stalls unless `ignoreUnknown = true`.

### 2.4 Observability

- **Export.** OpenTelemetry metrics, logs and traces to `kalixConsole`, OTLP (gRPC or HTTP), Google Cloud, Azure Monitor, Splunk HEC, Prometheus remote write. Configured per project with an observability descriptor (`akka project observability apply|edit|export`). Verified in the observability-exports page and the observability descriptor reference.
- **Changes apply on restart.** Observability changes take effect when a service restarts, which AAO does as a rolling restart. Verified.
- **Traces.** Beta. Off by default (`telemetry.tracing.enabled`). Spans for Event Sourced Entities, Key Value Entities, endpoints, consumers and views. Head sampling defaults to 1 percent. Verified.
- **Metrics.** Documented metrics include HTTP server request duration and active requests, RPC and MCP call durations, entity command and persist durations, consumer message duration and source, and component activation and recovery. Custom resource attributes can be added through service labels and `telemetry/resourceAttributes`. Verified in the metrics reference.
- **Reading metrics programmatically.** The Platform API (gRPC and REST) covers organizations, projects and services. A metrics or traces query API was not found in the docs read. **[unverified]**. The migration dashboard could read metrics from the customer's own backend through the exporter, or through the console.
- **Logs.** Viewable in the console (`akka services logs`) and exportable. Data sanitization masks PII in logs and model inputs (docs).

### 2.5 Specify and the CLI

- **Ship.** `akka specify ship <review|release> [dir]` (cli `cmd/akka/sdd.go`). Tiers: `author` (precondition for every ship), `review`, `release`. The verdict is READY_TO_SHIP or NOT_READY. With READY_TO_SHIP it lists the org-declared ship steps from `--policy` (`ship.steps`: each is `name` and `action`, an `action` run as a shell command). Dry run by default; `--execute` runs them. Each release ship records its steps in the record ledger. No stage concept. Verified.
- **Exit conditions** (`internal/exitconditions`). Own conditions a project writes: forms `command` (passes on exit 0), `test` (one Maven test), `signoff` (a person closes it, no auditor). Autonomy values: `auto`, `human-signoff`, `attested` (closed by a recorded attestation). Waivers exist. Verified.
- **Gates.** Gate kinds in `internal/record/gates.go` include `cutover-plan`. A gate names a review (screen, data model, storyboard, cutover plan) before a phase may start. Verified.
- **Probes** (`internal/discovery`, `akka specify probes`). Built-in groups: interface, behaviour, comparison, confidence, appearance, timing. Live probes speak HTTP only. Targets are declared with `--kind copy`, the only target kind. Probes and auditors are external programs on a JSON stdin/stdout contract. Company probes come from the governance policy with a SHA-256 integrity check, not a signature. Verified in cli source.
- **Fixtures.** `akka specify fixtures replay|freeze` and `conditions graduate` rewrite parity auditors to use frozen fixtures so they survive the original system being switched off. Verified (brief; cli `sdd_probes.go`).
- **Local console Specify pages** (`internal/companion/specify`). Conditions, discovery, design, ideas, probes, records, tasks, verification, timeline, gates, projects. A migration page would be a new screen in this set. Verified by directory listing.
- **Plan template.** Delivery phases carry a Rollback field, and the marketplace plan command says "For a modernization, name the cutover and how traffic returns to the old system." Verified in `ai-marketplace` `plugins/akka/commands/plan.md`.
- **Discovery Track.** `Track: ideation | modernization`. Verified in `plugins/akka/commands/discover.md`.

### 2.6 Verify and Optimize (only where they bear on migration)

- **Routing rulesets** (`inference/routing`, `reference/descriptors/routing-ruleset`). Outcomes: `toDestination`, `canary` (`baseline`, `candidate`, `candidatePercent` from 0 to 100, two decimals), `deny`, `byClassifier`, `byAttribute`. A canary keeps every request in one conversation on the same arm while the rule is unchanged, and the share is changed by writing the rule again. Each decision is written to an evidence log. Verified. This is the only percentage split in the platform, and it applies to model calls through the inference gateway. It is the nearest existing precedent for a per-capability percentage ramp.
- **Model serving staged rollout.** Serving has "staged rollout of new versions" for model endpoints. Verified in the Optimize concept page. Not a service route.
- **Verify.** Five control mechanisms, governance and the ledger for AI systems. Relevant to a migration only as evidence storage; the ledger records routing decisions, which is the evidence pattern the migration service needs. Verified from the About pages; the ledger detail was not read.

## 3. What is missing

| Need | Status |
|---|---|
| Weighted or percentage traffic split between two services at ingress | Missing. Prefix routing only. |
| Header or cohort match at ingress | Missing. |
| Traffic mirroring (shadow) at ingress | Missing. An Akka service must make the second call itself. |
| Route change propagation time | Not documented in pages read. |
| Service-level freeze or read-only mode (per service, not per region) | Missing. `primarySelectionMode: none` is regional state for replicated components. |
| Rollback of a service to a prior image as one command | Missing. Redeploy an older image or `pause` and `resume`. |
| Stage model in Specify ship (shadow, canary, cutover, rollback, decommission) | Missing. |
| Readiness checks for external prerequisites (CDC, DB grants, certificates, freeze windows, DNS) | Missing as a platform feature. The probe framework checks HTTP targets only. |
| Metrics query API for a dashboard | Not found in docs read **[unverified]**. |
| Egress reachability check from a service to a named customer system | Not found. Egress policy exists; a reachability probe is not documented. |

## 4. Proposed architecture: migration management service (proposal)

Nothing in this section is verified as a platform feature. It is built from the verified components above.

**Placement.** Two options.
- Option A: same project as the modernized system, so it shares regions, hostnames and observability. Its failure domain is the same as the new system's.
- Option B: separate Akka project in the same regions. It reads the modernized system's state through its API and through its own endpoints. Its failure domain is separate, and it can keep running while the new system is paused. The recommendation is B for the control state and A for the router if the router must sit in front of the new system. **[proposal, to decide with Tyler]**

**Components.**
- `CapabilityEntity` (Event Sourced Entity, keyed by capability ID). Holds the current stage (for example `LEGACY`, `SHADOW`, `CANARY(pct)`, `CUTOVER`, `ROLLBACK_FENCE`, `DECOMMISSIONED`), the readiness result per prerequisite, and the change history. Every stage change is an event. Stage transitions are commands; the entity refuses a transition whose entry criteria are not met.
- `CutoverWorkflow` (Workflow, one instance per transition). Steps: re-check readiness, request sign-off (`pause` with a timeout handler that does not advance), apply the stage change to the router and the entity, verify (health and parity counters for a window), and compensate by restoring the previous stage. External calls carry a deduplication token.
- `ReadinessTimer` (Timed Action per capability, periodic). Calls prerequisite probes (HTTP calls to customer endpoints, egress permitting), writes results to the entity. It passes only an ID in the payload.
- `EvidenceConsumer` (Consumer from the router's shadow-diff topic or from a service stream). Records parity results into a View. Consumer errors stall the consumer, so the handler must classify errors and use `ignore` only for messages it can safely drop.
- `CdcHeartbeatConsumer` (Consumer from a Kafka or Pub/Sub topic that the CDC connector writes heartbeats to). Its last-seen timestamp is the CDC readiness signal.
- `StageView` (View). The overall ready / not-ready answer per capability and the evidence behind each stage.
- `MigrationEndpoint` (HTTP). Read API for the dashboard, write API for sign-offs and stage requests, protected by ACL and JWT.
- Router. Either an Akka service that receives the traffic for a prefix and forwards to old (HTTP to the legacy URL) or new (service call) according to the capability's stage, or a component outside Akka at the customer's edge. The first is possible only if traffic reaches Akka first.

**How Specify generates or configures it.** The plan phase emits the capability list and the stage rules from the modernization discovery track. The ship pipeline gains a stage argument (S0-11). Exit conditions for each transition are probes or signed-off conditions. The migration service's own code is produced by the SDD workflow like any other service, so its probes and conditions run through `akka specify`.

**Limits of this architecture.**
- The traffic split is a service-side choice (the router) unless the ingress gets weights (S0-01).
- Shadow comparison doubles load on the old system and needs the old system to tolerate it.
- Reverse sync from the new system to the old one runs through a Workflow and a Consumer. Both retry, so the old system's writes must be idempotent.
- Readiness of customer-side prerequisites depends on the Akka runtime's reach into the customer network. This needs a check per deployment before the design is committed.

## 5. Stage states and transitions contributed by this stage (platform)

The platform contributes the new system side of these states. The migration service owns the lifecycle.

| State | Who holds it | Entry | Exit |
|---|---|---|---|
| `deployed-new` | Akka (service deployed, all instances ready in all regions) | Rollout complete in every region (AAO rolling update finished) | Route rule for the capability added |
| `routed-shadow` | Router (Akka service or edge) | Shadow route active and diff stream flowing | Parity gate passed over a window |
| `routed-canary(p)` | Router | Canary percent set; share of conversations recorded | Percent reaches 100 or rollback |
| `primary-new` | Akka (route to new, writes on new) | Cutover gate signed | Rollback fence or decommission |
| `fenced` | Akka (service paused or read-only) | Freeze requested | Drain completed |

Entry and exit criteria for each are in the backlog items below.

## 6. Readiness signals for the migration management service

| Prerequisite | Owner | How it could be detected | What counts as ready |
|---|---|---|---|
| Ingress route to new service | Akka | `akka routes get` or Platform API (once available) | Route rule exists, status synced in all regions |
| Service instances ready | Akka | `akka services get --status` | All instances ready, image tag equals the target |
| Replication caught up | Akka | Control Tower replication lag, or a metrics query (not verified) | Lag below the agreed threshold for a window |
| Old-system traffic path (edge) | Customer | HTTP probe on the old hostname through the edge | Response from the expected backend; a header or body marker |
| CDC connector | Customer | Heartbeat topic consumed by `CdcHeartbeatConsumer` | Last heartbeat within the threshold |
| DB grants on the old system | Customer | Probe endpoint in the customer's network, called from a Timed Action (egress needed) | Test query succeeds with the migration role |
| Certificates | Akka and customer | TLS handshake probe on each hostname | Valid chain, expiry beyond the threshold |
| Freeze window | Customer | Calendar feed or a sign-off record | Window open and signed |
| DNS | Customer | DNS lookup probe | Resolves to the intended target |

## 7. Backlog candidates

Each item: id, title, where it lands, problem, proposal, acceptance criteria, depends on, size.

**S0-01. Weighted and header-based route rules at Akka ingress**
- Lands: Akka platform.
- Problem: a route rule sends to one service. A percentage or cohort split between old and new code cannot be done at ingress.
- Proposal: a route rule may name two services with weights, or match a header, with the same `prefix` and `name` fields. Weights and headers are per rule.
- Acceptance: over 10,000 requests, a 5 percent weight routes between 4.5 and 5.5 percent to the second service. A header match routes all and only requests carrying it.
- Depends on: none.
- Size: L.

**S0-02. Measure and publish route change propagation time**
- Lands: Akka platform (documentation and measurement).
- Problem: the time from `akka routes update` to the first request served by the new rule is not documented.
- Proposal: measure per region and publish a p95 figure; state whether an in-flight stream keeps the old rule.
- Acceptance: a page states the p95 for each region and the stream behavior, with the measurement method.
- Depends on: none.
- Size: S.

**S0-03. Shadow (mirror) route rule**
- Lands: Akka platform.
- Problem: shadow comparison needs a second copy of each request. Today the Akka service must make the second call itself.
- Proposal: a route rule with a `mirror` target that receives a copy of each request, with the primary response returned to the client and the mirror response discarded.
- Acceptance: the mirror receives every request the primary receives, its response is never returned, and a mirror failure does not change the primary response or latency beyond a stated bound.
- Depends on: S0-01.
- Size: L.

**S0-04. Per-route metrics**
- Lands: Akka platform.
- Problem: metrics show `http.route` as a path template, not the route rule name or destination service.
- Proposal: add the route rule name and destination service as attributes on HTTP server metrics.
- Acceptance: a request count per route rule name and destination service is exported through OTLP and readable in the console.
- Depends on: none.
- Size: M.

**S0-05. Read API for migration state**
- Lands: Akka platform (Platform API).
- Problem: a migration dashboard needs routes, rollout status, image tag, instance readiness and replication lag from one API.
- Proposal: expose those fields through the Platform API (gRPC and REST) and the Akka CLI with JSON output.
- Acceptance: one call per service returns image tag, instances ready per region, rollout state and route rules; one call per project returns replication lag per component type.
- Depends on: none.
- Size: M.

**S0-06. Service-level read-only (fence) mode**
- Lands: Akka platform.
- Problem: the `none` primary selection mode is regional for replicated components. A rollback fence needs to reject writes to a whole service, in one step, with a visible state.
- Proposal: `akka services fence SERVICE` puts the service in a mode that rejects non-read commands with 503, reports it in status, and clears with `unfence`.
- Acceptance: after a fence, every write command returns 503 in every region; a read returns the last committed state; `status` shows `fenced`; unfence restores writes.
- Depends on: none.
- Size: M.

**S0-07. Migration router sample for the Akka SDK**
- Lands: akka/akka-sdk samples.
- Problem: no sample shows a per-capability router that forwards to a legacy URL or a new service by mode.
- Proposal: a sample with an HTTP endpoint and a `CapabilityEntity` mode, forwarding to an external HTTP target through `HttpClientProvider` and to an Akka service through the component client, with a sticky canary keyed on a conversation or request ID.
- Acceptance: the sample passes integration tests for LEGACY, SHADOW and CANARY modes, and the canary split holds within a stated tolerance over 1,000 requests.
- Depends on: S0-03 for shadow in the platform form; otherwise the sample implements shadow in code.
- Size: M.

**S0-08. Reverse-sync Workflow template**
- Lands: akka/akka-sdk samples.
- Problem: reverse sync from the new system to the old one needs idempotent replay, dedupe keys and a stall policy. No sample exists.
- Proposal: a Workflow that consumes new-system events through a Consumer, writes to the old system with a deduplication token, records progress, and marks a failing record for review rather than blocking the consumer.
- Acceptance: replaying the same event three times writes once; a record that fails 5 times is parked and does not stall later records.
- Depends on: none.
- Size: M.

**S0-09. Specify probe kind for external prerequisites**
- Lands: akka/cli (internal/discovery and Specify probes).
- Problem: probes speak HTTP only and check a declared copy. Prerequisites such as CDC lag, DB grants and certificates need a readiness probe with a pass or fail result and evidence.
- Proposal: a readiness probe that calls a declared HTTP endpoint or reads a topic heartbeat, records the reading with a timestamp, and reports ready or not ready against a threshold.
- Acceptance: a probe run writes a record with the reading, threshold and timestamp; a failing reading produces NOT_READY for the linked condition.
- Depends on: none.
- Size: M.

**S0-10. Stage-transition gate in exit conditions**
- Lands: akka/cli (internal/exitconditions and internal/record/gates.go).
- Problem: `cutover-plan` is a review gate. A stage transition needs a machine-checked gate that reads the migration service's state.
- Proposal: a gate kind `stage-transition` with an argument naming the capability and target stage; it is green when the migration service reports that stage's entry criteria met and a sign-off is recorded.
- Acceptance: the gate is NOT_READY until both conditions hold; a waived gate is recorded in the ledger with the waiver.
- Depends on: S0-05, S0-09.
- Size: M.

**S0-11. Stage argument on `akka specify ship`**
- Lands: akka/cli (cmd/akka/sdd.go).
- Problem: ship has review and release tiers and no notion of a stage. A stage change should run its own declared steps and be recorded as a stage.
- Proposal: `akka specify ship stage <capability> <shadow|canary|cutover|rollback|decommission>` runs the auditors for that stage and then the org's steps for that stage. Dry run by default, as today. The ship record carries the stage.
- Acceptance: a stage ship refuses when the prior stage is not the recorded one; `--execute` runs only the steps for that stage; the record includes capability, stage and steps run.
- Depends on: S0-10.
- Size: M.

**S0-12. Migration service scaffold from the plan**
- Lands: akka/ai-marketplace plugin (plan and specify commands).
- Problem: a migration service has the same components for every project. Writing it by hand repeats the work.
- Proposal: the plan phase, when the track is modernization, emits a service spec with one capability entity, workflow, timer, view and endpoint per capability, and the exit conditions for each stage.
- Acceptance: a generated spec for two capabilities compiles, passes its unit tests, and lists one stage gate per transition.
- Depends on: S0-10, S0-11.
- Size: L.

**S0-13. Local console Migration page**
- Lands: local console (akka/cli internal/companion/specify).
- Problem: the console shows conditions and gates but no per-capability stage view.
- Proposal: a page listing each capability with its current stage, readiness per prerequisite, the last transition, and the evidence link.
- Acceptance: the page renders from the migration service's API; each capability row links to its gate and evidence; the page renders at 1280 by 720 without horizontal scrolling.
- Depends on: S0-05.
- Size: M.

## 8. Sources

- doc.akka.io/llms.txt and /llms-full.txt (fetched 2026-12-07). Sections read: About Akka and the four solutions; Messaging & events; Consuming and producing; Durable execution; Events and streaming; Workflows (SDK); Multi-region setup (`operations/regions/setup.html.md`); Multi-region operations (`concepts/multi-region`); Availability and recovery (`concepts/availability`); Observability exports (`operations/observability-and-monitoring/observability-exports.html.md`); Route descriptor (`reference/descriptors/route-descriptor.html.md`); Service descriptor (`reference/descriptors/service-descriptor.html.md`); Project descriptor (`reference/descriptors/project-descriptor.html.md`); Routing requests to models (`inference/routing`); Routing ruleset reference; Production readiness; Metrics reference (`reference/telemetry/metrics.html.md`); Observability descriptor reference (`reference/descriptors/observability-descriptor.html.md`); Automate (Platform API link); HTTP endpoints; Views.
- doc.akka.io invoke-service and deploy-service pages: 404 at the `.html.md` URLs in the index. Not read. Their content is cited second-hand only through the route descriptor and multi-region pages that link to them.
- github.com/akka/akka-sdk (main, via `gh api`): `akka-javasdk/src/main/java/akka/javasdk/annotations/` (Migration.java, EnableReplicationFilter.java, Consume.java, Produce.java, http/); latest release v3.7.3 (2026-11-23).
- /c/Users/tyler/akka-cli-src (origin/main 401a48b, 2026-12-06): `cmd/akka/routes.go`, `cmd/akka/service.go`, `cmd/akka/sdd.go` (ship), `cmd/akka/network_policy.go`, `cmd/akka/sdd_probes.go`, `internal/exitconditions/own.go`, `internal/exitconditions/model.go`, `internal/exitconditions/policy.go`, `internal/record/gates.go`, `internal/discovery/target.go`, `internal/companion/specify/` (directory listing).
- /c/Users/tyler/akka-ai-marketplace (origin/main f81da95, 2026-12-03): `plugins/akka/commands/plan.md` (rollback and cutover text), `plugins/akka/commands/discover.md` (Track).
- Brief: `C:/Users/tyler/competition/_internal/positioning/2026-12-migration-strategies/research/_brief.md` (platform status, reference implementation).
