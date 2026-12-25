// The checks on the finished film: loudness (-16 to -17.5 LUFS), no empty black frames (99.9% of pixels black, so
// the drawn scenes on a black ground count as pictures) outside the fade in and the fade out, and no silence in the voice longer than 4.5 s.
//   node website/demo/verify-film/walkthrough/film/check.mjs --phase=N
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { OUT, BASE } from "./order.mjs";
const FILE = join(OUT, `${BASE}.mp4`);
const ff = (...a) => spawnSync("ffmpeg", ["-hide_banner", "-i", FILE, ...a, "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).stderr;
const probe = (k) => spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", k, "-of", "csv=p=0", FILE], { encoding: "utf8" }).stdout.trim();
const total = +spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", FILE], { encoding: "utf8" }).stdout;
const lufs = +/I:\s+(-?[\d.]+) LUFS/.exec(ff("-af", "ebur128").split("Summary")[1])[1];
const black = [...ff("-vf", "blackdetect=d=0.3:pix_th=0.06:pic_th=0.999", "-an").matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
const inner = black.filter(([a, b]) => a > 1 && b < total - 1.5);
// Silence is measured on the voice alone: the score never stops, so the mix is never silent.
const VOICE = FILE.replace(".mp4", "-voice.wav");
const { end } = JSON.parse(readFileSync(join(dirname(FILE), "timeline.json"), "utf8"));
const det = spawnSync("ffmpeg", ["-hide_banner", "-i", VOICE, "-af", "silencedetect=n=-45dB:d=4.5", "-f", "null", "-"], { encoding: "utf8" }).stderr;
// A silence that starts after the last sentence is the held takeaway and the closing card.
const quiet = [...det.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_duration: ([\d.]+)/g)].filter((m) => +m[1] < end - 0.1).map((m) => +m[2]);
console.log(`${FILE}\n${probe("stream=width,height,r_frame_rate")}, ${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, "0")} (${total.toFixed(1)} s)`);
console.log(`loudness ${lufs} LUFS: ${lufs <= -16 + 0.3 && lufs >= -17.5 ? "pass" : "FAIL"}`);
console.log(`black runs over 0.3 s inside the film: ${inner.length ? "FAIL " + JSON.stringify(inner) : "none (pass)"}; at the ends: ${JSON.stringify(black.filter((r) => !inner.includes(r)))}`);
console.log(`silences in the voice over 4.5 s (the closing card aside): ${quiet.length ? "FAIL " + quiet.join(", ") : "none (pass)"}`);
