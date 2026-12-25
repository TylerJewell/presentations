# Migration mocks: how to regenerate

The mocks are real local console pages in demo mode (idea `011-loan-servicing-migration`) with
fragments injected by a Playwright spec. Each mock is written as a labelled HTML snapshot (pink
labels), a clean HTML snapshot, and a full-page PNG of each, into the folder above this one.

## Files

- `mxlib.py`: helpers that draw chips, compact grids, source lines, the tray and buttons with the
  console's own classes and variables.
- `p1.py`, `p2.py`: one function per mock and the list of screens (id, title, stories, caption,
  page kind, URL).
- `gen.py`: writes `frag/*.html` (and `*.tray.html`, `*.term.html`) and `screens.json`;
  with `--index` it writes `../manifest.json` and `../index.html`.
- `mx.css`: styles added to the page for the fragments.
- `zzMigrationMocks.spec.ts`: the Playwright spec; `zz.config.ts`: a config that runs it against a
  dev server already serving on port 3011.

## Steps

1. A kalix-console checkout (any recent `main`), with `pnpm install` done and
   `apps/local-console/.env.local` copied in.
2. Copy `zzMigrationMocks.spec.ts` and `zz.config.ts` into `apps/local-console/integration-tests/`.
   Do not commit them.
3. Start the dev server: from `apps/local-console`,
   `VITE_API_HOST=http://localhost:3011 ./node_modules/.bin/vite --port 3011 --strictPort --mode development`.
   Port 3011 matches the origin the spec's mock backend answers for.
4. `py -3 gen.py` in this folder.
5. From `apps/local-console`: `./node_modules/.bin/playwright test -c integration-tests/zz.config.ts zzMigrationMocks`.
   `MOCK_ONLY=p2-05,p1-1` limits the run to ids with those prefixes. `MOCK_BUILD` overrides the
   path of this folder.
6. `py -3 gen.py --index` for the manifest and the gallery.

## Kinds of page

- `station`: the Ideas page with idea 011 open at its Plan or Ship station. Other ideas, the list
  header, the timeline and the plan band are removed; the station's content is replaced. A `tray`
  is drawn over the right of the page, full height. `phone` renders at 390 px and keeps only the station named by `station` (Ship by default).
- `page`: the Now page's shell and title band, with its title, page control and band replaced, a
  Releases item added to the left nav under Specify, and the body replaced.
- `now`, `menu`: the Now page with rows added to its Needs attention list, or the top bar's Needs
  you menu open with items changed.
- `design`: Design › Overview with its Capabilities tab and Capability column renamed.

## Status words not yet in the console's STATUS_TONES

No reading (warning), Not accepted (warning), Drafting (accent), Not yet defined, Deferred,
Ruled out, Annotated and Left for later (default). The source label "Measured by the migration router" follows
amendment A-07 and is pending decision D-31.
