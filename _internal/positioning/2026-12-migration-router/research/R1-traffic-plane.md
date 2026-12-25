# R1: Traffic plane for the migration router

Research file R1 for the migration router. Date: 2026-12-10. Scope: how real systems route, mirror, split, compare and switch request traffic during a migration, and what went wrong. Web reads only. Nothing in this file is published or shared.

Status markers used below:
- **Verified** means the claim was read in a primary source (vendor documentation, source repository, or the originating engineering text) in this session, or in the prior research files listed in section 6.
- **Snippet** means the claim came from a search result summary only. The page was not read in full.
- **Inference** means the claim is this file's reasoning from verified facts.
- **Not verified** means the claim is from memory or was not found.

Prior research read before this file: `2-traffic-movement.md`, `0-akka-platform.md`, `7-migration-control-landscape.md` (migration-strategies), and `5-active-management.md` (migration-observability). This file does not repeat their findings. Section 3 lists what this file adds.

## 1. Summary

A migration router sends each request to the old system or the new system, copies requests for shadow comparison, and splits a share of live traffic for canaries. Production systems do these three things with different tools. Proxies and meshes (Envoy, Istio) split and mirror HTTP traffic with weights and fractions, and they record nothing about the migration itself. Shadow comparison tools (Scientist, Diffy, Google Dual Run) compare responses, and they leave write suppression to the system under test, except where a product for a specific protocol does it. Strangler-fig routers (AWS Refactor Spaces, Azure's façade guidance) split by URI path and leave the percentage, the evidence and the rollback rules to the team.

Verified across the sources in this file:
1. Shadow responses are discarded by the mirror path in Envoy, Istio and Diffy. The primary path returns only the old system's answer.
2. Write suppression is handled by the system under test, not by the mirror. Diffy blocks POST, PUT and DELETE by default. Scientist states it is safe only for code that does not change data. Google Dual Run's Single Output Hub blocks the secondary's writes for MQ endpoints. Dual Run's Dualize mode records and replays a transaction and does not state a secondary block in the page read.
3. Stateful protocols need a session component. Dual Run keeps one TCP socket per client connection for TN3270.
4. Canary stickiness is supported by Envoy hash policies (read in part, see section 2.4) and by the Akka Optimize canary, which keeps a conversation on one arm.
5. Idempotency handling is defined by the payment platform in detail. Stripe's API v1 stores the first response for a key and returns it on retry, prunes keys after at least 24 hours, and errors when parameters differ.
6. Stripe's own online migration method, read in its original text, uses dual writes ramped by percentage, a backfill, a verification job, and Scientist to compare reads. Its text describes no rollback step.
7. Azure's strangler-fig guidance states that the façade must not become a single point of failure or a bottleneck, and that rollback to the legacy database is possible only while the legacy objects still exist.
8. AWS Migration Hub Refactor Spaces is closed to new customers as of November 7, 2025, and AWS names AWS Transform as the replacement for similar capabilities.
9. Read-your-writes across old and new is handled in practice by dual reads, ordered read switches and a per-session write position. The sources read give these practices, and no router product read implements the per-session position (section 2.5a, snippets).

The design requirements in section 4 follow from these facts. Most table stakes exist in some product for some protocol. No product combines a per-capability mode, sticky canary by entity, write suppression for arbitrary protocols, parity evidence per routing decision, and a rollback that refuses while writes are unreconciled. The gaps are listed per topic and collected in section 4.

## 2. Topics

### 2.1 Proxies and meshes

| Product | Mechanism | Granularity | What it records | Rollback behaviour | Limits |
|---|---|---|---|---|---|
| Envoy weighted clusters | `WeightedCluster` on a route splits traffic across clusters by weight. The total is the sum of the cluster weights. `runtime_key_prefix` lets a runtime key change the weights without a config push (Verified, Envoy `route_components.proto`, first 100,000 characters). `total_weight` is deprecated (Verified, same source). | Per route, per request. | Envoy stats per cluster. No migration record. | Set the weight to zero. Not an operation the router records. | The split is per request unless a hash policy is set (see 2.4). Runtime weights are read by the proxy; the page read does not give the update latency. |
| Envoy request mirroring | `request_mirror_policies` on a route action. `runtime_fraction` sets the share. When unset, all requests are mirrored. `trace_sampled` controls tracing of the shadow request. `disable_shadow_host_suffix_append` controls the `-shadow` Host suffix (Verified, Envoy API reference, read in research file 2). | Per route. | Stats on the mirror cluster, as for any cluster. | Remove the policy. | Mirror is asynchronous. The response to the mirror is discarded. Body buffering before the copy is needed for request bodies (Inference from the policy's existence; the buffering size was not read). |
| Envoy outlier detection | Ejects hosts on consecutive 5xx, consecutive gateway failure (502, 503, 504 and local-origin failures), consecutive local-origin failure in split mode, success rate against the cluster mean, and failure percentage against a fixed threshold. Ejection time grows with each repeat, capped by a maximum. `max_ejection_percent` limits how many hosts can be ejected (Verified, Envoy outlier detection architecture page, read 2026-12-10). | Per upstream host. | Ejection events in stats. | Hosts return after the ejection time. | The page gives no default values. Outlier detection acts on health, not on correctness, so a wrong answer returned with HTTP 200 passes it. |
| Envoy hash policy | `RouteAction.hash_policy` sets ring-hash inputs. The page read states only that the list is used for ring-hash load balancing and that a random backend is chosen when no policy yields a hash (Verified, read to character 100,000). The header, cookie and query-parameter options were not read. | Per request key. | None. | Remove the policy. | The cookie option with a TTL and the header option are the expected stickiness inputs (Not verified in this session; from prior knowledge of the Envoy API). |
| Envoy retries | Retry conditions are configurable, with examples "network failure, all 5xx response codes, idempotent 4xx response codes." Retry intervals use exponential backoff by default. "All retries are contained within the overall request timeout." The page names no default cap on retry count ("Envoy will continue to retry any number of times") (Verified, Envoy HTTP routing architecture page, read 2026-12-10). The page does not mention mirroring or shadowing. | Per route. | Retry stats. | Not applicable. | A retried write reaches the upstream again unless the caller keys it (see 2.5). Whether a retry on a mirror is issued was not stated. |
| Istio mirror | `mirror` and `mirrorPercentage` on a VirtualService. Absent `mirrorPercentage` mirrors all traffic. Mirrored requests are "fire and forget" and "the responses are discarded." Host or Authority gets a `-shadow` suffix (Verified, istio.io mirroring task, read 2026-12-10). | Per route. | Istio and Envoy metrics. | Remove the mirror field. | The page does not state what happens when the mirror fails or returns an error. |
| Istio Gateway API `RequestMirror` | A filter on a Gateway API route that mirrors to a backend (Verified in research file 2, from istio.io). | Per route. | Not stated. | Remove the filter. | No percentage field stated in the read page. |
| NGINX `mirror` and HAProxy | Not read in this session. | Not verified. | Not verified. | Not verified. | Not verified. |
| YARP (Microsoft reverse proxy) | A .NET toolkit for building proxies. It ships as a library with an in-process configuration API that lets teams supply routes from their own configuration system (Verified, `github.com/Microsoft/reverse-proxy` README, read 2026-12-10). The README does not describe weights, mirroring, session affinity or strangler guidance. | Per route, in process. | Not stated in the README. | Not stated. | The roadmap and the Microsoft Learn YARP pages were linked and not read. Whether YARP ships a weight or mirror feature is not verified. |
| Kong and Apigee | Not read in this session. | Not verified. | Not verified. | Not verified. | Not verified. |
| AWS VPC Traffic Mirroring | Copies packets from an elastic network interface to a monitoring target, with filters and truncation. Packet level, not request level (Verified, AWS docs, read in research file 2). | Per network interface. | Packet copies. | Remove the session. | Cannot split by RPC name or replay a request. Usable as a tap for protocol decoders. |
| GoReplay | Captures live HTTP from the network interface without a proxy in the path, and replays it with `--output-http` (Verified, README, research file 2). | Per HTTP request. | Replayed traffic. | Stop the replay. | The README documents no sampling, rate limit or side-effect filter. |

### 2.2 Shadow comparison systems

| Product | Mechanism | Granularity | What it records | Rollback behaviour | Limits |
|---|---|---|---|---|---|
| Scientist (GitHub) | A library. `use` is the control and `try` is the candidate. `run` returns the control's value. Comparison uses `==` by default, with a `compare` block to override. Candidate exceptions are rescued and recorded. Timeouts are not handled. `enabled?` gates the candidate on every call. `publish(result)` is user code (Verified, Scientist README, read in research file 2). | Per call site in code. | The user writes `publish`. Nothing is persisted by default. | The experiment is switched off with `enabled?`. | "Scientist is only safe for wrapping methods that aren't changing data." Writes must be handled in the code under test. |
| Twitter Diffy | Three instances: a candidate, a primary running known-good code, and a secondary running the same known-good code. Differences observed between primary and secondary are treated as noise. A difference rate is ignored when primary and secondary disagree about as often as primary and candidate (Verified, Diffy README, read 2026-12-10). Write methods are ignored unless `-allowHttpSideEffects=true` is set. The repository is archived. | Per HTTP request. | Diff reports. | Stop the candidate. | HTTP and HTTPS only in the README. The page documents no limitation for stateful or non-idempotent services. The noise filter needs a second copy of the old system. The Twitter blog post returned a 403 in research file 2 and was not read. |
| Google Dual Run, Passthrough | Forwards traffic through an interceptor without changes (Verified, Dual Run online comparison overview, read 2026-12-10). | Per endpoint. | None. | Remove the interceptor from the path. | Used for connectivity checks. |
| Google Dual Run, Record | Captures live primary-endpoint traffic for later analysis or configuration generation (Verified, same page). | Per endpoint. | Captured transactions. | Stop recording. | Not a comparison. |
| Google Dual Run, Dualize | Records the primary operation, replays it on the secondary, and compares the transactions. The page read does not state whether the secondary's writes are blocked in this mode (Verified; the block is stated for SOH only). | Per transaction. | Recorded transactions and comparison results. | Switch the endpoint back to Passthrough. | Online type is in preview and "subject to the Pre-GA Offerings Terms" (Verified). |
| Google Dual Run, Single Output Hub (SOH) | "Used for MQ endpoints where the mainframe acts as a client." The primary operation is recorded, and the secondary operation is blocked "to prevent duplicate messages to external systems." The comparison covers requests, not responses (Verified, same page). A 2022 white paper states that SOH stops parallel secondary instances from sending duplicate responses to end users, third parties and dependent systems (Snippet, research file 7 source 9). | Per MQ endpoint. | Requests. | Not stated. | Applies to MQ endpoints only, per the page. |
| Google Dual Run, session handler | For stateful protocols such as TN3270, "maintains an open TCP socket per client connection" between the dualizer and the secondary (Verified, Dual Run architecture page, read 2026-12-10). | Per client connection. | Not stated. | Not stated. | Placement and latency are not stated. |
| Google Dual Run, comparison engine | Batch File Comparison runs on Managed Service for Apache Spark. "When performing a comparison, you can set the level of tolerance to mark the results as equivalent." The online dualizer uses the same engine (Verified, same page). | Per file or transaction. | Comparison results. | Not stated. | Tolerance is set by the operator. |
| Stripe dark reads and Scientist | Stripe's 2017 method reads from both tables and compares with Scientist. On mismatch, it raises an error alerting engineers. An experiment error does not affect the application (Verified, Stripe "Online migrations at scale," read 2026-12-10). | Per read path. | Mismatch alerts. | Stop reading from the new table. | The text describes no rollback step. |
| GitHub Scientist, production use | Not separately read. Scientist's own README is the primary source. | Not applicable. | Not applicable. | Not applicable. | Not applicable. |
| Shopify dark launches | No Shopify engineering text on dark launches or shadow traffic was found (Search, 2026-12-10). The Shopify enterprise modernization post was a marketing page. | Not verified. | Not verified. | Not verified. | Not verified. |
| Netflix shadow traffic through Zuul | No Netflix engineering text describing Zuul request mirroring was found (Search, 2026-12-10). A 2023 re:Invent talk by Netflix engineers describes a second implementation that a proxy layer duplicates traffic to, for database migration (Snippet, summary only; no URL retained). Zuul's own wiki describes regional routing (Verified, Zuul wiki, search snippet). | Not verified. | Not verified. | Not verified. | Not verified. |
| GoReplay | See section 2.1. | Per HTTP request. | Not stated. | Not stated. | Not stated. |

### 2.3 Strangler-fig routers in practice

| Product or source | Mechanism | Granularity | What it records | Rollback behaviour | Limits |
|---|---|---|---|---|---|
| AWS Migration Hub Refactor Spaces | An application "orchestrates Amazon API Gateway, Network Load Balancer, and resource-based AWS Identity and Access Management (IAM) policies" to add new services to an external HTTPS endpoint. It routes traffic to new services by URI path, with a default route to the existing system (Verified, AWS documentation, read 2026-12-10; the URI-path routing is from research file 7 source 2). It "periodically resolves Domain Name System (DNS) names" for the new services. | Per URI path. | Not stated in the page read. | Reconfigure the routes (research file 7). | Closed to new customers as of November 7, 2025. The page names AWS Transform as the recommended alternative for similar capabilities (Verified, same page). |
| AWS Transform | Named by AWS as the successor to Refactor Spaces for similar capabilities (Verified, Refactor Spaces page). Its traffic features were not read. | Not verified. | Not verified. | Not verified. | Not verified. |
| Azure Architecture Center, Strangler Fig | A façade "intercepts requests that go to the back-end legacy system" and routes them to the legacy application or to the new services. The guidance says the façade "keeps up with the migration," must not become "a single point of failure or a performance bottleneck," and should be removed after migration or kept as an adapter (Verified, Microsoft Learn, read 2026-12-10). | Per request, by the façade's rules. | Not stated. | Route back to the legacy system. The guidance states rollback is possible during the database phase and at the start of the object-removal phase, and that after the legacy objects are removed "you must restore those objects and replay data changes" (Verified). | No routing mechanism is specified. |
| Azure Architecture Center, database strangling | Extracts domain tables with ETL and CDC into domain databases, validates consistency before cutover, then removes legacy objects "as a deliberate final step" (Verified, same page). | Per domain. | Not stated. | Possible until legacy objects are removed (Verified). | Both systems must access shared resources at the same time (Verified). |
| Microsoft guidance on the anti-corruption layer | The adapter "translates requests between the two systems," and protects the new design from legacy semantics (Verified, same page). | Per interface. | Not stated. | Not stated. | Not stated. |
| Akka route descriptor | One host and prefix to one service (Verified in research file 0). | Per prefix. | Not stated. | Route change. | No weight, mirror or header match. |

### 2.4 Sticky routing and session affinity

| Product or source | Mechanism | Granularity | What it records | Rollback behaviour | Limits |
|---|---|---|---|---|---|
| Akka Optimize canary | Keeps every request in one conversation on the same arm while the rule is unchanged. The share changes when the rule is written again. Each decision goes to an evidence log (Verified, research file 0 section 2.6, from akka-optimize `docs/gateway-router.md`). | Per conversation. | Evidence log per decision. | Change the rule. | Applies to model calls only. |
| Envoy hash policy | See section 2.1. | Per hash key. | None. | Remove the policy. | Option detail not read. |
| Dual Run session handler | Holds an open TCP socket per client connection for TN3270 (Verified). | Per connection. | Not stated. | Not stated. | Placement and latency are not stated. |
| Akka route `allowStreaming` | Extends the request or SSE timeout from 60 seconds to 30 minutes for a rule (Verified, research file 0). | Per rule. | Not stated. | Not applicable. | No affinity field. |

### 2.5 Idempotency and side effects

| Product or source | Mechanism | Granularity | What it records | Rollback behaviour | Limits |
|---|---|---|---|---|---|
| Stripe API v1 idempotency | The first request made with a key is saved after endpoint execution begins. The saved status code and body, including a 500, are returned for each retry with the same key. Keys are up to 255 characters. Keys may be pruned "after they're at least 24 hours old," and a reused pruned key creates a new request. The layer compares incoming parameters and errors when they differ. Results are not saved when validation fails before execution or when a concurrent request conflicts (Verified, Stripe API documentation, read 2026-12-10). | Per POST request. | The saved response. | Not applicable. | Keys are not saved for requests that fail before execution. GET and DELETE are not covered by keys. |
| Stripe API v2 idempotency | Retries do not repeat successful operations. Stripe "retries failed or partially failed work to completion when possible and returns an updated response" (Verified, same page). | Per operation. | Operation state. | Not applicable. | Applies to v2 only. |
| Stripe online migration, dual writes | New subscriptions are written to both tables. Existing data is copied lazily on update and backfilled with an offline job. The text says to ramp "slowly ramping up the percentage of objects that get duplicated" (Verified, Stripe 2017 post). | Per object, by percentage. | Operational metrics. | Not described. | No rollback step in the text. |
| Stripe online migration, verification | A later job checks that "no existing subscriptions" are "missing from the Subscriptions table" (Verified, same post). | Per object. | Job result. | Not applicable. | Summaries describe continuous reconciliation jobs, which were not read in the original (Snippet). |
| Diffy write suppression | POST, PUT and DELETE are ignored by default "for safety reasons" (Verified, Diffy README). | Per HTTP method. | Not stated. | Not applicable. | Blocks by method only. Business effects of a GET are not covered. |
| Dual Run SOH write suppression | Blocks the secondary's operation on MQ endpoints (Verified, Dual Run online comparison overview). | Per MQ endpoint. | Requests. | Not stated. | MQ only, per the page. |
| CRE dark launch guidance | Asks what the team will do with requests that generate mutations, how it will log and compare responses, and what the rollback plan is (Snippet, Google Cloud CRE blog, "Practicalities of dark launches"). Says a read-only service is "fairly easy to dark-launch," while mutating queries are "far less easy" unless a storage migration is the purpose (Snippet, "What is a dark launch"). Recommends marking dark-launch traffic "sheddable" (Snippet, practicalities post). | Not applicable. | Not applicable. | Not applicable. | Guidance only; no mechanism. |

### 2.5a Read-your-writes across old and new

No source read in this session gives a mechanism that guarantees read-your-writes across two systems during a migration. The sources below give the practices in use. They are search summaries, not full reads, except where marked.

| Source | Practice | Status | Limits |
|---|---|---|---|
| DataStax ZDM phases (Snippet, DataStax migration docs) | Phase 3 turns on asynchronous dual reads, which read the origin and the target and compare. Phase 4 changes read routing to the target while dual writes keep the origin synchronised. Dual writes stop in a later phase. | Snippet. | Dual reads duplicate load on the origin. |
| AWS Keyspaces online migration (Snippet, AWS docs) | Dual reads compare source and target asynchronously. Reads are switched in a stated order. | Snippet. | Cassandra-specific. |
| Write-up on read replicas (Snippet, incident.io blog) | A session that has written is routed to the primary until the replica has the write. The write-up calls read-after-write consistency the main risk when reads move to a replica. A per-query read preference sets the default to replica and the exception to primary. | Snippet, secondary. | Single-database case. |
| Sync token (Snippet, Upstash Redis documentation) | After a write, the client carries a sync token. The next read waits until the replica has caught up to that token. | Snippet. | Vendor-specific. |
| Dual-write critique (Snippet, Medium and DEV posts) | Dual writes are described as risky when consistency is required. Change data capture is the suggested alternative. | Snippet, secondary. | Opinion pieces. |

Inference: for a migration router, read-your-writes requires the router to remember which target accepted a session's last write, and to keep reads on that target until the other side has the write. Stripe's text (section 2.2) and the Azure database phases (section 2.3) keep the new table as read source only after validation. Neither describes a per-session write record.

### 2.6 Protocols beyond HTTP

| Protocol | Divert point and decoder | Shadow method | Source status | Limits |
|---|---|---|---|---|
| gRPC | Envoy and Istio route on HTTP/2 paths and metadata. Mirror and weight policies apply as for HTTP (Inference from the Envoy API, which is HTTP-level). | Same as HTTP. | Inference, not read for gRPC specifically. | Not verified for a gRPC method-level split. |
| Kafka topic bridging | MirrorMaker 2 replicates topics and consumer group offsets. The MSK Replicator documentation says it "periodically" reads committed offsets, maps them, and commits them on the target, and that the translated offset "may be slightly behind" the true position (Snippet, AWS MSK documentation, read as search summary; MirrorMaker 2 page not read, the Apache page was a redirect). | Second consumer group on the copied topic, output discarded. | Snippet. | Offset translation is approximate, which re-reads a few messages (Snippet, AWS docs, "re-reading a small number of messages after failover" as a common pitfall). Recreating a topic invalidates offset mappings (Snippet). Offsets are not synced to a group already consuming on the target (Snippet). |
| Kafka consumer cutover | Cloudera SRM documents a manual path that exports translated offsets and resets them on the target (Snippet). | Not applicable. | Snippet. | Duplicates at cutover are expected. |
| Pub/Sub, Event Hubs | Not read. | Not verified. | Not verified. | Not verified. |
| HL7 v2 over MLLP | Start block `0x0B`; end sequence `0x1C` then `0x0D` (Verified, `hl7v2` crate source, research file 2). The router splits on frames and reads the MSH segment to route by message type and sending facility. | Shadow ACK must not reach the sender (Inference from the ACK model; the sender would count two ACKs). | Partly verified. | HL7 ACK semantics were not read from a primary source. |
| CICS and 3270 | Dual Run TN3270 session handler keeps the socket open (Verified). IBM HATS macro recording is a web-to-terminal tool, read in research file 2 as search snippets. | Replay of input keystrokes and comparison of screens (Inference). | Partly verified. | The page does not state whether the 3270 data stream can be intercepted without an emulator. |
| IBM MQ | Dual Run SOH handles MQ endpoints where the mainframe is the client (Verified). JMS acknowledgement modes make consumers at-least-once (Snippet, IBM documentation, research file 2). | Shadow consumer on a copy, output discarded (Inference). | Partly verified. | Duplicate processing on z/OS was reported in APAR PH71769 (Snippet). |
| Batch files | Divert by landing location or scheduler (research file 2, Not verified). | Run the new job on the same input and diff outputs (Inference). | Not verified. | Requires idempotent output. |
| SOAP | Not read. | Not verified. | Not verified. | Not verified. |

### 2.7 Performance and capacity

| Source | Statement | Measured? |
|---|---|---|
| Istio mirror | Mirrored requests are fire and forget (Verified). | No figure. |
| Envoy mirror | Mirror is asynchronous by default (Verified in research file 2). | No figure. |
| Google Dual Run interceptor | Forwards "with minimal latency" and "operates even when the connection to Google Cloud services fails" (Verified, Dual Run architecture page). | No figure. The claim is vendor text. |
| Google CRE dark launch | Recommends a ramp for the fraction of traffic copied, and recommends sheddable marking (Snippet). | No figure. |
| Diffy | Requires a second copy of the old system for noise measurement (Verified). Cost in instances is three per comparison. | Not applicable. |
| Stripe 2017 | Backfill ran as an offline MapReduce job against snapshots (Snippet, secondary summary). | Not applicable. |

No source read in this session gives a measured added latency for an in-path router, or a measured capacity figure for mirrored traffic. Every latency and capacity figure in the design must come from measurement on the target workload.

### 2.8 Failures and incidents

| Incident or source | What happened | Traffic-plane mechanism involved | Recorded effect | Status |
|---|---|---|---|---|
| Cloudflare network outage post | "The rate limit was supposed to apply only to the affected customer, but was misapplied to a wider number of customers." Traffic had been rerouted to European facilities before the misapplied limit (Verified, `blog.cloudflare.com/post-mortem-what-todays-network-outage-looked/`, read 2026-12-10; post date not read). | Traffic rerouting concentrated load. A misapplied limit cut inbound and outbound traffic in the region. "In some cases, the rate limit also affected BGP announcements." | Regional outage. Engineers reverted the limit. Routing rebalancing caused spikes over the next hour. | Verified. Not a migration. Relevant as a reroute that concentrated load on a small set of facilities. |
| GitHub failover drill | A 32-minute outage from a failover validation test that exposed a network pathing issue on the secondary side (Snippet, dev.to summary of a GitHub write-up, `dev.to/techlogstack/the-test-that-broke-github-a-failover-drill-goes-live-2j18`). | Failover drill on production. | Outage. | Snippet, secondary. Not a mirror, but a drill against live traffic. |
| Uber production failover validation | The post states that the mitigation became an outage of its own (Snippet, `uber.com/gb/en/blog/validating-production-failovers/`). | Failover validation on production. | Not read. | Snippet only. |
| Knight Capital, 2012 | Code was deployed to some servers. No rollback path was designed. The firm could not verify the deployment was complete (Recorded in research file 5 as cited in the phase 3 draft, section 3; not re-read). | Partial deployment of a trading change. | Loss reported in the SEC release. | Prior research. |
| TSB, 2018 | Single-event cutover with offline-only testing (Recorded in the phase 3 draft, section 3; press reporting, not the review text). | Single cutover. | Service failure reported in press. | Prior research. |
| CrowdStrike, 2024 | A content update reached every host at once, and rings stop wider promotion (Recorded in the phase 3 draft, section 3; RCA excerpts). | Single promotion path with no ring for a content channel. | Global failure. | Prior research. |
| Mirror-caused outage | No published postmortem in which a shadow mirror or traffic split was the root cause was found in these searches (Search, 2026-12-10, several queries). The Istio circuit-breaker postmortem in search results concerns a misconfiguration, not a mirror. | Not applicable. | Not applicable. | Gap. |
| Shadow writes to outbound systems | Stated as a failure mode by the Dual Run SOH design (blocking the secondary "to prevent duplicate messages to external systems") and by the Google CRE guidance (mutating requests). No public postmortem was found in this session. | Shadow writes reaching external systems. | Not recorded in a source. | Failure mode from design text, not from an incident. |

### 2.9 Failure modes of the traffic plane

Each mode below is listed with the source that shows it. Where the source is a design statement rather than an incident, the row says so.

| Failure mode | Mechanism | Source | Detection in the sources |
|---|---|---|---|
| Traffic bypasses the router | A second hostname, batch job or cron task reaches the old system directly. | Research file 2 section 2.1 (failure mode); Azure façade guidance (façade must keep up with migration, verified). | Compare the old system's per-capability request count with the router's count. |
| Router restart resets the mode | Mode held in memory returns to the default. | vista-akka `pkgModes` (research file 2 section 2.2, summarizing fetch). | Poll the router and compare with the record. |
| Fence released by a failed drain | Writes resume while the old system is partly replayed. | Research file 2 and the phase 3 draft (reference limit 1, as recorded). | None in the reference. |
| Concurrent rollbacks on one capability | The fence is one state with no token or lock. | Research file 2 section 2.2 (code read). | None in the reference. |
| Shadow write reaches an external system | The mirror copies a mutating request, and the adapter sends. | Diffy default, Scientist README, Dual Run SOH (verified). | Count outbound calls from the shadow path (research file 2 R2-12, proposal). |
| Noise hides real diffs | Non-deterministic fields make a real change look like noise. | Diffy noise method (verified). | Classify each diff with its reason (R11). |
| Canary share too small to show a rare error | A 1 percent share shows no failures at a rate that appears at 50 percent. | Research file 2 section 2.4 (failure mode). | Minimum request count per step (R12). |
| HTTP metrics pass with wrong business output | A 200 response carries a wrong amount. | Research file 2 section 2.4 (failure mode). | Diff rate as a second gate (R11). |
| Session continues on the wrong target | A session started on the old side reads state missing on the new side. | Research file 2 section 2.10 (failure mode). | Count sessions by target (R8). |
| Stale reply after a switch | A write on the old side after the switch, from a long-lived connection or DNS cache. | Research file 2 section 2.5 (failure mode). | Count requests on the old side after the switch (should reach zero within the TTL). |
| Facade outage stops both systems | The router is the single path to both sides. | Azure façade guidance (verified). | Router health and mode probe (research file 2 R2-01). |
| Retry repeats an outbound write | A retry crosses a side without a shared key. | Envoy retries and Stripe idempotency (verified, see R26). | Count duplicate keys per side. |
| Consumer stall on a poison message | A consumer that throws redelivers the same message and blocks later messages. | Akka consumer behaviour (research file 0, section 2.3, verified). | Consumer lag and error count per consumer. |
| Kafka duplicates at cutover | Translated offsets sit behind the true position. | MSK Replicator documentation (snippet). | Duplicate count per key after cutover. |

## 3. What this file adds to the prior research

The prior research (files 0, 2, 5 and 7 of migration-strategies, and file 5 of migration-observability) established the Akka route limits, the vista-akka reference proxy's mode model, the shadow write gap, the precedents for approval and halt, and the readiness checks. This file adds the following.

1. Envoy's weighted-cluster semantics: weights are summed, and a runtime key prefix changes them. The read covered the first 100,000 characters of a 242,748-character page.
2. Envoy outlier detection signals and ejection behaviour, with no defaults on the page.
3. Istio's `mirrorPercentage` default (all traffic when absent) was verified against the page.
4. Google Dual Run's four online modes and its session handler. The SOH write block is verified for MQ only.
5. The Stripe 2017 method in the original text: a percentage ramp for dual writes, a verification job, Scientist mismatch alerts, and no rollback step.
6. Stripe's API v1 idempotency rules, including the 24-hour prune and the parameter-mismatch error.
7. The Azure strangler-fig guidance on façade availability and the window for rollback to the legacy database.
8. The Refactor Spaces closure date and its URI-path routing model, confirmed on the AWS page.
9. Two incidents involving routing or traffic shifting (Cloudflare, and the failover-drill reports), with the mechanism named.
10. A confirmed absence: no postmortem in this session's searches names a mirror or split as the root cause.

Several prior-research claims remain unverified and are not repeated here as facts. These include the Shopify and Netflix shadow claims, the Kafka MirrorMaker 2 documentation, the Envoy hash-policy options, and the HATS and 3270 recording steps.

## 4. Design requirements for the traffic plane

### 4.0 Where each requirement can run

The router's placement decides which requirements it can meet by itself. The sources give the following limits.

1. An Akka route cannot split, mirror or hold a session. Any requirement that needs a split or a copy requires a facade that Akka runs (research file 0, sections 2.1 and 3).
2. A facade in Akka can reach an HTTP legacy URL through `HttpClientProvider` and an Akka-side egress rule (research file 0, section 2.1). It cannot reach a non-HTTP legacy protocol without a protocol adapter that Akka runs in the customer network, which the platform does not provide (inference from the egress documentation).
3. A customer edge device can split by weight and mirror by fraction, when such a device exists (Envoy and Istio verified above). It cannot apply a per-entity record that Akka holds unless it reads one from Akka.
4. Method-level write suppression is possible at any HTTP intermediary. Suppression for MQ, 3270 and batch effects needs a component at the adapter that performs the effect (Dual Run SOH verified for MQ).
5. Requirements R2, R7, R10, R12, R17, R23 and R25 are state and evidence requirements. They can run in the Akka migration record in both placements, because they consume observations and do not route traffic.

Each requirement cites its sources. "Table stakes" means at least two products in this file meet the requirement or the requirement is a precondition the sources state. "No product today" means no product read in this session meets the requirement for the stated scope. Inference is marked.

R1. The router maps each request key to exactly one capability, and counts every request that maps to none. Table stakes. Sources: Envoy route matching and Refactor Spaces path routing (verified); Azure façade guidance (verified). Inference: an unmapped count is the only evidence that a bypass path does not exist; research file 2 section 2.1 records the bypass failure mode.

R2. The per-capability mode (LEGACY, SHADOW, CANARY at n percent, CUTOVER, FENCED, ROLLBACK) is stored outside router memory, with a transition history. Table stakes for the store. Sources: the vista-akka reference holds modes in an in-memory map that resets on restart (research file 2, section 2.2, from a summarizing fetch). Akka Optimize keeps experiment actions with caller and reason (research file 0). No product read combines a persisted per-capability mode with a transition record across protocols.

R3. A stop action (hold, or revert to the old system with no new-system writes) takes effect without a second approval and without waiting for a metric. Table stakes. Sources: Argo Rollouts aborts without a human step, and Google's rollback step is the route change (research file 7; verified in the Argo page via research file 7). Optimize's default is `notify`, which changes nothing (research file 0).

R4. A shadow response is discarded at the router, and a failure on the shadow path does not change the primary response or its latency. Table stakes. Sources: Istio "the responses are discarded" and "fire and forget" (verified); Envoy mirror is asynchronous (verified in research file 2); Dual Run Passthrough and Dualize compare without returning the new response (verified).

R5. Write suppression is applied at the outbound adapter of the new system, and the router enforces only method-level suppression for HTTP. No product today suppresses outbound effects for arbitrary protocols. Sources: Diffy blocks POST, PUT and DELETE by default (verified). Dual Run SOH blocks secondary writes for MQ endpoints only (verified). Scientist is safe only for code that does not change data (verified). Stripe's text relies on the new code path, not the router (verified).

R6. Writes in shadow carry an idempotency key, and the key is derived from the request identifier when the caller supplies none. Table stakes for replay. Sources: Stripe API v1 saves and returns the first response for a key, and prunes after at least 24 hours (verified). A replayed write without a key creates a second record (inference from the Stripe rule that the layer compares parameters only when a key is present).

R7. Canary assignment is stable for an entity (conversation, tenant, site or account) while the rule is unchanged, and the router records the assignment for each request. Table stakes for conversational traffic. Sources: Akka Optimize keeps a conversation on one arm (verified in research file 0). Envoy hash policies provide the mechanism (verified as existing, options not read). No product read records assignments per entity for a migration.

R8. A share change does not move a session that is in progress. Sessions that started on a target finish on that target, with a drain limit set in the plan. Table stakes for interactive traffic. Sources: Dual Run's session handler holds one socket per client for TN3270 (verified). Akka `allowStreaming` extends a stream to 30 minutes (verified). No product read moves sessions by a drain timer.

R9. Weights are applied as a fraction of the sum of all weights, and each weight change is recorded with its time. Table stakes. Sources: Envoy `WeightedCluster` sums the weights and reads runtime keys (verified). Inference: the record is needed because the proxy does not store the change history.

R10. Every routing decision writes an evidence record: capability, mode, target, request key, time, and the request's outcome on the new side if shadow ran. Table stakes for the evidence. Sources: Akka Optimize writes each decision to an evidence log (verified in research file 0). Dual Run's comparison records transactions (verified). No product read writes a per-decision record for a migration across protocols.

R11. Shadow comparison normalises known noise and classifies each difference as deterministic, non-deterministic with a reason, or real. Table stakes for diff-based parity. Sources: Diffy compares primary against a second copy of the old code to measure noise (verified). Dual Run's comparison supports a tolerance setting (verified). Google CRE recommends logging and comparing responses throughout (snippet). Research file 2 records the 45 non-deterministic RPCs in the vista-akka parity work (candidate's figure, not re-verified).

R12. A missing or inconclusive reading pauses a step. It never passes. Table stakes for analysis. Sources: Argo Rollouts treats a run with no conditions as inconclusive and pauses (verified in research file 7). Spinnaker forces the score to 0 when half of the metrics have no data (verified in research file 7).

R13. The router parses each protocol frame it routes or copies, and the decoder for each protocol is versioned and tested against captured traffic. Table stakes for binary protocols. Sources: Dual Run uses an interceptor and per-protocol handling for TN3270 and MQ (verified). The vista-akka reference contains an `[XWB]` codec (research file 2). MLLP framing bytes are verified (research file 2). No product read provides a generic decoder for all legacy protocols.

R14. The router's failure policy for each capability is stated: fail to the old system, or fail closed. The default for a capability with no new-system writes is fail to the old system. Sources: Dual Run's interceptor "operates even when the connection to Google Cloud services fails" (verified). Azure says the façade must not be a single point of failure (verified). Research file 7 proposes a flag default of LEGACY (proposal). Inference: fail to the old system is safe only while the old system is live and holds the data.

R15. Shadow load is capped as a fraction of production, and shadow requests are the first dropped under load. Table stakes for capacity safety. Sources: Google CRE recommends marking dark-launch traffic sheddable (snippet). Envoy `runtime_fraction` and Istio `mirrorPercentage` set the fraction (verified).

R16. The route flip back to the old system is exercised on a copy before any share above zero is set. Table stakes for the precedents the phase 3 draft cites. Sources: Google CRE asks for the rollback plan before the new service goes live (snippet). The vista-akka reference drilled a rollback on a live container (research file 5, as recorded in the phase 3 draft). Azure notes rollback is possible only while legacy objects exist (verified). Inference: the drill is a requirement, not a source fact.

R17. Reverse traffic from the new system to the old system is idempotent and carries a dedupe token per record. Table stakes for fenced rollback. Sources: Stripe dual writes and reconciliation (verified in the original text, and the reconciliation job in summaries). Azure notes rollback to the legacy database after object removal requires replay of data changes (verified). Kafka offset translation is approximate and re-reads a few messages (snippet).

R18. The router's lifecycle is bound to the migration: it is provisioned when the first capability enters SHADOW or CANARY, and it is removed after the last capability is decommissioned. Table stakes for strangler facades. Sources: Azure says remove the façade after migration, or keep it as an adapter (verified). AWS Refactor Spaces created resources in the customer account and was closed, so the lifecycle depends on the vendor (verified). No product read ties a router's removal to a decommission record. Inference: the lifecycle needs its own record, not a vendor's console state.

R19. A cross-system call (new calling unmigrated old code, or old calling migrated new code) passes through an adapter that translates semantics. Table stakes. Sources: Azure anti-corruption layer guidance (verified). Research file 2 section 2.1 records the bypass path failure.

R20. Protocol-level handshakes are probed before any traffic moves. Table stakes for protocol-level readiness. Sources: research file 7 and research file 2 propose probes (proposal). A TCP connect does not show a correct answer (research file 2, section 5). No product read runs a protocol-level probe for a migration.

R21. Every outbound effect from a shadow path is counted, and the count is a gate before canary. No product today gates a canary on an outbound-effect count. Sources: Diffy and Scientist state the risk but do not count effects. Research file 2 R2-12 proposes the gate (proposal).

R22. Cohort routing supports moving a whole tenant or site together, with a cohort mapping owned by one record. Table stakes for partitioned data. Sources: research file 2 section 2.7 (proposal and general knowledge). Azure's database strangling moves domain by domain (verified). No product read exposes a cohort map for a migration.

R23. The traffic plane reports per-capability state to the migration record on each poll, and a mismatch raises not ready. Table stakes for drift detection. Sources: research file 7 section 3 and research file 2 R2-01 (proposals). Drift tools compare observed and declared state and report (research file 7, HCP Terraform and CloudFormation, verified in research file 7).

R24. Latency and capacity figures for the router are measured on the target workload before the first shadow run. No product read provides a measured figure. Sources: section 2.7.

R25. A session that has written to one side reads from that side until the other side has applied the write. Read-your-writes is not a property of any product read here at the router level. Sources: the replica routing write-up and the sync-token practice (section 2.5a, snippets). Inference: the router holds a session-to-target record with the write's position, and a read is served by the target that holds that position.

R26. A retried or replayed request reaches the same target as its first attempt, or reaches a target that has the first attempt's result. Table stakes for retries. Sources: Envoy retries are configurable and retry within the overall timeout (verified). Stripe's idempotency layer returns the first saved response for the same key (verified). The Envoy page does not state whether a retry carries a request key (verified by absence). Inference: a retry that crosses the switch point can apply a write on both sides unless the key and the record are shared.

R27. Retry policy is set per capability and per mode. A shadow path has no retries that could repeat an outbound effect. No product read sets retry policy per migration mode. Sources: Envoy retry conditions (verified). The shadow path retry behaviour is not stated in the Istio or Envoy mirror pages (verified by absence). Inference.

Requirements no product meets today, collected from the list above: R2 for cross-protocol persisted modes with history; R5 for outbound-effect suppression beyond HTTP methods; R7 for per-entity assignment records in a migration; R10 for a per-decision record across protocols; R21 for an effect-count gate; R22 for a cohort map in a migration; R23 for drift against a migration record. Each is a gap in the products read, not a claim about every product.

## 5. Open design questions

Q1. Where the router runs.
- Option A: inside the Akka project as a service, so it shares the Akka security domain and can call new services by name. It needs traffic to reach Akka first, which the Akka route descriptor cannot split without a facade (research file 0).
- Option B: at the customer edge, as an operated component, with Akka holding the mode record and the evidence.
- Option C: a sidecar in the customer's mesh, where one exists.
- Recommendation: Option A for the router's logic and mode record when traffic reaches Akka first; Option B for the edge split when it does not. This matches research file 2 section 4 and the phase 3 draft section 2.2. Inference: a single router cannot cover both topologies without a customer-run component.

Q2. Persistence of the mode.
- Option A: an event-sourced entity per capability, with the router reading the mode on each request or on a short cache.
- Option B: a configuration file the router reloads on change.
- Option C: an in-memory mode set on each restart from the record.
- Recommendation: A. Akka Event Sourced Entities provide the journal the phase 3 draft specifies (research file 0 section 2.3). The vista-akka reference shows the restart failure of Option C (research file 2 section 2.2).

Q3. Mirroring path: in-path or tap.
- Option A: in-path mirror in the router, which copies each request and returns only the primary answer. It gives request-level comparison and needs body buffering.
- Option B: out-of-path tap through VPC Traffic Mirroring or GoReplay, which copies at packet or capture level and cannot suppress effects.
- Option C: both, with the tap as read-only evidence.
- Recommendation: A for HTTP and gRPC, where method-level suppression and request keys exist. B for read-only parity of protocols the router cannot decode. Inference from the verified limits of the tap (no request-level split, no replay control).

Q4. Shadow writes.
- Option A: read-only shadow, with writes not mirrored. Cheap and safe, and it tests no write path.
- Option B: shadow writes to a shadow store, compared at checkpoints. Needs state comparison (Stripe's method uses this for the new table).
- Option C: shadow writes with outbound effects suppressed at each adapter, and a count of suppressed effects.
- Recommendation: A first for every capability. B only with a shadow store the old system does not read. C before any capability with outbound effects, with R21 as the gate. The Dual Run SOH design shows the block is per endpoint, so the same block must exist for each adapter (verified).

Q5. Failure policy when the router fails.
- Option A: fail to the old system. Safe while the old system holds the current data.
- Option B: fail closed, returning an error to the caller. Safe for writes that must not reach either side.
- Option C: per-capability policy, stated in the plan.
- Recommendation: C, with A as the default for read-only capabilities and B for capabilities after new-system writes. Inference: after new-system writes, failing to the old system serves stale data unless the fence is in place.

Q6. Canary unit.
- Option A: request. Simple, and it breaks conversation consistency.
- Option B: conversation or session key. Preserves consistency for conversational traffic (Optimize).
- Option C: cohort such as tenant, site or account. Preserves data partition.
- Recommendation: C for stateful capabilities, B for conversational, A only for stateless reads. This matches research file 2 section 2.7 and the phase 3 draft O7.

Q7. Session drain.
- Option A: cut open sessions at the switch.
- Option B: finish open sessions on the starting target, with a drain limit.
- Option C: finish sessions and cap them with the streaming limit.
- Recommendation: B, with the drain limit set per capability in the plan. Inference: TN3270 cannot switch mid-flow (research file 2 section 2.10), and Akka streams have a 30-minute cap (verified).

Q8. Kafka consumer cutover.
- Option A: copy offsets with a translation tool and accept re-reads.
- Option B: position the new consumer by timestamp, then verify the last committed message on each partition.
- Option C: run the new consumer with an idempotent handler and dedupe by message key.
- Recommendation: C for any consumer whose output is not idempotent, and B for lower-risk consumers. Inference: the MSK documentation says translated offsets can be behind and recommends idempotent processing (snippet).

Q9. Outbound effects from shadow queues.
- Option A: a second consumer group on a copied topic with output discarded.
- Option B: a copied topic with the consumer handler wired to suppressed adapters.
- Recommendation: B, with the count of suppressed effects as R21's gate. Option A has no effect count.

Q10. Measuring routing latency.
- Option A: publish a fixed figure from a benchmark.
- Option B: measure on the target workload, per capability, before the first shadow run, and store the figure in the record.
- Recommendation: B. No source read in this session gives a measured figure (section 2.7).

Q11. Read-your-writes across the switch.
- Option A: serve reads from the target that a capability's mode names, with no session record. Simple, and a write followed by a read on the other side returns stale data during the replication lag.
- Option B: a session record with the last write's position per capability. Reads stay on the accepting side until the other side reports the position.
- Option C: dual reads with comparison before each mode change, and no session record, accepting the lag window.
- Recommendation: B for capabilities with post-write reads in the same session, and C as the validation step before the first canary. Inference: the session record is the only option that gives a guarantee the sources describe. Option C is a check, not a guarantee.

Q12. Retry scope across the switch.
- Option A: retries leave the router unchanged, and each side keys its own writes.
- Option B: the router stamps one idempotency key per client request and passes it to both sides, so a retry across the switch is deduplicated at each side.
- Recommendation: B for writes. Inference from R26: Option A can apply a write on both sides when a retry crosses the switch.

Q13. Placement of protocol adapters.
- Option A: adapters run in the router, which needs a network path from Akka to each legacy protocol endpoint.
- Option B: adapters run in the customer network as a customer-operated executor, as research file 2 M-26 and the phase 3 draft option C propose. It keeps the legacy network closed to Akka.
- Option C: adopt a vendor's protocol interceptor for a specific protocol, as Dual Run does for TN3270 and MQ. It is available only for the vendor's platform.
- Recommendation: B for mainframe and MQ traffic, with C evaluated per protocol before build. Inference: A requires a route that the research files record as unverified for most legacy networks.

Q14. Route change propagation.
- Option A: keep the phase 3 draft's "in seconds" text.
- Option B: measure and publish per platform.
- Recommendation: B. The Akka route change time is not documented (research file 0 section 2.1).

## 6. Sources

Read in this session (2026-12-10 unless noted):
- https://docs.aws.amazon.com/migrationhub-refactor-spaces/latest/userguide/what-is-mhub-refactor-spaces.html (closure date; Strangler Fig application; URI path routing; DNS resolution; AWS Transform recommendation).
- https://github.com/Microsoft/reverse-proxy (YARP README; no weight, mirror or strangler content).
- https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/outlier (outlier detection signals, ejection time, max ejection percent; no defaults).
- https://github.com/twitter-archive/diffy (noise filter; write method default; archive note).
- https://stripe.com/blog/online-migrations (2017 post, dual writes, verification, Scientist, no rollback text).
- https://docs.cloud.google.com/mainframe-dual-run/docs/online-comparison-overview (Passthrough, Record, Dualize, SOH, TN3270 session handler, preview status).
- https://docs.cloud.google.com/mainframe-dual-run/docs/dual-run-architecture (interceptor, session handler, comparison engine, Pub/Sub dualization queue).
- https://blog.cloudflare.com/post-mortem-what-todays-network-outage-looked/ (misapplied rate limit and traffic rerouting; post date not read).
- https://docs.stripe.com/api/idempotent_requests (key rules, 24-hour prune, parameter comparison, v1 and v2 semantics).
- https://istio.io/latest/docs/tasks/traffic-management/mirroring/ (mirror, mirrorPercentage, fire and forget, `-shadow` suffix).
- https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig (façade role, risks, database strangling, rollback window; updated 2026-11-24 per page metadata).
- https://www.envoyproxy.io/docs/envoy/latest/api-v3/config/route/v3/route_components.proto (WeightedCluster total weight, runtime key prefix, hash policy; first 100,000 of 242,748 characters read).
- https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/http/http_routing (retry conditions, backoff, timeout containment; no mirroring text).

Search results only, read-your-writes (2026-12-10):
- https://docs.datastax.com/en/data-migration/change-read-routing.html (DataStax phase 4 read routing; snippet).
- https://docs.datastax.com/en/data-migration/enable-async-dual-reads.html (DataStax phase 3 dual reads; snippet).
- https://docs.aws.amazon.com/keyspaces/latest/devguide/migration-online-validation.html (AWS Keyspaces validation; snippet).
- https://incident.io/blog/dont-add-a-read-replica-until-youve-read-this (replica read-your-writes write-up; snippet, secondary).
- https://upstash.com/docs/redis/howto/readyourwrites.md (sync token practice; snippet).

Search results only (2026-12-10; summaries, not full reads):
- https://cloud.google.com/blog/products/gcp/cre-life-lessons-practicalities-of-dark-launches (Google CRE; mutating requests, sheddable traffic, rollback question).
- https://cloud.google.com/blog/products/gcp/cre-life-lessons-what-is-a-dark-launch-and-what-does-it-do-for-me (Google CRE; read-only versus mutating, ramp, forking point).
- https://www.simonwillison.net/2023/Nov/5/online-migrations-at-scale (summary of the 2017 Stripe post; the original was read separately).
- https://docs.aws.amazon.com/msk/latest/developerguide/msk-replicator-bidirectional-offset-sync.html (offset translation, sampling, re-read pitfall, active group skip).
- https://docs.cloudera.com/runtime/7.3.3/srm-using/topics/srm-migrating-consumer-groups.html (manual offset export and reset path).
- https://services.google.com/fh/files/misc/google-cloud-dual-run-white-paper-mainframe-mod.pdf (2022 white paper on SOH duplicate responses; cited via search snippet).
- https://dev.to/techlogstack/the-test-that-broke-github-a-failover-drill-goes-live-2j18 (secondary summary of a GitHub failover drill outage).
- https://www.uber.com/gb/en/blog/validating-production-failovers/ (Uber failover validation; search snippet, body not read).
- Akka route and platform facts: https://doc.akka.io/reference/descriptors/route-descriptor.html (read in research file 2 and file 0, 2026-12-07).
- Shopify: no source found (Search, 2026-12-10).
- Netflix Zuul and shadow: no Netflix engineering source found (Search, 2026-12-10). A 2023 re:Invent talk by Netflix engineers on database migration was identified through a secondary write-up. No URL was retained.

Read in prior research files (2026-12-07; not re-read in this session):
- https://www.envoyproxy.io/docs/envoy/latest/api-v3/config/route/v3/route_components.proto (RequestMirrorPolicy fields; research file 2).
- https://istio.io/latest/docs/tasks/traffic-management/mirroring/ (research file 2).
- https://github.com/github/scientist (README; research file 2).
- https://github.com/buger/goreplay (README; research file 2).
- https://docs.aws.amazon.com/vpc/latest/mirroring/what-is-traffic-mirroring.html (research file 2).
- https://argo-rollouts.readthedocs.io/en/stable/features/analysis/ (research file 2 and research file 7).
- https://openfeature.dev/docs/reference/intro (research file 2).
- https://github.com/ahayden04/vista-akka (README and `cmd/strangler-proxy/main.go` via a summarizing fetch, research file 2; line-level claims not confirmed).
- https://docs.rs/crate/hl7v2/1.5.0/source/src/transport/mllp.rs (research file 2).
- https://doc.akka.io/reference/descriptors/route-descriptor.html and https://doc.akka.io/operations/services/invoke-service.html (research file 0).
- https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.html and https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html (research file 7).
- https://spinnaker.io/docs/guides/user/canary/judge/ (research file 7).
- https://docs.flagger.app/usage/how-it-works (research file 7).
- https://github.com/Netflix/zuul/wiki/How-We-Use-Zuul-At-Netflix (search snippet, research-file-era; re-cited in section 2.2 as search snippet).
- Incident entries Knight Capital, TSB and CrowdStrike: as recorded in `C:\Users\tyler\competition\_internal\positioning\2026-12-migration-observability\research\5-active-management.md` section 3, not re-read.

Not found or not read:
- NGINX, HAProxy, Kong, Apigee mirroring and splitting documentation.
- Envoy hash policy option details beyond the list-level description.
- YARP roadmap and Microsoft Learn YARP pages.
- Kafka MirrorMaker 2 documentation (the Apache page returned a redirect only).
- Google Dual Run's Single Output Hub white paper body (search snippet only).
- gRPC-specific mirroring or split documentation.
- Pub/Sub, Event Hubs, IBM MQ bridge and SOAP routing documentation.
- A published postmortem in which a shadow mirror or traffic split was the root cause.
