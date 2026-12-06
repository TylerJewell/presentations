// Prints the deck as a PDF to send, one page per slide: each slide's last, settled frame, with no animation.
//   node pdf.mjs [out.pdf]      (default: out/your-roadmap-accelerated.pdf)
import { createRequire } from "node:module";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const deck = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] || join(deck, "out", "your-roadmap-accelerated.pdf"));

let browser;
try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: "msedge" }); }
const pp = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
pp.on("pageerror", (e) => errors.push(String(e)));
/* print mode copies each slide with cloneNode, which leaves a canvas blank: each copied canvas becomes an image of
   what the original held at that moment */
await pp.addInitScript(() => {
  const clone = Node.prototype.cloneNode;
  Node.prototype.cloneNode = function (deep) {
    const c = clone.call(this, deep);
    if (deep && this.querySelectorAll) {
      const src = this.querySelectorAll("canvas"), dst = c.querySelectorAll("canvas");
      src.forEach((cv, i) => {
        const cs = getComputedStyle(cv), img = document.createElement("img");
        img.src = cv.toDataURL();
        img.style.cssText = cv.style.cssText;
        Object.assign(img.style, { position: "absolute", left: cs.left, top: cs.top, width: cs.width, height: cs.height });
        img.dataset.cv = i;
        dst[i].replaceWith(img);
      });
    }
    return c;
  };
});
await pp.goto(pathToFileURL(join(deck, "index.html")).href + "?print=1");
await pp.waitForFunction(() => window.deck && window.deck.printed, null, { timeout: 180000 });
const info = await pp.evaluate(() => {
  const outline = window.deck.outline();
  const pages = [...document.querySelectorAll(".pp")];
  const counts = outline.map((s) => (s.beats ? s.beats.length : s.n));
  let k = 0;
  counts.forEach((n) => { for (let b = 0; b < n - 1; b++) pages[k + b].remove(); k += n; });
  return document.querySelectorAll(".pp").length;
});
console.log(`${info} pages`);
/* the print is made before the web fonts load, so a canvas that draws text is drawn again once they have, from its
   slide's last beat */
await pp.evaluate(async () => {
  await document.fonts.ready;
  const outline = window.deck.outline();
  [...document.querySelectorAll(".pp")].forEach((page, k) => {
    const imgs = page.querySelectorAll("img[data-cv]");
    if (!imgs.length) return;
    window.deck.snap(k, outline[k].beats.length - 1);
    const live = [...document.querySelectorAll("canvas")].filter((c) => !c.closest(".pp") && c.closest("." + [...page.firstElementChild.classList].find((n) => n.startsWith("sl-"))));
    if (live.length !== imgs.length) throw new Error(`page ${k + 1}: ${live.length} canvases for ${imgs.length} images`);
    imgs.forEach((img) => { img.src = live[+img.dataset.cv].toDataURL(); });
  });
});
await pp.pdf({ path: out, width: "1920px", height: "1080px", printBackground: true, preferCSSPageSize: true });
if (errors.length) console.log(errors);
console.log(`-> ${out}`);
await browser.close();
