# Battlecard refresh: drafting brief (2026-10-27)

Apply the competitor facts you already researched to the sales battlecards. Do NOT edit the files.
For each competitor write two JSON edit files, same format as the comparison brief
(`{"file": ..., "edits": [{"old","new","why","sources"}]}`):

    _internal\comparison-research-2026-10\edits\battlecard-<name>.md.json     -> battlecards\battlecard-<name>.md
    _internal\comparison-research-2026-10\edits\battlecard-<name>.html.json   -> battlecards\battlecard-<name>.html

The Markdown and HTML versions are maintained side by side but are not identical; read each file
and write edits against its exact text. Every `old` occurs exactly once in its file (check it).

## What to change

1. Every competitor claim your research marked CHANGED or WRONG, wherever it appears: product
   names, service lists, versions, GA dates, SLA figures, meters and prices, funding, GitHub stars,
   certifications, governance capabilities (inline guardrails, human approval, pause, audit logs),
   memory and durability. Remove negative claims you could not verify.
2. Where the battlecard says the competitor only observes, acts after the fact, or cannot pause or
   block, and your research shows otherwise, rewrite it so the contrast is true. The contrasts that
   still hold are in the comparison brief (BRIEF.md, item 3).
3. If the battlecard has an "as of <month> 2026" stamp or a JSON-LD dateModified, set it to
   October 2026 / 2026-10-27 once its facts are updated.

## Leave alone

Akka claims (availability, latency, deployments, cost figures, the 1,714 / 240 corpus counts, which
are updated centrally), customer-proof sections, "since 2009", the page <head> other than the
dateModified, and anything you did not research.

## Language

The same rules as BRIEF.md: read `C:\Users\tyler\competition\.claude\skills\house-voice\SKILL.md`.
Declarative, sourced, no hype, no "Akka's", "Akka Agentic AI Platform" in full, never imply Akka
runs a rival's agents, match the length of what you replace.

Report per file: number of edits, and anything that needs Tyler's input.
