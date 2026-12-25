# Akka Verify: roles and procedure, as the code implements it

Read 2026-12-05 from kalix-console `integration/2026-12-04` (apps/local-console/src/modules/verify/) and the akka CLI
`origin/main` 59b9f5ae (internal/companion/programs/). The companion's HTTP routes under /api/verify/ are the CLI
surface; the console is the human interface. Paths are relative to those roots.

## Roles the code names
- **Program owner** (`owner`; programs/setup.go:82). Activates, retires and removes a program; edits setup, roles and
  members; signs setup v1 and retirement by default; starts and abandons cycles; assigns findings. A holder or a
  delegate in force acts (roles.go:127).
- **Head of compliance** (`head-of-compliance`). Default signer for every lock point except setup and retirement;
  places and lifts legal holds and sets retention (holds.go); withdraws a bundle being implemented; default exception
  signer.
- **Other roles** are defined per program (for example Legal). Each control has an owner role; a finding's owner role
  starts and closes it.
- **Risk officer.** Writes a custom control's promise in risk language in Author (programs/controls.go:14); Specify
  drafts its technical form, which a person confirms.
- **Signer.** Refused if they prepared the phase or act for who did (phaselock.go, `author-signs`).
- **Exception second person.** Accepts or declines an exception and is never its proposer (exceptions.go).
- **Overseers** (Verify > Human > Officers). From each running service's /oversight/registry merged with the ledger;
  each has roles, authority, training, attestations and qualified-today. Each human control has an accountable owner.
- **Attesters.** Third-party vendors' attestations, recorded as documents (attestations.go).
- **Auditors and regulators.** No role; they receive evidence packs.

## How a corporation is modelled
- One program per folder, normally its own Git repository; the registry lists up to 200 programs.
- A system belongs to one program at a time; a move is released by one owner and accepted by the other (moves.go).
- A program's context (jurisdictions, sectors, organisation roles) applies to all its members. No region or business-
  unit hierarchy exists: a business unit or region is a program (inferred).
- The corporate set: a named, versioned set published by the corporate risk team and adopted whole by each program's
  drafts; its mandated controls cannot be removed from a member's bundle (drafts.go:191).

## Procedure
1. Start a program (Programs; `POST /v1/programs`). 2. Setup wizard: scope, members, context, roles, review.
3. Add systems (`POST /v1/programs/:id/members`). 4. Owner activates; setup v1 locks.
5. Triggers: review-date, corpus-change, corporate-set, material-change, code-change, move, incident, breach
   (cycles.go:113). A cycle starts from a trigger or by hand.
6. Cycle: Assess (risk answers), Find (requirements from the corpus), Author (controls), Assemble (corporate set adopted,
   drafts), Review and analyze (destinations, exceptions). Each phase locks with a signature under its signer rule.
7. Sign: the bundle signature releases development and test packs; the implementation signature needs pre-production
   evidence for each new or changed control, or an exception, and releases the gateway configuration, third-party
   instructions and the legal record.
8. Verdicts per environment (.akka/verdicts/<env>/): upheld, breached, varied, inconclusive, error. Findings open from a
   breach or by hand and close with evidence.
9. Human events from running services: Waiting, Answered, Standing decisions, Halts, Officers.
10. Evidence packs for a period or an as-of moment, with a SHA-256 manifest. Legal holds and retention (advisory).
11. The next trigger starts the next cycle.

## Enforcement paths
- **In code:** five mechanisms per control row (gate, sanitizer, guardrail, eval, human; human-halt as a flavour). The
  AI-BOM from the SDK binds control ids to code. Red-team and quality runs (.akka/runs/) become verdicts through a
  mapping. Online evaluations read from the local ledger. Gateway coverage (direct versus through-gateway model calls)
  and live gateway metrics.
- **Partial:** no producer signs a verdict yet; production verdicts are not loaded; the gateway produces no verdicts yet.
- **Not found:** ingestion of external agents' logs for evaluation; runtime guardrail enforcement keyed by control id in
  the SDK checkouts searched.
