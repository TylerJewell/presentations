# Migration scenarios

Confidential. Internal to Akka. Not for publication.

Date: 2026-12-12. Each scenario uses the concepts in `concepts.md` (cited by section number, for example "fence, 5.6") and is drawn as a timeline in the scenarios section of `concepts.html`. Console labels in quotation marks are proposals. Times and figures that no source measures read "not yet measured" (design amendment A-04).

People are roles (concepts.md, introduction). Sub-phases follow the D-06 ruling: 3a hold and stop, 3b forward, 3c fenced rollback.

---

## S1. A bank moves payment posting off its core system

**People.** Migration lead at the bank. Transition owner. Core operations (customer operations for the core system). Risk officer.

**Starting situation.** The bank's loan-servicing idea has a migration plan with seven capabilities. Payment posting is first: the core's payment-posting HTTP routes and its payment tables. Topology is router first (3.7). Failure rule is "decide by stage", the default the agent proposed; the availability target is 99.95 percent, stated by the lead (3.12). The strategy is backfill plus change capture, live shadow comparison for 14 days at 99.9 percent parity, fenced drain with reverse sync for rollback, and 30 days read-only before archive (1.5).

**Steps.**

1. **Plan approved.** The lead approves the migration step in the Plan station. The router is provisioned for this migration (3.2). The console shows every capability at "Not started".
2. **Preparation.** Core operations run the capture tool, which passes the capture contract (5.1), and install the executor with the grants the plan lists (5.5). The router reads its own grant read-back and the capture lag through direct integration (3.11). Core operations make the edge switch for payment posting (3.8). The router's reach probe confirms requests arrive. The readiness checks turn green, each with its age (2.4).
3. **Shadow.** The lead selects "Send for approval: start shadow". The transition owner approves. The router checks each guard, sets SHADOW, and reads it back (6.5). The console shows "Shadow · parity 0 of 14 days".
4. **Parity window.** Over 14 days the router compares 412,000 requests. 31 mismatches are rounding in a fee field; the lead records them as ignored with a reason, an owner and an expiry (2.6). The suppression count stays at zero (4.2).
5. **Canary steps.** The lead requests 5 percent of branches as a cohort (4.5). The transition owner approves. The router re-checks guards at approval and moves the share. The lead repeats for 25, 50 and 100 percent over three weeks, each a checkpoint (4.4). Reverse sync is armed once the new side serves writes (5.4).
6. **Cutover.** At 100 percent the lead requests "Promote to new system". Two approvers approve (P-01). The router runs the fence sequence forward: fence, revoke the old side's write grant through the executor, barrier, catch-up, comparison with zero differences, flip (5.6, 5.9). The console shows "New system".
7. **Evidence.** Each step wrote one transition record, exported to the bank's archive (7.1, 7.2). The risk officer reads the cutover record: approvers, guards with ages, epoch 1 to 2, comparison count zero.

**How it ends.** Payment posting is on the new system. The old core keeps its payment tables, read-only for payment posting, warm for rollback. The next capability starts.

---

## S2. A fault during the first canary is held and stopped

**People.** Migration lead. On-call owner. Transition owner.

**Starting situation.** Escrow statements has passed shadow and moved to 5 percent of accounts. Escrow statements is read-only on the new side: the new system has served no writes. The plan's automatic rollback setting is off (P-02).

**Steps.**

1. **Breach.** Forty minutes into the canary, the new side's error rate on the statement route rises above the plan's threshold at 5 percent.
2. **Automatic hold.** The router holds the capability (6.2, 6.9). Traffic stays where it was. The console's Migration tab shows "Escrow statements · Holding · Error rate 2.1% above 0.5% limit at 5% · held 09:42 by the router". The Needs you menu has the same row.
3. **Lead looks.** The lead opens the capability tray. The tray shows the error trend, the requests that failed, and "Stop available: no new-side writes served. No approval needed."
4. **Stop.** The lead selects "Stop: return callers to the old system", types the reason "Statement template error on accounts with two escrow lines", and confirms. The router checks that no new-side writes were served (6.4), sets LEGACY, and reads it back. The console shows "Escrow statements · Rolled back · now Shadow" after the lead chooses to keep shadow running.
5. **During a console outage.** Had Specify been unavailable, the on-call owner could have run the same stop with the CLI against the router's endpoint, with the same token check (AD-01).
6. **Fix and resume.** The team fixes the template. Shadow parity runs again for its window. The lead requests 5 percent again; the transition owner approves.

**How it ends.** No caller saw the faulty statements beyond the 5 percent for 40 minutes, the stop needed no second person, and the transition log holds the hold, the stop, the reason and the readings.

---

## S3. A fenced rollback after the new side has accepted writes

**People.** Rollback owner. Two approvers. Core operations. Migration lead.

**Starting situation.** Payment posting has been on the new system for nine days (S1). The new system has accepted 18,400 payment writes. A defect in interest accrual is found that the bank decides to fix on the old core. A drill of the fenced rollback on a copy passed 20 days ago (2.7).

**Steps.**

1. **Request.** The rollback owner selects "Roll back: new-side writes exist". The console shows the preview: "18,400 writes made on the new system replay to the old core before callers return. Writes are refused on both sides while this runs. Time: not yet measured on this workload; drill on a copy: 6 min 40 s." It names two required approvers.
2. **Approvals.** Two approvers, neither the rollback owner nor each other, approve in Specify. The router checks the three subjects differ (6.7).
3. **Fence.** The router persists its intent, raises the epoch from 2 to 3, and sets the fence. The new service refuses writes. Callers on payment posting get a retryable error with the plan's message.
4. **Revoke and barrier.** On a rollback the source of authority is the new side. The executor confirms it holds the old side's write grant revoked from cutover, and the router waits at the barrier for writes in flight to finish. It records the drain mark (5.8).
5. **Replay.** The reverse-sync workflow replays the remaining backlog through the executor, each write keyed and tagged (5.4). The console shows "Replaying: 18,400 of 18,400 · 0 parked".
6. **Comparison.** The router compares every payment entity on both sides at the drain mark. Zero differences (5.9).
7. **Flip.** The executor restores the old application's write grant and reads it back. The router sets LEGACY, clears the fence, and reads back the route. Callers return to the old core.
8. **Alternative ending.** Had three records been parked, the fence would have stayed set in ROLLBACK_FAILED, with writes refused on both sides, and the console would say so and page the two approvers (P-03).

**How it ends.** Payment posting is back on the old core with every new-side write present. The transition record holds both approvals, epochs 2 and 3, the replay count, the comparison result and the drill used.

---

## S4. An old system on a protocol Specify has never seen

**People.** Migration lead. Old-system owner at a hospital. Core operations. Transition owner.

**Starting situation.** A hospital's scheduling system takes bookings over a binary RPC on a raw TCP port. No adapter exists for it (3.9). The first release of the router carries HTTP only.

**Steps.**

1. **Discover finds it.** Discover reports routes on port 9435 with an unknown framing. The Plan station agent says: "The scheduling system speaks a protocol with no adapter. I can write one from a recorded sample. The router cannot carry these routes until an adapter is approved."
2. **Sample.** Core operations grant a read of recorded traffic from a test copy. Specify records 20,000 messages.
3. **Adapter written.** Specify writes the adapter: framing, a decoder that names each operation and its patient key, a write classifier, a comparison normaliser, a handshake probe and a shadow suppression rule (3.10).
4. **Verification.** Specify runs the adapter on the sample and shows the counts: "20,000 framed · 19,994 operations named · 6 unknown operations · 4,120 writes classified · normaliser rule v1". The 6 unknown operations are listed with their bytes.
5. **Questions.** The lead asks the old-system owner what the six operations are. The owner attests they are a maintenance call that no caller uses. The agent adds them to the route map as refused (4.1).
6. **Approval.** The lead approves the adapter. It is pinned to this migration with its version, and the router loads it.
7. **From here.** The capability moves as in S1, with the adapter in the traffic plane. Every comparison names the normaliser version.

**How it ends.** The hospital's booking capability can be shadowed and moved. The adapter is part of the migration's evidence. What the product promises about a written adapter is P-08; whether the router can open raw TCP is part of AD-20.

---

## S5. An edge-first customer whose edge cannot change

**People.** Migration lead at an insurer. Network operations at the insurer. Transition owner.

**Starting situation.** The insurer's API gateway fronts the old policy system and is under a vendor contract that rules out moving its entry point. Topology for every capability is edge first (3.7).

**Steps.**

1. **Plan.** The agent records "Topology: edge first. Reason: the customer's gateway fronts the old system and cannot change." It explains that a router failure sends callers wherever the gateway's own fallback goes, and proposes "decide by stage" with the gateway's fallback as the bypass (3.12).
2. **Edge rule.** Network operations add a rule to the gateway that sends the claims-intake prefix to the router's platform endpoint, and attest the change. The router's reach probe confirms requests arrive (3.8). The stage changes only after the read-back.
3. **Bypass count.** The router compares its request count with the old system's request log, read through direct integration (3.11). Traffic that reaches the old system without passing the router is shown as "Bypass: 0.4% of requests reach the old system directly" until network operations find a second gateway rule.
4. **Fence relies on the grant.** At cutover the router's own refusal covers only the traffic it carries. The executor's grant revoke covers the bypass (5.6). The console shows both layers and which one covers the bypass.
5. **Steps proceed** as in S1.

**How it ends.** Claims intake moves while the insurer's gateway stays where it is. The topology, the bypass count and both fence layers are in the record.

---

## S6. A release batches several ideas across test, staging and production

**People.** Release manager. Migration leads for three ideas. Approvers for production.

**Starting situation.** "January go-live" batches six ideas, three of which carry migrations. Its strategy names the path Test, Staging, Production, a cut-off of ideas that reach Conform by 11 January, and a change freeze from 23 December to 2 January (1.7, 1.8, 1.9).

**Steps.**

1. **Test.** Each idea ships to Test. The three migrations run their capabilities through shadow and canary in the test environment, each with its own router for that environment (AD-23).
2. **Staging.** The release moves to Staging when the Test checks pass. The release's checks include "rollback rehearsed in staging": each migrating capability runs its drill there (2.7).
3. **Freeze.** On 23 December the freeze begins. The router refuses a canary advance in production for one idea and records the refusal (6.9). A hold set during the freeze by a lead is allowed.
4. **Go or no-go.** On 18 January the release page shows one row per idea: five "Ready", one "Blocked · capture lag above limit · owner Core operations". The release manager removes that idea from the release; it joins the next release.
5. **Production.** In production each migration's capabilities move under their own plans. The release's go-live is the window in which their forward steps are allowed.

**How it ends.** Five ideas go live in the window. The release's record shows each environment's checks with their ages and the idea that left.

---

## S7. Decommissioning the old system and removing the router

**People.** Migration lead. Core operations. Platform team. Risk officer.

**Starting situation.** All seven capabilities have been on the new system for at least 30 days. The removal condition written at provisioning is "zero calls to the old endpoints for 30 days, from three sources" (7.3, 7.5).

**Steps.**

1. **Last callers.** The console shows each old route with its last request from three sources: the router, the old system's log read through direct integration, and the network logs core operations export. One batch job still calls the old fee route monthly. The team moves it, and the 30-day window starts again for that route.
2. **Retirement.** For each capability the lead requests retirement. Core operations make the old tables read-only and attest "Old side read-only"; 30 days later they archive and attest "Old side archived" (7.4).
3. **Export verified.** The router verifies that every transition record is in the bank's archive and reads back a sample against the checksum manifest (7.2).
4. **Removal.** The lead requests removal, the customer approves, and the platform team removes the router and its state. The executor's grants are withdrawn by core operations. The removal record goes to the archive.
5. **After.** The risk officer reads the whole migration from the archive. The console shows the migration as "Complete" with links to the archived evidence.

**How it ends.** The old system is decommissioned, the router no longer exists, and the evidence remains in the bank's archive.
