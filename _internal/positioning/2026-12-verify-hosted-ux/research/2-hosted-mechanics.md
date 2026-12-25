# Hosted mechanics that the Verify UX must reflect

Research for the 2026-12 Verify hosted UX work. Read-only. No repository was edited, committed or switched.

Sources are cited as `repo:path:line`. Repository roots:

- `AKKA-CLI` = `C:\Users\tyler\akka-cli-src`. Its working copy is at `6497c62`, which predates the plan's
  `401a48b8`. The files below were read with `git show origin/main:<path>`, which holds them.
- `KC` = `C:\Users\tyler\kc-review-main` (kalix-console, commit `635e9e781`).
- `AKKA-OPT` = `C:\Users\tyler\akka-optimize-registry` (akka/akka-optimize, HEAD `a8a2cc18`).
- `AI-CONSOLE` = `C:\Users\tyler\ai-console`.

Lines marked **Inference** are conclusions drawn from the cited facts, not statements in a source.

---

## 1. The precedent: hosted Akka Optimize

### 1.1 How the local console reaches a hosted Optimize

The chain, from browser to service:

| Step | Mechanism | Source |
|---|---|---|
| Browser to CLI | The console calls `/api/optimize/<area>/…` on the local companion. Every route passes `onThisMachine`, which refuses a caller not on this machine with 403. | `AKKA-CLI:cmd/akka/localutil/optimize_api.go` (`onThisMachine`, line 1212) |
| CLI to service | The relay allowlists every read path (`allowedReads`) and every write (`allowedWrites`). Answers pass through untouched. The relay client does not follow redirects. | `optimize_api.go:94-184` (reads), `:332-417` (writes), `:720` (client) |
| Address | The relay resolves one service's address in this order: (1) the variable that names it (`TRAINER_URL` and siblings, then `AKKA_OPTIMIZE_URL`); (2) the address the companion's context check found; (3) the project the console chose; (4) while a check runs or cannot conclude, a 503 answer; (5) the local default. | `optimize_api.go:704-711` (`UseResolver` comment) |
| Credential | A read of an address from (1) to (3) carries the CLI login's access token. Only the local default may carry the development token. | `optimize_api.go:1176-1200` (`bearer`) |
| Token form | The `kxa_` prefix is stripped before the `akka optimize` command sends the bearer value. | `AKKA-CLI:cmd/akka/optimize.go:23-35` (`optimizeToken`) |

Identity note: the console never holds a token. The companion holds the CLI's login (`optimize_api.go:1176`, comment: "The browser can't call them itself: they need a token it doesn't have").

### 1.2 How the user chooses the environment and project

Two mechanisms exist in the code. They differ in who decides.

| Mechanism | Who decides | Where it lives | Persists |
|---|---|---|---|
| CLI current context (`akka config use-context <name>`) | The user, in a terminal | `AI-CONSOLE:docs/plans/cli-context-environment/plan.md` §2; `KC:apps/local-console/src/core/scope/cliEnvironment.ts:1-16` | In the CLI config file |
| Console project chooser, `POST /api/optimize/project` with `{project, host}` | The user, in the console | `AKKA-CLI:optimize_project.go:177-258` | In memory only (`a.choice`, `optimize_project.go:94-103`). The comment says the choice "never reaches the CLI's own configuration" (line 77). |

**Fact.** The kalix-console checkout contains no call to `/api/optimize/project` or `/api/optimize/projects`. A grep across `apps/local-console/src` finds none. The UI follows the CLI context and tells the user to run `akka config use-context` (`KC:apps/local-console/src/core/scope/cliState.tsx:172-177`).

**Fact.** The console's per-tab environment choice is kept in `sessionStorage` under `scope.environment`. It defaults to Local (`KC:apps/local-console/src/core/scope/environment.tsx:1-22`).

Rules the chooser enforces (`optimize_project.go`):

- A project is looked up by id or name. Ambiguity answers 409 and asks for the id (`:215-233`).
- A route is accepted only when its host is a single DNS name under the primary region's apps domain, and it sends `/v1/training` to a service of the same project (`checkRoute`, `:285-306`).
- A typed host must be `https`, with no port, path, query, userinfo or IP address (`parseEnteredHost`, `:308-343`).
- A typed host is refused while `TRAINER_URL` or `AKKA_OPTIMIZE_URL` is set (`:215-220`).

### 1.3 The states the UI shows

The companion's check reports one state for the context's Optimize (`AKKA-CLI:internal/companion/clicontext/clicontext.go:49-69`). `KC:apps/local-console/src/core/scope/cliEnvironment.ts:20-30` mirrors the same eight values. The menu's button text comes from `KC:apps/local-console/src/core/scope/EnvironmentMenu.tsx:111-150`.

| State | Button text | Heading shown (`KC:…/core/scope/cliState.tsx`) | Action |
|---|---|---|---|
| `no-context` | `akka CLI: none` | "No akka CLI environment." (line 67) | `akka auth login` |
| `signed-out` | the context name, warning icon | "Signed out of <env>." (line 74) | `akka auth login --context <name>` |
| `unreachable` | `<context> · Unreachable`, blocked icon | "The akka CLI context <name> couldn't reach <host> or list its project's routes." (line 82) | Check again |
| `no-project` | the context name, warning | "<context> names no project." (line 89) | `akka config set project <name>` |
| `refused` | the context name, warning | "Your account has no role in <project>." (line 96) | Ask an owner of the project for any role |
| `no-optimize` | the context name | "No Optimize answers in <project>'s routes." (line 102) | Check again, or switch context |
| `checking` | the context name, with a spinner state | "Looking for Akka Optimize in <project>'s routes." (line 109); "The first check can take up to 20 seconds." | None |
| `reachable` | the context name, success icon | "Optimize answers at <host>." (line 118) | None |

Timing facts:

- The console polls `GET /environment` every 5 seconds and on window focus (`cliEnvironment.ts:13`).
- The companion keeps a reachable result 5 minutes, a no-Optimize result 10 minutes, and any other result 30 seconds (`clicontext.go:20-28`).
- A check that cannot conclude keeps an address found before (`clicontext.go:14-18`).

### 1.4 What a deployed environment shows against a local one

- Local is a fixed row. The menu offers `Local`, `Local sandbox…` and `akka CLI: <context>` (`EnvironmentMenu.tsx:281-334`).
- While a remote environment is chosen, a page that reads Local only states so above its content. The content is dimmed and inert. The comment reads: "since it is Local's and not the environment's" (`KC:apps/local-console/src/core/mode/ModeScreen.tsx:30-36`).
- Only three Verify pages render through `ModeScreen`: `modules/verify/human/EventPage.tsx`, `traces/ActivityDetail.tsx` and `verdicts/VerdictDetail.tsx` (grep of `modules/verify`).
- Verify pages that read the environment through `useScope` are the conversations, evaluations, human and policies adoption pages (grep of `modules/verify`). Programs pages do not call `useScope`; they call `/api/verify/…` (`KC:apps/local-console/src/modules/verify/programs/api.ts:14`).

### 1.5 The cloud console

- `KC:apps/cloud-console` contains no Optimize or Verify page. A grep of all 491 files finds `optimize` or `verify` only in the email-verification routes, the README and `AGENTS.md`.
- Delineation open question 10 states the intent: the hosted Verify pages are served by `apps/cloud-console` and call the Verify route with the signed-in user's token (`AI-CONSOLE:docs/plans/hosted-services/delineation.md:375`).
- The plan's §5 lists the cloud console pages as work in kalix-console (`verify-services-plan.md:138`). Issue 17 says the pages ship per service (`verify-issues/17-cloud-console-pages.md`).

---

## 2. Auth and identity

### 2.1 What was found

| Item | Found | Location |
|---|---|---|
| `service-auth` source | Yes, full Java source | `AKKA-OPT:service-auth/src/main/java/akka/optimize/auth/` (11 files, 948 lines); also in the module cache copy `C:\Users\tyler\go\pkg\mod\github.com\akka\akka-optimize@v0.13.0\service-auth\` |
| `service-auth` tests | Yes | `AKKA-OPT:service-auth/src/test/…` (6 test classes) |
| `service-auth-testkit` | Yes | `AKKA-OPT:service-auth-testkit/src/main/java/akka/optimize/auth/testkit/` |
| `service-auth` git history | Last change `6b8f0ae3` (SDK 3.7.1, access token adjustments, #1595) | `git log -- service-auth` in `AKKA-OPT` |
| JWT signature and JWKS configuration | Not in `service-auth`. The endpoints carry `@JWT` and the SDK runtime rejects a request with no token (`AuthorizedEndpoint.java:17-27`). The JWKS setting was not found in any `application.conf` read. | |
| Platform permission catalogue | Not in the repository. `Permission.java:9-14` says the name "is not ours to choose". | |

Not found: a Verify-specific permission name registered with the platform. `AuthMode.java:26-30` says the `project-permission` mode refuses every caller until its names are registered upstream.

### 2.2 How a caller is identified

`Subject.parse` reads the access token's `sub` claim into one of five shapes (`Subject.java:29-88`):

| Shape | Pattern (from `Subject.Names`, lines 92-110) | Rule |
|---|---|---|
| `User` | `users/<uuid>/tokens/(refresh\|access\|session)/<uuid>` | Asked of the platform with the caller's own token |
| `ProjectToken` | `projects/<uuid>/tokens/<uuid>` | Compared with the control project's id |
| `ServiceIdentity` | `regions/<dns>/projects/<uuid>/services/<dns>` | Compared with the control project's id |
| `WorkloadIdentity` | `organizations/<uuid>/identityproviders/<id>/subject/…` | Refused (`owningProject` is empty, `Subject.java:57-63`) |
| `Unknown` | Anything else, including the development token `dev/local` | Refused with 403 |

Decision flow (`ControlProjectAuthz.java:184-208`):

- A missing token or a missing subject is refused with 403 (class comment, line 36).
- A `User` is admitted when the platform's answer contains a role (`ANY_ROLE`) or the named permission (`NAMED_PERMISSION`) (`admits`, `:226-240`).
- The platform is asked with `GET /kalix.io/v1/projects/<id>/permissions`, carrying the caller's token (`HttpManagementApi.java:48-49`). The answer holds `roleNames` and `permissions` (`ManagementApi.java`, record `Permissions`).
- The result is `Caller.Operator(name)`, where `name` is the `sub` claim as it stood (`ControlProjectAuthz.java:208`; `Caller.java:17-22`).

The `Caller.Operator` comment says the name is "kept as the name rather than as a rendered person" (`Caller.java:17-22`). No display name is stored by `service-auth`.

### 2.3 The three auth modes

`AuthMode.of` selects the rule (`AuthzConfig.java:36-52`, `AuthMode.java:50-66`):

| Configured `optimize.auth.mode` | Admits | Rule | Stated use |
|---|---|---|---|
| `allow-all` | Any authenticated caller | `AllowAllAuthz` | Local processes |
| `control-project` | Any holder of any role on the control project | `UserRule.ANY_ROLE` | What the deployments in `infra/` run (`AKKA-OPT:docs/architecture-breakdown.md:642`) |
| `project-permission` | Holders of the named permission, such as `project.optimizeTraining.read` | `UserRule.NAMED_PERMISSION` | Waits on platform registration of the names (`AuthMode.java:24-30`) |

With no mode set, a non-blank control project selects `control-project`. A blank one selects `allow-all` (`AuthMode.java:50-56`).

### 2.4 Caching and failure answers

- A management API answer is cached for `cache-ttl`. An answer with no roles is held for at most 10 seconds (`REFUSAL_CEILING`, `ControlProjectAuthz.java:106`). A failure is held for at most 5 seconds (`UNAVAILABLE_CEILING`, `:113`). A token without a `jti` is not cached (`:280-285`).
- A failure to reach the management API answers 503 with a retry time. A refused user answers 403 with a reason (`ControlProjectAuthz.java:263`; class comment line 36).
- Refusal text, `ControlProjectAuthz.java:~226`: "not authorised for <action>; this deployment admits callers with access to its Optimize control project" (`ANY_ROLE`), or "...it needs <permission> on this deployment's Optimize project" (`NAMED_PERMISSION`).

**Inference.** A user sees a 403 with that reason text when their account has no role, and a 503 with a retry time when the platform cannot be asked. The Verify UI can read these two answers as different states.

### 2.5 The identity a hosted Verify record would carry

| Record | Identity today (local) | Identity hosted | Source |
|---|---|---|---|
| Human decision | Stamped `identityProvider: "akka-cli"`, `rehearsal: true` (`AKKA-CLI:internal/companion/human/writes.go:29-33`) | The caller's `sub`, as `Caller.Operator.name` | `verify-services-plan.md` §2 row 9; `service-auth` above |
| Phase signature | `Signature` struct with no identity check (`AKKA-CLI:internal/companion/programs/cycles.go:161-166`) | The caller's `sub` | `verify-issues/02-auth-and-roles.md` |
| Bundle signature | Ed25519 key generated on the machine (`AKKA-CLI:internal/companion/policies/signoff.go:100`, `:193`) | A key per signer, held by the platform (plan §2 row 2) | Explainability ask 13 (section 3) |

**Inference.** The `sub` claim of a user token is a resource name, `users/<uuid>/tokens/access/<uuid>`. A token rotates. The record would therefore name a token-scoped resource, not a stable person. The UX that shows "who signed" needs a lookup from that name to a display name. No such lookup exists in the code read. `service-auth` says the name "can be resolved to a display name later" (`Caller.java:17-22`).

### 2.6 How roles map

Two separate role systems apply. They are not the same thing.

| Layer | Holds | Defined in | Checked by |
|---|---|---|---|
| Platform project access | Roles and permissions on the Akka project | Platform, read through `GET …/permissions` | `service-auth` (control-project and project-permission modes) |
| Program roles | Holder and delegate of each Verify role, with from-dates; read-only internal auditor | `programs` records (local: `AKKA-CLI:internal/companion/programs/roles.go`, `Term` type with `Start`) | Verify service role check (`verify-issues/02-auth-and-roles.md`) |

Local program roles are a file matched to the CLI login (plan §2 row 4; `verify-issues/02-auth-and-roles.md`). Hosted, the same role records are matched to the token's `sub`.

Issue 02 says a role check "reads a fixture" until `programs` exists (`verify-issues/02-auth-and-roles.md`). The Verify authorization rule therefore has two parts that a UI must show separately: whether the user may enter the project at all, and whether the user holds the program role the action needs.

---

## 3. The local fakes in plan §2, and what each asks for

### 3.1 Each fake and its hosted replacement

Line references for local code were checked on `AKKA-CLI` `origin/main`. Where the plan's line differs, the plan's number is used and marked.

| Local fake | Code | Hosted replacement | What a user sees and does | Waits on |
|---|---|---|---|---|
| Every bundle, output and pack is marked Rehearsal | `programs/outputs.go:79`, `:146` (`Rehearsal: true`); `policies/bundles.go:829`, `:896`; `programs/packs` | Hosted records carry no Rehearsal mark. Local ones keep it. | The local console shows a Rehearsal chip (see 3.2). A hosted record shows no chip. The user cannot promote a local record. | `controls` (plan §4.1) |
| Bundle signatures use an Ed25519 key per machine | `policies/signoff.go:100`, `:193` | A key per signer, held by the platform, published as OCI with cosign and an RFC 3161 timestamp | The sign step asks the user to sign with a platform identity, not a local key. Signing needs a login. | Explainability ask 13; platform ask 6 |
| Phase signatures are unsigned | `programs/cycles.go:161-166` | Records stamped with the caller's `sub` | A phase signature shows a named signer. Today it shows none. | Service auth (issue 02) |
| Roles are a file matched to CLI logins | `programs/roles.go` | Role records matched to the token's `sub` | Role holders are shown by their platform identity. A user without a role sees a no-access state. | Service auth; `programs` service |
| Legal holds and retention are advisory | `programs/holds.go:155-158` (`Advisory: true`, comment at `:155`), `:221`; `programs/evidence.go:35` | Enforced. A held record cannot be deleted or expired. | A hold blocks deletion in hosted mode. The UI must state that the hold is enforced, not advisory, and must name what it blocks. | `evidence`; ledger write (runtime-sdk ask 40) |
| A verdict's seal is an unkeyed checksum | `verdicts/verdicts.go:18-23` (comment: "unkeyed checksum, not a signature"; "the ledger is not tamper-evident") | A verdict refers to a ledger record by environment, record id and hash | A verdict shows the ledger record it points to. The seal is replaced by a reference. | runtime-sdk ask 40 |
| Production verdicts are not loaded | `verdicts/verdicts.go:9-10` ("Production verdicts come from the running system and are not loaded") | `evidence` reads each environment's governance ledger | Production verdicts appear for an environment the user can name. The read needs that environment's deployed ledger. | Installation asks 3 and 7 |
| Gateway configuration is a JSON file | `programs/outputs.go:21-26` ("JSON file written once, marked a rehearsal") | Written to `gateway-router` rulesets on the implementation signature | The gateway output becomes a ruleset the gateway loads. The user sees a deployed ruleset, not a file. | akka-optimize `gateway-router` accepting rulesets from `controls` (plan §5) |
| Attestation documents are local files | `programs/evidence.go` | Object storage | An attestation document is fetched by reference. Its bytes are not in the program folder. | `evidence` |
| Human decisions stamped `Rehearsal`, identity `akka-cli` | `human/writes.go:29-33` | Stamped with the authenticated overseer | The decision shows the overseer's identity, not "akka-cli". | `oversight` |
| Halts relay to the one service that owns them | `human/halts.go:172`, `:185` | Halts across services | A halt can name a scope wider than one service. Its state is queryable. | Runtime ask 14 |

### 3.2 The Rehearsal label the console already shows

- `KC:apps/local-console/src/modules/verify/programs/evidence/PackPages.tsx:61-66` renders a chip with the title "Made in the local console: a rehearsal of the pack hosted mode makes."
- `KC:apps/local-console/src/modules/verify/programs/sign/SignPages.tsx:79` renders "Signed in the local console with a key on this machine."

### 3.3 The asks, quoted with status

Each ask is in `AI-CONSOLE:docs/asks/`. Status lines are quoted from the file. Latest status is listed.

**Explainability ask 13, "Who signs, with which key"** (`AI-CONSOLE:docs/asks/explainability.md:299-316`)

- One-line meaning: a key per person and per role, bound to an identity provider, with a publisher workload identity, and a re-attestation when a locally signed bundle is published.
- Status 2026-11-05: "Partly met." Local sign-offs are defined (Ed25519, RFC 7638 thumbprint, `trust: "local"`, test only). A locally signed bundle is signed again in the hosted service.
- Remaining: "how a login maps to a signing key, key rotation and revocation are delegated to engineering, so the binding to an identity provider and the publisher workload identity are not defined."
- Status 2026-11-09: "Partly met, unchanged."

**Platform ask 6, "Publish signed bundles to the registry"** (`AI-CONSOLE:docs/asks/platform.md:115-135`)

- One-line meaning: publish a system's signed bundle layout to the OCI registry, with a cosign publisher signature and a timestamp as referrers.
- Status 2026-10-26: "Partly met by the akka-optimize `governance-contract` library." No CLI command or service calls it.
- Status 2026-10-27: "Deferred, per R&D: bundles are not published in this phase." It also states: "The runtime does not load, publish or know bundles."
- Status 2026-11-09: "Deferred, unchanged."

**Runtime-SDK ask 40, "Verify's evidence records kept in the governance ledger's storage"** (`AI-CONSOLE:docs/asks/akka-runtime-and-sdk.md:934-955`)

- One-line meaning: an SDK way for a service to append its own record types to the governance ledger, under the same storage, hash chain, retention, legal hold and export as runtime records, with each environment's ledger written by the `evidence` service.
- Status: none recorded in the file. The section ends with "Who needs it" and no status line. The ask is a request, not a tracked state.

**Installation ask 3, "The ledger is readable"** (`AI-CONSOLE:docs/asks/installation-asks.md`, item 3)

- One-line meaning: read the governance ledger over HTTP or the CLI with combinable filters and cursor paging, in dev mode and deployed services alike.
- Status 2026-11-05: "Answered by `akka services ledger records list` and `get`" (akka/cli#214, CLI 3.0.81).
- Status 2026-11-09: "Met."

**Installation ask 7, "Deployed services record and expose evidence"** (`AI-CONSOLE:docs/asks/installation-asks.md`, item 7)

- One-line meaning: a read path for a deployed environment's ledger and traces through the CLI with the user's login. The ledger stays off by default when deployed.
- Status 2026-10-27: "The R&D team will not switch the ledger on by default before load tests."
- Status 2026-11-05: "Partly met." The ledger read exists. "The CLI has no command that reads a deployed service's traces."
- Status 2026-11-09: "Partly met, unchanged."

**Platform ask 3, "Notifications and escalation delivery"** (`AI-CONSOLE:docs/asks/platform.md:52-72`)

- One-line meaning: email, Slack and Teams delivery of oversight events, with reminders and on-call escalation.
- Status 2026-10-26: "Open."
- Status 2026-11-09: "Open. Re-checked: no change in the documentation or in CLI 3.0.79 to 3.0.81."

**Runtime ask 14, "A scoped halt"** (`AI-CONSOLE:docs/asks/akka-runtime-and-sdk.md:404-432`)

- One-line meaning: a runtime halt across services for a scope (system, service or capability), exercised and lifted by a named principal, with state queryable.
- Status 2026-10-31: "Open. It blocks halts beyond one service."
- Status 2026-11-09: "Open." Tracked in part as lightbend/akka-runtime#6053, which covers one agent component only. "No pull request yet; nothing is released."

**Platform ask 1 (referenced by delineation, not by the plan)**: the production oversight inbox in Control tower. Status 2026-11-09: "Open." The product manager said on 2026-10-29 that the runtime epic is "'not now'" (`platform.md:7-30`).

---

## 4. Environments

### 4.1 Three separate things share the word "mode" or "environment"

| Term | Values | What it decides | Source |
|---|---|---|---|
| Console mode | `demo`, `production`, `production-rd` (labelled Demo, Production, Production for R&D) | Whether a part that cannot work on shipped interfaces says why. Production shows grayed parts with no text. | `KC:apps/local-console/src/core/mode/modes.ts:6-22`; `AI-CONSOLE:docs/plans/production-mode.md` §0 |
| Environment | `local`, or the akka CLI's current context | Where the console reads data: this machine, or a deployed environment | `KC:apps/local-console/src/core/scope/environment.tsx:20-24` |
| Environment label | The context's host, without its port and a leading `api.` | How the environment is named on screen | `AKKA-CLI:internal/companion/clicontext/clicontext.go:185-192` (`Environment` struct) |

**Fact.** The code defines no environment named Development or Production. An environment is whatever context the user has. Its name is the context name (`cliState.tsx:63`, `context`), and its host shows as the label.

**Fact.** `production-mode.md` uses "production mode" for the console mode, not for a deployed environment (`production-mode.md` §0, the table). The plan's `features/mode/viability.ts` path is now `KC:apps/local-console/src/core/mode/viability.ts`.

**Fact.** The environment choice is per browser tab. It starts on Local, and a reload keeps it (`environment.tsx:1-10`).

### 4.2 Environments in the Verify plan

- Verify records are written to the governance ledger of "the environment each record concerns" (`verify-issues/12-ledger-records.md:7`).
- Verdicts are kept "per control and environment" (`verify-issues/11-evidence-verdicts-compliance.md:7`).
- The plan's D4 says hosted areas key on the generated system id in `.akka/system.yaml`, not on a folder id (`verify-services-plan.md:178-180`). The environment is a separate key.
- Local verdicts sit in `.akka/verdicts/<environment>/` (`AKKA-CLI:internal/companion/verdicts/verdicts.go:5-8`). The directory name is the environment name, so the local model already keys verdicts by environment.

**Inference.** Hosted Verify addresses an environment by its ledger, and the console addresses it by the CLI context that reaches that ledger. The UX needs one name per environment that both views agree on. No document defines that name for Verify.

### 4.3 The sandbox

- The Verify sandbox is one container on ports 9190 to 9199 with no Akka login. Issue 19 gives 9190 `programs`, 9191 `controls`, 9192 `evidence`, 9193 `oversight`, and 9194 to 9199 held (`verify-issues/19-verify-sandbox.md`).
- The Optimize sandbox is one container on 9170 to 9175 (`delineation.md:106-109`).
- The companion's resolver can point `/api/verify/` at it (issue 19). It is a later step (`delineation.md:287`).

---

## 5. Local and hosted together

### 5.1 What the sources say

| Point | Source |
|---|---|
| The ruling, 2026-11-26: "Locally a program will reside in a folder, but it should eventually be hosted as a set of Akka services similar to how optimize works." | `AI-CONSOLE:docs/plans/hosted-services/delineation.md:3-5` |
| Moving a program is a later release | `verify-services-plan.md` §6 step 8; `delineation.md` §6 step 4 |
| After the move, the folder stays readable, and "the console reads the hosted program for that program and offers no writes to the folder" | `delineation.md:321-323` (§6 step 5) |
| Local bundles come along as read-only history marked Rehearsal, and the hosted line starts at its own v1 | `verify-issues/18-move-program-to-hosted.md`, Scope section |
| Whether rehearsal history comes along is open | `delineation.md:333-335` (open question 2), which cites decision 5 of 2026-11-22 and the ruling of 2026-11-25 as needing one reading |
| Hosted enforces; local is advisory | `delineation.md:177`, citing decisions.md of 2026-11-26 |
| A contract test suite runs against both the companion and the services | `delineation.md:284-287` |

**Conflict.** Issue 18 states as decided that rehearsal bundles come along as read-only history. Delineation open question 2 lists the same point as open. The plan does not resolve it. The UX cannot show a moved program's history until the question closes.

### 5.2 What a person with both sees

The sources do not describe this case. The following is derived from the code.

- The environment choice does not change the program folder. The program is read from the folder by `programs`, and the hosted program is read from the hosted service. Both are addressed under `/api/verify/…` (`programs/api.ts:8-14`).
- The companion will answer `/api/verify/` from folders or from the hosted service. One address answers both, and the CLI decides which (`AKKA-CLI:internal/companion/companion.go:128-132`).
- A user with a local program and a hosted program for the same system has two sets of records with the same system id. The sources do not say which set a page shows by default.

**Inference.** The UX must name which program a page reads, because the folder and the hosted service can both hold a program for one system.

### 5.3 Rehearsal and real

| Kind | Where it is made | Marked | Signed by |
|---|---|---|---|
| Rehearsal | The local console, on a developer's machine | Rehearsal chip (3.2) | A key on the machine (Ed25519) |
| Real | The hosted service, in an environment | No mark | A platform-held key, published with cosign and RFC 3161 (plan §4.1; explainability ask 13) |

Rehearsal bundles are never signed by a platform key today. The platform signing path is deferred (platform ask 6, section 3.3).

---

## 6. akka/akka-verify today

### 6.1 Pull requests

| PR | Title | State | Author | Branches | Note |
|---|---|---|---|---|---|
| #1 | Compliance platform service (Corpus browser, Risk Survey) | CLOSED | ennru | `003-survey-summary` | Replaced by #4 |
| #2 | feat: corpus import | OPEN, not draft | aludwiko | `corpus-import` | The plan says retire it when #4 lands (`verify-services-plan.md` §6 step 2) |
| #3 | feat: version and export finalized Risk Survey results | CLOSED | ennru | `004-risk-survey-result` | |
| #4 | Merge the corpus import into the corpus browser and the Risk Survey | OPEN, draft | aludwiko | head `corpus-survey-merge`, base `003-survey-summary` | +9,645 / -1,627 across 119 files |
| #5 | Corpus files and specifications for the next iteration | OPEN, draft | ennru | head `specs`, base `main` | +224,549 across 623 files |

Source: `gh pr list -R akka/akka-verify --state all`, and `gh pr view 4` and `gh pr view 5` (read-only).

### 6.2 What PR #4 contains

- A service under `compliance-tooling/`, package `akka.verify.compliance`. The PR body says the service reads the corpus "from entities, not from an in-memory bundle".
- Entities: `CorpusEntity`, `ControlEntity`, `CorpusFileEntity`, `SurveyEntity`. Views: `ControlsByRevisionView`, `SurveyDirectoryView` (from the plan §3 and the PR body).
- Corpus import: `POST /api/corpus/versions` creates an immutable version from a zip archive in the `framework/` layout. The PR body says the service "imports the bundled corpus on every start" (seed on start).
- A risk survey "pins the number and the digest of a corpus version and reads that version, also after a later import" (PR body).

### 6.3 The browser UI in PR #4

**Fact.** PR #4 ships a browser UI, built from TypeScript and served as static files.

| Item | Location |
|---|---|
| TypeScript sources | `compliance-tooling/frontend/src/`: `app.ts`, `control-detail.ts`, `control-search.ts`, `frameworks.ts`, `navigation.ts`, `survey-summary.ts`, `surveys.ts`, `widgets.ts` |
| Built assets | `compliance-tooling/src/main/resources/static-resources/`: `index.html`, `app.js`, `app.css`, `console-theme.css`, `control-detail.js`, `control-search.js`, `frameworks.js`, icons, fonts (Instrument Sans, Roboto Mono) |
| Page routes served by `BrowserEndpoint` | `/` , `/browse`, `/browse/framework`, `/browse/controls`, `/browse/control`, `/browse/surveys`, `/browse/survey`, `/browse/survey-summary`, `/assets/**` (`compliance-tooling/src/main/java/akka/verify/compliance/api/BrowserEndpoint.java:16-56`) |
| Access on the browser routes | `@Acl(allow = {})`, which denies every caller (`BrowserEndpoint.java:9`) |

**Fact.** The PR's OPEN-TOPICS.md, section "Access", asks: "Who serves the browser pages to a user?" and "Which rules decide who reads and edits a survey?" (`compliance-tooling/OPEN-TOPICS.md`, branch `corpus-survey-merge`). Its answer is open.

**Fact.** `SurveyAccess` "grants every admitted caller full access to every survey" (same file).

**Fact.** Playwright tests. The PR body reports "29 of 31 passed". Grep of the seven spec files gives 29 `test(` calls: `accessibility-security` 5, `control-detail` 3, `control-search` 2, `frameworks` 3, `snapshot-trust` 2, `survey-summary` 3, `surveys` 11.

**Inference.** The difference of two between 31 and 29 comes from tests generated in loops or helpers. The file list was not opened to confirm.

### 6.4 What the PR UI covers and what the console's Verify pages cover

| Area | PR #4 browser UI | Local console Verify (kalix-console `modules/verify`) |
|---|---|---|
| Corpus: frameworks, controls, control detail | Yes | Policies pages read the corpus through the companion (`AKKA-CLI:internal/companion/policies/corpus.go`) |
| Risk survey: list, create, summary | Yes | Policies and survey adoption (`modules/verify/policies/`) |
| Verdicts, compliance, evidence per control | No | Yes (`verdicts/`, `compliance/`) |
| Programs: setup, cycles, phase locks, sign, triggers, outputs, packs, evidence | No | Yes (`programs/`: `setup/`, `cycle/`, `sign/`, `triggers/`, `evidence/`) |
| Human oversight: queue, overseers, quality | No | Yes (`human/`) |
| Online evaluations, conversations, traces, replay | No | Yes (`evaluations/`, `conversations/`, `traces/`, `replay/`) |

So the PR UI covers the corpus and the survey, which are the two areas the console's policies pages also show. It has no page for verdicts, programs, signing, holds, packs, findings or oversight.

Visual difference, from the file lists: the PR UI uses a static HTML and TypeScript build with its own CSS (`app.css`, `console-theme.css`). The console uses React, the shared shell and its own components (`KC:apps/local-console/src/core/components/shell/`).

### 6.5 PR #5 and OPEN-TOPICS.md

- PR #5 is a draft with 623 changed files, authored by ennru. Its body reads "Not everything is fully consistent yet." The plan describes specs 01 to 05 and registry files (`verify-services-plan.md` §3). **Not checked in detail:** the specs themselves were not read in this research. Only the PR metadata and the head branch were read.
- `OPEN-TOPICS.md` is at `compliance-tooling/OPEN-TOPICS.md` on the `corpus-survey-merge` branch. It has 19 subsections under three sections: Corpus import (9), Surveys (9), and Build and packaging (1), plus a Verification section.
- The three hosted-design questions the plan cites are in that file: the seed replaces runtime changes (section "Corpus import", "The seed replaces runtime changes"), size of a corpus version (section "Size of a corpus version"), and file content in entities (section "File content in entities"). The file also has the access questions above.

---

## 7. Facts the UX must reflect

Each fact is stated, then the state it implies. The implied states are **Inference**.

1. **Two access checks.** A user passes the platform project check, then the program role check. The first answers 403 with a reason or 503 with a retry time (2.4). The second is a Verify role (2.6). **Inference:** a page needs a no-access state for each.
2. **Identity is a token name.** A signer or actor is named by a resource name, and a display name is not stored (2.2, 2.5). **Inference:** a display-name lookup is a dependency that no source defines.
3. **Environments have states.** The menu has eight states (1.3). **Inference:** every Verify page that reads a deployed environment needs the same eight states, with the same headings the console already shows.
4. **Local-only pages dim when a remote environment is chosen** (1.4). **Inference:** a Verify page that reads a folder shows the dimming, not an error.
5. **Rehearsal is marked and enforced only locally** (3.1, 5.3). **Inference:** a hosted record shows no chip, and a local one keeps its chip.
6. **Holds are advisory locally and enforced hosted** (3.1). **Inference:** the hold control differs by where the record lives, and the UI names which.
7. **Production verdicts are read from a deployed ledger.** That read depends on installation ask 7 (3.3). The CLI reads a deployed ledger but no deployed traces. **Inference:** the verdict view must show "not yet read" as a state.
8. **Signing waits on platform ask 6, which is deferred** (3.3). **Inference:** no hosted signing UI can be built to a release date from the sources read.
9. **Halts across services wait on runtime ask 14** (3.3). Today a halt reaches one service (`human/halts.go:172,185`).
10. **Notifications wait on platform ask 3** (3.3). **Inference:** no notification UI is buildable to a release date from the sources read.
11. **A moved program's history is unresolved** (5.1). **Inference:** the moved-program view cannot be designed until open question 2 closes.
12. **The cloud console has no Verify pages today** (1.5). Every hosted Verify page is new in that app.

---

## 8. Gaps

- The working copy of `AKKA-CLI` is behind `origin/main`. All `AKKA-CLI` facts above come from `origin/main`, read with `git show`. The plan's commit `401a48b8` exists in the repository (`git cat-file -e` succeeded).
- The JWKS or issuer configuration for the Akka access token was not found in `akka-optimize`. The SDK's `@JWT` annotation does the check, and the setting is platform-side.
- Platform permission names for Verify were not found.
- The ai-console plans `production-mode.md` and `cli-context-environment/` were read in part (the first 60 and first 120 lines). Later sections were not read.
- PR #5 specs were not read. Only its metadata and head branch were read.
- Kalix-console `kc-review-main` is one checkout. Its branch is not recorded in the sources read.

---

Report path: `C:\Users\tyler\competition\_internal\positioning\2026-12-verify-hosted-ux\research\2-hosted-mechanics.md`
