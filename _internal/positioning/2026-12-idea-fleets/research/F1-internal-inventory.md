# F1: Internal inventory of Specify idea records, consoles and controls

Read-only research. Nothing else was edited, committed or branch-switched.

## Sources and versions

| Source | Version read | Note |
|---|---|---|
| akka/cli | `origin/main` at `38365c4` ("fix: Optimize reads as unavailable without --enable-optimize...", #378) | Read with `git show origin/main:<path>`. Local checkout was not used. Line numbers below are origin/main line numbers. |
| kalix-console | working tree at `635e9e7` ("feat(local-console): find Design's things and ideas from ⌘K (#2115)"), detached HEAD | Read only. Paths below are relative to `apps/local-console/src/` unless stated. |
| Mock screenshots | `_internal/positioning/2026-12-migration-observability/mocks/*.png` (15 files) | Only `p2-06-now.png` was viewed. |

Two premises need correcting before the rest is used.

1. The mock screenshots do not show an Ideas page with many ideas. All 15 mocks are migration mocks inside one console shell. `p2-06-now.png` is the Now page for one system ("Loan Origination Assistant"). Its nav shows an Ideas badge of 12, its Now page shows "2 of 6 ideas wait on checks" in the release row, and its top bar shows "Needs you 12". No mock shows the Ideas list.
2. The Ideas page is scoped to one system. It does not offer a machine-wide or organization-wide view. Details are in section 3.

## 1. Fields an idea records

Scope column: **idea** means one file per idea, **visit** means one station visit, **run** means one command run, **task** means one plan task, **decision** means one decision row.

"Leaves project folder" means whether the file sits in `<project>/` and would reach git, and whether anything reads it from outside the machine.

### 1.1 Identity and ownership

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `schema`, `id`, `title`, `words`, `createdAt` | Idea identity. `id` is a slug, a spec id (`002-notices...`) or a topic id (`T-006`). | `internal/record/idea.go:148` (struct `Idea`); `idea.go:524` (`NewIdea`) | Once, at start (`idea.json` is written once) | idea | Yes, when committed to git |
| `owner` `{login, source}` | Person who owns the idea. | `idea.go:76` (`Person`); changes recorded as `owner-changed` events | Start; each owner change | idea | Yes |
| `project` `{kind: extends\|new, name, movedTo}` | Whether the idea extends its project or starts a new one. | `idea.go:93` (`Project`) | Start; on move | idea | Yes |
| `topic`, `spec`, `lane` (`akka`/`internal`/null) | Linked discovery topic, linked spec, delivery lane. | `idea.go:148`; `lifecycle.go:17` (`SetLane`), `:33` (`SetTopic`), `:77` (`Link`) | When set | idea | Yes |
| `followUpOf`, `splitFrom` | Lineage of follow-up and split ideas. | `idea.go:148` | Start | idea | Yes |
| `source` | The finding the idea started from. | `idea.go:148` (`IdeaSource`) | Start, when present | idea | Yes |
| `experience` | The choice made on Start's Experience screen. | `idea.go:148` (`experience.Choice`) | Start | idea | Yes |
| `decisions` (`person`/`agent`) | Who gives approvals and answers for the idea. | `idea.go:148`; restriction by org policy at `internal/exitconditions/policy.go:51-58` | Start; each change | idea | Yes |
| `Person.email` | Git `user.email`, kept in memory only. It has no JSON tag, so it is not serialised. | `idea.go:76-89` | Not written | idea | No |

### 1.2 Stations and timeline

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `idea.events.<stamp>.json` (`Event`) | One change to the idea: `kind`, `at`, `by`, `what`, `note`, `ref`, `owner`, `to`, `from`, `agent`, `reason`, `option`, `via`, `task`, `shipSteps`, `override`, `repository`, `makeup`, `toolKind`, `verdict`, `rule`. Kinds are listed at `events.go:57`. | `internal/record/events.go:20` (`Event`); file prefix `idea.events.` at `idea.go:251`; entries in `entries.go` | Each change | idea | Yes |
| `<nn>-<station>.json` (`Receipt`) | Visit header: `schema`, `idea`, `station`, `seq`, `reconstructed`, `runs`, `exitConditions`. | `receipt.go:289` | Once, when the visit opens | visit | Yes |
| `<nn>-<station>.runs.<stamp>.json` (`Run`) | Run lines: `id`, `command`, `args`, `startedAt`, `endedAt`, `outcome` (`ok`/`failed`/`stopped`/`waiting`), `error`, `question`, `options`, `gate`, `by` `{login, source, gatewayCaller}`, `where` (`laptop`/`console`), `harness`, `harnessVersion`, `sandbox`, `service`, `commitStart`, `commitEnd`, `filesChanged` (count and up to 50 paths), `outputs` (path and commit), `tasks`, `exchanges`, `transcript`, `transcriptReason`, `attribution`. | `receipt.go:301` (`Run`); outcome constants `receipt.go:350`; `receipt.go:359` (`RunBy`); `receipt.go:367` (`FilesChanged`) | At run start, updated at close | run | Yes |
| `<nn>-<station>.events.<stamp>.json` | Events a run wrote: bypassed approvals, tasks, decisions. | `store.go:27` (layout comment); `events.go:142` (prefix) | At run close | run | Yes |
| `<nn>-<station>-<run>.plan.json` (`planSnapshot`) | Plan snapshots a run took. | `plan_snapshot.go:22`, `:37`; path at `plan_snapshot.go:262` | When a plan is read at a visit | run | Yes |
| `Started` / `Closed` payloads | Return values of run start and close: `exitConditions`, `refusedOutputs`, `specLink`, `sendBack`. | `receipt.go:1054` (`Started`), `receipt.go:1430` (`Closed`) | At run start and close | run | Not stored as such; the parts are in the files above |
| Timeline (`stations`, `at`, `days`, `endedAt` per station) | Derived from receipts and events. Not stored. | `derive.go:188` (`Summary`), `derive.go:276` (`StationState`), `derive.go:296` (`Derived`) | Computed on read | idea | No (derived) |
| `Activity` (last agent turn, tool, minutes, tokens) | What the agent is doing right now. | `activity.go:8` (`Activity`); used in `plan_types.go:136` (`TaskAgent.Activity`) | Read time while a console run is open. The record code shows no write for it. | run | No |

### 1.3 Decisions

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `AgentDecision` `{id, run, station, visit, decision, subject, text, reason, agent, at, reversed, applied}` | A decision the agent made for the owner in its console run. `applied` is set on send-backs only. | `agent_decisions.go:121`; kinds at `agent_decisions.go:45-58`; `DecideOptions` at `:109` | When `akka_run_decide` or `akka specify decide` runs | decision | Yes |
| `Reversal` `{by, at, note}` | A person's reversal of an agent decision. | `agent_decisions.go:140` | When reversed | decision | Yes |
| `ClosedSendBack` `{decision, to, applied, reason}` | Send-back decided by the agent and what the close did with it. | `agent_decisions.go:680` | At run close | run | Yes |
| `DecisionsPolicy` `{agent, kind, policy, reason}` | Whether the agent may decide, and the policy that refused it. | `decisions.go:41` | When read | idea | Derived |
| `DecisionRaised` / `DecisionAnswer` / `PlanDecision` | A plan decision: question, options, recommended, raised by, status, who answered and how (`via`). | `plan_types.go:156`, `:164`, `:173` | When raised and answered | decision | Yes (events) |
| Event kinds `decision`, `answered`, `approved`, `declined`, `signed-off`, `confirmed`, `corrected` | Person decisions on the idea and its gates. | `events.go:57` | At each action | decision | Yes |

### 1.4 Usage and cost

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `Usage` `{models, requests, toolCalls, costUsd, unpricedModels, source, final, reason, priorCostUsd}` | What Akka's gateway recorded for a run, or what the agent reported. `source` is `gateway`, `gateway-unknown` or `agent`. | `receipt.go:386`; constants `usage.go:27-28` | At run close; may be replaced by a later gateway capture | run | Yes (cost and tokens in the file). The gateway is the source. |
| `ModelUsage` `{model, requests, inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens}` | Tokens by model in one run. | `receipt.go:426` | At run close | run | Yes |
| `Transcript` `{path, kept, until, source}` | Pointer to the run's full transcript. `kept` is `full`. | `receipt.go:440`; written at `usage.go:201` (`<idea>/transcripts/<run>.jsonl`) and `usage.go:158` (`transcriptsDir`) | At run close | run | See note A |
| `RunAttribution` `{agents[], tasks[], reason, raised[]}` | Usage by sub-agent and by task. | `task_usage.go:10` | At run close, when a join has recorded it | run | Yes |
| `AgentUsage` `{agent, usage, turns}` | Usage per sub-agent. | `task_usage.go:24` | Same | run | Yes |
| `TaskUsage` `{task, agent, startedAt, endedAt, costUsd}` | Cost per task. | `task_usage.go:32` | Same | task | Yes |
| `TaskDone` `{seq, run, agent, minutes, costUsd}` | Done record on a plan task. | `plan_types.go:105` | When the task is ticked | task | Yes (derived from events) |
| `TaskAgent` `{id, n, model, phase, task, startedAt, endedAt, ticked, turns, tokens, costUsd, activity}` | One agent in the plan's Agents table. | `plan_types.go:120` | Plan read | task | Derived |
| `limitUsd` (idea) | Spending limit set by a person. | `idea.go:148`; `lifecycle.go:134` (`SetLimit`) | When set | idea | Yes |
| `costUsd`, `unpricedModels`, `costUnknown` (summary) | Cost of the idea's closed runs, and the part that is unknown because a model has no price. | `derive.go:199-229` | Computed on read | idea | No (derived) |

### 1.5 Waits

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `Wait` `{id, kind, station, who, title, detail, ref, since, answers, options}` | An open wait on a person or role. | `derive.go:96` (`Wait`); collected in `derive.go:82` (`Facts`) | Computed on read from run questions, gates, tasks, approvals | idea | No (derived) |
| `Paused` `{at, by, reason: owner\|limit, note}` | Pause by owner, or at the spending limit. | `idea.go:131`; `lifecycle.go:151` (`Pause`) | When paused | idea | Yes |
| `Dropped` `{at, by, note}` | Drop. | `idea.go:139`; `lifecycle.go:189` (`Drop`) | When dropped | idea | Yes |
| `waitsOnYou` (summary) | Count of waits on the viewer. | `derive.go:209` | Computed on read | idea | No |
| `PlanWait` `{id, kind, who, title, tasks, decision}` | Wait attached to a plan task. | `plan_types.go:140` | Plan read | task | Derived |
| Run-limit wait (`WaitRunLimit`) | A run past its time limit becomes a wait on the owner. | `run_limit.go` (comment block at top) | Computed when a run is open past its limit | run | No (derived) |

### 1.6 Limits

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `limitUsd` | Spending limit for the idea. Null is none. | `idea.go:148`; `lifecycle.go:134` | When set | idea | Yes |
| `runLimitMinutes` | Time limit applied to each station run. Maximum seven days (`MaxRunLimitMinutes`). | `idea.go:148`; `run_limit.go:65` (`SetRunLimit`); `run_limit.go:161` (`AnswerRunLimit`) | When set or answered | idea | Yes |
| `RunStartedAt` (summary) | Start of the open run. | `derive.go:221` | Computed | run | No |
| Run rules (`deny.files`, `deny.commands`, `deny.tools`) | What the project denies its runs. Project level, not idea level. | `internal/runrules/runrules.go:34` (path `.akka/run-rules.yaml`), `:45` (`Rules`) | Written by a person in the project | project | Yes (committed file) |

### 1.7 Checks and exit conditions

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `ExitConditions` `{manifest, target, verdict, met, waiting, notRun, failed, run}` | Conform verdict on a Conform visit. | `receipt.go:455`; set on close at `receipt.go:1430` | At Conform close | visit | Yes. The manifest file is kept beside the receipt. |
| `Gate` `{id, phase, kind, what, artifact, screen, digest, approver, version, state, approved, reason, approvable, declaredAt, declaredBy}` | Review gate on a delivery phase. | `gates.go:126`; `GateApproval` at `gates.go:113`; `DeclareGate` `gates.go:492`; `ApproveGate` `gates.go:601`; `DeclareRunGate` `gates.go:676` | At declare and approve | idea | Yes |
| Project exit-condition state (`exit-conditions.yaml`) | Local mode and developer actions per exit condition. Project level. | `internal/exitconditions/state.go:252` (`StatePath`) | When changed | project | Yes |
| Probe approvals `.akka/approvals/probes/<name>.yaml` | Approval record for each probe. Committed with the project. Only the CLI writes it. | `internal/exitconditions/probe_store.go:19-41` | When approved | project | Yes |
| Condition approvals `.akka/approvals/conditions/<id>.yaml` | Approval record for each exit condition check. | `internal/exitconditions/condition_store.go:20-39` | When approved | project | Yes |
| `baseline.json` | What the working tree differed by when the run started. Stays on the machine. | `baseline.go:16-18`, `:75` | At run start | run | No (run store) |
| Exit-condition catalogue | 37 library entries with ID, tier, DoD type, level and probe. | `internal/exitconditions/library.go` | Shipped in the CLI | catalogue | Not per idea |

### 1.8 Discovery and probes

| Field | Meaning | Written at (CLI and companion) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `discovery/<topic>/` files: `research.md`, `landscape.md`, `concepts.md`, `system-map.md`, `behaviour.md`, `understanding.md`, `mocks/index.md`, `experience.yaml`, `scan.md` | Discovery outputs for a topic. These are files in the project folder, not in `.akka/`. | `receipt.go:101-103` (list); `internal/companion/specify/discovery_plan.go:306` (`topic.md`); `discovery.go:387` | When a Discover run writes them | topic | Yes |
| `discovery/areas.md` | Discovery areas. | `internal/companion/specify/discovery.go:1300` (read) | Discover | project | Yes |
| `.akka/discovery/run.json` | Discovery run state. | Path constant `RecordPath` at `internal/discovery/record.go:17`; written by the probes (`internal/companion/specify/discovery_sources.go:171`) | During a discovery run | run | Yes |
| `.akka/specify/gate-history.jsonl` | History of gate decisions. | `internal/companion/specify/discovery.go:703` | When a gate changes | project | Yes |
| Company probes (`probes:` in policy) | Probes the org policy declares, up to 64. | `internal/governance/governance.go:315` (`Probes`); `internal/exitconditions/policy.go` (`Probes` field) | Fetch of the policy | project | Fetched from the org URL |
| Probe run results | Results of probes against the project. | `internal/probes/probes.go:46` (`Set`), `:57` (`Declare`), `:83` (`Answer`) | When declared or answered | project | Yes |
| Experience standard | Company rules from the policy, merged with `.akka/experience.yaml`. | `internal/sdd` tool `akka_sdd_experience` (`internal/mcp/tools/sdd_experience.go:14`) | Read | project | Policy fetched; project file is committed |

### 1.9 Questions and threads

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `RunQuestion` `{station, visit, run, question, options, answer, option}` | A question a waiting run asked, and its answer. | `questions.go:8`; `Run.question` and `Run.options` at `receipt.go:309`; answers as `answered` events | When asked and when answered | run | Yes |
| `QuestionOption` `{key, label, effect}` | A choice a question offers and its effect. | `question_options.go:35`; `AnsweredOption` at `question_options.go:102` | When asked | run | Yes |
| `RunThread` `{id (TH-n), run, title, agent, startedAt, endedAt, outcome (done/failed), reason}` | One research thread of a run: one regulation, competitor, material or part of the existing system. | `threads.go:48` (`RunThread`); `threads.go:39` (`ThreadOptions`); MCP tool `akka_run_thread` | When started and ended | run | Yes |

### 1.10 Ship and receipts

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `Ship` `{steps, override: {red, open}}` | What a release ship did: ship steps it ran, and unmet conditions shipped in À la carte mode. | `ship.go:14`, `:21` (`ShipOverride`) | At the Ship close | idea | Yes |
| `shipped` event `{ref (commit), shipSteps, override, repository}` | The handover: the commit and the repository address with no user or password. | `ship.go:107` (`Shipped`); `events.go` `Event` struct (`Repository`) | At ship | idea | Yes. The repository address is in the record, and the git push sends it. |
| `Follow` and `Makeup` | After a handover on the internal lane, the record of the search for the service in the Akka environment. | `follow.go:125` (`Follow`), `:76` (`Makeup`); `ReadFollow` `:545`; `AppendFollow` `:564` | Each follow step | idea | Read from outside: the search queries the Akka environment (see section 2) |
| `Output` `{path, commit}` | Files a run produced, at its commit. | `receipt.go:375` | At run close | run | Yes |
| `SpecLink` `{spec, linked, reason, replaced}` | Spec linked to an idea at Specify close. | `receipt.go:1451` | At Specify close | run | Yes |
| `SentBack` / `VisitRef` / `SendBackReason` | A send-back and the visit it reopened. | `writes.go:107`, `:116`, `:261` | At send-back | visit | Yes |

### 1.11 Transcripts

| Field | Meaning | Written at (CLI) | When written | Scope | Leaves project folder today |
|---|---|---|---|---|---|
| `transcripts/<run>.jsonl` and `transcripts/<run>.summary.json` | Full turns of a run, and a summary. | `usage.go:201` (path), `:158` (`transcriptsDir`), `:239` (`MaxCommitBytes = 100 MB`), `:300-312` | At run close | run | See note A |

**Note A (transcripts and git).** The shared `.gitignore` written by `ensureRoot` holds only `.tmp-*` (`gitignore.go:23`, `:27`). A shared file from an earlier CLI may hold `*/transcripts/` (`gitignore.go:14-18`, `:347-361`). The retirement step removes that line and adds per-idea lines for shipped and dropped ideas and for oversized files (`gitignore.go:96-99`, `:186-200`). Whether a given project's transcripts reach git therefore depends on that project's `.gitignore` files. This inventory did not run `git check-ignore` on a real project, so the default outcome was not confirmed.

### 1.12 Fields that are per idea, per run, per task, per station

| Level | Fields |
|---|---|
| Per idea | Identity, owner, project, topic, spec, lane, limits, decisions, pause and drop, follow, gates, idea events, timeline summary |
| Per station visit | Receipt header, Conform verdict, visit events, sendBack |
| Per run | Run lines, usage, transcript, questions, threads, outputs, files changed, baseline, activity |
| Per task | Task state, TaskDone, TaskUsage, TaskAgent, PlanWait, held and taken state |
| Per decision | AgentDecision, Reversal, PlanDecision, DecisionAnswer |

## 2. Where the records live and who can read them

| Store | Path | Contents | Who can read | Leaves the machine |
|---|---|---|---|---|
| Idea record | `<project>/.akka/record/<idea>/` (`idea.go:244-248`) | All idea files in section 1 except open-run state | Anyone with the project folder. Anyone with the git remote if committed. Companion HTTP routes (`internal/companion/specify/ideas.go:97-178`). | Yes, through git if committed. Transcripts: note A. |
| Record root | `<project>/.akka/record/` with `.gitignore` and `.locks/` (`gitignore.go:23-27`, `gitignore.go:69`) | Shared ignore file and lock files | Same | Same as above |
| Open run store | `~/.akka/local/<project key>/runs/<run>/` (`store.go:16-30`, `store.go:74` `localRoot`, `store.go:119` `RunStoreDir`); `AKKA_LOCAL_DIR` overrides the root | `meta.json`, run lines, `baseline.json` until close | Any process running as the same user (`store.go` `LocalFile` comment) | No |
| Project key | Folder name plus a hash of its path (`store.go` `projectKey`) | Keeps two projects of the same name apart | Same as above | No |
| Governance policy | Fetched from `governance-policy-url` (`internal/config/system.go:31`) into `<project>/.akka/governance/` (`governance.go:601` `Dir`), with a fetch record `governance-fetch.json` in the machine's local state (`governance.go` `recordFile`) | Org policy | Anyone with the project folder | Fetched from the org URL (`internal/governance/fetch.go`) |
| Exit-condition state and approvals | `<project>/.akka/exit-conditions.yaml`, `.akka/approvals/probes/`, `.akka/approvals/conditions/` | Mode, probe and condition approvals | Anyone with the project folder | Yes, through git |
| Discovery | `<project>/discovery/<topic>/` and `discovery/areas.md` | Discovery files, mocks, experience | Same | Yes, through git |
| Org platform config | Server-side scoped config resolved by `internal/orgconfig/resolve.go` (`Query` at `:44`, `ResolvedValue` at `:93`) | Region, project and service scoped platform values with provenance | Platform admins through the Akka API | Server-side |
| Model and gateway traffic | Akka's gateway (`receipt.go:1044-1046` `GatewayCaller`, sent as `x-akka-system-id`) | Model calls and usage | Akka gateway | Yes. Prompts and replies go to the model through the gateway. |
| Makeup and follow | Akka environment services and releases (`follow.go` header comment) | Search results for a handed-over service | Akka environment | Read from Akka |
| Shipping | `shipped` event with commit and repository address (`ship.go:107`) | Handover record | Anyone with the record | Address goes to git |

Only the CLI writes record files. Console runs are denied file access to `.akka/` by the run's file tools (`internal/exitconditions/probe_store.go:19-20`). Each write holds the idea's lock (`events.go:215`, `:315`).

No org-level store for idea records was found. No idea record is sent to a central service by the record code. Git push of a committed record is the only route that carries it off the machine, and follow and usage are reads from Akka into the record.

## 3. What the console shows for many ideas today

### 3.1 Ideas list

| Item | What it does | Evidence |
|---|---|---|
| Scope | One project per list. The list reads `useIdeasList(project)`, which calls `/specify/<project>/ideas`. | `modules/specify/ideas/api.ts:582`, `:29`; `modules/specify/ideas/IdeasPage.tsx:467-470` (`system` from `useScope`) |
| Views | Five views: In motion, Needs you, Running, With others, Shipped. | `modules/specify/ideas/derive.ts:644-659` (`VIEWS`, `VIEW_NAMES`) |
| Counts | Each view has a count (`inMotion`, `needs`, `running`, `with`, `shipped`). The companion counts are used when served. | `derive.ts:~670-730` (`countsOf`); `api.ts` `IdeasListAnswer` |
| Order | Fixed urgency order: rank by state (needs, running, with, idle or paused or handed-over, dropped or shipped, damaged), then the station's date (newest first), then creation date, then id. Shipped sorts by ship date, newest first. No user sort. | `derive.ts:661-690` (`RANK`, `byUrgency`, `byShip`) |
| Filters | Only the view. No text filter and no field filter on the list. | `IdeasPage.tsx:210-260`; no input element in `IdeasPage.tsx` or `IdeaRow.tsx` |
| Search | The global search (Ctrl+K) lists ideas by title with their station. | `modules/specify/ideas/search.ts:11-42` (`ideaEntries`, `useIdeasSearch`) |
| Row fields | Title; kind (`project.kind`: extends or new project); station bar of nine parts (one per station, with status); the station and what is happening now (`now`); lane (`akka` or `internal`); cost against the limit; run time against the limit, where served; state. | `modules/specify/ideas/IdeaRow.tsx:12-14`, `:27-29`, `:39-53` (station bar), `:56-75` (station label and progress), `:85-150` (`CostMeter`), `:160-190` (`RunLimitMeter`), `:218-220` (served check), `:294-307` (kind and lane) |
| Owner on the row | Not shown. The owner is on `IdeaSummary` (`derive.ts:102-160`), but `IdeaRow.tsx` does not render it. | `IdeaRow.tsx` (no `owner` reference) |
| Cost against limit | Bar with the cost and the limit. The bar takes the danger tone at the limit. An unknown part of the cost names the unpriced models and links to Prices. | `IdeaRow.tsx:81-150` |
| Run time against limit | Column shown only when the CLI serves the run time limit. | `IdeasPage.tsx:203`; `IdeaRow.tsx:218-220` |
| Paging | No paging control found in `IdeasPage.tsx`. The list renders the ideas the view holds. | `IdeasPage.tsx:293-360` |
| Damaged ideas | An idea whose record cannot be read is listed, with a damaged state, and is named as unread. | `derive.ts:644-690` (`damaged` rank 5); `api.ts` `UnreadIdea` |

### 3.2 Now and attention counts

| Item | What it does | Evidence |
|---|---|---|
| Now views | Needs attention, Changes, and Get started (while onboarding is open). | `core/nav/nav.ts:79-89` |
| Attention for Ideas | Build items, plus one row for each idea waiting on the viewer. Each row names the idea, its station and its waits. | `modules/specify/ideas/attention.ts:8-35` (`useIdeasAttention`) |
| Needs you count | Top-bar count of waits on the viewer, and the bottom bar's count of Now rows with ideas counted by their waits. | `core/now/policy.ts:20`, `:78-79` ("ideas wait on you", links to `/ideas?view=needs`), `:155` |
| Needs-you helper | Gathers waits on the viewer. | `modules/specify/ideas/needsYou.ts` (46 lines) |
| Cost in Now | Cost is shown on Now against the period. The mock shows "$62.15, preliminary". | `p2-06-now.png` |

### 3.3 Idea detail

| Item | What it does | Evidence |
|---|---|---|
| Workspace | Facts (lane, owner, limit, run time), tabs by station, the record, the transcript, the plan and its tasks, and gates. | `modules/specify/ideas/IdeaWorkspace.tsx` (`Fact` at `:597-611`), `StationBody.tsx`, `plan/PlanBand.tsx`, `ReviewGates.tsx` |
| Timeline | Derived from receipts and events; replay view. | `modules/specify/ideas/replay/IdeaView.tsx`; `replay/idea.ts` |
| Conform | Verdict and rows by exit condition. | `modules/specify/ideas/ConformReader.tsx`, `conformRows.ts` |

### 3.4 System and scope

| Item | What it does | Evidence |
|---|---|---|
| System menu | Top bar System slot. Lists systems on this machine (`useSystems`), with a folder and About pane. Choosing a system never changes the environment. | `core/systems/SystemMenu.tsx:47-50`, `:346-352`; `core/components/shell/TopBar.tsx:132-133` |
| Scope select | "This system's <noun>" and "All <noun> on this machine". | `core/components/shell/ScopeSelect.tsx:1-37` |
| Where the scope select is used | Only `routes/activity.$view.tsx` was found to use it. The Ideas page does not. | grep of `ScopeSelect` across `apps/local-console/src` |
| Cloud console | No Specify content. The text matches are login components. | grep of `apps/cloud-console/src` for "specify" and "idea" |

### 3.5 Companion routes for ideas (what the console calls)

| Route | Purpose | Evidence |
|---|---|---|
| `GET /specify/:project/ideas` | The list | `internal/companion/specify/ideas.go:97` |
| `GET /specify/:project/ideas/:id` | One idea | `ideas.go:105` |
| `GET /specify/:project/ideas/:id/record` | The record of one idea | `ideas.go:109` |
| `GET /specify/:project/ideas/:id/experience` | The idea's experience | `ideas.go:107` |
| `GET /specify/:project/ideas/:id/follow` | Follow state | `ideas.go:111` |
| `GET /specify/:project/ideas/:id/plan` and `plan/tasks/:task` | Plan and task detail | `ideas.go:113-115` |
| `GET /specify/:project/ideas/:id/runs/:run/transcript` | Transcript | `ideas.go:119` |
| `POST` on `answers`, `decisions`, `lane`, `limit`, `run-limit`, `advance`, `pause`, `resume`, `drop`, `split`, `follow-up`, `observations`, `follow` | Writes to an idea | `ideas.go:131-178` |
| `GET /specify/:project/specs`, `/docs`, `/auditors`, `/mode` | Specs, docs, exit conditions, mode | `specify.go:291-303` |

## 4. Organization-level configuration that exists

| Control | Where | What it sets | Shapes idea runs today |
|---|---|---|---|
| Governance policy URL | `internal/config/system.go:31` (`governance-policy-url`); fetched at `internal/governance/governance.go:108` (`FetchPolicy`) and `:118` (`Refresh`) | Source of the org policy | Yes. Fetch runs on Specify commands (`cmd/akka/sdd.go:249`). A managed floor overrides a `--policy` flag (`cmd/akka/sdd.go:206-215`). |
| Org policy file (`OrgPolicy`) | `internal/exitconditions/policy.go:19-40` | `apiVersion`, `kind`, `org`, `version`, mode, ship, toolchain, exit conditions, completion, waivers, rollout, required surfaces, documentable, probes, decisions | Yes |
| Mode | `policy.go:97-102` (`ModePolicy`: `default`, `allowed`, `locked`); `internal/record/conform.go:16` (`Enforced`) | Enforced or À la carte. Locked modes cannot be changed. | Yes. Enforced refuses a run without an approval; À la carte records a bypass (`receipt.go:1047-1049`). |
| Ship policy | `policy.go:104-115` (`ShipPolicy`: `steps`, `in_scope_auditor_tiers`, `emit_receipt`; `ShipStep`) | Ship steps the org runs, and which tiers are in scope at ship | Yes at Ship. `ship.go:14-24` records the steps and any override. |
| Toolchain | `policy.go:117-121` (`ToolchainPolicy`: `akka_cli`, `locked`) | Pins the CLI version | Yes |
| Exit conditions (per org) | `policy.go:124-143` (`PolicyEC`: `ref`, `level`, `params`, `id`, `tier`, `dod_type`, `provenance`, `kind`, `invariant`, `signal`, `probe`, `pass`, `autonomy`, `check`, `auditor`) | Which conditions apply and at what level | Yes |
| Governance levels | `internal/exitconditions/model.go:83-98`: `ALWAYS-APPLY`, `NEVER-APPLY`, `ON-BUT-DEV-CONFIGURABLE`, `OFF-BUT-DEV-CONFIGURABLE` | Locked on or off; or on or off, changeable by the project | Yes |
| Tiers | `model.go:21-23`: `product`, `project`, `process` | Grouping of conditions | Yes |
| DoD types | `model.go:32-51`: functional, data-integrity, reliability, performance, security-compliance, operability, experience, agentic-ai-safety, documentation-training, repository-hygiene, pipeline-scanning, code-test-health, environment-dependencies, content-brand-governance, enterprise-integration, infrastructure-deployment, process-integrity, build-efficiency | Business category for each condition | Yes |
| Condition kinds | `model.go:61-62`: `completion`, `prohibition` | Must become true, or must never happen | Yes |
| Exit-condition library | `internal/exitconditions/library.go`: 37 entries | Shipped catalogue of conditions | Yes, by reference from the policy |
| Completion policy | `policy.go:145-149` (`CompletionPolicy`: `default_preset`: `confidence-pass`, `percent-threshold`, `all-must-pass`; `human_review_required_for`) | How the verdict is reached; which DoD types need a person | Yes at Conform |
| Waivers | `policy.go:151-158` (`WaiverPolicy`: `allowed`, `require_approval_for`, `default_expiry_days`, `max_expiry_days`, `approvers`) | Whether a condition may be waived, who approves, and for how long | Yes |
| Rollout | `policy.go:160-164` (`RolloutPolicy`: `mode`: `warn-then-enforce` or `immediate`; `enforce_after`) | When conditions start blocking | Yes |
| Decisions allowed | `policy.go:51-58` (`DecisionsPolicy`: `allowed` list of `person` or `agent`) | Whether the agent may make decisions for the idea. Person is always allowed. | Yes. `decisions` shows the policy as applied (`derive.go:214-217`). |
| Company probes | `policy.go` (`Probes`); `internal/governance/governance.go:315` (`Probes`), up to 64 (`maxProbes`) | Probes the company runs | Yes |
| Required surfaces | `policy.go` (`RequiredSurfaces`) | Harness capabilities every project must cover | Yes |
| Documentable | `policy.go` (`Documentable`) | Things a content policy needs a documentation page for | Yes |
| Experience standard (company) | Company rules in the policy, merged with `.akka/experience.yaml` (`internal/mcp/tools/sdd_experience.go:14`) | Rules that screens and conditions are checked against | Yes |
| Run rules | `internal/runrules/runrules.go:34-45`: `deny.files`, `deny.commands`, `deny.tools` in `.akka/run-rules.yaml` | What a project's runs may not touch | Yes, per project (not org) |
| Run time limit | Per idea, up to seven days (`run_limit.go`) | Time limit per station run | Per idea. No org default found. |
| Spending limit | Per idea (`lifecycle.go:134`, `idea.go:148` `limitUsd`) | Cost limit per idea | Per idea. No org default found. |
| Budgets | `internal/companion/tokenomics/budgets/types.go` (comment on `Answer`): "No shipped service keeps a budget" | Budget monitors show burn and forecast only | No org budget is kept |
| Platform scoped config | `internal/orgconfig/resolve.go` (scopes region, project, project+region, project+service) | Platform configuration values with provenance (for example JVM sizing) | Not Specify controls |

The factory's controls are therefore: the org policy (mode, ship, exit conditions and levels, completion, waivers, rollout, decisions, probes, toolchain), the project's run rules and exit-condition state, and the per-idea limits and decisions. No org-level spending budget or org-level idea default was found.

## 5. What agents can read today about other ideas or history

### 5.1 MCP tools (`internal/mcp/tools/`)

| Tool | Returns | Scope | Evidence |
|---|---|---|---|
| `akka_run_context` | Whether the command runs in a console run, and if so: idea, station, run, visit, spec, topic, decisions, questions with owner answers, agent decisions with reversals, `sentBack`, `sentBackMocks`, `mocks`, `gates`, and `experience`. The only tool that returns an idea's own history. | The idea of the current run, only | `internal/mcp/tools/sdd.go:907-925` |
| `akka_run_start` | Run id; refusal JSON `{refused, message, remedy}`. | Opens a run | `sdd.go:851-872` |
| `akka_run_close` | Records the run's end, HEAD, files changed, outputs. | Closes a run | `sdd.go:874-` |
| `akka_run_decide` | Records an agent decision for the owner; `ask: true` asks whether it is the agent's to make. | Idea of the open run | `internal/mcp/tools/sdd_decide.go:15` |
| `akka_run_task` | Start, tick or raise a task in an Implement or Converge run. Start returns the task's instructions. | Task of the open run | `sdd_task.go:15` |
| `akka_run_thread` | Start or end a research thread of an open run. | Thread of the open run | `sdd_thread.go:15` |
| `akka_idea_mock_propose` | Proposes the next version of a mock in a Discover run. | Idea of the open run | `sdd_mock.go:15` |
| `akka_idea_gate_declare` | Declares a review gate in a Plan run. No tool approves a gate. | Idea of the open run | `sdd_gate.go:16` |
| `akka_sdd_experience` | The project's experience standard, merged, each rule with its exit condition. With `topic`, the idea's placement of the standard. | Project; idea when `topic` given | `sdd_experience.go:14` |
| `akka_sdd_instructions` | Writes a station's instructions to `.akka/instructions/<name>.md` and returns the path. | Station | `sdd.go:88` |
| `akka_sdd_list_specs` | Lists feature specs under `specs/` and which artifacts exist. | Project | `sdd.go:607` |
| `akka_ec_list` | Resolved exit conditions: id, tier, dod_type, provenance, level, on, locked, status. | Project | `internal/mcp/tools/exitconditions.go:72` |
| `akka_ec_status` | Manifest of every condition by tier, with lock, on or off, status, provenance. | Project | `exitconditions.go:49` |
| `akka_ec_rollup` | Counts by status, by tier and by DoD type. | Project | `exitconditions.go:62` |
| `akka_ec_summary` | Plain summary of build state for the user. | Project | `exitconditions.go:185` |
| `akka_ec_conform`, `akka_ec_approve`, `akka_ec_capture`, `akka_ec_waive_surface`, `akka_ec_adequacy_submit` | Conform, approve, capture, waive a surface, submit an adequacy review. Listed in `internal/mcp/toolsets/mapping.go:106-107`. Descriptions not read in this pass. | Project | `internal/mcp/toolsets/mapping.go` |
| `akka_backoffice_*`, `akka_browser_*`, `akka_canvas_*`, `akka_local_*`, `akka_services_*`, `akka_routes_*` | Runtime, browser, canvas and service tools. They do not return idea records. | Not Specify history | `internal/mcp/tools/` |

Agents cannot list other ideas through MCP. `akka_run_context` covers one idea. Other ideas' records are reachable only through the companion routes in section 3.5, or by reading files under `.akka/record/`.

### 5.2 Instructions that point agents at records

Each station command file in `internal/sdd/instructions/commands/` names `akka_run_start`, `.akka/record`, or `akka_run_context`:

| File | Matching lines (count) |
|---|---|
| `analyze.md` | 16 |
| `build.md` | 3 |
| `clarify.md` | 15 |
| `conform.md` | 17 |
| `converge.md` | 16 |
| `deploy.md` | 12 |
| `discover.md` | 27 |
| `implement.md` | 18 |
| `plan.md` | 18 |
| `review.md` | 16 |
| `ship.md` | 14 |
| `specify.md` | 16 |
| `tasks.md` | 16 |

Count is `git grep -c` output for the three patterns. The lines were not read individually in this pass.

## 6. Gaps for fleet management (facts only)

### 6.1 One system

| Area | What exists | What is absent |
|---|---|---|
| Listing ideas | One list per project, five views, fixed order, no filter except view | No user sort, no text filter, no field filter, no paging |
| Cost | Per idea and per task; limits per idea | No project budget kept; budget monitors show burn only |
| Waits | Per idea, counted for the viewer | No roll-up of waits by role or by station across ideas on the page |
| Agent decisions | Per idea, in run records; `decisions` policy shown | No per-project view of agent decisions and reversals |
| Discovery | Per topic, in files | No list of topics across ideas |
| Live activity | Shown while a console run is open | Not kept after the run |
| Idea id | Unique within a project | No id that is unique across projects |

### 6.2 Many systems (one machine)

| Area | What exists | What is absent |
|---|---|---|
| Choosing systems | System menu lists systems on this machine | The Ideas page reads one system only |
| Machine-wide scope | `ScopeSelect` offers "All <noun> on this machine" and is used on Activity | Not used on Ideas. No machine-wide idea list. |
| Records | One `.akka/record/` per project folder | No index across projects on the machine |
| Run store | One folder per project key under `~/.akka/local` | No index across projects |
| Policy | Each project fetches the same org policy into its own `.akka/governance/` | No per-system view of which policy version each system holds beyond the fetch record |
| Cost | Per idea | No cost roll-up by system |

### 6.3 Organization

| Area | What exists | What is absent |
|---|---|---|
| Idea store | Git holds committed records per project | No org-level store for idea records or events |
| Controls | Org policy sets mode, ship, conditions, levels, completion, waivers, rollout, decisions, probes | No org budget or idea-level default |
| Visibility | Companion routes per project; console per machine | No org-wide Specify view. The cloud console has no Specify content. |
| Agent reads | Agents read one idea by `akka_run_context`, and project-level condition status by `akka_ec_*` | No tool returns history across ideas or systems |
| Platform config | Scoped by region, project and service (`orgconfig`) | Not Specify controls, and no Specify scope |
| Records sent out | Git push, the gateway (model calls and usage), Akka environment reads (follow) | No fleet telemetry from record code was found |

## Open items for the reader

1. The transcript git status in note A was not checked against a real project with `git check-ignore`.
2. `akka_ec_conform`, `akka_ec_approve`, `akka_ec_capture`, `akka_ec_waive_surface` and `akka_ec_adequacy_submit` were listed, but their descriptions were not read.
3. The `Run` and `Event` kind lists were summarised, not enumerated line by line.
4. The `#`-numbered line references in the console are to the working tree at `635e9e7`, which is detached HEAD.

Path of this file: `C:\Users\tyler\competition\_internal\positioning\2026-12-idea-fleets\research\F1-internal-inventory.md`
