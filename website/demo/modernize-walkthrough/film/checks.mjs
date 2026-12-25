// The checks before a voiced film is handed over (akka-presentation, section 7):
//   node demo/modernize-walkthrough/film/checks.mjs
// length; black runs over 1.2 s; integrated loudness and true peak; the longest gap between caption lines; the quietest
// one-second windows; a contact sheet of frames across the film.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const FILM = dirname(fileURLToPath(import.meta.url));
const MP4 = join(FILM, "modernize-walkthrough-voiced.mp4");
const run = (args) => spawnSync("ffmpeg", ["-hide_banner", "-nostats", ...args], { encoding: "utf8", maxBuffer: 1 << 28 }).stderr;

const length = +spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", MP4], { encoding: "utf8" }).stdout;
console.log(`length ${Math.floor(length / 60)}:${String(Math.round(length % 60)).padStart(2, "0")} (${length.toFixed(1)} s)`);

const black = [...run(["-i", MP4, "-vf", "blackdetect=d=1.2:pix_th=0.10", "-an", "-f", "null", "-"]).matchAll(/black_start:([\d.]+) black_end:([\d.]+) black_duration:([\d.]+)/g)];
console.log(`black runs over 1.2 s: ${black.length ? black.map((b) => `${(+b[1]).toFixed(1)}-${(+b[2]).toFixed(1)} s`).join(", ") : "none"}`);

const loud = run(["-i", MP4, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"]);
const summary = loud.slice(loud.lastIndexOf("Summary"));
console.log(`integrated ${/I:\s+(-?[\d.]+) LUFS/.exec(summary)[1]} LUFS, true peak ${/Peak:\s+(-?[\d.]+) dBFS/.exec(summary)[1]} dBTP`);

const srt = readFileSync(join(FILM, "modernize-walkthrough-voiced.srt"), "utf8");
const sec = (s) => { const [h, m, r] = s.split(":"); return +h * 3600 + +m * 60 + +r.replace(",", "."); };
const spans = [...srt.matchAll(/(\d\d:\d\d:\d\d,\d\d\d) --> (\d\d:\d\d:\d\d,\d\d\d)/g)].map((m) => [sec(m[1]), sec(m[2])]);
const gaps = spans.slice(1).map((s, i) => [s[0] - spans[i][1], spans[i][1]]);
const worst = gaps.reduce((a, b) => (b[0] > a[0] ? b : a));
console.log(`longest gap between lines ${worst[0].toFixed(2)} s at ${worst[1].toFixed(1)} s`);

const windows = [...run(["-i", MP4, "-vn", "-af", "asetnsamples=48000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level", "-f", "null", "-"])
  .matchAll(/RMS_level=(-?[\d.inf]+)/g)].map((m) => (m[1].includes("inf") ? -150 : +m[1])).sort((a, b) => a - b);
console.log(`quietest one-second windows: ${windows.slice(0, 5).map((v) => v.toFixed(1)).join(", ")} dBFS`);

spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", MP4, "-vf",
  `fps=1/${(length / 30).toFixed(2)},scale=640:-1,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='%{pts\\:hms}':x=8:y=8:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile=5x6`,
  "-frames:v", "1", join(FILM, "modernize-walkthrough-voiced-contact.png")]);
console.log("contact sheet modernize-walkthrough-voiced-contact.png");
