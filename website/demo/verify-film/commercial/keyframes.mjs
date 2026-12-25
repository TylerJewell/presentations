// Renders the commercial's key frames as stills, at the moments storyboard-commercial.md names, into keyframes/.
//   node website/demo/verify-film/commercial/keyframes.mjs [--only=07,09]
import { createRequire } from "node:module";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const DIR = dirname(fileURLToPath(import.meta.url)), OUT = join(DIR, "keyframes");
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");

// Frame, the moment on the slide's clock, and the beat it shows.
const FRAMES = [
  ["01-plain-at-risk", 5.0], ["02-schedule-and-changes", 16.6], ["03-sources-and-sheet", 48.4], ["04-five-marks", 82.6],
  ["06-described-and-built", 94.2], ["07-staging", 98.85], ["08-handoff", 110.4], ["09-production", 128.6],
  ["10-traced-interaction", 152.8], ["11-evidence", 167.2], ["12-ai-you-already-run", 183.0], ["13-change-arrives", 207.0],
  ["14-closing-plain", 230.5],
].filter(([n]) => !only || only.includes(n.slice(0, 2)));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(pathToFileURL(join(DIR, "index.html")).href + "?capture=1");
await page.waitForFunction(() => window.deck && window.deck.outline, null, { timeout: 60000 });
await page.evaluate(async () => { for (const f of ["700 70px 'Instrument Sans'", "600 18px 'Instrument Sans'", "500 26px 'Instrument Sans'"]) await document.fonts.load(f); });
const holds = (await page.evaluate(() => window.deck.outline()))[0].beats.map((b) => b.t);
for (const [name, t] of FRAMES) {
  const b = holds.findIndex((h) => h >= t), a = b ? holds[b - 1] : 0;
  await page.evaluate(([b, f]) => window.deck.peek(0, b, f), [b, (t - a) / (holds[b] - a)]);
  await page.waitForTimeout(60);
  await page.screenshot({ path: join(OUT, `${name}.png`), clip: { x: 0, y: 0, width: 1920, height: 1080 } });
  console.log(`${name} at ${t} s`);
}
if (only?.includes("05") || !only) {
  await page.goto(pathToFileURL(join(DIR, "marks-sheet.html")).href);
  await page.evaluate(async () => { await document.fonts.load("600 18px 'Instrument Sans'"); });
  await page.screenshot({ path: join(OUT, "05-five-marks-sheet.png") });
  console.log("05-five-marks-sheet");
}
await browser.close();
if (errors.length) console.error([...new Set(errors)].join("\n"));
