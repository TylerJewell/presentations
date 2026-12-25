# My IdeAItion and the factory, stage 1: design

Confidential. Internal. Prepared 2026-12-10. Replaces the 2026-12-10 "fleets" design. The 26 decisions from that design are mapped in section 8.

Updated 2026-12-12 for Tyler's rulings on decisions 1 to 6, which are recorded under each decision in section 5. Decision 3 replaced checkpoint levels with a four-tier autonomy slider. Decision 6 replaced matching by commit with a list of linked pull requests for each idea. The requirements, screens, stories and mock list below follow the rulings. Stories S1-07 and S2-06 were added for them. The mocks are in `mocks/`.

Updated again 2026-12-12 for Tyler's review of the mocks, recorded under decision 1 in section 5. The machine-wide area is named "My IdeAItion". It is a summary across ideas and systems and holds no page for one idea. What only an idea has (its tier and station tiers, its stops, what its runs read, its linked pull requests) is added to that system's existing Ideas page (section 3.11). Every idea shown in My IdeAItion opens on its system's Ideas page, and the System selector switches (section 3.12, requirements R5.x, stories S5-01 to S5-03). Section 3 now holds eleven screens, section 4 holds 27 stories, and the mock set holds 36 mocks.

Stage 1 is one person, on one machine, overseeing every idea they own across every system they work on there. The name "the factory" is provisional.

Source keys used below: F1, F2 and F3 are the research files in `research/`. MIG is `2026-12-migration-observability/design.md`. PR3 is akka/robert-mcp pull request #3, read with `gh pr view 3 -R akka/robert-mcp --json body`. Mocks are the PNG files in `2026-12-migration-observability/mocks/`.

## 1. Stage 1 scope

### 1.1 Who and what

The user is one person who owns Akka Specify ideas. The person works on several systems on one machine. A system is a project folder that holds `.akka/` records. [F1 2]

Stage 1 covers the ideas that person owns on that machine, in every project the console lists there. It does not cover other people's ideas, even when they share a system.

### 1.2 What is read, and from where

| Source | Location | What it gives stage 1 | Source |
|---|---|---|---|
| Idea records | `<project>/.akka/record/<idea>/` | Identity, owner, stations, runs, gates, decisions, limits, Conform verdicts, ship commits | F1 1.1-1.10, 2 |
| Open runs | `~/.akka/local/<project key>/runs/<run>/` | Runs in progress, and `baseline.json` until close | F1 2 |
| Companion routes, one call per system | `GET /specify/:project/ideas`, `/ideas/:id`, `/ideas/:id/plan`, `/ideas/:id/runs/:run/transcript` | The per-idea summary, waits, plan and task detail | F1 3.5 |
| Project run rules and exit-condition state | `<project>/.akka/run-rules.yaml`, `.akka/exit-conditions.yaml`, `.akka/approvals/` | Denied files and commands, condition modes | F1 1.6, 1.7, 2 |
| Organization policy | `<project>/.akka/governance/`, fetch record in machine local state | Mode, ship steps, exit conditions, rollout, decisions policy | F1 2, 4 |
| Usage and cost | Run records, field `usage` | Cost per run, per station, per model, with source (`gateway`, `gateway-unknown`, `agent`) | F1 1.4 |
| Transcripts | `<project>/.akka/record/<idea>/transcripts/` | Not read by any stage 1 read path | F1 1.11, note A |
| Robert-mcp status data | Read-only tools of roberts-mcp, as the status line uses them | Counts, and for each pull request its repository, number, title, state, review state, link and description text. The description is read on the machine to look for an idea id, and is not stored | PR3; decision 6 |
| Person defaults (new) | `~/.akka/` file, ruled in decision 5 | The autonomy tier, limits, the Needs me thresholds, exit-condition choices, model and skills for new ideas | Decisions 2, 3, 5 |
| Autonomy tiers (new) | `~/.akka/` file, keyed by system, idea id and station | The tier each idea started with, each override for one idea, each override for one station, and the date of each | Decision 3 |
| Pull request links (new) | `~/.akka/` file, keyed by system and idea id | Each idea's list of linked pull requests: repository, number, whether it was found or linked by hand, the date, and each pull request the person unlinked | Decision 6 |
| Machine summary (new) | Local file written by the console, read by the status line | Count of items needing the person, and the urgent count, with no text | Decision 6 |
| Risk rules (new) | `~/.akka/` file, the named risk rules and the kinds of step only a person can do | Rule names, each rule's threshold where it has one, and the run gate each stop maps to | Decision 3 |
| Read log (new) | `~/.akka/` file, one entry per run | Precedent identifiers each run read, and the time of each read | Decision 4 |
| Precedent review state (new) | `~/.akka/` file | Reviewed, excluded and corrected state for each precedent, with dates | Decision 4 |
| Default history (new) | `~/.akka/` file | Each default's prior and new values, with the date and the enforcing action | Decision 5 |

The record code writes files only through the CLI. Console runs cannot write under `.akka/`. [F1 2] Stage 1 writes only the new local files in the table above.

### 1.3 What stage 1 does not need

- No shared store. Nothing is sent off the machine, and no other person reads the person's records through My IdeAItion.
- No credentials. The companion routes run on the machine under the person's user. Robert-mcp keeps its own GitHub access. My IdeAItion holds no GitHub token and calls no GitHub API.
- No organization budget. No organization budget or idea default is kept in any store today. [F1 4, 6.3] Stage 1 shows the person's own spend against their own limits.
- No new CLI record fields. Decision 6 keeps stage 1 out of the record format.
- No cloud console page. The cloud console has no Specify content today. [F1 3.4]

### 1.4 Facts this design depends on, and what is not yet known

- The console's list of systems comes from `useSystems`, which the System menu uses. [F1 3.4] The source of that list was not read. Open item 1.
- Companion routes run per project. Whether the console can call them for many systems in one page load was not measured. Open item 2.
- Whether transcripts reach git depends on each project's `.gitignore`, and was not checked against a real project. [F1 1.11, note A] Stage 1 does not read transcripts, so this does not block it.
- An idea's link to its pull requests is not in any record field, and stage 1 adds none. Commits are never used to match, because an idea can have many pull requests and its commit record varies. A pull request is found when its description names the idea's id, or the person links it by hand. The list is kept in `~/.akka/`. [F1 1.10; decision 6]
- Specify's ship step writes the idea's id into the description of each pull request it opens. This is a change to the ship step's text output, not to the record format. The exact text of the id line is open item 9.
- Finding a pull request reads its description through the read-only tools of roberts-mcp. Whether those tools can search descriptions across repositories in one call was not measured. Open item 10.

## 2. Requirements

Each requirement has an identifier. The group follows the four concepts. Requirements R1.x also cover the meeting with robert-mcp, because that meeting is part of what the person needs to see first.

### 2.1 Concept 1: what needs me now (R1.x)

- R1.1 The console lists every idea on the machine that waits on the person, across every system the console lists. Each row names its system. [F1 3.1, 6.2]
- R1.2 A waiting item is one of: an open run question, a review gate, a review at the end of a station, a step only a person can do, a plan decision, a run past its run-time limit, a spending pause at the limit, or a damaged record. The list uses the wait kinds the CLI already derives. [F1 1.5, 3.1; decision 3]
- R1.3 A stuck idea is one whose run has passed its run-time limit, or whose record has had no event for the period set in decision 2. [F1 1.6]
- R1.4 An at-risk idea is one whose cost has reached the share of its spending limit set in decision 2, or whose latest Conform verdict is not met. [F1 1.4, 1.7]
- R1.5 Each row states the reason, names one action, and carries a button for that action. The button opens the idea at the station and item that waits, on its system's Ideas page. A row with no action does not appear. [concept 4.1; decision 1]
- R1.6 Each figure shows its source and its age in the form "source · age", using the labels the migration design defines. [MIG 4.0a; mocks p2-01, p2-06]
- R1.7 A figure with no measured source shows as not measured, and is not estimated in its place. [MIG 4.0a]
- R1.8 Pull requests and review requests that are linked to one of the person's ideas appear in the Needs me list when they wait on the person, with the repository, the review state and the link. Requests linked to no idea do not appear. [PR3; decision 6]
- R1.9 The Claude Code status line shows the Needs me count and the urgent count from the machine summary file, and robert-mcp's own counts beside it. The status line shows counts and names only. [PR3; decision 6]
- R1.10 The My IdeAItion home shows the count of each state, each with its figure source and age. [MIG 4.0a]
- R1.15 My IdeAItion is a summary across ideas and systems. It shows, for an idea, only what the person needs to choose where to go, and holds no page, tab, tray or expanded row with one idea's detail. [decision 1, ruling of 2026-12-12]
- R1.11 Each row in Needs me names the rule behind it. A stop names its kind (a step only a person can do, a named risk rule, the end of a station, or every decision), the tier in force, and where that tier was set. An at-risk or stuck row names its threshold and the measured value. [decisions 2, 3]
- R1.12 An idea holds a list of linked pull requests across any number of repositories. No commit is used to match a pull request to an idea. [decision 6]
- R1.13 A pull request is found when its description names the idea's id. Specify's ship step writes the id, and a person can add it by hand. The person can also link a pull request to an idea, or unlink one, on the idea, on its system's Ideas page. An unlinked pull request is not found again. [decision 6]
- R1.14 Each linked pull request shows its repository, its state, and whether it was found or linked by hand. An idea is shipped when its Ship station records it. One merged pull request does not mark the idea shipped. [decision 6]

### 2.2 Concept 2: how much each idea runs without me (R2.x)

- R2.1 Each idea runs at one autonomy tier. The four tiers are cumulative: 1 Full autonomy, 2 Stop for risk, 3 Stop at each station, 4 Every decision. Each tier keeps every stop of the tiers before it. [decision 3]
- R2.2 The tier is set on a slider in My defaults. The person can override it for one idea and for one station of an idea, on the idea, on its system's Ideas page. New ideas start at tier 3. Each screen that shows a tier shows where it was set: My defaults, the idea, or the station. [decision 3]
- R2.3 A stop is a run gate the CLI already supports. The console does not stop an agent by any other means. [F1 1.7: `DeclareRunGate`, `ApproveGate`]
- R2.4 An item that the tier in force does not stop for only informs. It appears in Needs me and does not stop the agent. At tier 2, an item that matches no named risk rule informs. At tier 1, a match of a named risk rule informs. [decision 3]
- R2.5 The lane overview groups the person's ideas by autonomy tier and counts each group. [F2 3.1; decision 3]
- R2.6 A step that reaches the idea's spending limit or run-time limit becomes a wait on the person at every tier. Limits are kept apart from the tier. [F1 1.5; F2 3.1]
- R2.7 A step only a person can do stops the agent at every tier. The kinds are a signature, a credential, and an approval the law requires. [decision 3]
- R2.8 A named risk rule is one of: a write to production data, an irreversible step, spend past a threshold in one step, or shipping. The person sets the spend threshold in My defaults. [decision 3]
- R2.9 A tier set for one station applies to that station only, and the idea's tier applies to the other stations. A station override may be higher or lower than the idea's tier. [decision 3]

### 2.3 Concept 3: what my agents learn from my other ideas (R3.x)

- R3.1 An agent running an idea may read the structured records of the person's other ideas on this machine. [F3 A1, A2; F1 5.1]
- R3.2 The read path returns no transcript text. [F1 1.11; decision 4]
- R3.3 Each precedent is one of three kinds: a failed check with the station it failed in, a fix that later passed the same check, or the typical cost of a station. [F1 1.7, 1.4; F3 A7]
- R3.4 A precedent carries its source idea, its station, its date, and its status: holds, failed later, or stale. [F3 A1, A3]
- R3.5 A fix is labelled failed when a later Conform on the same check does not pass. A fix is labelled stale when no Conform has run since its date. [F3 A3, A7]
- R3.6 The person sees each precedent an agent read in each run, in the station's panel of the idea on its system's Ideas page. [F3 Q4; F1 5.1]
- R3.7 The person can exclude a precedent from all runs, or from one run. [F3 A11, A12]
- R3.8 The person can correct a precedent's wording. The correction keeps the original and the date. [F3 A11]
- R3.9 A precedent that a run writes enters the read path only after the person marks it reviewed. [F3 A13]
- R3.10 Every precedent shows its recorded source. A precedent without one is not read. [F3 A1]
- R3.11 When a precedent is recorded, the agent judges how widely it applies and labels it: all systems, or its own system only. The label shows with the precedent, and the person can change it as they correct wording. A precedent labelled for its own system is read only by ideas in that system. [ruling of 2026-12-13]

### 2.4 Concept 4: tuning how my ideas run (R4.x)

- R4.1 The person sets their own defaults for: the autonomy tier, the spending limit, the run-time limit, the Needs me thresholds, exit-condition choices, model, and skills. [F1 1.6; decisions 2, 3, 5]
- R4.2 A default applies to ideas started after it is set. An existing idea keeps the values it has. [F1 1.6]
- R4.3 A change to a default is replayed over the person's recorded runs before it can be enforced. The replay reports each run whose outcome would change. [F3 T2, T4]
- R4.4 The replay shows before and after for every changed run, and counts the changed runs by outcome. [F3 T1, T12]
- R4.5 A replay uses recorded data only. It makes no model call. [decision 5]
- R4.8 A replay of a tier change counts, for each recorded run, the stops the new tier would add and the stops it would remove. It reads the decisions, questions, station ends and risk-rule matches the record holds. It cannot show what the agent would have done after a stop that did not happen. The screen marks this with a qualifier whose definition opens on hover, and carries no sentence for it. [decisions 3, 5]
- R4.6 A default can be enforced, kept as a trial, or discarded. Each change keeps its prior value for rollback. [F3 T6]
- R4.7 Each default lists the ideas it applies to, and the ideas where a person overrode it. [F3 T1]

### 2.5 Opening an idea from My Work (R5.x)

- R5.1 Every place My IdeAItion shows an idea opens that idea on its system's Ideas page, with the idea open in place: the idea table, Needs me rows and their actions, run lanes, a precedent's source idea, Cost, Code work, a default's applies-to list, and the status line's address. [decision 1, ruling of 2026-12-12]
- R5.2 Opening the idea sets the console's selected system to the idea's system. The top bar's System selector shows that system. The selected system is one value for every tab of the console, so other open tabs change with it. [decision 1]
- R5.3 The address of an open idea carries the system and the idea id, and the station when the item belongs to one. The address alone opens the idea, in a new tab or after a restart, and sets the selected system as R5.2 does.
- R5.4 My IdeAItion keeps its view, filters and scope in its address. The browser back arrow and an in-page "Back to My Work" control on the Ideas page return to My IdeAItion with its view, filters, scope and scroll position as they were, and with the opened row marked.
- R5.5 On that return the selected system is set back to the system selected before the idea was opened. If the person picked a system in the selector, or opened another page of the idea's system, while away, the system is not set back.
- R5.6 "Back to My Work" appears only when the idea was opened from My IdeAItion in this tab. An idea opened from an address alone shows the standing "My Work" link, which opens My IdeAItion at its default view and does not change the selected system.
- R5.7 If the address names a system the console no longer lists, the idea is not opened and the selected system does not change. My IdeAItion opens with a notice that names the system, its last known path and the idea id, with commands to add the system again and to open Systems. My IdeAItion's own rows never link to such a system: its ideas leave the counts and tables when the system leaves the list.
- R5.8 If the system is listed and the idea is not found in it, the system's Ideas page opens with its own not-found state, and the selected system is that system.

## 3. Screens

Stage 1 has eleven screens. Ten are new, and one (section 3.11) is the per-system Ideas page, which changes. Screens 1 to 9 are views of My IdeAItion in the local console. Screen 10 is the Claude Code status line. Section 3.12 defines how an idea opens from My IdeAItion; it is a behaviour and adds no screen. Section 7 gives the label text for every part.

My IdeAItion is a summary across ideas and systems. It holds no page for one idea (ruling of 2026-12-12 under decision 1). Each view shows, for an idea, only what the person needs to choose where to go: its title, system, station, state, tier, and its figures against their limits. Everything that belongs to one idea is on that idea, on its system's Ideas page (section 3.11): its autonomy tier and station tiers, its stops, what its runs read, its cost by station and model, its limits, and its linked pull requests.

Every screen follows the rules of the migration design. Each figure states its source and age. Each status states whether it is known, and how. [MIG 4.0a] No screen carries a sentence under its title or a status sentence; a limit or definition that needs words is a qualifier with a definition on hover (open item 13).

### 3.1 My Work (home)

Purpose. The person sees every idea they own on this machine, and what each one needs.

Layout. Four counts, then the idea table. The counts are Needs me with the urgent count, ideas running without the person, linked pull requests that wait on the person, and ideas. The table lists every idea, grouped by state: needs me, running, with others, shipped. Each row shows the title, the system, the nine-station bar, the current station, the autonomy tier, cost against limit, run time against limit, and state.

Parts. Counts, idea table, state groups, code items strip, system filter, search.

Actions. Open an idea on its system's Ideas page (section 3.12). Open Needs me. Open Code work. Filter by system. Search by title.

Robert-mcp meeting point. The code items strip lists review requests and assigned pull requests that are linked to an idea. Its count matches screen 9.

Reads. Companion routes for each system, idea summaries; autonomy file; pull request link file; run store; PR data from roberts-mcp read-only tools.

### 3.2 Needs me

Purpose. The person sees only the items that need an action from them, and goes to each one.

Layout. A list ordered by urgency, then by age. Each row has a type label, the idea and system, the reason, the rule, the age, the source, and one action button.

Parts. Type filter, urgency order, row list, action buttons, source on each row, rule tray.

Actions. Each row names one action: answer a question, approve or decline a gate, review a station, do a step only a person can do, decide a plan decision, raise a limit, open a pull request, or mark a damaged record for repair. The action opens the idea on its system's Ideas page at the station and item that waits, where the existing page already holds the question, gate, decision and limit controls. A pull request opens in the browser. A row leaves the list only when its condition clears.

Rule. A row appears only when a stated rule in decision 2 matches it. A row carries its rule name. [F2 3.1] A row that stops an agent also shows the rule behind the stop: the kind of stop, the tier in force, and where the tier was set. An at-risk or stuck row shows its threshold beside the measured value. An item that only informs says that the agent has not stopped. A second command on the row opens the tray with the rule, the tier in force and where it was set. The tray holds the rule only: the request, its cost by run and the commands that answer it are on the idea. [decision 3]

Reads. Waits from companion routes, run questions, gates, plan decisions, run store, run-limit state, pull request matches.

### 3.3 Run lanes

Purpose. The person sees how far each idea runs without them, and where each idea's tier was set.

Layout. Four columns, one for each autonomy tier in decision 3. Each column holds its ideas. Each idea shows where its tier was set (My defaults or the idea) and any station that has its own tier. A top row counts ideas per tier. Below the columns, the named risk rules and the steps only a person can do are listed, each with its threshold and the stops it made in the last 30 days.

Parts. Tier columns, tier counts, override marker, station override marker, risk rule list, person-only step list.

Actions. Open an idea on its system's Ideas page, where its tier is set. Change a named risk rule's threshold, which applies to steps that start after the change.

Reads. Autonomy file, risk-rule file (decision 3), idea summaries, run gates.

### 3.4 Precedents

Purpose. The person maintains the precedent set that agents read across their ideas.

Layout. A table of precedents with filters for system, check, station and status. Each row shows the precedent text, its kind (failed check, fix, station cost), its source idea, its date, and its status.

Parts. Filters, precedent table, status labels, correction panel, review queue.

Actions. Mark reviewed. Correct wording. Exclude from all reads. Restore an excluded precedent. Open the source idea on its system's Ideas page.

Reads. Conform visits and their verdicts, run failures, station cost totals, the review-state file (new, local).

### 3.5 Cost and limits

Purpose. The person sees their spend against their limits, across ideas and systems.

Layout. Four counts: the total cost with its source, the cost with no price, the ideas at or past the at-risk threshold, and the records that cannot be read. Below them, a table by idea, highest spend first.

Parts. Counts, idea table, unknown-cost count.

Actions. Open an idea on its system's Ideas page, which holds its cost by station and model and its limits.

Reads. Usage on run records, limit fields, unpriced model list from the run records. [F1 1.4]

### 3.6 My defaults

Purpose. The person sets the defaults that new ideas start with.

Layout. The autonomy slider first, with its four tiers and, for the tier chosen, what stops the agent, what only informs, and what runs without the person. Below it, a list of the other default settings, each with its current value, the ideas it applies to, and its trial state. The list includes the Needs me thresholds from decision 2 and the spend threshold of the risk rule.

Parts. Autonomy slider, what-changes table, default list, applies-to count, trial state label, change control.

Actions. Change a default. Open the replay for a changed default. Open the ideas it applies to.

Reads. Person defaults file (new), autonomy file, risk-rule file, idea records for the applies-to list.

### 3.7 Test a default

Purpose. The person sees what a changed default would have done to their recorded runs, before it binds.

Layout. The change, then four counts of replayed and changed runs and their outcomes. Below them, a list of changed runs, each with the value before and the value after, and the run's source. For a change of autonomy tier, each changed run shows the stops the new tier would add and the stops it would remove, by rule. The replay's limit is a qualifier, "No model call", beside the count of replayed runs. Its definition opens on hover or focus: the replay reads recorded runs only, and cannot show what an agent would have done after a stop that did not happen.

Parts. The change, counts, changed-run list, before and after values, outcome label, No model call qualifier, enforce control, discard control.

Actions. Enforce the default for new ideas. Keep it as a trial. Discard the change. Roll back an enforced default to its prior value.

Reads. Run records, usage, limit fields, default history file (new, local).

### 3.8 Systems on this machine

Purpose. The person sees each system the console lists, and whether its records and policy are readable.

Layout. A table of systems. Each row shows the path, the project key, the policy version, the record state, the idea count and the last record event.

Parts. System table, policy label, record state label, idea count, open-run count.

Actions. Open the system's Ideas page, which switches the System selector to it. Refresh the policy fetch. Open the folder.

Reads. System list, governance fetch record, record folder listing, open-run store listing.

### 3.9 Code work

Purpose. The person sees every pull request linked to one of their ideas, in every repository, and the state of each.

Layout. Three groups: all linked, assigned to me, and review requested. Each row shows the title, the repository and number, the state, the review state, the idea it is linked to, and whether it was found or linked by hand. An idea with several pull requests has one row for each.

Parts. Group tabs, link label (found or linked by hand), state label, review state label, link out.

Actions. Open the pull request in the browser. Open the linked idea on its system's Ideas page, where a pull request is linked or unlinked. Open the robert-mcp status detail.

Reads. Robert-mcp read-only data (titles, repositories, links, state, review state, description text), the pull request link file. No commit is read.

### 3.10 Status line (Claude Code)

Purpose. The person sees the Needs me count while they work in Claude Code.

Layout. One dim line above the prompt. It reads the machine summary file and robert-mcp's counts, and shows both in one line. The code count from My IdeAItion is the number of linked pull requests that wait on the person, across every repository. Example text from PR3 shows the format: "HQ: 2 reviews · Assigned to you: 3 PRs · Review requested: 1 PR".

Parts. Needs me count, urgent count, code counts, link text.

Actions. Open My IdeAItion. Open Needs me. The line carries no action button.

Reads. Machine summary file, robert-mcp read-only counts.

### 3.11 Ideas page of one system (existing, changed)

Purpose. The system owner sees the ideas of one system, and one idea open in place with its facts, its station tabs and the chosen station's panel. The page already exists. Stage 1 adds the parts below to it and builds no other page for one idea. The station tabs follow the design approved on 2026-12-12, in which the chosen station is the only card.

Title band. A link, "My Work", opens My Work. When the idea was opened from My IdeAItion the same place holds "Back to My Work" (section 3.12).

Autonomy fact. One fact among the idea's facts: the four tiers as one control, the tier this idea runs at, a mark when the tier was set on the idea, and a command that returns the idea to My defaults. The page today has two controls that the tiers cover: Decisions (Yours, The agent's) and After each station (Step, Continue). Tier 3 is Step, and tier 4 is Decisions: Yours. The mocks draw the Autonomy fact in their place (open item 14).

Tier at a station. The chosen station's panel shows the tier in force at that station, under the station's head. A station with its own tier is marked as an override with the tier it replaces, and carries Clear. Every station carries Set tier, which offers the four tiers.

Stops at a station. The chosen station's panel lists each stop or informing item its runs made there: the step, the run, the rule behind it, the tier in force, the outcome and the source.

Read from other ideas. The chosen station's panel lists each precedent the station's latest run read from the person's other ideas, with its kind, source idea, status and read time, and the commands that exclude it from the next run or from all runs. Precedents excluded for the next run are listed below. A source idea opens on its own system's Ideas page.

Pull requests. One fact gives the count of linked pull requests and how many wait on the person. A list at the foot of the open idea holds one row for each: repository, number, title, state, review state, whether it was found or linked by hand, and the date. Each row has Unlink and Open. A Link a pull request command takes a pull request address. The list states the id text that a description must name for a pull request to be found, and lists the pull requests the person unlinked. A merged pull request does not change the idea's state.

Unchanged. The idea's lane, owner, mode, cost and run time against their limits, its timeline, plan, station tabs, station content, waits and their commands, and transcript.

Actions added. Set the autonomy tier for this idea. Set or clear the tier for one station. Exclude a precedent. Link a pull request. Unlink a pull request. Go back to My IdeAItion.

Reads added. Autonomy file, risk-rule file, run gates, read log, review-state file, pull request link file, PR data from roberts-mcp read-only tools.

### 3.12 Opening an idea from My Work

Every place My IdeAItion shows an idea opens that idea on its system's Ideas page: a row of the idea table, a Needs me row and its action, an idea in a run lane, a precedent's source idea, a row of Cost, the idea of a Code work row, an idea in a default's applies-to list, and the address in the status line. Requirements R5.1 to R5.8 define the behaviour, and stories S5-01 to S5-03 test it.

- The address is `/ideas?system=<system>&open=<idea id>`, with `station=<station>` when the item belongs to a station. The address carries the system because idea ids are numbered within one system.
- The console keeps one selected system for every tab, on its local server. [`useActiveSystem`: "The console server remembers it, so every tab and ask sees the same one"] Opening the idea sets the selected system to the idea's system, so the top bar's System selector and every other page change with it.
- My IdeAItion keeps its view, filters and scope in its own address (`/my-ideaition?view=needs-me&kind=stuck&system=all`), and the browser restores the scroll position. The browser back arrow and the in-page "Back to My Work" control therefore return to the same state.
- On return, the System selector is set back to the system it showed before the idea was opened. Recommendation: restore it. Opening an idea from a summary is a look into another system, and the person has not chosen to move the rest of the console there. Without the restore, the left nav's pages (Services, Controls, Cost) would open on a system the person never picked. There is one exception. If the person picks a system in the selector, or opens another page of the idea's system from the left nav, while away, that is their choice: it is kept, and nothing is restored.
- "Back to My Work" is shown only when the idea was opened from My IdeAItion. The console keeps this in the browser's navigation state and not in the address, so a copied address does not carry it. An idea opened from a copied address shows the standing "My Work" link, which opens My IdeAItion at its default view and leaves the selector as it is.
- If the address names a system that the console no longer lists, the idea is not opened and the selected system does not change. My IdeAItion opens with a notice that names the system, its last known path and the idea, with commands to add the system again and to open Systems. If the system is listed and the idea is not found in it, the system's Ideas page opens with its own "not found" state.

## 4. User stories

Each story has an identifier, the concept it serves, the screen it appears on, what it reads, and acceptance criteria. Stories use the person as the actor.

### 4.1 Concept 1: what needs me now

**S1-01.** As the person, I see every idea on this machine that waits on me, so that I answer them in one place.
- Acceptance: the list includes ideas from every system the console lists. Each row names its system.
- Acceptance: an idea in a system with a failed companion call shows that system as unread, not as empty.
- Screen: 2. Reads: companion routes for each system, run store, gates, questions.

**S1-02.** As the person, I act on a waiting item from its row, so that I do not open each idea to find the action.
- Acceptance: each row has one action button. The button opens the idea on its system's Ideas page, at the station and item that waits, where the action is taken.
- Screen: 2, 11. Reads: gates, questions, plan decisions.

**S1-03.** As the person, I see which ideas are stuck and why, so that I decide whether to wait or intervene.
- Acceptance: a stuck row states the rule it matched and the age of its last event.
- Screen: 2. Reads: run store, run-time limit, record event times.

**S1-04.** As the person, I see each figure's source and age, so that I know how far to trust it.
- Acceptance: every figure on screens 1 to 9, and every figure stage 1 adds to screen 11, carries "source · age". A figure with no source reads "not measured".
- Screen: all. Reads: the source file or record for each figure.

**S1-05.** As the person, I see the pull requests and review requests that belong to my ideas, so that I can pick up review work from the idea that produced it.
- Acceptance: a pull request appears only when its description names an idea's id, or the person linked it by hand. No commit is used.
- Acceptance: an idea with pull requests in several repositories lists every one, each with its repository, its state, and whether it was found or linked by hand.
- Acceptance: an idea with one merged pull request and one open pull request is not shown as shipped.
- Screen: 9, 1, 11. Reads: robert-mcp read-only data, pull request link file.

**S1-06.** As the person, I see the Needs me count in the Claude Code status line, so that I notice it while I work.
- Acceptance: the line updates after each turn and at the interval robert-mcp uses.
- Acceptance: the line holds counts and names only, no idea text.
- Screen: 10. Reads: machine summary file, robert-mcp counts.

**S1-07.** As the person, I link a pull request to an idea and unlink one, so that the list is right when a description does not name the idea or names the wrong one.
- Acceptance: linking takes a pull request address and adds a row marked "linked by hand". Unlinking removes the row, and the pull request is not found again.
- Acceptance: both actions write only the pull request link file under `~/.akka/`. The idea's record and the project folder do not change.
- Acceptance: both commands are on the idea, on its system's Ideas page. Code work in My IdeAItion carries neither.
- Screen: 11. Reads: pull request link file, robert-mcp read-only data.

### 4.2 Concept 2: how much each idea runs without me

**S2-01.** As the person, I set how far an idea runs without me on a slider, so that low-risk steps run without me and risky steps wait for me.
- Acceptance: the slider offers the four tiers in decision 3. The tier set in My defaults applies to new ideas, and new ideas start at tier 3 until the person changes it.
- Acceptance: a tier set on one idea is saved in the autonomy file and shows "override" with the tier it replaced.
- Acceptance: the idea's tier is set on the idea, on its system's Ideas page, on one control with the four tiers. My IdeAItion shows the tier and where it was set, and does not set it.
- Screen: 6, 11. Reads: autonomy file, person defaults file.

**S2-02.** As the person, I see where each idea's tier was set and which named risk rules stop it, so that I can judge the rule and not only the result.
- Acceptance: each idea on screen 3 shows whether its tier comes from My defaults or from an override. Each named risk rule shows its threshold and the stops it made.
- Acceptance: a change to a rule's threshold applies only to steps that start after the change.
- Screen: 3. Reads: risk-rule file, autonomy file.

**S2-03.** As the person, I see each stop before the agent passes it, with the rule behind it, so that I approve the step that matters.
- Acceptance: a stop appears in Needs me as a gate. The agent waits until the person acts. The row names the rule behind the stop, the tier in force, and where the tier was set.
- Acceptance: an item the tier does not stop for appears in Needs me as informing, and does not stop the agent.
- Acceptance: a step only a person can do stops the agent at every tier, tier 1 included.
- Acceptance: the chosen station's panel on the idea lists each stop made at that station, with the rule behind it, the tier in force and the outcome.
- Screen: 2, 11. Reads: run gates, autonomy file, risk-rule file.

**S2-04.** As the person, I see the count of ideas at each autonomy tier, so that I know how much runs without me.
- Acceptance: the counts on screen 3 equal the sum of the rows in each column.
- Screen: 3. Reads: autonomy file, idea summaries.

**S2-05.** As the person, I am asked when a step on a running idea reaches its own limit, so that an idea at any tier cannot spend past the limit unseen.
- Acceptance: the stop appears in Needs me as a limit wait, with the spent amount and its source. It stops the agent at every tier, tier 1 included.
- Screen: 2. Reads: usage on run records, limit fields.

**S2-06.** As the person, I set a different tier for one station of an idea, so that one station gets a closer look, or a looser one, than the others.
- Acceptance: the station's panel shows "override" with the idea's tier it replaced. The other stations keep the idea's tier.
- Acceptance: clearing the override returns the station to the idea's tier.
- Screen: 11. Reads: autonomy file.

### 4.3 Concept 3: what my agents learn from my other ideas

**S3-01.** As the person, I let an agent read my other ideas on this machine, so that it does not repeat a failed check I already fixed.
- Acceptance: the agent reads structured records only, never transcripts.
- Acceptance: each read appears in the run's read log.
- Screen: 11. Reads: idea records, read log.

**S3-02.** As the person, I see which fixes held and which failed later, so that the agent does not trust a fix that stopped working.
- Acceptance: a fix shows "holds" when the next Conform on the check passed, and "failed later" when it did not.
- Acceptance: a fix with no Conform since its date shows "stale".
- Screen: 4. Reads: Conform verdicts, run failures.

**S3-03.** As the person, I see the typical cost of a station in my systems, so that the agent and I know what a station usually costs.
- Acceptance: the station cost states the number of runs it is computed from and the source of their cost.
- Screen: 4, 5. Reads: usage on run records.

**S3-04.** As the person, I see and exclude what an agent read, so that I control what it trusts.
- Acceptance: the station's panel lists the precedents its latest run read. An exclusion applies to the next run that starts.
- Screen: 11. Reads: read log, review-state file.

**S3-05.** As the person, I correct a precedent's wording, so that the agent reads the right lesson.
- Acceptance: the original text and its date remain in the file. The corrected text carries the date of the correction.
- Screen: 4. Reads: review-state file, precedent source.

**S3-06.** As the person, I mark a precedent reviewed before it is read by a new run, so that a precedent a run wrote does not reach other runs unchecked.
- Acceptance: an unreviewed precedent is not read by any run. The review queue lists each one.
- Screen: 4. Reads: review-state file.

### 4.4 Concept 4: tuning how my ideas run

**S4-01.** As the person, I set my defaults for the autonomy tier, limits, Needs me thresholds, exit conditions, model and skills, so that new ideas start the way I work.
- Acceptance: a change applies to ideas started after it. An existing idea keeps its values.
- Screen: 6. Reads: person defaults file, idea records.

**S4-02.** As the person, I replay a changed default over my recorded runs, so that I see what it would have done before it binds.
- Acceptance: the replay reads recorded data only. It makes no model call.
- Acceptance: the replay lists every run whose outcome would change.
- Acceptance: a replay of a tier change lists, for each run, the stops the new tier would add and remove, by rule. The screen carries the "No model call" qualifier, whose definition opens on hover or focus, and no sentence.
- Screen: 7. Reads: run records, usage, limit fields, run gates, autonomy file.

**S4-03.** As the person, I see before and after values for each changed run, so that I judge the change on my own ideas.
- Acceptance: each changed run shows the value before, the value after, and the outcome under each.
- Screen: 7. Reads: run records.

**S4-04.** As the person, I enforce, keep as a trial, or discard a tested default, so that a change binds only when I decide.
- Acceptance: enforcing writes the new value and keeps the prior value for rollback.
- Screen: 7. Reads: default history file.

**S4-05.** As the person, I see which ideas each default applies to and where I overrode it, so that I know what a change will touch.
- Acceptance: the applies-to list is computed from the ideas started after the default was set.
- Screen: 6. Reads: idea records, default history file.

### 4.5 Opening an idea from My Work

**S5-01.** As the person, I open an idea from anywhere My IdeAItion shows it, so that I read and act on the idea in the one place that holds it.
- Acceptance: a click on an idea in the idea table, a Needs me row or its action, a run lane, a precedent's source idea, Cost, Code work or an applies-to list opens `/ideas?system=<system>&open=<idea id>`, with the station when the item has one. The idea is open in place on that system's Ideas page.
- Acceptance: the top bar's System selector shows the idea's system as soon as the page opens, and the left nav's pages are scoped to it.
- Acceptance: My IdeAItion has no route, tab, tray or expanded row that shows one idea's stations, runs, tier controls, agent reads, cost breakdown or pull request list.
- Screen: 1 to 9, 11. Reads: system list, idea summaries.

**S5-02.** As the person, I go back to My IdeAItion as I left it, so that I can work down a list across systems without finding my place again.
- Acceptance: the Ideas page shows "Back to My Work" in its title band when the idea was opened from My IdeAItion in this tab. The control and the browser back arrow give the same result.
- Acceptance: My IdeAItion returns with the same view, filters, system scope and scroll position, and the opened row is marked.
- Acceptance: the System selector shows the system it showed before the idea was opened.
- Acceptance: if I picked a system in the selector, or opened another page of the idea's system, while away, the selector keeps that system on return.
- Acceptance: a reload of the Ideas page keeps the idea open and keeps "Back to My Work" while the tab's history still holds the My IdeAItion entry.
- Screen: 2, 11 (mocks mi-09 to mi-11, mi-36). Reads: the browser's navigation state.

**S5-03.** As the person, I open an idea from its address alone, so that a link from the status line, a note or another tab takes me to the idea.
- Acceptance: the address `/ideas?system=<system>&open=<idea id>` opens the idea and sets the selected system to that system, whatever system was selected before.
- Acceptance: the page shows the standing "My Work" link and no "Back to My Work", and the browser back arrow follows the tab's own history.
- Acceptance: when the system is no longer in the console's list, the idea is not opened and the selector does not change. My IdeAItion opens with a notice that names the system, its last known path and the idea id, with "Add the system" and "Systems".
- Acceptance: when the system is listed and holds no idea with that id, the system's Ideas page opens with its not-found state.
- Screen: 11, 1 (mock mi-12). Reads: system list, idea summaries.

## 5. Decisions for Tyler

The six decisions below concentrate the 26 earlier decisions. Each one states the options, a recommendation, and what it changes. Section 8 maps every earlier decision to one of these six, or to stage 2, or to the stage 1 scope.

### Decision 1. Where My IdeAItion lives and what it covers

- Option A. A new machine-wide page, reached from the console's top bar. Each system's Ideas page keeps its scope and links to it. Recommended.
- Option B. Change the existing Ideas page to cover every system on the machine.
- Option C. Add machine scope to Activity only. Activity already has a scope select with "All ... on this machine". [F1 3.4]

Recommendation: A. The Ideas page stays one system per page, which the system owner needs. The page does not cover the person's work across systems, which is the job of My IdeAItion. Option C keeps the list in Activity, where the person would not look first.


Ruling (Tyler, 2026-12-12): A. A new machine-wide page reached from the top bar; each system's Ideas page keeps its scope and links to it.

Ruling (Tyler, 2026-12-13), replacing the top-bar entry: the page is reached from the left nav, as "My Work", the second entry, between Now and Services. Every "top bar" reference to reaching the page, and the name on the nav entry, follow this ruling; the mocks are still to be updated.

Ruling (Tyler, 2026-12-13): the page is titled "My Work", matching its left-nav entry. The epic and product name (My IdeAItion, lightbend/kalix#17858) are unchanged; everything a person sees in the console that names the page or links to it says My Work (page title, "Back to My Work", "Opens My Work", labels that name the page).

Rulings from the review of the mocks (Tyler, 2026-12-12):

1. Naming. People will confuse "My ideas", which covers every system, with a system's Ideas page. The machine-wide area is named "My IdeAItion", with that capitalisation, on the top-bar button, the page title, its views, and every document and file. "Ideas" stays the name of a system's own page. The address uses `my-ideaition`.
2. No page for one idea. My IdeAItion is a summary across all ideas and systems and holds no idea detail of its own. The seven idea-detail mocks of the first set (stations, runs, autonomy, station override, code, link, unlink) are removed as My IdeAItion screens. What only an idea has (its tier and station overrides, its linked pull requests with link and unlink, its runs) is added to the idea on that system's existing Ideas page, in the station view with the approved station tabs. Section 3.11 holds these additions.
3. Opening an idea. Wherever My IdeAItion shows an idea, a click opens that system's Ideas page with the idea open and switches the console's selected system. The browser back arrow and an in-page "Back to My Work" control return to My IdeAItion with its view, filters, scope and scroll position as they were, and with the System selector restored. Section 3.12, requirements R5.1 to R5.8 and stories S5-01 to S5-03 define this, with addresses that carry the system and the idea, and the case of a system that is no longer registered.
4. Summary only. The remaining views were reviewed for other single-idea content. Removed: the Agent reads tab of one idea (now in the station's panel on the idea), the station and model breakdown inside Cost, Set limit on Cost rows, Set tier on run-lane cards, Unlink on Code work rows, the threshold tray with one idea's cost by run, and the agent's request with Approve and Decline in the Needs me tray. Needs me keeps one action on each row, and the action opens the idea at the step that waits.

### Decision 2. What counts as needing me, and when

- Option A. Waits only, as the CLI counts them today. [F1 3.2]
- Option B. Waits, plus stuck, at-risk, damaged and code items, each with a stated rule and threshold. Recommended.
- Option C. One priority score for each idea.

Recommendation: B. The rules below are proposed values, not measured values. At-risk means cost at 80 percent of the spending limit. Stuck means a run past its run-time limit, or no record event for 24 hours. The person tunes both values in My defaults. The rule and its value appear on each row, so the person sees the reason for each item. Option C hides the reason, and the factory cannot explain a score it does not show.


Ruling (Tyler, 2026-12-12): B. Waits, plus at risk, stuck, damaged and code items, each with its rule and tunable threshold shown on the row.

### Decision 3. How far each idea runs without me

- Option A. Keep the decision mode per idea, person or agent, as today. [F1 1.3]
- Option B. Checkpoint levels per idea, set by named risk rules and overridable. A checkpoint that stops the agent uses a run gate the CLI already supports. A checkpoint that informs appears in Needs me and does not stop the agent. Recommended.
- Option C. A risk score per step, as Uber's green lane is described. [F2 3.1]

Recommendation: B. Uber's risk score method is not disclosed. [F2 3.1] Option C needs measured outcomes per step before the score means anything, and stage 1 has none to measure. Option A cannot express a step that is risky inside an otherwise safe idea. The levels and their rules are a short list named in the risk-rule file, and each one maps to a run gate or an informing checkpoint.


Ruling (Tyler, 2026-12-12): none of A to C. An autonomy slider the person sets, with four cumulative tiers:
1. Full autonomy: the agent stops only at a step only a person can do (signing, a credential, a legally required approval).
2. Stop for risk: it also stops at a step that matches a named risk rule (a write to production data, an irreversible step, spend past a threshold, shipping); other items only inform in Needs me.
3. Stop at each station: it also stops at the end of every station for review (the console's "After each station: Step").
4. Every decision: it stops at every decision and question the agent would otherwise answer.
The tier is set in My defaults and overridable per idea and per station. New ideas start at tier 3. Steps only a person can do stop at every tier. Needs me shows the rule behind each stop.

### Decision 4. Which of my other ideas' records an agent may read

- Option A. Own idea only, as today. [F1 5.1]
- Option B. Structured records of my other ideas on this machine, with precedents labelled by status and age, and every read visible in the run's read log. No transcripts. Recommended.
- Option C. Option B plus full transcripts.

Recommendation: B. Transcripts hold every turn of a run, and whether they reach git was not confirmed. [F1 note A] Option B gives the agent the three precedent kinds in concept section 4.3, which hold the lessons without the conversation. Option A leaves the agent unable to use the person's history at all.


Ruling (Tyler, 2026-12-12): B. Structured records of the person's other ideas on this machine, labelled by status and age, every read in the run's read log; no transcripts.

### Decision 5. Where my defaults live, and how a change is tested

- Option A. A per-person file under `~/.akka/`, outside every project and outside git, with a replay over recorded runs before a change is enforced. Recommended.
- Option B. A file in each project's `.akka/`, committed through git and shared with the team.
- Option C. A change applies at once, with no replay.

Recommendation: A. The replay reads recorded runs and makes no model call. It shows what the record says would change. It cannot show what a new model call would produce, and this limit is shown on screen 7. Option B shares a person's defaults with the team before stage 2 defines who may do that. Option C removes the only check on a change.


Ruling (Tyler, 2026-12-12): A. A per-person file under `~/.akka/`, with a replay over recorded runs (no model call) before a change is enforced.

### Decision 6. What stage 1 writes, and how an idea meets its pull request

- Option A. Stage 1 writes only to `~/.akka/`: defaults, checkpoint levels, the machine summary file, the read log, and precedent review state. An idea meets its pull request by the repository and the recorded commit. An idea without a commit does not match until it ships. Recommended.
- Option B. A pull request field in the idea record, written by the CLI and committed to git. This is a CLI change.
- Option C. Robert-mcp owns the link, and My IdeAItion reads its output.

Recommendation: A. It keeps the record format and the project folders unchanged, and it matches the robert-mcp rule that only titles, paths and links leave the machine. Its gap is an idea that has not shipped, which cannot match a pull request. Option B closes the gap, and becomes the stage 2 path if a team needs the link earlier. Option C moves the link out of Specify's control. Stage 1 does not depend on the transcript git question, because stage 1 does not read transcripts.


Ruling (Tyler, 2026-12-12): revised A. An idea may have many pull requests, and its commit record varies, so commits are never used to match. An idea holds a list of linked pull requests across any number of repositories. A pull request is found when its description names the idea's id (written by Specify's ship step, or added by hand), and the person can link or unlink one on the idea's page. The list lives in `~/.akka/`; project folders and the record format are unchanged. Each pull request shows its repository, its state and whether it was found or linked by hand; one merged pull request does not mark the idea shipped.

## 6. Stage 2 implications

Stage 2 extends My IdeAItion to a team and an organization. The implications below are not designed. Each one follows from a stage 1 choice.

- Decision 1 (My IdeAItion as a page). A team view needs a second data path, because the console on one machine cannot see another person's ideas. The data path is client-driven, as robert-mcp HQ is. [PR3]
- Decision 2 (needs-me rules). Team rules come from the organization policy, so the thresholds need an owner and an approval path before stage 2.
- Decision 3 (autonomy tiers). An organization rule set needs a staged rollout. The policy already has a warn-then-enforce mode. [F1 4]
- Decision 4 (reads). A precedent that leaves one person's machine needs an approval step first. Stage 1 labels each precedent with its review state, so the approval step has a field to read. [F3 A13]
- Decision 5 (defaults in `~/.akka/`). Organization defaults need the policy channel that already carries the org policy. [F1 4] A person's defaults stay on the machine, and the organization can only set its own.
- Decision 6 (writes only to `~/.akka/`, pull requests linked by the idea id in the description). The id in the description is readable by any teammate, but the hand-made links stay on one machine. Stage 2 needs either the pull request field (option B) or robert-mcp's own team pool. The choice reaches the cloud console data path. [PR3; F1 3.4]

Stage 2 does not rank people. Team views show ideas, systems and rules, and no list of people ordered by their figures. [F3 T10; F2 3.3] Rules that come from Verify incidents enter the factory as proposals that a person approves. [F2 3.1; F3 2.2; appendix D24]

## 7. Screen list for the mocks

The mocks use the pink label standard. Each label names the part, then a colon, then what the part does for the person. The set holds 36 mocks, numbered mi-01 to mi-36 in the order below. Each has a labelled and a clean version at 1440 px; mi-04, mi-08 and mi-36 are at 390 px.

### 7.1 My Work (home): mi-01 to mi-04

- mi-01 my-ideaition, mi-02 system not read, mi-03 empty, mi-04 phone.
- Title: My Work: a page for the whole machine, opened from the top bar on every page; it holds no page for one idea.
- Counts: Needs me with urgent, Running without me, Code work, Ideas, each with source and age.
- Idea table: Ideas: every idea you own on this machine; a row opens the idea on its system's Ideas page, and the System selector switches.
- State groups: Grouping: each idea sits in one state, so the ideas that need you come first.
- Autonomy column: Autonomy: the tier this idea runs at, with a mark when you set it for this idea.
- Code items strip: Code work: linked pull requests that wait on you.
- Unread system: Not read: a system whose records could not be read is named, and its ideas are not counted as none.
- Empty state: No ideas: shown before any idea on this machine has you as its owner.
- System filter and search.

### 7.2 Needs me: mi-05 to mi-08

- mi-05 needs-me, mi-06 the rule behind a stop (tray), mi-07 empty, mi-08 phone.
- Type filter: Type: limits the list to one kind of item.
- Urgency order: Order: urgent items first, then the oldest first.
- Row reason: Reason: what the item needs from you.
- Row rule: Rule: for a stop, the kind of stop, the tier in force and where it was set; for at risk or stuck, the threshold and the measured value.
- Informing row: Informing: the agent has not stopped.
- Row action: Action: names the one step that clears the item and opens the idea at that step.
- Rule tray: Rule: the rule behind one row, and the two places to go: the idea, and Defaults.
- Row source: Source: where the row came from and how old it is.

### 7.3 Opening an idea from My Work: mi-09 to mi-12

- mi-09 step 1, a row in Needs me with the Stuck filter on, the System selector on Claims Intake.
- mi-10 step 2, the Ideas page of Loan Origination Assistant with the idea open, the System selector switched, and Back to My Work in the title band.
- mi-11 step 3, back in Needs me as it was, the System selector restored.
- mi-12 the address names a system that is no longer registered.
- System selector label: before, after and restored.
- Row label: Click: the address the row opens, with the system and the idea.
- View label: State of the view: the view, filters and scope the address keeps.
- Back control: Back to My Work: returns to the view, filters, scope and scroll position, and restores the selector.
- Notice: System not registered: the idea is not opened, the selector does not change, and the notice names the system and the idea.

### 7.4 Run lanes: mi-13

- Tier columns: Lanes: each column is one autonomy tier, and holds the ideas at that tier; the arrow opens the idea.
- Rule list: Rules: the named risk rules and the steps only a person can do, with each threshold.
- Override marker, station marker, tier counts.

### 7.5 Precedents: mi-14 to mi-16

- mi-14 precedents, mi-15 correcting a precedent (tray), mi-16 empty.
- Filters, precedent table, status labels, review queue, correction panel.
- Source idea: the idea the precedent came from; its name opens that idea, where what each run read is shown.

### 7.6 Cost and limits: mi-17

- Counts: Cost, Cost with no price, At or past the at-risk threshold, Records that cannot be read.
- Idea table: Ideas: spend against each idea's limit; a row opens the idea, which holds its cost by station and model.

### 7.7 My defaults: mi-18 to mi-21

- mi-18 tier 3, mi-19 tier 1, mi-20 tier 2, mi-21 tier 4.
- Autonomy slider, what-changes table, default list, applies-to count, trial label, change control, pending change.
- The slider's head carries a status chip and no sentence.

### 7.8 Test a default: mi-22 to mi-24

- mi-22 a spending limit replayed, mi-23 an autonomy tier replayed, mi-24 enforced with rollback.
- The change, counts, changed-run list, before and after, outcome label, Enforce, Keep as a trial, Discard.
- Replay limit: No model call: a qualifier beside the replayed runs; mi-23 draws its definition open, as on hover.
- Tier replay: Stops: for a tier change, the stops each recorded run would gain or lose, by rule.

### 7.9 Systems on this machine: mi-25

- System table, policy label, record state, idea count, open-run count; Ideas opens the system's Ideas page.

### 7.10 Code work: mi-26, mi-27

- mi-26 code work, mi-27 empty.
- Group tabs, link label, idea column, review state label.
- Commands: the arrow opens the linked idea, where a pull request is linked or unlinked; Open opens the pull request in the browser.

### 7.11 Status line: mi-28

- Needs me count, urgent count, code counts, and the address of My IdeAItion at Needs me.

### 7.12 Ideas page of one system: mi-29 to mi-36

- mi-29 the link to My Work in the title band.
- mi-30 an open idea: the Autonomy fact, and the tier at the Ship station, an override.
- mi-31 Set tier open on the Ship station.
- mi-32 the Implement station's panel: stops at the station, and what run 14 read from other ideas. The station's own content is cut short in the mock.
- mi-33 the Pull requests fact and the list of linked pull requests at the foot of the idea.
- mi-34 Link a pull request. mi-35 Unlink a pull request.
- mi-36 the open idea at 390 px, opened from My IdeAItion.
- The mocks keep one idea above and one below the open idea in the list, so each image stays short.

## 8. Appendix: decisions D1 to D26

The 2026-12-10 design listed 26 decisions. Each row below states the earlier question, its mapping, and its status. "Resolved by stage 1 scope" means the scope of this design answers it. "Folded into decision N" means decision N in section 5 covers it. "Stage 2" means it waits for teams and organization.

| No. | Earlier question | Mapping | Status |
|---|---|---|---|
| D1 | Default ranking unit: idea, system or station? | The idea is the row. The system is a column. | Resolved by stage 1 scope |
| D2 | Does a manager see individual activity, and does an audit view exist? | Teams and managers are stage 2. | Stage 2 |
| D3 | How are exceptions ordered, and which rules define an exception? | Rules and the urgency order sit in decision 2. | Folded into decision 2 |
| D4 | Where is cost shown: per idea, station, team or model? | Per idea on screen 5; per station and model on the idea (screen 11). Team cost is stage 2. | Folded into decision 2 |
| D5 | How much history do default views show, and what noise rule defines a change? | Default views show the current state. The noise rule is the threshold in decision 2. | Folded into decision 2 |
| D6 | Where are policies and budgets changed? | A person's defaults and limits change in `~/.akka/` and on screen 6. Organization policy is stage 2. | Folded into decision 5 |
| D7 | How do agent rows appear in fleet views? | Agents are not rows. Each idea's runs are on the idea, on its system's Ideas page (screen 11). | Resolved by stage 1 scope |
| D8 | Are stations fixed for every idea, or set per team? | Stations are fixed by the CLI. Per-team stations are stage 2. | Stage 2 |
| D9 | Does an agent read fleet records from a fixed core, by search, or both? | A fixed structured read of records. Search is not in stage 1. | Folded into decision 4 |
| D10 | How does a failed precedent enter the read path? | A failed check becomes a precedent, and is read after review. | Folded into decision 4 |
| D11 | How is staleness shown to the agent? | Each precedent carries its status and age. | Folded into decision 4 |
| D12 | Can a person see what an agent read in a run? | Yes, through the read log, shown on the idea (screen 11). | Folded into decision 4 |
| D13 | Are tuning changes applied directly, or in evaluate mode first? | Evaluate first, through the replay on screen 7. | Folded into decision 5 |
| D14 | What is the evidence bar, and what is the minimum sample? | Replay over recorded runs. The minimum sample is an open item. | Folded into decision 5 |
| D15 | Who owns budgets and pools, and does Specify record budgets? | A person owns their own limits. Pools and organization budgets are stage 2. | Folded into decision 2 for limits; stage 2 for pools |
| D16 | Who approves a change to a default? | The person approves their own defaults in stage 1. Approval of organization defaults is stage 2. | Resolved by stage 1 scope |
| D17 | Do auto-written records enter reads before review? | No. A precedent a run wrote waits in the review queue. | Folded into decision 4 |
| D18 | Where does organization-scope data come from? | Stage 2. | Stage 2 |
| D19 | Do the org and many-system pages live in the cloud console? | Stage 2. The console on the machine carries stage 1. | Stage 2 |
| D20 | Does the first release write control changes? | Stage 1 writes only to `~/.akka/`, and changes no record. | Folded into decision 6 |
| D21 | Is transcript git status verified, and which records reach git? | Stage 1 does not read transcripts. The question stays open. | Folded into decision 6 (open item 3) |
| D22 | Which named rules define a risk class? | The named rules in the risk-rule file. | Folded into decision 3 |
| D23 | How does the robert-mcp HQ review pool relate? | Stage 1 meets robert-mcp on the machine. The HQ pool is stage 2. | Resolved by stage 1 scope; pool is stage 2 |
| D24 | Which Verify findings can become a rule proposal? | Stage 2. | Stage 2 |
| D25 | How does Specify's model setting refer to Optimize routing classes? | The person's model default is a value in decision 5's file. The routing-class mapping is stage 2. | Folded into decision 5 |
| D26 | What do windows, metric definitions and agent answer counts fix? | Rules and thresholds sit in decision 2. Agent answer counts are the read log, shown on screen 11. | Folded into decision 2 |

## 9. Open items

1. The source of the system list on this machine (`useSystems`) was not read. [F1 3.4]
2. Whether companion routes can be called for many systems in one page load was not measured.
3. Whether transcripts reach git in a real project was not checked. [F1 note A] Stage 1 does not depend on it.
4. The machine summary file has no format yet. It needs one before the status line is built.
5. Uber's risk score and its adversary method are not disclosed. [F2 3.1; F3 2.2]
6. The Uber article was read as quoted in F2 and F3 and in the 2026-12-10 brief. It was not fetched again for this design.
7. The figures in the mocks are sample data from one system. They illustrate the labels and do not measure a user.
8. The proposed thresholds in decision 2 are not measured. They are tuned in My defaults after the first replay.
9. The text of the idea id that Specify's ship step writes into a pull request description is not fixed. Idea ids are numbered within one system, so the text needs the system as well. The mocks use `Akka-Idea: <system>/<idea id>`.
10. Whether the read-only tools of roberts-mcp return description text, and can search it across repositories in one call, was not measured.
11. How a named risk rule recognises its step (a write to production data, an irreversible step) is not designed. Spend past a threshold and shipping can be read from the record. The other two need a declaration by the agent or a list of commands and paths in the risk-rule file.
12. The ruling states that at tier 2 other items only inform. This design applies the same to tier 1, where a match of a named risk rule informs and does not stop.
13. The migration design asks for a status sentence on the first screen. The console's rules allow no sentence under a title and no status sentence, so the mocks open with counts, and a limit that needs words (the replay's "No model call") is a qualifier with a definition on hover.
14. The idea's page today has two controls that the four tiers cover: Decisions (Yours, The agent's) and After each station (Step, Continue). The mocks draw one Autonomy control in their place, with tier 3 as Step and tier 4 as Decisions: Yours. Whether the two controls are removed, or kept beside the tier, needs Tyler's ruling. The decision mode is a record field today [F1 1.3], so replacing it also needs a mapping from the tier to that field. Ruling (Tyler, 2026-12-12): replaced. The Autonomy row replaces both controls; Step maps to tier 3 and Decisions: Yours to tier 4.
15. The console keeps one selected system for every tab, on its local server. Opening an idea from My IdeAItion therefore changes the system in the person's other console tabs, and the return changes it back. A selected system kept for each tab would avoid this, and is a change to the console shell, not to My IdeAItion. Ruling (Tyler, 2026-12-12): accepted as a known limit for now.
16. Needs me no longer completes an action in the row or in a tray: each action opens the idea at the step that waits. This follows the ruling that My IdeAItion holds no idea detail. If approving a gate from the list is wanted, the gate's request would have to be shown in My IdeAItion again. Ruling (Tyler, 2026-12-12): each action opens the idea at the item that waits.
17. Where the list of linked pull requests sits on the idea's page is a proposal: a fact with the counts, and the list at the foot of the open idea, because pull requests belong to the idea and to no one station. Ruling (Tyler, 2026-12-12): adopted, a header line with the counts and the full list at the foot of the idea.
18. The mocks show the stops and the precedents read for the chosen station's latest run. How earlier runs of the station are chosen (the existing visit menu, or a run menu) is not designed. Ruling (Tyler, 2026-12-12): the panel follows the selected visit, through the existing visit menu, defaulting to the latest visit.

## 10. Sources

- F1: `research/F1-internal-inventory.md`, read in full.
- F2: `research/F2-fleet-interfaces.md`, sections 1, 3.1 and 4.1.
- F3: `research/F3-agents-and-tuning.md`, Part 2 and Part 5, with requirement IDs A1-A13 and T1-T14.
- PR3: akka/robert-mcp pull request #3, "Add HQ: shared standing orders and a team review pool", read with `gh pr view 3 -R akka/robert-mcp --json body` on 2026-12-10. Read-only.
- MIG: `_internal/positioning/2026-12-migration-observability/design.md`, section 4.0a (how each signal is known) and section 4.2 (first screen).
- Mocks: `_internal/positioning/2026-12-migration-observability/mocks/p2-01-ship-migration.png` and `p2-06-now.png`.
