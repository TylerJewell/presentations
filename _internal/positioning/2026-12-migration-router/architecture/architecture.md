# Migration router: conceptual architecture

The migration router is Akka infrastructure that exists for one migration. It runs in the Akka platform domain, carries each migrating capability's traffic and data between the old and new systems, admits or refuses each step, and records every decision. This page is confidential and internal to Akka.

## Architecture

![Main diagram](architecture.svg)

Inputs enter on the left and outputs leave on the right. The router is provisioned when the migration starts and removed at decommission. Writes to the old system pass only through the customer-run executor, and the fence is the revoked write permission read back (D-02). Router first is the default topology, and the customer's edge comes first where it cannot change (D-01). The planner chooses each capability's failure rule and availability target (D-03).

### Rulings the architecture follows

- D-01. Router first by default; the customer's edge first where it cannot change; recorded per capability.
- D-02. A customer-run executor writes to the old system; revoking write permission with read-back is the required fence; the router proxy is a second layer.
- D-03. The planner chooses the failure rule per capability and states the availability target.
- D-04. Protocols are extensible through adapters; Specify can add one for a system it has not seen; the first release carries HTTP.
- D-05. The router integrates directly into the old system for its readings.
- D-06. Phase 3 ships in order: 3a hold and stop, 3b forward, 3c fenced rollback.

## Capabilities

The map lists 49 capabilities: 17 in 3a, 12 in 3b, 9 in 3c and 11 later concepts.

### Traffic

| Capability | Release | What it does |
|---|---|---|
| Routing by capability | 3a hold and stop | The router maps each request on a migrating route to its capability and sends it to the side that the capability's mode names. |
| Topology per capability | 3a hold and stop | Each capability records whether the router is its entry point or the customer's edge sends its routes to the router, and the router reads back that traffic arrives. |
| Unmapped request refusal | 3a hold and stop | A request whose key maps to no capability is refused with an error and counted for that capability's window. |
| Stop back to the old system | 3a hold and stop | A stop sends a capability that has no new-side writes back to the old system without a second approval. |
| Health and failure rule enforcement | 3a hold and stop | When the router cannot serve a request, it applies the failure rule the planner chose for that capability. |
| Shadow | 3b forward | The router sends a flagged copy of a request to the side that is not primary and discards that response. |
| Mirror | 3b forward | The router copies traffic to the new system at the edge or in its own path, as AD-11 decides. |
| Outbound effect suppression | 3b forward | A shadow request's outbound effects, such as payments or messages, are held and counted instead of sent. |
| Shadow load cap | 3b forward | Shadow traffic is shed first when the new system or the router nears its limit. |
| Percentage split | 3b forward | The router sends a stated share of a capability's requests to the new system. |
| Cohort split | 3b forward | The router assigns callers, tenants or conversations to the canary cohort and keeps that assignment sticky. |
| Session pinning and drain | 3b forward | A session stays on one side until it ends or is drained at a stated mark. |
| Idempotency across the switch | 3b forward | A retried request carries its key across a change of side, so it is applied once. |

### Protocol adapters

| Capability | Release | What it does |
|---|---|---|
| HTTP adapter | 3a hold and stop | HTTP and JSON APIs are router-native, with shadow, split and fence on that path. |
| Protocol adapter contract | later concept | An adapter states framing, operation name and key, write classification, comparison normaliser, handshake probe and shadow suppression. |
| Adapter generation by Specify | later concept | Specify writes an adapter for a protocol it has not seen, from traffic recorded under the customer's grant. |
| Adapter verification | later concept | A written adapter passes counted tests on its sample and a shadow period on its own before a capability uses it. |

### Data

| Capability | Release | What it does |
|---|---|---|
| Change data capture | 3b forward | A customer-run tool reads the old database log and sends ordered changes, and the router checks each source against the capture contract. |
| Router-read capture | later concept | The router reads the old database log itself instead of relying on a customer tool. |
| Backfill | later concept | Existing records are loaded into the new system before capture takes over, by a method AD-13 decides. |
| ID mapping | 3c fenced rollback | The old key is written into the new entity's first event, and a view gives the reverse lookup. |
| Reverse sync | 3c fenced rollback | A workflow per capability replays new-side changes into the old system in order and holds its cursor. |
| Reverse-sync conflict handling | 3c fenced rollback | A replayed write that conflicts with the old system's row is parked and reported under the rule AD-15 decides. |
| Customer-run executor | 3c fenced rollback | A signed program in the customer network applies replay and grant changes and is the only writer to the old system. |
| Fences and read-back | 3c fenced rollback | Revoking write permission on the migrating tables and reading the grant back is the required fence; the router proxy refuses writes as a second layer. |
| Epoch and single writer | 3c fenced rollback | Each fence raises the epoch, and the executor refuses any instruction with a lower epoch. |
| Barrier and drain mark | 3c fenced rollback | Writes admitted before the fence finish or are rejected within a timeout before the comparison runs. |
| Comparison at the fence | 3c fenced rollback | A full comparison of the two sides at the fence must report zero differences before the mode flips. |
| Event-sourced import and reverse projection | later concept | An event-sourced new system imports history and projects its events back to old rows by the method AD-17 decides. |

### Control

| Capability | Release | What it does |
|---|---|---|
| Lifecycle provisioning | 3a hold and stop | The router is provisioned when the migration's start is approved and exists only for that migration. |
| Hold and resume | 3a hold and stop | A hold stops every action on a capability until a named person resumes it. |
| Stale-reading and freeze holds | 3a hold and stop | A reading older than its limit, or a freeze window, raises a hold automatically. |
| One action at a time | 3a hold and stop | The controller locks a capability while an action runs, so actions never overlap. |
| Read API for Specify | 3a hold and stop | Specify reads mode, fence, hold, counters and backlog through the router's API and holds no old-system credential. |
| Direct readings of the old system | 3a hold and stop | The router reads request counts, lag, grant state and table counts from the old system under a read-only grant. |
| Advance with approvals | 3b forward | A share increase or cutover proceeds only when its guards pass with current readings and its approvers have signed. |
| Automatic triggers | 3b forward | A breach of a limit the customer set holds the capability or stops it back to the old system. |
| Fenced rollback | 3c fenced rollback | A capability with new-side writes returns to the old system through the fence sequence, after two approvals. |
| Risk-scored checkpoints | later concept | Checkpoints that need more approvers are placed where the plan scores the risk higher. |
| Router upgrades during a migration | later concept | A change to the router during a migration follows a rule AD-05 decides and resets the drill record. |
| Routers per environment | later concept | Each environment of a release has its own router, and a non-production router is the drill environment. |
| Removal at decommission | later concept | The router is removed once every capability is retired and its evidence export is verified. |

### Evidence

| Capability | Release | What it does |
|---|---|---|
| Transition log | 3a hold and stop | Every transition is recorded with its actor, approvers, readings and their ages, and its epoch. |
| Evidence export | 3a hold and stop | Each record goes to the customer's archive when it is written, with a checksum manifest. |
| Alerts | 3a hold and stop | Holds, refusals and breaches are sent to the migration lead and shown in Specify. |
| Availability measurement | 3a hold and stop | The router measures its availability on each migrating route against the target the planner stated. |
| Drills | 3a hold and stop | Stop drills run from 3a, and fenced rollback drills pass three times on a copy before live use. |
| Parity comparison | 3b forward | The diff store classifies each shadow comparison and the parity record states the result against its bound. |
| Last-caller evidence | later concept | Retirement rests on evidence from three sources that no caller still uses the old route. |

## Flows

### A request during canary

The route map finds the capability, the cohort map sends the request to its primary side, and a shadow copy feeds parity. This is 3b.

### A fenced rollback

The rollback reuses the cutover fence sequence in the reverse direction. The executor performs both writes to the old system. This is 3c.

### Adding an adapter for an unknown protocol

Specify writes the adapter, a person approves it, and the router loads it for one migration. This is a later concept.

## Open for R&D

These architectural decisions shape the router and are written for the engineers who will own them in `concepts/decisions-rd.md`.

- `AD-01` Identity, the stop path and hold authority.
- `AD-02` Where capability state and the reverse-sync cursor persist.
- `AD-03` How the single writer is enforced.
- `AD-09` Traffic assignment, read-your-writes and session drain.
- `AD-10` Idempotency across the switch.
- `AD-11` Shadow in the path or as a tap, and outbound effects.
- `AD-12` Platform weighted and mirrored routes.
- `AD-13` Capture and backfill ownership.
- `AD-16` The zero-difference proof method.
- `AD-18` Fenced rollback scope: capability or cohort.
- `AD-19` Evidence export and the removal condition.
- `AD-20` The protocol adapter contract and how Specify writes one.
- `AD-21` Which component reads the old system, and under which grant.
- `AD-22` Which failure rules each topology allows.
- `AD-23` One router per environment or one per migration.
- `AD-24` Executor distribution and trust.
