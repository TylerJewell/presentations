# Migration support: research, concepts and designs for all three phases

Phase 3's design now lives in the planning design, `../2026-12-migration-observability/design.md` section 8 (a potential design, not approved), with its proposed amendments in section 9.

Started 2026-12-10 at Tyler's request: "a really involved set of research, concepts and designs for all three phases of migration." Confidential: the migration router is new IP. Nothing here goes into public issues, PRs or copy until Tyler decides how to disclose it.

## Phases

| Phase | Scope | Where |
|---|---|---|
| 1. Migration planning | The strategy authored in the Plan station with the agent; capability split and order; one choice per stage; release strategy | `../2026-12-migration-observability/` design.md, stories.md (P1-01 to P1-20), mocks `p1-*` |
| 2. Migration observability | State only; stage recorded by an `akka specify` command (attested) beside the platform's traffic share (measured) | same folder, stories P2-01 to P2-32, mocks `p2-*` |
| 3. Managing an active migration | The migration router's first release, driven by Specify's controls | this folder |

## The migration router (Tyler, 2026-12-10)

A new type of infrastructure router and gateway whose only purpose is managing a migration. It carries traffic and data between the old and new systems per capability and manages each step of the transition or rollback. It runs in the Akka platform's infrastructure, in the platform's security domain, as separate IP with its own lifecycle: provisioned when a migration starts, removed when the old system is decommissioned. Optimize's gateway router is inspiration only.

## Work

Order (Tyler, 2026-12-12): concepts first, then pictures of them, then scenarios of people using them, then the architectural decisions written for Akka R&D, then stories, then mocks. Only product choices stay with Tyler.

1. Done. Research in `research/`: R0 internal foundation, R1 traffic plane, R2 data plane, R3 control plane.
2. Done. `concept.md`: the router as a product. `design.md`: architecture, the capability state machine, failure modes, and decisions D-01 to D-46, with Tyler's rulings on D-01 to D-06 (2026-12-12).
3. Done. Concepts: `concepts/concepts.md`, every concept across the three phases, in seven groups.
4. Done. Visuals: `concepts/concepts.html`, one drawing per concept or group (built by `concepts/_build/build.py`; screenshots in `concepts/_shots/`).
5. Done. Scenarios: `concepts/scenarios.md` and the scenarios section of `concepts/concepts.html`, seven scenarios each drawn as a sequence.
6. Done. Decisions re-sorted: `concepts/decisions-rd.md`, with 24 architectural decisions for R&D, 8 product decisions for Tyler, and 11 settled.
7. Next. Tyler decides P-01 to P-08 in `concepts/decisions-rd.md`; Akka R&D takes AD-01 to AD-24.
8. Then. `stories.md`: phase 3 user stories with acceptance criteria, screens and label text, starting with 3a (hold and stop).
9. Then. Phase 1 and 2 amendments (design section 7), applied to `../2026-12-migration-observability/` once approved; decision 7 first (ruling D-06).
10. Then. Mocks for phase 3 in the local console, built with `../2026-12-migration-observability/mocks/_build/`, to the mock standard.
11. Then. `index.html`: one page linking every document and mock across the three phases.
