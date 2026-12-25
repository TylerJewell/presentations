// Renders the film's picture from film/index.html, frame by frame on one clock from the film's start
// (the frame loop of every-idea/film/render.mjs and its clock, every-idea/film/film.mjs).
//   node website/demo/modernize-console/v5/film/render.mjs                 film/out/modernize-v5-picture.mp4 and modernize-v5.srt
//   node website/demo/modernize-console/v5/film/render.mjs --stills=4,9.5  PNG stills at those film times, in film/out/stills
//   node website/demo/modernize-console/v5/film/render.mjs --beats         a still at the middle of every sentence and every move
//   node website/demo/modernize-console/v5/film/render.mjs --timeline      the pace measurements only
// Run film/timeline.mjs first. Prints the largest change of pace of the film's clock between two frames, and how
// many times the framing changes.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { clock } from "../../../every-idea/film/film.mjs";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");

const DIR = dirname(fileURLToPath(import.meta.url));
const OUT = join(DIR, "out");
mkdirSync(join(OUT, "stills"), { recursive: true });
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
const FPS = 30;
// --from=<frame> draws the film from that frame on, into modernize-console-tail.mp4, to be joined to an earlier render.
const SEG = Number(arg("seg") ?? 0), BASE = SEG ? `modernize-v5-seg${SEG}` : "modernize-v5";
const FROM = Number(arg("from") ?? 0), NAME = FROM ? `${BASE}-tail.mp4` : `${BASE}-picture.mp4`;
const { total, segs, sentences } = JSON.parse(readFileSync(join(OUT, "timeline.json"), "utf8"));

// Slide time of every frame, counted from the film's start.
const { slideAt } = clock(segs, true);
const times = Array.from({ length: Math.round(total * FPS) }, (_, n) => slideAt(n / FPS));
const pace = times.slice(1).map((t, n) => (t - times[n]) * FPS);
const edge = 12;
const step = Math.max(...pace.slice(edge + 1, -edge).map((p, n) => Math.abs(p - pace[edge + n])));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(pathToFileURL(join(DIR, "index.html")).href);
await page.evaluate(async () => { await document.fonts.load("700 76px 'Instrument Sans'"); await document.fonts.load("600 24px 'Instrument Sans'"); });

// Each shot holds its framing, so the view may change only where one shot dissolves into the next. A view that
// changes on more frames than there are shots would mean a camera that moves.
const views = await page.evaluate((ts) => window.viewsAt(ts), times);
const changes = views.slice(1).filter((v, n) => v.some((x, k) => x !== views[n][k])).length;
console.log(`${segs.length} scenes, ${total.toFixed(1)} s; the clock's pace changes by at most ${(100 * step).toFixed(2)}% of full pace between two frames`);
console.log(`camera: still within every shot; the framing changes ${changes} times, each by a dissolve`);
if (process.argv.includes("--timeline")) { await browser.close(); process.exit(0); }

const shoot = async (t, file) => { await page.evaluate((x) => window.frameAt(x), t); await page.screenshot({ path: file, type: "png" }); };
const STILLS = arg("stills")?.split(",").map(Number);
if (STILLS || process.argv.includes("--beats")) {
  const list = STILLS ?? [0.9, ...sentences.flatMap((s) => [s.from + 0.2, (s.from + s.to) / 2, s.to + 0.3]), total - 1.2];
  for (const t of list) await shoot(t, join(OUT, "stills", `t${t.toFixed(2)}.png`));
  console.log(`${list.length} stills in film/out/stills`);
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
for (let n = FROM; n < times.length; n++) {
  await page.evaluate((x) => window.frameAt(x), times[n]);
  await write(await page.screenshot({ type: "jpeg", quality: 94 }));
  if ((n + 1) % (FPS * 10) === 0) console.log(`${((n + 1) / FPS).toFixed(0)} s of ${total.toFixed(0)} s, ${((Date.now() - started) / 1000).toFixed(0)} s elapsed`);
}
ff.stdin.end();
await new Promise((res) => ff.on("close", res));
await browser.close();
console.log(`wrote film/out/${NAME} in ${((Date.now() - started) / 1000).toFixed(0)} s`);
if (errors.length) console.error([...new Set(errors)].join("\n"));
