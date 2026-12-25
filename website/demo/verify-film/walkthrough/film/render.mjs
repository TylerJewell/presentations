// Renders one phase's picture (--phase=N) from film/index.html, frame by frame on one clock, as the modernize v5 film's render does.
//   node website/demo/verify-film/walkthrough/film/render.mjs                 film/out/phase-N/verify-walkthrough-phase-N-picture.mp4 and .srt
//   node website/demo/verify-film/walkthrough/film/render.mjs --stills=4,9.5  PNG stills at those film times, in film/out/phase-N/stills
//   node website/demo/verify-film/walkthrough/film/render.mjs --beats         a still at the start, middle and end of every sentence
// Run film/timeline.mjs first. Prints any console photograph the page shows at other than exactly half its pixels.
import { createRequire } from "node:module";
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");

import { OUT, BASE, PHASE } from "./order.mjs";
const DIR = dirname(fileURLToPath(import.meta.url));
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
const FPS = 30, NAME = `${BASE}-picture.mp4`;
const { total, sentences } = JSON.parse(readFileSync(join(OUT, "timeline.json"), "utf8"));
const times = Array.from({ length: Math.round(total * FPS) }, (_, n) => n / FPS);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(pathToFileURL(join(DIR, "index.html")).href + `?phase=${PHASE}`);
await page.evaluate(async () => { await document.fonts.load("700 76px 'Instrument Sans'"); await document.fonts.load("600 24px 'Instrument Sans'"); });

// Every console photograph is 3840x2160 and is drawn 1920x1080 with no transform, so it is shown at exactly half.
await page.evaluate(() => window.frameAt(0));
const scaled = await page.evaluate(() => [...document.querySelectorAll("#screen img")].filter((i) => { const r = i.getBoundingClientRect();
  return r.width !== 1920 || r.height !== 1080 || getComputedStyle(i.closest("#screen")).transform !== "none"; }).length);
console.log(`${total.toFixed(1)} s; console photographs at other than half size: ${scaled}`);

const shoot = async (t, file) => { await page.evaluate((x) => window.frameAt(x), t); await page.screenshot({ path: file, type: "png" }); };
const STILLS = arg("stills")?.split(",").map(Number);
if (STILLS || process.argv.includes("--beats")) {
  const list = STILLS ?? [0.9, ...sentences.flatMap((s) => [s.from + 0.2, (s.from + s.to) / 2, s.to + 0.3]), total - 1.2];
  for (const t of list) await shoot(t, join(OUT, "stills", `t${t.toFixed(2)}.png`));
  console.log(`${list.length} stills in ${join(OUT, "stills")}`);
  await browser.close();
  if (errors.length) console.error([...new Set(errors)].join("\n"));
  process.exit(0);
}

const srt = (s) => { const ms = Math.round(s * 1000), p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
writeFileSync(join(OUT, `${BASE}.srt`), sentences.map((s, i) => `${i + 1}\n${srt(s.from)} --> ${srt(s.to)}\n${s.text}\n`).join("\n"));

const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
  "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-r", String(FPS), "-movflags", "+faststart",
  join(OUT, NAME)], { stdio: ["pipe", "inherit", "inherit"] });
const write = (buf) => new Promise((res) => (ff.stdin.write(buf) ? res() : ff.stdin.once("drain", res)));
const started = Date.now();
for (let n = 0; n < times.length; n++) {
  await page.evaluate((x) => window.frameAt(x), times[n]);
  await write(await page.screenshot({ type: "jpeg", quality: 94 }));
  if ((n + 1) % (FPS * 10) === 0) console.log(`${((n + 1) / FPS).toFixed(0)} s of ${total.toFixed(0)} s, ${((Date.now() - started) / 1000).toFixed(0)} s elapsed`);
}
ff.stdin.end();
await new Promise((res) => ff.on("close", res));
await browser.close();
console.log(`wrote ${join(OUT, NAME)} in ${((Date.now() - started) / 1000).toFixed(0)} s`);
if (errors.length) console.error([...new Set(errors)].join("\n"));
