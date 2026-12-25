// Writes preview-blog-home.html: ../preview-blog-home.html, the blog index with the economics band, with one band
// for each option above it. The option's name stands in the eyebrow, where the post's tags will be. The last band
// is option A again on #071223, the ground of the economics banner (node shot.mjs a --ground=071223).
//   node preview.mjs      then open preview-blog-home.html from disk
// preview-blog-home.html?opt=a shows option A alone above the economics band, as the blog index would show it.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
const HERE = dirname(fileURLToPath(import.meta.url));
const OPTIONS = [
  ["a", "Option A &middot; The road, run together"],
  ["b", "Option B &middot; The road, in series"],
  ["c", "Option C &middot; The road, stages moving"],
  ["d", "Option D &middot; Stems"],
  ["e", "Option E &middot; Schedule"],
  ["a-071223", "Option A &middot; On the economics ground"],
];
// The page sets <base href="https://akka.io/">, so a local file is named by its whole file URL.
const local = (...parts) => pathToFileURL(join(HERE, ...parts)).href;
const POST = local("..", "..", "demo", "it-solutions-delivery", "blog", "index.html");
const arrow = '<svg width="26" height="18" viewbox="0 0 26 18" fill="none" aria-hidden="true"> <path d="M0.75 9.03H24.25" stroke="currentColor"></path> <path d="M17 2l7 7-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
const band = ([o, name]) => `<section class="bidx__band" data-opt="${o}"> <img src="${local(`blog-band-it-solutions-delivery-${o}.jpg`)}" alt="" loading="lazy"> <div class="bidx__wash"></div> <div class="bidx__bandinner"> <p class="bidx__eyebrow"> ${name} </p> <h2 class="bidx__bandtitle"><a href="${POST}">The transformation of IT solutions delivery with AI</a></h2> <p class="bidx__dek">IT can be freed from funding cycles, scarce experts, hand-offs and gated reviews.</p> <p class="bidx__meta"><time datetime="2026-12-12">December 12, 2026</time></p> <a class="bidx__arrow" href="${POST}">Read ${arrow}</a> </div> </section>\n`;
const only = '<script>(() => { const o = new URLSearchParams(location.search).get("opt"); if (o) document.querySelectorAll("[data-opt]").forEach((e) => { if (e.dataset.opt !== o) e.remove(); }); })();</script>\n';

// The live page links the hubfs favicon, and this repo's pages link https://akka.io/favicon.ico.
const LIVE_ICON = '<link rel="icon" href="https://akka.io/hubfs/website/static/favicon/favicon.ico">';
const ICON = '<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">';
const live = readFileSync(join(HERE, "..", "preview-blog-home.html"), "utf8");
if (!live.includes(LIVE_ICON)) throw new Error("../preview-blog-home.html does not link the favicon this script replaces");
const page = live.replace(LIVE_ICON, ICON);
const at = page.indexOf('<section class="bidx__band">');
if (at < 0 || !page.slice(at, at + 400).includes("blog-band-economics-of-modernization.jpg")) throw new Error("the economics band is not the first band of ../preview-blog-home.html");
writeFileSync(join(HERE, "preview-blog-home.html"), page.slice(0, at) + OPTIONS.map(band).join("") + only + page.slice(at));
console.log("wrote preview-blog-home.html");
