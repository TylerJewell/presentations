// Photographs preview-blog-home.html, headless. For each option: the blog index with that option above the
// economics band, at 1440 px and at 390, 320 and 430 px. For every option at once: the bands alone, one under another with the
// economics band last, at 2560, 1920, 1440, 430, 390 and 320 px, which shows how each window crops each picture.
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const HERE = dirname(fileURLToPath(import.meta.url));
const url = pathToFileURL(join(HERE, "preview-blog-home.html")).href;
const b = await chromium.launch();
const open = async (w, h, query) => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(url + query);
  await p.waitForTimeout(2500);
  await p.addStyleTag({ content: "#onetrust-consent-sdk{display:none!important}" });
  await p.evaluate(() => Promise.all([...document.querySelectorAll(".bidx__band img")].map((i) => { i.loading = "eager"; return i.decode().catch(() => {}); })));
  await p.waitForTimeout(800);
  return p;
};
const letters = await (async () => { const p = await open(1440, 900, ""); const l = await p.evaluate(() => [...document.querySelectorAll("[data-opt]")].map((e) => e.dataset.opt)); await p.close(); return l; })();
const only = process.argv.slice(2);
for (const o of letters.filter((l) => !only.length || only.includes(l))) {
  for (const [w, h, name] of [[1440, 1560, "desktop"], [390, 1500, "phone"], [320, 1500, "phone-320"], [430, 1500, "phone-430"]]) {
    const p = await open(w, h, "?opt=" + o);
    await p.screenshot({ path: join(HERE, `blog-home-${name}-${o}.png`) });
    await p.close();
  }
}
for (const w of [2560, 1920, 1440, 430, 390, 320]) {
  const p = await open(w, 1000, "");
  const clip = await p.evaluate(() => {
    const bands = [...document.querySelectorAll(".bidx__band")], n = document.querySelectorAll("[data-opt]").length;
    const top = bands[0].getBoundingClientRect().top + scrollY, bottom = bands[n].getBoundingClientRect().bottom + scrollY;
    return { x: 0, y: top, width: innerWidth, height: bottom - top };
  });
  await p.screenshot({ path: join(HERE, `bands-${w}.png`), clip, fullPage: true });
  await p.close();
}
await b.close();
