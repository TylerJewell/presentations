// Renders the Ideas film's picture from film/index.html, frame by frame on one clock from the film's start
// (the frame loop of every-idea/film/render.mjs and its clock, every-idea/film/film.mjs).
//   node website/demo/ideas-film/film/render.mjs                 film/out/ideas-film-silent.mp4 and ideas-film.srt
//   node website/demo/ideas-film/film/render.mjs --stills=4,9.5  PNG stills at those film times, in film/out/stills
//   node website/demo/ideas-film/film/render.mjs --beats         a still at the middle of every sentence and every move
//   node website/demo/ideas-film/film/render.mjs --timeline      the pace measurements only
// Run film/timeline.mjs first. Prints the largest change of pace between two frames, of the film's clock and of the
// camera, which stills cannot show.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { clock } from "../../every-idea/film/film.mjs";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");

const DIR = dirname(fileURLToPath(import.meta.url));
const OUT = join(DIR, "out");
mkdirSync(join(OUT, "stills"), { recursive: true });
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
const FPS = 30;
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

// The camera's speed in output px a frame (its view's centre, and its width as zoom), and the largest change of that
// speed between two frames, as a share of the camera's typical speed.
const views = await page.evaluate((ts) => window.viewsAt(ts), times);
const speed = views.slice(1).map((v, n) => { const a = views[n], dz = Math.abs(1920 / v[2] - 1920 / a[2]);
  return Math.hypot(v[0] - a[0], v[1] - a[1]) * v[2] + dz * 0.5 * v[2]; });
const accel = speed.slice(1).map((s, n) => Math.abs(s - speed[n]));
const typical = [...speed].sort((a, b) => a - b)[Math.floor(speed.length / 2)];
const worst = accel.indexOf(Math.max(...accel));
console.log(`${segs.length} beats, ${total.toFixed(1)} s; the clock's pace changes by at most ${(100 * step).toFixed(2)}% of full pace between two frames`);
console.log(`camera: median ${typical.toFixed(2)} px a frame; largest change between two frames ${accel[worst].toFixed(3)} px a frame ` +
  `(${(100 * accel[worst] / typical).toFixed(1)}% of the median) at ${(worst / FPS).toFixed(2)} s`);
if (process.argv.includes("--timeline")) { await browser.close(); process.exit(0); }

const shoot = async (t, file) => { await page.evaluate((x) => window.frameAt(x), t); await page.screenshot({ path: file, type: "png" }); };
const STILLS = arg("stills")?.split(",").map(Number);
if (STILLS || process.argv.includes("--beats")) {
  const list = STILLS ?? [1.5, ...sentences.flatMap((s) => [s.from + 0.2, (s.from + s.to) / 2, s.to + 0.3]), total - 1.2];
  for (const t of list) await shoot(t, join(OUT, "stills", `t${t.toFixed(2)}.png`));
  console.log(`${list.length} stills in film/out/stills`);
  await browser.close();
  if (errors.length) console.error([...new Set(errors)].join("\n"));
  process.exit(0);
}

const srt = (s) => { const ms = Math.round(s * 1000), p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
writeFileSync(join(OUT, "ideas-film.srt"), sentences.map((s, i) => `${i + 1}\n${srt(s.from)} --> ${srt(s.to)}\n${s.text}\n`).join("\n"));

const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
  "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-r", String(FPS), "-movflags", "+faststart",
  join(OUT, "ideas-film-silent.mp4")], { stdio: ["pipe", "inherit", "inherit"] });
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
console.log(`wrote film/out/ideas-film-silent.mp4 in ${((Date.now() - started) / 1000).toFixed(0)} s`);
if (errors.length) console.error([...new Set(errors)].join("\n"));
