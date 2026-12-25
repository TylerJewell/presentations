// Renders one look-test figure to out/<F>.mp4, its final frame to out/<F>-poster.png, and a contact sheet of one
// frame a second to out/<F>-contact.png.
//   node render.mjs A|B|C [--frames=N] [--still=<seconds>]
// --still writes out/<F>-<seconds>s.png only, for checking one instant.
import { createRequire } from "node:module";
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");

const DIR = dirname(fileURLToPath(import.meta.url));
const OUT = join(DIR, "out");
mkdirSync(OUT, { recursive: true });
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
const FIG = process.argv[2];
if (!["A", "B", "C"].includes(FIG)) { console.error("usage: node render.mjs A|B|C [--frames=N] [--still=<s>]"); process.exit(1); }
const FPS = 30;

let browser;
try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: "msedge" }); }
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.goto(pathToFileURL(join(DIR, "scene.html")).href + `?f=${FIG}`);
await page.waitForFunction(() => window.ready, null, { timeout: 60000 });
await page.evaluate(() => window.ready);
const DURATION = await page.evaluate(() => window.DURATION);
const clip = { x: 0, y: 0, width: 1920, height: 1080 };

const still = arg("still");
if (still !== undefined) {
  await page.evaluate((t) => window.at(t), Number(still));
  writeFileSync(join(OUT, `${FIG}-${still}s.png`), await page.screenshot({ type: "png", clip }));
  await browser.close();
  if (errors.length) console.error([...new Set(errors)].join("\n"));
  process.exit(0);
}

const FRAMES = Number(arg("frames") ?? Math.round(FPS * DURATION));
const mp4 = join(OUT, `${FIG}.mp4`);
const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
  "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-r", String(FPS), "-movflags", "+faststart", mp4],
  { stdio: ["pipe", "inherit", "inherit"] });
const write = (buf) => new Promise((res) => (ff.stdin.write(buf) ? res() : ff.stdin.once("drain", res)));

const started = Date.now();
for (let f = 0; f < FRAMES; f++) {
  await page.evaluate((t) => window.at(t), f / FPS);
  await write(await page.screenshot({ type: "jpeg", quality: 92, clip }));
}
ff.stdin.end();
await new Promise((res) => ff.on("close", res));
// The poster is the figure's final state, which print and a blocked video show.
await page.evaluate((t) => window.at(t), DURATION);
writeFileSync(join(OUT, `${FIG}-poster.png`), await page.screenshot({ type: "png", clip }));
await browser.close();
spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", mp4, "-vf", "fps=1,scale=640:-1,tile=4x4:padding=6:color=0x333333", "-frames:v", "1",
  join(OUT, `${FIG}-contact.png`)], { stdio: "inherit" });
console.log(`${FIG}: ${FRAMES} frames in ${((Date.now() - started) / 1000).toFixed(1)} s`);
if (errors.length) console.error([...new Set(errors)].join("\n"));
