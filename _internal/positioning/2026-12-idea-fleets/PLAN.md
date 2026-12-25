# My IdeAItion and the factory: research and interface design

Started 2026-12-10 at Tyler's request. Stage 1 is the focus: one person, on one machine, overseeing every idea they own across every system they work on there. Stage 2 (team and organization) appears only as implications.

"My IdeAItion" is the person's page across every system on the machine, named by Tyler on 2026-12-12 so it is not confused with a system's Ideas page. "The factory", the machinery and settings that run ideas, is a provisional name. "Fleets" is retired.

Revised 2026-12-12 after Tyler's review of the mocks: the rename; no page for one idea inside My IdeAItion; what only an idea has is added to its system's Ideas page; every idea shown opens there with the System selector switched, and the way back restores My IdeAItion as it was.

Robert-mcp (akka/robert-mcp PR #3) is a peer. Stage 1 meets it at three points: a shared Needs me count in the Claude Code status line, a list of code items matched to ideas, and a shared attention queue for review requests that match an idea.

## Files

1. `research/`: F1 (internal inventory), F2 (fleet interface precedents), F3 (agents and factory tuning).
2. `concept.md`: the person, their day, the four stage 1 concepts, the meeting with robert-mcp, and stage 2 implications.
3. `design.md`: stage 1 scope, requirements, 11 screens, 27 user stories, six decisions each with Tyler's ruling of 2026-12-12, stage 2 implications, the mock list with labels, and the mapping of D1 to D26. Updated 2026-12-12 for the rulings: the four-tier autonomy slider (decision 3), linked pull requests found by the idea id in their description (decision 6), and, under decision 1, the name, the summary-only rule and how an idea opens (sections 3.11 and 3.12, requirements R5.x, stories S5-01 to S5-03).
4. `mocks/`: 36 mocks of the 11 screens and of opening an idea, built in the real local console in demo mode. Each has a labelled PNG and HTML with pink labels, and a clean PNG and HTML, at 1440 px (three at 390 px). The mocks of an open idea are the real Ideas page with the approved station tabs and the stage 1 additions.
   - `mocks/index.html`: the gallery, grouped by screen.
   - `mocks/manifest.json`: id, title, story ids, what each mock shows, and its files.
   - `mocks/_build/`: the generator (`gen.py`, `midata.py`, `mi_a.py`, `mi_b.py`, `mxlib.py`, `mx.css`), the Playwright spec and its config, and `README.md` with the steps to regenerate.
   - `mocks/_shots/phone/`: the phone check of the gallery.
