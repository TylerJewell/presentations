# My IdeAItion mocks: how to regenerate

The mocks are real local console pages in demo mode with fragments injected by a Playwright spec.
Each mock is written as a labelled HTML snapshot (pink labels), a clean HTML snapshot, and a
full-page PNG of each, into the folder above this one. The tooling is a copy of
`2026-12-migration-review/mocks/_build/`, changed for My IdeAItion.

## Files

- `mxlib.py`: helpers that draw chips, compact grids, the tray and buttons with the console's own
  classes and variables.
- `midata.py`: the one data set every mock uses (4 systems, 15 ideas, 11 linked pull requests,
  11 Needs me items) and the helpers the screens share (station bar, meters, tier marks, cards).
- `mi_a.py`, `mi_b.py`: one function per mock. The functions for an open idea return the parts added to the real page
  (`facts`, `ptop`, `pend`, `ws`, `dialog`).
- `gen.py`: the list of mocks (id, screen, title, stories, caption, page); writes `frag/*.html`
  (and `*.tray.html`, `*.term.html`, `*.dialog.html`, and for an open idea `*.facts.html`, `*.ptop.html`, `*.pend.html`,
  `*.ws.html`) and `screens.json`; with `--index` it writes
  `../manifest.json` and `../index.html`.
- `mx.css`: styles added to the page for the fragments.
- `zzMyIdeAItionMocks.spec.ts`: the Playwright spec; `zz.config.ts`: a config that runs it against a
  dev server already serving on port 3024.

## Steps

1. A kalix-console checkout (any recent `main`), with `pnpm install` done and
   `apps/local-console/.env.local` copied in. Apply the approved station tabs to it, from its root:
   `git apply --ignore-whitespace <ai-console>/docs/plans/station-tabs/patches/station-tabs.patch`. Do not commit it. A postinstall script of the components package fails
   on Windows; the dev server still runs.
2. Copy `zzMyIdeAItionMocks.spec.ts` and `zz.config.ts` into `apps/local-console/integration-tests/`.
   Do not commit them.
3. Start the dev server: from `apps/local-console`,
   `VITE_API_HOST=http://localhost:3024 ./node_modules/.bin/vite --port 3024 --strictPort --mode development`.
   The port must match `baseURL` in `zz.config.ts`, because the spec's mock backend answers for
   that origin. No companion on 9889 is needed: the spec answers the console's mode check.
4. `py -3 gen.py` in this folder.
5. From `apps/local-console`:
   `./node_modules/.bin/playwright test -c integration-tests/zz.config.ts zzMyIdeAItionMocks`.
   `MOCK_ONLY=mi-05,mi-1` limits the run to ids with those prefixes. `MOCK_BUILD` overrides the
   path of this folder.
6. `py -3 gen.py --index` for the manifest and the gallery.
7. `py -3 ~/.claude/skills/html-phone-check/phone_check.py ../index.html --out ../_shots/phone`.

## Kinds of page

- `page`: the Now page's shell in demo mode. The spec replaces the title, the page control and the
  band, removes the body and puts the fragment in its place. It adds "My Work" to the left nav as
  its second item, between Now and Services, drawn with the Now item's markup and the console's user
  icon, and marks it as the current item. The page title is "My Work", as is the nav item.
  says "My Work". `phone` renders at 390 px.
- `sysideas`: the real Ideas page of the demo system, unchanged except for the link added to its
  title band and the My Work item in the left nav, present and not marked.
- `sysidea`: the real Ideas page with one idea open at a station
  (`/ideas?open=011-loan-servicing-migration&station=...`). The spec adds the My Work nav item (not marked), the
  link or "Back to My IdeAItion" in the title band, the Autonomy and Pull requests facts in place of
  Decisions and After each station (`facts`), the tier at the station under the station's head (`ptop`),
  the stops and reads below the station's content (`pend`), and the pull request list at the foot of
  the idea (`ws`). To keep the image short it keeps one idea above and one below the open idea, and
  `cut` in the page settings keeps only the first parts of a long station's own content.
- `system` in a page's settings sets the name the top bar's System selector shows, and
  `systemLabel` labels it.
- A `tray` is drawn over the right of the page, full height, and the page keeps left of it. A
  `dialog` is drawn over the whole page. A `term` is a terminal window drawn below the page, for
  the Claude Code status line.

## Labels

An element with `data-new="..."` gets a pink label in the labelled version. Table headers list
their labels above the table. Parts of the title band, a row of cards and the lanes are outlined,
and their labels are listed above the band or the row, so the layout does not move.

## Status words not yet in the console's STATUS_TONES

At risk, Stuck (warning); Damaged, Not read, Failed later (danger); Informing, Informs, Trial,
Would inform, Open (accent); Not registered is drawn with the Not read tone (danger); Merged, Holds, Enforced, Read (success); Code, Closed, Not reviewed,
Excluded, Runs, Agent answers, No change, Not tested (default); Stops, Would stop, Changes
requested, Review requested, Stopped at limit (warning). The idea states use the console's own
words: Needs you, Running, With credit risk, Handed over.

## Decisions the mocks rest on

- The text a pull request description must name is drawn as `Akka-Idea: <system>/<idea id>`. The
  design leaves the exact text open (design.md, open item 9).
- At tier 1 a match of a named risk rule informs and does not stop (open item 12).
- The page opens with counts, not a status sentence, because the console allows no sentence under
  a title (open item 13). The replay's limit is the qualifier "No model call"; mi-23 draws its
  definition open, as on hover.
- The Autonomy control is drawn in place of the idea page's Decisions and After each station controls
  (open item 14).
- The address of an open idea is drawn as `/ideas?system=<system>&open=<idea id>&station=<station>`, and
  My IdeAItion's as `/my-ideaition?view=...`.
