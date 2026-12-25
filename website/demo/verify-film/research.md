# Verify films: research

Source facts for the Verify commercial (3 minutes) and the Verify walkthrough (15 minutes). Gathered
2026-12-04 from the console (kalix-console, branch integration/2026-12-04), the akka CLI (unified-console
and origin/main), the regulatory corpus (explainability), the product docs (docs-aao) and the existing
collateral. Every figure here was counted; recount the corpus at publish time.

## The theme as asked

Tyler's words, which he called "not quite right": turning risk into software; controls as software,
versionable and testable; AI creates the protected systems and their guardrails, then generates the
evidence that proves the boundaries; AI governance moving at the speed of software.

## What the product does, against the theme

| Theme claim | What the code does | Holds? |
|---|---|---|
| Controls are software | Controls are rows in `governance/controls.yaml`, a plain file in the system's folder. Each has one of five mechanisms: gate, sanitizer, guardrail, eval, human. | Yes |
| Versioned | Every write bumps a revision. A signed version (a bundle) never changes; the newest is in force, each later one supersedes the one before, and two versions compare row by row. Git is not the version record; the companion makes no commits. | Yes, by signed versions |
| Testable | No code runs a control as a test before release. Controls are judged at runtime: each check of each control is a verdict (Upheld, Breached, Inconclusive). Pre-release tests exist as Specify's exit conditions and probes. | Partly |
| AI creates the protected system and its guardrails | Specify's agents build the system. Guardrails, sanitizers and evaluators are declared in the service's configuration under the control id they enforce, and the AI-BOM read from code binds each to its control. | Yes, through Specify |
| AI writes the controls | No model writes a control. Find matches the corpus to the system deterministically; people author and confirm controls. AI reads the code to suggest the risk answers, which a person confirms. | No |
| AI generates the evidence | Evidence is recorded by the running system (verdicts) and by people (decisions, attestations). Evidence packs are dated, with a sha256 manifest. | No, the system records it |
| At the speed of software | A code change or a corpus update raises a trigger for a new review cycle; a person starts it. Drift (a verdict moving between Upheld and Breached) is detected and flagged for review. | Yes, with a person at each gate |

## The model, in the console's words

- **Program**: the risk office's governance program, kept in its own folder (normally its own Git
  repository): members (systems), roles, signer rules, the adopted corporate set.
- **Cycle**: a review of the program's systems, in six phases: Assess, Find, Author, Assemble,
  Review and analyze, Sign.
- **Corpus**: regulations and frameworks with their controls, pinned by version.
- **Controls board** (`/controls`): the lifecycle Adopt, Describe, Plan, Decide, Sign, In force, in three
  phases (Prepare, Sign, In force), with readiness rows (Baseline, Required facts, Facts from code, Rows
  decided, Bound, Code) and the rail of signed versions.
- **Signed version**: two sign-offs (Ed25519). The bundle signer must be someone who prepared none of the
  cycle's work; the implementation signature can carry exceptions.
- **Verdicts**: Upheld, Breached, Inconclusive, each attributed to the signed version in force.
- **Human**: Waiting, Answered, Standing, Halts, Officers; human controls name an oversight pattern
  (in the loop, on the loop, halt).
- **Evidence**: By control, By regulation, By bundle, All verdicts, Compliance, Packs; findings,
  attestations, legal holds, retention.
- **Triggers**: code change, corpus change, periodic review.
- **Red team** (redkit): attack techniques against an agent; verdicts Broke through, Held, Inconclusive.
  Not yet wired into Verify verdicts.

## Release state

Programs, findings, attestations and holds read routes no CLI release serves yet; Controls and Evidence
are withheld in production modes while reworked. Standing rule: unreleased capabilities are written as
shipping, with no release gating in copy.

## Figures

- 241 regulations and frameworks, 1,751 controls, 91 regulations with financial penalties (corpus
  origin/main 345514de, `_build/corpus_counts.py`, 2026-12-04). Recount at publish.
- 5 control mechanisms; 3 verdict values; 6 cycle phases; 2 signatures per signed version.

## Language that binds the films

- Approved: "Apply any control to any AI system." and "Risk teams govern every agentic system without
  waiting on its developers, and every control they apply is guaranteed to be enforced."
- Impact, not mechanism, in the commercial: no "configuration", "bindings", "bundle", "control ids".
  The walkthrough uses the console's own words.
- Commercials speak in the executive's terms. No percentages in titles. Never announce evidence or proof.
- Do not repeat the keynote's material: the five kinds of control each with a law, the three-version loan
  example, verdict per request, drift as changed verdicts, the gateway limit, the closing "Show me" triad.
- Model: the approved Optimize commercial (website/demo/optimize-film/storyboard-commercial.md), 3:36,
  seven parts, one sentence per beat, drawn throughout, a recap and a contact line at the close.
