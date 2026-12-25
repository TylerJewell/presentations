# Verify user experience today: inventory

Dated 2026-12-10. Facts only, with file paths. No recommendations.

## Sources and bases

| Short name | Base path | Commit or state |
|---|---|---|
| console | `C:\Users\tyler\kc-review-main\apps\local-console\src\` | main checkout, HEAD `635e9e7` (2026-12-08). One file modified in the working tree (`apps/local-console/integration-tests/testServer.ts`), not read. |
| cli | `C:\Users\tyler\akka-cli-src\` at `origin/main` `38365c4` | The local `main` is at `6497c62` and has no `internal/companion/` directory. `origin/main` is 143 commits ahead and holds 967 companion files. All CLI facts below come from `origin/main`, read with `git show`, `git ls-tree` and `git grep`. Nothing was checked out or fetched. The plan cites `401a48b8`. |
| plans | `C:\Users\tyler\ai-console\docs\plans\` | Mocks and design documents. |
| hosted | `C:\Users\tyler\ai-console\docs\plans\hosted-services\` | `verify-services-plan.md` (2026-12-07, read in full) and `delineation.md` (2026-11-26, heading and table pass). |
| cloud | `C:\Users\tyler\kc-review-main\apps\cloud-console\src\` | HEAD as above. |

Paths in the tables are relative to the base named in the first column of section 1 or to `console` or `cli` as stated.

Route status: the console's API clients and the CLI companion both answer under `/api/verify/` (11 areas, `cli` `internal/companion/modules.go:172-182`, served by `companion.go:623-624`) and under `/api/companion/` (verdicts, compliance, human, policies, changes, ledger, traces).

---

## 1. Feature list

Status key: **built** = console screen and companion code both present on `cli` `origin/main`. **UI only** = console screen with no companion route. **mock only** = design mock with no console screen. **neither** = no screen and no mock in the listed sources.

Console paths are under `console` (`apps/local-console/src/`). Companion paths are under `cli` `internal/companion/`. "Mock" paths are under `plans`.

### 1a. Programs (`/programs`, `/api/verify/…`)

| Feature | Console (page, component) | Write actions | Companion route(s) | Go package | Mock (path, section) | Status |
|---|---|---|---|---|---|---|
| Program list, start, open, forget, retire, remove | `routes/programs.index.tsx`, `programs.start.tsx`, `programs.open.tsx`, `programs.$programId_.retire.tsx`, `programs.$programId_.remove.tsx`; `modules/verify/programs/ProgramsPage.tsx`, `StartProgram.tsx`, `RetirePage` in `ProgramPages.tsx`, `RemovePage.tsx` | POST `/programs`; POST `/programs/open`; DELETE `/programs/:id`; DELETE `/programs/:id?remove=files&confirm=:id`; POST `/programs/:id/retire` (`programs/api.ts:350-385`) | `/v1/programs`, `/v1/programs/open`, `/v1/programs/:id/retire` (`programs/programs.go` header lines 1-30) | `programs` | `programs/mock.html` ids `programs`, `program/retire`, `program/retire-ready` | built |
| Setup wizard: scope, members, context, roles, review; activate | `routes/programs.$programId_.setup.$step.tsx`; `modules/verify/programs/setup/SetupWizard.tsx`, `steps.ts` (`SETUP_STEPS` = scope, members, context, roles, review) | PUT `/programs/:id/setup`; POST `/programs/:id/activate` (`programs/api.ts:370, 380`) | `/v1/programs/:id/setup`, `/v1/programs/:id/activate` | `programs` | `programs/mock.html` ids `setup/scope`, `setup/members`, `setup/context`, `setup/roles`, `setup/review`, and `setup/questions` | built. The mock has a `setup/questions` step that `SETUP_STEPS` does not list. |
| Program home: lifecycle, facts, members, cycles, bundles, triggers, evidence | `routes/programs.$programId.tsx`; `modules/verify/programs/ProgramHome.tsx` (sections at lines 146-162) | None on the page | GET `/v1/programs/:id` | `programs` | `programs/mock.html` id `home` | built |
| Members: add, move, withdraw a move, roll back, decommission, accept incoming | `routes/programs.$programId_.members.$memberId.{move,withdraw,rollback,finish}.tsx`, `programs.$programId_.incoming.$fromProgram.$memberId.tsx`; `programs/MemberGrid.tsx`, `IncomingGrid.tsx`; `setup/MembersStep.tsx` | POST `/programs/:id/members`; POST `…/members/:m/move`; DELETE `…/move`; DELETE `…/move?confirm=`; POST `…/decommission` (`programs/api.ts:390-449`) | `/v1/programs/:id/members…` (`programs.go` header) | `programs` (`programs.go`, `members.go`, `moves.go`) | `programs/mock.html` ids `setup/members`, `verify/compliance-moved`; `mock-changes-2026-11-26.html` G11 | built |
| Roles and role history | `routes/programs.$programId_.roles.$role.tsx`; `setup/RolesStep.tsx`; roles table in `ProgramHome.tsx:38-60` | PUT `/roles/:program` (`programs/api.ts:375`) | GET and PUT `/v1/roles/:program`; GET `/v1/roles/:program/:role/history` | `programs/roles.go` | `programs/mock.html` ids `setup/roles`, `roles/history`; `mock-changes` G10 | built |
| Cycles: start, six phases (Assess, Find, Author, Assemble, Review, Sign), abandon, phase sign and reopen | `routes/programs.$programId_.cycles.*` (start, `$cycle`, abandon); `programs/cycle/CyclePage.tsx`, `CycleSection.tsx`, `StartCycle.tsx`, `parts.tsx`. Phase sign and reopen gated by `reopenGate` (`CyclePage.tsx:82-94`) | POST `/cycles/:program`; POST `…/abandon`; POST `…/phases/:phase/sign`; POST `…/phases/:phase/reopen` (`programs/cycle/api.ts:596-611`) | `/v1/cycles/:program…` (`cycles.go` header); `phaselock.go`, `lock.go` | `programs` | `programs/mock.html` ids `cycle/start`, `assess/review`, `find/review`, `author/review`, `assemble/review`, `review/open`; `mock-changes` G9 | built |
| Survey answer sets (Assess) | `routes/programs.$programId_.cycles.$cycle_.assess*.tsx`; `programs/cycle/AssessPages.tsx`, `SurveyField.tsx` | PUT `/cycles/:program/:n/answers/:member` (`cycle/api.ts:617-622`) | `…/answers/:member` | `programs/answers.go` | `programs/mock.html` ids `assess/contents`, `assess/contents-search`, `assess/q22`, `assess/q38`, `assess/q50`, `assess/not-answered`, `assess/review` | built |
| Corpus candidates (Find) | `routes/programs.$programId_.cycles.$cycle_.find*.tsx`; `programs/cycle/FindPages.tsx` | PUT `/cycles/:program/:n/find/:member` (`cycle/api.ts:649-652`) | GET `…/find`, GET and PUT `…/find/:member` | `programs/find.go` | `programs/mock.html` ids `find/filters`, `find/requirements`, `find/ask`, `find/coverage`, `find/reason`, `find/reason-one`, `find/review` | built |
| Custom controls (Author) | `routes/programs.$programId_.cycles.$cycle_.author*.tsx`; `programs/cycle/AuthorPages.tsx` | POST `…/controls`; PUT `…/controls/:id`; POST `…/controls/:id/confirm` (`cycle/api.ts:663-689`) | `…/controls`, `…/controls/:id`, `…/controls/:id/confirm` | `programs/controls.go` | `programs/mock.html` ids `author/risk` through `author/review` (14 screens); `corpus-lifecycle/custom-lifecycle.html` | built |
| Assemble: corporate set adoption and bundle draft | `routes/…cycles.$cycle_.assemble*.tsx`; `programs/cycle/AssemblePages.tsx` | PUT `…/drafts/:member`; POST `…/drafts/:member/corporate` (`cycle/api.ts:715-724`) | `…/drafts/:member`, `…/drafts/:member/corporate` | `programs/drafts.go` | `programs/mock.html` ids `assemble/corporate`, `assemble/draft`, `assemble/review`; `corpus-lifecycle/corporate-release.html` | built |
| Review: destinations, evidence sources, open items, exception proposal | `routes/…cycles.$cycle_.review*.tsx`; `programs/cycle/ReviewPages.tsx`, `review.ts` | PUT `…/destinations/:member` (`cycle/api.ts:806-809`); POST `…/exceptions` (`cycle/api.ts:837-840`) | `…/destinations/:member`, `…/exceptions` | `programs/drafts.go`, `programs/exceptions.go` | `programs/mock.html` ids `review/destinations`, `review/evidence-paths`, `review/open`, `review/exception` | built |
| Bundle signature | `routes/programs.$programId_.cycles.$cycle_.sign.tsx`; `programs/sign/SignPages.tsx`; `sign/api.ts` | POST `/bundles/:program/cycles/:n/sign` (`sign/api.ts:305`) | `/v1/bundles/:program/cycles/:n/sign` (`bundles.go` header) | `programs/bundles.go`; `policies/signoff.go` (Ed25519 key per person, kept on the machine) | `programs/mock.html` ids `sign/bundle`, `sign/records`, `sign/outputs`, `sign/handoff` | built. Every bundle is marked Rehearsal. |
| Implementation: pre-production evidence, implementation signature, withdraw | `routes/programs.$programId_.bundles.$member.$n.implementation.tsx`, `…withdraw.tsx`; `sign/SignPages.tsx` | POST `…/:member/:n/implement`; POST `…/:member/:n/withdraw {reason}` (`sign/api.ts:314-315`) | `/v1/bundles/:program/:member/:n/implementation`, `…/implement`, `…/withdraw` | `programs/implement.go`, `bundles.go` | `programs/mock.html` ids `home/implementing`, `sign/implementation`, `sign/implementation-sign`, `sign/in-force`, `verify/compliance-implementing`, `verify/controls-implementing` | built |
| Exceptions: proposed at implementation or in a cycle; accept or decline | `routes/programs.$programId_.bundles.$member.$n_.exception.tsx`; cycle review pages | POST `…/exceptions`; POST `…/exceptions/:id/accept` or `/decline` (`sign/api.ts:328-342`; `cycle/api.ts:849-852`) | `/v1/bundles/…/exceptions`, `/v1/cycles/…/exceptions`, `/v1/exceptions/:program` | `programs/exceptions.go`, `late.go` | `programs/mock.html` ids `review/exception`, `sign/records` | built. No "late change" wording appears in `console`. |
| Outputs: development pack, test pack, gateway configuration, third-party instructions, legal record; open a Specify idea from the development pack | `programs/sign/SignPages.tsx` (outputs list); `sign/api.ts:372-400` (`useOpenIdea`) | POST `/api/companion/specify/:project/ideas` (multipart, `sign/api.ts:385`), then PUT `/outputs/:program/:member/:n/development-pack/idea` (`sign/api.ts:396`) | GET `/v1/outputs/:program/:member/:n[/:kind]`; PUT `…/development-pack/idea`; GET `/v1/exceptions/:program` | `programs/outputs.go`; Specify companion | `programs/mock.html` ids `sign/outputs`, `sign/handoff`, `verify/pack` | built |
| Triggers: code change, corpus update, moves, review date; start a cycle or record No change needed | `routes/programs.$programId_.triggers.$triggerId.tsx`; `programs/triggers/TriggerPage.tsx`, `TriggerSection.tsx` | POST `/triggers/:program/:id/cycle`; POST `…/:id/no-change` (`triggers/api.ts:187-201`) | GET `/v1/triggers/:program`; POST `…/:id/cycle`; POST `…/:id/no-change` | `programs/triggers.go` | `programs/mock.html` ids `trigger/code-change`, `trigger/code-decide`, `trigger/corpus`, `trigger/corpus-changed`, `trigger/corpus-new`, `trigger/corpus-decide`, `periodic`; `mock-changes` G7, G8 | built |
| Drift and BOM import (system governance) | `modules/verify/policies/CodeChanged.tsx` (`useAmend`, line 26); `policies/RiskProfile.tsx` (`useImportBom`, line 34) | POST `/policies/:p/drift/amend`; POST `/policies/:p/survey/import-bom` (`core/data/policies/api.ts:802-807, 910-912`) | `/policies/:project/…` (`policies/journal.go:24-32`) | `policies` (`drift.go`, `bomimport.go`) | None in the listed sources for the system-side screen. `programs/mock.html` `trigger/code-change` covers the program side. | built. The plan keeps this local. |

### 1b. Controls (`/controls`, `/api/companion/policies/…`)

| Feature | Console | Write actions | Companion route(s) | Go package | Mock | Status |
|---|---|---|---|---|---|---|
| Controls board: stages Adopt, Describe, Plan, Decide, Sign, In force | `routes/controls.index.tsx` (`stage` search param, `ControlsSearch` at `modules/verify/policies/ControlsBoard.tsx:75-94`); `policies/board.ts:16-22`; `DescribePanel.tsx`, `DecidePanel.tsx`, `SignPanel.tsx`, `PlanPanel.tsx`, `InForcePanel.tsx`, `AdoptPanel.tsx` | POST `…/start`; POST `…/adopt-corpus`; POST `…/baseline/adopt`; PUT `…/survey`; POST `…/survey/confirm`; POST `…/controls/custom`; POST `…/controls/chosen`; DELETE `…/controls/:rowId`; POST `…/controls/:rowId/sign-off`; POST `…/sign`; POST `…/bundles/v/:version/roll-forward` (`core/data/policies/api.ts:802-1101`) | `policies/journal.go:24-49` (`writesOf` table) | `policies` (`board.go`, `bundles.go`, `chain.go`, `signoff.go`, `baseline.go`, `corpus.go`) | `plans/signed-bundles.md` (The page); `plans/control-cell-mock.html` (Options A to C); `plans/evidence-control-row.md` | built locally. `hosted`: retires when Programs replaces it. |
| Risk survey: answers, confirm facts, BOM import | `policies/RiskProfile.tsx` (`useSaveSurvey` line 594) | PUT `…/survey`; POST `…/survey/confirm`; POST `…/survey/import-bom` | `policies/journal.go:24-26, 33` | `policies/survey` code | `programs/mock.html` `assess/*` (program side) | built locally |
| Corpus browse and add controls from corpus; retire a chosen control | `policies/AddFromCorpus.tsx` (`useChooseControl` line 303, `useRetireControl` line 304); `policies/PlanPanel.tsx` | POST `…/controls/chosen`; DELETE `…/controls/:rowId?baseRevision=` (`core/data/policies/api.ts:968-989`) | `policies/journal.go:35-36`; GET `/policies/:p/corpus`, `…/corpus/controls/:id` | `policies/corpus.go` | `plans/corpus-lifecycle/corpus-available.html`, `compare-sources.html`, `control-lineage.html`, `draft-sources.html`; `corpus-lifecycle/plan.md` | built locally. `hosted`: corpus moves to the `corpus` service (decision D1). |
| Custom control add | `policies/AddCustomControl.tsx` (`useAddCustomControl` line 130) | POST `…/controls/custom` (`core/data/policies/api.ts:955-965`) | `policies/journal.go:34` | `policies/controls.go` | `plans/corpus-lifecycle/custom-lifecycle.html` | built locally |
| In-force bundle, history, compare, roll forward | `policies/InForcePanel.tsx`, `BundleHistory.tsx` (`useRollForward` line 28), `BundleCompare.tsx`, `BundleChanges.tsx`, `EarlierVersion.tsx` | POST `…/bundles/v/:version/roll-forward` (`core/data/policies/api.ts:1042-1057`) | GET `/policies/:p/bundles`, `…/bundles/v/:id`, `…/bundles/compare` | `policies/bundles.go`, `compare.go`, `oci.go`, `jcs.go` | `plans/signed-bundles.md`; `programs/mock.html` `sign/in-force` (program side) | built locally. `hosted`: `controls` service. |
| Organization baseline: adopt | `policies/Baseline.tsx` (`useAdoptBaseline` line 176), `AdoptPanel.tsx` | POST `…/baseline/adopt` (`core/data/policies/api.ts:916-927`) | `policies/journal.go:48`; GET `…/baseline` | `policies/baseline.go` | `plans/corpus-lifecycle/corporate-release.html` (corporate release, not baseline) | built locally |
| Raise an example human event on a control | `modules/verify/policies/HumanControl.tsx:131` ("Raise an event"); `human/api.ts:493-507` | POST `/human/events/simulate` | refused: 403 (`cli` `internal/companion/human/writes.go:113-114`) | `human` | `plans/human.md` §5.9 | UI only. The CLI answers 403 to the request. |

### 1c. Activity (traces, conversations, agents, replay)

| Feature | Console | Write actions | Companion route(s) | Go package | Mock | Status |
|---|---|---|---|---|---|---|
| Traces (flows) | `routes/activity.traces.$traceId.tsx`, `activity.$view.tsx`; `modules/verify/traces/TracesPage.tsx` | POST `/traces/simulate?count=N`, labelled "Simulate N traces" (`TracesPage.tsx:730-733`; `core/data/traces/api.ts:161-166`) | GET `/traces/flows`, `/traces/:id`; POST `/traces/simulate` | companion `traces` (not in the plan's package table) | `plans/traces-and-verdicts.md` Part 1, "Screens (Verify › Traces)" (line 152) | built |
| Conversations | `routes/activity.conversations.$conversationId.tsx`; `modules/verify/conversations/*.tsx` | none | GET `/traces/conversations` (`core/data/conversations/api.ts:92`) | companion `traces` | `plans/conversations.md` and `conversations-unified.html` (outside the requested list) | built locally. Viability marks the ledger-assembled conversations missing (`verify/viability.ts:113-120`). |
| Agents directory | `routes/activity.agents.$agentId.tsx`; `core/agents/AgentsDirectory.tsx` | none | GET `/traces/agents`, `/traces/agents/:id` (`core/agents/api.ts:76-80`) | companion `agents` | none in the listed sources | built |
| Replay | `routes/activity.replay.*.tsx` (entity, idea, memory, pipeline, trace, training, workflow); `modules/verify/replay/*` | none | GET `/replay/…` route group (`companion.go` route table) | companion `captures` | none in the listed sources | UI present; companion route group present |

### 1d. Human (`/human`, `/api/companion/human/…`)

| Feature | Console | Write actions | Companion route(s) | Go package | Mock | Status |
|---|---|---|---|---|---|---|
| Queue: Waiting and Answered | `routes/human.$view.tsx`; `modules/verify/human/HumanPage.tsx` (views, lines 297-309); `EventsTab.tsx` | POST `/human/events/:id/{claim,release,decision,escalate,send-back,resubmit,withdraw,extend,reopen}` (`human/api.ts:445-464`) | GET `/human/events`; GET `/human/events/:id`; POST `/human/events/:id/:write` | `human` (`human.go` header lines 1-35) | `plans/human-review.html`; `human-review.md` §3; `human.md` §5.2; `human-integration/shots/live/` (86 screenshots) | built locally on the akka/human snapshot (no release). |
| Event page and decision panel | `routes/human.events.$eventId.tsx`; `human/EventPage.tsx`, `EventView.tsx`, `DecisionPanel.tsx` (`WhoMayDecide` lines 1025, 1455) | POST `…/decision` (`DecisionRequest`) | GET `/human/events/:id` | `human` | `plans/human-review.html` ("The decision panel before you start"); `human.md` §5.3; `human-integration/design-lessons.md` §2.1 to §2.14 | built locally |
| Standing decisions | `human/StandingTab.tsx` (`useRevokeStanding`, line 241) | POST `/human/standing/:id/revoke` | GET `/human/standing`; POST `…/:id/revoke` | `human/halts.go` | `plans/human.md` §5.7 | built locally |
| Halts | `human/HaltsTab.tsx` (`useRequestHalt`, line 430) | POST `/human/halts` | GET `/human/halts`; POST `/human/halts` (`halts.go:172, 185` relay to the owning service) | `human/halts.go` | `plans/human.md` §5.4 | built locally. Halts across services wait on runtime ask 14 (plan §4.4). |
| Officers and acting as | `human/OverseersTab.tsx`; `human/ActingAs.tsx` (in HumanPage header, `HumanPage.tsx:198`) | PUT `/human/reviewer` (`human/api.ts:420-426`) | GET `/human/registry`; GET and PUT `/human/reviewer` | `human/reviewer.go`, `registry.go` | `plans/human.md` §5.8 | built locally |
| Quality by reviewer and week | `human/QualityTab.tsx` (`HumanPage.tsx:202`) | none | GET `/human/quality?window` | `human/quality.go` | `plans/human.md` §5.6 | built locally |
| Feedback flag on a flow output | `human/FlagOutput.tsx` (`HumanPage.tsx:285`) | POST `/human/flags` (`human/api.ts:509-518`) | POST `/human/flags` | `human/writes.go` | `plans/human.md` §7 Phase 5 (text only, no screen) | built locally |
| Overview summary | `human/HumanPage.tsx` (figures, lines 160-202) | none | GET `/human/summary` | `human/summary.go` | `plans/human.md` §5.1 | built locally |

### 1e. Evidence (`/evidence`, `/api/companion/verdicts/…`, `/compliance/…`)

| Feature | Console | Write actions | Companion route(s) | Go package | Mock | Status |
|---|---|---|---|---|---|---|
| Verdicts: by control, by regulation, by bundle, all verdicts | `routes/evidence.$view.tsx` (`view` = controls, regulation, bundle, all, compliance, packs); `modules/verify/verdicts/EvidencePage.tsx` (views at lines 182-240); `ByControl.tsx`, `ByRegulation.tsx`, `ByBundle.tsx`, `AllVerdicts.tsx`; detail `routes/evidence.verdicts.$verdictId.tsx` → `verdicts/VerdictDetail.tsx` | none on mounted screens | GET `/verdicts/:system/list`, `…/analysis`, `…/analysis/controls/:id`, `…/controls`, `…/sources`, `…/verdict/:id` (`verdicts/verdicts.go:143-166`) | `verdicts` (`verdicts.go`, `analysis.go`, `ledger.go`, `load.go`, `envelope.go`) | `plans/verdicts-mock.html` (h3: Regulation, Bundles, Verdicts Jun 1 to Sep 30, Changes by environment, Recent verdicts, No verdicts; h2: Compare); `plans/verdicts.md` sections "By control", "By regulation", "By bundle", "All verdicts" | built locally. Production verdicts are not loaded (`cli` `verdicts/verdicts.go:9`). |
| Verdict load from a run or a file | `modules/verify/verdicts/LoadVerdicts.tsx` (default export line 217; placeholder `ci/verdicts.ndjson` line 272). No importer found in `console`. | POST `/verdicts/:system/load/preview`; POST `/verdicts/:system/load` (`core/data/verdicts/api.ts:253-267`) | `verdicts/verdicts.go:167-172` | `verdicts/load.go` | none | companion built; console component not mounted |
| Compliance: status at a moment, timeline, control history | `routes/evidence.$view.tsx` (view = compliance); `verdicts/EvidencePage.tsx:397-403`; `compliance/CompliancePage.tsx`, `OverTime.tsx`, `ControlsTable.tsx`, `AnswerCard.tsx`; `core/data/compliance/api.ts:266-283` | none (read only) | GET `/compliance/:system`, `…/timeline`, `…/controls/:rowId/history` (`compliance/compliance.go` header lines 12-30) | `compliance` (`compliance.go`, `freshness.go`, `status.go`, `program.go`) | `plans/programs/mock.html` ids `verify/compliance`, `verify/controls`, `verify/no-source`, `verify/compliance-moved`; `plans/compliance.md` ("Status of one control at a moment", "Over time", "The page") | built |
| Online evaluations and monitors | `modules/verify/evaluations/OnlineEvaluations.tsx` (mounted in `verdicts/EvidencePage.tsx:258`), `Monitors.tsx`, `api.ts`; `routes/evidence.$view.tsx` with `kind=online-eval` | none | GET `/ledger/evaluations` or GET `/traces/evaluations` (`evaluations/api.ts:64-66`) | `ledger` (`ledger.go`) | none in the listed sources | built for evaluations. Monitors marked missing in `verify/viability.ts:281-283`. |
| Findings: list, open, detail, start, close, assign, link an idea | `routes/evidence.findings.$programId.tsx`, `…open.tsx`, `…$findingId.tsx`, `…$findingId_.assign.tsx`, `…close.tsx`, `…idea.tsx`; `programs/evidence/FindingPages.tsx`; `evidence/api.ts` | POST `/findings/:program`; POST `…/:finding/start` (`evidence/api.ts:269`); POST `…/close`; PUT `…/assign`; PUT `…/idea` (`evidence/api.ts:259-287`) | `/v1/findings/:program…` (`evidence.go` header) | `programs` (`findings.go`, `evidence.go`) | `programs/mock.html` ids `verify/findings`, `verify/finding`, `verify/finding-close`; `mock-changes` "Findings to closure" | built |
| Third-party attestations: list, receive, document, schedule | `routes/evidence.attestations.$programId.tsx`, `…$programId_.receive.tsx`; `programs/evidence/AttestationPages.tsx` | POST `/attestations/:program`; GET `…/:attestation/document` | `/v1/attestations/:program…` (`evidence.go` header) | `programs` (`attestations.go`) | `programs/mock.html` ids `verify/attestations`, `verify/attestation-receive`, `verify/attest-due`, `verify/attest-schedule`; `mock-changes` "Third-party attestations" | built |
| Legal holds and retention | `routes/evidence.holds.$programId.tsx`, `…place.tsx`, `…$holdId_.lift.tsx`, `…retention.tsx`; `programs/evidence/HoldPages.tsx` | POST `/holds/:program`; POST `…/:hold/lift`; PUT `…/retention` (`evidence/api.ts:306-322`) | `/v1/holds/:program…` (`evidence.go`) | `programs` (`holds.go`) | `programs/mock.html` ids `verify/holds`, `verify/hold-place`; `mock-changes` "Retention and legal hold" | built. Advisory locally (see section 3). |
| Evidence packs: list, make, detail, files; Packs view | `routes/programs.$programId_.packs.tsx`, `…packs.make.tsx`, `…packs_.$packId.tsx`, `…packs_.$packId_.files.tsx`; `programs/evidence/PackPages.tsx`; `verdicts/EvidencePage.tsx:404-411` (Packs view), `compliance/Packs.tsx` | POST `/packs/:program` (`evidence/packs.ts:135`) | `/v1/packs/:program…` (`packs.go` header) | `programs` (`packs.go`) | `programs/mock.html` ids `verify/pack`, `verify/pack-holds`, `verify/pack-receives`; `mock.html` "What is the pack for?" | built |

### 1f. Other areas in the plan and the mocks

| Feature | Console | Write actions | Companion route(s) | Go package | Mock | Status |
|---|---|---|---|---|---|---|
| Committee report (period, programs, compliance by system, exceptions, attestations, requirements left out) | None. `policies/fixtures.ts` only. | none | none | none (plan: "new", no local implementation) | `programs/mock.html` ids `report`, `report/compliance`, `report/exceptions`, `report/attest`, `report/left-out` | mock only |
| Notifications and escalation delivery | None. Only fixtures (`human/fixtures.ts`, `policies/fixtures.ts`). The escalate write exists (`human/api.ts:448`). | POST `…/escalate` | `human/writes.go` | `human` | none | neither (for delivery) |
| Auditor read-only program home | None. No read-only variant found in `modules/verify/programs`. | none | none | none | `programs/mock.html` id `home/audit-view` | mock only |
| Verify sandbox container (plan item 19) | None | none | none | none | none in the listed sources | neither |
| Now (changes, bundles signed) | `routes/now.$view.tsx`; `core/now/*` (core module, not Verify in `modules.json`) | none | GET `/changes?system&since` (`core/now/api.ts:65-70`) | `now` | none in the listed sources | built |

---

## 2. Mocks

| File (under `plans\`) | Date | Size and shape | Visual method | Screens and sections |
|---|---|---|---|---|
| `programs/mock.html` | file mtime 2026-11-26 12:06 | 243 KB, 3,200 lines | Hand-written HTML and CSS, with a JS renderer. Screens come from `ORDER` (line 2893, 67 entries) and `S[id]` render functions. Screens carry notes marking data as "Real" or "invented". Fonts from Google (Instrument Sans, Roboto Mono). | Groups: Programs (`programs`, `program/retire`, `program/retire-ready`); Setup (`setup/scope`, `members`, `context`, `roles`, `questions`, `review`); Program home (`home`, `home/audit-view`, `home/implementing`, `roles/history`); Triggers (`trigger/code-change`, `code-decide`, `corpus`, `corpus-changed`, `corpus-new`, `corpus-decide`); `periodic`; `cycle/start`; Assess (7); Find (7); Author (14); Assemble (3); Review (4); Sign and hand off (6); Verify (`verify/*`, 18 screens, sections "Evidence › Compliance / Findings / Attestations / Holds / Packs" and "Human › Attestations"); Committee report (`report/*`, 5); `selectors`; `index` (Screen index, line 2987). |
| `programs/mock-changes-2026-11-26.html` | 2026-11-26 12:34 | 11.2 MB, 18 lines | 41 PNG screenshots of `mock.html` at 390 px, base64 inline. Phone width. | Sections: G6 two signatures; G7 code change is a trigger; G8 corpus update opens a comparison; G9 unchanged phases carry forward; G10 roles with holder and delegate; G11 moving a system starts a cycle; G12 retire only when no members remain; G13 blank answers recorded as Not answered; Findings to closure; Third-party attestations; Retention and legal hold; Internal auditor (hosted). |
| `programs/mock-desktop.pdf` | 2026-11-22 | 8.2 MB | PDF (not read) | Not read. |
| `programs/decisions.md` | 2026-11-26 17:22 | 348 lines | Design document | Sections include "What a program is", "Page rules", "Decisions on the risk officer's gaps", "Decisions on the remaining gaps", "Decisions for the first build". |
| `programs/build-plan.md` | 2026-11-27 | 78 lines | Design document | "The shape of the work", "Stages", "Order". |
| `programs/risk-officer-gaps.md` | 2026-11-26 12:00 | 155 lines | Design document | "Gaps and risks", "Missing use cases", "Questions for Tyler (decided 2026-11-25)". |
| `programs/stage1-contract.md` | 2026-11-26 22:35 | 50 lines | Design document | "Where the pages live", "The CLI stack and the release order", "What the console reads". |
| `human-review.html` | 2026-10-01 | 20 KB | Hand-written HTML | "Human review layout"; "The queue row"; "An open review, started"; "The decision panel before you start". |
| `human-review.md` | 2026-10-01 | 178 lines | Design document | §1 review of today's screen; §3 layout (3.1 question, 3.2 case, 3.3 decision, 3.4 queue row); §4 question per kind; §6 phases. |
| `human.md` | 2026-11-13 | 765 lines | Design document, no HTML | §1 focus; §2 human event lifecycle; §3 use cases; §4 local and hosted console; §5 screens (5.1 Overview, 5.2 Waiting and Answered, 5.3 An event, 5.4 Halts, 5.5 Changes, 5.6 Quality, 5.7 Standing decisions, 5.8 Overseers, 5.9 The link from Controls); §6 demonstration set; §7 phases; §11 open questions. |
| `human-integration/` | 2026-10-31 to 2026-11-13 | `plan.md` 834 lines; `implementation.md` 91 lines; `design-lessons.md` 885 lines; `research/` 3 files; `shots/` | `shots/live/` has 86 screenshots, `shots/p3/` 15, `shots/p5/` 15. Screenshots of the running console, not read individually. | `plan.md` §4 decisions D1 to D15, §5 phases P1 to P6, §6 asks; `design-lessons.md` §2.1 to §2.14 (decision starts on the first screen, checks are part of the decision, who may decide, acknowledgements, halt now, record of the panel, queue rows, and others). |
| `verdicts-mock.html` | 2026-10-03 | 546 KB (grep only) | Hand-written HTML and CSS, dark palette, Inter and JetBrains Mono | h3 sections: Regulation; Bundles; Verdicts, Jun 1 to Sep 30; Changes by environment; Recent verdicts; No verdicts; h2 Compare. Tab labels include Controls, Verdicts, Regulation, Bundles, Compare. |
| `verdicts.md` | 2026-10-03 | 201 lines | Design document | "Information architecture"; "By control"; "By regulation"; "By bundle"; "All verdicts"; "Data each view needs"; "Phases"; "Open decisions". |
| `control-cell-mock.html` | 2026-10-07 | 14 KB, 95 lines | Hand-written HTML | Option A (name and subline); Option B (obligation language styled); Option C (type-led tile, regulation first). |
| `evidence-control-row.md` | 2026-10-11 | 123 lines | Design document | "Why it changes"; "Layout" (facts strip, by kind, state leads the body, bundle history); "Conventions"; "Tests". |
| `signed-bundles.md` | 2026-09-30 | 82 lines | Design document | "The process"; "The format"; "The page"; "What the explainability repo must change"; "Build". |
| `compliance.md` | 2026-09-30 | 135 lines | Design document | "Inputs"; "Status of one control at a moment"; "The answer"; "Over time"; "The page"; "Data for the sample"; "Build". |
| `traces-and-verdicts.md` | 2026-11-13 | 372 lines | Design document | Part 1 traces (two capture points, one trace model, screens at line 152); Part 2 verdicts (envelope, five types, environments, screens at line 299, decisions). |
| `specify-verify-optimize.md` | 2026-11-13 | 333 lines | Design document | §3 information architecture (navigation, page types, projects); §5 policies migration; §7 Specify, Verify and Optimize pages (line 257). |
| `production-mode.md` | 2026-11-13 | 178 lines | Design document | §4 "Every area in production mode" (Not viable, Partial, Viable). |
| `corpus-lifecycle/*.html` | 2026-10-10 to 2026-10-11 | `index.html`, `compare-sources.html`, `control-lineage.html`, `corporate-release.html`, `corpus-available.html`, `custom-lifecycle.html`, `draft-sources.html`, `plan.doc.html` (77 KB, generated by `render_docs.py`) | Hand-written HTML with `mock-kit.css` and `lifecycle.css` | Each mock has an h1 "Controls" and one of: Compare Versions; Control Lineage; Corporate Release; Corpus 2026-10; Custom Control (h2 "Propose to corporate"); Draft Sources (h2 "Corpus for the draft"). |
| `corpus-lifecycle/plan.md` | 2026-10-10 | 869 lines | Design document | §0 what exists today; §1 corpus versioning; §2 new corpus in the CLI; §3 corporate controls; §4 to §5 chosen corpus and custom controls; §6 production vs demo; §7 asks; §8 screens; §9 open questions. |
| `registry-integrity/visual.html` | 2026-10-17 | 21 KB | Hand-written HTML | §1 Now attention row; §2 Inference, Models record column; §3 Model page; §4 figure that needs the price; §5 Budgets; §6 Cost; §7 Controls and Evidence, the registry control. Covers Verify only at §7. |
| `registry-integrity/plan.md` | 2026-11-13 | 136 lines | Design document | Decisions (2026-10-17); §1 complete record; §2 detection; §3 consequences; §4 enforcement; §5 ownership; §6 visual rethink; §7 asks; §8 work order. |

---

## 3. Local-only markers the user sees

| Where (console path, line) | Text or label | Where it shows |
|---|---|---|
| `modules/verify/human/HumanPage.tsx:197` | "Rehearsal" (muted text) | Human page header |
| `modules/verify/human/ActingAs.tsx:95` | "Decisions made here are rehearsals: they drive the local services" | Acting-as menu |
| `modules/verify/human/ActingAs.tsx:63`, `:72` | "Acting as {name}", "Acting as nobody yet" | Human page header |
| `modules/verify/human/EventPage.tsx:43` | "Rehearsing as {name}" | Event page |
| `modules/verify/human/DecisionPanel.tsx:277` | title "Decided in the local console: it drives local services and never counts as evidence." | Each vote marked Rehearsal (`:280`) |
| `modules/verify/human/DecisionPanel.tsx:1118-1121` | title "Decided in the local console: this verdict never counts as evidence."; chip Rehearsal (testId `verdict-rehearsal`) | Verdict on a decision |
| `modules/verify/policies/SignPanel.tsx:139-142` | DemoChip "Rehearsal"; "Signed on this computer. It is for testing and does not count as" (line 142) | Controls sign panel |
| `modules/verify/policies/InForcePanel.tsx:262` | DemoChip "Rehearsal" when `bundle.trust === "local"` | In-force bundle |
| `modules/verify/compliance/parts.tsx:186-191`; `AnswerCard.tsx:116-118` | `rehearsalTitle`: "Rehearsal: what the answer would be if v{n} were the official bundle" | Compliance answer headline |
| `modules/verify/programs/sign/SignPages.tsx:78-80` | DemoChip "Rehearsal", title "Signed in the local console with a key on this machine" (line 79); also at `:275`, `:387`, `:1144` | Sign pages |
| `modules/verify/programs/sign/SignPages.tsx:579-580` | "A rehearsal. A bundle signed in the local console is a rehearsal, and so is every output made from it." | Sign pages |
| `modules/verify/programs/evidence/PackPages.tsx:61-66` | title "Made in the local console: a rehearsal of the pack hosted mode makes."; chip "Rehearsal" | Pack detail and list |
| `modules/verify/programs/evidence/HoldPages.tsx:46-51` | chip "Advisory locally" with title "The records sit in your own projects, so nothing here deletes or keeps them. Hosted mode enforces holds and retention." | Holds pages (also `:157`, `:373`, `:481`, `:566`) |
| `modules/verify/programs/evidence/HoldPages.tsx:384-385` | "In the local console retention and holds are advisory, since the records sit in your own projects." | Holds pages |
| `modules/verify/programs/evidence/FindingPages.tsx:90` | "{system} is not on this machine, so no idea starts in it." | Open an idea |
| `modules/verify/programs/cycle/AssemblePages.tsx:201`, `AssessPages.tsx:276`, `FindPages.tsx:200` | "Its system is not on this machine" | Cycle phases |
| `modules/verify/programs/ProgramPages.tsx:362`; `MemberGrid.tsx:62` | "Not on this machine" | Program home, member grid |
| `modules/verify/programs/setup/MembersStep.tsx:129` | "Akka systems on this machine" | Setup, members step |
| `modules/verify/conversations/scope.ts:21` | "All agents on this machine" | Activity scope |
| `modules/verify/programs/cycle/parts.tsx:302-312` | DemoChip "Demo" and "Acting as" select; demo only | Cycle and sign pages |
| `modules/verify/programs/cycle/api.ts:539`, `:549`; `cycle/demo.ts:187-199` | `/demo/acting`, the demo person selector (two people, `demo.ts:72-75`) | Demo mode only; no companion route |
| `core/shared/verdicts/Envelope.tsx:80` | "Not signed" when a verdict has no signature | Verdict envelope |
| `modules/verify/policies/SignPanel.tsx:110` | "{version} was not signed" | Sign toast |
| `modules/verify/policies/attention.ts:74-77` | status "Unsigned" for a draft | Controls attention list |
| `modules/verify/verdicts/analysis.ts:169-171`; `notes.ts:16-17` | "simulated", "self-declared" counts left out of every figure | Verdict analysis |
| `modules/verify/traces/TracesPage.tsx:730-733` | "Simulate {n} traces" | Activity, Traces |
| `modules/verify/policies/HumanControl.tsx:131` | "Raise an event" (refused by the CLI with 403) | Controls row |
| `modules/verify/programs/api.ts:16-18`; `core/companion/client.ts:9-11` | Messages telling the user the akka CLI does not serve programs, or that they must rebuild akka and restart the daemon | Shown when a route is missing |
| `modules/verify/verify/viability.ts:127` | "The agents running in local services, from the runtime backoffice." | Activity › Agents |
| `modules/verify/verdicts/LoadVerdicts.tsx:272` | placeholder "ci/verdicts.ndjson" (a local file path) | Not mounted |

CLI-side markers that the console maps to these labels (for reference, `cli` `origin/main`):
- `internal/companion/human/writes.go:33`: every human write is stamped `IdentityProvider: "akka-cli"`, `Rehearsal: true`.
- `internal/companion/policies/bundles.go:829` and `:896`, `program.go:119`: `rehearsal` true on signed origins.
- `internal/companion/programs/outputs.go:79`, `:146`; `bundles.go:419`, `:793`; `packs.go:401`; `verify.go:90`: Rehearsal marks.
- `internal/companion/programs/holds.go:17` and `evidence.go:35`: "Locally both are advisory".
- `internal/companion/verdicts/verdicts.go:9`, `:18-23`: production verdicts not loaded; no producer signs a verdict; seal is an unkeyed checksum.
- `internal/companion/policies/signoff.go:33`, `:193-208`: each person signs with a private Ed25519 JWK on the machine.
- `internal/companion/programs/cycles.go:161`: the `Signature` type (phase signatures carry who signed; the plan describes them as unsigned records).

---

## 4. Identity and roles in the UI today

| Surface | How the identity is decided | Source |
|---|---|---|
| Companion, all writes that stamp a person | The CLI's signed-in user. `Login: remoteAPI.User` is wired into programs, policies and human options. `User()` returns the email of the signed-in account, or empty when there is no CLI context. Writes that need a login are refused when none is set. | `cli` `internal/companion/companion.go:391, 471, 498`; `internal/companion/remote/remote.go:243-249, 398`; `internal/companion/programs/programs.go:300-307` |
| Programs: owner, head of compliance, owner role | Not enforced in the console. The companion documents who may act: programs and roles by the owner; holds and retention by the head of compliance; findings by owner role. The console disables controls that the companion would refuse (for example `reopenGate`, `CyclePage.tsx:82-94`). | `cli` `programs/programs.go` header; `programs/holds.go` header; `programs/evidence.go` header |
| Programs: acting-as | Demo only. A select with two people, the program owner and the head of compliance (`demo.ts:72-75`). Outside demo, the acting person is the CLI login. | `modules/verify/programs/cycle/parts.tsx:296-330`; `cycle/demo.ts:72-75, 187-199` |
| Roles | Role holders are matched to the CLI login. `ActsAs(setups, role, login)` answers whether a login acts in a role at a time. | `cli` `internal/companion/programs/roles.go:127`; plan §2 "Roles are a file matched to CLI logins" |
| Human decisions: who acts | The local reviewer, kept in `reviewer.json` under the console home. Chosen in `ActingAs` from the overseer registry. The default is the first qualified overseer. Every write carries the local reviewer. | `console` `modules/verify/human/ActingAs.tsx:23-156`; `cli` `internal/companion/human/reviewer.go:14-27, 43-44`; `human/writes.go:21-33` |
| Human decisions: may this person decide | Computed in the console from the event's rules and the reviewer's roles. A reviewer who may not decide sees why and no steps. | `modules/verify/human/DecisionPanel.tsx:113-163`, `:1011`, `:1025`, `:1455` |
| Controls: who signs a bundle | The signer is this computer's key for the person. | `modules/verify/policies/SignPanel.tsx:23`; `cli` `policies/signoff.go:33, 193-208`; `policies/bundles.go:979` |
| Authentication on Verify pages | No sign-in screen in the Verify modules. Access to the console is whatever the local daemon allows. | Grep of `console` `modules/verify` for login and sign-in found only the demo and reviewer code above. |

---

## 5. Gaps

### 5a. In the plan or the mocks, with no console screen

| Item | Plan or mock | Console |
|---|---|---|
| Committee report | `hosted` §4.3 ("new"); `programs/mock.html` `report/*` | None. Route absent; `policies/fixtures.ts` only. |
| Auditor read-only program home | `programs/mock.html` `home/audit-view`; `mock-changes` "Internal auditor (hosted)" | No read-only variant found. |
| Setup step "questions" | `programs/mock.html` `setup/questions` | `SETUP_STEPS` (`setup/steps.ts`) lists scope, members, context, roles, review. |
| Notifications and escalation delivery | `hosted` §4.4; plan item 16 waits on platform ask 3 | No notification UI. The escalate write exists (`human/api.ts:448`). |
| Verify sandbox container | `hosted` §6 item 8; plan item 19 | None. |
| Flag UI detail | `human.md` §7 Phase 5 | The flag control exists (`human/FlagOutput.tsx`) but no mock screen is listed. |

### 5b. Screens with no mock in the listed sources

| Screen | Console | Mock |
|---|---|---|
| Online evaluations and monitors | `modules/verify/evaluations/*` | None listed. Monitors are marked missing in `verify/viability.ts:281-283`. |
| Activity › Replay | `routes/activity.replay.*`; `modules/verify/replay/*` | None listed. |
| Activity › Agents detail | `routes/activity.agents.$agentId.tsx` | None listed. |
| Drift and BOM import (system side) | `policies/CodeChanged.tsx`, `RiskProfile.tsx` | None listed for the system-side screen. |
| Baseline adoption | `policies/Baseline.tsx`, `AdoptPanel.tsx` | None listed for the baseline itself. |
| Verdict load | `verdicts/LoadVerdicts.tsx` | Not mounted; none listed. |
| Late change wording | `cli` `programs/late.go` | No "late change" wording in `console`; the exception page is the screen. |
| Conversations and agents | `modules/verify/conversations/*`, `core/agents/*` | `plans/conversations.md` and `conversations-unified.html` exist outside the requested list. |

### 5c. Statements in the delineation that the plan corrects

| Statement | Where | Plan's correction |
|---|---|---|
| Programs is "Designed (mock); not built" | `hosted/delineation.md:26` | `hosted/verify-services-plan.md` §8.1: 12,371 non-test lines on `cli` `main`. |
| Every Verify area answers under `/api/verify/` | `hosted/delineation.md` §5 | §8.2: only the 11 `programs` areas do. Verified in `cli` `modules.go:172-182`. |
| Local signer is mocked | `programs/decisions.md` | §8.4: real Ed25519 keys made on each machine; phase signatures are unsigned records. Verified in `cli` `signoff.go` and `cycles.go:161`. |
| The contract `programs.md` says "Not released" | plan §8.6 | The package is on `cli` `origin/main`. |

### 5d. Production-mode status of Verify areas

`verify/viability.ts` marks what production modes show. These entries are facts about the code, not a plan.

| Area | State | Reason in code | Lines |
|---|---|---|---|
| Programs | not-viable (flag `programs-routes`) | "no akka CLI release serves yet" | `viability.ts:17-25` |
| Findings, attestations, holds | not-viable (flag `programs-evidence`) | same | `viability.ts:28-35` |
| Controls | not-viable, withheld | "being reworked" | `viability.ts:37-50` |
| Human | not-viable | needs released library and runtime asks | `viability.ts:52-95` |
| Verdicts (by control, regulation, bundle, all) | not-viable, withheld | "being reworked" | `viability.ts:157-188` |
| Compliance and packs | not-viable, withheld | "being reworked with Evidence" | `viability.ts:190-205` |
| Evaluations | partial | works for evaluations the ledger recorded | `viability.ts:207-226` |

### 5e. Cloud console

No Verify pages. `apps/cloud-console/src` has no route or feature for programs, controls, human, evidence, verdicts or compliance. The only matches for the Verify terms are the email-verification pages, `CookieCompliance.tsx`, and connectivity status files, none of which are Verify.
