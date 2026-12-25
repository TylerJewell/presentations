# Akka Verify as hosted services: design recommendation, mocks and review epic

Tyler, 2026-12-10: "for all of the verify items, we should create a design recommendation and then update all of our mock screen designs showing how the entire user experience for all verify features will work with the services being hosted, and then publish it as an epic for review."

## Decided (Tyler, 2026-12-10)
- D1: the corpus lives in the PR #4 service in akka/akka-verify; akka-optimize's `registry` keeps only bundle and output bytes.
- D2: `programs` takes over `SurveyEntity` and adds frozen, versioned answer sets; the survey definition stays with the corpus.
- D3: a Verify parent module on akka-optimize's pattern, with `service-auth` as an artifact.
- D4: hosted areas key on the system id in `.akka/system.yaml`.
- D5 (agreement from `ennru` and `aludwiko`) is open. The comment asking them is drafted, not posted.
- One service (Tyler, 2026-12-11, after `ennru` proposed it on #17772): the five areas are packages of one Akka service. The epic and #17773-#17791 are updated, and the epic carries the design decisions below under "Hosted experience".

## Design decisions (Tyler, 2026-12-11; design.md section 9)
- D1 both consoles write; D2 display name captured at write time from the first release; D3 Rehearsal chip plus a source label; D4 person's login plus `acted_by`; D5 CLI context name with host; D6 every page names its program, no silent default.

## Sources
- Build plan: `ai-console/docs/plans/hosted-services/verify-services-plan.md` (uncommitted) and `delineation.md`; issues lightbend/kalix#17772 (epic) and #17773-#17791.
- `research/1-verify-ux-inventory.md`: every Verify screen, route, mock and local-only marker today.
- `research/2-hosted-mechanics.md`: hosted Optimize as the precedent, auth and identity, the local fakes and their hosted replacements, environments, local and hosted together, akka-verify today.

## Work
1. `design.md`: the design recommendation for every Verify feature as hosted, with stories and a screen list with pink label text.
2. Mocks: full local and cloud console pages to the mock standard (pink labels saying what each part does), in `mocks/`.
3. No separate review epic (Tyler, 2026-12-11): the design goes into lightbend/kalix#17772, and the UX work is filed as its sub-issues once the mocks are reviewed.
