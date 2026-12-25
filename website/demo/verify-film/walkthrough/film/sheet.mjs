// A contact sheet of one phase (--phase=N): a still two thirds through every sentence, the held takeaway and the closing card,
// five to a row, each 384 px wide, with the sentence's number (in out/label.ttf, a copy of Arial). Writes out/phase-N/contact-sheet.jpg.
//   node website/demo/verify-film/walkthrough/film/sheet.mjs   (after render.mjs --stills for the same times)
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { OUT } from "./order.mjs";
const DIR = dirname(fileURLToPath(import.meta.url));
const { total, end, sentences } = JSON.parse(readFileSync(join(OUT, "timeline.json"), "utf8"));
const list = [...sentences.map((s) => [s.id, s.from + (s.to - s.from) * 0.67]), ["hold", end + 2.4], ["card", total - 1.2]];
if (process.argv.includes("--times")) { console.log(list.map(([, t]) => t.toFixed(2)).join(",")); process.exit(0); }
const inputs = list.flatMap(([, t]) => ["-i", join(OUT, "stills", `t${t.toFixed(2)}.png`)]);
const COLS = 5, n = list.length, rows = Math.ceil(n / COLS);
const tiles = list.map(([id], i) => `[${i}]scale=384:216,drawtext=fontfile=label.ttf:text='${id}':x=8:y=8:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`).join(";");
const pads = Array.from({ length: rows * COLS - n }, (_, k) => `color=black:s=384x216:d=1[p${k}]`).join(";");
const layout = Array.from({ length: rows * COLS }, (_, i) => `${(i % COLS) * 384}_${Math.floor(i / COLS) * 216}`).join("|");
const all = [...list.map((_, i) => `[v${i}]`), ...Array.from({ length: rows * COLS - n }, (_, k) => `[p${k}]`)].join("");
const r = spawnSync("ffmpeg", ["-y", "-v", "error", ...inputs, "-filter_complex", `${tiles}${pads ? ";" + pads : ""};${all}xstack=inputs=${rows * COLS}:layout=${layout}`, "-frames:v", "1", join(OUT, "contact-sheet.jpg")], { encoding: "utf8", cwd: join(DIR, "out") });
console.log(r.status === 0 ? `${join(OUT, "contact-sheet.jpg")}: ${n} stills` : r.stderr);
