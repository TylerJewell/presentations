# My IdeAItion and the factory, stage 1: concept

Confidential. Internal. Prepared 2026-12-10. Replaces the 2026-12-10 "fleets" concept.

Stage 1 is one person, on one machine, overseeing every idea they own across every system they work on there. Stage 2 (teams and the organization) appears in section 7 as implications only.

## 1. Names

"My IdeAItion" is the page where one person oversees their ideas across every system on their machine. Tyler ruled the name on 2026-12-12, with that capitalisation, because "My ideas" would be confused with a system's own Ideas page. "Ideas" stays the name of that page. "The factory" is the machinery and settings that run ideas: the organization policy, each project's run rules, the person's defaults, and each idea's limits and checkpoints. "The factory" is provisional. Both names replace "fleets".

Glossary: the page is titled "My Work" in the console, matching its left-nav entry (Tyler, 2026-12-13). "My IdeAItion" remains the epic and product name (lightbend/kalix#17858).

My IdeAItion is a summary across ideas and systems. It holds no page for one idea. Each idea it shows opens on its system's Ideas page, and the console's System selector switches to that system. The way back returns to My IdeAItion as the person left it. design.md sections 3.11 and 3.12 define this.

## 2. The person

The person is an engineer or architect who owns several Akka Specify ideas at once. An idea is one change to one system, carried through nine stations: Discover, Specify, Clarify, Plan, Tasks, Implement, Review, Conform and Ship. Each station visit and each agent run is written to the idea's record. The records sit in the project folder, under `.akka/record/<idea>/`, on the person's machine. [F1 section 2]

The person already has the Specify console on their machine. The Ideas page shows the ideas of one system at a time. [F1 3.1] The person runs ideas in several systems, so no page today answers "what needs me across everything I own."

The person also works in Claude Code, where the robert-mcp status line already shows their pull requests and review requests. [robert-mcp PR #3] Their open work is therefore two things: their ideas, and their code reviews.

## 3. A day with many ideas

The person opens My IdeAItion. A band at the top states how many ideas wait on them, how many of those are urgent, and which ideas are at risk. Each waiting item names the action: answer a question, approve a gate, decide whether to move a capability, raise a limit. The sample figures in the mocks come from one system, with 12 ideas and 14 items needing attention. [p2-06-now.png]

The person answers the three items that are theirs. Two ideas run without them, under checkpoints they set earlier. One idea stopped at its time limit, with 5 h 10 min of a 5 h limit used, and that stop is the one they act on first. [p2-01-ship-migration.png shows the same limit state]

Their Claude Code status line shows the same count, and their review requests from robert-mcp. The person opens a review request from the status line. The idea that produced that pull request appears in My IdeAItion with its review state, and opens from there on its system's Ideas page.

Later the person starts a new idea in a system they have worked on before. The idea's agents read the failed checks and fixes from the person's earlier ideas in that system. The person sees which precedents the agent read, and removes one that is stale.

## 4. The four stage 1 concepts

### 4.1 What needs me now

One view lists every idea on the machine that waits on the person, is stuck, is at risk, or is near a limit. Each row states the reason and the action. Each figure carries its source and its age: the record file, the run, or the gateway capture it came from.

Today each system's Ideas page counts "waits on you" for that system only. [F1 3.2] The console already gathers waits per idea through companion routes served per project. [F1 3.5] Stage 1 reuses those routes once per system on the machine.

### 4.2 How much each idea runs without me

Today each idea sets one decision mode for the whole idea: the person decides, or the agent decides where policy allows. [F1 1.3, 4] A person who wants to see one risky step and let the rest run has no setting for that.

Stage 1 sets a checkpoint level per idea. The level comes from a named risk rule, which the person can override. Each checkpoint is visible to the person as a step they will see before the agent continues. Uber's factory sends low-risk changes through a green lane and routes the rest to a person; the risk score per change is not disclosed. [F2 3.1]

### 4.3 What my agents learn from my other ideas

Today an agent reads only its own idea, through `akka_run_context`. No tool returns another idea's history. [F1 5.1] Stage 1 adds a read path over the person's other ideas on this machine. It returns three kinds of precedent: a check that failed and the station where it failed, a fix that later passed the same check, and the typical cost of a station. Each precedent carries its age, and a precedent whose fix has since failed is labelled as failed. The person sees each precedent an agent read, and can exclude or correct it. [F3 A1-A13]

Transcripts do not enter the read path. Full transcripts hold the whole conversation of a run, so stage 1 reads only the structured records. [F1 1.11, note A]

### 4.4 Tuning how my ideas run

The person sets their own defaults: exit conditions, spending and run-time limits, model, and skills. A default applies to ideas the person starts after the change. Before a default binds, the console replays it over the person's recorded runs and reports what would have stopped, waited or cost more. The person enforces the default only after the replay shows the result. [F3 T1, T2, T12]

Stage 1 changes only the person's defaults. Organization policy stays in the policy file that the console already fetches. [F1 4]

## 5. How My IdeAItion and robert-mcp meet

robert-mcp covers the person's pull requests, review requests and team review tasks, and it runs in Claude Code. It sends titles, paths and links only, and it needs no GitHub trust setup. My IdeAItion does not design or rebuild robert-mcp. It meets robert-mcp at three points.

1. Shared count. The Claude Code status line shows "Needs me" from My IdeAItion next to robert-mcp's pull request and review counts. My IdeAItion writes the count to a local summary file. The status line reads that file, so it holds no idea text.
2. Shared list. My IdeAItion shows each pull request that matches one of the person's ideas, with its review state. Matching uses the repository and the commit that Ship recorded. [F1 1.10] A pull request for an idea that has not shipped has no recorded link, so it does not match until a commit exists. This gap is decision 6.
3. Shared attention. A review request that comes from robert-mcp enters the Needs me list only when it matches one of the person's ideas. Review requests for work the person does not own stay in robert-mcp.

## 6. What stage 1 leaves out

- No shared store. Nothing leaves the machine, and no other person reads the person's ideas.
- No credentials. The console reads local files and the local companion routes only.
- No ranking of people, and no view of another person's ideas.
- No change to the CLI's record format.

## 7. Stage 2 implications

Stage 2 extends My IdeAItion to a team and an organization. Each stage 1 choice commits stage 2 to one thing.

- The summary file and the local reads commit stage 2 to a push path. The metadata a team sees is titles, states, counts and links, sent by the client, as robert-mcp HQ does. [robert-mcp PR #3]
- Precedents that stay on the machine commit stage 2 to an approval step before any precedent reaches another person. [F3 A6, A13]
- Person defaults commit stage 2 to an organization default that a policy file carries, with a staged rollout. The policy already has a warn-then-enforce rollout mode. [F1 4]
- No ranking of people in any team view. [F3 T10] Team views show ideas and systems.
- Rules from Verify incidents enter the factory as proposals that a person approves. [F2 3.1; F3 2.2]
- The cloud console carries team and organization pages only after the data path exists. The cloud console has no Specify content today. [F1 3.4]

## 8. The questions the person asks, and where each is answered

The person comes to My IdeAItion with a short list of questions. Each question has one screen that answers it first. The screen numbers are those in design.md section 3.

- What needs me right now? Needs me (screen 2), with the count in the band of My IdeAItion (screen 1).
- Which idea is about to stop, and why? Needs me, the stuck rows, each with the rule that matched.
- Which ideas run without me, and under which rule? Run lanes (screen 3).
- What did an agent read before it started this run? The station's panel of the idea, on its system's Ideas page (screen 11).
- Which lessons from my other ideas are stale or failed? Precedents (screen 4).
- What is this idea costing against its limit? Cost and limits (screen 5), and the figure on each row of screen 1.
- If I change a default, what happens to my recent ideas? Test a default (screen 7).
- Which pull requests belong to my ideas, and which are waiting for me? Code work (screen 9), and the status line (screen 10).
- Where do I read or change one idea? On its system's Ideas page (screen 11), which every row of My IdeAItion opens.

Each answer carries its source and age. A figure with no source reads "not measured". The person does not see a number that cannot be traced to a file, a run or a gateway capture. [MIG 4.0a]

## 9. The first screen

The first screen answers the first question before any detail appears. It states a status sentence and a count, then the items that need the person. Each item carries its action. The mocks use the same order: a status sentence, the count, then each item with its label. [mocks p2-01, p2-06; MIG 4.2]

The My IdeAItion home follows that order. Its first line states how many items need the person and how many are urgent. Its second part lists the items. The idea table comes below, grouped by state, so the person reads the items that need them before any idea that runs well.

## 10. How the four concepts depend on each other

The concepts form a chain, and each one needs the one before it.

1. What needs me now defines what the person must see. It gives the rules that decide an item needs them.
2. How much each idea runs without me sets which steps wait for the person. The waiting steps appear in concept 1.
3. What my agents learn from my other ideas gives each run the precedents it reads. A precedent that a run wrote waits in a review queue until the person marks it reviewed, and that queue is one of the items in concept 1.
4. Tuning how my ideas run changes the rules of concepts 1 and 2 and the limits behind them. It is tested against the recorded runs that concepts 1 to 3 produce.

The chain has one loop. A default changed in concept 4 changes which items concept 1 shows. The replay in concept 4 shows that change before it binds.

## 11. What the person sees when a source fails

A stage 1 failure must not look like an empty result. Four failures can occur, and each one has a stated display.

- A companion call fails for one system. The system shows as unread, and its ideas are not counted as clear. [F1 3.1, damaged ideas]
- A record cannot be read. The idea shows as damaged, and the item names the file that failed. [F1 3.1]
- Robert-mcp's data is unavailable. The code strip says so. My IdeAItion still shows its own items. The status line shows only the Needs me count. [PR3 states the same rule for HQ: work continues when the shared data is down]
- A pull request has no matching idea. It does not appear on the home page. Code work (screen 9) lists it under "not matched", with its repository, so the person can find it.

## 12. What stage 1 does on day one

The person opens My IdeAItion. The page reads the records and runs the console already holds. No setup is needed beyond the console the person already runs. [F1 2]

Their defaults and checkpoint levels are empty until they set them. Empty defaults mean the existing CLI behaviour applies, so an idea started before any setting behaves as it does today. [F1 1.6, 4]

The machine summary file appears when My IdeAItion first runs. The status line reads it, and shows nothing until the file exists.

## 13. Where the decisions sit

Stage 1 has six decisions for Tyler, in design.md section 5. Each one concentrates earlier decisions. Design.md section 8 maps every one of the earlier D1 to D26 to a stage 1 decision, to the stage 1 scope, or to stage 2.

## 14. What this concept does not decide

- The exact thresholds for needs-me rules. They are proposals to tune on the person's own runs.
- The format of the machine summary file. It needs a design of its own before the status line is built.
- The precedent search method. Stage 1 reads structured records by identifier, and does not search text.


## 15. Terms used in stage 1

Each term has the meaning below in both documents.

- System: a project folder on this machine that holds `.akka/` records. The console lists systems through the System menu. [F1 3.4]
- Idea: one change to one system, with one record folder under `.akka/record/`. [F1 1.1]
- Station: one of the nine stages an idea passes through, from Discover to Ship. [F1 1.2]
- Run: one agent session in a station, with its own run record and outcome. [F1 1.2]
- Wait: an open item that needs a person, such as a question, a gate or a limit. [F1 1.5]
- Checkpoint: the point at which an idea pauses for the person, set by a checkpoint level. Stage 1 defines the levels in decision 3.
- Precedent: a structured lesson from one of the person's ideas, which an agent may read in another idea. It has a kind, a source, a status, and a scope the agent judges when the precedent is recorded: all systems, or its own system only.
- Replay: a run of a changed default over recorded runs, which reports what would change. It makes no model call.
- Default: a value the person sets for new ideas, such as a limit, an exit-condition choice, a model or a skill.
- Machine summary: a local file with counts only. The status line reads it.
