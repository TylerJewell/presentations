# Comparison-page refresh: drafting brief (2026-10-26)

You fact-checked one or more competitors for the akka.io comparison pages. Now draft the edits
that bring each page in line with your findings. Do NOT edit the page files. Write one JSON file
per page:

    C:\Users\tyler\competition\_internal\comparison-research-2026-10\edits\<name>.json

Also write your research report (the tables you returned) to
`C:\Users\tyler\competition\_internal\comparison-research-2026-10\research\<name>.md`, one file per
competitor, so the sources are kept.

## JSON format

    {"page": "<name>", "edits": [
      {"old": "<exact substring of comparisons/compare-<name>.html>",
       "new": "<replacement HTML>",
       "why": "<research row id, e.g. 'claims #6' or 'new: spec row'>",
       "sources": ["https://...", "..."]}
    ]}

- `old` must occur exactly once in `C:\Users\tyler\competition\comparisons\compare-<name>.html`.
  Copy it from the file, including tags and entities. Verify the count with a short Python check
  before you finish. Keep each `old` as short as uniquely possible (a cell, a paragraph).
- `new` keeps the surrounding markup pattern (same tags and classes as the text it replaces).
- Every changed competitor fact carries at least one source URL you fetched.

## What to change

1. **Competitor facts.** Every claim you marked CHANGED or WRONG gets corrected, wherever it
   appears on the page: the hero paragraph, the competitor column, the head-to-head table, the
   cost table, the governance section, and the "Choose …" section. UNVERIFIABLE claims that make
   a negative statement about the competitor are removed or reworded to what you could verify.
   CURRENT claims stay as written.
2. **Two new head-to-head rows**, inserted after the Governance row, in the table's existing
   markup (copy a neighbouring `<tr>` for the pattern, including the `<b>` lead in the Akka cell):
   - Dimension `Spec-driven delivery`: competitor cell = what the competitor offers today (from
     your "Equivalents › Spec-driven" findings, sourced); Akka cell =
     `<b>Akka Specify builds agentic systems from your specifications</b> and releases only what meets your definition of done.`
   - Dimension `Model optimization`: competitor cell = your "Equivalents › Model optimization"
     finding, sourced; Akka cell =
     `<b>Akka Optimize puts each request on the best model for the task</b>, including smaller models trained on your data.`
3. **Governance section** (the section after the cost table, eyebrow "Governance & the EU AI Act",
   with an intro paragraph and two cards). Several competitors now enforce guardrails inline and
   pause for human approval. Where your research shows that, the page must not say the competitor
   only observes, acts after the fact, or has no human pause. Rewrite the competitor card, the
   card's small labels, and the intro paragraph so the contrast is true. The contrast that still
   holds, where your research supports it for this competitor:
   - Akka Verify applies any control to any AI system, including systems not built on Akka; the
     competitor's controls cover only workloads on its own platform or framework.
   - Akka controls are drawn from 241 regulations and frameworks (1,718 controls); the competitor
     maps to no named regulation, or only publishes guidance (say which).
   - Risk teams govern without waiting on developers; the competitor's safeguards are written in
     application code (say so only if true for this competitor).
   - Every control Akka applies is guaranteed to be enforced, with a tamper-evident record; say what
     evidence the competitor keeps (e.g. admin audit logs only, 30-day retention).
   The Akka card keeps its first two sentences ("Risk teams govern every agentic system without
   waiting on its developers, and every control they apply is guaranteed to be enforced. Risk
   teams choose from 1,714 controls drawn from 240 regulations and frameworks.") — leave the
   counts as they are; they are updated centrally. Replace the intro paragraph's last sentence,
   "With Akka, risk and compliance write the policies independently of the agents, and the
   runtime enforces them on every action — with no developer code to customize." (wording varies
   slightly per page) with: `Akka Verify applies any control to any AI system and guarantees its enforcement.`
   Also replace the head-to-head Governance row's Akka cell lead
   `<b>Risk teams define policies independently</b>; the runtime enforces them …` (or the
   "Risk and compliance define policies independently" variant) with
   `<b>Akka Verify applies any control to any AI system</b> and guarantees its enforcement, …`
   keeping whatever follows that is still true, and dropping "with no developer code".
4. **Copy errors.** If the page names a different competitor than its own (e.g. "Temporal" on the
   Orkes or Vercel page), fix it.
5. **Leave alone:** the proof band ("Akka is proven in production"), every claim about Akka other
   than the ones above (availability, RTO/RPO, latency, deployments, cost figures stay as written),
   the appended Akka Specify / Akka Optimize line in the Akka column, the page `<head>`, the install
   line, and all corpus counts.

## Language rules (read before writing a word)

Read `C:\Users\tyler\competition\.claude\skills\house-voice\SKILL.md` in full and follow it. In
addition, for these public comparison pages:

- Full product name "Akka Agentic AI Platform", never "Akka Platform". No "Akka's" possessive.
- Never imply Akka runs a competitor's agents. "Any AI system" is fine.
- Banned: "AXIS", "platform side", "contrast turns on", "line by line", hype words, adjectives
  standing in for numbers, rhetorical questions, em-dash punchlines.
- Comparison pages state contrasts; that is their job. Each sentence still states one fact, with
  numbers where the source has them. Describe the competitor accurately and without sneer.
- Do not describe how Akka does it (no "configuration", "bundles", "the runtime enforces",
  "no developer code"). State what Akka lets the customer do.
- Prose, not labelled bullets. Match the length of the text you replace; do not grow the page.
- Never mention ExtProc/ExtAuthz or Fluree.
- Do not invent numbers. A competitor figure must come from your sources.

When finished, report: per page, the number of edits, and any claim you could not fix without
Tyler's input.
