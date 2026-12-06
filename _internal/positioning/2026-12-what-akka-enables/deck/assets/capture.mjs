// Photographs the console screens the Akka Specify slides show. Each screen is photographed in a 1024x576 window at
// device scale 1, because the slide shows it at 1024x576 stage px, pixel for pixel; its close-up is the same window
// photographed at the close-up's scale and clipped to the part shown, so it also fills 1024x576 pixel for pixel.
// The v5 console must be served at http://localhost:3011 (website/demo/modernize-console/v5/serve.sh).
//   node capture.mjs            (from this folder)
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const V5 = "C:/Users/tyler/competition/website/demo/modernize-console/v5";
const { chromium } = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json")("playwright");
const DIR = dirname(fileURLToPath(import.meta.url));
const now = JSON.parse(readFileSync(`${V5}/capture/now.json`, "utf8")).now;
const stage = (s) => execFileSync("node", [`${V5}/fixture/build.mjs`, `--stage=${s}`], { stdio: "ignore" });
const IDEA = "/ideas?open=001-loan-applications";

/* name, stage, path, scroll the station to the top, close-up [x, y] in window px and its scale (2: 512x288, 1.6: 640x360) */
const SHOTS = [
  { name: "portfolio", stage: "shipped", path: IDEA, zoom: [100, 168, 1.6] },
  { name: "clarify", stage: "clarify", path: `${IDEA}&station=clarify`, station: true, zoom: [86, 214, 2] },
  { name: "receipt", stage: "shipped", path: `${IDEA}&station=conform&conform=results`, station: true, zoom: [96, 232, 2] },
  { name: "signoffs", stage: "shipped", path: `${IDEA}&station=conform&conform=signoffs`, station: true, zoom: [96, 233, 2] },
];

async function open(b, s, scale) {
  const ctx = await b.newContext({ viewport: { width: 1024, height: 576 }, deviceScaleFactor: scale, colorScheme: "dark", reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.clock.setFixedTime(now);
  await p.goto(`http://localhost:3011${s.path}&demo=on`, { waitUntil: "domcontentloaded" });
  await p.locator("main").first().waitFor({ timeout: 90000 });
  await p.waitForFunction(() => !document.querySelector('[data-testid$="-loading"], .animate-pulse, [aria-busy="true"]'), null, { timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(3000);
  if (s.station) await p.getByTestId("station-panel").first().evaluate((el) => {
    let sc = el.parentElement;
    while (sc && !(sc.scrollHeight > sc.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
    (sc ?? document.scrollingElement).scrollTop += el.getBoundingClientRect().top - 70;
  });
  await p.mouse.move(1023, 575);
  await p.evaluate(async () => { for (const a of document.getAnimations()) if (a.effect?.getComputedTiming().iterations !== Infinity) a.finish(); });
  await p.waitForTimeout(700);
  return { ctx, p };
}

const b = await chromium.launch();
let staged = null;
for (const s of SHOTS) {
  if (staged !== s.stage) { stage(s.stage); staged = s.stage; await new Promise((r) => setTimeout(r, 2500)); }
  let { ctx, p } = await open(b, s, 1);
  await p.screenshot({ path: join(DIR, `${s.name}.png`) });
  await ctx.close();
  const [x, y, z] = s.zoom;
  ({ ctx, p } = await open(b, s, z));
  await p.screenshot({ path: join(DIR, `${s.name}-z.png`), clip: { x, y, width: 1024 / z, height: 576 / z } });
  await ctx.close();
  console.log("shot", s.name);
}
stage("shipped");
await b.close();
