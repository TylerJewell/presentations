# Shared brief: migration planning and observability in Akka Specify (read this first)

## Purpose
Akka Specify is spec-driven tooling in the Akka Agentic AI Platform. An idea moves through stations: discover, specify, clarify, plan, tasks, implement, build, inspect, conform, ship. Specify is used to modernize legacy systems.

Tyler (product owner) wants research and a design for how Specify shows a migration from an old system to its rebuilt one: how the migration will look before it starts (the plan), how it is going while it runs (progress), and its status at any moment (what to watch, what needs a person). The scope is management and observability only. The technology that carries out the migration (routers, change data capture, dual write, traffic shifting) is out of scope; the design assumes those mechanisms exist somewhere and report state.

Constraints from Tyler:
- It lives in the local console (lightbend/kalix-console, apps/local-console), inside the Ship station of an idea, because a migration is a process that ships the rebuilt system.
- It follows established UX design principles, and it must be as simple as humanly possible.
- It is for Specify.

## Prior work to build on (read what your task names)
- `C:/Users/tyler/competition/_internal/positioning/2026-12-migration-strategies/`: the six-stage migration study (replacement strategy, traffic movement, data movement, proof of equivalence, rollback, decommission), its research notes 0-8 (note 7 is the migration control product landscape), `backlog.md`, and `study.html`. It defines a "migration management service" concept: per capability (a slice of the old system moved on its own) it tracks the stage (for example shadow, canary percentage, cutover, rollback, decommission) with evidence, detects whether external prerequisites are ready, and gives one overall ready / not ready answer.
- `C:/Users/tyler/competition/_internal/positioning/2026-12-probe-observability/`: research on observing probe runs (run views, signals, budgets, stops).
- Robert's UX evaluation of Specify at scale (lightbend/kalix-console PR #2105, closed): `docs/research/ux-that-scales-with-expertise-and-time.md` and `docs/research/specify-ux-scaling-evaluation.md` (read them with `gh pr diff 2105 -R lightbend/kalix-console`). Tyler's decisions on it: Design is for the people who work in it every day; failing exit conditions count as needs attention (one summary row); dropped ideas are visible as Rejected; a cross-idea audit view and an estate-level modernization view (legacy routes migrated versus remaining, lightbend/kalix#17797) are in scope.

## Output requirements (every research file)
Write Markdown to the path your task names:
1. **Summary** (6-10 sentences): the findings that should shape the design.
2. The body your task asks for.
3. **Design implications**: numbered, each a concrete rule or choice for the Ship station's migration views, traced to the evidence above it.
4. **Sources**: URL and what it supports. Cite only what you actually read; mark anything from memory as unverified.

Language: plain declarative sentences, facts over adjectives, no hype words, no rhetorical questions. Never call the old system "the answer key"; Specify compares the old and new systems for parity and conformity. Do not claim an Akka feature exists unless you verified it in the code or docs; mark proposals as proposals.

Return to the coordinator only: the file path, and a summary under 250 words with the 5 most important findings.
