# Modernizing an existing system in the Akka console: presenter brief

A narrated how-to film built from `storyboard.md`. Every console screen is the real Akka local console in demo mode,
showing the Loan Applications system: the rebuild of Apache Fineract's loan application flow that Akka Specify made
for the long walkthrough (`../modernize-walkthrough`).

## State of the film

| Part | State |
|---|---|
| Storyboard and narration | Draft wording, reviewed by Tyler through 2026-11-20; 26 scenes |
| Console capture | Done on the build that holds the plan band: 27 screens and 7 recorded interactions |
| Voice | Recorded: 48 sentences, Tyler Pro on `eleven_v4`, each brought to one level before pacing |
| Score | Synthesised (`film/sound.mjs`): long chords at one steady level, 19 dB under the voice |
| Film (`film/out/modernize-console.mp4`) | Rendered and mixed, 5:22; Tyler has not yet reviewed this cut |

## Checks on the cut

| Check | Result |
|---|---|
| Length | 5:22.5 |
| Camera | Still within every shot; the framing changes 34 times, each by a dissolve |
| Loudness | −16.1 LUFS integrated, loudness range 3.7 LU, true peak −1.7 dBFS |
| Voice clips | Every sentence within 2.5 dB of the median before levelling; no clip with a raised noise floor |
| `blackdetect` (1.2 s, 0.12) | No dark run |
| Gaps of 1.5 s or more under −45 dB | None |

The first mix was uneven to listen to: its score dipped under each sentence, used filtered noise at scene changes and
carried runs of short sounds. The score now does none of those.

## What is real and what the film staged

- **Real.** Every screen, the discovery topic (113 findings, 45 understanding items, 7 decisions, the probe catalogue
  and the system inventory), the specification, the Design page with its Story, architecture, diagrams and components.
- **Built from the real run.** The console's demo serves an Ideas record only for its sample system. The record shown
  for Loan Applications is written by `fixture/build.mjs` from the fourteen command sessions kept in
  `../modernize-walkthrough/capture/runs` and the project's own commits: each run's command, times, models, tokens,
  cost and transcript. Cost $94.84, 15 runs, 168.2M tokens, 825 model requests.
- **Staged to follow the story.** Scene 1 lists the systems without Loan Applications, and scene 2 shows it with no
  ideas yet, so the film can show the system and the idea being created. The fixture has a stage for each.
- **The film owner's choices.** The idea's words, the internal shipping lane and the 150 dollar spending limit are set
  in scene 2 and carried into the record. The real run predates the Ideas page. The idea is worded as a modernization
  request and names the materials the real discovery was given.
- **One session shown as two visits.** The real conform session checked the exit conditions, fixed four failures and
  checked again. The record shows it as two visits to Conform, split at the first full verdict.
- **The plan band is the console's demo data.** Scene 15 is shot on the demo idea `011-loan-servicing-migration` of
  the sample system (277 tasks, 12 agents). The real Loan Applications run used one lead and two helper agents and kept
  no time or cost for each task, so its own map would have needed invented widths and shades.
- **The design is shown at the Plan stage.** The architecture map, the diagrams and the component reference are drawn
  from the built code and from documents written after the build. The film shows them at Plan at Tyler's direction, and
  the narration says the Design page documents the design without saying when.
- **The idea typed at the end** is an invented example of an extension.
- **The film's own graphics.** The column beside the console in scenes 4 to 9, the station rail at the foot of the
  frame, and scenes 11 and 12. They draw only figures listed in the storyboard's table of sources.

## Watch-outs

- **The insurer is not named.** Scene 12 says "a global insurer".
- **The create dialog shows a "Missing" chip** on the Akka repository token row, which is the demo machine's state.
  The camera frames the name and the coding assistant.
- **The idea's last station.** The real release was recorded with the owner's override and two conditions that need
  a running service, so the idea reads "With engineering" at Ship, and Review reads "Skipped".
- **Transcripts are the real sessions.** They hold local addresses of the test copy (127.0.0.1) and the tool calls as
  they ran, including ones that failed.

## Rebuild

```
node website/demo/modernize-console/fixture/build.mjs        the idea's record, into the capture worktree's fixtures
node website/demo/modernize-console/capture/capture.mjs      the console screens (capture console on :3011)
node website/demo/sample/tts.mjs --dir=<film>/sentences       the voice (Tyler Pro, eleven_v4, mp3_44100_192)
node website/demo/modernize-console/film/assemble.mjs        cut and pace the sentences
node website/demo/modernize-console/film/timeline.mjs        the film's clock and data.js
node website/demo/modernize-console/film/render.mjs [--stills=4,9.5]   the picture, or stills
node website/demo/modernize-console/film/sound.mjs           the score, and the mix onto the picture
```

The capture console is a local worktree of kalix-console at `C:/Users/tyler/kc-film-capture` (branch
`film/modernize-console-capture`: `tyler/replay-idea` with `tyler/system-menu-layout` merged, and `tyler/ideas-record`
merged in the working tree without a commit, because the repository's commit hook fails on this machine; never pushed), served
with `npx vite --port 3011 --strictPort --mode development` from `apps/local-console`. The capture relays the
console's calls to the CLI's companion, which accepts a browser only from port 3000.
