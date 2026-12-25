# Responses to lightbend/kalix#17810 (Optimize in local console)

Draft for Tyler. Nothing here is posted. Every decision was made on 2026-12-10.

Sources: the issue text, `akka/cli` at `refs/remotes/origin/main`, `kalix-console` at `main` (read only), the epic `lightbend/kalix#16554` with its seven comments, and akka-optimize CLI v0.13.0 in the Go module cache.

Follow-up issues: each one names `lightbend/kalix#17810` and its item in its first line. None is filed yet.

---

## Decisions for Tyler

| Item | Decision | Owner |
|---|---|---|
| F2 | Decided: wait for #16554; no interim console change | Tyler |
| F8 | Decided: ask the platform team for a deployed router metrics source | platform team (to be named) |
| F14 | Decided: the recommended split | kalix-console |
| F11 | Decided: file the akka-optimize issue as drafted. Filed as akka/akka-optimize#2150. 2026-12-10, Patrik: an excluded use case needs no label. 2026-12-11, Tyler's reply proposes the manifest records what it leaves out (question 2, open). Follow-ups filed 2026-12-11 as sub-issues of #17810: lightbend/kalix#17837 (akka CLI freeze action; akka/cli has issues turned off) and #17838 (console Freeze form, Deploy dialog and diff). | akka-optimize |
| Finding 2 | Decided: the CLI checks for a new console on every start | akka/cli |
| Finding 3 | Decided: raise `minCliVersion` to 3.0.87 now | kalix-console |
| Finding 5 | Decided: publish the development build on every merge to main | kalix-console |

---

## F1. "No Optimize environment" does not name the Environment choice

**Current state.** The overview text tells the user to sign in with the akka CLI and to make the Optimize project the context's project. A new browser tab reads the Local environment, and the text appears only when the tab does not read the akka CLI. The text does not say which environment the tab reads.

**Recommended answer.** Name the environment the tab reads, and add a control that switches the tab to the akka CLI. Keep the sign-in and project advice for the akka CLI state only.

**Owner.** kalix-console. Fixed in the console on `tyler/optimize-messages`.

---

## F2. How a user finds Akka Optimize as a platform service

**Current state.** `akka/cli` `internal/companion/clicontext/probe.go` lists the routes of the CLI context's project and probes each route with `akka optimize status`. The first route where an Optimize service answers is the Optimize found. The probe checks each route without a credential first, and sends the login token only to a route that answers as Optimize. `cmd/akka/localutil/optimize_project.go` already serves `/api/optimize/projects` and `/api/optimize/project`, which choose a project without changing the CLI context. The console does not call those routes.

**Recommended answer.** Two steps, which follow the epic.

1. Interim: the console calls `/api/optimize/projects` and `/api/optimize/project`, so choosing an Optimize project does not change the CLI context for other commands. This is a recommendation. It uses routes that exist today.
2. Target: the epic `lightbend/kalix#16554` defines Optimize as a `KalixSystemServiceInstall` in a project namespace, with a region catalog and an org gate `systemServices: optimize: allowed`. The epic's comments say customers reach Optimize through `akka optimize` commands, and that system services are not reached through ordinary service routes. Under the epic, discovery becomes a region read, and the route scan is retired. This is a recommendation for the epic's owners to confirm.

The route scan is a stopgap. It must not become the way customers reach system services, which the epic's comments rule out.

**Decided (Tyler, 2026-12-10).** Wait for `lightbend/kalix#16554`. The console keeps following the CLI context until Optimize is a system service. No interim console change.

**Owner.** Epic owners `olofwalker` and `pvlugter` for the target. akka/cli and kalix-console for the interim.

**Follow-up.** None. The work belongs to `lightbend/kalix#16554`.

---

## F3. The akka CLI choice reports "the CLI did not answer" when `--enable-optimize` is off

**Current state.** Without `--enable-optimize`, `GET /api/companion/environment` answers 404 "Akka Optimize is not enabled". The console treats every failed read of that route the same way, and shows "could not be read" with a retry. The `akka/cli` route is `internal/companion/` and the console gate is `src/core/scope/cliState.tsx`, `cliStateText(undefined)`.

**Recommended answer.** Show the not-enabled reason and the restart command, as the console already does for other Optimize reads. Retry does not help this case and should not be offered.

**Owner.** kalix-console. Fixed in the console on `tyler/optimize-messages`.

---

## F4. Optimize sections show without `--enable-optimize`

**Current state.** `akka/cli` `internal/companion/modules.go` `capabilities()` reports the `optimize` module and the `/environment` route as enabled and available, whatever the flag says. The flag is hidden: `cmd/akka/local.go` calls `MarkHidden` on it (line 324), so `akka local console --help` does not list it. The flag's help text says "If enabled, the local console shows Akka Optimize".

**Recommended answer.** The CLI reports `optimize` as not available when the flag is off, with the reason "start the local console with --enable-optimize". The console shows that reason in its module gate. The flag should appear in help.

**Owner.** akka/cli for the capability report and the help text. kalix-console for the module gate. Both fixed on the branches named in the handling list (akka/cli fix on `tyler/optimize-feedback-cli`, console on `tyler/optimize-messages`).

---

## F5. The Budgets page shows spend, not budgets, in Production

**Current state.** In Production the page shows spend so far in the month and a forecast for each scope. Budget amounts, thresholds and actions are grayed without a reason. The CLI's answer already carries `budgetsUnavailable`.

**Recommended answer.** Name the page for its figures, such as "Spend this month" with "Forecast", and state that no budgets are kept.

**Owner.** kalix-console. Fixed on `tyler/optimize-layout`.

---

## F6. The Glossary button appears on some pages only

**Current state.** The button shows only while the page renders at least one `<Term>`. Most pages render none, so the button comes and goes with the data.

**Recommended answer.** Put the Glossary in a fixed place on every page, such as the top bar, and list the current page's terms first.

**Owner.** kalix-console. Fixed on `tyler/optimize-layout`.

---

## F7. Inference › Models is capped at a reading column

**Current state.** The Models view requests `width="column"`, which caps the page at about 1000 px, so a wide table scrolls sideways.

**Recommended answer.** Use `width="full"`, as the layout rule specifies for a page whose main content is a wide table.

**Owner.** kalix-console. Fixed on `tyler/optimize-layout`.

---

## F8. Inference › Gateway latency needs a local gateway

**Current state.** `akka/cli` `internal/companion/gatewaylive/latency.go` reads the destination duration histogram from the router the console has on this machine (`a.opts.Router`). When no such router is read here, the code answers 404 with `latency-unavailable` and the reason "The console does not receive this environment's gateway router metrics." The live stream has the same gap, because its sources `agentgateway` and `gateway-router` are `unconfigured`. The console's error reader shows the code instead of the reason, which is the console part of the fix.

The CLI has no source for a deployed gateway's metrics. The file does not read the platform's metrics.

**Recommended answer.** Show the reason, drop retry for this condition, and state once on the Gateway page that live figures and latency need a local gateway for a deployed environment. Reading a deployed router's metrics from the platform's metrics is a separate platform decision.

**Decided (Tyler, 2026-12-10).** Ask the platform team for a read of a deployed gateway router's metrics. The CLI's latency read follows their answer. Until then the console says a local gateway is needed.

**Owner.** Platform team, to be named. akka/cli owns `latency.go`.

**Follow-up.** One issue, first line: "Raised in lightbend/kalix#17810 (F8)." Not filed.

---

## F9. Use cases: selecting and opening rows is hard to use

**Current state.** A row opens its details under the row or in the side tray, depending on the viewer's Details preference and the viewport. Each row also has an "Open" command. The tray links to the use case page. Smaller use cases fold into a summary row whose click unfolds it. The no-use-case row has a click that does something different from the other rows.

**Recommended answer.** One way to open a use case, the same on every row, in one place. Make the fold row and the no-use-case row look different from use-case rows.

**Owner.** kalix-console. Fixed on `tyler/optimize-layout`.

---

## F10. The Freeze form does not say what a tag or a backend is

**Current state.** The form asks for a Tag and a "Backend for <label>" per use case, with no help. In akka-optimize 0.13.0 the tag names the manifest version and is bound once. A backend is an id that the gateway router writes into the manifest's route header. The gateway's own configuration decides where that header value goes. Nothing checks the id.

**Recommended answer.** Name the tag "Manifest name" in the form. Say what a backend is. Offer the known values (deployed backends, destination records, ruleset destination labels) and show the model a destination record names. Suggest the label as the backend when no known value applies, and warn while the id has no destination record.

**Owner.** kalix-console. Fixed on `tyler/optimize-routing-flow`.

---

## F11. A freeze needs a label on every use case

**Current state.** The freeze is refused while any use case in the working set has no label. The akka-optimize CLI v0.13.0 (`internal/command`) offers `freeze --as TAG --backend LABEL=BACKEND` and no option to leave a use case out. Traffic below the threshold is dropped by a freeze, because it never formed a use case. The working set source is `gateway-router/.../WorkingSetEntity.java`, which is not in this checkout. The statement is from the issue and was not re-read here.

**Recommended answer.** Ask akka-optimize to let a freeze leave out chosen use cases, or use cases below a traffic share, and to have the manifest decline them the way it declines traffic no use case matches. The text is below.

**Decided (Tyler, 2026-12-10).** File the text below as drafted.

**Owner.** akka-optimize team.

### Issue draft for akka-optimize

**Title:** Let a freeze leave out chosen use cases or those below a traffic share

**Body:**

Raised in lightbend/kalix#17810 (F11).

A freeze is refused while any use case in the working set has no label. The working set supports `label`, `unlabel` and backend assignment. It has no operation that removes or excludes a use case. Traffic below the threshold is dropped by a freeze because it never formed a use case, so the only way to freeze a small use case is to give it its own label and a backend.

Request: a freeze accepts a list of use cases to leave out, or a minimum traffic share below which use cases are left out. The manifest declines the traffic of those use cases, as it already declines traffic that matches no use case. The manifest writes no backend for that traffic, and the gateway's own configuration decides where it goes.

Current workaround: give the small use case its own unique label and the same backend as another use case, such as the default one.

Questions:
1. Does an excluded use case need a label at all?
2. Should the exclusion be recorded in the manifest, so `manifests diff` shows it?

---

## F12. Deploy a manifest from the console

**Current state.** The console's Optimize write actions are `veto`, `label`, `freeze`, `catalog-check`, `catalog-publish` and a few training actions (`modules/optimize/optimize/actions.ts`). Deploying a manifest is not one of them, so the freeze loop ends in the terminal. The terminal reads the address from `AKKA_OPTIMIZE_URL` only, because `optimizeCommand` in `akka/cli` `cmd/akka/optimize.go` passes `optimize.EnvironmentAddress`, and the code comment ties that to `lightbend/kalix#16554`.

**Recommended answer.** Add Deploy to each manifest after the work in F10 and F13. Before the deploy runs, show what it changes: the manifest becomes the only routing manifest and replaces the live one. Show the manifest's route header and backends, and its diff from the working set. State that the gateway needs a route for each backend value of the route header. Offer a rollback to the previously live manifest. The `akka optimize` command should find Optimize through the context's project, as the console does (see F2).

Until Deploy is in the console, the freeze dialog should end with the command and the address.

**Decided (Tyler, 2026-12-10).** Deploy ships in the next console release, with kalix-console #2126.

**Owner.** kalix-console for the UI. akka-optimize for the manifest operations, which exist in the CLI.

---

## F13. Destination records can be written only from the terminal

**Current state.** A deploy that sends to a backend with no destination record goes through with a warning, and the model is not checked. The fix is `akka optimize routing-destinations apply <id> --model <ns/name:vN> --description "..."`. The model must be a registry version, not an alias. The console's Destinations block is grayed behind the `routing-use-cases` flag, and its form sends `kind`, `provider` and `providerModel`, which the 0.13.0 record does not take.

**Recommended answer.** The console writes a destination record in the 0.13.0 shape (model and description). Keep the provider fields for a later release. Offer to record a destination from the deploy warning, and from the Freeze form for each backend with no record.

**Owner.** kalix-console. Fixed on `tyler/optimize-013-console`, with B3 and B2.

---

## F14. Which Optimize tasks the console covers and which stay in the terminal

**Current state.** The console's write actions cover `veto`, `label`, `freeze`, the pricing catalog check and publish, and some training actions. The `akka optimize` tree (akka-optimize CLI v0.13.0, mounted by `akka/cli`) covers far more. Its top-level commands include `use-cases`, `routing-classifiers`, `routing-destinations`, `routing-experiments`, `routing-pipeline`, `routing-previews`, `manifests`, `pricing-catalog`, `captures`, `datasets`, `runs`, `models`, `endpoints`, `base-models`, `distillations`, `evaluations`, `accelerators`, `cluster` and `namespaces`. The issue also names `rulesets apply`, `rulesets rules apply`, `priority` and `delete`, which are in the tree the issue describes.

**Recommended split.** This is a recommendation.

- Console: reading the dashboards and the use cases; labelling, vetoing and freezing; deploying and rolling back a manifest (F12); recording a destination (F13); the catalog check; creating a training project and choosing a base model.
- Terminal, with a pointer from the console at the point of need: ruleset writes and rule priority and deletion, until the console has a viability entry for them; bulk writes that take a file (`apply -f`, `create -f`, dataset and pricing imports); cluster and accelerator administration; namespace and alias administration; and batch evaluation and analysis.

Where a task stays in the terminal, the console names the command and the address it needs (`AKKA_OPTIMIZE_URL` until F2 lands).

**Decided (Tyler, 2026-12-10).** The split above is approved. Full parity with the CLI is not a goal.

**Owner.** Tyler (product). The console and akka-optimize carry out the split.

**Follow-up.** One issue, first line: "Raised in lightbend/kalix#17810 (F14)." Not filed.

---

## B1. Savings fails with "Invalid type: Expected Object but received Object"

**Current state.** The CLI returns `"opportunities": null` when a period has no opportunity, because a nil Go slice encodes as `null`. The console's schema requires an array. The console's error reader shows the union's own issue, not the nested one.

**Recommended answer.** The CLI starts the list as an empty slice (`opps := []Opportunity{}`) in `internal/companion/tokenomics/efficiency/production.go` and adds a test for a period with no opportunity. The console shows the path and message of the deepest issue.

**Owner.** akka/cli fixes the list on `tyler/optimize-feedback-cli`. The console shows the error detail on `tyler/optimize-messages`.

---

## B2. Inference › Gateway shows "Capture: None" while capture is on

**Current state.** The console reads `pipeline.captureTargets` and defaults it to an empty list, which shows "None". The router does not send that field in 0.13.0. Capture is in the chains, and `recordsSpend` is true.

**Recommended answer.** Derive Capture from the chains' capture stages, such as `object-storage`, and drop `captureTargets` from the schema. A missing field must not turn into "None".

**Owner.** kalix-console. Fixed on `tyler/optimize-013-console`, with B3.

---

## B3. Training › Sessions and Curations fail against akka-optimize 0.13.0

**Current state.** akka-optimize 0.13.0 moved sessions and curations to capture-refinery. The trainer answers 410 Gone for those paths. The console still reads and writes them on the trainer. The CLI's embedded akka-optimize CLI is v0.12.2, and its `sessions` and `curations` commands also call the trainer. Only the standalone 0.13.0 binary reaches capture-refinery.

**Recommended answer.** The console reads and writes sessions and curations on capture-refinery. The CLI moves to akka-optimize CLI v0.13.0, which go.mod does not yet have.

**Owner.** akka/cli moves the embedded CLI on `tyler/optimize-0.13`. The console moves its calls on `tyler/optimize-013-console`.

---

## Finding 1. Console sign-in fails with CLI 3.0.86

**Current state.** Fixed in `akka/cli#373`, in the `cli-3.0.87` tag. The tag exists in the local checkout. Homebrew still served 3.0.86 on 2026-12-09.

**Recommended answer.** Sign in with the CLI in a terminal until Homebrew serves 3.0.87. Confirm the Homebrew formula date.

**Resolved.** Homebrew (`akka/homebrew-brew`) has served 3.0.87 since 2026-12-09.

**Owner.** Release process for the Homebrew tap. The issue does not name an owner.

---

## Finding 2. The latest console needs `--force-asset-check`

**Current state.** From `akka/cli` `cmd/akka/local.go` on `origin/main`. On every start, the CLI replaces the installed console with the console bundled in the CLI when the bundled one is newer (`ReplaceWithBundled`). A console released after the CLI is found only by reading `latest.json`, and that read runs when `ShouldCheckForUpdates` says a week has passed, or when `--force-asset-check` is passed. A failed read of `latest.json` stops the start with an error.

**Decided (Tyler, 2026-12-10).** The CLI reads `latest.json` on every start, with a short timeout. A failed read prints one line and the start continues. A version the user declined is not offered again until a newer one appears.

**Owner.** akka/cli.

**Follow-up.** One issue, first line: "Raised in lightbend/kalix#17810 (Finding 2)." Not filed.

---

## Finding 3. Many new features are grayed in Production until `minCliVersion` is raised

**Current state.** `kalix-console` `apps/local-console/min-cli-version.json` sets `minCliVersion` to 3.0.85. `src/core/cost/optimizeFeatureList.ts` withholds about twenty capabilities, each tied to an `akka/cli` pull request from #315 to #344. The issue states that these are in 3.0.87. The file also names `optimizeVersion` `cli/v0.12.1`, and `akka/cli` `go.mod` pins akka-optimize CLI v0.12.2.

**Recommended answer.** Raise `minCliVersion` to 3.0.87 and remove the flags, as the file's own comment describes. Raising to 3.0.87 does not bring akka-optimize 0.13.0 into the CLI. That needs the B3 move. Each flag's removal is in the same change as its routes.

**Decided (Tyler, 2026-12-10).** Raise `minCliVersion` to 3.0.87 now in one kalix-console PR, removing the 12 flags whose akka/cli PRs shipped in 3.0.87. The flags for akka/cli #368 and #371 stay until a release carries them. The B3 move (akka/cli #379) is merged and ships in the next CLI release, with kalix-console #2127 after it. The PR says "Part of lightbend/kalix#17810"; no separate issue.

**Owner.** kalix-console for the flags. akka/cli for the embedded version.

**Follow-up.** A kalix-console PR, not an issue.

---

## Finding 4. The CLI and console are one Optimize release behind the service

**Current state.** The service runs akka-optimize 0.13.0 (released 2026-12-08). The CLI pins v0.12.2. The console names v0.12.1. 0.13.0 adds trainer and registry features, and it moved sessions and curations (B3).

**Recommended answer.** Move the CLI to v0.13.0 (B3) and the console's `optimizeVersion` to match, in the same release.

**Owner.** akka/cli and kalix-console.

---

## Finding 5. The development console is old

**Current state.** `akka local start --development` loads the console named in `development.json` (`akka/cli` `cmd/akka/local.go`, line 220). In kalix-console, `.github/workflows/publish-local-console-development.yml` publishes that file and runs only by `workflow_dispatch`. It has no runs. The last development build came from the push-triggered workflow on 2026-10-01, before the release workflow changed (kalix-console #1993, #2000). The release channel is at 2026.12.0.

**Decided (Tyler, 2026-12-10).** Publish the development build on every merge to main, by adding a `push: main` trigger to that workflow. The build's concurrency group already allows one upload at a time.

**Owner.** kalix-console.

**Follow-up.** A kalix-console PR, not an issue.

---

## Reply comment for lightbend/kalix#17810

Draft. Post after Tyler approves. Follow-up links are to be added once each issue is filed.

> Thanks for the detailed notes. Each item is handled as follows.
>
> **Fixed in akka/cli:** B1 and F4 in akka/cli#378 (merged). B3, with B2 and F13, in akka/cli#379 (merged): the CLI moves to akka-optimize CLI v0.13.0, which also covers Finding 4. Both ship in the next CLI release. The F8 error code is in akka/cli#381. Finding 1 is fixed in akka/cli#373, shipped in 3.0.87, which Homebrew now serves.
>
> **Fixed in the console:** F5, F6, F7 and F9 in kalix-console#2125 (merged). F1, F3, F4 and F8 (the error reason), and the B1 error detail, in kalix-console#2124. F10, F12 and F14 in kalix-console#2126. B3, with B2 and F13, in kalix-console#2127, which merges after the CLI release that carries akka/cli#379.
>
> **Answered here:**
> - F2 (how to find Optimize): no interim change. The console follows the CLI context until Optimize is a system service under lightbend/kalix#16554.
> - F8 (deployed gateway latency): the console says a local gateway is needed. Reading a deployed router's metrics needs a platform source: [link once filed].
> - F11 (freeze without labels): akka-optimize issue [link once filed].
> - F12 (deploy from the console): Deploy ships in the next console release, with kalix-console#2126.
> - F14 (console or terminal): the console covers reading the dashboards and use cases, labelling, vetoing, freezing, deploy and rollback, destinations, the catalog check, and training setup. Ruleset writes, bulk file writes, cluster, accelerator and namespace administration, and batch evaluation stay in the terminal, and the console names the command where it is needed: [link once filed].
> - Finding 2 (`--force-asset-check`): the CLI will check for a new console on every start, and a failed check will not stop the start: [link once filed].
> - Finding 3 (grayed features): the console raises `minCliVersion` to 3.0.87, so the features served by 3.0.87 show in Production: [PR link once opened].
> - Finding 5 (development console): the development build will be published on every merge to main: [PR link once opened].

---

## Follow-ups to file

Each one names `lightbend/kalix#17810` and its item in its first line, and becomes a sub-issue of #17810. akka/cli and kalix-console have issues turned off, so their follow-ups are filed in lightbend/kalix and name the repository.

| Item | Filed in | Code in | First line |
|---|---|---|---|
| F8 | lightbend/kalix | platform, then akka/cli | Raised in lightbend/kalix#17810 (F8). |
| F11 | akka/akka-optimize | akka-optimize | Raised in lightbend/kalix#17810 (F11). |
| F14 | lightbend/kalix | kalix-console | Raised in lightbend/kalix#17810 (F14). |
| Finding 2 | lightbend/kalix | akka/cli | Raised in lightbend/kalix#17810 (Finding 2). |

PRs, each saying "Part of lightbend/kalix#17810": Finding 3 (`minCliVersion` 3.0.87) and Finding 5 (development build on push to main), both in kalix-console.
