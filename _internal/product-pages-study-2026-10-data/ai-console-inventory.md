# Akka Agentic AI Platform: capability inventory from ai-console

Read on 2026-10-26 from `C:\Users\tyler\ai-console` (372 commits from 2026-09-24), its nested
`kalix-console` (branch `unified-console`, 770 non-merge commits), `akka-cli` (branch
`unified-console`, 228 commits past `main`) and `nexus` (tags and `origin/main` as fetched on
2026-10-24). Nothing was built, run or changed.

## How to read this file

**Status codes**

| Code | Meaning |
|---|---|
| (a) | In a released version, named in the cell |
| (b) | Built in the console or its companion (the `unified-console` branches, carried as bundles and not released) and working in demo mode |
| (c) | Planned, or asked of another team, and not built by that team |

A (b) row also gives the production-mode rating from `viability.ts`: **viable** (works on released
software), **partial** (part of the screen grayed) or **not viable** (the screen reads simulated
data). A screen the file does not list counts as viable.

**Release dates used**

| Release | Date |
|---|---|
| Akka runtime 1.7.0 / 1.7.1 / 1.7.2 | 2026-10-05 / 2026-10-06 / 2026-10-12 |
| Akka SDK 3.7.0-M1 / 3.7.0-M2 / 3.7.0 | 2026-10-07 / 2026-10-13 / 2026-10-16 |
| akka CLI cli-3.0.77 / cli-3.0.78 / cli-3.0.79 | 2026-10-06 / 2026-10-16 / 2026-10-20 |
| Akka Optimize (nexus) 0.6.0 / 0.7.0 / 0.7.1 / 0.8.0 / 0.8.1 / 0.8.2 / 0.8.3 | 09-29 / 10-05 / 10-06 / 10-11 / 10-15 / 10-19 / 10-20 |

cli-3.0.77 embeds Optimize CLI 0.7.1. cli-3.0.78 and cli-3.0.79 embed Optimize CLI 0.8.1. Optimize
0.8.2 and 0.8.3 are service releases with no matching `cli/` tag. Release notes for Optimize 0.9.0
exist on nexus `main`; the local clone has no `v0.9.0` tag.

**Dates** are the first commit that delivered the capability, from `git log` on the repo named.

**Path roots**

| Root | Path |
|---|---|
| `KC/` | `C:\Users\tyler\ai-console\kalix-console\apps\local-console\src\` |
| `CO/` | `C:\Users\tyler\ai-console\akka-cli\internal\companion\` |
| `CLI/` | `C:\Users\tyler\ai-console\akka-cli\` |
| `AC/` | `C:\Users\tyler\ai-console\` |
| `NX/` | `C:\Users\tyler\ai-console\nexus\` |

---

## Platform

### Console shell

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Unified console (left nav) | A user moves between pages grouped under Specify, Verify and Optimize, with Now and System above them. A viewer can switch to a tabbed row, and chooses whether details open in place or in a side panel. | (b) | 2026-10-06 | `KC/features/nav/nav.ts:101` |
| Console modes: Demo, Production, Production for R&D | Production mode keeps every screen and grays what does not work on released software. Production for R&D adds a panel naming what is missing and which team owns it. The first-run choice sets the mode and whether to start as a first user; a release build offers only the production modes. | (b) | 2026-10-01; three modes 2026-10-11; first-user choice 2026-10-24 | `KC/features/mode/viability.ts:49` |
| Console inside the akka CLI | The console and its companion API run in the `akka local` daemon on port 9889, so the akka CLI carries the console. The released CLI embeds a console with Services only. | (b) | 2026-09-26 | `AC/scripts/build-akka-with-console.sh` |
| Bottom bar | The bottom bar counts what needs attention and lists files the console wrote into a system's folder that git has not committed, each with a next step. | (b), viable | 2026-10-06 | `KC/features/writes/uncommitted.ts` |
| Range bar | Every time-based page reads one span chosen with a shared bar, kept in the address, and compares it with a prior period worded as a financial statement (Favorable, Unfavorable). | (b) | 2026-10-02 | `KC/features/period/RangeBar.tsx` |
| Sources and footnotes | Each figure names the read that produced it, and its qualifications appear as footnotes. | (b) | 2026-10-02; footnotes 2026-10-17 | `KC/features/optimize/evidence/Evidence.tsx` |
| DataGrid | Spreadsheet-type tables filter, total, page on the server and download every matching row as CSV. | (b) | 2026-10-17 | `AC/docs/plans/data-grid/decisions.md` |
| Help | Help at the foot of the nav explains how systems are found. Documentation opens doc.akka.io. An in-console guide to the console's use cases was added 2026-10-20 and reverted 2026-10-24. | (b) | 2026-10-14 | `KC/features/systems/HowSystemsAreFound.tsx` |

### Now

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Now › Needs attention | A user reads one list of everything that crosses a limit on any page, grouped by area and filtered by severity and page. | (b) | 2026-10-06 | `KC/features/now/attention.ts` |
| Now › Changes | A user reads what changed in the system since the last visit: commits to its folder, signed bundles, writes to an Optimize environment and the console's own writes. | (b) | 2026-10-06 | `KC/features/now/ChangeList.tsx` |
| Now › Get started | A new user gets a welcome, a checklist for building first or optimizing first, and a consent step before the console looks for Akka projects on the machine. Found projects are grouped by folder with the reason each was found. | (b) | 2026-10-11; consent and discovery 2026-10-20 | `KC/features/onboarding/now/GetStartedView.tsx` |
| Now › Cost card | Now states the system's own model cost for the period, from spend by the caller the system declares. | (b) | 2026-10-06; system's own cost 2026-10-19 | `KC/features/now/spend.tsx` |

### System and Agents

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| System selector, Manage systems | A user picks the active system from the Akka projects found on the machine or adds a folder, and every page scopes to that system. | (b), viable | 2026-09-26 | `KC/features/systems/SystemMenu.tsx` |
| System › Overview | The overview names the system by its registry id, with its owners and the regulatory obligations its risk survey derives, shown as framework tiles that open Controls. | (b) | 2026-10-06; obligations 2026-10-07 | `KC/features/systems/OverviewView.tsx` |
| System › App | A user opens the system's own UI, served by its own service, inside the console when the system describes it in `.akka/app.yaml`. | (b), not viable (no released `/akka:docs` writes the descriptor) | 2026-10-16 | `KC/features/systems/app/AppView.tsx` |
| System › Agents | A user sees every agent the system runs, Akka or not, with its identity, models, tools, MCP reachability, cost, and whether it calls models through the gateway. | (b), partial (only agents the runtime backoffice reports) | 2026-09-29; gateway use 2026-10-16 | `KC/features/agents/AgentsDirectory.tsx` |
| System › Services | A user sees every running service the system builds, and on a fresh install starts the build and run from here. | (b), viable | 2026-10-06 | `KC/features/systems/ServicesView.tsx` |
| System › Permissions | A user sees, per agent, the tools and MCP servers it may call. | (b), part grayed (the SDK does not report declared tools) | 2026-10-06 | `KC/features/systems/PermissionsView.tsx` |

### Playground

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Inference › Playground: judges | A user talks to a judge in a running service and reads each verdict. | (b), partial (judges work in production) | 2026-09-29 | `KC/features/playground/PlaygroundPage.tsx` |
| Inference › Playground: a model's playground | A user picks a served or registry model, and the console generates an Akka agent for it, runs it locally and opens a conversation with streamed replies, one judge per conversation, side-by-side preferences and past conversations. | (b), partial (needs a published serving address and a supported local run) | 2026-10-01; streaming 2026-10-05; registry models 2026-10-14 | `KC/features/playground/MadeAgents.tsx` |

### Ask (AI canvas)

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Ask | A user asks a question in plain language from a drawer in the top bar or the Ask page. Claude Code answers with a screen of tables, charts, traces and comparisons read from the system's records, and a screen can be saved as a dashboard. | (b), partial (asks need Claude Code and the ask-console skill) | 2026-09-24; Ask page 2026-10-07 | `KC/features/canvas/AskPanel.tsx` |

### Onboarding, install and environments

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Create a system | A user creates a system by name, writes its first spec, builds and runs it, and is pointed at its first trace. | (b) | 2026-10-11 | `KC/features/onboarding/create/CreateSystemDialog.tsx` |
| Run a skill | A user runs `/akka:specify`, `/akka:docs`, `/akka:clarify`, `/akka:plan` and `/akka:tasks` in a system's folder from the console, and reads back their status. | (b), grayed for a remote environment | 2026-10-07 | `KC/features/skills/RunSkill.tsx` |
| Connect Akka Optimize, Manage environments | A user finds the Optimize services in a project, tests them, and saves, edits or removes an Optimize environment. | (b) | 2026-10-11 | `KC/features/onboarding/environments/YourEnvironmentDialog.tsx` |
| Local Optimize sandbox | A user starts and stops a whole Optimize environment, gateway included, on the laptop through Docker. | (b) | 2026-10-11 | `KC/features/sandbox/LocalSandbox.tsx` |
| What unlocks next | Cost and Get started list each feature that waits on a setup step or a release, grouped by what it waits on. | (b) | 2026-10-11 | `KC/features/onboarding/readiness/WhatUnlocksNext.tsx` |
| Remote environment | A user picks a remote environment, which is the akka CLI's current context, signs in with device login, opens the hosted console for a project, and opens a project's training runs in TensorBoard. | (b), viable | 2026-09-29; CLI context 2026-10-16 | `KC/features/remote/SignIn.tsx` |
| Gateway on-ramp | A one-click local gateway from a published image, client snippets beyond OpenAI and Anthropic Python and curl, and a gateway path on every first-run outcome are analysed, with owners named. | (c) | analysed 2026-10-24 | `AC/docs/plans/gateway-onramp/use-cases.md` |

---

## Akka SDK and runtime

| Name | What a developer can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Guardrails | A developer writes checks that run before a model call, before an agent's response and before a tool call. Tool-call guardrails also cover remote MCP tools and know the tool's origin. | (a) SDK 3.7.0-M1; MCP tools in 3.7.0-M2; stable in 3.7.0; runtime 1.7.0 | 2026-10-07 | `AC/docs/handoff/shipped/sdk.md:18` |
| Classifiers | Code calls a named classifier for a score, label and confidence before a policy decides. | (a) SDK 3.7.0-M1 | 2026-10-07 | `AC/docs/handoff/shipped/sdk.md:20` |
| Scoped sanitizers | Sanitizers mask text at the model call, a tool result, the logs or the client, scoped to agents or roles. Session memory keeps the masked text. A failing sanitizer is its own failure reason. | (a) SDK 3.7.0-M1; failure reason in 3.7.0-M2; sanitization records in runtime 1.7.2 | 2026-10-07 | `AC/docs/handoff/shipped/sdk.md:21` |
| Evaluator components | An Evaluator or DurableEvaluator scores agent interactions. A binding can sample a share of interactions, evaluate failures, and take its own settings. | (a) SDK 3.7.0-M1; sampling and failures in 3.7.0-M2; settings in 3.7.0 | 2026-10-07 | `AC/docs/handoff/shipped/sdk.md:54` |
| Governance ledger | The runtime records interactions, tool-call intents, classifications, guardrail decisions, evaluations, sanitizations and the controls each node runs. The ledger is read over gRPC and filtered by control id. It is always on in dev mode and off by default when deployed. | (a) runtime 1.7.0; control filter, sanitization records and every way a request ends in 1.7.2 | 2026-10-05 | `AC/docs/handoff/shipped/runtime-cli.md:13` |
| Control ids | Guardrails, sanitizers and evaluators carry a `control-id` key, so each record names the row of the signed controls it implements. | (a) SDK 3.7.0-M1 | 2026-10-07 | `AC/docs/research/akka-sdk-3.7.0-2026-10-16.md:49` |
| LedgerClient, interaction ids | A component reads an interaction or its evaluations by id, and an agent's reply returns the id of its ledger record. | (a) SDK 3.7.0-M1 | 2026-10-07 | `AC/docs/handoff/shipped/sdk.md:30` |
| SPIFFE ACLs | A component accepts calls only from the services or components it names. | (a) SDK 3.7.0-M1 | 2026-10-07 | `AC/docs/handoff/shipped/sdk.md:22` |
| Agent identity headers | Every model request carries `x-akka-agent-id` and `x-akka-flow-id`, so the gateway attributes spend by agent and conversation. | (a) SDK 3.7.0-M1 | 2026-10-07 | `AC/docs/research/akka-sdk-3.7.0-2026-10-16.md:43` |
| Prompt-cache token counts | Token usage reports cached reads and writes, for request agents and autonomous agents. | (a) SDK 3.7.0-M1 and M2; runtime 1.7.2 | 2026-10-07 | `AC/docs/handoff/shipped/refresh-2026-10-13.md:49` |
| EvalKit in the TestKit | Eval experiments repeat runs, write a JSON report per experiment, and count an inconclusive result as not passed. | (a) SDK 3.7.0-M1 | 2026-10-07 | `AC/docs/research/akka-sdk-3.7.0-2026-10-16.md:56` |
| MCP structured tool output | An MCP endpoint tool returns a typed object with an output schema. | (a) SDK 3.7.0 | 2026-10-16 | `AC/docs/research/akka-sdk-3.7.0-2026-10-16.md:57` |
| Library components | A service lists the components it loads from libraries. | (a) SDK 3.7.0 | 2026-10-16 | `AC/docs/research/akka-sdk-3.7.0-2026-10-16.md:44` |
| `akka optimize`, `akka models` | The Optimize commands and model serving commands run from the akka CLI with its own login. | (a) cli-3.0.77 (Optimize 0.7.1); Optimize 0.8.1 in cli-3.0.78 | 2026-10-06 | `AC/docs/handoff/shipped/runtime-cli.md:5` |
| akka CLI additions | The CLI reports a service's component watermarks and check progress, supports workload identity for data management, and runs code check and `specify init` without prompts. | (a) cli-3.0.78 | 2026-10-16 | `CLI/` tag `cli-3.0.78` |
| Ledger CLI | `akka [local] services ledger records list` and `get` read the ledger from the command line. | (c) akka/cli #214 open; runtime #5915 merged after 1.7.2 | — | `AC/docs/research/main-capabilities-2026-10-15.md:63` |
| Interaction id header, trace context on model calls | `x-akka-interaction-id` joins a gateway exchange to one interaction, and W3C `traceparent` joins the gateway's trace to the agent's. | (c) merged on runtime `main` 2026-10-15 and 2026-10-16, in no release | — | `AC/docs/research/akka-sdk-3.7.0-2026-10-16.md:41` |
| Human oversight in the runtime | Human decisions as ledger records, a human principal on records, an SDK call to request a decision, tool calls that wait for approval, a scoped halt and a local API for pending events. | (c) Runtime asks 10 to 15; runtime issues #5336 and #5337 open | asked 2026-09-30 | `AC/docs/asks/akka-runtime-and-sdk.md:230` |

---

## Specify

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Build › Specs | A developer reads the system's specifications and each spec's next step, with the implement command to copy. | (b), viable | 2026-09-27 | `KC/features/specify/SpecsPage.tsx` |
| Build › Code | A developer reads the documentation `/akka:docs` generated, one diagram at a time, and any file in the system's folder. | (b), viable | 2026-09-27; Codebook 2026-10-03; one diagram at a time 2026-10-17 | `KC/features/specify/DocsPage.tsx` |
| Build › Exit conditions | A developer sees each exit condition with its checks and auditors, sets the conformance mode, and makes a condition a gate. | (b), viable; exit conditions are (a) in the akka CLI | 2026-09-27 | `KC/features/specify/ExitConditionsPage.tsx` |
| Build › Diagnose | A developer inspects a running service's components, entities, workflows, agent interactions and requests. | (b), viable | 2026-10-06 | `KC/routes/build.services.$serviceName.tsx` |
| Test › Integration | A developer lists every TestKit test by component, runs one test, a class or all of them, follows progress, and opens a failure beside its method source. | (b), viable | 2026-10-03 | `KC/features/testing/IntegrationPage.tsx` |
| Test › Evals | A developer reads eval run history, opens a run as evalkit report panels, and compares two runs with their cost. | (b), viable; reads the SDK 3.7.0-M1 eval report files | 2026-10-03; run comparison 2026-10-02 | `KC/features/runs/HistoryPage.tsx` |
| Test › Adversarial | A developer reads red-team campaign runs, each case broke, held or inconclusive, and the corpora and rules the project carries. | (b), viable | 2026-09-27 as Verify › Red teaming; Test 2026-10-03 | `KC/features/runs/RedTeamReport.tsx` |
| AI-BOM | `akka bom generate` and the MCP tool `akka_bom_generate` write `docs/bom/`: a CycloneDX 1.6 AI-BOM of agents, models, prompts, tools and their action classes, MCP servers, personal data, exposure and governance already present, each fact with its file and line, plus four stub BOMs. The same code gives the same digest. | (b) | 2026-10-23 (akka-cli) | `CLI/cmd/akka/bom.go:24` |
| `/akka:docs` writes `docs/bom/` and `.akka/app.yaml` | The marketplace command would produce the AI-BOM and the App descriptor as part of generated documentation. | (c) akka/ai-marketplace; CLI ask 15 | planned 2026-10-16 and 2026-10-23 | `AC/docs/plans/bom.md:141` |

---

## Verify

### Controls

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Controls (one board) | A user works the governance workflow on one board: a rail of the draft and each signed version, a readiness board, a ring of stages (Adopt, Describe, Plan, Decide, Sign) and a panel for the open stage. | (b), viable | Controls 2026-09-26; stages 2026-10-23; one board 2026-10-25 | `KC/features/policies/ControlsBoard.tsx` |
| Adopt | A system adopts a version of the organization's governance baseline (corpus version, survey presets, inherited rows, required facts) from a repository named in CLI configuration, and sees what a newer version changes before adopting it. With no baseline configured, the system pins the regulation corpus directly. | (b); baseline formats asked (Explainability 34 to 38) | 2026-10-23 | `KC/features/policies/Baseline.tsx` |
| Describe (Risk profile) | A risk officer answers the risk survey. Facts read from the system's AI-BOM arrive with their file and line, a person confirms each suggested fact, and the required facts hold back the next stage until answered. | (b) | survey 2026-09-26; facts from code 2026-10-23 | `KC/features/policies/RiskProfile.tsx` |
| Plan (Control plan) | The plan lists rows by kind (inherited, derived, chosen, authored), each bound to the agents, tools or endpoints it governs. It lists corpus controls that no authored row covers, and a user adds controls from the corpus or writes one. | (b) | 2026-09-26; targets and coverage 2026-10-23 | `KC/features/policies/PlanPanel.tsx` |
| Decide | Anyone accepts, waives with a reason, or removes each row. | (b) | row sign-off 2026-09-26; Decide stage 2026-10-23 | `KC/features/policies/DecidePanel.tsx` |
| Sign (Contracts) | Leaving a decided plan signs a new version with Ed25519 in an OCI layout, recording the corpus, survey and AI-BOM digests. Versions compare and roll forward. A local signature is labelled a rehearsal. | (b); a hosted signer is (c) | 2026-09-30; automatic signing and rehearsal 2026-10-23 | `KC/features/policies/SignPanel.tsx` |
| In force, Code changed | The board shows the contract in force and flags when the code's AI-BOM no longer matches the signed one, reopening the stage the change touches. | (b) | 2026-10-25 | `KC/features/policies/CodeChanged.tsx` |
| A control's human configuration | A risk officer sets how a control involves people (approval, review, halt) and sees the control's human events. | (b); events not viable | 2026-09-30 | `KC/features/policies/HumanControl.tsx` |
| Regulation corpus | A user browses the corpus pinned to the system and adds a control from it to the plan. Starting governance copies the corpus from a local checkout. | (b); start grayed (no released corpus) | 2026-09-26; add to plan 2026-10-15 | `KC/features/policies/AddFromCorpus.tsx` |

### Activity

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Activity › Traces | A user lists flows and opens a trace as a waterfall, a flow or steps, with model calls, tools, guardrail results, memory and gateway exchanges. | (b), not viable (simulated trace ledger); a component's runtime traces are viable | 2026-09-27; waterfall 2026-10-02 | `KC/features/traces/TracesPage.tsx` |
| Activity › Conversations | A user reads each conversation with every turn's verdicts, the outcome and its reason, intended against actual per turn, behaviour flags, a flow map and its cost. | (b), not viable | 2026-09-30; outcomes and flags 2026-10-03 | `KC/features/conversations/ConversationsPage.tsx` |
| Agent properties | A user filters traces, flows and conversations by properties the application sets on its agents. | (b); Runtime ask 18 is (c) | 2026-10-05 | `AC/docs/asks/akka-runtime-and-sdk.md:417` |
| Activity › Replay | A user replays an entity's journal, a workflow, an agent's session memory, a trace or a training run on one player with a scrubber. | (b); entity, workflow, memory and training viable; captured pipeline not viable | 2026-09-27; trace replay 2026-10-02 | `KC/features/replay/Player.tsx` |

### Human

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Human › Waiting | A reviewer sees decisions waiting on a person, each stating the question, the case and the decision, and decides in the row. | (b), not viable | 2026-09-30; decide in the row 2026-10-15 | `KC/features/human/EventsTab.tsx` |
| Human › Answered | A reviewer or auditor pages every closed decision with its time to close and downloads the matches. | (b), not viable | 2026-09-30 | `KC/features/human/HumanPage.tsx` |
| Human › Standing | A user sees standing decisions that answer future cases, revokes one, and is warned before one expires. | (b), not viable | 2026-09-30 | `KC/features/human/HumanPage.tsx` |
| Human › Halts | A user sees which capability was halted, by whom and why, and the halt history. | (b), not viable | 2026-09-30 | `KC/features/human/HaltsTab.tsx` |
| Human › Officers | A user sees the reviewer registry, each reviewer's workload and the quality of oversight. | (b), not viable | 2026-09-30 | `KC/features/human/OverseersTab.tsx` |
| Changes under review | A reviewer approves or rejects a change to the system, such as a rollout, with its stage and evidence. | (b), simulated | 2026-09-30 | `KC/features/human/ChangeList.tsx` |
| Production oversight | An oversight inbox in Control tower, reviewer identity from the identity provider, notifications and escalation, a halt control, and retention of oversight records. | (c) Platform asks 1 to 5 | asked 2026-09-30 | `AC/docs/asks/platform.md` |

### Evidence

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Evidence › By control | A user sees whether each control held in each environment, its deciding verdict, its drift and its history. | (b), partial (verdicts from run files) | 2026-10-03 | `KC/features/verdicts/ByControl.tsx` |
| Evidence › By regulation | A user sees each regulation's requirements, the controls that cover them and their evidence. | (b), partial | 2026-10-03 | `KC/features/verdicts/ByRegulation.tsx` |
| Evidence › By bundle | A user sees what each signed version changed from the one before and which controls changed conclusion while it was in force. | (b), partial | 2026-10-03 | `KC/features/verdicts/ByBundle.tsx` |
| Evidence › All verdicts | A user pages every verdict, opens its evidence and downloads every match. | (b), partial | 2026-09-27 | `KC/features/verdicts/AllVerdicts.tsx` |
| Evidence › Compliance | A user sees whether the system complies now or at a chosen past moment, the trend over time and one control's history. | (b), partial | 2026-09-30 | `KC/features/compliance/CompliancePage.tsx` |
| Evidence › Packs | A user downloads the compliance answer, the bundle in force and every control's status with its deciding verdict, as JSON or Markdown, for an auditor. | (b), partial | 2026-09-30; Packs view 2026-10-06 | `KC/features/compliance/Packs.tsx` |
| Online evaluations | A user sees live evaluation results by evaluator and by agent against the prior period. | (b), partial (a dev-mode runtime's ledger) | 2026-10-03 | `KC/features/evaluations/OnlineEvaluations.tsx` |
| Load verdicts | A user loads eval and red-team run results as verdicts mapped to bundle rows. The nav has no entry for it; how it is reached now was not confirmed. | (b) | 2026-09-27 | `KC/features/verdicts/LoadVerdicts.tsx` |
| Production verdicts | Compliance over production, and evaluation and red-team verdicts kept beside the runtime's records. | (c) Platform asks 7 and 8 | asked 2026-09-30 | `AC/docs/asks/platform.md` |

---

## Optimize

### Cost

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Cost › Costs | A user sees where the money went by system, model, use case and caller, tokens by class, and the change against a prior period. Usage with no price shows as Not costed. | (b), viable (spend read through `akka optimize`) | 2026-09-27 | `KC/features/optimize/spend/WhereTheMoneyGoes.tsx` |
| Savings | A user sees estimated routing savings and observed caching savings side by side; the two are never summed. | (b) | 2026-10-02 | `KC/features/optimize/spend/SavingsPage.tsx` |
| Data completeness | A user sees recorded spend reconciled against the traffic the gateway captured, with the gaps found. | (b) | 2026-10-05; reconciliation 2026-10-19 | `KC/features/optimize/spend/coverage.tsx` |
| Cost › Efficiency | A user sees waste ranked by kind (cache misses, failed or discarded attempts, duplicate requests, reasoning, context, answer length), opens each opportunity with its evidence and estimate, and dismisses one. | (b), partial | 2026-10-10 | `KC/features/optimize/efficiency/EfficiencyView.tsx` |
| Cost › Budgets | A user sets a budget per team, app or system and sees burn, plan, a forecast with a backtested range, variance split by volume, mix, tokens and price, and threshold actions. | (b), partial (no budget is kept by a released service) | 2026-10-10; system budgets 2026-10-19 | `KC/features/optimize/budgets/BudgetsView.tsx` |
| Cost › Prices | A user sees each model price as listed, negotiated or allocated, with the allocated-rate worksheet, previews and publishes a price list, and prices a workload on another model. | (b), viable | 2026-09-27; price basis 2026-10-10 | `KC/features/optimize/spend/PricesPage.tsx` |
| Cost › Changes | A user sees proposed, in-flight and finished changes with a ledger of realized savings, and previews a change with a trial's cost and quality side by side and a recommended rollout. A change now starts an experiment. | (b), partial | 2026-10-10; through Experiments 2026-10-25 | `KC/features/optimize/changes/ChangesView.tsx` |
| Cost–quality frontier | A user sees, for a use case, candidate models by cost and judged quality, runs a trial, and finds the cheapest model that qualifies. | (b) | 2026-10-10 | `KC/features/optimize/frontier/FrontierPanel.tsx` |
| Self-hosted model | A user sees a self-hosted model's utilization, its cost reconciliation and its break-even against a hosted API. | (b) | 2026-10-10 | `KC/features/optimize/hosting/SelfHosted.tsx` |
| Connect an AI system | A user names a caller and its models, gets the gateway address, headers and code, and waits for the first request to arrive. | (b) | 2026-10-11 | `KC/features/onboarding/connect/ConnectPage.tsx` |
| Split spend by app and team | A user splits spend by app and team, reusing the tagging rulesets that exist and creating only what is missing after one confirmation. | (b) | 2026-10-11 | `KC/features/onboarding/split/SplitPage.tsx` |

### Inference

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Inference › Models | A user sees registry model versions with what produced each, where each is served, how it is hosted, its health, judge scores and changelog, and promotes, deprecates, retires, signs off, waives or strikes a model. Promote opens a new experiment. | (b), viable | 2026-09-27; registry 2026-10-14 | `KC/features/optimize/fleet/ModelsPage.tsx` |
| Inference › Serving | A user sees each endpoint's base model, runtime, GPUs and state, and turns each adapter on or off; Turn on an adapter picks a registry version. | (b), partial (the gateway does not route to trainer endpoints) | 2026-10-14 | `KC/features/inference/serving/ServingView.tsx` |
| Inference › Gateway | A user watches live traffic, tokens, the latency the gateway adds and a flow of callers through the router's stages to destinations, sees which agents still call models directly, and opens a full-screen view. | (b), partial | 2026-10-14; coverage 2026-10-16; full screen 2026-10-17 | `KC/features/inference/gateway/GatewayView.tsx` |
| Inference › Routing (Rulesets, Classifiers) | A user reads routing rulesets and classifiers and previews a draft rule over recorded traffic. | (b), viable; preview needs a capture refinery | 2026-09-27; draft preview 2026-10-06; production preview 2026-10-15 | `KC/features/optimize/routing/RulesetsPage.tsx` |
| Inference › Use cases (Use cases, Working set, Manifests) | A user sees use cases found in captured traffic with their spend and drift, labels, freezes and deploys the working set, and starts an experiment from a manifest. | (b), partial | 2026-09-27; spend by use case 2026-10-10; experiments 2026-10-25 | `KC/features/optimize/use-cases/UseCasesView.tsx` |
| Inference › Experiments | A system owner carries one routing change through Propose, Evaluate, Shadow, Canary, Decide and Watch on one view, against cost and quality limits the owner sets, with the worst segment marked on every axis. The owner promotes, holds, stops or rolls back. | (b), not viable (no shipped shadow or canary split, no experiment record) | 2026-10-25 | `KC/features/inference/experiments/ExperimentsView.tsx` |
| Rollouts | A user rolls a route out in stages behind a stop rule, rolls it back or vetoes it. Rollouts now run through Experiments. | (b), partial | 2026-09-27; through Experiments 2026-10-25 | `KC/features/optimize/routing/RolloutsPage.tsx` |
| Gateway experiment support | Weighted splits of a use case's traffic, shadow mirroring, experiment and arm tags on every exchange, a routing override for one segment, an Experiment entity, and windowed checks that act. | (c) Nexus asks 41 to 46 | asked 2026-10-25 | `AC/docs/asks/nexus.md:753` |

### Training

| Console name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Training › Runs | A user lists fine-tuning runs by project with state, progress and eval loss, follows a run live with loss by step and its snapshots, and pauses, resumes, cancels or registers it; TensorBoard and Grafana open from the run. | (b), viable (Optimize 0.8 commands in cli-3.0.78) | 2026-09-27; live run page 2026-10-14 | `KC/features/training/runs/RunsView.tsx` |
| New run | A user sets up a run in five steps (project, dataset, base model, settings, check) with a dry run before GPUs are claimed. | (b), viable | 2026-10-14 | `KC/features/training/newrun/NewRunPage.tsx` |
| Training › Datasets | A user registers a file on the machine as a versioned dataset with an alias and lineage, and reads its records as conversations. | (b), viable | 2026-10-14 | `KC/features/training/datasets/DatasetsView.tsx` |
| Training › Base models | A user chooses a base model and sees the GPU counts it supports. | (b), viable | 2026-10-14 | `KC/features/training/basemodels/BaseModelsView.tsx` |
| Training › GPUs | A user sees each GPU pool by claim, what its GPUs are doing, and each training project against its quota. | (b), partial | 2026-10-14 | `KC/features/training/gpus/GpusView.tsx` |

### Optimize services (nexus releases)

| Name | What a user can do | Status | First appeared | Reference |
|---|---|---|---|---|
| Training on several GPUs and nodes | A supervised run trains on several GPUs of one node, and a run trains across nodes where the deployment offers it. | (a) Optimize 0.6.0 and 0.7.0 | 2026-09-29 | `NX/optimize-docs/src/modules/optimize/pages/release-notes/0.7.0.adoc` (origin/main) |
| Registry and training projects | Datasets, scoring bundles and models live in a versioned registry; a workload is a training project; a run resumes from a save, keeps an adapter per epoch and validates at each epoch. | (a) Optimize 0.8.0; in cli-3.0.78 | 2026-10-11 | `NX/optimize-docs/src/modules/optimize/pages/release-notes/0.8.0.adoc` (origin/main) |
| Capture read API | Recorded requests are read from the capture refinery over an API, so routing preview works against a deployed environment. | (a) Optimize 0.8.2 service | 2026-10-15 | `AC/docs/research/main-capabilities-2026-10-15.md:44` |
| Dataset analysis and row lengths | A dataset is measured against a base model, and rows too long to train are refused or trimmed before GPUs are claimed. | (a) Optimize 0.8.2 service | 2026-10-19 | nexus `v0.8.2` (#1270 to #1279) |
| Spend by route, recent calls, late pricing | Spend is divided by route, the latest model calls are listed with their provider, model calls are priced after the fact, and the usage stream carries the agent, outcome and routing outcome. | (a) Optimize 0.8.3 service; the akka CLI still embeds Optimize CLI 0.8.1 | 2026-10-20 | nexus `v0.8.3` (#1291, #1293, #1322 to #1324) |
| Gateway router metrics, Grafana dashboard | The router exports caller, agent, use case, verdict and queue metrics, with a Grafana dashboard. | (a) Optimize 0.8.3 service | 2026-10-19 | nexus `v0.8.3` (#1289, #1290) |
| Distillation | A teacher model is distilled into a training dataset. | (a) Optimize 0.8.3 service; listed in 0.9.0 release notes | 2026-10-20 | nexus `v0.8.3` (#1302 to #1307) |
| Preference-pair training | A run trains on preference pairs (DPO). | (c) merged on nexus `main` 2026-10-21; release notes drafted for 0.9.0; no tag seen | — | `NX/optimize-docs/src/modules/optimize/pages/release-notes/0.9.0.adoc` (origin/main) |

---

## Added since 2026-10-13

Capabilities first committed or first released after 2026-10-13, the date the akka.io product pages
were last repositioned. Dates are the first commit or the release date.

**Platform**
- Optimize split into Cost, Inference and Training pages (2026-10-14).
- System › App: the system's own UI inside the console (2026-10-16).
- System › Agents states whether each agent calls models through the gateway (2026-10-16).
- Remote environment follows the akka CLI's current context, with its model gateway address (2026-10-16).
- DataGrid with CSV download across tables (2026-10-17).
- Now's Cost card states the system's own cost (2026-10-19).
- First run asks before looking for Akka projects on the machine (2026-10-20).
- Mode and first-user choice in one step; a release build never runs as a demo (2026-10-24).
- Model playground offers registry models through an endpoint proxy (2026-10-14).

**Akka SDK, runtime and CLI**
- Akka SDK 3.7.0, the stable release of the governance APIs, with MCP structured tool output, library components and evaluator settings (2026-10-16).
- akka CLI 3.0.78: Optimize 0.8.1, component watermarks and check progress, workload identity for data management, non-interactive code check and `specify init` (2026-10-16).
- akka CLI 3.0.79: each accelerator pool's backend in `models pools list` (2026-10-20; reverted on `main` 2026-10-21).
- Not released: `x-akka-interaction-id` and W3C trace context on model calls (runtime `main`, 2026-10-15 and 2026-10-16).

**Specify**
- `akka bom generate` and the MCP tool `akka_bom_generate` write the AI-BOM (2026-10-23).
- Test became its own page under Specify (2026-10-16).
- Build › Code shows generated documentation one diagram at a time (2026-10-17).

**Verify**
- Governance baseline: adopt and upgrade an organization's baseline, or pin the corpus (2026-10-23).
- Risk profile reads facts from the AI-BOM, each confirmed by a person (2026-10-23).
- Authored controls name the corpus controls they implement, with coverage (2026-10-23).
- Stage gates; automatic signing per editing session; local signing labelled a rehearsal; bundles record the AI-BOM digest (2026-10-23).
- The registry id is the system id everywhere (2026-10-23).
- Controls as one board, with Code changed (2026-10-25).
- Decide a waiting human event in its row (2026-10-15).

**Optimize**
- Inference › Models from the registry; Inference › Serving with adapters on and off (2026-10-14).
- Training › Runs followed live, New run with a dry run, Datasets, Base models, GPUs (2026-10-14).
- Inference › Gateway live view (2026-10-14), coverage (2026-10-16), full screen (2026-10-17).
- Routing preview in production through the capture refinery (2026-10-15).
- System budgets measured from spend by caller (2026-10-19).
- Data completeness as a reconciliation (2026-10-19).
- The console reads Optimize 0.8.3 (2026-10-20).
- Inference › Experiments, with Changes, Rollouts, Promote and use-case manifests starting experiments (2026-10-25).
- Optimize service releases 0.8.2 and 0.8.3: capture read API, dataset analysis, distillation, spend by route, late pricing, router metrics and Grafana dashboard (2026-10-19 and 2026-10-20).
- Preference-pair training merged on nexus `main` (2026-10-21), unreleased.

**Asks filed since 2026-10-13**
- Nexus 39 and 40: rollouts by system, budgets by declared caller (2026-10-19).
- Explainability 27 to 38: BOM and baseline formats (2026-10-23).
- Nexus 41 to 46: traffic splits, shadow mirroring, arm tags, segment override, an Experiment entity, windowed checks (2026-10-25).

---

## Not shown on akka.io

Method: each capability's terms were searched, case-insensitive, in
`C:\Users\tyler\competition\website\console-tour\tour.js` (55 screens, last changed 2026-10-12),
`capabilities\index.html` (last changed 2026-10-13), `llms\llms.txt` and `llms\llms-full.txt`
(last changed 2026-10-13 and 2026-10-14). A hit counted only when it described the capability, which
was checked by reading the matched line. "Onboarding" in the llms files refers to Dojo's merchant
onboarding; "sandbox" on the capabilities page refers to training suites and CI deploys; "workload
identity" in llms-full refers to SPIFFE identity. None of those count.

### Absent from all four sources

**Platform**
- Now: Needs attention and Changes.
- Get started and the consent-based discovery of projects.
- System › App, System › Services, System › Permissions.
- Console modes (Demo, Production, Production for R&D) and the first-user choice.
- Remote environments tied to the akka CLI context.
- Connect Akka Optimize, Manage environments, the local Optimize sandbox.
- Create a system from the console; running Akka skills from the console.
- Bottom bar with uncommitted work; the range bar and period comparison; CSV download.

**Akka SDK, runtime and CLI**
- LedgerClient and the interaction id returned with an agent's reply.
- MCP structured tool output; library components (SDK 3.7.0).
- akka CLI 3.0.78 additions: component watermarks and check progress, workload identity for data management, non-interactive `specify init`.

**Specify**
- The AI-BOM (`akka bom generate`, `docs/bom/`, CycloneDX).

**Verify**
- Governance baseline (adopt, upgrade, required facts).
- The Controls board's stages: Adopt, Describe (Risk profile), Plan (Control plan), Decide, Sign.
- Facts read from code with a person's confirmation.
- Authored controls, their corpus coverage, and controls bound to the agents, tools or endpoints they govern.
- Code changed (the code's AI-BOM against the signed contract). llms-full's "Bidirectional conformance" paragraph describes a related comparison.
- Rehearsal signing and automatic signing per editing session.
- Filtering traces and conversations by agent properties.
- Human › Answered and Human › Standing (standing decisions).
- Evidence › By regulation.

**Optimize**
- Data completeness; Connect an AI system; Split spend by app and team; system budgets.
- Inference › Gateway live view and gateway coverage of agents.
- Inference › Serving as a view with adapters switched on and off (the capabilities page lists "Adapter hot-swap" and LoRA adapter serving).
- Inference › Experiments as one loop (the capabilities page lists "Shadow staging", "Canary promotion" and "Gateway rollback" as separate items).
- Training › Base models; Training › GPUs with project quotas; New run's five steps.
- Multi-node training; dataset analysis and row-length checks; the capture read API; spend by route and late pricing; TensorBoard from a run.

### Shown under names or places the console no longer uses

- llms.txt line 53 and llms-full line 87 list the console's sections as System, Ask, Build, Controls, Activity, Human, Evidence and Cost. The console's pages are Now, System, Build, Test, Controls, Activity, Human, Evidence, Cost, Inference and Training (`KC/features/nav/nav.ts:101`).
- tour.js breadcrumbs put the Playground and tests under Build (`build › playground`, `build › tests › …`), and models, routing and training under Cost (`cost › models`, `cost › routing`, `cost › training`). The console moved these to Test (2026-10-16), Inference and Training (2026-10-14).
- tour.js and llms-full describe Controls as risk, corpus, controls in force, draft and versions. Since 2026-10-23 those are stages of one board (Adopt, Describe, Plan, Decide, Sign).
- Training is one screen on the tour; the console has Runs, Datasets, Base models and GPUs.

---

## Console information architecture

Source: `KC/features/nav/nav.ts` (`PAGES`, lines 101 to 263). The nav groups pages by product in
nav order. Now and System carry no product. Labels are verbatim.

| Product label | Page (title) | Address | Views (labels, in order) | Views |
|---|---|---|---|---|
| — | Now | `/now` | Needs attention, Changes, Get started | 3 |
| — | System | `/system` | Overview, App, Agents, Services, Permissions | 5 |
| Specify | Build | `/build` | Specs, Code, Exit conditions, Diagnose | 4 |
| Specify | Test | `/test` | Integration, Evals, Adversarial | 3 |
| Verify | Controls | `/controls` | Controls | 1 |
| Verify | Activity | `/activity` | Traces, Conversations, Replay | 3 |
| Verify | Human | `/human` | Waiting, Answered, Standing, Halts, Officers | 5 |
| Verify | Evidence | `/evidence` | By control, By regulation, By bundle, All verdicts, Compliance, Packs | 6 |
| Optimize | Cost | `/cost` | Costs, Efficiency, Budgets, Prices, Changes | 5 |
| Optimize | Inference | `/inference` | Models, Serving, Gateway, Routing, Use cases, Experiments, Playground | 7 |
| Optimize | Training | `/training` | Runs, Datasets, Base models, GPUs | 4 |

Counts: 11 pages and 46 views. Specify holds 2 pages and 7 views, Verify 4 pages and 15 views,
Optimize 3 pages and 16 views, and the two unlabelled pages 8 views.

Notes from `nav.ts` and the views it points to:
- Now offers Get started only while onboarding is open. System offers App only while the active
  system describes an app.
- Now, Activity, Human and Evidence show their views as a selector beside the title (`presentation:
  "flavors"`), not as nav sub-items.
- Controls is one board at its own address. Its stages are Adopt, Describe, Plan, Decide and Sign,
  with In force and Code changed (`KC/features/policies/ControlsBoard.tsx`).
- Inference › Routing switches between Rulesets and Classifiers; Inference › Use cases switches
  between Use cases, Working set and Manifests (`KC/features/optimize/cost/search.ts:6`).
- Inference › Experiments runs the loop Propose, Evaluate, Shadow, Canary, Decide, Watch
  (`AC/docs/plans/routing-experiments/philosophy.md`).
- Ask is not in `PAGES`. It opens as a drawer from the top bar and as the `/ask` page.
- The product tooltips read: Specify "specs, code, exit conditions, tests and diagnostics for
  building an AI system"; Verify "controls, activity, human oversight and evidence for a running AI
  system"; Optimize "what the models an AI system uses cost, how they are trained, and how they are
  served and routed" (`nav.ts:24`).

## What could not be determined

- Whether upstream kalix-console changes merged into the branch (help menu #1991, project dashboard
  #1990, new layout and navigation #2003, no-services placeholder #2005) are in a released console
  build. The released CLI downloads its console assets at build time; the version it took was not
  checked.
- Whether Load verdicts is reachable from any page now; it has no nav entry.
- Whether nexus `v0.9.0` was tagged after the 2026-10-24 fetch.
- Production-mode ratings come from `viability.ts` as written; none was checked by running the
  console in production mode.
