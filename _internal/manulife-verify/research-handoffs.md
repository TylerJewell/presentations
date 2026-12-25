# Handoffs between the risk side and engineering, as the code implements them

Read 2026-12-05 from the akka CLI origin/main (internal/companion/) and kalix-console integration/2026-12-04. Builds on
research-roles.md.

## Risk to engineering
- **Bundle signature** (programs/bundles.go, outputs.go) releases two outputs into the member system's folder as
  outputs/<kind>.json: the **development pack** (destination "specify"; it opens one Akka Specify idea for the system)
  and the **test pack** (destination "test"). Each carries the controls routed to that destination and the bodies of
  custom controls. The bundle also carries exceptions in force, unanswered questions, and requirements left out, with
  reasons.
- **Destinations** are set per control in Review and analyze: specify, test, gateway, third-party.
- **Implementation signature** (implement.go) releases the **gateway configuration**, **third-party instructions** and
  the **legal record** (the whole bundle). Their contents beyond the destination tags were not read.
- The team records the Specify idea it opened from the development pack (`PUT outputs/:program/:member/:n/development-pack/idea`).

## Engineering's work
- The Specify idea runs its stations (Discover to Ship); exit conditions are binary, each backed by a check.
  Not found: the step that turns a control row or the development pack into tasks or exit conditions.
- Code carries the control id: the AI-BOM from the SDK build (docs/bom/) binds controls by
  `akka:governance.control_id`, `applies_to` and `control_id.evidence`, with guardrail settings (policies/bomimport.go).
  Not verified in the SDK checkouts searched.
- The platform team deploys the gateway configuration; gateway coverage (direct versus through-gateway calls) and live
  metrics measure it.
- Tests and evaluations: the SDK testkit writes eval reports to target/eval-reports/; runs named redteam-* are red-team
  campaigns; run reports are read from .akka/runs/<kind>/<campaign>/.
- Exceptions: a team member proposes; a second person accepts or declines.
- Findings: opened from a breach or by hand, assigned to an owner role, closed with evidence.

## Engineering to risk
- Runs map to bundle rows as verdicts (verdicts/load.go), per environment under .akka/verdicts/<env>/.
- The implementation signature counts, for each new or changed control, the latest upheld pre-production verdict as its
  evidence; otherwise an exception in force; controls with no evidence source are listed apart.
- Code-change and material-change triggers start a new cycle.
- The risk side sees it in Compliance (controls with state), Verdicts (By control, By bundle, By regulation),
  Evaluations (online, monitors), Findings, Packs, Sign, and Human.

## The loop
1. Risk officer: Assess, Find, Author (cycle pages).
2. Program owner or compliance: Assemble; set each control's destination in Review and analyze.
3. Signers: bundle signature; the development and test packs are released.
4. Engineering: opens the Specify idea from the development pack.
5. Engineering: builds guardrails, sanitizers and evaluators carrying control ids; the build writes the AI-BOM.
6. Engineering or QA: runs the test pack's evaluations and red-team campaigns in staging.
7. Verdicts return per environment; upheld pre-production verdicts count as evidence.
8. Compliance and signers: implementation signature, with evidence or an accepted exception for each control.
9. Gateway configuration, third-party instructions and the legal record are released; the platform team deploys the
   gateway configuration and vendors receive their instructions.
10. In production: online evaluations and human events return; a breach opens a finding assigned to the control's
    owner, who closes it with evidence.
11. Evidence packs; the next trigger starts the next cycle.

## Partial or missing
- No Specify source found that reads the development pack into tasks, exit conditions or probes.
- SDK carriage of control ids not verified.
- Gateway configuration and third-party instruction contents not read.
- Production verdicts are not loaded yet.
