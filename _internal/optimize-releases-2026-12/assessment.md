# Akka Optimize v0.13.0, v0.14.0 and inference 0.7.1: assessment for the Akka CLI and the local console

Date: 2026-12-11. Read-only. Nothing was committed, pushed or posted.

## 0. Sources and checkout state

- Tags read: `cli/v0.12.2` (the pin in released CLI 3.0.87), `cli/v0.13.0` (commit da1936056, last PR #2117), `cli/v0.14.0` (commit b3e32168b, PR #2147), and the repo tags `v0.13.0` and `v0.14.0`.
- `C:\Users\tyler\ao-prs`: the local `main` is at 0d71e4bc0 (2026-11-15), 26 days behind `origin/main` (a149f3a76, 2026-12-11). The local branch was not changed. All evidence comes from the tags and from a ref-only `git fetch origin main`. Tyler should update that checkout before using it.
- `C:\Users\tyler\kc-migration-mocks`: the checked-out branch is `tyler/migration-mocks-scratch`, not `main`. Console files were read from `origin/main` (2cd3c852a). PR #2127 was read from its head (a885a6f1d) against its merge base (ad46b3fd2). Only refs were fetched; the working tree was not touched.
- `C:\Users\tyler\akka-cli-src`: `origin/main` (3e64ee0) read by ref. It includes #379 (merged, unreleased). Its `go.mod:82` pins `github.com/akka/akka-optimize/cli v0.13.0`.
- `C:\Users\tyler\AppData\Local\Temp\claude\s\699422545260\scratchpad\relay_main.go` is a copy of `cmd/akka/localutil/optimize_api.go` from akka/cli `origin/main`, used for line references below.
- Route and field comparisons were made from `cli/v0.12.2` and `cli/v0.13.0` Go sources and from the trainer Java at `v0.13.0`.

## 1. What each release is

**v0.13.0 (2026-12-08, about 90 PRs).** The release that changes the most for us.

- Sessions and curations move from the trainer to capture-refinery (#2003, #2004, #2005). The trainer now answers 410 Gone on `/v1/training/sessions` and `/v1/training/curations` (`trainer/.../SessionsMovedEndpoint.java:17, 34-69`).
- Merged models and weights: import through the registry, merge an adapter, export and delete (#2006-#2023, #2070). The CLI gains `training models merge` and `training models merges get`.
- New training methods: cispo (#2025) and ppo (#2027, #2081).
- Held-out snapshot scoring, a best snapshot per run and snapshot scores as evaluation records (#2029-#2034, #2064).
- Registry and view changes that remove client-side joins (#2007, #2012, #2014, #2016, #2018, #2020, #2022, #2000).
- Infrastructure: the trainer's model prefix and purge settings are removed (#2071), and the registry takes over weights storage (#2069, #2070).
- The release notes document is `optimize-docs/src/modules/optimize/pages/release-notes/0.13.0.adoc` (added by #2082). Its "Breaking changes" section is the source for section 2.

**v0.14.0 (2026-12-10).** Runtime and trainer bumps only.

- Ray 2.61, vLLM 0.34 and verl 0.10 (#2136, #2137).
- Trainer fixes: 422 for refused adapters (#2138), Gemma 4 expert adapters (#2140), refusal of expert adapters vLLM would skip (#2141), Ray host-memory kills (#2142), validation dataset in a reinforcement branch (#2147).
- The `cli/` tree is byte-identical between `cli/v0.13.0` and `cli/v0.14.0` (`git diff --quiet cli/v0.13.0 cli/v0.14.0 -- cli` succeeds). The tag `cli/v0.14.0` sits on a later commit that does not touch `cli/`.
- The `v0.14.0` tag has no `0.14.0.adoc` release-notes page. The 0.13.0 page is present.

**inference-v0.7.1 (2026-12-11).** Replaces 0.7.0, which starts no model on a farm (`rel-inference-v0.7.1.md`). Ray 2.61.0, vLLM 0.34 (#2136), Gemma 4 `thinking_token_budget`, request size limits (60 MiB, 413), and error bodies with no internal detail. Its upgrade order is in section 5.

## 2. Breaking changes for us and their status

Each row gives the change, what calls it, what breaks against a v0.13 deployment, and what is already handled.

**B1. Sessions and curations moved (#2003-#2005).** This is the most important one.

- Evidence: trainer `SessionsMovedEndpoint.java:17, 34-69` (410 for GET and POST); 0.13.0.adoc breaking bullets 2-3.
- Released CLI 3.0.87 (`cli/v0.12.2`): `sessions` and `curations` call the trainer paths (`cli/internal/command/curations.go:54, 65-67, 298, 346`; `cli/internal/trainer/client.go:902, 911, 938`). Against a v0.13 deployment every call gets 410. The `training sessions` and `training curations` commands also fail.
- Console on `main`: `training/sessions/reads.ts` uses `sessionsPath = "/sessions"` on the trainer, and curation writes go to `training/curations`. Both get 410 on v0.13. #2127 fixes this (see below).
- akka/cli `main` (#379): the relay still admits the trainer paths (`relay_main.go:139-154` reads; `:411, :420` writes), and it adds the refinery paths (`:261-266` reads; `:497-498` writes). The refinery paths are the reason #2127 is held. The console's `reachingService` (`training/shared/api.ts`, PR head) falls back to the trainer only on a 404 from the service. The relay answers an unlisted path with 404 "the console does not read that" (`relay_main.go:753`). That text is excluded from the fallback test, so against the v0.12 relay no fallback happens and the read fails. #2127 therefore needs the CLI release that carries #379.
- Released CLI 3.0.87 against the refinery paths: it has none. The 3.0.87 relay cannot reach capture-refinery.
- Status: handled in akka/cli `main` (#379, `cmd/akka/localutil/optimize_api.go`) and in kalix-console #2127 (`reachingService`, `serviceUrlFor`, `relayPathOf` in `training/shared/api.ts`). Neither is released. Nothing has been published for the released CLI.
- Data: "Sessions and curations are not carried over" (0.13.0.adoc). Each session must be uploaded again from its original file, and each curation run again. An upgraded deployment shows empty Capture pages until then.
- The CLI keeps hidden `training sessions` and `training curations` commands that print a notice and forward (`cli/internal/command/moved_test.go`). The coverage test says they stay "until 0.14" (`cli/internal/command/coverage_test.go:594`). The `cli/v0.14.0` tag does not remove them.

**B2. Capture-refinery permissions.**

- Evidence: 0.13.0.adoc breaking bullets 4-5 (`project.optimizeCaptures.read` and `.write`, `project.optimizeCurations.read` and `.write`); `capture-refinery/.../api/Permission.java:22`; `capture-refinery/README.md:169` ("a platform permission no other service uses").
- Against a deployment, a user whose role lacks these gets refused. Neither the CLI nor the console names these permissions (grep of akka-cli-src `origin/main` and kc-migration-mocks `origin/main` found none).
- Status: not handled in code. It is a platform-role question (section 6).

**B3. Model imports.**

- Evidence: 0.13.0.adoc: "Model imports are not carried over. Earlier import IDs return 404." `training models import` now needs `project.optimizeRegistry.write`. Trainer `ModelImportEndpoint.java:56, 130, 164, 197, 208` still exists at `/v1/training/model-imports`, and `read()` answers `GONE` for abandoned uploads (`ModelImportEndpoint.java:330`).
- Released CLI 3.0.87 calls `/model-imports` (`cli/v0.12.2/cli/internal/trainer/model_imports.go:46-70`). The route still exists. Whether an import that started under 3.0.87 completes on v0.13 was not tested.
- Status: `cli/v0.13.0` uses the registry (`/v1/registry/weights-uploads`, `/v1/training/models/merges`). Not called by the console; the relay does not admit these paths (`relay_main.go`; no match for `merges` or `weights-uploads`).

**B4. Import size limit.**

- Evidence: 0.13.0.adoc: "An older CLI still refuses a file over 16 GiB." #2117 moves the limit to the registry (`WeightsLimits` in `cli/internal/registry/types.go`, added in v0.13.0).
- Against the released 3.0.87, a merged model over 16 GiB is refused by the CLI. 0.13.0.adoc names the Gemma 4 12B, 26B-A4B and 31B bases as imports that now work; those imports need the CLI that carries v0.13.0. The file sizes were not measured.
- Status: handled by the v0.13 CLI, which akka/cli `main` already uses.

**B5. Run workspace moved into `runs failure` (#2096).**

- Evidence: 12.2 `cli/internal/trainer/client.go:462` reads `/runs/{id}/workspace`, and `:479` reads `/runs/{id}/failure`. The 13.0 CLI reads both in `runs.go:1282, 1319-1330` (`failure RUN`; `readWorkspace` inside it). The trainer serves both GETs at 0.13 (`RunEndpoint.java:2654` and `:2699`).
- Against a deployment, a 3.0.87 `workspace` call still works, since the route is kept. The command name changes only in the v0.13 CLI.
- Console: not used. The relay excludes a run's workspace on purpose (`relay_main.go:362` comment; `training/runs/{id}/failure` is at `:110`).
- Status: no action for the console. Scripts that call the old CLI command name break after the v0.13 CLI is released.

**B6. Trainer model prefix dropped (#2071).**

- Evidence: the PR removes `TRAINER_MODEL_PREFIX` and `TRAINER_MODEL_PURGE_AFTER` from `trainer/src/main/resources/application.conf` (18 lines removed, commit da2d2dba9). Model purge moves to the registry (#2070), and the registry's `REGISTRY_WEIGHTS_PREFIX` is set in the template (#2069). The infra scripts handle both variables (`infra/deploy-project-test.sh:331, 380` at the v0.13.0 tag).
- Against a deployment, a service that still sets `TRAINER_MODEL_PREFIX` has it ignored. The retirement of a merged model now comes from the registry (0.13.0.adoc: "`training models delete` forwards to it").
- Status: handled in the release. No akka/cli or console code reads the old setting (grep found none).

**B7. 501 where storage is not configured (#2067).**

- Evidence: `trainer/.../application/Curations.java:132, 157` (501 "where no refinery runs"); `WeightsAnswers.java:26, 56-60` (501 for weights storage that is not configured); `PipelineAdmission.java:191-192`.
- Console: 501 is already handled as its own case (`core/cost/api.ts:198`, `core/cost/failure.tsx:105`, `core/cost/relay.ts:704`).
- Status: nothing to change for the console. #2127's fallback only tests 404, so a 501 from the refinery path is shown as an error rather than retried on the trainer. That is the intended behaviour.

**B8. Merged-model deletion (#2070).**

- Evidence: 0.13.0.adoc: deleting a merged model "retires its version instead of deprecating it" and needs `project.optimizeRegistry.write`. Trainer `ModelEndpoint.java:176` keeps the DELETE route.
- Status: the route is unchanged, so 3.0.87 deletes still reach it.

**B9. JSON output of imports.** 0.13.0.adoc: `training models import -o json` and `get -o json` print the registry upload with `importId`, `phase` and `manifestSha256`. Scripts that read the old fields change. Not checked against the 3.0.87 output shape.

**B10. RL `maxSteps` and judge scores.** Training behaviour, not an API change. Judge scores are "not comparable with earlier scores, even under the same grader key" (0.13.0.adoc). Relevant to any dashboard that trends scores across the upgrade.

**Not breaking for us.** The Go package the akka/cli binary imports is `github.com/akka/akka-optimize/cli/optimize` (`cmd/akka/optimize.go:10`; `cmd/akka/localutil/optimize_api.go:20`). Its diff between `cli/v0.12.2` and `cli/v0.13.0` is empty. The Go signature changes in `cli/internal/trainer` (for example `ProjectScores`) are internal to that module and do not reach akka/cli.

## 3. Recommended actions, in priority order

1. **akka/cli: cut the next CLI release from `main` (carries #379 with `cli/v0.13.0`).** Without it, the console's sessions and curations cannot be fixed for any released CLI user, and the 3.0.87 relay cannot reach capture-refinery. Owner: akka/cli. Needs #379 (merged) and a release.
2. **lightbend/kalix-console: merge #2127 after the CLI release in item 1.** It is approved. Its fallback to the trainer (`training/shared/api.ts`, `reachingService`, `serviceUrlFor`) keeps pre-0.13 deployments working. Its hold is correct, and the reason is in B1.
3. **lightbend/kalix-console: bump `apps/local-console/min-cli-version.json` after the release in item 1.** Set `minCliVersion` to that release and `optimizeVersion` to `cli/v0.13.0`. `main` has `optimizeVersion: cli/v0.12.2` and `minCliVersion: 3.0.87`, which are consistent with each other. Then delete the flags the release serves (section 4 lists none for these releases).
4. **akka/cli: decide `cli/v0.13.0` or `cli/v0.14.0` as the pin.** The module is identical, so v0.13.0 (already in `go.mod:82`) is enough. Moving to v0.14.0 changes only the label. If Tyler wants the label to match the deployed runtime, run `go mod download` on v0.14.0 and confirm the checksum. Also run `go mod tidy`: `go.sum:38-39` still lists v0.12.2.
5. **akka/cli: set a removal date for the hidden `training sessions` and `training curations` commands.** The v0.13 test says "until 0.14" (`coverage_test.go:594`), but `cli/v0.14.0` keeps them. Either remove them in the next CLI or change that comment.
6. **Operations: confirm the platform permissions (B2, B3, B8) for the users and services that call Optimize.** Owner: Akka platform roles. Without them, sessions and curations and model imports are refused after an upgrade.
7. **Operations: upgrade farms to inference 0.7.1 in the order the release gives** (section 5). The v0.14.0 tag pins the hyperbolic farm to `inference-v0.6.0` (`infra/trainer/prod/aws-ccsmed-training-us-east-2/hyperbolic/inventory/group_vars/ray_nodes/main.yml:72-76`). No `main` pin to 0.7.0 was found.
8. **Operations: tell customers that sessions and curations are not carried over** (B1, data row). Plan the re-upload.
9. **Console, later: read the new fields where the console joins client-side** (section 4). Not urgent.

## 4. New capabilities mapped to console pages and flags

No flag in `apps/local-console/src/core/cost/optimizeFeatureList.ts` (on `origin/main`, nine flags: assessment, spend-divisions, routing-use-cases, portfolio-money, rollout, evaluation, system-book, discovery-probes, system-history) is unblocked by v0.13.0 or v0.14.0. The route comparison between `cli/v0.12.2` and `cli/v0.13.0` shows no change to the assessment, routing, budgets, rollout, experiments, monitors, spend or pricing paths. The Rollout and Portfolio surfaces are untouched. The release notes do not name a change to the system book or history.

| Capability (PR) | Console page or flag | Console join or workaround today | Effect |
|---|---|---|---|
| Merged models: import, merge, export, delete (#2013-#2023, #2070) | None on `main`. `grep` finds no merge UI. | None | The CLI gains the commands. A console page would need relay paths (`training/models/merges`, `registry/weights-uploads`), which `relay_main.go` does not admit. No flag. |
| cispo (#2025) and ppo (#2027, #2081) | New-run form, `features/training/newRun.ts:81` offers `grpo` and `gspo`. | The form lists methods by hand. `cispo` and `ppo` do not appear in `core/` or `modules/optimize/`. | The form omits the new methods. Small addition in the console, no flag. |
| Held-out snapshot scores, best snapshot, `validationScore`, `bestAgainstLast` (#2029-#2034, #2064) | Training run pages; `training/runs/{id}/snapshots` is relayed (`relay_main.go:104`). | None. No console code reads `heldOut`, `bestSnapshot` or `bestAgainstLast`. | Fields exist (`trainer/.../SnapshotEndpoint.java:115, 142, 153`; `RunEndpoint.java:602-609`). The console does not show them. No flag. |
| Evaluation answers ordered by score, `--order best|worst` (#1999) | `EvaluationPage.tsx:295, 329` lists `training evaluations predictions` in dataset order with `predictionsArgs`. | Not a join. The page does not send `order`. | The page can add `order` and `limit`. No flag. |
| Registry newest-version description, producing run name, namespace counts (#2007, #2018, #2020) | Model list, `features/models/rows.ts:21-45`. | Yes: `modelRow(listed, held)` reads each model's version list to get `newest`, `versions.length` and `runId` (`rows.ts:33, 45`). `RegistryVersions.tsx:95, 147` read `lineage.producedBy` the same way. | `producedByName`, `description` and the counts are on the list rows (`cli/internal/registry/types.go`). The per-model version read could go. |
| Project best score and figures on rows (#2016) | Projects list, `ProjectsPage.tsx:126-138`. | Yes: `bestScore(scores)` walks the whole score matrix (`features/models/scores.ts:170-187`). | 0.13.0.adoc: "Project entries show ... the best candidate's score". Confirm that the release's definition (against the evaluation pair, base excluded) matches `bestScore` before replacing it. |
| View filters that remove console joins (#2014), base-model filters and counts (#2012) | Base models; projects by dataset (`--dataset`); scores by model (`--model`). | Not checked item by item. `ScoresQuery` now carries `model`. | The console can pass the filters. Verify the list before removing any client filter. |
| Runs by lineage, `rootRunId` (#2022) | Run tab "Lineage" (`features/training/runTabs.ts:14`). | No `rootRunId` read was found. Branching sends `parentRunId` (`features/training/useBranch.ts:10`). | The tab can use `--lineage` and `rootRunId`. No flag. |
| Endpoint's unattached base model (#2000) | Endpoint pages (`training/endpoints/{id}` is relayed). | None found for `baseModel` on endpoints. `RegistryVersions.tsx:131` is a different field. | `ServingEndpointEndpoint.UnattachedBaseModel` (`ServingEndpointEndpoint.java:140-161`). The console does not show it. No flag. |
| Gateway experiment limits fix (#2054) | Rollout experiments. | Not a console change. | A server fix. It does not unblock the `rollout` flag, which waits on the Rollout service. |
| Figures and counts on rows (#2016, #2018) | Project and namespace lists. | See the rows above. | Counts come on the rows. |

## 5. Verify, hosted services, and farms

- **Registry bytes.** The registry now takes a model file up to 64 GiB and a model up to 256 GiB (0.13.0.adoc). Weights go straight to S3 (#2009) and upload a file at a time (#2006). The limits are read from the registry (`WeightsLimits`). The Verify plan's corpus is in the akka-verify PR #4 service (memory: `project_verify_hosted_services`, D1), not in the Optimize registry. No release change touches the Verify services. The one relevant pattern is in the release itself: each new data path gets its own platform permission (`capture-refinery/README.md:169`). D3 of the Verify plan puts Verify "on akka-optimize's pattern with `service-auth` as an artifact" (`service-auth/README.md:51` names `project.optimizeTraining.write`). The Verify parent will need its own permissions by the same rule.
- **Capture-refinery.** It is now a service the console reaches through the relay (#379). A hosted or per-project deployment needs the refinery route, not only the trainer. This matters for any plan that counts services per project.
- **Farm upgrade order for inference 0.7.1** (`rel-inference-v0.7.1.md`, "Upgrade"). A farm on 0.6.0 must, in order: remove every model and runtime on Ray 2.59; run `update-ray` with `ray_release: 2.61.0`; install 0.7.1 with `site`; then set the region's `remoteRuntime` to `0.7.1`. The farms run Ray with `RAY_AUTH_MODE=disabled`. Tyler should know that: the farms' Ray has no auth.
- **0.7.0 is not safe to leave installed.** It starts no model on a farm. No pin to 0.7.0 was found in `main` or at the v0.14.0 tag.
- **Hosted sessions and curations.** A hosted deployment on 0.13 needs the refinery service and the `project.optimizeCaptures.*` permissions before the console's Capture pages work.

## 6. Risks and open questions

1. **Version coupling.** Console `main` is consistent today (`minCliVersion` 3.0.87 and `optimizeVersion` cli/v0.12.2). When the next CLI ships, `optimizeVersion` and `minCliVersion` must change together with #2127. Otherwise the console tells users it needs a CLI that does not serve the refinery paths.
2. **Deployed services ahead of the CLI.** Any Optimize deployment already on v0.13 makes console `main` and CLI 3.0.87 fail on sessions and curations (B1). Ask whether any deployment is already on v0.13.
3. **Hidden aliases past 0.14.** The v0.14 tag keeps them. Decide before the next CLI whether they go (item 5).
4. **Release notes gap.** `v0.14.0` has no `0.14.0.adoc` page. The v0.14 notes list only runtime and trainer fixes. Any v0.14 behaviour change not in PR titles is unknown.
5. **Permission grants.** B2 and B3 depend on platform roles that this review did not inspect.
6. **Unverified.** Not run: a 3.0.87 CLI against a v0.13 deployment; a v0.13 deployment with no capture-refinery; the 422 from #2138 in the console's error display; the 3.0.87 `training models import` path against v0.13.
7. **Stale checkouts.** `ao-prs` `main` is 26 days behind. Its `infra/` pins (for example `inference-v0.4.0`) are stale. Use the tags or `origin/main`.
8. **akka/cli `go.sum`.** Lines 38-39 still list `cli/v0.12.2` after `go.mod` moved to v0.13.0. Run `go mod tidy` in the CLI release.
9. **Problems field type.** A CLI response struct changed `Problems` from `[]string` to `[]json.RawMessage` between `cli/v0.12.2` and `cli/v0.13.0` (`git diff cli/v0.12.2 cli/v0.13.0 -- cli/internal`). Its effect on printed output was not checked.
