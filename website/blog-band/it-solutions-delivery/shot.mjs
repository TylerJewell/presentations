// Photographs every art-<letter>-*.html in this folder as blog-band-it-solutions-delivery-<letter>.jpg, at the size
// and JPEG quality of ../blog-band-economics-of-modernization.jpg. Headless.
//   node shot.mjs                     every option
//   node shot.mjs a d                 options a and d
//   node shot.mjs a --ground=071223   option a on the economics banner's ground, as ...-a-071223.jpg
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { readdirSync } from "node:fs";
const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const HERE = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), only = args.filter((a) => !a.startsWith("--"));
const ground = (args.find((a) => a.startsWith("--ground=")) || "").slice(9);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 3584, height: 1184 } });
p.on("pageerror", (e) => { throw e; });
for (const file of readdirSync(HERE).filter((n) => /^art-[a-z]-.*\.html$/.test(n)).sort()) {
  const letter = file[4];
  if (only.length && !only.includes(letter)) continue;
  await p.goto(pathToFileURL(join(HERE, file)).href + (ground ? "?ground=" + ground : ""));
  // A drawing with words is photographed in Instrument Sans or not at all.
  const fonts = await p.evaluate(async () => {
    if (!document.querySelector("text")) return true;
    await document.fonts.load('600 34px "Instrument Sans"');
    await document.fonts.ready;
    return document.fonts.check('600 34px "Instrument Sans"');
  });
  if (!fonts) throw new Error(file + ": Instrument Sans did not load");
  await p.waitForTimeout(300);
  const name = `blog-band-it-solutions-delivery-${letter}${ground ? "-" + ground : ""}.jpg`;
  await p.screenshot({ path: join(HERE, name), type: "jpeg", quality: 88 });
  console.log("wrote", name);
}
await b.close();
