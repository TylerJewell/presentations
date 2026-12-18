# HubSpot Publishing Playbook

The full deploy procedure for pushing Akka pages/decks/blogs into HubSpot. Companion to
`audit.py` (run the auditor first — it catches the CSS/content traps this doc's ports must avoid).

- The HubSpot portal is `45500578`. **Token** in `scratchpad/.hs_env` → `$HUBSPOT_TOKEN`; every call sends
  `Authorization: Bearer $HUBSPOT_TOKEN`.
- Build request JSON with Python `json.dumps` (never hand-escape); read HTML/postBody files as UTF-8.
- Verified end-to-end 2026-07-27 (5 decks, 12 compares, 16 blog refreshes, 25 retirements, /platform migration).

---

## 1. Deck pages

Each deck is a **site-page** at `platform/<deck>` using custom template
`custom-templates/akka-<deck>-wrapper.html`. The page's `layoutSections`/`widgets` are **empty** —
all content lives in **three partials** the template `{% include %}`s:
`custom-templates/partials/<deck>-{styles,body,scripts}.html`.

- **Scope / wrapper class** = `<deck>-content` (e.g. `optimize-content`). Each partial starts with a
  HubL header `<!--\n  templateType: "none"\n  isAvailableForNewContent: false\n-->` and the
  body/scripts end with `<!-- DEMO_HTML_MARKER -->` / `/* DEMO_JS_MARKER */` (preserve these).
- **Deck sources (which repo file feeds which page):**
  - `optimize` ← `sales-presentation/generated/optimize/index.html` (BUILT)
  - `specify` ← `sales-presentation/generated/specify/index.html` (BUILT)
  - `overview`, `sdk`, `verify` ← the hand-authored `akka-<deck>/index.html` at repo root (NOT the generated ones)
- **Port:** build the deck → `hubspot.py` `to_hubspot_fragment(html, base_dir=…, scope='<deck>-content')`
  (the build's own `hubspot.html` uses the default `akka-embed` scope — re-run with the right scope) →
  split the fragment into: styles = the `<style>` block, body = the `<div class="<deck>-content">…</div>`
  with `<script>`/`<style>` stripped out, scripts = all inline JS concatenated → `PUT` each to the
  source-code **draft AND published** endpoints.
- **A partial-only change does NOT reliably invalidate the rendered page.** After PUTting the
  three partials, `POST .../draft/push-live` alone often keeps serving a cached render (verified
  2026-07-29: the styles partial had the new CSS via the API while the page still served the old).
  What forces a re-render is marking the page dirty first: `PATCH /cms/v3/pages/site-pages/{id}`
  with any field at its current value (e.g. `{"htmlTitle": <current>}`), then push-live. Build the
  PATCH body with `json.dumps` and read the current page as UTF-8 — the deck titles contain em
  dashes and a shell-quoted body returns 400. Allow 60-90s for the CDN afterwards.
- **PRESERVE the appended port-transform CSS block.** The live styles partial has HubSpot-only overrides
  appended after the deck CSS, starting at the comment `/* === Neutralize HubSpot wrapper containers …`.
  Extract that block from the current live partial and re-append it before `</style>` — regenerating from
  source drops it (headings grey out, content width-caps, tables get a grid). See `audit.py` PORT TRANSFORM CHECKLIST.
- **Sticky slides need a header offset.** The akka.io header is `position:fixed`, **78px desktop / 64px mobile**.
  A `top:0` sticky slide (e.g. the Optimize console `#cog-sticky`) tucks under it. Add to the port CSS
  (HubSpot-only): `@media (min-width:1001px){ .<deck>-content #cog-sticky{ top:78px!important; height:calc(100dvh - 78px)!important } }`
  (mobile un-stickies ≤1000px, so no offset there).

## 2. Compare pages

Each compare is a **site-page** at `compare/akka-vs-<name>` using a **single** template
`custom-templates/comparison-<name>.html` — a full page (doctype/head with inline `<style>`,
header partial, `<div class="comparison-content">…</div>`, boilerplate jQuery + `template_main` scripts,
footer partial). Shared scope `comparison-content`.

- The source file is `comparisons/compare-<name>.html` in this repo. **Port:** `to_hubspot_fragment(scope='comparison-content')`
  → splice the new `<style>` inner and the new `comparison-content` div inner into the existing template
  (balance-match the wrapper `</div>`); PUT draft+published.
- **Inject the compare's inline reveal script.** The source has an `IntersectionObserver` that adds `.in`
  to reveal elements. If you drop it, reveal-animated content stays at `opacity:0` → **blank page**. Insert
  it before the boilerplate `<script src="…/jquery…">`.
- Repo has `compare-orkes` / `compare-vercel-ai-sdk` with no matching `comparison-*.html` template — skip.

## 3. Blog posts

CMS v3 Blog Posts API. Find by slug: paginate `GET /cms/v3/blogs/posts?limit=100` (slugs look like `blog/<slug>`).

- **Edit:** `PATCH /cms/v3/blogs/posts/{id}` `{"postBody": …}`. **Publish:** `POST /cms/v3/blogs/posts/{id}/draft/push-live`
  → **HTTP 204, empty body** (don't `json.load` it). Live page CDN-lags ~30–60s; the API `postBody` is source of truth.
- **Retire (drop from the blog roll, keep the URL live — NEVER unpublish, that 404s the URL):** set the per-post
  boolean widget `hide_from_listing` = true: `PATCH {"widgets": {…existing, "hide_from_listing": {"body": {"value": true}}}}`
  + push-live. The listing template respects it. Optionally add a "Retired" blog tag as metadata
  (`POST /cms/v3/blogs/tags {"name":"Retired"}` → add its id to each post's `tagIds`). Blog id `162235293071`;
  item template `AKKA-2024/templates/blog-post.html`.

## 4. Slug / URL changes

- **Rename:** `PATCH /cms/v3/pages/site-pages/{id} {"slug":"platform/<deck>"}` + push-live.
- HubSpot auto-creates a 301 for the **first** rename but NOT reliably for a batch → create explicit ones:
  `POST /cms/v3/url-redirects {routePrefix:"/offerings/<x>", destination:"https://akka.io/platform/<x>",
  redirectStyle:301, isMatchFull:true, isProtocolAgnostic:true, isTrailingSlashOptional:true}`.
- **Mega-menu deck links are hardcoded** in the module `AKKA-2024/modules/Header 2026 Mega.module/module.html`
  (source-code API, PUT draft+published). The nav-menu objects (`/content/api/v2/menus`) do NOT hold them.
  **Changing only `module.css` or `module.js` does NOT rebuild the fingerprinted
  `/hubfs/hub_generated/module_assets/1/<module_id>/<ts>/…` bundle** — the CSS source
  updates, but pages keep serving the old `<ts>` URL until the bundle regenerates. Re-PUT
  `module.html` (same bytes is fine) after CSS/JS changes; that bumps the module version
  and forces a fresh bundle within a minute. Verify by curl'ing an akka.io page and
  confirming the module_assets URL's timestamp segment increased.
  The homepage "Platform Overview" button links to the overview page **by ID**, so it auto-resolves after a slug
  rename — nothing to edit.

## 5. Files, demos, diagrams

- **Files API:** search `GET /files/v3/files/search?parentFolderIds=<id>` (`name` query ≤20 chars; paginate
  `paging.next.after`). Upload `POST /files/v3/files` multipart (`file`, `folderId`, `fileName`,
  `options={"access":"PUBLIC_INDEXABLE","overwrite":true,…}`). **Always send `folderId`; Git Bash
  mangles a leading `/path` given to `folderPath` into a Windows path.** Folders: `/demos` = `217977738634`, `/website/diagrams/png` = `185852048914`.
- **Demo links:** deck sources use relative `<name>/index.html` (`resilience/resilience.html`, `risk-survey/index.html`)
  that 404 on HubSpot → rewrite to `https://akka.io/hubfs/demos/<name>.html` and upload the demo if missing.
- **Blog diagrams "invisible in light mode"** (iOS Smart Invert / forced-light): the transparent white/light PNGs
  under `/website/diagrams/png/` vanish on light backgrounds. Point `<img src/srcset/href>` at the black-backed
  `-N-bg` version (opaque, baked-in `#000000`); generate any missing by flattening the transparent original onto black.

## 6. Source Code API + preview

- `GET`/`PUT /cms/v3/source-code/{draft|published}/content/<path>` (PUT = multipart `file=@…`). Push to **BOTH**
  draft and published; **published source-code = live immediately** (no separate publish step).
- **No shareable draft-preview URL** (`/_hcms/preview/…` and `?hs_preview=true` both 404 unauthenticated; the page
  object has no `previewKey`). Draft template changes are viewable only in Design Manager (logged in). To canary a
  deck, push ONE to published (it's already live; changes are additive) and review the real URL.

### Reviewing a deck without touching the live one

Because there is no shareable draft URL, a deck that needs review before it replaces the
current one gets its **own published page at an unlisted slug**. Four objects, all suffixed
`-preview`, so nothing collides with the live deck:

1. `custom-templates/partials/<deck>-preview-{styles,body,scripts}.html` — copies of the
   built partials.
2. `custom-templates/akka-<deck>-preview-wrapper.html` — the live wrapper with the three
   `{% include %}` paths repointed, `isAvailableForNewContent: false`, and
   `<meta name="robots" content="noindex,nofollow">` added.
3. A site-page at `platform/<deck>-preview` on that template.
4. `PATCH {"state":"PUBLISHED"}` **then** `POST .../draft/push-live`. push-live alone leaves
   the page in DRAFT and the URL 404s.

The wrapper class stays `<deck>-content`, so the CSS scoping is unchanged and the preview
renders identically to what the real port will produce.

Allow ~30-60s after publishing: the first fetch 404s while the CDN catches up.

`tools/auditors/pgdn-frame/audit.py` accepts a URL as well as a path, so the preview can be
audited where the header and cookie banner actually exist.

**Delete the four objects once the deck ships.** An unlisted page is invisible but still
present, and a stale copy of the deck is one nobody keeps updating. Delete the page with
`DELETE /cms/v3/pages/site-pages/{id}` and each source-code file with
`DELETE /cms/v3/source-code/{env}/content/{path}`. Only `published` returns 204 — `draft`
answers 404 for these, because a source-code PUT to both environments leaves one addressable
record. That 404 is the expected outcome of a successful delete.

No preview pages are currently live. `platform/overview-preview` (page `219046029148`)
carried the hero graphic swap, the wide-scale slide rework and the section-id rename,
and was removed 2026-08-11 when that deck shipped to `platform/overview`.
`platform/capabilities-preview` (page `219119622799`) carried the capabilities type and
column changes, and was removed the same day.

An earlier `platform/overview-preview` (page `218560780576`) carried the efficiency redesign
and was removed 2026-08-03 when that deck shipped.

## Console tour: home band and /platform/tour

`tools/hubspot/port_tour.py` publishes both from `website/console-tour/`. The page is
`platform/tour` (page `223322597772`) on `custom-templates/platform-tour.html`. The band is
the custom module `AKKA-2024/modules/Home Tour Band.module` (module `223322071552`),
placed on the home page (page `210655290656`) as widget `widget_home_tour_band`. The 30
screenshots live in the file manager at `/website/platform-tour` (folder `223325544359`),
two widths each, named `<screen id>-1280.webp` and `<screen id>-2560.webp`.

- Title and caption edits go in `tour.js`, then `--push`. `--push` PUTs the template and
  module and re-renders both pages. The build inlines `tour.js` into both, so neither page
  can serve a stale screen list.
- `--home-layout` adds each band of `HOME_MODULES` the home page lacks, sets the band order
  from `HOME_ORDER` and removes the sections in `RETIRED`. The home page draft is saved to `scratchpad/hs-out/` first. The script
  stops when the home page has unpublished draft edits, because push-live would publish
  them too.
- `--images` uploads the WebP files, overwriting by name. A screen removed from `tour.js`
  leaves its two files in the folder until they are deleted through the Files API.

## llms files on akka.io

`llms/` holds the content. akka.io serves both files from the root of the file manager
through URL mappings. No script in this repo uploads them. Both files last changed on
2026-08-06.

| URL | Mapping | Result | File manager |
|---|---|---|---|
| `akka.io/llms.txt` | `209689101125`, style 305 (proxy) | 200, `text/plain`, served at its own URL | `AI-1st llms.txt`, id `209593901190` |
| `akka.io/llms-full.txt` | `216386964818`, 301 | Redirect to `/hubfs/AI-1st%20llms-full.txt` | `AI-1st llms-full.txt`, id `216380284303` |
| `akka.io/llms-all.txt` | none | 404 | — |

Publish steps:

1. Replace each file's content by id, which keeps its URL and its mapping:
   `PUT /files/v3/files/{id}` multipart with `file=@<path>` and
   `options={"access":"PUBLIC_INDEXABLE"}`. A file holding a `[TYLER SLOT: …]` line is not
   ready to upload.
2. Add the 301 for `/llms-all.txt`:
   `POST /cms/v3/url-redirects {"routePrefix":"http://akka.io/llms-all.txt",
   "destination":"https://akka.io/llms-full.txt", "redirectStyle":301,
   "isProtocolAgnostic":true, "isTrailingSlashOptional":false}`. The two existing mappings
   also carry the host in routePrefix. `tools/hubspot/redirects.py` creates this redirect
   with the get-started ones.
3. Check with a browser user agent, one request at a time, because Cloudflare answers bursts
   with 429 and `Cf-Mitigated: challenge`. `curl -sI -A "Mozilla/5.0" https://akka.io/llms.txt`
   returns 200 with a new `Last-Modified`. `curl -s` of each URL matches the uploaded bytes.
   `/llms-all.txt` returns 301 to `/llms-full.txt`.

Mapping `216386964818` answers `/llms-full.txt` with a 301 to a `/hubfs/` path that holds
a space. Changing its style to 305 would serve the file at `/llms-full.txt`, the way
`/llms.txt` is served.

The doc.akka.io half of `llms-full.txt` is concatenated from
`https://doc.akka.io/llms-full.txt` at build time (`llms/README.md`).

## akka.ai

akka.ai is on the same portal. `akka-ai/build.py` writes `index.html` and `setup.html` from
`akka-ai/llms.txt` and the setup skill; `akka-ai/MAINTAINERS.md` is not published.

| URL | How it is served |
|---|---|
| `akka.ai/` | Landing page `209614164763` ("Akka AI Homepage") on template `Akka-AI-Test/AI First Test.html`. The template is `akka-ai/index.html` with a page header. The page's `htmlTitle` field still reads "Akka AI - Reliable AI for Every Industry"; the template sets its own `<title>`. |
| `akka.ai/llms.txt` | 301 (mapping `209671223417`) to `/website/akka-ai/llms.txt`, file id `221789069090` |
| `akka.ai/setup` | Landing page `224279712269` ("Akka AI Setup") on template `Akka-AI-Test/setup.html`. The template is `akka-ai/setup.html` with a page header. The file manager holds a copy at `/website/akka-ai/setup.html` (file id `221790255387`) that no URL mapping serves. |
| `akka.ai/llms-full.txt` | 301 (mapping `216381404999`) to `https://doc.akka.io/llms-full.txt` |
| `akka.ai/cli` | 301 (mapping `221790704563`) to `https://doc.akka.io/getting-started/install-cli.html` |
| `akka.ai/start.txt`, `akka.ai/llms.md` | 305 (mappings `210103281758`, `210154037564`) to `start.txt` and `llms.md` at the file manager root, last changed 2026-03-29 |

Publish steps:

1. Run `py -3 akka-ai/build.py`.
2. Template: prepend this header to `index.html`, written exactly this way.
   ```
   <!-- templateType: page
   isAvailableForNewContent: true
   -->
   ```
   With the two keys indented on their own lines under `<!--`, the draft PUT returns 200 and
   the published PUT returns 400 `TEMPLATE_VALIDATION_FAILED`, naming a missing
   `standard_header_includes` tag.
   The live template writes the page's one `curl` as `&#x63;url`; keep that substitution.
   PUT the result to `Akka-AI-Test/AI First Test.html`, draft and published.
3. Re-render the landing page: PATCH `/cms/v3/pages/landing-pages/209614164763/draft` with
   its `htmlTitle` at its current value, then
   `POST /cms/v3/pages/landing-pages/209614164763/draft/push-live`. A template change alone
   does not reliably re-render a page (§1, console tour).
4. Replace `llms.txt` (`221789069090`) by id as in the llms steps above.
5. `/setup`: write `setup.html` with the same header and each `curl` as `&#x63;url`. PUT the
   result to `Akka-AI-Test/setup.html`, draft and published. Re-render landing page
   `224279712269` with the PATCH and push-live calls of step 3.
6. Check after about a minute, with a browser user agent and one request at a time:
   `https://akka.ai/llms.txt` matches the uploaded bytes, and `https://akka.ai/` and
   `https://akka.ai/setup` carry the new text.

## 7. Content rules (see `audit.py` §8)

- The **actor-terminology** rule was **removed 2026-07-27** (no longer applies).
- Never auto-fix **"Akka Agentic AI Platform"** without owner approval.
- On old posts, **preserve the historical "who-did-what" record** — leave "Lightbend" where a sentence narrates a
  past action by the company at that time (e.g. "allows Lightbend to expand our investment"); only change
  present-tense product/company references to "Akka".
- Leave "Lightbend"/"library" that appears **inside working GitHub / doc / image URLs** (e.g.
  `github.com/lightbend/akka-projection-grpc-benchmark`, `doc.akka.io/libraries/…`, `downloads.lightbend.com/…`) —
  rewriting them breaks the link.

## The render-forcing PATCH can mojibake the page title

Forcing a re-render means PATCHing a field, and echoing `htmlTitle` back is the
least invasive choice. Decode the GET response as strict UTF-8. Reading it with
`errors='replace'`, or letting a cp1252 default apply, turns an em dash into
`\xe2\x80\x9d`-style junk (it shows in the browser tab as three garbled glyphs),
and the PATCH writes that damage back.

Send the body as a file (`--data-binary @file`) written from
`json.dumps(...).encode('utf-8')`; `ensure_ascii` keeps non-ASCII as `\uXXXX`
escapes so no shell layer can re-encode them.

To detect the damage on any page: `t.encode('cp1252').decode('utf-8')` succeeds
and returns something different only when the text is mojibaked. That expression
is also the repair.

## Reserving image space in modules

Almost every `<img>` a module emits has a HubL src, so literal `width`/`height`
would be wrong on most pages. Take the dimensions from the field instead, and
guard them so nothing is emitted when the field has none:

```
<img src="{{ module.background_image.src|escape_url }}" loading="lazy"
     {% if module.background_image.width and module.background_image.height %}
     width="{{ module.background_image.width }}"
     height="{{ module.background_image.height }}" {% endif %}>
```

Fields of `"type": "image"` carry `.width` and `.height`. Blog values do not:
`post.featured_image` and `content.blog_post_author.avatar` are bare URL strings.
Where the rendered size is fixed and square (author avatars at 25px) literal
attributes are safe; otherwise reserve the space in CSS.

Sizing only helps where CSS leaves a dimension free. `width:100%;height:100%`
and a wrapper with `aspect-ratio` already reserve the box, so attributes there
add consistency without changing what renders. An absolutely positioned image inside such a wrapper
must be left alone: it renders at its intrinsic size and attributes would change
what the reader sees.

`scratchpad/cls.py` reports layout shift, the elements that moved, unsized
images, and declared-vs-intrinsic ratio per page. A non-zero `skew` means a
width/height pair is lying and the image is being distorted.

## Containers that JS fills need their line reserved

An element that is empty in the served HTML and gets text from JS is zero-height
on first paint, so everything below it jumps when the text lands. The blog
listing moved 28px this way: `#mf-results-info` is empty markup that the filter
script fills with "93 of 93 showing" once it has counted the posts. A
`min-height` matching the rendered line holds the space.

This looks like an image problem and is not one. Attribute it by timing. Sample
the moving element's document offset every 100ms while recording image-complete
events and `document.fonts.ready`, then read which event the move coincides
with. On the blog it coincided with neither the featured images nor the font
swap.

Diff layout state with an attribute stamped onto each node, never with an index
from `querySelectorAll`. Indices shift when JS inserts nodes, so an index-keyed
diff silently compares different elements and invents movement that never
happened.

## Instrument Sans lives on this domain (no Google Fonts)

The head used to link `fonts.googleapis.com/css2?family=Instrument+Sans` while
HubSpot was already injecting `@font-face` rules for the same family pointing at
its own proxy under `/_hcms/googlefonts/`. Two sources for one family, and the
Google copy is the one that rendered, behind a stylesheet request on a third
origin and then a font request on a fourth. Text painted in a fallback face and
repainted seconds later when the font finally arrived — the whole site, every
page, every load.

`base.html` now drops the Google link and preloads the same-origin files for
400/500/600/700. `crossorigin` is required on those preloads even though they are
same-origin, because fonts are always fetched in CORS mode; without it the file
is fetched twice and the preload is wasted.

On the blog this moved `fonts.ready` from 6502ms to 3418ms, which is earlier than
the text's first paint, so the text renders once instead of twice. Box geometry
was byte-identical before and after, so HubSpot's static 400/500/600/700 faces
wrap the same as Google's variable font. HubSpot's proxy carries no italic face;
the site had one unused italic rule, so nothing regressed.

To check the source in use: watch `Network.responseReceived` for `.woff2` and
confirm every hit is on this domain, never `fonts.gstatic.com`.

## Rows that square up after load must reserve their space in CSS

The blog's three featured cards clamp the title to two lines and line the
descriptions up across the row. A one-line title therefore has to hold two lines
of space. That space was only being taken after load, so the text under every
short title dropped at that moment while the card with a naturally two-line title
never moved — which is what makes this look like an image or font problem and is
neither.

`min-height: 2lh` on the heading fixes it. Apply the rule to the heading itself.
`lh` is the element's own line box, and the clamp box's line-height differs from
the heading's, which left a 3px mismatch when the reservation sat on the clamp
box.

The general rule: if a row is aligned by anything that runs after first paint,
reserve the same space in CSS so the aligned state is the first state. Verify by
sampling each column's height and its next element's offset every 100ms across
the load — they must be equal to each other and constant from the first sample.

## font-display on HubSpot-injected faces cannot be overridden

HubSpot injects `@font-face` with `font-display: swap`, which paints in a
fallback and repaints when the font lands, visibly changing the type.

Redeclaring the same family with `font-display: optional` does not fix it, in
either order. `scratchpad/facetest.py` serves one page declaring the family twice
against a font held back three seconds, and measures a probe span's width: the
width changes when the font lands whether the optional face is declared before or
after the swap face. While any swap face for a family exists, swap behaviour
applies. Do not spend time on shadowing.

What does help is the preloads in `base.html`: same-origin, highest priority, so
the font is normally in hand before first paint and there is nothing to swap. A
hard refresh bypasses the cache and will still show the swap — test with an
ordinary reload.

Eliminating it on cold loads means stopping the injection. That control lives in
the theme font setting; changing it affects font resolution site wide.

## The font swap shows only on warm loads

Counter-intuitive and worth measuring before theorising. A cold load of the blog
first paints at about 2830ms, by which time the preloaded font has arrived, so
the text renders once. A warm load paints from cache at about 670ms, sooner than
the font can be applied, so text shows in the fallback for roughly 30ms and then
repaints. Testing with a hard refresh hides this, because a hard refresh forces
the slow path.

`font-display` cannot fix it on this site: HubSpot injects the family with
`font-display: swap`, and swap wins for the family no matter what else is
declared.

What can be fixed is how different the fallback looks. `theme-overrides.css`
declares an `Instrument Sans Fallback` family: `local('Arial')` restated with
Instrument Sans's metrics through `size-adjust`, `ascent-override` and
`descent-override`, inserted into the font stacks ahead of the generic fallbacks.

**Choose the fallback before tuning the numbers.** One `size-adjust` can only
match x-height and advance width together if the fallback shares the target's
proportions. Arial does not: matching its x-height to Instrument Sans leaves the
advance width 4.8% short at weight 500, which renders visibly narrow and then
widens. Segoe UI leaves 0.2%. `scratchpad/bestfallback.py` measures the installed
candidates and ranks them by that residual. Segoe UI is tried first for Windows,
with an Arial-based family behind it for macOS and Linux.

**Declare only the weights you can address.** `local('Segoe UI')` resolves to one
physical file, so declaring it at 600 and 700 as well makes bold text render
un-bolded and then thicken. `local('Segoe UI Bold')` does not resolve at all.
Weights 400 and 500 carry the body copy and headings; 600 and 700 fall through to
the plain family names at the end of the stack, where ordinary matching picks the
right physical face.

**Watch the weight mapping when measuring.** Arial ships 400 and 700 only, so a
browser renders Regular at 500 and Bold at 600. Measuring 600 against Arial
Regular gives a size-adjust 5.8% too high. Measure faces through real DOM spans;
canvas `measureText` resolves weights differently and produced a false reading
that `size-adjust` was being ignored on `local()` sources.

Measured after: a probe span in the fallback matches Instrument Sans to 0.00% in
both advance width and line height at weights 400 and 500, and cold and warm
loads report one geometry state for the whole load. The swap changes letter
shapes and changes nothing else.

Derive the numbers with `scratchpad/metrics.py`, which renders the same string in
each candidate fallback on a canvas and reports width, ascent and descent.

## Akka Sans: the family that stops the repaint

`font-display` on HubSpot's injected faces cannot be overridden, and the theme
picker offers no custom font, so the family it manages cannot be taken out of its
hands — though it has no say over a family it did not declare.
`theme-overrides.css` declares the same self-hosted files as **Akka Sans** and
the page's text names that instead, so HubSpot's `Instrument Sans` faces are
never matched and never fetched.

Use `font-display: block`. `optional` lets the browser skip the font when it is
not ready within about 100ms, and on the heavier deck pages it did: most text
fell back while the elements the rule does not reach still used Instrument
Sans, so one page carried two typefaces. `block` waits instead, and the files
are preloaded same-origin so the wait is short.

A missed selector keeps using Instrument Sans and behaves as before. The cost
of incomplete coverage is a repaint on that element; the typeface itself stays
correct. Renaming the theme font would instead drop any missed selector to a
web-safe face, which is the worse outcome.

The deck pages are served an older compiled copy of `theme-overrides.css`, so
`port_deck.py` emits its own copy of the `@font-face` declarations
(`DECK_FONT_FACES`); the theme stylesheet cannot be relied on to reach them.

These selectors no longer read their family from the theme font setting. Editing
that picker will not change them.
