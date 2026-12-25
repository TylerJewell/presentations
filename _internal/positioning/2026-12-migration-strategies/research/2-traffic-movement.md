# Stage 2: Traffic movement

## 1. Summary

Traffic movement decides which system answers a request. Every technique here is a way to move that decision one capability at a time. The routing layer is the control point: it receives requests, sends each to the old or new system, and can copy requests to the new system without answering the caller from it (shadow). Canary and cohort routing reduce the share of live traffic on the new system while analysis runs. Blue-green switches a whole environment at once. Feature flags move the decision into code. The router location decides who controls the switch. A router in front of the old system is controlled by the customer's operations team. A router in front of Akka is controlled by whoever deploys Akka. Protocol matters: HTTP routers are standard, but binary RPC, HL7 v2 over MLLP, message queues, 3270 screens and batch files each need a decoder or a different divert point. Shadow traffic is the main source of evidence in this stage, and it carries the main risk: a mirrored write that reaches an outbound system (a payment, a notice, a claim) is a real effect. The reference implementation (vista-akka) uses a per-package mode in a Go proxy, with SHADOW returning the old answer and logging diffs. Its code, as read through a summarizing fetch of `cmd/strangler-proxy/main.go`, does not suppress outbound effects under SHADOW. The SHADOW read path calls both systems. A direct VistA write endpoint has no mode check and no Akka counterpart, and the `/akka/` reverse proxy forwards without consulting the mode. The shadow-compare RPC path that would write is defined outside that file and was not read, so the full write behaviour of SHADOW is not closed. A local clone and a line-level read are needed before this is stated as fact. Akka's hosted routes today map a hostname and a path prefix to one service. They have no weights, canary, header matching or mirroring (verified in the route descriptor reference). Any split or mirror for Akka-fronted traffic would have to live in a service Akka runs, or in a gateway the customer operates.

## 2. Techniques

### 2.1 Routing facade and "divert the flow"

**What it is.** A routing facade is a component that receives all traffic for a set of endpoints and forwards each request to either the old or the new implementation. Martin Fowler's strangler fig pattern uses a facade of this kind to replace a legacy system one piece at a time. The facade is the only path to the old system, so removing traffic from the old system is a routing change, not a code change.

**When to use.** When the old system has one or a few entry points (a load balancer, a terminal server, an API gateway, a message broker topic) that can be placed behind a new component. When each slice of behaviour can be identified by a key the facade sees: URL path, RPC name, tenant ID, message type.

**When not to use.** When callers connect to the old system directly by address, and the facade cannot be placed without changing every client. When the old system has state that is not reachable through the facade (for example, a batch job that reads its own files from disk).

**Preconditions.** A stable routing key. A way to route the key to a target without changing the caller. A way to observe which target answered each request.

**Failure modes.**
- Routes drift between the facade and the real edge. Traffic reaches the old system by a path that bypasses the facade (a second hostname, a batch job, a cron task). Symptom: diffs stop being logged for a capability while the old system's own counters keep rising. Detection: compare the old system's per-capability request count with the facade's count.
- The facade becomes a single point of failure. Symptom: an outage in the facade stops both systems.
- Stateful sessions cross targets. Symptom: a user's second request lands on a system that has no record of the first. See section 2.10.

**Evidence that it works.** Share of requests per capability by target, matched against the old system's counters. Zero requests reaching the old system through paths other than the facade. Error rate per target within the same window.

**Real-world examples.**
- Fowler, "StranglerFigApplication" (martinfowler.com, 2004; the pattern is described there). Unverified from memory in this session; the article was not fetched.
- The reference implementation (github.com/ahayden04/vista-akka) implements the facade as a Go proxy at `cmd/strangler-proxy/main.go`. Its README says the proxy handles `[XWB]` RPC traffic on TCP port 9435. The README says every legacy-to-Akka transition "is enforced in" that file. Routing decisions per package are not described in the README and were not read in source.

**Where it lives.** Customer edge (existing load balancer or gateway), Akka in front (a service that Akka runs, or a gateway in front of Akka), or a sidecar. See section 4.

**Inside the new system, on the Akka platform, or with customer operations.**
- New system: the facade code, if the facade is part of the modernized system.
- Akka platform: hosting for the facade if it is an Akka service. The platform route does not split traffic (section 3).
- Customer operations: the edge load balancer or gateway in front of the old system, and DNS.

### 2.2 Per-capability routers

**What it is.** A router that keeps a mode per capability (a slice of the old system moved independently), with a mode for each: LEGACY, SHADOW, CUTOVER, and in the reference implementation ROLLBACK_FENCE. Each mode decides whether the old system answers, the new system answers, or both run.

**When to use.** When capabilities move on different schedules, and each needs its own mode, rollback point and evidence. This is the design the reference implementation uses, with one mode per VistA package.

**When not to use.** When the whole system moves at once. A single global mode is simpler and matches the big-bang case.

**Preconditions.** A mapping from routing key to capability that is complete and single-valued. A place to store the mode that survives a restart of the router (see failure modes).

**Failure modes.**
- Mode is held in memory and lost on restart. Reference implementation: `pkgModes` is a package-level in-memory map guarded by `sync.RWMutex` (`mu`), and every package defaults to LEGACY at start (read from `cmd/strangler-proxy/main.go` through a summarizing fetch; line numbers were not available). A restart silently returns every capability to LEGACY. Detection: the migration service reads the mode from the router on each poll and compares it with the last value it recorded.
- Mode is set by POST `/api/modes/`, which requires a JWT with role `STRANGLER_OPERATOR`. Valid values are LEGACY, SHADOW and CUTOVER; `ROLLBACK_FENCE` is written temporarily during a package rollback and restored in a `defer`. The fence is a single boolean-style state with no lock or token, so two concurrent rollbacks on one package are not guarded.
- Model and router disagree. The TLA+ model in the reference implementation uses one global mode. The proxy uses per-package modes. Proofs cover the model, not the proxy (brief).
- An unmapped key falls through to a default target. Detection: count requests that match no capability.

**Evidence.** Mode per capability reported by the router, with the time of each transition. Count of unmapped keys (should be zero).

**Real-world examples.** The reference implementation (github.com/ahayden04/vista-akka, README and `formal/StranglerCutover.tla`; read at README level only). Parity figures from the same repository: 2,482 RPCs compared, 99.5% match on deterministic RPCs, 97.7% raw, 91.3% on a held-out set (brief). These are the candidate's figures and were not re-verified.

**Inside the new system, on the Akka platform, or with customer operations.** Mode store and transitions: new system. Mode enforcement: the router, which runs with the new system or in front of it. Mode changes approved by a person: customer operations or the program team.

### 2.3 Shadow traffic, dark launch and traffic mirroring

**What it is.** The router sends a copy of each request to the new system and discards the copy's response. The caller receives only the old system's response. The new system's response is compared with the old response afterwards. Variants:
- Envoy route mirroring: `request_mirror_policies` on a route. Verified from the Envoy API reference (`config.route.v3.RouteAction.RequestMirrorPolicy`): `cluster` names the target; `runtime_fraction` sets the share mirrored, and "If not specified, all requests to the target cluster will be mirrored"; `trace_sampled` controls tracing of the shadow request; `disable_shadow_host_suffix_append` (default false) controls the `-shadow` suffix on the Host header.
- Istio: `mirror` and `mirrorPercentage` on a VirtualService. Verified from istio.io: "If this field is absent, all traffic will be mirrored." Mirrored requests are "fire and forget," and "the responses are discarded." The Host/Authority header gets a `-shadow` suffix. Gateway API `RequestMirror` filter exists; its page does not describe a percentage (verified from istio.io, which describes it).
- NGINX `mirror` directive and AWS VPC Traffic Mirroring: not verified in this session. VPC Traffic Mirroring (verified from docs.aws.amazon.com) copies packets from an elastic network interface to a monitoring target, with filters and truncation. It works at packet level, not HTTP level. It can copy legacy TCP traffic to a decoder, but it does not replay requests.
- GoReplay (github.com/buger/goreplay): captures live HTTP traffic from network interfaces "in the background," without a proxy in the path, and replays it to a test environment with `--output-http`. Verified from the README. The page does not document rate limiting, sampling, or any way to exclude requests with side effects.
- Twitter Diffy (github.com/twitter-archive/diffy README, fetched): three instances, a candidate running new code, a primary running last known-good code, and a secondary running the same known-good code as the primary. Diffy compares raw differences between candidate and primary with non-deterministic noise between primary and secondary; if the two rates are "roughly the same," the difference is ignored. Write methods are blocked by default: "POST, PUT, DELETE are ignored by default," and `-allowHttpSideEffects=true` enables them. The README documents HTTP and HTTPS only; Thrift is not confirmed. The repository is archived and read-only. The Twitter blog post (blog.x.com) returned HTTP 403 on fetch and was not read.
- GitHub Scientist: see the verified note in the Scientist bullet above, which replaces the search-snippet version.

**When to use.** When the new system can execute a request without side effects, or when its side effects can be suppressed. When the old system's answer is the answer that counts. When the goal is a diff rate on live input.

**When not to use.** When the new system writes to an external system that cannot be suppressed (payment, mail, EDI, regulator filing) and no idempotency or suppression exists. When the mirrored load would overload the new system or a shared dependency.

**Preconditions.**
- The shadow path can be turned off immediately without affecting the primary path.
- Outbound side effects from the shadow path are blocked or redirected (section 2.9).
- Diffs can be normalised: timestamps, generated IDs, ordering that the old system does not guarantee. The reference implementation classified 45 non-deterministic RPCs (clock, PID, scheduler) (brief).

**Failure modes.**
- Shadow-side writes reach real systems. Symptom: duplicate records or notices in downstream systems. Detection: a per-target effect count against a sink that counts outbound calls from the shadow side.
- Diff noise hides real diffs. Symptom: diff rate stays high with no clear cause. Remedy: Diffy-style baseline (two copies of the old system, if the old system can be run twice), or normalisation rules with classification.
- Primary latency rises because the router buffers request bodies to copy them. Symptom: p99 on the primary path rises by the copy cost.
- Mirror response is used by mistake. Symptom: the caller sees new-system output. Mitigation: response is discarded at the mirror, and the proxy never returns shadow responses. The reference implementation returns the old answer in SHADOW (brief).

**Evidence.** Diff rate per capability, measured over a window of at least one full business cycle (the window length is a judgement; no source in this session gives a number). Count of mirrored requests against count of primary requests (should match within the mirror fraction). Count of outbound effects from the shadow side (should be zero). Diffs classified: deterministic, non-deterministic with reason, real.

**Real-world examples.**
- Envoy route mirroring (envoyproxy.io API reference, read at field level).
- Istio mirroring (istio.io task page, read).
- GoReplay (README, read).
- Diffy (Twitter engineering blog, 2015, from search results; the article's content is secondary here).
- Scientist (github/scientist README, fetched): `use` (control) and `try` (candidate) blocks; `run` returns the control's value; default comparison `==`, with a `compare` block to override; errors compared by class and message, with `compare_errors` to override; `run_if` and the experiment's `enabled?` gate control whether the candidate runs, with a warning that `enabled?` runs on every call; `publish(result)` is user-implemented; exceptions in the candidate are rescued and recorded, but timeouts are not handled. The README says "Scientist is only safe for wrapping methods that aren't changing data." It does not address candidate side effects directly and recommends changing both systems at once for writes.

**Inside the new system, on the Akka platform, or with customer operations.**
- New system: the comparison logic, diff store, and suppression of outbound effects (should be built into the Akka service, since the new system is the one whose writes must be suppressed).
- Akka platform: none. Akka route descriptor has no mirror field (section 3).
- Customer operations: the edge mirror, if one is used. The old system's diff counterpart.

### 2.4 Canary releases with automated analysis

**What it is.** A canary sends a small share of live traffic to the new system and reads the metrics of both sides over a window. The share grows in steps if the metrics stay within bounds, and the router returns to zero on failure. Automated analysis compares metrics from the canary with metrics from the baseline (here, the old system).

**Verified tooling.**
- Argo Rollouts: `AnalysisTemplate` (a template that defines how to perform canary analysis) and `AnalysisRun` (an instance of it). Fields verified: `successCondition`, `failureCondition`, `failureLimit` (default 0; -1 disables). When a background analysis fails, "the Rollout to abort, setting the canary weight back to zero." Inconclusive runs pause the rollout at its current step. The official analysis page names Prometheus, Datadog and Web only in passing; it has no provider list. Kayenta does not appear on that page. A search snippet named Kayenta as a provider, but that is not confirmed by the official page, so Kayenta is treated as unverified for Argo Rollouts. The page says new metric integrations are plugins.
- Flagger: adds a `Canary` resource around existing Deployments (per a comparison article from search; Flagger's own docs were not fetched). Release analysis queries Prometheus, Datadog, New Relic, CloudWatch, Dynatrace, InfluxDB and Stackdriver (search snippet; unverified against Flagger docs).
- Spinnaker Kayenta: named in search results only; not fetched.
- Google SRE book, "Release Engineering" (sre.google/sre-book/release-engineering/): the chapter mentions "strategies for canarying changes" and describes a canary as "starting a few jobs in our production environment after the completion of system tests." It refers to a separate workbook chapter on canarying releases, which was not fetched. The chapter does not discuss automated analysis or a traffic percentage.

**When to use.** When the new system can serve a share of live traffic, the caller can be routed per request or per cohort, and the metrics of both sides are available. Canary is a way to move traffic toward a release, and it can carry a shadow phase before it.

**When not to use.** When the share of traffic on the new system cannot be reversed without losing state (see section 2.10). When the new system's correctness depends on data that is not yet migrated, so a canary would show errors that are data errors, not code errors.

**Preconditions.** Routing that can send a stated share. Metrics for both targets with the same labels. A rollback that is fast enough to stay inside an SLO. A stated success condition set before the canary starts.

**Failure modes.**
- Canary share is too small to show a rare error. Symptom: canary passes at 1% and fails at 50%. Mitigation: a stated minimum request count per step.
- Metrics are inconclusive because the canary had no data. Argo Rollouts treats this as inconclusive, per the Argo page's inconclusive rule.
- Business errors are invisible to HTTP metrics. A 200 response with the wrong amount passes the canary. Mitigation: the diff rate from section 2.3 is a second gate.
- Canary and baseline are not comparable because of traffic mix. Mitigation: compare same-cohort slices.

**Evidence.** Per step: share, request count per target, error rate and latency per target, diff rate, outcome of the analysis, time in step.

**Real-world examples.** Argo Rollouts and Flagger documentation (partly verified, see above). Google SRE book, release engineering chapter (verified text, see above). Netflix Kayenta (named; source not fetched).

**Inside the new system, on the Akka platform, or with customer operations.** Analysis configuration and steps: new system (Akka service or the migration service). Share control: the router. Metric sources: wherever observability lives (customer or Akka). Approval of each step: a person, or an automated gate with a recorded decision.

### 2.5 Blue-green

**What it is.** Two complete environments: blue (current) and green (new). The router switches all traffic from blue to green at once. Blue stays running so the switch can be reversed.

**When to use.** When the new environment can be run whole, and the state it uses can be shared or switched with the environment. When a single switch is acceptable.

**When not to use.** When the two environments hold different state. A switch at the router does not move data. Blue-green in a migration is only safe when section 2 and the data stage (stage 3) provide one shared source of truth, or a fence (stage 5).

**Preconditions.** A single switch point. Green passes its checks before the switch. Blue remains running for a stated period after the switch.

**Failure modes.** Green and blue write to different stores and then diverge. Blue receives a write after the switch because of a stale client, DNS cache or long-lived connection. Symptom: lost writes in one environment. Mitigation: fence writes on blue before the switch (stage 5).

**Evidence.** Switch timestamp, check results before the switch, count of requests on blue after the switch (should fall to zero within the DNS or connection TTL).

**Real-world examples.** Fowler's blue-green deployment article (martinfowler.com/bliki/BlueGreenDeployment.html; not fetched, from memory). Kubernetes Gateway API HTTPRoute `backendRefs` can hold two backends with weights (not fetched).

**Inside the new system, on the Akka platform, or with customer operations.** The switch: whoever owns the router (customer edge or Akka route). Akka route change is a hostname-to-service change, not a weight (section 3). Blue environment decommission: customer operations.

### 2.6 Feature flags and progressive delivery

**What it is.** Code asks a flag service whether to take the new path, using a context (user ID, tenant, site). Flag changes take effect without a deploy. Progressive delivery combines flags with percentage rollouts and analysis.

**Verified.** OpenFeature (openfeature.dev) is an open specification for a vendor-neutral feature flag API. It defines an evaluation API, an evaluation context, providers (adapters to a flag system), hooks and events (verified from openfeature.dev intro page). LaunchDarkly and Unleash are named in the brief; their documentation was not fetched in this session.

**When to use.** When the switch is inside a service's code path, not at the edge. When the decision depends on a user or tenant attribute that the router cannot see. When the old and new paths can be in one deployable.

**When not to use.** When the old system is a separate deployable that the flag cannot reach. When flag evaluation adds a network call on the hot path without caching.

**Preconditions.** A flag service that the new system can reach, or a local cache with a safe default. A default value for each flag that matches the old behaviour. An audit log for flag changes.

**Failure modes.**
- Flag service outage returns the wrong default, moving everyone to the new path. Mitigation: default is LEGACY.
- Flags accumulate and are never removed. Each flag is a path to maintain.
- Flag evaluation differs across instances because of cache timing. Mitigation: pin a context to one evaluation per request.

**Evidence.** Flag state per capability over time, count of evaluations per variant, error count from the flag service.

**Real-world examples.** OpenFeature specification (verified). Scientist (section 2.3) is a flag-gated comparison pattern (gate via `enabled?`, verified from search snippet).

**Inside the new system, on the Akka platform, or with customer operations.** Flag definitions and evaluation: the new system, using a flag provider. Flag service hosting: customer or vendor. Akka platform has no flag service in the sources read in this session.

### 2.7 Cohort routing by tenant, site or user

**What it is.** Traffic is moved by a stable attribute of the caller, so a whole tenant, a whole site (hospital, branch, plant) or a fixed set of users moves together. It is the same router mechanism as section 2.2, with the key changed from capability to cohort. It is the phased strategy in the replacement stage (stage 1) implemented at the router.

**When to use.** When state is partitioned by tenant or site, so a cohort can move with its data. When customers need to be moved one at a time with a contact plan.

**When not to use.** When a cohort shares data with a cohort still on the old system (a patient seen at two hospitals, a shared allergy list). Cross-cohort reads then need the data stage's reverse sync, or a route that keeps the old system for that read.

**Preconditions.** A cohort key on every request. A mapping table from cohort to target, with a single owner. A way to move a cohort back.

**Failure modes.** Cohort key missing on some requests (default route used). Cohort mapping changed while a session is open (section 2.10). Shared-data reads cross cohorts (above).

**Evidence.** Count of requests per cohort per target. Count of requests with no cohort key.

**Real-world examples.** Not researched in this session beyond the brief's list. Sources to check: Fowler's strangler article (from memory, unverified).

**Inside the new system, on the Akka platform, or with customer operations.** Cohort mapping: new system or migration service. Enforcement: router. Cohort selection order: program team.

### 2.8 Protocol issues when the old system does not speak HTTP

The router must parse the old system's protocol to split traffic by key, and to copy requests for shadow. Each protocol below is listed with the divert point and the decoder needed. Items marked (memory) are from general knowledge and were not verified in this session.

**Binary RPC: VistA `[XWB]` broker.** The reference implementation uses a TCP proxy on port 9435 that parses the `[XWB]` framing (README; `internal/vista` contains an "[XWB] & HL7 v2.5.1 wire codec"). A generic TCP mirror (VPC Traffic Mirroring, section 2.3) cannot split requests by RPC name without this decoder. The proxy must read the RPC name from each frame before it can route or mirror. Responses must be consumed from the old side and returned to the caller on the primary path. Shadow responses must be read and discarded so the connection does not stall.

**HL7 v2 over MLLP (partly verified).** The framing bytes are verified from the `hl7v2` Rust crate source (docs.rs, `src/transport/mllp.rs`, v1.5.0): start block `0x0B`; end sequence `0x1C` then `0x0D`. The crate's module comment says MLLP framing is "as defined in the HL7 v2 specification," with no version or appendix. A search snippet claimed HL7 v2.5.1 Appendix C; that is unverified. Oracle's Sun Adapter docs describe the end-character defaults inconsistently (CR in one place, FS in another), so the framing should be checked against the HL7 document itself. The framing bytes are single-byte values, so payload bytes equal to them can break framing. A router splits on frames, reads the message type and sending facility from the MSH segment, and routes by that key. The receiving system returns an ACK or NAK for each message. Under shadow, the new system's ACK must not reach the sending system, or the sender counts two ACKs. The ACK/NAK semantics that the router must preserve were not read from a primary source.

**Message queues (memory).** Divert by queue or topic. Two consumers on the same queue split messages between them, so both cannot run as live consumers. Shadow is safe only with a second consumer on a copied topic whose output is discarded. The idempotency requirement in section 2.9 applies to replays.

**CICS / 3270 screens (partly verified).** IBM Host Access Transformation Services (HATS) and Host On-Demand document macro recording: once record mode starts, keystrokes are captured into a macro, and macros are stored as XML scripts played back by a runtime (IBM Macro Manager exercise and HATS 9.5 intro, from search snippets; not read in full). These are web-to-terminal tools; they show that a 3270 flow can be driven and recorded from the outside, but no source read in this session documents traffic capture for mirroring a 3270 session or the exact recording steps for CICS. The screen flow is the protocol. Divert options are a terminal front end that maps screens to requests, or a web front end that replaces the terminal and calls the old transactions through a gateway. Shadow of a screen flow requires replaying input keystrokes in order and comparing resulting screens. Whether a 3270 data stream can be intercepted at the network layer without the terminal emulator is unverified.

**Message queues, IBM MQ / JMS bridge (partly verified).** The JMS acknowledgment-mode documentation (IBM Knowledge Center, from search snippet) notes that a failure before acknowledgment may make more than one message available for redelivery, so consumers are at-least-once. An IBM APAR (PH71769) reports duplicate processing of messages on z/OS when a stand-alone JMS application runs against CSQSERVICE1, with backout counts rising. The IBM documentation for the MQ JMS bridge itself was not found, so the bridge's behaviour is unverified. The divert rule (two live consumers split messages; shadow needs a copied topic whose output is discarded) follows from queue semantics and is not checked against an IBM source.

**Batch files (unverified).** No source was found in this session for batch interception. Divert by file landing location or schedule. Shadow means running the new job on the same input file and diffing output files. The router is the file-drop directory or the job scheduler. Partial files and re-runs need the job to be idempotent on its output.

### 2.9 Writes under shadow: side effects, idempotency and suppression

**The problem.** A mirror copies a request. If the request writes, the shadow side writes too. A write is safe to mirror only if it is one of: (a) to a store the shadow owns and the primary does not read; (b) idempotent by key, so a replay does not duplicate; or (c) with outbound effects suppressed.

**Options.**
1. Read-only shadow. Mirror only reads; writes are not mirrored. Compare the state the old system returns on reads. Cheap and safe. Does not test writes.
2. Shadow writes to its own store. The new system applies writes to its store and not to the old store. Comparison is of resulting state at checkpoints, not of responses. Needs state comparison.
3. Shadow with outbound effects suppressed. Each outbound adapter (mail, payment, EDI, filing) has a shadow mode that records the effect and does not send. The reference implementation does not do this, per the code read: its SHADOW read path calls both systems; the VistA writeback endpoint (`/api/wire/writeback-allergy`) writes to VistA directly with no mode check and no Akka write; and the `/akka/` reverse proxy forwards without consulting `pkgModes`, so Akka clinical writes are not suppressed by SHADOW. Only the rollback fence blocks POSTs to `/akka/api/clinical/`. The shadow-compare RPC path (`/api/rpc/shadow-compare`) calls `callAkkaRpcShadowFull` and `callVistaRpcLive`; whether these write is defined outside the proxy file and was not read.
4. Idempotency keys on every write. A replay of a fenced drain (stage 5) can apply the same write twice without effect.

**Failure modes.** Shadow writes sent to a real outbound system. Writes applied out of order by a replay. Shadow store diverges and cannot be reset without a rebuild.

**Evidence.** Count of outbound calls from the shadow path (should be zero). Count of shadow writes that matched a primary write by key. Count of replays that were no-ops because of idempotency keys.

**Real-world examples.** Diffy blocks POST, PUT and DELETE by default and needs `-allowHttpSideEffects=true` to send them (README, fetched). Scientist's README says it is "only safe for wrapping methods that aren't changing data" (fetched). Both tools therefore leave write suppression to the system under test.

**Inside the new system, on the Akka platform, or with customer operations.** Suppression and idempotency: new system (Akka service code, outbound adapters). Verification that outbound adapters are suppressed: a test that counts outbound calls. Downstream systems that receive the effects: customer operations.

### 2.10 Session affinity and in-flight requests at switchover

**The problem.** A session that started on the old system may continue on the new system after a switch, and state may be missing. An in-flight request may be half-processed when the switch happens.

**Options.**
- Pin sessions to the target that started them (sticky routing by session ID, or a session map at the router). Switch only new sessions. Drain old sessions. This is the common choice for interactive systems.
- Drain: stop accepting new sessions on the old target and let open ones finish, with a time limit.
- For terminal sessions (3270), a session cannot switch mid-flow. The switch takes effect at the next transaction start.
- For queued work, stop consuming on the old side and let in-flight messages finish before the consumer moves.

**Failure modes.** Session continues on the wrong target and reads stale state. Drain time limit exceeded and the session is cut. Long-lived connections (WebSocket, streaming) do not see the switch until they reconnect.

**Evidence.** Count of sessions by target, count of sessions pinned after switch, count of sessions cut by drain timeout.

**Real-world examples.** Not researched in this session. Akka route descriptor has `allowStreaming` (timeout 60 seconds, extended to 30 minutes for streaming endpoints, verified from the route descriptor reference) and it has no session affinity field (verified).

**Inside the new system, on the Akka platform, or with customer operations.** Session map: router or new system. Drain policy: program team, recorded in the plan.

### 2.11 Latency and capacity cost of mirroring

**Cost model.**
- Primary path latency: the router reads and buffers a request body to copy it. The copy itself is asynchronous in Istio (fire and forget) and in Envoy by default. Buffering adds latency proportional to body size. No measured numbers are in this session's sources.
- Capacity on the new system: a 100% mirror sends the full peak load to the new system. A 10% mirror sends 10% (Envoy `runtime_fraction`; Istio `mirrorPercentage`).
- Capacity on shared dependencies: the new system calls its own dependencies on each mirrored request. If those dependencies are shared with production, the mirror adds load to them. Mitigation: a separate instance or dependency for shadow.
- Diff storage: one diff record per compared request. Storage grows with mirror rate times request volume.
- Cost is roughly linear in the mirror fraction for compute and storage. The formula must be measured on the target workload.

**Evidence.** Primary p50, p99 with and without mirror. Shadow CPU and memory against primary. Diff store growth per day.

**Real-world examples.** Envoy and Istio documentation (section 2.3, fraction fields). No measured latency data in sources read.

**Inside the new system, on the Akka platform, or with customer operations.** Shadow sizing: new system. Shared-dependency isolation: customer operations or the platform team.

## 3. What Akka's platform routes support today (verified)

Verified from doc.akka.io (route descriptor reference, "Invoking Akka services" page, both fetched 2026-12-07).

- Route descriptor fields: `host` (must be a configured project hostname), `routes` (list of rules), `tls` (`clientValidationCa`, `serverCertificate`), `validation` (`clientCertificate`, `httpBasic`), `corsPolicy`.
- Each rule has `name` (debug label), `prefix` (must start with `/`), `route.service` (one service in the same project), and `allowStreaming` (default false; extends timeout from 60 seconds to 30 minutes).
- `StringMatcher` types exist for `validation`: `exact`, `hasPrefix`, `hasSuffix`, `regex`. They apply to validation, not to routing.
- Not present in the descriptor reference: weights, traffic splitting, canary, traffic mirroring, header matching, session affinity, `enableWebsockets` (the search snippet mentioned it; the descriptor reference fetched does not list it).
- Akka does not strip or rewrite the path prefix. The service receives the full path.
- Routes are global by default and are replicated to a new region in multi-region projects unless created with a regional flag (from "Invoking Akka services").
- TLS certificates are provisioned automatically through Let's Encrypt (from "Invoking Akka services").
- A custom hostname is registered with the CLI, and routes are not provisioned until DNS is correct; DNS changes can take up to 24 hours (from search result snippet; the page was not read in full; treat as unverified).

Consequence for this stage: an Akka route moves a whole hostname-prefix to one service. A split between the old system and Akka for the same prefix needs a service that Akka runs to fan out, or a router outside Akka. Shadow of Akka-bound traffic needs the same. The migration service's readiness check for "Akka route points at the new service" can read the route with `akka_routes_get` / the routes API, which is available as an MCP tool in this environment (`mcp__plugin_akka_akka__akka_routes_get`, `akka_routes_list`); the tool's output was not called in this session.

## 4. Where the router lives, and who controls switchover

| Topology | Router location | Who controls the switch | Consequence |
|---|---|---|---|
| Customer edge | Existing load balancer, gateway, or DNS in the customer's network, in front of the old system | Customer operations | Specify and the migration service can record and check the switch but cannot make it. Attestation and detection only. |
| Akka in front | A service Akka runs (facade), or an Akka route to a facade | Whoever deploys and operates the Akka service | Specify can build the switch mechanics and carry out the switch through the platform after a person agrees. The old system's side is still customer-controlled (its network, its database, its traffic). Akka route cannot split; a facade is needed. |
| Sidecar or in-cluster mesh | Envoy or Istio beside each service | Platform team | Fine-grained, mirror and canary built in. Works only where the mesh runs. Not available for mainframe or terminal flows. |
| In-process | Code path with a flag or comparison (Scientist-style) | Developer, per code path | Only for code the new system runs. Cannot route traffic away from the old system's network address. |

The deciding factor the brief gives is whether customer traffic reaches Akka first. In the "customer edge" row, it does not. In the "Akka in front" row, it does, and the facade is Akka-owned.

## 5. Readiness signals for the migration management service

Each signal lists the check, what to call or probe, and what counts as ready. None of these were run in this session.

**R2-01 Router reachable and reporting mode.** Probe: HTTP GET to the router's mode endpoint. The reference proxy sets modes with POST `/api/modes/`; a GET form was not confirmed. The proxy also exposes diffs at `/api/parity/events` and Prometheus metrics via `renderPrometheusMetrics` (code read). The README's `/metrics` endpoint belongs to the Akka service. A router mode read endpoint must be specified (see S2-02). Ready: the router answers and reports one mode per capability that matches the migration service's record.

**R2-02 Edge DNS record points at the router.** Probe: resolve the public hostname against several resolvers (authoritative NS and two public resolvers). Ready: all answers equal the router's address or CNAME target; TTL is at or below the value the plan sets (for the switch window).

**R2-03 Load balancer target group weights.** Probe: AWS `DescribeListeners` and `DescribeTargetGroups` (weighted forward action); GCP URL map weights; F5 or NGINX configuration API. Ready: the weights match the canary percent in the migration service. Not ready: any target with health check failing.

**R2-04 Target health.** Probe: AWS `DescribeTargetHealth`, Kubernetes endpoints or EndpointSlice readiness. Ready: every target registered for the capability is healthy.

**R2-05 Gateway route for the capability.** Probe: Kubernetes Gateway API HTTPRoute `status` conditions (`Accepted`, `ResolvedRefs`); Akka `akka_routes_get` for the Akka hostname and prefix. Ready: route accepted and backend refs resolved; route prefix maps to the intended service.

**R2-06 Firewall and network path to the old system.** Probe: TCP connect from the router's network to the old system's port (for example port 9435 in the reference implementation; a 3270 port; an MLLP port). Probe: TCP connect from the new system's egress to the old system (for CDC and reverse sync). Cloud network reachability analysis (AWS Reachability Analyzer) for path confirmation. Ready: connect succeeds from each required source. Not ready: connect fails or times out.

**R2-07 Protocol handshake with the old system.** Probe: send one protocol-level no-op or sign-on (for `[XWB]`, the broker sign-on; for MLLP, a test HL7 message with an expected ACK; for 3270, a logon screen check). Ready: the expected reply comes back within a stated time.

**R2-08 TLS certificate.** Probe: `openssl s_client` (or a TLS library) against the router's hostname and the old system's endpoint; check `notAfter`, SAN match, chain. Ready: valid for at least the migration window plus a margin set by the plan.

**R2-09 CDC connector health (stage 3).** Probe: Debezium REST `GET /connectors/<name>/status`; replication slot lag in PostgreSQL (`pg_replication_slots`). Ready: connector RUNNING, lag below the threshold in the plan. (Stage 3 readiness belongs to the data research; listed here because the router depends on it.)

**R2-10 Database grants on the old system.** Probe: run a read-only check with the service account (for example `has_table_privilege` on the required tables in PostgreSQL). Ready: all required privileges present. Not ready: any missing.

**R2-11 Freeze windows.** Probe: calendar API (Google Calendar in this environment) or a configured change-calendar endpoint. Ready: no freeze window overlaps the planned step. Can only be detected if the customer exposes a calendar; otherwise it is an attestation (exit condition sign-off).

**R2-12 Shadow sink suppression.** Probe: the new system's outbound-call counter in shadow mode over the last window. Ready: zero outbound calls with shadow flag set. Not ready: any non-zero count.

**R2-13 Diff rate within limit.** Probe: query diff store for the capability over the window. Ready: diff rate below the threshold in the exit condition, with non-deterministic diffs classified.

## 6. Stage states and transitions this stage contributes

States are per capability. Stage 5 (rollback) and stage 6 (decommission) define the states after CUTOVER. This stage defines the states from LEGACY up to CUTOVER.

| State | What routes | Entry | Exit |
|---|---|---|---|
| LEGACY | 100% old system | Capability is defined in the migration service | Readiness for shadow is ready (R2-01, R2-02, R2-06, R2-07, R2-08 pass). |
| SHADOW | Old answers; new receives mirrored copy at a stated rate | Shadow readiness passes; shadow sink suppression (R2-12) in place | Diff rate and mirror count meet the stage 4 exit conditions for the window; or a person stops it. |
| CANARY (n%) | n% of live traffic answered by new | Shadow exit passed; canary step approved; weights ready (R2-03, R2-04, R2-05) | Analysis passes for the step; advance to next n or hold; failure returns to LEGACY. |
| CUTOVER | 100% new answers; old system kept warm and reachable | All canary steps passed; data stage (stage 3) cutover criteria met (writes fenced if required by stage 5) | Stage 5 rollback window closed, or rollback triggered. |

Transitions and their owners:
- LEGACY to SHADOW: Specify or the migration service sets the mode. The router enforces it. Customer operations confirm the network path.
- SHADOW to CANARY: a person approves. Automated gate recorded.
- CANARY to CANARY (larger n): automated analysis passes and a person approves, or the policy allows automatic steps.
- Any state to LEGACY: rollback. The router flips the mode. Stage 5 defines the fence and reverse sync, when needed.

## 7. Backlog candidates

Each item's "where it lands" uses the destinations in the brief. "Proposal" means no Akka feature exists today.

**S2-01. Per-capability traffic mode record.** Lands: migration service. Problem: no store holds the mode per capability, the router's mode, and the transition history. Proposal: a per-capability record with mode, canary percent, mirror rate, last transition time, and the router's last reported mode. Acceptance: a mismatch between record and router reported mode raises NOT_READY; a router restart that resets a mode is detected within one poll interval. Depends on: none. Size: M.

**S2-02. Router contract for modes.** Lands: akka/ai-marketplace plugin (generated router code) and akka/cli (checks). Problem: the Go proxy's mode set and the TLA+ model disagree (one global mode vs per package). Proposal: a router contract listing modes, per-capability keys, and a mode endpoint; generated from the spec. Acceptance: exit condition "router reports one mode per capability matching the record" passes against the reference implementation. Depends on: S2-01. Size: M.

**S2-03. Outbound effect suppression for shadow.** Lands: plugin (generated outbound adapters) with a counter. Problem: nothing in Specify prevents a shadow write from sending mail, payment or EDI. The reference implementation's SHADOW path does not suppress writes (code read, section 2.9). Proposal: every outbound adapter in the new system accepts a shadow flag that records the call and does not send; a counter reports suppressed calls. Acceptance: exit condition "zero outbound calls from shadow path" passes in a shadow run. Depends on: none. Size: M.

**S2-04. Diff classification store.** Lands: plugin and local console. Problem: diffs are logged but not classified (deterministic, non-deterministic with reason, real). The reference proxy keeps diff events in memory, capped at 200 (code read), and nothing is persisted. Proposal: a diff record with key, classification, reason; console view per capability. Acceptance: every diff in a shadow window has a classification; unclassified count is zero before canary. Depends on: S2-03. Size: M.

**S2-05. Canary gate as an exit condition.** Lands: plugin (exit condition kind). Problem: the plan has a Rollback field but no canary step gate. Proposal: an exit condition kind "canary-step" that reads error rate, latency and diff rate per target and passes or fails against stated thresholds; minimum request count per step. Acceptance: condition fails when new-side error rate exceeds the threshold and passes at the threshold. Depends on: S2-04. Size: M.

**S2-06. Readiness probes for the edge (DNS, TLS, reachability).** Lands: migration service. Problem: no detection of DNS, certificate, or firewall state. Proposal: probes R2-02, R2-06, R2-08 with results recorded per capability. Acceptance: each probe returns ready or not ready with the observed value; a staged test environment shows a wrong DNS target as not ready. Depends on: S2-01. Size: M.

**S2-07. Protocol handshake probes.** Lands: migration service, with a probe module per protocol. Problem: a TCP connect does not show the old system answers correctly. Proposal: R2-07 probes for `[XWB]`, MLLP and 3270 as separate modules. Acceptance: each module returns the protocol-level reply within the stated time against a test fixture. Depends on: S2-06. Size: L.

**S2-08. Session pinning rule.** Lands: new system (router code). Problem: no session affinity for capabilities that move. Proposal: a session map keyed by session ID that pins open sessions to their starting target; new sessions follow the mode; drain timeout in the plan. Acceptance: a session started on LEGACY remains on LEGACY across a mode change until it ends or the drain timeout passes. Depends on: S2-01. Size: M.

**S2-09. Akka route split proposal.** Lands: Akka platform (proposal only). Problem: Akka routes map one prefix to one service; no weights, mirror, or header matching. Proposal: route rules with weighted destinations and a mirror destination. Acceptance: a platform-side design exists; the descriptor reference lists the fields; a canary on a test project moves the stated share. Depends on: none. Size: L. Status: proposal; not verified as planned by Akka.

**S2-10. Facade service template for Akka in front.** Lands: akka/ai-marketplace plugin. Problem: a facade that routes per capability to the old system or a new Akka service has to be written for each migration. Proposal: a template with per-capability mode, cohort key and shadow hooks, generated from the migration spec. Acceptance: template passes conform with mode and shadow exit conditions. Depends on: S2-01, S2-02, S2-03. Size: L.

**S2-11. Cohort mapping with a single owner.** Lands: migration service. Problem: cohort-to-target mapping is not recorded anywhere a check can read. Proposal: a cohort table with owner, default route, and a check for requests without a cohort key. Acceptance: a missing cohort key is counted and reported; mapping changes are audited. Depends on: S2-01. Size: S.

**S2-12. Traffic state on the local console.** Lands: local console. Problem: no view of mode, canary percent, mirror rate and diff rate. Proposal: a per-capability panel reading the S2-01 record and S2-04 diffs. Acceptance: panel shows every capability's state with the time of last transition. Depends on: S2-01, S2-04. Size: S.

**S2-13. Attestation exit conditions for customer-controlled traffic steps.** Lands: plugin (exit condition kind sign-off). Problem: traffic changes at the customer edge are not recorded as sign-off items. Proposal: sign-off conditions "customer confirms edge switch for capability X" and "customer confirms rollback path tested", recorded with the person and time. Acceptance: conform reports NOT_READY until both are signed. Depends on: none. Size: S.

**S2-14. Feature flag adapter.** Lands: akka/ai-marketplace plugin. Problem: no standard way to gate a new path by a flag in generated code. Proposal: an OpenFeature provider configuration with default LEGACY and an evaluation context of capability and cohort. Acceptance: flag service outage returns LEGACY for every capability in a test. Depends on: S2-11. Size: M. Status: proposal.

**S2-16. Fence and writeback idempotency.** Lands: new system (router code). Problem: in the reference proxy, the rollback fence is a single state with no lock or token, so concurrent rollbacks on one package are not guarded, and the allergy writeback creates a new entry on each POST because its ID is time-derived (code read). Proposal: a fence token per rollback, a lock per package, and request-derived idempotency keys on every write. Acceptance: two concurrent rollback requests on one package result in one fence; a repeated writeback with the same key creates one record. Depends on: S2-02. Size: S.

**S2-15. Shadow and canary run plan section.** Lands: akka/cli (plan template). Problem: the plan's Rollback field does not require a shadow window, a canary schedule, or a drain timeout. Proposal: a plan section per capability with shadow window, canary steps, drain timeout, and rollback path. Acceptance: `/akka:plan` for a modernization fails without these fields. Depends on: none. Size: S.

Total backlog items: 16.

## 8. Sources

Verified (fetched in this session, 2026-12-07 unless noted):
- https://doc.akka.io/reference/descriptors/route-descriptor.html: route descriptor fields; no weights, mirror, or header fields.
- https://doc.akka.io/operations/services/invoke-service.html: routes and hostnames; no path rewriting; global routes; Let's Encrypt TLS; no splitting.
- https://www.envoyproxy.io/docs/envoy/latest/api-v3/config/route/v3/route_components.proto: `RequestMirrorPolicy` fields; default of `runtime_fraction` (all requests mirrored when unset); `-shadow` suffix control. Read through the first 100,000 characters of a 242,748-character page; the mirror field is in that part.
- https://istio.io/latest/docs/tasks/traffic-management/mirroring/: `mirror`, `mirrorPercentage`, fire-and-forget, `-shadow` suffix.
- https://argo-rollouts.readthedocs.io/en/stable/features/analysis/: AnalysisTemplate and AnalysisRun, `successCondition`, `failureCondition`, `failureLimit`, abort on failure, inconclusive pause. Kayenta is not on this page.
- https://sre.google/sre-book/release-engineering/: canarying text; the chapter refers to a separate canarying chapter in the workbook (not fetched).
- https://docs.aws.amazon.com/vpc/latest/mirroring/what-is-traffic-mirroring.html: VPC Traffic Mirroring concepts, packet-level, filters, truncation, supported sources.
- https://openfeature.dev/docs/reference/intro: OpenFeature concepts.
- https://github.com/buger/goreplay: GoReplay capture and replay modes; no side-effect filter documented.
- https://github.com/ahayden04/vista-akka (README, read at top level): `cmd/strangler-proxy/main.go`; `[XWB]` TCP proxy on 9435; `internal/vista` codec; `formal/StranglerCutover.tla`.
- https://github.com/ahayden04/vista-akka/blob/main/cmd/strangler-proxy/main.go: read through a summarizing fetch (no line numbers; the fetch returned a scraped page). Mode map, `/api/modes/`, `routeRead`, SHADOW dual call, writeback endpoint, `/akka/` proxy, diff events, rollback idempotency. Confirm against a local clone before quoting line-level claims.
- https://github.com/github/scientist (README, fetched in full).
- https://github.com/twitter-archive/diffy (README, fetched in full; archive note; HTTP side-effect default).
- https://argo-rollouts.readthedocs.io/en/stable/features/analysis/ (fetched again for providers: Prometheus, Datadog, Web named in passing; no Kayenta).
- https://docs.rs/crate/hl7v2/1.5.0/source/src/transport/mllp.rs (MLLP byte constants from the crate source).

From search results only (not fetched; secondary):
- https://github.blog/engineering/infrastructure/scientist/ (Scientist 2016 article).
- https://www.infoq.com/news/2015/09/twitter-diffy (Diffy summary; blog.x.com post returned HTTP 403).
- https://docs.oracle.com/cd/E19509-01/821-0377/agvgh/index.html (Sun Adapter for TCP/IP HL7: end-character defaults inconsistent across pages).
- https://www.ibm.com/products/host-access-transformation-services and the IBM Macro Manager exercise / Advanced Macro Guide (HATS and Host On-Demand macro recording).
- https://www.ibm.com/support/knowledgecenter/en/SSFKSJ_8.0.0/com.ibm.mq.dev.doc/q032230_.htm (JMS acknowledgment modes).
- https://www.ibm.com/support/pages/apar/PH71769 (duplicate processing, CSQSERVICE1).
- https://www.envoyproxy.io/docs/envoy/latest/start/sandboxes/route-mirror (Envoy mirror sandbox; search result only; the API reference above is the primary source used).
- https://docs.flagger.app and Kayenta in Argo Rollouts: named in search results; not confirmed on official pages in this session.

From memory, unverified:
- Fowler, "StranglerFigApplication" (martinfowler.com, 2004).
- Fowler, "BlueGreenDeployment" (martinfowler.com/bliki).
- MLLP framing and HL7 v2 ACK behaviour (general HL7 knowledge).
- Message-queue consumer semantics, 3270 terminal flows, batch file patterns: general knowledge, no source read.
- Netflix Kayenta: named, no source read.
- LaunchDarkly, Unleash: named in brief; no documentation read.
- AWS Reachability Analyzer, Debezium REST API, PostgreSQL `has_table_privilege`: named from general knowledge; no documentation read.
