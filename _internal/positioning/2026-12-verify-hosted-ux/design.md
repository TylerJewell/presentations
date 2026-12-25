# Akka Verify on the Akka platform: design recommendation for the user experience

Date: 2026-12-10. Status: recommendation for Tyler. Mocks and the review epic come after this file, and both build from its screen list (section 8).

## Sources and conventions

Sources are cited by file and section. Short names used below:

- **PLAN**: `_internal/positioning/2026-12-verify-hosted-ux/PLAN.md`. Decisions D1 to D4 are binding.
- **INV**: `research/1-verify-ux-inventory.md`, the feature list (section 1), mocks (section 2), local-only markers (section 3), identity today (section 4), gaps (section 5).
- **MECH**: `research/2-hosted-mechanics.md`, the hosted Optimize precedent (section 1), auth and identity (section 2), local fakes and asks (section 3), environments (section 4), local and hosted together (section 5), akka-verify today (section 6).
- **VSP**: `ai-console/docs/plans/hosted-services/verify-services-plan.md`, cited by section. Section 2 is the fake table, section 4 the services, section 6 the order, section 7 D1 to D5.
- **DEL**: `ai-console/docs/plans/hosted-services/delineation.md`, cited by section. The "Answers (Tyler, 2026-11-26)" block at its end is cited as DEL Answers.
- **DEC**: `ai-console/docs/plans/programs/decisions.md`, cited by section and by its gap labels (G1 to G13 and the use cases).
- **BP**: `ai-console/docs/plans/programs/build-plan.md`.
- **MIG**: `_internal/positioning/2026-12-migration-observability/design.md`, the console design rules (section 2, rules 4, 6 and 10; section 4.0a).

Statements marked **Inference** are conclusions drawn from cited facts. Every other statement is a fact from a source.

The existing Verify mocks are hand-written HTML (INV section 2). The mock standard (memory `feedback_mock_standard`) requires full local console pages with pink labels. The screen list in section 8 therefore names each existing mock id as the content source, and the mock itself is rebuilt in the console shell.

---

## Summary

The recommendation rests on the decisions below. The last column says whether a source already settles the decision or whether it waits for Tyler (section 9).

| # | Decision | Recommendation | Basis | Status |
|---|---|---|---|---|
| 1 | Hosted Verify reaches the user through two consoles | The local console reaches hosted Verify through the CLI relay with the CLI login. The cloud console calls the Verify route with the signed-in user's token. | DEL Answers, open question 10; MECH 1.1, 1.5 | Stated in DEL. Writes from the local console to a hosted program: open (D1). |
| 2 | Hosted Verify and Programs are three or four services | `programs`, `controls`, `evidence`, `oversight`, plus `corpus` (PR #4). Each area keeps its route. | VSP section 4 and D1 | Decided (VSP D1 to D4) |
| 3 | Every record carries a real identity | The token's `sub` is stored on every record. Program roles are matched to `sub`. Display names wait on a lookup. | MECH 2.2, 2.5, 2.6 | Open for the display name (D2) |
| 4 | Local and hosted records are told apart | A local record keeps its Rehearsal chip. A hosted record shows its environment and no Rehearsal chip. | MECH 3.1, 5.3; INV section 3 | Open for the label design (D3) |
| 5 | Local programs move to hosted with their rehearsal history | Local bundles come along as read-only history marked Rehearsal. The hosted line starts at its own v1. The folder stays readable with no writes. | DEL Answers, open question 2; VSP section 6 step 8; DEL section 6 step 5 | Stated in DEL. The move is a later release. |
| 6 | Oversight is a service of this suite | `oversight` is built in akka-verify. Notifications and cross-service halts wait on platform asks. | DEL Answers, open question 4; VSP section 4.4 | Stated in DEL |
| 7 | Agents act under the person's token | An agent writes with the person's login, and each write names the tool that made it. The field needs a contract change. | MECH 2.2; DEL Answers, open question 8 | Open (D4) |
| 8 | Hosted states use the console's existing vocabulary | Verify reads an environment through the eight states that the environment menu already shows. A 503 is "could not reach", and a 403 is "no access". Neither is shown as empty. | MECH 1.3, 2.4 | Recommended here; environment naming open (D5) |
| 9 | A person with a local and a hosted program sees which program a page reads | Every page names its program and its source. Program id is the key. | MECH 5.2; INV section 5 | Open (D6) |

Two facts shape the whole design. Hosted Verify needs a token that the local console does not hold, so every local read and write goes through the CLI. Every hosted record names a token resource, not a person, so the console needs a display-name source that no document defines yet.

---

## 1. Where each person works

### 1.1 Recommendation

Each person works in the surface that matches the work they do. The local console holds the work that needs the Akka Specify agent on the person's machine. The cloud console holds the work that needs no local install. Both consoles can read hosted records. Both use the same page modules, as DEL Answers, open question 10 states for the cloud console.

| Person | Works in | Why | Calls |
|---|---|---|---|
| Program owner (risk officer) | Both. Local for Assess, Find, Author and the Specify drafting steps. Cloud for reading the program, its cycles and triggers. | Author and Assemble drafts are written in the local console with Akka Specify (DEC "Decisions for the first build"; DEL Answers, open question 8). | `/api/verify/programs/*` via the CLI relay locally; `/v1/programs/*` directly from the cloud console. |
| Head of compliance (signer, holds, retention) | Both. Signing and holds from either surface. Implementation signature from either surface. | The head of compliance signs both signatures (DEC G6). The DEC G1 default separates the author from the signer, so this role is rarely the author. | `/v1/bundles/*`, `/v1/holds/*`, `/v1/exceptions/*`. |
| Control owner | Local console. | Implementation of a control is local work through Akka Specify (DEC "Agreed with Enno", every control gets an implementation; BP section "The shape of the work"). | `/v1/programs/*` for the control and its evidence. |
| Internal auditor (read-only) | Cloud console only. | The auditor has no install and no sign, approve, accept, hold or cycle commands (DEC "Internal auditor has a read-only role, hosted"). | `/v1/evidence/*`, `/v1/packs/*`, `/v1/bundles/*` (read). |
| Overseer (human reviewer) | Cloud console for the queue and decisions. Local console for a system's own human events. | Cross-service oversight is hosted (VSP section 4.4). A single-service event lives in the customer's service (DEL section 1 table, "Human events, standing decisions and halts inside one service"). | `/v1/oversight/*`. |
| Engineer (system owner) | Local console. | The system's tree, commits, ideas, implementation and the development pack are local (DEL section 3, "Local only"). | `/api/verify/*` through the relay. Code-change facts are reported at deploy (DEL Answers, open question 6). |
| Agent acting for a person | Runs on the person's machine, through the person's login. | See section 6. | The same routes as the person. |

### 1.2 Evidence

- The cloud console has no Verify route or page today (INV section 5e; MECH 1.5).
- Hosted Verify pages are served by the cloud console and call the Verify route with the signed-in user's token (DEL Answers, open question 10).
- The local console reaches hosted Optimize through `/api/optimize/` in the CLI relay, which holds the CLI login (MECH 1.1). The Verify relay (`/api/verify/`, `AKKA_VERIFY_URL`) does not exist yet (VSP section 5; VSP issue 07).

### 1.3 What this rules out

- A Verify page that runs only in the local console. Auditors and overseers have no local install, so the cloud console must carry the pages they use.
- A Verify page that runs only in the cloud console for the program owner. The owner's drafting depends on Akka Specify on the local machine (DEC).
- A second cloud-side copy of the local page modules. DEL Answers, open question 10 names one shared set of page modules.

### 1.4 Open point

The cloud console's first release scope is Decision D1 (section 9).

---

## 2. Connection and environment

### 2.1 Recommendation

Every Verify page shows two things in its header: the **program** it reads and the **source** of that program. The source is either "Local folder" or a named hosted environment. A person can always tell which one a page shows.

The environment menu gains a Verify row. The row uses the eight states the console already shows for Optimize (MECH 1.3, from `cliState.tsx` and `clicontext.go:49-69`), with the Verify names in the text.

| State | Shown as | Action |
|---|---|---|
| no-context | "akka CLI: none" | `akka auth login` |
| signed-out | context name, warning | `akka auth login --context <name>` |
| unreachable | "<context> · Unreachable" | Check again |
| no-project | "<context> names no project." | `akka config set project <name>` |
| refused | "Your account has no role in <project>." | Ask an owner of the project for any role |
| no-verify (new) | "No Verify answers in <project>'s routes." | Check again, or switch context |
| checking | "Looking for Akka Verify in <project>'s routes." | None |
| reachable | "Verify answers at <host>." | None |

The "no-verify" state is the one new state. It replaces "no-optimize" in the Verify row.

### 2.2 Unreachable and refused answers

- A 503 from the platform check (MECH 2.4: "A failure to reach the management API answers 503 with a retry time") shows as "Verify could not be reached. Last read <time>. Retry in <n> seconds." The page keeps its last content, labelled with the time it was read. It does not show an empty list or a healthy status.
- A 403 (MECH 2.4: a refused user) shows as "No access to <project>'s Verify" with the reason text from the service.
- A read that fails on a program page shows the same two states. The page never shows zero findings, zero overdue items or "compliant" when the read failed.

**Inference.** A user needs the two answers as different states, because the first one resolves by retrying and the second resolves by asking an owner for a role (MECH 7, fact 1).

### 2.3 Production mode

Production mode means the console mode, not an environment. The three console modes are demo, production and production-rd (MECH 4.1; `production-mode.md` section 0). In production mode, a Verify area that is not viable shows grayed, with its reason. The viability flags for Verify are in `viability.ts`:

- Programs: `programs-routes`, "no akka CLI release serves yet" (INV 5d; `viability.ts:17-25`).
- Findings, attestations, holds: `programs-evidence` (`viability.ts:28-35`).
- Controls and verdicts: "being reworked" (`viability.ts:37-50`, `157-188`).

**Recommendation.** The hosted release clears these flags area by area, as each service's CLI release lands. Demo mode keeps the fixtures (INV section 3, the demo person selector). Production mode never shows a demo person.

### 2.4 How a person switches

- The environment is chosen in the menu. It is kept per browser tab (MECH 4.1, `environment.tsx:1-10`).
- Programs pages do not read the environment today. They call `/api/verify/` directly (MECH 1.4, `programs/api.ts:14`). Under this design, every Verify page reads the chosen environment, and the program picker shows programs for that environment only.
- The CLI context decides the environment. The console does not hold a separate project chooser for Verify (MECH 1.2, the fact that the console project chooser is in memory only).

**Inference.** Two sources of the environment (the CLI context and the browser tab) can disagree. The design follows the Optimize precedent: the CLI context is the authority, and the tab reads it. This is the rule that the console follows for Optimize (MECH 1.2).

### 2.5 What this rules out

- A Verify page that shows an empty program list when the read failed.
- A "healthy" or "compliant" figure with no read time beside it. MIG rule 6 applies: unknown never shows as zero or healthy.
- A hosted environment named by a host name alone. The name has to match the CLI context (section 9, D5).

---

## 3. Identity and roles

### 3.1 Recommendation

Every write records the caller's token subject (`sub`) (VSP section 2 row 3 and section 4; MECH 2.5). Program roles sit on top of that subject (MECH 2.6). The display of a person is a separate step (D2).

Two access checks apply to every request, and the UI shows them as two states:

1. **Project access.** The platform checks whether the caller may enter the project (`service-auth`, MECH 2.2 to 2.4). The check answers 403 with a reason, or 503 with a retry time.
2. **Program role.** The service checks whether the caller holds the role the action needs (MECH 2.6; VSP section 7 D3 and open question 3 in DEL).

A person passes check 1 and fails check 2 in the common case. The page then shows the role the action needs and the person who holds it.

### 3.2 Roles

| Role | Source | Acts on |
|---|---|---|
| Owner (program owner) | DEC "Roles" and G10 | Programs, members, roles, cycles |
| Head of compliance | DEC G1 | Signing, holds, retention, exceptions |
| Signer | DEC G10 | Phase and bundle signatures |
| Control owner | DEC G10 | Controls, findings they own |
| Overseer | DEC G10 | Human decisions |
| Delegate | DEC G10 | Signs when the holder is absent. The record names the delegate as acting for the holder. |
| Internal auditor (read-only) | DEC "Internal auditor" | Reads everything, makes and downloads packs, writes nothing else |

Roles are data in the program, versioned with its setup (DEC "Decisions for the first build", "Roles"; MECH 2.6). Hosted, the role records match the token's `sub`.

### 3.3 Who acted

Every signature, decision, exception and hold shows:

- the person who acted, by display name where D2 resolves it, otherwise by the short subject form;
- the role they acted in;
- the time;
- whether a delegate acted for a holder (DEC G10);
- for a write made by an agent, the tool named on the record (D4).

The program home shows "Who signed what" (DEC G10, `home`). Each signature and decision links to its record. A hold names who placed it and who lifted it, with dates (DEC "Retention is shown and evidence can be held").

### 3.4 What a person without a role sees

- **No project access.** The page shows the reason text from the platform. The page shows no program names, because the program list itself is a read that the caller may not make.
- **Project access, no program role.** The program list shows the programs where the caller holds a role. A program where the caller holds no role does not appear. A person who opens a program by its link sees a panel with the role the page needs, the holder's display name (or short form), and the delegate. The panel offers no action.
- **Internal auditor.** The auditor sees all pages in read mode. The pages show no sign, approve, accept, hold, cycle or raise controls (DEC "Internal auditor").

**Inference.** The "no role" panel reveals role holders to a caller who holds no role. The design limits the panel to members of that program. Tyler's decision on this is in D2.

### 3.5 What changes from today

- Local today: the acting person is the CLI login, and the demo has a two-person selector (INV section 4; `cycle/demo.ts:72-75`). Phase signatures carry no identity check (MECH 3.1; `cycles.go:161-166`).
- Hosted: every record has a `sub`. The demo selector disappears in production mode.
- Local bundle signatures use an Ed25519 key on the machine (MECH 3.1; `signoff.go:100`). Hosted signing uses a platform-held key (explainability ask 13, status "Partly met", 2026-11-09; platform ask 6, "Deferred, unchanged", 2026-11-09). Section 10 lists the wait.

---

## 4. What changes per feature

Each feature below gives five things: what the user sees locally today, what the user sees hosted, what disappears, what is new, and what it waits on. The feature order follows INV section 1.

Items marked **Waiting** cannot ship to a date until the named ask closes (section 10).

### 4.1 Programs (INV 1a)

**Program list, start, open, forget, retire, remove.**
- Local today: a list of program folders. Start creates a folder. Remove deletes files (INV 1a; `programs/api.ts:350-385`).
- Hosted: the list is the programs the caller holds a role in. Start creates a hosted program. Remove has no equivalent. A hosted program is retired, not removed (DEC G12).
- Disappears: "forget" and "remove files" (folder operations).
- New: the source label on every row (section 2.1); the environment name.
- Waiting: none for the list. Identity display waits on D2.

**Setup wizard (scope, members, context, roles, review; activate).**
- Local: five steps (INV 1a, `SETUP_STEPS`). The mock has a sixth step, "questions", that the code does not list (INV section 5a).
- Hosted: the same steps, with the roles step matched to `sub`. Activation writes the setup version.
- New: the sixth step, questions, is in the mock and the code must add it (section 8, S-B). Recommendation: add it, since the mock carries it.
- Waiting: none.

**Program home.**
- Local: lifecycle, facts, members, cycles, bundles, triggers, evidence (INV 1a).
- Hosted: the same sections, read from `programs`, with "Open findings" and "Overdue attestations" read from `evidence` (DEC G10 and "Findings to closure").
- Disappears: none.
- New: a "Read" line naming the source and the read time; "Who signed what" with identities.
- Waiting: findings and attestations wait on `evidence` (VSP section 6 step 5).

**Members (add, move, withdraw a move, roll back, decommission, accept incoming).**
- Local: all write actions write the folder (INV 1a).
- Hosted: the same actions write `programs` (VSP section 4.3, "both owners" for moves). A move starts a cycle in the new program (DEC G11).
- Disappears: the folder write.
- New: "Moved; bundle from <old program> in force until the new one takes effect" (DEC G11). A move records both owners.
- Waiting: none for members. A move that spans two hosted programs needs both owners present (VSP section 4.3).

**Roles and role history.**
- Local: a file matched to the CLI login (MECH 3.1, `roles.go`).
- Hosted: role records matched to `sub`. The role history shows who held a role on a date (DEC G10).
- Disappears: the file-level role match.
- New: holder, delegate and the from-date on every row; "Internal auditor" as a role.
- Waiting: display names (D2). Identity provider roles wait on platform ask 2 (section 10).

**Cycles: start, six phases, abandon, phase sign and reopen.**
- Local: a folder-based cycle. Phase sign is gated by `reopenGate` (INV 1a, `CyclePage.tsx:82-94`).
- Hosted: `programs` runs the cycle as a workflow. A phase sign writes a signed record with the caller's `sub` (VSP section 2 row 3).
- Disappears: unsigned phase records (MECH 3.1).
- New: each phase shows its signer, its time and whether it was carried forward (DEC G9).
- Waiting: service auth (VSP issue 02, 2026-12-07).

**Risk survey and frozen answer sets (D2).**
- Local: answer sets written per member, with Assess screens (INV 1a, `AssessPages.tsx`).
- Hosted: `programs` takes over `SurveyEntity` and adds freezing and versions (VSP D2). A frozen answer set is read-only. A blank answer is recorded as Not answered (DEC G13).
- Disappears: the edit-in-place of a frozen set.
- New: a version number on each frozen set. "Not answered" on each blank. A set freezes in any state (DEC "Agreed with Enno", no required questions).
- Waiting: explainability asks 42 and 43 (the survey wording, DEC "Decisions on the mock" item 2; status not read in the sources).

**Corpus candidates (Find).**
- Local: candidates from the local corpus copy (INV 1a, `FindPages.tsx`).
- Hosted: candidates read a pinned corpus version from `corpus` (VSP D1, section 4.5).
- Disappears: local corpus copy as the source for Find.
- New: the corpus version and its digest on the Find screen (VSP section 4.5).
- Waiting: `corpus` (PR #4 service, VSP issue 08). The sources name no local counterpart for `corpus` (section 4.5 gap below).

**Custom controls (Author).**
- Local: a wizard, 14 screens in the mock (INV 1a, `author/*`).
- Hosted: `programs` stores the custom control. Akka Specify drafts the technical form on the person's machine (DEC "Decisions for the first build"; DEL Answers, open question 8).
- Disappears: none for the author.
- New: the identity of the author, and of the owner who confirms (`POST …/controls/:id/confirm`, INV 1a).
- Waiting: none.

**Assemble: corporate set adoption and bundle draft.**
- Local: a draft in the folder (INV 1a).
- Hosted: a draft in `programs`, which sends the complete draft to `controls` (VSP section 4.3, "Writes").
- New: "Mandated controls cannot be removed" (DEC "Decisions" item 4) shown on the draft. The corporate set is a `corpus` version (DEC G-series; VSP D1).
- Waiting: `corpus` and `controls`.

**Review: destinations, evidence sources, open items, exception proposal.**
- Local: destinations and evidence sources per control (INV 1a).
- Hosted: the same, written to `programs` and checked by `controls` at signing.
- New: "No evidence source" distinct from "No evidence" (DEC "Controls with no evidence path", G2).
- Waiting: none.

**Bundle signature (Sign).**
- Local: an Ed25519 signature on the machine. Every bundle marked Rehearsal (INV 1a; MECH 3.1).
- Hosted: a signature with the caller's identity, with the key held by the platform. Publication as OCI with cosign and an RFC 3161 timestamp (VSP section 4.1; DEL section 3).
- Disappears: the local key, the Rehearsal chip on hosted bundles (MECH 3.1).
- New: the platform signing identity; the signer's display name (D2).
- Waiting: **Waiting** on explainability ask 13 (partly met) and platform ask 6 (deferred).

**Implementation: pre-production evidence, implementation signature, withdraw.**
- Local: the implementation signature writes the bundle into `governance/signed/` (BP stage 3, "As built").
- Hosted: the implementation signature puts the bundle in force in `controls` (DEC G6). The bundle reads "Signed, being implemented" between the two signatures.
- New: the pre-production evidence list, imported from `evidence` (DEL Answers).
- Waiting: `evidence` imports (VSP section 4.3).

**Exceptions: proposed at implementation or in a cycle; accept or decline.**
- Local: exception records in the program (INV 1a; `late.go`).
- Hosted: `controls` holds the exception with reason, accepter (who is not the author), expiry and any compensating control (VSP section 4.1). The UI reads "Exception" until expiry, then "Expired" (DEC answer 4).
- New: an expiry date in the exception row.
- Waiting: the accepter rule needs `sub` comparison (service auth).

**Outputs: development pack, test pack, gateway configuration, third-party instructions, legal record; open a Specify idea from the development pack.**
- Local: files in the program folder, each marked Rehearsal (INV 1a; `outputs.go:79, 146`).
- Hosted: outputs are `controls` records. The gateway configuration is written as a `gateway-router` ruleset on the implementation signature (VSP section 2, row "Gateway configuration").
- Disappears: the JSON file as the gateway output (MECH 3.1). The user sees a ruleset the gateway loads.
- New: "Deployed ruleset" status with the gateway's read time.
- Waiting: akka-optimize `gateway-router` accepting rulesets from `controls` (VSP section 5). The development pack opens an Akka Specify idea in the local console (DEC "Decisions for the first build"); that path stays local.

**Triggers: code change, corpus update, moves, review date; start a cycle or record No change needed.**
- Local: triggers computed from the folder and the local corpus (INV 1a; DEC G7, G8).
- Hosted: `programs` holds the trigger. A code change is reported at deploy (DEL Answers, open question 6). A corpus update compares the bundle in force with the new corpus version (DEC G8).
- New: a code-change row names the system, what changed and the deployed version; the decision records the reviewer.
- Waiting: the deploy report (DEL Answers, open question 6; platform work, section 10).

**Drift and BOM import (system governance).**
- Local: reads the system's working tree (INV 1a; DEL section 3, "Local").
- Hosted: stays local (VSP section 1, "Stays local or retires").
- Disappears: nothing.
- New: nothing.
- Waiting: none.

### 4.2 Controls (INV 1b)

**Controls board (stages Adopt, Describe, Plan, Decide, Sign, In force).**
- Local: the per-system board (INV 1b).
- Hosted: retires when Programs replaces it (VSP section 1, "Stays local or retires"; DEC "Retiring Verify's preparation views"). Adopt, Describe, Plan and Decide retire. Sign and In force move to `controls`, and In force remains.
- Disappears: Adopt, Describe, Plan and Decide.
- New: the In force view reads from `controls` (section 8, S-K).
- Waiting: `controls` (VSP section 6 step 3).

**Risk survey: answers, confirm facts, BOM import.**
- Local: per system (INV 1b).
- Hosted: the survey definition stays with the corpus; answer sets are `programs` (VSP D2). The BOM import stays local.
- New: frozen answer sets on the In force view.
- Waiting: D2 is decided.

**Corpus browse and add controls from corpus; retire a chosen control.**
- Local: reads the local corpus (INV 1b, `policies/corpus.go`).
- Hosted: reads `corpus` (VSP D1). Corpus versions and digests are shown.
- Disappears: the local corpus copy as the source.
- New: the corpus version used on every control (`corpus.lock` equivalent).
- Waiting: `corpus` (VSP issue 08). The sources name no local answer for `corpus`. Section 4.5 flags this.

**Custom control add.**
- Hosted: a `programs` record (VSP section 4.1).
- Waiting: none beyond `programs`.

**In-force bundle, history, compare, roll forward.**
- Local: reads `governance/signed/` (INV 1b).
- Hosted: `controls` reads the bundle chain and the signing stream (VSP section 4.1).
- New: the signer's identity on each version.
- Waiting: platform ask 6 for the published form.

**Organization baseline: adopt.**
- Local: `baseline.go` reads a repository URL pinned by SHA-256 (VSP section 8 item 5).
- Hosted: the corporate set is a `corpus` version (DEL Answers, open question 7). The baseline is the same content.
- New: the corporate set version on the program.
- Waiting: `corpus`.

**Raise an example human event on a control.**
- Local: refused with 403 by the CLI (INV 1b; `human/writes.go:113-114`). The control is visible and does not work.
- Hosted: removed. A human event is raised by the system's service, not from the Controls board.
- Disappears: the button.
- Waiting: none.

### 4.3 Activity (INV 1c)

Traces, conversations, agents and replay are platform reads. They are the same features in both modes, with the source label on each.

**Traces.** Local: the console's trace store, and a "Simulate N traces" button (INV 1c; `TracesPage.tsx:730-733`). Hosted: deployed traces are read through the CLI (installation ask 7, "Partly met", 2026-11-09, which says the CLI reads no deployed traces).
- Disappears: "Simulate" in production mode.
- Waiting: installation ask 7 for deployed traces.

**Conversations and agents directory.** Derived from traces. Local: from the local trace store. Hosted: from the platform read. Both are computed, so neither has a store of ours (DEL section 3).

**Replay.** Local only in the sources read (INV section 5b). The replay screens carry no hosted change.

### 4.4 Human (INV 1d)

The queue, the event page, standing decisions, halts, officers, quality, flags and the summary all move to `oversight` (VSP section 4.4). Each decision is stamped with the acting person.

**Queue: Waiting and Answered.**
- Local: the local reviewer, kept in `reviewer.json`, with every write stamped `identityProvider: "akka-cli"` and `rehearsal: true` (INV section 4; MECH 3.1; `human/writes.go:29-33`).
- Hosted: `oversight` shows the queue as a view over each service's `/oversight/*` (VSP section 4.4). The decision carries the overseer's `sub`.
- Disappears: "akka-cli" as the identity; the Rehearsal chip on decisions in production.
- New: the owning service of each event.
- Waiting: akka/human has no release (VSP section 4.4, "It cannot ship before akka/human has a release").

**Event page and decision panel.**
- Local: the panel marks each vote Rehearsal (INV section 3; `DecisionPanel.tsx:277, 280, 1118-1121`).
- Hosted: the panel shows the caller's identity and the rule that let the caller decide (MECH 2.6; INV section 4, `WhoMayDecide`).
- Disappears: the Rehearsal chips on hosted events.
- Waiting: akka/human release.

**Standing decisions.** Local: revoke writes to a local service (INV 1d). Hosted: a standing decision lives in the owning service (DEL section 1, "Human events, standing decisions and single-service halts stay in the customer's service"). `oversight` shows it and forwards the revoke. Waiting: akka/human release.

**Halts.** Local: halts relay to the one service that owns them (INV 1d; `human/halts.go:172, 185`).
- Hosted: a halt across services waits on runtime ask 14, status "Open", 2026-11-09 (MECH 3.3).
- New: until ask 14 closes, the halt control names its scope as one service and disables the cross-service option.
- Waiting: **Waiting** on runtime ask 14.

**Officers and acting as.** Local: the acting person is the local reviewer. Hosted: the acting person is the caller. The "Acting as" menu disappears in hosted mode (INV section 3, `ActingAs.tsx:95`).

**Quality by reviewer and week.** Computed from decisions. Hosted: `oversight` reads each service's decisions. No store of ours beyond the figures.

**Feedback flag on a flow output.** Local: `POST /human/flags`. Hosted: the same contract, written to the owning service.

**Overview summary.** Local: figures from the local queue. Hosted: figures from `oversight`. Each figure shows its source and read time (MIG rule 6).

**Notifications and escalation.** Local: none (INV section 5a). Hosted: a "notified" record is not possible until platform ask 3 ships. The UI shows "Not delivered: no notification service yet" beside an escalated event.
- Waiting: **Waiting** on platform ask 3, "Open", 2026-11-09 (MECH 3.3).

### 4.5 Evidence (INV 1e)

**Verdicts: by control, by regulation, by bundle, all verdicts.**
- Local: reads `.akka/verdicts/<environment>/` (MECH 4.2). Production verdicts are not loaded (INV 1e; `verdicts.go:9`).
- Hosted: `evidence` holds verdicts per control and environment (VSP section 4.2). Production verdicts are read from the environment's governance ledger.
- New: "Not yet read" for an environment whose ledger the caller has not read. "Read from <environment> ledger · <age>" on every verdict.
- Disappears: the unkeyed checksum "seal" (MECH 3.1, `verdicts.go:18-23`). A verdict refers to its ledger record by environment, record id and hash.
- Waiting: **Waiting** on installation ask 7 ("Partly met", 2026-11-09) for a deployed ledger read, and runtime-sdk ask 40 (no status recorded, MECH 3.3).

**Verdict load from a run or a file.** Local: a component that is not mounted (INV 1e). Hosted: removed. Imports from CI wait on platform ask 8 (INV section 1e "Testing"; VSP section 4.2).

**Compliance: status at a moment, timeline, control history.**
- Local: computed from the bundle chain and verdicts; writes nothing (INV 1e; DEL section 2).
- Hosted: `evidence` owns the compliance view and its daily history (VSP section 4.2).
- New: "Rehearsal: what the answer would be if v<n> were the official bundle" text is removed from hosted pages (INV section 3). Hosted answers name the bundle in force and its signer.
- Waiting: `controls` and `evidence`.

**Online evaluations and monitors.** Local: built for evaluations; monitors marked missing (INV 1e). Hosted: `ledger` (platform, DEL section 1 table). Monitors remain missing until the platform ships them.

**Findings: list, open, detail, start, close, assign, link an idea.**
- Local: files in the program folder (INV 1e; VSP section 2).
- Hosted: `evidence` owns findings (VSP section 4.2). A finding names its control, owner role, due date and state. Closing names who closed it and the closing evidence (DEC "Findings to closure").
- New: findings on the control's row and on the program home, dated against the as-of date (DEC G-series, "Findings to closure").
- Waiting: `evidence` (VSP section 6 step 5). A finding that needs code opens a linked idea, which stays local (DEL Answers, open question 11 excludes runs and the record from hosting, and the idea itself is local).

**Third-party attestations: list, receive, document, schedule.**
- Local: documents are files (MECH 3.1; `evidence.go`).
- Hosted: a document is stored in object storage and fetched by reference (MECH 3.1).
- New: "Expiring" and "Expired" against the customer's expiry, and an expired attestation leaves its controls at No evidence (DEC "Third-party attestations").
- Waiting: `evidence` and object storage.

**Legal holds and retention.**
- Local: advisory. "Advisory locally" chip with a tooltip (INV section 3; `HoldPages.tsx:46-51`).
- Hosted: enforced. A held record cannot be deleted or expired (MECH 3.1; DEC "Retention is shown and evidence can be held").
- New: "Enforced: this hold blocks deletion and expiry of <what>" on every hold. The hold screen names the records it blocks.
- Disappears: the advisory chip and the "nothing here deletes or keeps them" text (INV section 3).
- Waiting: `evidence` and the ledger write (runtime-sdk ask 40).

**Evidence packs: list, make, detail, files; Packs view.**
- Local: a "Rehearsal" pack chip (INV section 3; `PackPages.tsx:61-66`).
- Hosted: `evidence` runs `PackWorkflow` (VSP section 4.2). Each pack shows its bundle in force on each date, its verdicts and records, signers, exceptions, reviews and the file fingerprint (DEC "A dated evidence pack").
- Disappears: the Rehearsal chip on hosted packs.
- Waiting: `evidence`.

**Committee report.** Local: no implementation (INV section 5a). Hosted: new in `programs` (VSP section 4.3). Mock only today.
- Waiting: `programs`.

### 4.6 Cross-cutting features

**Now (changes).** Local: reads bundle signings from `controls` (DEL section 2). Hosted: the signing stream from `controls` (VSP section 4.2 "Writes"). The same page, one source label.
- Waiting: `controls`.

**Ideas, Specify, Testing, skills, engine, Ask.** Local only (VSP section 1). No change.

---

## 5. Local and hosted together

### 5.1 A person with a local program and a hosted program

Both may exist for one system. Each program has its own id. A page that reads a system's program names the program in its header and shows its source (section 2.1).

**Recommendation.** The program picker lists programs by name, with the source beside each name. A system that is a member of two programs shows both, and the picker never picks one silently.

**Inference.** The sources do not say which set a page shows by default (MECH 5.2). This is decision D6.

### 5.2 Moving a local program to hosted

Moving is a later release (DEL section 6 step 4; DEL Answers; VSP section 6 step 8).

**Recommendation for the move screen.** A four-screen sequence:

1. Check. The move reads the folder and shows what the hosted program will hold: context, members, roles, answer sets, candidates, custom controls (DEL section 6 step 4). It states the open items.
2. Import. The import writes the hosted program. It shows each record's count.
3. History. Local bundles appear as read-only history, marked Rehearsal (DEL Answers, open question 2). The hosted line starts at its own v1 (DEL Answers; VSP section 6 step 4). The first hosted bundle is a full signing.
4. Result. The program's source changes to the hosted environment, and the folder is read-only (DEL section 6 step 5).

**What happens to the folder.** It stays readable. The console reads the hosted program for that program and offers no writes to the folder (DEL section 6 step 5; DEL lines 321-323). The 2026-11-26 ruling supplies this text.

**Conflict in the research, now closed.** MECH 5.1 reports that issue 18 and delineation open question 2 disagreed. DEL Answers, open question 2 states the answer: rehearsal bundles come along as read-only history, and the hosted line starts at v1. This design follows the answer.

### 5.3 What each page shows for a moved program

- The header names the hosted environment and the move date.
- Bundles before the move show Rehearsal and read-only.
- A bundle signed after the move shows the platform signature and no Rehearsal chip.
- The folder path is shown in the header's "Folder (read-only)" line, so the owner can find the files.

---

## 6. Agents

### 6.1 Recommendation

An agent that acts for a person uses that person's login, through the same relay or cloud route as the person (MECH 2.2, the token's subject). The agent holds no separate identity in the first release.

Each write names the tool that made it. A record carries two fields:

- `sub`: the person whose token made the call.
- `acted_by`: the tool name and version, for example the Akka Specify agent or the coding agent (D4).

The record display shows "Signed by <person>, drafted with <tool>" where a tool drafted the content.

### 6.2 Why

- DEL Answers, open question 8: the first version has no hosted authoring agent. All AI work runs locally through Akka Specify on the person's machine.
- The `engine` and the skills runner are local (DEL section 3, "Local only").
- The token subject names the person. An agent that holds its own identity would need a platform permission the sources do not define (MECH 2.1, "Platform permission catalogue: not in the repository").

**Inference.** The `acted_by` field is a contract change for `controls`, `programs` and `evidence`. The sources do not define it. D4 asks Tyler to accept it.

### 6.3 Reads and writes

- An agent reads hosted Verify through the CLI relay, as the person does (section 1).
- An agent writes only the drafts the person's Specify run produces (DEC "Decisions for the first build": Implementation is local).
- An agent never signs, decides, accepts an exception or places a hold. Those actions need the person's own action in the console. This follows DEC G1 (the author is not the signer), and the decision rule rests on that.

**Inference.** The rule "an agent never signs" is a design rule. The sources do not state it. It follows from DEC G1 and from the signer rules in DEC "Signing" (each lock names its signer rule as data).

---

## 7. User stories

Stories are grouped by person. Each acceptance criterion states what the screen shows. The screen ID refers to section 8, and "L" is the local console, "C" is the cloud console.

### 7.1 Program owner (risk officer)

**US-01.** As a program owner, I open the programs list and see only the programs where I hold a role, so that I work only on programs I answer for.
- AC1: The list shows the source and the read time on each row.
- AC2: A program I hold no role in does not appear.
- AC3: If the read fails, the list shows "could not be reached" with the last read time, and no rows.
- Screen: S-A1 (L, C). Service: `programs` (`GET /v1/programs`).

**US-02.** As a program owner, I start a program and set its context, jurisdictions and signer rules, so that every later step has the rules it needs.
- AC1: The program shows "Setting up" until activation.
- AC2: The signer rules are data: each lock names its role and number of signers (DEC "Signing").
- Screen: S-B1 to S-B6 (L, C). Service: `programs`.

**US-03.** As a program owner, I assign a holder and a delegate to each role, with a from-date, so that the record answers who held a role on a date.
- AC1: Each role row shows holder, delegate and from-date (DEC G10).
- AC2: Changing a holder creates a new version of the roles.
- Screen: S-B4, S-C4 (L, C). Service: `programs` (`/v1/roles`).

**US-04.** As a program owner, I run an assessment in the risk survey and freeze the answers in any state, so that the answers are on record when I stop.
- AC1: Freezing does not require a full answer set (DEC "Agreed with Enno").
- AC2: Each blank answer is recorded as Not answered (DEC G13).
- AC3: The frozen set has a version number.
- Screen: S-E1 to S-E7 (L). Service: `programs` (`/v1/cycles/*/answers`).

**US-05.** As a program owner, I find the regulations that apply to the program, and I give a reason for each requirement left out, so that the record shows why each requirement is covered or left out.
- AC1: Each applying requirement shows the covering control or the reason left out (DEC G5).
- AC2: The corpus version used appears on the screen.
- Screen: S-F1 to S-F7 (L). Service: `programs` reads `corpus`.

**US-06.** As a program owner, I write a custom control in risk language, so that a control states a promise the corpus does not cover.
- AC1: The control has an author and, after confirmation, an owner who is not the author.
- AC2: Akka Specify drafts the technical form on my machine (DEL Answers, open question 8).
- Screen: S-G1 to S-G14 (L). Service: `programs` (`/v1/cycles/*/controls`).

**US-07.** As a program owner, I see which controls have no evidence source, so that I know what Verify cannot measure before I sign.
- AC1: The control reads "No evidence source", distinct from "No evidence" (DEC G2).
- AC2: The count of affected controls matches the review screen.
- Screen: S-I2 (L). Service: `programs`.

**US-08.** As a program owner, I open a cycle when a trigger fires, and I record "No change needed" with a reason when the trigger changes nothing, so that the periodic review is on record.
- AC1: Each trigger row names its source and read time (DEC G7, G8).
- AC2: "No change needed" needs a reason, a reviewer and a date.
- Screen: S-D1 to S-D6 (L, C). Service: `programs` (`/v1/triggers`).

**US-09.** As a program owner, I move a system to another program, so that its bundle line goes with it.
- AC1: The system reads "Moved; bundle from <old program> in force until the new one takes effect" (DEC G11).
- AC2: The move starts a cycle in the new program.
- AC3: Both program owners' names appear on the move record (VSP section 4.3).
- Screen: S-B2, S-C2 (L, C). Service: `programs`.

**US-10.** As a program owner, I retire a program only when no members remain, so that a retired program keeps its record.
- AC1: Retire lists each remaining member with Move and Mark decommissioned (DEC G12).
- AC2: The retired program keeps its bundles and the retirement date.
- Screen: S-A2, S-A3 (L, C). Service: `programs`.

**US-11.** As a program owner, I move my local program to hosted, so that its record is held by services and not by my folder.
- AC1: The move screen states the open items before the import (section 5.2).
- AC2: Local bundles appear as read-only history marked Rehearsal (DEL Answers, open question 2).
- AC3: The folder reads as read-only after the move.
- Screen: S-N1 (L). Service: `programs` (import); later release.

### 7.2 Head of compliance (signer)

**US-12.** As a head of compliance, I sign the bundle when it is complete, so that the bundle and every output it releases carry my signature.
- AC1: The signature names the bundle version and each output it releases (DEC "Signing outputs", "One signature").
- AC2: The signer is a person whose role the program names (DEC G10). A signer who holds no role is refused with the role the screen needs.
- AC3: The bundle reads "Signed, being implemented" until the implementation signature (DEC G6).
- Screen: S-J1, S-J2 (L, C). Service: `controls` (`/v1/bundles/*/sign`).

**US-13.** As a head of compliance, I sign the implementation, so that the bundle takes effect and Verify measures it from that date.
- AC1: The implementation screen lists each control's pre-production evidence and its source.
- AC2: The controls with no evidence source are listed apart and do not block the signature (DEC G6 follow-up).
- AC3: The record shows the effective date as the signing date (DEC answer 2).
- Screen: S-J5, S-J6 (L, C). Service: `controls`.

**US-14.** As a head of compliance, I accept an exception that the author did not write, so that one person cannot accept an exception for their own work.
- AC1: The accepter field refuses the exception author (DEC answer 4).
- AC2: The exception shows its expiry and any compensating control.
- Screen: S-J3 (L, C). Service: `controls` (`/v1/exceptions`).

**US-15.** As a head of compliance, I place a legal hold on a system's or a control's records, so that the records survive their retention period.
- AC1: The hold screen names the records it blocks, and says "Enforced".
- AC2: Only the head of compliance lifts a hold, and the lift records the date and the person.
- Screen: S-K15, S-K16 (C, L). Service: `evidence` (`/v1/holds`).

**US-16.** As a head of compliance, I withdraw a bundle that is being implemented, so that the previous bundle stays in force.
- AC1: A withdrawal needs a reason.
- AC2: The previous bundle reads "In force" again, with its own signature record.
- Screen: S-J4 (L, C). Service: `controls` (`/withdraw`).

### 7.3 Control owner

**US-17.** As a control owner, I record the implementation of a control and link it to its evidence, so that Verify can read the control.
- AC1: The control shows the evidence paths that carry its evidence (DEC G2).
- AC2: A control with no path reads "No evidence source".
- Screen: S-I1, S-I2 (L). Service: `programs`.

**US-18.** As a control owner, I see the findings on my controls, so that I know what is open against them and who owns each.
- AC1: Each finding shows its owner role, due date, state and the closing evidence.
- AC2: A finding past its due date reads "Overdue" against the due date the customer set (DEC "Findings to closure").
- Screen: S-K7 to S-K9 (L, C). Service: `evidence` (`/v1/findings`).

**US-19.** As a control owner, I see the third-party attestations for my controls, so that I know which ones expire.
- AC1: Each attestation shows its vendor, scope, controls and expiry.
- AC2: An expired attestation leaves its controls at "No evidence" (DEC "Third-party attestations").
- Screen: S-K10 to S-K12 (L, C). Service: `evidence` (`/v1/attestations`).

### 7.4 Internal auditor

**US-20.** As an internal auditor, I read every program, bundle, verdict and pack without changing any of them, so that my review does not alter the record.
- AC1: No page shows a sign, approve, accept, hold, cycle or raise control (DEC "Internal auditor").
- AC2: Each page carries a "Read-only for auditor" line.
- AC3: The record shows when audit access was granted and by whom (DEC "Internal auditor").
- Screen: S-C1 to S-C8 (C). Service: `programs`, `controls`, `evidence` (read).

**US-21.** As an internal auditor, I make and download an evidence pack for a period, so that the auditor's files carry a fingerprint.
- AC1: The pack lists the bundle in force on each date, the verdicts, the signers and the exceptions (DEC "A dated evidence pack").
- AC2: The last screen shows the files and the fingerprint.
- Screen: S-K17 to S-K19 (C). Service: `evidence` (`PackWorkflow`).

**US-22.** As an internal auditor, I read a production verdict for an environment, so that I see the evidence the production runtime produced.
- AC1: The verdict reads "Read from <environment> ledger · <age>".
- AC2: An environment whose ledger was not read reads "Not yet read", never zero.
- Screen: S-K4 (C). Service: `evidence` (ledger read).

### 7.5 Overseer (human reviewer)

**US-23.** As an overseer, I decide a waiting event, so that the decision is on record under my name.
- AC1: The decision carries my `sub` and my role (MECH 2.5).
- AC2: The panel shows why I may decide, or why I may not (INV section 4, `WhoMayDecide`).
- Screen: S-H2, S-H3 (C, L). Service: `oversight`.

**US-24.** As an overseer, I see a halt that spans services, so that I know its state.
- AC1: Until runtime ask 14 closes, the halt control names one service and offers no cross-service scope (section 4.4).
- AC2: A halt reads its state from the owning service and shows the read time.
- Screen: S-H4 (C). Service: `oversight`. Waiting on runtime ask 14.

**US-25.** As an overseer, I see the decisions I made and their quality over time, so that I can check my own consistency.
- AC1: The quality figures carry a source and a read time (MIG rule 6).
- Screen: S-H6 (C). Service: `oversight`.

### 7.6 Engineer (system owner)

**US-26.** As an engineer, I see whether Verify answers for my project, so that I know whether a read failed or the project has no program.
- AC1: The environment row shows one of the eight states (section 2.1).
- AC2: A program with no answer reads "Verify could not be reached", not empty.
- Screen: S-0A (L). Service: `/api/verify/` via the relay.

**US-27.** As an engineer, I see the code change that the deployed system reports, so that I know which change a control must cover.
- AC1: The row names the system, what changed (tools, endpoints, agents, prompts) and the deployed version (DEL Answers, open question 6).
- AC2: The row offers "Start a cycle" or "No change needed".
- Screen: S-D1 (L). Service: `programs` (trigger).

**US-28.** As an engineer, I open the development pack and start one Specify idea for each member system, so that the implementation is built and tested on my machine.
- AC1: The pack names the system and the bundle version.
- AC2: The idea opens in my local Specify (DEL Answers; DEC "Decisions for the first build").
- Screen: S-J7 (L). Service: `controls` (outputs) and local Specify.

**US-29.** As an engineer, I see that my local folder is read-only after a move, so that I do not edit a record the service holds.
- AC1: The folder header reads "Folder (read-only)" (DEL section 6 step 5).
- AC2: No write action appears on folder pages.
- Screen: S-N2 (L).

### 7.7 Shared stories

**US-30.** As any person, I see whether a page's figure was read now or long ago, so that I do not rely on an old figure.
- AC1: Every figure shows "Read from <source> · <age>" (MIG rule 6, section 4.0a).
- AC2: A figure older than its maximum age reads "Stale".
- Screen: all screens (L, C).

**US-31.** As any person without a role, I see which role a page needs and who holds it, so that I know whom to ask.
- AC1: The panel names the role and its holder (section 3.4).
- AC2: The panel shows no action.
- Screen: S-0B (L, C).

**US-32.** As any person, I see who acted on a record, so that I know whose decision it was.
- AC1: Every signature, decision, exception and hold shows the person, the role, the time and any delegate (section 3.3).
- AC2: A record drafted with a tool names the tool (D4).
- Screen: S-J8, S-K14 (L, C).

**US-33.** As any person in Production mode, I see only the features that the release supports, so that I am not shown a control that does not work.
- AC1: A non-viable area shows grayed with its reason (MECH 4.1).
- AC2: No demo person or demo button appears (section 2.3).
- Screen: S-0C (L).

**US-34.** As any person, I see when Verify cannot be reached, with the reason, so that I can act on the failure.
- AC1: The page shows the reason and the retry time (section 2.2).
- AC2: The page keeps its last content with its read time.
- Screen: S-0A, S-0D (L, C).

**US-35.** As any person with a local and a hosted program for one system, I see which program a page reads, so that I do not mix the two records.
- AC1: The header names the program and its source (section 5.1).
- AC2: The program picker never selects a program without the person's choice.
- Screen: S-0E (L, C).

---

## 8. Screen list for the mocks

### 8.1 Scope and method

- Every screen is either a local console page (L) or a cloud console page (C). Where a screen is both, it is listed once as (L, C).
- Each screen names the existing mock or console page it updates (INV section 2 and section 1). New screens name none.
- Each mock is a full console page, captured from the running console and edited, with pink labels (memory `feedback_mock_standard`). The existing hand-written mocks become the content source only.
- Pink labels are written as "Name: what it does for the person." Each is under about 25 words.
- Where a part is shared by every Verify page, the label appears once in section 8.2, not on every screen.

### 8.2 Shared parts (every Verify page, L and C)

| Part | Pink label |
|---|---|
| Source line in the header | "Source line: the program's source and read time, for example Hosted in the Acme environment, read 4 minutes ago." |
| Environment row | "Environment row: the Verify state for this project, with the one action that clears it." |
| Read failure banner | "Read failure: the reason, the retry time and the last content read, shown in place of an empty list." |
| No-role panel | "No-role panel: the role this page needs, its holder and delegate, and no action." |
| Read-only banner (auditor, moved folder) | "Read-only banner: why this page takes no writes for this person." |
| Actor line on a record | "Actor line: the person who acted, their role, the time, and any tool that drafted the record." |

### 8.3 Programs (L, C)

| ID | Screen | Mock id (INV 1a) | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-A1 | Programs list | `programs` | Source column: "Source: where each program is held, so the owner sees which rows are local." Role filter: "Role filter: shows the programs where I hold a role." | `programs` |
| S-A2 | Retire a program | `program/retire` | Members still in the program: "Remaining members: each with Move and Mark decommissioned, the only way to retire." | `programs` |
| S-A3 | Retire ready | `program/retire-ready` | Retirement record: "Retirement record: the date, the last bundle and who retired the program." | `programs` |
| S-A4 | Start a program (L) | `programs` (Start) | None beyond the source line. | `programs` |
| S-0A | Environment and unreachable state (L, C) | New | Verify state: "Verify state: the environment's reachability, with the action that clears it." | `/api/verify/` (L); `/v1/*` (C) |
| S-0B | No-role page (L, C) | New | Role needed: "Role needed: the role this page requires and the person who holds it." | `programs` (`/v1/roles`) |
| S-0C | Production mode notice (L) | `viability.ts` states | Grayed area: "Grayed area: a Verify area not yet supported in this mode, with its reason." | none |
| S-0D | Access refused (L, C) | New | Access reason: "Access reason: the reason the platform gave for refusing project access." | service-auth |
| S-0E | Program picker (L, C) | New | Program picker: "Program picker: shows every program the system belongs to, with its source, and asks which one to read." | `programs` |

### 8.4 Setup (L, C)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-B1 | Scope | `setup/scope` | Program owner: "Owner: the person who answers for the program, with their identity." | `programs` |
| S-B2 | Members | `setup/members` | Move record: "Move record: each system's move, with both owners' names and dates." | `programs` |
| S-B3 | Context | `setup/context` | Signer rules: "Signer rules: each lock's role and number of signers, held as data." | `programs` |
| S-B4 | Roles | `setup/roles` | Holder and delegate: "Holder and delegate: the person who holds each role, the delegate, and the date each took effect." | `programs` (`/v1/roles`) |
| S-B5 | Questions (new step, L) | `setup/questions` | Shared questions: "Shared questions: the program's questions, answered once for the program." | `programs` |
| S-B6 | Review and activate | `setup/review` | Activation record: "Activation record: who activated the program, when, and the setup version it took effect at." | `programs` |

### 8.5 Program home and roles (L, C)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-C1 | Program home | `home` | Who signed what: "Who signed what: each signature and decision, with the person and role." Open findings: "Open findings: each finding with its owner role and due date, read from the evidence service." Overdue attestations: "Overdue attestations: each attestation past its expiry, read from the evidence service." | `programs`, `evidence` |
| S-C2 | Program home, moved system (L, C) | `verify/compliance-moved` | Moved state: "Moved state: the bundle in force from the old program, and when the new one takes effect." | `programs`, `controls` |
| S-C3 | Auditor view (C) | `home/audit-view` | Read-only line: "Read-only line: this view takes no writes, and shows when audit access was granted." | `programs` (read) |
| S-C4 | Roles history (L, C) | `roles/history` | Role history: "Role history: who held each role on each date, from the versioned roles record." | `programs` |
| S-C5 | Implementing home (L, C) | `home/implementing` | Signed, being implemented: "Signed, being implemented: the bundle waits for the implementation signature, and its state is named." | `controls` |

### 8.6 Triggers and cycles (L, C)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-D1 | Code change trigger | `trigger/code-change` | Deployed change: "Deployed change: what changed in the system, the deployed version, and the commit it came from." | `programs` |
| S-D2 | Code change decision | `trigger/code-decide` | Decision record: "Decision record: start a cycle, or record No change needed with a reason, reviewer and date." | `programs` |
| S-D3 | Corpus trigger | `trigger/corpus` | Corpus version: "Corpus version: the pinned version compared with the one the bundle in force uses." | `programs`, `corpus` |
| S-D4 | Corpus changed | `trigger/corpus-changed` | Amended and withdrawn: "Amended and withdrawn: each requirement with the controls in force that cite it." | `programs`, `controls` |
| S-D5 | Corpus new | `trigger/corpus-new` | Application date: "Application date: when each new requirement applies, so later dates read as upcoming." | `programs` |
| S-D6 | Corpus decision | `trigger/corpus-decide` | Decision record: "Decision record: start a cycle, or No change needed with a reason, reviewer and date." | `programs` |
| S-D7 | Periodic review | `periodic` | Review record: "Review record: the reviewer, the date and the outcome, recorded against the bundles in force." | `programs` |
| S-D8 | Cycle start | `cycle/start` | Carried forward: "Carried forward: a phase unchanged since the last cycle, with its lock and signer." | `programs` |

### 8.7 Assess, Find, Author, Assemble, Review (L)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-E1 to S-E7 | Assess (contents, search, questions, not answered, review) | `assess/contents`, `assess/contents-search`, `assess/q22`, `assess/q38`, `assess/q50`, `assess/not-answered`, `assess/review` | Frozen version: "Frozen version: the answer set's number and the date it froze, with blanks recorded as Not answered." | `programs` |
| S-F1 to S-F7 | Find (filters, requirements, ask, coverage, reason, reason one, review) | `find/filters`, `find/requirements`, `find/ask`, `find/coverage`, `find/reason`, `find/reason-one`, `find/review` | Corpus version: "Corpus version: the pinned version the candidates were read from, with its digest." | `programs`, `corpus` |
| S-G1 to S-G14 | Author (14 screens) | `author/*` | Author and owner: "Author and owner: who wrote the control and who confirmed it, with their identities." | `programs` |
| S-H1 to S-H3 | Assemble (corporate, draft, review) | `assemble/corporate`, `assemble/draft`, `assemble/review` | Mandated set: "Mandated set: the corporate controls that cannot be removed from this draft, with the corpus version." | `programs`, `corpus` |
| S-I1 | Review destinations | `review/destinations` | Destination status: "Destination status: each control's destinations, with a status for each." | `programs` |
| S-I2 | Review evidence paths | `review/evidence-paths` | No evidence source: "No evidence source: controls Verify cannot read, counted and named before signing." | `programs` |
| S-I3 | Review open items | `review/open` | Open item and exception: "Open item: an item that must close or take an accepted exception before signing." | `programs` |
| S-I4 | Exception proposal | `review/exception` | Accepter rule: "Accepter rule: the person who accepts cannot be the author, and the expiry is set." | `programs` |

### 8.8 Sign and hand off (L, C)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-J1 | Bundle signature | `sign/bundle` | Signer: "Signer: the person signing, their role, and whether they act as a delegate." Platform signing: "Platform signing: the key the platform holds for this signer, and the publication status." | `controls` |
| S-J2 | Signature records | `sign/records` | Signed record: "Signed record: each signature with its person, role, time and the outputs it releases." | `controls` |
| S-J3 | Exceptions (C) | `review/exception`, `sign/records` | Exception record: "Exception record: reason, accepter, expiry and any compensating control." | `controls` |
| S-J4 | Withdraw | New (from DEC "Implementation") | Withdrawal reason: "Withdrawal reason: why the bundle is being implemented no longer, and the bundle that stays in force." | `controls` |
| S-J5 | Implementation | `sign/implementation` | Pre-production evidence: "Pre-production evidence: each control's evidence, read from evidence, with its read time." | `controls`, `evidence` |
| S-J6 | Implementation signature | `sign/implementation-sign` | Effective date: "Effective date: the implementation signature's date, from which Verify measures the bundle." | `controls` |
| S-J7 | Outputs | `sign/outputs` | Released outputs: "Released outputs: each output, the signature that released it, and where it was delivered." Gateway ruleset: "Gateway ruleset: the configuration the gateway loaded, with its read time." | `controls`, `gateway-router` |
| S-J8 | Hand-off | `sign/handoff` | Delivery record: "Delivery record: where each output went, who received it, and when." | `controls` |
| S-J9 | In force | `sign/in-force` | In force: "In force: the bundle the system is governed by now, with its signer and effective date." | `controls` |

### 8.9 Evidence (L, C)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-K1 | Compliance | `verify/compliance` | Read line: "Read line: the bundle in force, the environment it was read from, and the read time." | `evidence` |
| S-K2 | Compliance implementing | `verify/compliance-implementing` | Signed, being implemented: "Signed, being implemented: controls on the new bundle, with no No evidence reading caused by it." | `evidence`, `controls` |
| S-K3 | Controls (in force) | `verify/controls` | Findings and retention: "Findings and retention: each control's open findings and the date its oldest records expire." | `evidence` |
| S-K4 | Verdicts by environment (C) | `verdicts-mock.html` (Verdicts, Changes by environment) | Not yet read: "Not yet read: an environment whose ledger has not been read, shown in place of a figure." | `evidence` (ledger) |
| S-K5 | Verdict detail | `verdicts-mock.html` (Recent verdicts) | Ledger record: "Ledger record: the environment, record id and hash the verdict refers to." | `evidence` |
| S-K6 | No evidence source | `verify/no-source` | Source named: "Source named: why the control has no evidence path, and what would give it one." | `evidence` |
| S-K7 | Findings | `verify/findings` | Owner role and due date: "Owner role and due date: each finding's owner and deadline, against the customer's due date." | `evidence` |
| S-K8 | Finding | `verify/finding` | Closing record: "Closing record: the closing evidence and the person who closed the finding." | `evidence` |
| S-K9 | Finding close | `verify/finding-close` | Closing evidence: "Closing evidence: a later passing verdict or a document, attached before closing." | `evidence` |
| S-K10 | Attestations | `verify/attestations` | Expiry: "Expiry: the customer-set date after which the attestation reads Expired." | `evidence` |
| S-K11 | Attestation receive | `verify/attestation-receive` | Document reference: "Document reference: the stored attestation document, fetched by reference from object storage." | `evidence` |
| S-K12 | Attestation schedule (due and full) | `verify/attest-due`, `verify/attest-schedule` | Schedule source: "Schedule source: the control's schedule that sets the due date." | `evidence` |
| S-K13 | Holds | `verify/holds` | Enforced: "Enforced: this hold blocks deletion and expiry of the records named here." | `evidence` |
| S-K14 | Hold place | `verify/hold-place` | Placed by: "Placed by: the head of compliance, with the reason and reference, recorded at placement." | `evidence` |
| S-K15 | Hold lift | New (from DEC "Retention") | Lift record: "Lift record: who lifted the hold, the date, and the reason." | `evidence` |
| S-K16 | Retention | `verify/controls` (retention row) | Retention period: "Retention period: each control's retention and the date its oldest records expire." | `evidence` |
| S-K17 | Packs | `verify/pack` | Fingerprint: "Fingerprint: the hash of the pack's files, so an auditor can check the copy." | `evidence` |
| S-K18 | Pack holds | `verify/pack-holds` | Holds in the pack: "Holds in the pack: each hold in force on the pack date, with who placed it." | `evidence` |
| S-K19 | Pack receives | `verify/pack-receives` | Files received: "Files received: each file the auditor receives, with its size and fingerprint." | `evidence` |
| S-K20 | Evaluations (L) | `OnlineEvaluations.tsx` (no mock) | Ledger source: "Ledger source: the environment ledger each evaluation was read from, with its read time." | `ledger` |

### 8.10 Report (L, C)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-L1 | Committee report: period and programs | `report` | Period: "Period: the dates the report covers, and the programs it includes." | `programs` |
| S-L2 | Compliance per system | `report/compliance` | Read line: "Read line: the bundle in force for each system and the read time." | `programs`, `evidence` |
| S-L3 | Exceptions | `report/exceptions` | Expiry: "Expiry: each open exception and the date it expires." | `controls` |
| S-L4 | Attestations | `report/attest` | Overdue: "Overdue: each attestation past its expiry, against the customer's date." | `evidence` |
| S-L5 | Left out | `report/left-out` | Reason: "Reason: the person's reason for each requirement left out, and who gave it." | `programs` |

### 8.11 Human oversight (C; L for the single-service events)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-H1 | Overview | `human.md` 5.1 | Source line: "Source line: each figure's service and read time." | `oversight` |
| S-H2 | Waiting and answered (queue) | `human-review.html`, `human.md` 5.2 | Owning service: "Owning service: the service that holds each event, so the decision goes to the right place." | `oversight` |
| S-H3 | An event (decision panel) | `human.md` 5.3 | Who may decide: "Who may decide: the rule that lets me decide this event, or why I may not." | `oversight` |
| S-H4 | Halts | `human.md` 5.4 | Halt scope: "Halt scope: one service, until a cross-service halt ships." | `oversight` |
| S-H5 | Changes | `human.md` 5.5 | Change record: "Change record: each change to a halt, standing decision or overseer, with the person." | `oversight` |
| S-H6 | Quality | `human.md` 5.6 | Quality source: "Quality source: the decisions each figure counts, with the read time." | `oversight` |
| S-H7 | Standing decisions | `human.md` 5.7 | Revoke record: "Revoke record: who revoked the standing decision, and when." | `oversight` |
| S-H8 | Overseers | `human.md` 5.8 | Overseer role: "Overseer role: each overseer's qualifications and the date each lapses." | `oversight` |
| S-H9 | Notification status | New (platform ask 3) | Not delivered: "Not delivered: no notification service yet, so the escalation waits in the queue." | `oversight` |

### 8.12 Activity, Controls board and folder (L)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-M1 | Traces | `traces-and-verdicts.md` Part 1 | Simulate removed: "Simulate removed: production shows traces the platform read, with the read time." | platform read |
| S-M2 | Controls board (retires) | `plans/control-cell-mock.html` | Retirement notice: "Retirement notice: Adopt, Describe, Plan and Decide move to Programs." | none |
| S-M3 | Folder read-only | New (from DEL section 6 step 5) | Read-only folder: "Read-only folder: this program moved to a hosted environment and takes no writes here." | none |
| S-M4 | Drift and BOM import | None listed (INV 5b) | Local source: "Local source: this data is read from the system's working tree and stays on this machine." | none |

### 8.13 Hosted-only additions (C)

| ID | Screen | Mock id | Changed parts and pink labels | Service |
|---|---|---|---|---|
| S-C-1 | Sign-in and program picker (C) | New | Signed-in person: "Signed-in person: the account whose token reads these records, and the projects it can enter." | service-auth |
| S-C-2 | Move program to hosted (L) | New (DEL section 6) | Import summary: "Import summary: each record the import writes, with its count, before the import runs." | `programs` |

### 8.14 Count and gaps

- Stories: 35 (section 7).
- Screens: 85 rows in the tables above. Several rows group existing mock ids, so the mock ids cover more than 85 individual screens.
- New screens: S-0A to S-0E, S-B5 (new step), S-J4 (withdraw), S-K15, S-K20, S-H9, S-M3, S-M4 (kept, no mock), S-C-1, S-C-2, and the cloud pages in S-C1 to S-C5, S-K4 and S-H1 to S-H8.
- No mock exists for S-M4 (drift and BOM import), S-K20 (evaluations) or S-M1 (replay is not listed).

**Gap.** The cloud console has no shell capture in the sources read. Its pages need a shell capture before the mock standard applies to them. This design assumes the cloud console shell matches the local shell.

---

## 9. Decisions for Tyler

Decided by Tyler, 2026-12-11:
- D1: (b), both consoles write through the same route under the same role check.
- D2: (b), the display name is captured from the login at write time and stored with the record, marked "as recorded", from the first hosted release. Every signature, hold and decision carries the field, so it is a contract change in `controls`, `programs` and `evidence` for the first release, not a follow-up.
- D3: (a), the Rehearsal chip stays on local records, and every record carries a source label, "Local folder" or "Hosted in <environment>".
- D4: (a), an agent writes under the person's login, and each record names the tool in `acted_by`.
- D5: (a), an environment is named by its CLI context, with its host beside the name.
- D6: (a), every page names its program and source in its header, and the picker never chooses one silently.

Six decisions, grouped by concept. Each gives the options and a recommendation.

### D1. Where people work, and where writes to a hosted program happen

Options:
- (a) Writes to a hosted program happen from the cloud console only. The local console reads hosted programs.
- (b) Writes happen from both consoles, through the same route, under the same role check.
- (c) The local console writes to hosted programs only through the CLI relay, and the cloud console carries only the read pages and the signing pages for auditors and overseers.

**Recommendation: (b).** Both consoles call the same route, and the role check decides the write. The local console needs the write for Author and implementation, which run on the machine (DEC "Decisions for the first build"). The cloud console needs the write for signing and holds from anywhere.

Consequence: the first cloud release carries the pages in section 8.13 and the read pages for each role in section 1.1.

### D2. Identity display

Options:
- (a) Show the short subject form (for example `users/…/tokens/access/…`, shortened) until a display-name source exists. Wait on platform ask 2.
- (b) Capture the display name from the login at write time and store it with the record, marked "as recorded".
- (c) Hold every hosted signing and decision until the display name source exists.

**Recommendation: (a) now, with (b) as a follow-up that needs a contract change.** The sources name no display-name lookup for the token subject (MECH 2.5, "No such lookup exists in the code read"). The short form is true and stable. A name captured at write time reads as the person's name at the time, which is the record's purpose, but it adds a field to every signature.

This decision also sets the "no role" panel (section 3.4): the panel shows role holders to members of the program only.

### D3. Telling rehearsal and hosted records apart

Options:
- (a) Keep the Rehearsal chip on local records. Add a source label on every record: "Local folder" or "Hosted in <environment>". Hosted records carry no Rehearsal chip.
- (b) Put hosted and local records on separate tabs.
- (c) Mark hosted records with a "Live" chip.

**Recommendation: (a).** It matches the existing chip (INV section 3), and it keeps one list of programs. A separate tab (b) makes one program appear in two places. A "Live" chip (c) states the property in a second word, and the source label already says where the record is.

### D4. Attribution of agent writes

Options:
- (a) An agent writes under the person's token, and each write names the tool in an `acted_by` field.
- (b) An agent holds its own service identity, with its own platform permission.
- (c) An agent's writes are refused, and the agent drafts only.

**Recommendation: (a).** It keeps one identity per write, and it names the tool. It needs a contract field in `controls`, `programs` and `evidence`, which the sources do not define. Option (b) needs a platform permission the sources do not name (MECH 2.1). Option (c) matches DEL Answers, open question 8 for drafting, and it forbids the agent from writing drafts that the person saves, which is more restrictive than the sources require.

### D5. Environment naming and the Verify row

Options:
- (a) Name each environment by its CLI context name, and show its host beside the name (the Optimize rule, MECH 4.1).
- (b) Name each environment by its ledger host.
- (c) Name each environment by the system id in `.akka/system.yaml` (VSP D4).

**Recommendation: (a).** The Optimize rule already exists, and the CLI context is the one the person chooses. VSP D4 keys hosted areas on the system id, not on the environment, so the environment name does not conflict with D4. The sources do not define a name for Verify environments (MECH 4.2, "No document defines that name for Verify"). This decision fixes it.

### D6. Which program a page reads when a person holds two

Options:
- (a) Every page names its program in its header. The picker never chooses one silently (section 5.1).
- (b) The page defaults to the hosted program, and the folder program is one click away.
- (c) The page defaults to the folder program until the move, then the hosted one.

**Recommendation: (a).** MECH 5.2 states that the sources do not say which set a page shows by default. Showing the program name and source on each page keeps the person from reading one record and acting on the other. Options (b) and (c) pick a default, and a default is the choice that the record should not make silently.

---

## 10. What waits on platform asks

Each row names the Verify features that wait, and the stage of the plan that depends on it. Status is quoted from the sources read. Where the sources do not record a status, the row says so.

| Ask | What it is | Status in the sources | Verify features that wait | Plan stage |
|---|---|---|---|---|
| Explainability ask 13, "Who signs, with which key" | A key per person and role, bound to an identity provider and a publisher identity | "Partly met", 2026-11-09 (MECH 3.3) | Hosted signing (4.1 Sign, Implementation, Exceptions, Outputs) | Stage 3 (`controls`) |
| Platform ask 6, "Publish signed bundles to the registry" | OCI publication with cosign and a timestamp | "Deferred, unchanged", 2026-11-09 (MECH 3.3) | Bundle publication (4.2 In force, Sign) | Stage 3 |
| Platform ask 2, identity provider roles | Roles from the identity provider | Not quoted in the sources read. Named in VSP section 4.4 and DEL open question 3. | Roles (3.2), display names (D2), overseer roles | Stage 4 (`programs`) |
| Platform ask 3, notifications and escalation | Email, Slack and Teams delivery and escalation | "Open", 2026-11-09 (MECH 3.3) | Notification status (4.4), escalation, reminders | Stage 7 (`oversight`) |
| Platform ask 1, production oversight inbox in Control tower | The production inbox | "Open", 2026-11-09 (MECH 3.3). The product manager said "not now" on 2026-10-29. | Whether `oversight` is ours (DEL Answers say it is) | Stage 7 |
| Platform ask 8, import of project and CI runs | Test and CI results into `evidence` | Not quoted in the sources read | Verdict load (4.5), testing evidence | Stage 3 or 5 |
| Runtime ask 14, scoped halt | A halt across services | "Open", 2026-11-09 (MECH 3.3) | Cross-service halts (4.4) | Stage 7 |
| Runtime-SDK ask 40, Verify records in the governance ledger | Verify writes its records to the ledger | No status recorded (MECH 3.3, "a request, not a tracked state") | Enforced holds (4.5), enforced retention, ledger-referenced verdicts | Stage 5 |
| Installation ask 3, ledger readable | Read the ledger over HTTP or the CLI | "Met", 2026-11-09 (MECH 3.3) | Met. The ledger read exists. | None |
| Installation ask 7, deployed services record and expose evidence | Read a deployed environment's ledger and traces | "Partly met", 2026-11-09 (MECH 3.3). No deployed traces through the CLI. | Production verdicts (4.5), deployed traces (4.3) | Stage 3 |
| Installation ask 1, conformance vectors | Go and Java both pass the canonical bytes vectors | Not quoted in the sources read | Bundle signature parity (4.1), contract suite | Stage 3 |
| Explainability asks 42 and 43 | Blank answers, and the survey's wording | Not quoted in the sources read (DEC "Decisions on the mock") | Frozen answer sets, survey wording (4.1) | Stage 1 |
| `gateway-router` accepting rulesets from `controls` | Gateway configuration as a ruleset | Not quoted in the sources read (VSP section 5) | Outputs, gateway configuration (4.1) | Stage 3 |
| akka-optimize `service-auth` as a published artifact | Verify depends on it | Not quoted in the sources read (VSP section 5; VSP D3) | Every service's auth (VSP issue 02) | Stage 1 |
| Platform permission names for Verify | The `project-permission` mode needs them | Not registered (MECH 2.3, `AuthMode.java:24-30`) | Role checks at the platform level | Stage 1 |
| Corpus release | The corpus as a released version | "no corpus release (control-corpus-release ask 1)" (DEL section 2) | Corpus candidates, corporate set, Find | Stage 2 |

**Waiting features with no ask.** The deploy-time code-change report (DEL Answers, open question 6) needs platform work that the sources name without an ask number. The local console's corpus counterpart (section 4.5) has no plan entry (VSP section 5 names none).

**Gap in the plan.** VSP section 5 names local answers for `programs`, `controls`, `evidence` and `oversight`. It names none for `corpus`. Under this design, `corpus` answers locally through the companion's `policies/corpus.go` (INV section 1b), with the same route area. VSP needs that row before issue 08 closes.

---

## 11. Build order for the mocks

1. Shared parts (section 8.2) and the Verify row in the environment menu (S-0A).
2. Programs list and setup (S-A1 to S-B6), in the local console.
3. Program home and roles (S-C1 to S-C5).
4. Cycle screens (S-D1 to S-I4), in the local console.
5. Sign and hand off (S-J1 to S-J9), local and cloud.
6. Evidence (S-K1 to S-K20), local and cloud.
7. Report (S-L1 to S-L5).
8. Human oversight (S-H1 to S-H9), cloud first.
9. Hosted-only additions (S-C-1, S-C-2) and the folder state (S-M3).

The order follows the stages in VSP section 6, so each mock set matches the service that is built first.

---

## Document checks

- Forbidden shapes: the file uses no emoji. It uses no antithesis by design. Each section states its facts with the source beside them.
- Counts in the text (35 stories, six decisions, 85 screen rows, 14 platform-ask rows) were counted from the sections above.
- Every platform ask named in section 10 appears in a source read for this design. Where a source did not record a status, the row says so.
