# Brief: advanced probe observability and management

Requested by Tyler, 2026-12-07: "Research relating to advanced probe observability and management for us to build."

## What a probe is here

Akka Specify is spec-driven tooling. Its Discover station studies an idea before it is specified. It runs
**probes**: instruments that each answer one open question.

- **Inward probes** read an existing system: passive (surface, schema, dependencies from source), live
  (traffic, sequence and ordering, sent as requests to a running instance), comparison against a rebuild, and
  packs for legacy languages.
- **Outward probes** are AI agents that read the world around the idea: competitors, partners, analogues,
  standards and regulation, precedent. Each result is tagged risk, opportunity or inspiration, with source URL
  and read date.
- Every probe declares: the question, an effect tag (passive, read, change), an estimate from past runs, what
  it read with counts, and an answer (answered, partly answered, not answered) linked to findings.
- Probes are declared programs. A custom probe can be asked for in plain words; AI builds it, trials it on a
  sample, and a person approves the program's exact bytes. A probe that touches a running system needs the
  system's owner as second approver. A `change` probe runs only against a copy.
- Runs happen on a developer's machine through the akka CLI. The Akka local console (a web UI) shows them.

## What is already planned (do not re-propose these as new)

`concepts.md` and `build-plan.md` in this folder. In short: two dials (inward depth, outward breadth) set by
the idea's shape; a plan view before a run with per-probe estimates (time, requests, tokens; never dollars),
cache status and gaps; a run view with concurrent probes, dashed progress bars with %, overall bar, counters
by status class, live signals (all-same-error, nothing-read, one-source), live event log, waterfall, stop one
or all, thoughts taken between probes, bottom-bar progress; an append-only `events.jsonl` with start,
progress, signal, cached, end, stopped events; passive-probe cache keyed by source hash and probe version;
answers never "Ran"; a Risks/Opportunities/Inspiration board; replay of a concluded run.

## What the research is for

Find what leading products do **beyond** that plan to observe and manage checks, probes, monitors or agent
runs, and turn it into concrete capabilities Akka could build next. For each capability: what it is, who does
it (product, with a source URL and the date you read it), how it works, and how it would apply to inward
and/or outward probes. Rate each: value to a person running discovery (high/medium/low) and build size
(S/M/L). Note anything that conflicts with the plan.

## Rules for the notes

- Plain declarative sentences. Facts with sources. No marketing adjectives. Say when a claim comes from vendor
  marketing rather than docs.
- Cite every product claim with a URL. Prefer docs over blogs.
- Today is 2026-12-07. Flag anything older than 2024 as possibly outdated.
- Write in Markdown to the file path your task names. Keep it under about 400 lines.
