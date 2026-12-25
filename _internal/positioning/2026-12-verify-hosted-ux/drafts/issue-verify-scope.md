Part of #17772.

@ennru, hosted Verify now has two designs: the draft specifications in akka/akka-verify#5 (`compliance-tooling/specs/01` to `05`) and this epic, which ports the local Verify implementation (akka/cli `internal/companion/`, and the local console's Verify and Programs pages). This issue compares them. The aim is to agree on what the hosted service is responsible for in its first release, and whether the local console keeps a mode for trying the workflows without a hosted service.

## How each design runs

| | akka/akka-verify#5 | #17772 |
|---|---|---|
| Deployment | One Akka SDK service | One Akka SDK service, as agreed on #17772 |
| User interface | The service serves its own browser UI and API from one origin (`02` §4) | No UI of its own. The Verify and Programs pages in the local and cloud consoles call the service's API |
| Local use | Running the service on a developer's machine, with its own access settings (`02` §5) | The akka CLI answers the same API from folders, so the local console works with no hosted service and no Akka login. Local records are marked Rehearsal |
| Corpus | Packaged with the build. One deployment serves one corpus release (`02` §3) | Corpus versions are stored by the `corpus` area (#17780), which starts from akka/akka-verify#4 |
| Unit of work | A project for one governed system, which may span several services (`01` §1) | A program that holds several systems, each with its own control bundle, keyed on the system id in `.akka/system.yaml` |
| Records | Versioned JSON documents with digests: survey revision, survey result, refined requirements, verification record | Records kept by each area: answer sets, bundles and signatures, verdicts, findings, holds and packs |

## The workflow, step by step

| akka/akka-verify#5 | Local implementation (#17772 area) | Difference |
|---|---|---|
| `01` Project setup: identity, boundary, context, contacts | Program setup: scope, members, context, roles (`programs`) | A program covers several systems, moves systems between programs, and records roles with their history |
| `02` Corpus browser | Corpus browser (`corpus`, from akka/akka-verify#4) | The same scope. #17772 adds the corporate control set |
| `03` Risk survey: a preliminary or finalized result that lists every control as applicable, non-applicable or pending | Assess phase: one answer set per system in each cycle (`programs`) | The local implementation has no preliminary result and no pending list. Its next phase, Find, picks candidate controls from the corpus |
| `04` Control refinement: how each applicable control applies, and who owns its evidence. One refinement may cover several controls | Find, Author and Assemble phases: candidate controls, custom controls, the corporate set and a bundle draft per system (`programs`, `controls`) | The local implementation produces a control bundle for each system. It has no refinements and assigns no evidence contributors |
| `05` Control verification: evidence bound to a source commit, an artifact digest and the Akka SDK Service Inventory, reviewed by Compliance | Review and Sign phases, a signed bundle, then an implementation signature with pre-production evidence. Verdicts from runs and compliance over time (`controls`, `evidence`) | The local implementation does not read the Service Inventory. The specifications end in a recorded Compliance sign-off with an outcome per control; the local implementation ends in two signatures over the bundle and the implementation |

Only in the local implementation:
- cycles of six phases with phase sign-off and reopen, and triggers that start a cycle: a code change, a corpus update, a system move, a review date;
- signed bundles, hosted signing and OCI publication (#17782);
- exceptions, and outputs: development pack, test pack, gateway configuration (#17787), third-party instructions, legal record;
- findings tracked to closure, a schedule of third-party attestations, legal holds and retention, and evidence packs (#17786);
- human oversight: the queue of human-review events across a customer's deployed services (#17788);
- Verify records in the governance ledger (#17784).

Only in the specifications:
- preliminary results, so refinement and evidence work start before every control decision is made;
- refinements shared by several controls, with each control traced separately;
- the Service Inventory as context for verification;
- evidence contributions attributed separately from the person who submits the record.

## Questions

1. **Which workflow does the hosted service follow?** The specifications' five steps, the local program cycle, or one workflow that takes from both. The answer decides whether the console pages change or the specifications do.
2. **What does the first release own?** A narrow first release would be the corpus, the project or program, and the risk survey, which is what akka/akka-verify#4 already builds. Refinement or bundles, verification, signatures, holds and oversight would follow in later releases. Which areas belong in the first release?
3. **Does the service serve its own UI?** #17772 has the consoles show Verify pages over the service's API. If the service keeps its own UI, the two UIs need one owner for each page.
4. **Does the local console keep a folder-backed mode?** It lets a person try every Verify workflow on a laptop with no hosted service and no Akka login, and a conformance suite (#17775) runs the same fixtures against the CLI and the service. Its cost is two implementations of each area in scope, Go in the CLI and Java in the service. The alternative for local testing is the Verify sandbox container (#17791), which runs the hosted service on a machine and needs no Akka login.
