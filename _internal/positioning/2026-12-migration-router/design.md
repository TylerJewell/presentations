# Migration router: design

Confidential. New intellectual property. Internal to Akka. Not for publication.

Status: draft for Tyler. Date: 2026-12-10.
Companion: `concept.md` in this folder. Its terms and planes apply here.

Citation keys: R0 to R3 are the research studies in `research/`, cited by section, requirement ID (R0 M-xx, R1 R1 to R27, R2 DR-01 to DR-29, R3-01 to R3-22) and open question. DES is `../2026-12-migration-observability/design.md`. ST is `../2026-12-migration-observability/stories.md`. OR5 is `../2026-12-migration-observability/research/5-active-management.md`. BL is `../2026-12-migration-strategies/backlog.md`. R7 is `../2026-12-migration-strategies/research/7-migration-control-landscape.md`. (inference) marks this document's derivation. (unconfirmed) marks a point the sources leave open.

Naming. A "mode" is the router's enforced state for a capability. A "stage" is what Specify shows, derived from the mode, the fence and the record (DES section 3.1). A "fence" is a write refusal on one side of a capability with a token and a drain.

---

## 1. Architecture

### 1.1 Components by plane

| Plane | Component | Runs where | Role |
|---|---|---|---|
| Traffic | Ingress adapter | Platform ingress, for prefixes the edge sends to the router | Receives requests for migrating prefixes. Holds no state. |
| Traffic | Request router | Router service, platform domain | Reads the capability's mode from the record or its cache. Sends the request to the new service, to the old system through the HTTP proxy, or both (shadow). Returns only the primary response. |
| Traffic | Old-system proxy | Router service | Forwards old-side requests to the customer endpoint. Refuses writes when the fence is set. |
| Traffic | Shadow dispatcher | Router service | Sends a copy of a request to the new system with a shadow flag. Discards the response (R1 R4). |
| Data | Capture contract checker | Router service | Checks each customer capture source against the contract in section 3.1. Does not read logs. |
| Data | Capture tool | Customer network (for example Debezium, DMS or a vendor reader) | Reads the old database log under the customer's grants. Outside the router. |
| Data | Reverse-sync workflow | Akka Workflow, one per capability | Runs the replay, holds its cursor, parks failed records. |
| Data | New-side outbox | New-side entity journal | Event journal of each entity, read in order by the reverse-sync consumer (section 3.4). |
| Data | Reverse-sync writer (executor) | Customer network, customer-operated | Applies replayed writes and fence grant changes to the old database. Holds the customer's grant. |
| Data | ID map | New-side entity's first event, with a reverse-lookup view (section 3.3) | Maps old key to new key. |
| Control | Capability entity | Akka event-sourced entity, one per capability | Holds mode, fence, epoch, hold, pause, data-track reading. Persists before each effect (R3-15). |
| Control | Migration controller | Akka Workflow, one per migration | Runs the action state machine (section 2.2). Serialises actions per capability (R3-04). |
| Control | Read API | Router service | Serves mode, fence, hold, counters and reverse-sync backlog to Specify (R0 M-33). |
| Evidence | Transition log | Capability entity events | Append-only. One record per transition (section 2.6). |
| Evidence | Diff store | Router service, shadow comparison | Per-request comparison results, classified (R0 M-42, M-82). |
| Evidence | Archive exporter | Router service to customer archive | Exports each record at write time with a checksum manifest (R3-17). |

Specify runs outside the router. It sends requests to the router's API and records each approval. It holds no old-system credential (R0 section 6.1 and R3 Q4).

### 1.2 What the router writes to the old system

R0 flagged that the router becomes a writer to the old system. The research rule that the migration service never writes (R0 S5, R5 section 3, R7 S7-03) governs Specify and does not reach the router. The recommendation below puts every old-system write behind the customer's grant and out of the platform.

**Recommendation.** The router holds no old-system credential. The customer-operated reverse-sync writer (executor) holds the reverse-sync grant and the narrow privilege to change grants on the migrating tables. The router instructs the executor with an epoch and a capability identifier. The executor reads each instruction back to the router. The executor accepts instructions only for capabilities the customer has registered.

The router's writes are then four cases, and each is performed by the executor or by the proxy:

| Write class | Performed by | Credential | Recorded |
|---|---|---|---|
| Fence grant revoke and restore on migrating tables | Executor | Customer's grant-change role | Epoch, statement, read-back of grant state |
| Reverse-sync replay of a new-side change | Executor | Reverse-sync role | Source position, legacy key, origin tag, result |
| Approved write-path probe to a reserved record | Executor | Probe role, approval ID | Approval ID, record key, result |
| Any other write | Refused | None | Refusal count |

This gives one writer outside the platform with a customer grant, and it keeps the platform's credential set empty for the old system. The cost is a second deployable component that the customer runs (inference). Decision D-02 records the choice and its alternative.

### 1.3 Availability and failure

The router is in the request path for each migrating prefix (R0 L1). Its availability target is a decision (D-03). No source in the research measures router latency, capacity or availability (R1 section 2.7, Q10; R0 T14). The design therefore states no figure. It states a rule: the router's availability on a migrating prefix must not be lower than the availability of the path it replaces, measured on that path, once a measurement exists.

Fail-toward-old-system depends on an edge path that bypasses the router (R0 section 3.5; R1 Azure guidance). Under topology A (D-01), no bypass exists unless the customer provides one. The failure rule therefore depends on D-01 and D-03, and section 5 gives the per-mode behaviour.

### 1.4 Protocols in the first release

| Protocol | First release | Basis |
|---|---|---|
| HTTP(S) request and response, including JSON APIs | Yes. Router-native. Shadow, canary and fence on this path. | Routes are host and prefix (R0 T1). Method-level write suppression at HTTP is verified in Diffy (R1 section 2.2). |
| gRPC | Not in the first release. | Mirror and split at Envoy apply to HTTP/2 paths. gRPC method-level behaviour was not read (R1 section 2.6). |
| Database writes (old side) | Through the executor only, under the grant model in section 3.4. | R2 Q-03. |
| Binary RPC (XWB, port 9435 in the reference) | No. Customer-run adapter after question Q-A is answered. | Decoder needed for the RPC name (R0 T9; R2 section 2.8). |
| HL7 v2 over MLLP | No. Customer-run adapter after question Q-A and ACK semantics are answered. | Framing bytes are verified (`0x0B`, `0x1C 0x0D`). ACK semantics are not verified (R1 T10; R2 section 2.8). |
| 3270 screen flows, MQ, batch files, queues | No. Each needs its own divert point and adapter (R1 section 2.6). | Dual Run covers MQ and TN3270 only through its own interceptor (R1 section 2.2). |

Question Q-A: can an Akka service open a raw TCP session to a customer host and send frames over it (R0 section 7.1, Q1). The egress rule admits TCP ports (R0 T5a). The SDK client surface read in the research is HTTP (R0 T5, T6). The answer is unverified. The first release does not depend on it.

---

## 2. Capability state machine

The state machine merges R3 section 11 (action states and transitions) with R0 section 5 (mode, fence and hold). The capability is the unit (DES decision 2). The migration controller is the unit of concurrency (R3-19).

### 2.1 Capability state

| Variable | Values | Set by | Persisted |
|---|---|---|---|
| Mode | LEGACY, SHADOW, CANARY(n), CUTOVER, ROLLBACK_FENCE | Router, through an admitted transition | Yes, in the capability entity, before each effect (R0 M-35; R3-15) |
| Fence | NONE, FENCING, DRAINING, ROLLBACK_FAILED | Router, through a fence transition | Yes. Fence token is the epoch (below) |
| Epoch | Integer, starts at 0, increases on each fence set | Router | Yes |
| Hold | NONE, or HELD with trigger, value, age and resume action | Router, automatically or by a person | Yes |
| Pause | NONE, or PAUSED with reason and data counts | Router, automatically | Yes |
| Data track | Read from the reverse-sync workflow and customer capture (DES section 3, R0 section 5.2) | Customer tool and router, read back | Read-back value and age |
| Lock | NONE, or LOCKED with setter and lifter identities | Operator with lock role (decision D-09) | Yes, with history (R0 section 5.4; OR5 O5) |

Mode, fence and epoch change together on a fence transition. A capability's epoch is the token that the executor and the new side check (R3-18). Section 3.5 states what the legacy side can check.

### 2.2 Stage reading

Specify displays the stage as a function of the state. The function is below. The router supplies the inputs, and Specify confirms the stage with a read-back (OR5 section 4.2).

| Stage | Condition |
|---|---|
| Not started | Mode LEGACY and no transition in the log |
| Shadow | Mode SHADOW |
| Canary n% | Mode CANARY(n) |
| New system | Mode CUTOVER and fence NONE |
| Rolled back | Mode LEGACY and a completed fenced rollback in the log. Shown as Shadow or Not started (DES section 3.1) |
| Rolling back, held | Mode ROLLBACK_FENCE, or fence ROLLBACK_FAILED. Shown as Blocked with the fence named |
| Retired | Recorded by Specify from the customer's attestation. The router does not set it |

Decision D-45 covers the names.

### 2.3 Action states

Every change to the capability passes through one action. The action machine follows R3 section 11.1, with the following states: Proposed, Refused, AwaitingApproval, Executing, ReadBack, Succeeded, Failed, Unknown. Held and Paused are overlays on the capability.

- **Proposed.** Carries the action kind, the capability, the from and to values, the reason, the actor and an idempotency key (R0 M-102).
- **Refused.** Records the failing guard, its value and its age. A refusal is a record (R3-14).
- **AwaitingApproval.** Carries the required approval count and the approval record identifier in Specify. Guards are re-checked when the approval arrives.
- **Executing.** One action per capability in this state or in Unknown at any time (R3-04; OR5 O4). The epoch is persisted before the send.
- **ReadBack.** The router reads the applied value from the system concerned: the proxy's mode, the executor's grant read-back, or the new side's route.
- **Succeeded.** Read-back equals the expected value.
- **Failed.** Read-back differs, or a rollback did not complete. Failed is never inferred from a silent read-back (R3 section 11.3).
- **Unknown.** No response, a timeout or a crash after the send. Blocks further actions on the capability until a read-back settles it (R3-15; OR5 O4).

### 2.4 Transitions

Guards are stated as conditions the router reads. Each guard value carries its age. A guard whose reading is missing or older than its maximum age fails, and a failed guard refuses the transition (R3-12; DES decision 6).

| ID | From | To | Kind | Guards | Approval | Trigger |
|---|---|---|---|---|---|---|
| T-01 | LEGACY | SHADOW | Forward | Readiness set green (edge reach probe, capture lag under threshold, grant read-back, parity exit condition on frozen fixtures). Shadow suppression counter wired and zero in test (BL M-81). Route key map complete with unmapped count reported. No freeze overlap. Threshold set for the capability. Not held. No action in flight. | One, distinct from requester (D-07) | Person, controller re-checks at approval |
| T-02 | SHADOW | LEGACY | Stop | Not in flight | None. Reason required (R3-01) | Person or automatic stop |
| T-03 | SHADOW | CANARY(n) | Forward | Parity upper bound below threshold over the window (BL M-41, R0 E3). Minimum comparison count met (R3-05). Error and latency within threshold at n. Data track IN_SYNC (BL M-02). Reverse sync armed if the new side has served writes (R3-16). Route flip drilled on a copy within interval (D-41). No freeze overlap | One | Person |
| T-04 | CANARY(n) | CANARY(m), m above n | Forward | As T-03 at m. One action in flight per capability (R3-04) | One | Person. Each share step is a checkpoint (D-36) |
| T-05 | CANARY(n) | CANARY(m), m below n | Stop if the cohort served no new-side writes. Otherwise refused. | No new-side writes served to callers in the cohort. Reason required | None for the stop. Refused otherwise, and the path is T-08 (D-11) | Person or automatic stop |
| T-06 | CANARY(n) or SHADOW | LEGACY | Stop | No new-side writes served to callers since the last completed reverse sync (BL M-19, R3-01). Drill of the flip on a copy within interval | None. Reason required | Person. Automatic only where D-10 allows |
| T-07 | CANARY(n) | CUTOVER | Forward. Runs as a fence (section 2.5) | T-03 guards at 100%. Data cutover gate (BL M-47): lag at zero, capture tool reports healthy at the destination (R2 DR-26), zero unmapped and zero severe records, full comparison at the fence zero (D-25). Retention covers the outage window (R2 DR-05). Schema freeze in place (R2 DR-21) | One or two, per D-07 | Person |
| T-08 | CUTOVER | ROLLBACK_FENCE | Fenced rollback | Drill on a copy within interval for the current router and proxy versions (BL M-78; R3 section 11.3). Reverse-sync backlog readable and lag under threshold (R0 M-47; R2 DR-27). Grant-revoke read-back works (section 3.4). Two approvals (T-08 is always two) | Two, distinct from requester and from each other (D-07) | Person |
| T-09 | ROLLBACK_FENCE (DRAINING) | LEGACY | Flip, automatic on success | Barrier complete. Replay complete with zero errors. Full comparison zero differences (R0 limit 2). Reverse-sync backlog zero (R2 DR-27). Grant restore read-back confirmed. Epoch recorded | None (the approvals of T-08 cover the path) | Automatic |
| T-10 | ROLLBACK_FENCE | ROLLBACK_FAILED | Failure, automatic | Replay error, barrier timeout after replay start, comparison non-zero, read-back failure after the fence | None | Automatic. Fence held. Writes refused on both sides (D-46) |
| T-11 | ROLLBACK_FAILED | ROLLBACK_FENCE | Retry drain | Cause recorded. Replay restarted from the cursor | Two (D-07) | Person |
| T-12 | ROLLBACK_FAILED | CUTOVER | Unfence and resume forward | Comparison zero on a fresh full comparison. Cause recorded | Two (D-07) | Person |
| T-13 | any non-terminal | HELD | Hold | Stop signal, or stale reading, or freeze overlap on an advance, or parity or error breach (automatic) | None | Automatic or person (lead role, D-09) |
| T-14 | HELD | prior state | Resume | Fresh reading inside max age (R3-11). Cause cleared | One, distinct from requester | Person |
| T-15 | any non-terminal | PAUSED | Pause | Analysis inconclusive, minimum count not met, or data missing above the configured share (R3-12) | None | Automatic |
| T-16 | PAUSED | prior state | Resume | Data available or a disposition recorded | One | Person |
| T-17 | any | LOCKED | Incident lock | Set by a person with the lock role. Refuses every action on the capability | None to set. Lift by the same role (R0 section 5.4) | Person |

A stop is allowed in any non-terminal state (R3 P9). T-02, T-05 (when permitted), T-06 and the hold in T-13 need no approval. None of them changes the mode toward new-side authority.

### 2.5 Cutover and rollback use one fence sequence

T-07 and T-08 run the same fence sequence. Forward cutover makes the old side read-only, waits for catch-up, and gives the new side authority (R2 section 3.1, Vitess SwitchTraffic). Fenced rollback reverses the direction. The shared sequence is:

1. **Persist intent.** Write the transition record with the epoch to be used (R3-15).
2. **Fence.** Increment the epoch. Set fence FENCING. Stop admitting new writes to the source side at the router's proxy and at the new side's write path (section 3.5).
3. **Revoke.** The executor revokes the source side's write grant on the migrating tables. Read back the grant state. An unconfirmed revoke aborts the transition before the barrier (section 5, failure F-06).
4. **Barrier.** Wait for writes admitted before the fence to finish or be rejected, bounded by a timeout (R2 DR-11). Mark DRAINING.
5. **Authoritative read.** Read the source side's state at the barrier. Record the per-entity position vector (section 3.7).
6. **Replay or catch-up.** Apply the remaining changes through the reverse-sync workflow (rollback) or confirm the forward capture has caught up (cutover). Each apply is keyed as in section 3.4.
7. **Comparison.** Run the full comparison at the fence (section 3.6). Zero is required.
8. **Flip.** Set mode to the target and clear the fence. Read back the mode from the proxy and the route. Record the epoch.

Failure at step 3 aborts with no mode change. Failure at steps 4 to 7 follows the rules in section 5. Failure at step 8 after a verified comparison retries the read-back and does not re-run the replay.

### 2.6 What each transition records

Every transition writes one record. A refusal writes one record with the failing guard. The record is append-only (R3 section 11.4; R7 section 7).

| Field | Content |
|---|---|
| Action identifier and idempotency key | Unique per action. A repeated send with the same key runs once (R0 M-102) |
| Capability, from and to | Mode and fence before and after |
| Actor and approvers | Platform token subject of each (D-08), with the approval record identifier in Specify and its digest |
| Guards | Each guard, its value, its source and its age (R3-14; R7 section 7) |
| Epoch | Before and after |
| Read-back | Value, source and time |
| Comparison | Diff count, normalised rule-set version (BL M-52), reverse-sync count, backlog at the flip |
| Drill | Drill identifier, code versions of the new system, the router and the proxy, and the drill's result (R0 L9; R5 section 3) |
| Data track | Reading at the time of the transition |
| Suppression count | Outbound calls suppressed in shadow, for T-01 and T-03 (R0 M-81) |
| Unmapped count | Requests with no capability, in the window (D-18) |
| Reason | Required on every stop and hold |
| Evidence references | Identifiers of the readings and attestations used (R0 M-04) |

### 2.7 Automatic triggers

| Trigger | Automatic response | Limit |
|---|---|---|
| Reading older than maximum age | Hold (T-13). No traffic change | Resume needs a fresh reading (T-14) |
| Freeze window overlaps an advance | Refuse the advance (T-01 to T-04, T-07). Stops and rollbacks are not refused (D-40) | Emergency rollback is marked and recorded |
| Missing or inconclusive analysis | Pause (T-15). Never passes (R3-12) | Resume by T-16 |
| Parity breach: upper bound above threshold at the current share | Hold (T-13) | Hold does not roll back (OR5 section 4.4, option B) |
| Error or latency breach on the canary | Hold (T-13) | As above |
| Breach with no new-side writes, after a drill | Rollback by T-06 only when D-10 accepts it | Default is hold |
| Breach with new-side writes | Hold and page the two approvers. No automatic fence (R3 section 11.3) | Fenced rollback needs a person |
| Replay error, or non-zero comparison at the drain end | Fence stays set, ROLLBACK_FAILED (T-10) | No automatic unfence |
| Read-back differs from expected | Failed. Not inferred | Person or retry |
| Outbound effect count above zero in shadow | Hold, and alert | Suppression gap, see D-14 |
| Stored mode disagrees with applied mode after restart | Refuse to route the capability. Alert (R0 section 5.4) | Repair by a person |

### 2.8 Roles and two-person rules

Permission names are proposals. Each action names the role that may request it. The router reads the role from the platform token (D-08).

| Action | Requester role | Approver role | Two-person |
|---|---|---|---|
| Hold (T-13 by person) | Migration lead | None | No |
| Resume (T-14, T-16) | Migration lead | Migration lead or transition owner | No. One distinct approver |
| Stop (T-02, T-05, T-06) | Migration lead or on-call owner | None | No |
| Forward share (T-01, T-03, T-04) | Migration lead | Transition owner | No. One distinct approver |
| Cutover (T-07) | Migration lead | Transition owner and cutover approver | Decision D-07 |
| Fenced rollback (T-08, T-11, T-12) | Rollback owner | Two approvers | Yes. Neither the requester nor each other |
| Incident lock (T-17) | Operator with lock role | Lifted by the same role | No |

Two-person enforcement is a router check. The router compares the subjects of the requester and both approvers and refuses on any match. The approvals are recorded in Specify with their digest (section 4.3), so the router checks the approval record and not a message.

### 2.9 Epoch and single writer

Each fence increments the epoch. The router sends the epoch with each instruction to the executor. The executor refuses an instruction whose epoch is below its last accepted epoch for the capability. The new side's writes carry the current epoch, and the new side refuses writes whose epoch is below the capability's epoch (R3-18). The legacy application does not check epochs unless the customer changes it. The grant revoke is the legacy-side check (section 3.5; D-02, D-38).

### 2.10 Properties for the TLA+ model

The model is generated from the transition table in section 2.4, following BL M-89 and M-90. R3 found that TLA+ catches bugs in the protocol class this router builds (R3 section 7.3). The brief's state count ("132 states") and its claim that TLC catches the negative control are unverified (R0 E11). The model is not cited for a count.

Safety, checked in every reachable state:

| ID | Property |
|---|---|
| S1 | A forward action enters Executing only after an approval by a person other than the requester (R3 P1). |
| S2 | At most one action per capability is in Executing or Unknown (R3 P2). |
| S3 | A capability with an Unknown action enters no other Executing state (R3 P6). |
| S4 | Flip from ROLLBACK_FENCE to LEGACY requires comparison zero and backlog zero (section 2.4, T-09). |
| S5 | A fence is released only by T-09, T-12, or a retry that ends in T-09 (R3 P4 and section 5, F-02). |
| S6 | No new-side writes are admitted to a capability with a fence set, except the executor's replay (inference). |
| S7 | An accepted epoch never decreases. An older epoch is rejected at the executor and at the new side (R3 P7). |
| S8 | Every approval in the record names an approver different from the requester, and the two approvers in T-08 differ (R3 P8). |
| S9 | A stop action is enabled in every non-terminal state (R3 P9). |
| S10 | A missing or inconclusive reading does not pass a guard (R3 P5). |
| S11 | Persist before effect: each side effect has a persisted intent first (R3-15). |
| S12 | An old-side write from the executor carries the reverse-sync origin tag, and forward capture ignores tagged writes (R2 DR-13). |
| S13 | Each capability maps to one mode. A request with no mapping is refused and counted (D-18). |

Liveness, under weak fairness of the controller's actions:

| ID | Property |
|---|---|
| L1 | Every Proposed action reaches Refused, Succeeded, Failed or Unknown (R3 L1). |
| L2 | Every Unknown reaches ReadBack or raises an alert (R3 L2). |
| L3 | Every Held or Paused capability reaches a resume or an alert (R3 L3). |
| L4 | Every fenced rollback reaches Succeeded, or stays fenced with an alert (R3 L4; BL M-90). |

Negative controls, one seeded bug each. The model must fail on each:

| Seeded bug | Property it must violate |
|---|---|
| Fence released after a failed drain (R0 limit 1) | S5 |
| Flip with non-zero comparison (R0 limit 2) | S4 |
| Missing reading counted as pass | S10 |
| Approver equals requester | S8 |
| Crash after Executing with no Unknown record | S3 and L2 |
| Older epoch accepted | S7 |
| Rollback enters Executing with unreplayed writes | S1 and S6 |
| Mode held only in memory, restart resets (R0 limit 5) | S11 |
| Unmapped request defaults to LEGACY after cutover (section 3.2) | S13 |
| Reverse-sync write without origin tag re-captured | S12 |

---

## 3. Data plane

### 3.1 Capture contract

The router does not read logs in its first release (R2 Q-01, option c). A customer-operated tool reads each old database. Each source must meet the contract below before the router admits it to a capability.

| Field | Requirement | Basis |
|---|---|---|
| Start position | A position the tool can resume from, read back on restart (R2 DR-02) | Vitess reverse stream, CockroachDB cursor, Spanner commit timestamps (R2 section 3.1) |
| Ordered changes | Each change carries its source position. Order holds per source entity (R2 section 3.4, D6 in R0) | R0 D6; Akka ordering is per source instance (R0 D6) |
| Before image or current row on delete | Required for conflict detection, and for the zero-difference check on deletes (R2 section 3.8) | Oracle CDR requires before images (R2 section 3.8) |
| Heartbeat | Health is measured at the destination by applied rows and lag, not by connector status (R2 DR-26) | CockroachDB `running: resolved` warning (R2 section 3.1) |
| Retention statement | The log retention, and the outage the source can tolerate. A source below the outage window is refused (R2 DR-05) | DMS 24-hour RDS minimum (R2 section 3.2) |
| Truncate and mass delete | Reported as errors on the migrating table, not skipped (R2 DR-22) | CockroachDB does not capture TRUNCATE (R2 section 3.1) |
| Schema changes | Refused or run under a stated freeze (R2 DR-21) | CockroachDB DDL caution (R2 section 3.1) |

### 3.2 Capability data ownership and keys

The planning phase records the data ownership and the key rules for each capability (design of phase 1, R0 section 6.3). A table written by two capabilities forces them into one (ST P1-03, rule 2). A table with no primary key or unique key cannot pass the zero-difference gate, and the router reports it before the fence (R2 DR-23). A key with an unbounded or non-comparable type fails at planning (R2 DR-24).

Unmapped requests and rows. A request whose key maps to no capability is refused with an error and counted (D-18). The design does not route it to LEGACY. R0 section 5.4 proposed a default to LEGACY. After cutover, that default sends callers to a side that no longer holds the newest data. The count is per capability per window and enters the transition record (section 2.6).

### 3.3 ID map

The old key is written into the new entity's first event, in the same atomic write that creates the entity (R2 DR-18, Q-02 option a). The reverse lookup is a view built from entity events. A view can be rebuilt if the lookup rule changes (R2 section 3.9; R0 S-18). This meets BL M-38 ("written in the same transaction as the first write") with no second table.

Two rules apply to the map. An entity exists without a mapping is a reconciliation failure, not a skipped row (R0 D8). A legacy system that allocates identifiers during reverse writes needs a collision check at write time, performed by the executor against the legacy key space (R2 section 3.9, M-38).

### 3.4 Reverse sync and the fence on the old side

**Outbox.** The new side's entity journal is the outbox. The reverse-sync consumer reads it in order per entity (R2 section 3.4, AK3 "consume from event-sourced entity"). Whether replay from a sequence number after a long outage is supported is not stated in the sources read (R2 section 3.4, unconfirmed).

**Inbox and apply.** Each apply is keyed by the new side's source position and the mapped legacy key. The last applied position per source entity is recorded in the same transaction as the apply (R2 DR-15). The consumer is at-least-once, so the key makes a repeat a no-op (R0 D5; R2 DR-14). A second run of the workflow writes zero records (R2 DR-14; R0 drill "double_replay_new_writes: 0").

**Failure in apply.** A record that fails is parked and reported. It does not block other entities (R2 DR-16). A parked record blocks the flip (R2 DR-27). An error the consumer cannot park stops the workflow and holds the capability.

**Conflict.** A conflict at reverse sync stops the drain and refuses the flip. The router does not resolve it with a timestamp rule (R2 DR-17, Q-05 option c). Timestamps are not comparable across the two systems (R2 section 3.8).

**Cursor.** The cursor lives in the Workflow's state, one per capability, and advances in the same transition as the apply (R2 Q-08 option a; D-28).

**Origin tag.** Every replayed write carries an origin tag. Forward capture ignores writes that carry it (R2 DR-13; R0 M-100 test on loop prevention).

**Fence on the old side.** The fence has three layers. Each covers what the others do not (R2 Q-03; R0 M-34 and limit 4):

1. **Database grant (required).** The executor revokes the application role's write privilege on the migrating tables, and reads the grant back (R2 Q-03 option b). It covers every connection, including those that bypass the router. Existing sessions end under the barrier timeout (R2 section 3.1, Vitess timeout).
2. **Router proxy (second layer).** The proxy refuses writes to the old system while the fence is set. It covers the paths through the router only (R0 limit 4).
3. **Application token (where the customer changes the writer).** The legacy writer checks the epoch and rejects an older one (R2 Q-03 option c; R3 section 4). Optional, and only where the customer owns the writer.

The grant is the only layer that holds for a writer the router does not own and that the writer cannot route around by a new connection (R2 Q-03, inference).

### 3.5 Fence on the new side

The new side refuses writes when its capability's fence is set, except the executor's replay path, which carries the current epoch. The new side accepts writes with an epoch equal to or above the capability's epoch (section 2.9). The router sets the fence on the request path and on the new side's entity by a command, and reads back both.

### 3.6 Equivalence proof at the fence

The gate that passes a fence transition is a full comparison of every entity in the capability at one consistency point (R2 DR-06, DR-08). Its rules:

- Each row or entity is compared in one canonical form. The conversion rule is versioned (BL M-52). The comparison runs after the barrier, so the comparison point is fixed (R2 DR-08; Vitess VDiff v1 read at matching positions, R2 section 3.1).
- A mismatch is re-checked once after a delay before it counts (R2 DR-07; BL M-26).
- Suspended, unvalidated or unreadable rows fail the gate. They do not pass with a warning (R2 DR-09).
- Zero mismatches is required for the flip (R0 limit 2). A sample does not pass the gate (R2 section 3.5). Sampling is used only during sync, as early warning (R2 Q-04 option a).
- Mainframe values are compared in canonical form produced by one conversion rule. The rule fails loudly on an unmappable byte (R2 section 3.12; DR-25). The conversion itself belongs to the customer-owned adapter (R2 section 3.12).

The gate's statistical basis for shadow comparison is separate. Zero mismatches in 2,995 independent comparisons passes a 0.1 percent one-sided 95 percent bound, and 2,994 fails (R0 E3; BL M-41). The fence gate does not use that bound. It requires zero over the full population.

### 3.7 Drain mark

Akka orders events per source instance and not globally (R0 D6). A capability spans many entities, so no global sequence marks the end of its writes. The drain mark is therefore a per-entity position vector recorded at step 5 of section 2.5 (inference). The comparison reads entity states and compares them against the vector, not against a global position. The barrier makes the set of admitted writes finite, which is the property the mark needs (inference). R0 section 7.2, Q2 asks this question and no source answers it in general.

### 3.8 Event-sourced targets

**Import.** Each legacy entity is imported once, as a single snapshot event, tagged with the import rule version (R2 Q-06 option a; DR-19). The import is repeatable under the same rule version and is verified per entity at the fence (R2 section 3.10). Replaying legacy audit history as events is allowed only where the customer certifies that the audit log is complete (R2 Q-06 option c).

**Reverse projection.** The reverse writer projects each changed entity's current state to the legacy row format and writes it under the mapped key. The write is a set, so repeating it is idempotent (R2 section 3.11). The router records each entity whose intermediate events are not carried over (R2 DR-20, Q-07 option b).

**Versions.** The import rule and the projection rule each carry a version. A rule change is a new version with a verification run (R2 DR-19, Axon upcasting rules in R2 section 3.10).

### 3.9 Data-plane failure handling

| Condition | Handling | Basis |
|---|---|---|
| Replay failure on one record | Park, report, block the flip | R2 DR-16, DR-27 |
| Conflict on one key | Stop the drain, refuse the flip, record the case | R2 DR-17 |
| Unmapped or severe record | Blocking item. Not a warning | R2 section 3.13 (Spanner) |
| Retirement requested before comparison and reverse sync are complete | Refused | R2 DR-29 |

---

## 4. Interaction with Specify

### 4.1 Phase 2 readings and their source

Phase 2 shows state only (DES decision 7). Phase 2 readings change in this way when the router supplies them. The mapping follows R0 section 6.1 and states what the router provides.

| Story | Reading the router supplies | Source label | Available when |
|---|---|---|---|
| P2-04 | Age of the capability's evidence | Measured by the router (D-31) | Router in path (D-05 option 2 or phase 3) |
| P2-05 | Applied mode and its time, from the read-back | Measured by the router | As above |
| P2-06 | Share of callers per target | Measured by the router, with unit and age | Router in path. Otherwise "Not measured" |
| P2-10 | Parity, error and latency from counters and diff store | Measured by the router | Shadow in phase 3b |
| P2-11 | Matched, mismatched and ignored counts | Measured by the router | Shadow in phase 3b |
| P2-12 | Diff identifiers for each ignored mismatch | Measured by the router | Phase 3b |
| P2-15 | Last request per old route | Measured by the router | Router in path |
| P2-17 and P2-18 | Source and age per reading | Unchanged rule | As above |
| P2-22 | Fence and reverse-sync backlog | Measured by the router. CDC states remain customer readings | Phase 3c for fence. Backlog reading earlier if the router reads the executor |
| P2-23 | Drift per run | Measured by the router | Phase 3c |
| P2-24 | Drill date, write-path probe, reverse-sync lag | Measured by the router | Phase 3a for drill, 3c for lag |

Decision D-05 chooses the sequencing. Three options exist (R0 section 6.4). Option 1 is a passive observer. It cannot read parity, and it needs a customer-run tap (R2 section 2.3, VPC mirroring). Option 2 is the router in the request path with actuation disabled. It needs the edge switch for each capability before any reading exists. Option 3 shows "Not measured" until phase 3.

### 4.2 Specify controls and router actions

The phase 3 controls in Specify call router actions. The carrier is the router's API, called by Specify after a dry run (D-34). Specify never calls a customer system directly (OR5 section 4.2, option B rejected).

| Specify control | Router action | Approval shown | Result shown |
|---|---|---|---|
| Hold now | T-13 by person | None | Holding, with reason |
| Resume | T-14 | Approval request | Resuming, then stage |
| Send for approval: move to a share | T-03 or T-04 | Approval request, approver differs from requester | Awaiting approval, then stage after read-back |
| Start shadow | T-01 | Approval request | Stage after read-back |
| Roll back, no new-side writes | T-06 | None. Reason required | Stage after read-back |
| Roll back, new-side writes exist | T-08 | Two approval requests | Fence shown, then drain progress, then stage |
| Promote to 100% | T-07 | One or two (D-07) | Fence shown, then stage |
| Record stage (`akka specify`, attested) | None. Specify records the attestation | Named owner | Stage, marked attested |
| Customer request (edge or DNS change) | None. Specify records a request | Named owner | Blocked until the read-back passes (D-37) |

The controls appear only for the legal next actions of the current mode (DES section 4.3 proposal in OR5 section 6). Each control's confirmation shows the router's preview: from and to values, the callers affected, each guard with its age, the carrier, and what cannot be undone.

### 4.3 Identity and approvals

Each router action carries the platform token of the person who sent it. The router reads the subject and the role claims (D-08). Approvals are recorded in Specify with the digest of the approved version, as gates are (R0 C10; `internal/record/gates.go`). The router checks the approval record and the approver subjects. An approval given outside the tool is not an approval (DES section 4.1; ST P1-17).

Identity is open for the console and the CLI (OR5 section 8, item 1; R0 S11). The design does not depend on a new identity source. A forward action without a platform token is refused. A customer attestation is text with a named person, a date and an expiry (DES decision 10).

### 4.4 Risk-scored checkpoints

Uber's green lane (Adam Huda, LinkedIn, 2026-12-09, read in full 2026-12-10) scores each change's risk and expects approval as several checkpoints, some by people and some by agents (concept section 7.1). The article gives no figures. The design uses the pattern as a proposal (D-36):

- Each share step is a checkpoint (T-04). The router re-checks the guards when the approver acts.
- A risk score sets which approvals a forward action needs. Inputs are measured: the callers in the share, the entities in the capability, the new-side writes served, the holds and rollbacks in the capability's log (earlier loops), and the team's rule for the action class.
- The score never lowers the two-person rule of T-08 or the drill requirement of T-01, T-03 and T-08.
- The score has no default weights. Weights are set in the plan, as thresholds are (OR5 section 4.4; R0 section 6.3).

---

## 5. Failure modes and guards

| ID | Failure | Effect if unguarded | Guard | Behaviour |
|---|---|---|---|---|
| F-01 | Router process down on a migrating prefix | Callers fail on both systems (R0 L1) | Edge bypass to the old system, customer-owned (D-03). Platform health probe | LEGACY and no new-side writes: edge sends to old. New-side writes exist and not replayed: fail closed, no stale reads |
| F-02 | Fence released after failed drain | Writes resume while the old side is partly replayed (R0 limit 1) | T-10 holds the fence. S5 | Fenced. Alert. Two-person retry (T-11) |
| F-03 | Flip with non-zero comparison | Capability moves with data missing (R0 limit 2) | S4. Full comparison zero required | Refused. ROLLBACK_FAILED |
| F-04 | Restart resets mode | Capability returns to old silently (R0 limit 5) | Mode persisted before effect (S11). Refuse to route on disagreement | Refused. Alert. Read-back repair by a person |
| F-05 | Mode held in process memory | Same as F-04 | Entity persistence (D-19) | As F-04 |
| F-06 | Grant revoke unconfirmed | Fence has one layer only. Bypass writes possible | Read-back of grant state before the barrier | Abort before barrier. Mode unchanged |
| F-07 | Barrier timeout before replay start | Writes in flight at the fence | Timeout. Abort | Unfence to prior state, no replay has begun (inference, refines R0 limit 1) |
| F-08 | Barrier timeout after replay start | Partly replayed state | Timeout. Treat as failed drain | ROLLBACK_FAILED (T-10) |
| F-09 | Replay record rejected by legacy | Divergence | Park and report (R2 DR-16) | Drain blocked. No flip (R2 DR-27) |
| F-10 | Conflict at reverse sync | Merge of two writes by a rule | Refuse (R2 DR-17) | Drain stopped. Case recorded |
| F-11 | Full comparison non-zero | Missing rows or changed rows | S4 | Refused. Diff list kept |
| F-12 | Comparison finds suspended or unreadable rows | Gate passes on silence | DR-09 | Gate fails |
| F-13 | Table with no key at planning | Cannot be compared | DR-23 | Blocked before fence |
| F-14 | Stale reading | Stale green advances a step | Maximum age (DES decision 6). S10 | Hold. Not ready |
| F-15 | Missing reading | Silence passes a step | S10 (R3-12) | Pause |
| F-16 | Freeze window overlaps an advance | Change into a freeze | BL M-21 | Advance refused. Stops allowed |
| F-17 | Shadow effect reaches an outbound system | Duplicate payment or notice | Adapter suppression (BL M-81). Count gate (D-14) | Hold and alert on count above zero |
| F-18 | Unmapped request | Default target serves stale data | Refused and counted (D-18) | Caller error. Count in record |
| F-19 | Bypass traffic direct to old system | Writes outside the router | Old-side request count vs router count (R1 section 2.9). Grant fence (section 3.4) | Alert. Writes refused after fence |
| F-20 | Long-lived connection or DNS cache holds old target | Stale write on old side after switch | Count old-side requests after switch. Drill of TTL (R1 Q5, unmeasured) | Alert. Measure before any time claim (D-30) |
| F-21 | Session on the wrong target after a share change | Session reads state missing on the new side (R1 R8) | Session map pins sessions (D-17) | Session stays on starting target until its end or drain timeout |
| F-22 | Retry crosses the switch | Write applied on both sides (R1 R26) | Idempotency key stamped by the router (D-16) | Same key deduplicated at each side |
| F-23 | Consumer stall on a poison message | Later messages blocked (R0 D5) | Park after a bounded number of retries (R2 DR-16) | Parked. Alert. ignore only with a parking record |
| F-24 | Replication slot or log retention too short | Capture cannot resume without re-snapshot (R2 DR-05) | Retention check at capture contract | Cutover refused |
| F-25 | Schema change on either side during sync | Replay failure (R2 DR-21) | Freeze or refusal | Refused. Alert |
| F-26 | Mainframe conversion fails | Silent bad data (R2 DR-25) | Conversion fails loud. Comparison in canonical form | Gate failure |
| F-27 | Executor offline | Replay and fence cannot run | Heartbeat from executor. Read-back | Drain cannot start. Fence not set. Holds |
| F-28 | Specify offline | No approvals, no console | Stop path by CLI and endpoint (D-09) | Stops still run. Forward actions wait |
| F-29 | Stored transition without export | Evidence lost at removal | Export before the next transition (R3-17) | Next transition blocked until export acknowledged. Removal blocked |
| F-30 | Router upgraded mid-migration | Mode change during upgrade (R3 section 8.3) | Pin per migration. Upgrade only when no action is Executing, Unknown or Held (D-39) | Upgrade refused |
| F-31 | Approver identity missing | Approval unattributed | Token required (S8, D-08) | Refused |
| F-32 | Bulk delete or truncate on migrating table | Silent loss on replay (R2 DR-22) | Report as error | Gate failure |
| F-33 | Credential expiry on old-side write path | Write path fails on replay | Write-path probe on schedule (R0 L5) | Hold on failure |
| F-34 | Two proposed actions on one capability | Conflicting shares | One action in flight (R3-04; S2) | Second refused |
| F-35 | Action with unknown outcome | Duplicate or missing effect | Unknown blocks (S3). Read-back | No further action until settled |

---

## 6. Decisions for Tyler

Each decision lists options, evidence and a recommendation. Decisions are ordered so that the shape-changing ones come first. The "Before phase 3 stories and mocks" column states whether a decision must be settled before the phase 3 stories or mocks are written.

Sources are cited by their open-question labels, which are the same as in R0 section 7.4 (Q1 to Q11), R1 section 5 (Q1 to Q14), R2 section 5 (Q-01 to Q-10), and R3 sections 12 and 14 (Q1 to Q8 and items 1 to 4). Each decision lists the labels it consolidates. Duplicates are merged.

### 6.1 Shape-changing decisions

**D-01. Where traffic enters the router, per capability.**
Consolidates R0 section 6.2 (traffic first), R1 Q1, R3 Q4.
- A. Traffic reaches the router first (topology A). The router is the platform ingress for the migrating prefixes. The old system is reached from the router.
- B. The customer edge routes first. The edge sends the prefix to a platform endpoint that reaches the router.
- C. Mixed. Each capability records its topology.
Evidence: an Akka route cannot split, mirror or hold a session (R0 T1; R1 section 4.0 point 1). Stop and advance take effect only when the router is in path (R3 section 3.1).
Recommendation: A as the default. The one-time edge switch for each capability is a customer step with read-back (D-37). B is kept for deployments where the customer edge already fronts the old system and cannot be changed. The record states the topology for each capability.
Before phase 3 stories and mocks: Yes.
Ruling (Tyler, 2026-12-12): A as the default; B where the customer's edge already fronts the old system and cannot change. Each capability's record states its topology.

**D-02. Who writes to the old system, and how the old side is fenced.**
Consolidates R2 Q-03, R3 Q4 (controller location), R0 section 7.4 Q1 (writer and operator).
- Writer: (a) the router writes with a legacy credential; (b) a customer-operated executor writes and the router instructs it; (c) the customer's operations team applies each write by a runbook.
- Fence: (i) grant revoke on migrating tables, read back; (ii) router proxy only; (iii) application token check in the legacy writer.
Evidence: a grant revoke is the only layer that holds for a writer the router does not own (R2 Q-03). The proxy covers only paths through the router (R0 limit 4). Specify holds no edge credentials (OR5 section 4.2, option B rejected).
Recommendation: writer (b). Fence (i) required, (ii) as the second layer, (iii) where the customer owns the writer and will change it. The executor's role is narrower than the application's (section 3.4).
Before phase 3 stories and mocks: Yes.
Ruling (Tyler, 2026-12-12): writer (b), a program the customer runs. Fence (i) required, (ii) a second layer, (iii) optional where the customer will change the writer.

**D-03. Failure rule and availability target.**
Consolidates R1 Q5 (failure policy), R3 Q1 (partly), R0 section 6.3 (hold authority).
- A. Fail toward the old system for every mode.
- B. Fail closed for every mode.
- C. Per mode: fail toward the old system only where the old side holds the newest data and an edge bypass exists. Fail closed otherwise.
Evidence: after new-side writes, failing toward the old side serves stale data unless the fence holds (R1 Q5). Azure's guidance says the façade must not be a single point of failure (R1 section 2.3). Under topology A no bypass exists unless the customer adds one (section 1.3).
Recommendation: C. Availability target is not stated as a figure. The target is "not lower than the path it replaces, measured" (section 1.3). Tyler sets the target, and no source supports a number.
Before phase 3 stories and mocks: Yes.
Ruling (Tyler, 2026-12-12): the person who plans the migration chooses the failure rule for each capability in the Plan station; C is the default the agent proposes. The planner also states the availability target.

**D-04. Protocols in the first release.**
Consolidates R1 Q13, R0 section 7.1 Q1 and Q6, R1 section 2.6.
- A. HTTP only in the router. Database capture by customer tools. No MQ, 3270, XWB or MLLP.
- B. HTTP and MQ by a vendor interceptor (Dual Run SOH, cloud-hosted only).
- C. HTTP plus customer-run adapters for XWB and MLLP after Q-A is answered.
Evidence: the raw-TCP question is unverified (R0 Q1). Dual Run is for the vendor's platform (R1 Q13 option c). Decoders for XWB and MLLP beyond framing are not sourced (R0 Q6).
Recommendation: A. Evaluate C after Q-A and the decoder question (R0 Q6) are answered by a read.
Before phase 3 stories and mocks: Yes. Phase 3 stories for the router's own protocols assume A.
Ruling (Tyler, 2026-12-12): protocols are extensible, and Specify can add a protocol for a system it has not seen before. The first release carries HTTP; other protocols are written as concepts.

**D-05. Phase 2 readings and the sequencing with the router.**
Consolidates R0 section 7.4 Q2 and section 6.4.
- 1. Passive observer (customer tap, read-only, no mode change).
- 2. Router in path with actuation disabled.
- 3. No router readings in phase 2. "Not measured" until phase 3.
Evidence: option 1 supplies P2-15, P2-17 and part of P2-06, and no parity (R0 section 6.4). Option 2 supplies all of section 4.1 and needs the edge switch for each capability (R0 section 6.4). Option 3 keeps phase 2 state-only (DES decision 7).
Recommendation: option 3 for phase 2 as shipped. Option 2 begins with phase 3a, when the edge switch is already a phase 3 step (D-37). Option 1 is not recommended as a product feature, because it needs a customer tap with its own grant.
Before phase 3 stories and mocks: Yes. P2-06 wording depends on it.
Ruling (Tyler, 2026-12-12): phase 2 ships with its observability gaps. The migration router integrates directly into the old system for its readings.

**D-06. Phase 3 order and the amendment to decision 7.**
Consolidates R0 section 7.4 Q7 and Q8, OR5 section 4.1 and O10.
- A. Stop actions first, then forward, then fenced rollback (OR5 recommendation).
- B. Forward path first (matches DES section 4.0 and the plan template).
- C. Fenced rollback first, in one release.
Evidence: stopping needs no second approval in the precedents (OR5 section 3.1 point 1). A share increase depends on a tested route back (BL M-75; R3-16). A breach during the first canary has no action to take until the rollback exists (OR5 section 4.1).
Recommendation: A, with the revised sub-phases in section 8. The router removes the facade precondition in OR5 section 4.1, so the hold can run through the router in 3a.
Before phase 3 stories and mocks: Yes. Decision 7 must be amended before any phase 3 control is shown (section 7).
Ruling (Tyler, 2026-12-12): A, in sub-phases 3a (hold and stop), 3a (forward), 3b (fenced rollback). Decision 7 is amended before any phase 3 control is shown.

**D-07. The two-person rule.**
Consolidates R0 section 7.4 Q9, R3 Q2, R3 section 14 item 1 and item 4 (partly), and BL M-19.
- A. One distinct approver for every forward action.
- B. Two distinct approvers, neither the requester, for fenced rollback only.
- C. Two distinct approvers for fenced rollback and cutover. One for forward share increases. None for stops.
Evidence: BL M-19 requires "a second distinct approver" for a rollback that moves authority from a system that has accepted writes (BL M-19). OR5 section 4.3 requires two approvals from people other than the requester. GitHub's default is one of up to six reviewers (R3 section 3.1). Optimize has no second approver (R0 C4). R3 Q2 recommends two distinct named approvers for "fenced rollback and any change of authority" (R3 Q2, recommendation c). Cutover moves authority to the new side, so it falls under that rule.
Recommendation: C. Two distinct approvers for T-07 and T-08 and T-11, T-12, one distinct approver for forward share increases and resumes, none for stops.
Before phase 3 stories and mocks: Yes.

**D-08. Identity of the actor and the approvers.**
Consolidates OR5 section 8 item 1, R0 C10 and S11.
- A. Text labels in the record, with no enforcement.
- B. Platform token subject, with a permission per action. Customer attestations are text.
- C. A separate identity source read by Specify and the router.
Evidence: no verified identity source exists for the console or the CLI in the sources read (OR5 section 8). Optimize records the token subject (R0 C4).
Recommendation: B. The router refuses a forward action without a token. Attestations stay text, with an expiry. The gap in identity for console and CLI is a platform item, and the design does not depend on C.
Before phase 3 stories and mocks: Yes.

**D-09. The stop path and the lead's hold.**
Consolidates R3 Q5, R3-22, OR5 section 4.3 (hold authority).
- A. Stop through Specify's console only.
- B. Stop through a CLI command and a router endpoint, each with a token.
- C. Both, with B as the path during a Specify outage.
Evidence: ARC's override is a CLI call against the cluster (R3 section 4). A console outage should not remove a stop (R3 Q5).
Recommendation: C. Hold authority is any holder of the migration-lead role, with no approval (OR5 section 4.3). The lock (T-17) is lifted by the role that set it (R0 section 5.4).
Before phase 3 stories and mocks: Yes.

**D-10. Automatic rollback for capabilities without new-side writes.**
Consolidates R3 Q1 and R3 section 14 item 4.
- A. Automatic rollback on any failed analysis.
- B. Hold by default and person-driven rollback (OR5 section 4.4 recommendation).
- C. Automatic rollback only for capabilities with no new-side writes and a passing drill. Hold otherwise.
Evidence: Argo and Flagger roll back by default (R3 section 6.1). OR5 recommends holds (OR5 section 4.4). A rollback with writes is refused by design (R3-16).
Recommendation: B as default. C as an opt-in per capability, recorded in the plan, requiring a drill record.
Before phase 3 stories and mocks: Yes.

**D-11. Scope of the fenced rollback: capability or cohort.**
Consolidates R1 Q6 (canary unit) in part and R2 section 3.1.
- A. Whole capability.
- B. Per cohort, so one tenant moves back while others stay on the new side.
Evidence: cohort mapping is one owner in the record (BL M-15). Per-cohort fence adds a second fence scope that the executor and the grant must support.
Recommendation: A in the first release. B later, after the single-scope path has been drilled.
Before phase 3 stories and mocks: No. Needed before 3c stories.

**D-12. Canary unit.**
Consolidates R1 Q6 and OR5 O7.
- A. Request.
- B. Conversation or session.
- C. Cohort: tenant, site or account.
Evidence: request-level splitting breaks conversation consistency (R1 Q6). Optimize keeps a conversation on one arm (R1 R7). Cohort preserves data partition (R2 section 2.7).
Recommendation: C for stateful capabilities. B for conversational. A only for stateless reads.
Before phase 3 stories and mocks: Yes for the unit name in mocks. Needed before 3b.

**D-13. Mirror in path or tap.**
Consolidates R1 Q3.
- A. In-path mirror in the router, returning only the primary response. Needs body buffering.
- B. Out-of-path tap (VPC Traffic Mirroring or GoReplay), read-only.
- C. Both.
Evidence: the tap cannot suppress effects or split by request (R1 section 2.1). Body buffering cost is unmeasured (R1 section 2.1; R0 T14).
Recommendation: A for HTTP. B for read-only parity on protocols the router does not decode.
Before phase 3 stories and mocks: No. Needed before 3b.

**D-14. Shadow writes and the outbound-effect gate.**
Consolidates R1 Q4 and R1 R21.
- A. Read-only shadow. Writes not mirrored.
- B. Shadow writes to a shadow store, compared at checkpoints.
- C. Shadow writes with outbound effects suppressed at each adapter, and a count of suppressed effects.
Evidence: Diffy and Scientist do not suppress arbitrary effects (R1 section 2.2). The reference shadow path's suppression is unconfirmed (R0 T11).
Recommendation: A first for every capability. C before any capability with outbound effects, gated by a zero count (R1 R21). B only with a store the old system does not read.
Before phase 3 stories and mocks: No. Needed before 3b.

**D-15. Read-your-writes across the switch.**
Consolidates R1 Q11 and R1 R25.
- A. Serve reads from the target the mode names, with no session record.
- B. Session record with the last write's position. Reads stay on the accepting side until the other side reports the position.
- C. Dual reads with comparison before each mode change.
Evidence: no source gives a router-level guarantee (R1 section 2.5a). B is the only option that gives the guarantee the sources describe (R1 Q11 inference).
Recommendation: B for capabilities with same-session post-write reads. C as the validation step before the first canary.
Before phase 3 stories and mocks: No. Needed before 3b.

**D-16. Retries and idempotency across the switch.**
Consolidates R1 Q12 and R1 R26.
- A. Each side keys its own writes.
- B. The router stamps one idempotency key per client write and passes it to both sides.
Evidence: a retry across the switch can apply a write on both sides unless keys and records are shared (R1 R26). Stripe's rule stores the first response for a key and prunes after at least 24 hours (R1 section 2.5).
Recommendation: B for writes. Keys live at least as long as the drill's comparison window (inference).
Before phase 3 stories and mocks: No. Needed before 3b.

**D-17. Session drain.**
Consolidates R1 Q7, R1 R8 and OR5 O6.
- A. Cut open sessions at the switch.
- B. Finish sessions on the starting target with a drain limit set in the plan.
- C. As B, and cap streams at the platform's streaming limit.
Evidence: TN3270 cannot switch mid-flow (R0 T13). Streaming cap is 60 seconds, extended to 30 minutes by allowStreaming (R0 T2).
Recommendation: B, with the drain limit per capability in the plan, and C's cap as the upper bound for streams.
Before phase 3 stories and mocks: No. Needed before 3b.

**D-18. Unmapped requests.**
Consolidates R0 section 5.4 (unmapped to LEGACY) against R2 section 2.2.
- A. Route to LEGACY and count.
- B. Refuse with an error and count.
Evidence: after cutover a default to LEGACY serves the side that no longer holds the newest data (R0 section 5.4 and R2 section 2.2 both note the fall-through). The count is the only evidence of a bypass (R1 R1).
Recommendation: B. The design replaces the R0 rule.
Before phase 3 stories and mocks: Yes.

**D-19. Mode persistence.**
Consolidates R1 Q2.
- A. Event-sourced entity per capability, read on each request or from a short cache.
- B. Configuration file reloaded on change.
- C. In-memory set from the record on each restart.
Evidence: the reference resets on restart (R0 C2). Akka event-sourced entities give a journal (R0 section 2.3).
Recommendation: A. Confirm, since the evidence settles it.
Before phase 3 stories and mocks: Yes, to confirm.

**D-20. Evidence location and export.**
Consolidates R3 Q6.
- A. Router store only.
- B. Router store, exported to the customer's archive at each transition.
- C. Customer archive only.
Evidence: evidence must outlive the controller (I-2 section 2.4 in R3 Q6). Regulated retention may apply (R3 S21, unconfirmed).
Recommendation: B. Removal is blocked until export is acknowledged (F-29).
Before phase 3 stories and mocks: Yes, to confirm.

**D-21. Where the controller's state lives.**
Consolidates R3 Q4 (state part) and R0 section 7.4 Q1.
- A. Inside the Akka platform project as an Akka service.
- B. In the customer network as a process.
- C. State in the Akka service, executor in the customer network.
Evidence: R3 Q4 recommends C in the form the migration study names as a customer-run executor (OR5 section 4.2 option C).
Recommendation: C. Confirm.
Before phase 3 stories and mocks: Yes, to confirm.

**D-22. Reverse-sync conflict.**
Consolidates R2 Q-05.
- A. Last writer wins by timestamp.
- B. Per-conflict resolution rules.
- C. Refuse and stop.
Evidence: timestamps are not comparable across systems (R2 section 3.8). Resolution rules need before images (R2 section 3.8).
Recommendation: C. Confirm.
Before phase 3 stories and mocks: No. Needed before 3c.

**D-23. ID map location.**
Consolidates R2 Q-02.
- A. New-side entity's first event, with a view for reverse lookup.
- B. Router-owned table written in a separate step.
- C. Both.
Evidence: a second write outside the entity's transaction is the dual-write failure mode (R2 section 3.4). The view can be rebuilt (R0 S-18).
Recommendation: A, with an index check in reconciliation.
Before phase 3 stories and mocks: No. Needed before 3c.

**D-24. Capture ownership.**
Consolidates R2 Q-01.
- A. Router owns log readers per database.
- B. Router orchestrates customer-selected tools under the contract in section 3.1.
- C. Hybrid: customer tools on the legacy side. Router owns outbox, inbox and fence on the new side.
Evidence: log readers inherit version coupling (R2 section 3.3, IBM APARs). DBLog took a dedicated effort (R2 section 3.3).
Recommendation: C.
Before phase 3 stories and mocks: Yes for 3c. Needed before any capture.

**D-25. Zero-difference proof method.**
Consolidates R2 Q-04.
- A. Full comparison at the fence, sampled during sync.
- B. Continuous row validation with re-check.
- C. Checksum on the write path only.
- D. Sample only.
Evidence: sampling cannot prove zero (R2 section 3.5). Continuous validation suspends changing rows (R2 section 3.2). LedgerStore's checksum covers the write path only (R2 section 3.5).
Recommendation: A.
Before phase 3 stories and mocks: Yes for 3b and 3c.

**D-26. Event-sourced history import.**
Consolidates R2 Q-06.
- A. One snapshot event per entity, tagged with the rule version.
- B. Per-field events synthesised from legacy rows.
- C. Replay of a complete legacy audit log.
Evidence: CDC-derived events carry replication, not intent (R2 section 3.10).
Recommendation: A for every entity. C only where the customer certifies the audit log as complete. B not used.
Before phase 3 stories and mocks: No. Needed before any event-sourced target.

**D-27. Reverse projection from an event-sourced new side.**
Consolidates R2 Q-07.
- A. Replay events into the legacy side in order.
- B. Project current state per entity and write the legacy row.
Evidence: the legacy side holds rows (R2 section 3.11).
Recommendation: B, with the list of entities whose intermediate events were not carried over (DR-20).
Before phase 3 stories and mocks: No.

**D-28. Reverse-sync cursor location.**
Consolidates R2 Q-08.
- A. Workflow state, one per capability.
- B. Consumer offset read from the journal.
- C. Router table written with the apply.
Evidence: the Workflow's persisted transition is already the transaction the router uses (R0 section 2.3). Consumer replay semantics are stated only as at-least-once (R2 section 3.4).
Recommendation: A. Confirm.
Before phase 3 stories and mocks: No.

**D-29. Backfill method.**
Consolidates R2 Q-09.
- A. Chunked copy with watermarks, written by the router.
- B. Copy under a freeze, then sync the difference.
- C. Vendor copy job, capture from its start position.
Evidence: DBLog's watermark mechanics were not read beyond the abstract (R2 section 2.1 and section 7).
Recommendation: C under D-24. The router writes no chunked copy in the first release.
Before phase 3 stories and mocks: No.

**D-30. Measurement before any time figure.**
Consolidates R1 Q10, R1 Q14, R2 Q-10 and R0 T4.
- A. Publish figures from benchmarks.
- B. Measure on the target workload, per capability, before the first shadow, and store the figure.
- C. Keep "not yet measured" until a value exists.
Evidence: no source gives a measured route change time, mirror latency or reverse-sync rate (R1 section 2.7; R2 Q-10; R0 T4). DES section 4.3 says "in seconds" with no measurement.
Recommendation: B, with C shown on every screen until the value exists. Replace the DES section 4.3 wording (section 7).
Before phase 3 stories and mocks: Yes.

**D-31. Source label for router readings.**
Consolidates R0 section 7.4 Q3 and DES decision 10.
- A. "Measured by the Akka platform".
- B. A sixth label: "Measured by the migration router".
Evidence: the router is a separate product with its own lifecycle (Tyler, 2026-12-10). A reader can check the label only if the label names the source.
Recommendation: B.
Before phase 3 stories and mocks: Yes. Changes the phase 2 mock labels too.

**D-32. Platform weighted and mirrored route rules.**
Consolidates R0 section 7.4 Q4.
- A. Keep the request to Akka for weights and mirrors (M-30, M-31).
- B. Drop the request.
- C. Keep it for other uses, and mark it superseded for migration traffic.
Evidence: the router covers migration traffic. The platform rules would be a second traffic path.
Recommendation: C.
Before phase 3 stories and mocks: No.

**D-33. Deployment timing.**
Consolidates R0 section 7.4 Q5 and R1 R18.
- A. At the approved migration start, before any shadow.
- B. At the first shadow of any capability.
- C. At the edge switch.
Evidence: the router must exist before any stage beyond Not started (R1 R18). Tyler's decision: provisioned when a migration starts (PLAN.md). P1-12 deferral must say whether a router is deployed (R0 section 6.1).
Recommendation: A.
Before phase 3 stories and mocks: Yes, for the phase 1 amendment in section 7.

**D-34. Action carrier.**
Consolidates R0 section 7.4 Q6 and OR5 section 4.2.
- A. `akka specify ship` steps only.
- B. Direct calls from Specify only.
- C. Router API, called by Specify after a dry run. `ship stage` (BL M-45) calls the same API.
Evidence: ship runs declared steps after a dry run (R0 C8). Specify does not call customer systems (OR5 section 4.2 option B rejected).
Recommendation: C.
Before phase 3 stories and mocks: Yes.

**D-35. Product line.**
Consolidates R0 section 7.4 Q10.
- A. A Specify item.
- B. An Akka platform capability.
- C. A separate product with its own roadmap, deployed in the platform's infrastructure.
Evidence: the router has its own IP and lifecycle (Tyler, 2026-12-10). The naming rules in the house voice apply to the solutions (house-voice skill, product naming).
Recommendation: C, with the naming in mocks and copy decided before any mock states the product name.
Before phase 3 stories and mocks: Yes.

**D-36. Risk-scored checkpoints.**
Consolidates R3 section 14 item 2 and the green-lane approval idea in the brief. The Uber article is a read source for the pattern (Adam Huda, LinkedIn, 2026-12-09, read 2026-12-10).
- A. Fixed approvals per action class.
- B. Risk score sets the approvals per forward action. The two-person rule and the drill cannot be lowered.
- C. Risk score advisory only, shown to the approver.
Evidence: the Uber article describes a green lane that scores each change's risk from blast radius, team rules and whether earlier loops are green. Low-risk, high-confidence changes go through, and a person still reviews everything else. The article expects several checkpoints, some by people and some by agents. It gives no figures. Specify ships no default weights (OR5 section 4.4).
Recommendation: A now, with the score shown as advisory (C) in 3b. Adopt B only after the score's inputs are measured.
Before phase 3 stories and mocks: Yes if B is chosen. Otherwise No.

**D-37. Edge switch: customer attestation or router read-back.**
Consolidates R0 section 7.4 Q11.
- A. Customer attestation with expiry (DES decision 10).
- B. Router read-back that its own requests arrive, plus customer attestation for the DNS and load balancer change.
Evidence: a read-back shows what the router receives. It does not show the edge configuration (R0 section 6.1).
Recommendation: B. The stage changes only on the read-back (OR5 section 4.2 step 3).
Before phase 3 stories and mocks: Yes.

**D-38. Single-writer enforcement.**
Consolidates R3 Q3.
- A. Lease in the controller's store.
- B. Fencing token on each write, checked by the receiving side.
- C. Both.
Evidence: a lease alone does not protect against a paused holder (R3 section 7.3, Kleppmann).
Recommendation: C.
Before phase 3 stories and mocks: No. Needed before 3c.

**D-39. Router upgrades during a migration.**
Consolidates R3 Q7 and R3 section 8.3.
- A. Pin until retirement.
- B. Upgrade at any time.
- C. Upgrade only when no action is Executing, Unknown or Held, with the version recorded per transition.
Evidence: no source covers upgrades of a stateful controller (R3 section 8.3).
Recommendation: C, with A as the default.
Before phase 3 stories and mocks: No.

**D-40. Freeze windows and stops.**
Consolidates R3 Q8.
- A. Freezes stop every action.
- B. Freezes stop advances only.
Evidence: Builders' Library blocks new deployments and not recovery (R3 section 6.4).
Recommendation: B.
Before phase 3 stories and mocks: No.

**D-41. Drill interval.**
Consolidates R0 E9, BL M-18, R5 proposal.
- A. 90 days, reset by any router change.
- B. A value chosen in the plan.
Evidence: 90 days is a proposal (R0 E9). The drill record carries versions (R0 L9).
Recommendation: A as default, editable in the plan.
Before phase 3 stories and mocks: No.

**D-42. Router removal condition.**
Consolidates R0 L7 and BL M-73.
- A. Zero calls to the old endpoint for a stated period.
- B. Removal when the customer retires the old side.
Evidence: last-caller evidence from three sources (R0 L6). The period is a plan parameter (BL M-73).
Recommendation: A, with the three sources and the period written at provisioning.
Before phase 3 stories and mocks: No. Needed before Later.

**D-43. Operator of the router and of the executor.**
Consolidates R0 section 7.4 Q1 (operator part).
- A. Platform team operates the router. Customer operations operates the executor.
- B. Platform team operates both.
- C. Customer operates both.
Evidence: the writer is customer-owned (section 3.4).
Recommendation: A.
Before phase 3 stories and mocks: Yes.

**D-44. Kafka and queue scope.**
Consolidates R1 Q8 and Q9.
- A. Out of the first release.
- B. In, with idempotent consumers.
Evidence: no Kafka behaviour is verified (R1 section 2.6, snippet only).
Recommendation: A.
Before phase 3 stories and mocks: No.

**D-45. Stage names.**
Consolidates R0 section 5.1 (naming) and DES section 3.1.
- A. "New system" in the console and CUTOVER in the router.
- B. CUTOVER everywhere.
Evidence: DES uses "New system" (DES section 3.1). The study uses CUTOVER (R0 section 5.1).
Recommendation: A.
Before phase 3 stories and mocks: Yes.

**D-46. Writes during a failed drain.**
Consolidates T-10 and F-02, a decision the design makes explicit.
- A. Fence refuses writes on both sides after ROLLBACK_FAILED. Callers see errors until a person acts.
- B. Fence refuses writes only on the old side. The new side keeps serving, and the case is recorded.
Evidence: option B lets the two sides diverge with the replay partial (R0 limit 1; R2 section 3.13). Option A has a cost: writes stop for the capability.
Recommendation: A. The cost is named in the screen text.
Before phase 3 stories and mocks: Yes.

Count of decisions: 46. Five of them change the product's shape most: D-01 (topology), D-02 (writer and fence), D-03 (failure rule), D-04 (protocols), D-05 (phase 2 sequencing).

---

## 7. Amendments to phase 1 and phase 2

Each amendment states the current text, the reason, and the proposed replacement. Tyler approves each one before it is applied to `../2026-12-migration-observability/`. The amendments are proposals, and none has been applied.

**A-01. DES decision 7 (approved 2026-12-08).**
Current: "The first release shows state only. The console starts, advances, rolls back and retires nothing, and has no buttons for these."
Reason: phase 3 adds named router actions (OR5 O10; R0 section 6.2). Phases 1 and 2 keep the rule.
Proposed: "Phases 1 and 2 show state only. Phase 3 adds named capability actions, each carried out by the migration router, each listed with its guards and its approval in the phase 3 design. A control appears only when its action exists for that capability."

**A-02. DES section 6, "Rules out".**
Current: "A button in the first release: it shows state only."
Proposed: "A button in phases 1 and 2. Phase 3 adds a button for each named action, shown only to holders of its role and only after its guards are built."

**A-03. DES section 4.1, Plan.**
Current: "There is no start button in the first release."
Proposed: "There is no start button in phases 1 and 2. Phase 3 adds the start action for a capability, which the router carries out after its guards pass (design section 2.4, T-01)."

**A-04. DES section 4.3, rollback paragraph.**
Current: "A rollback returns callers to the old system in seconds. 1,204 writes made on the new system replay to the old core first, about 4 minutes."
Reason: no source measures route change time or replay rate (R0 T4; R2 Q-10). The mock figures are unmeasured (ST section 4, Q10).
Proposed: "Rollback time: not yet measured. Writes made on the new system replay to the old system before the return, and the replay rate is not yet measured. The figure appears when the drill on a copy records it."

**A-05. DES section 4.2, top of the first screen.**
Current: "The decision is made outside Specify; Specify shows the new stage when it is recorded."
Proposed: keep for phases 1 and 2. For phase 3, a decision made in Specify shows the approval request and the router's result, with the approver's name and the time. The sentence "made outside Specify" applies only to customer decisions.

**A-06. DES section 5, data inputs.**
Current: "Traffic share from the platform (G9)" is missing.
Proposed: "Traffic share, read from the migration router for each capability the router carries. Where the router does not carry the capability, the share reads 'Not measured: the router does not carry this capability's traffic.'"
Reason: the platform has no weighted route (R0 T1; ST section 4, Q3).

**A-07. DES decision 10, source labels.**
Current: five labels.
Proposed: a sixth label, "Measured by the migration router", with its age. Pending D-31.

**A-08. DES section 3.1, stages.**
Current: the "Retired" stage hides the study's CALLER_DRAIN and READ_ONLY (R0 section 5.1).
Proposed: under Retired, show two sub-steps named "Old side read-only" and "Old side archived". Each is a customer attestation (design section 2.2).

**A-09. ST P2-06 text.**
Current: "Not measured: traffic does not reach Akka first for this capability".
Proposed: "Not measured: the migration router does not carry this capability's traffic." Pending D-05 and D-01.

**A-10. ST P2-13 and P2-15.**
Current: P2-13 names rollback text "in seconds" in its mock; P2-15 names the retirement window with a router-independent source.
Proposed: P2-13 shows "time not yet measured" (A-04). P2-15 names the source as "last request per old route, from the migration router" once D-05 chooses option 2 or 3.

**A-11. ST P1-01 fact list.**
Current: "The agent runs the migration probes Discover lacks (old side mirrors traffic, change capture enabled, log retention)."
Reason: the mirror fact asks whether the old side can mirror. The router is the mirror in path for HTTP (D-13), so the fact asks whether the router can carry the capability's routes.
Proposed: "(router can carry the capability's HTTP routes, change capture enabled, log retention covers the agreed outage)."

**A-12. ST P1-12, deferral.**
Current: "Returning to the Plan station later runs the step against the system as built."
Proposed: add "A deferral states whether the migration router is deployed. Deployment happens when the migration's start is approved (D-33). A deferral before that approval has no router."

**A-13. ST P1-15, rollback text.**
Current: "how long it takes".
Proposed: add "The time reads 'not yet measured' until the drill on a copy records a value (A-04)."

**A-14. Decision on "the migration service never writes".**
Current (R0 S5, R7 S7-03): "The migration service never writes to the old system."
Proposed: "Specify never writes to the old system. The migration router directs the customer-operated executor, which writes to the old system only for fence grants, reverse-sync replay and approved probes, under the customer's grant (design section 1.2)."
Reason: the router becomes a writer (R0 section 8, "Migration service and writes").

**A-15. OR5 section 4.1 and 4.2, facade precondition.**
Current: "The precondition is a facade."
Proposed: "The precondition is the migration router in the request path for the capability. Its absence leaves the stop, the hold and the share step as customer requests only."

**A-16. SJ section 8.1, placement.**
Current: options A (same project) and B (separate project) for a service the customer's project hosts.
Proposed: superseded by D-01 and D-35. The router is platform infrastructure with its own IP and lifecycle.

**A-17. BL M-100 "eleven limits".**
Current: "eleven limits" (R0 section 8).
Proposed: "nine limits, as listed in R5 section 2.2".

**A-18. BL M-19 wording.**
Current: "A second distinct approver for any rollback that moves authority from a system that has accepted writes."
Proposed (pending D-07): "Two distinct approvers, neither the requester, for any fenced rollback and any cutover."

**A-19. BL M-30 and M-31 scope.**
Current: Next and Later, for ingress weights and mirrors.
Proposed: mark "superseded for migration traffic by the migration router (D-32)".

**A-20. ST P2-22 wording.**
Current: "Fenced" is a data-track state.
Proposed: keep. Add that the fence is set by the router and read back, and that CDC states stay customer readings (design section 4.1).

---

## 8. Phase 3 release plan

The original phase 3 plan has six sub-phases, 3a to 3f (OR5 section 4.1). Ruling D-06 sets three releases: 3a hold and stop, 3b forward, 3c fenced rollback. Mapping: old 3a and 3b become 3a; old 3c and 3d become 3b; old 3e and 3e live become 3c; old 3f is later. Each sub-phase names its guards in design section 2 and its open decisions in section 6.

| Sub-phase | Content | Router actions enabled | Depends on | Decisions to settle first |
|---|---|---|---|---|
| 3a Hold and stop: router core and hold | Provision the router at migration start (D-33). Capability entity with persisted mode, fence, epoch and hold. Transition log with export (F-29). Read API (R0 M-33). Hold and resume. Stale-reading and freeze holds (T-13, T-14). Lock (T-17). Unmapped refusal and count (D-18). Topology per capability (D-01). | T-13, T-14, T-17. Stop actions by CLI and endpoint (D-09). | Platform deployment, identity (D-08), evidence export (D-20) | D-01, D-03, D-05, D-08, D-09, D-18, D-19, D-20, D-21, D-33, D-35, D-37, D-43 |
| 3a Hold and stop: route without new-side writes | Route the capability's HTTP to the router. Stop back to old (T-06) for capabilities with no new-side writes. Drill on a copy (BL M-78). Route-change time measured (D-30). Edge read-back (D-37). Automatic T-06 only if D-10 accepts it. | T-06, drill record | 3a router core, customer edge switch, drill environment | D-10, D-30, D-37 |
| 3b Forward: shadow | Shadow dispatch with shadow flag (R0 S7). Outbound suppression with count (BL M-81). Diff store and classes (BL M-82). Parity record (BL M-42). Shadow load cap, shed first (R1 R15). Request-level comparison with the rule-set version (BL M-52). | T-01 | 3a, adapter suppression for each outbound effect | D-13, D-14, D-16, D-07 (one approver for T-01) |
| 3b Forward: canary and cutover | Sticky cohort or conversation assignment (D-12). Share in the router, not in Akka (R0 section 4.2). Session pin and drain (D-17). Analysis loop with minimum count and no-pass on missing data (BL M-14, M-46). Parity bound (BL M-41). One action in flight (R3-04). Cutover as a fence (section 2.5, T-07). Data cutover gate (BL M-47). | T-03, T-04, T-07 | 3b shadow, comparison method (D-25), data track (BL M-02) | D-07, D-11 (for the scope note), D-12, D-15, D-17, D-25, D-36 (advisory) |
| 3c Fenced rollback: with writes, on a copy first | Fence sequence (section 2.5) on a copy. Grant revoke with read-back (D-02). Barrier (R2 DR-11). Reverse-sync workflow with cursor (D-28). ID map (D-23). Full comparison at the fence (D-25). Two approvals (D-07). ROLLBACK_FAILED holds writes (D-46). Drill passes three runs on the copy before any live use. | T-08, T-09, T-10, T-11, T-12 | 3b, executor, grant model, reverse-sync backlog (BL M-36) | D-02, D-07, D-22, D-23, D-24, D-38, D-46 |
| 3c Fenced rollback: live | Live fenced rollback. Only after the copy drill passes, and only for capabilities with a current drill record (D-41). | T-08 on live data | 3c copy drill | D-11 |
| Later: retirement and removal | Retirement requests and attestation (Specify). Last-caller evidence from three sources (R0 L6). Export and verification. Router removal once the condition holds (D-42). | Removal (customer approval) | All capabilities retired | D-42 |

Order rule. 3a precedes everything; within 3a, the router core precedes the route. 3b needs 3a; within 3b, shadow precedes canary and cutover. 3c needs 3b; within 3c, the copy drill precedes the live path. Retirement and removal follow the last capability's retirement.

Changes against OR5 section 4.1. OR5 placed fenced rollback last (3e). The router keeps that order as 3c, and it splits fenced rollback into a copy drill and a live path. OR5 placed hold first, and the router keeps it first. OR5 assumed a facade (OR5 section 4.1), and the router is that facade, so 3a needs no separate facade project.

Specify changes per sub-phase. 3a adds the hold, resume and stop controls and the stage record's router reading. 3b adds the shadow, share and cutover controls. 3c adds the fence control, with two approvals. The retirement request comes later. Each control appears only after its sub-phase ships (A-01).

Stories and mocks. Phase 3 stories are written after the decisions marked "before phase 3 stories and mocks" in section 6 are settled. The stories for 3a can be written first, since their decisions are settled earlier in the list.

---
