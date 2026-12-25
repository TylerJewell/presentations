// Joins the four phase films into the whole walkthrough, with one SRT and a 720p copy, and checks the result:
// loudness, black runs at the joins, and the voice's longest silence outside the cards that close each phase.
//   node website/demo/verify-film/walkthrough/film/join.mjs
// Reads out/phase-N/verify-walkthrough-phase-N.mp4 and timeline.json; writes out/verify-walkthrough.mp4, .srt and -720p.mp4.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "out"), NAME = "verify-walkthrough";
const phases = [1, 2, 3, 4].map((p) => ({ dir: join(OUT, `phase-${p}`), film: join(OUT, `phase-${p}`, `verify-walkthrough-phase-${p}.mp4`) }));
const seconds = (f) => +spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).stdout;
const run = (args) => { const r = spawnSync("ffmpeg", args, { encoding: "utf8", maxBuffer: 1 << 28 }); if (r.status !== 0) throw new Error(r.stderr.slice(-800)); return r.stderr; };

// Every phase film has the same picture and sound format, so the four join without re-encoding.
const list = join(OUT, "join.txt");
writeFileSync(list, phases.map((p) => `file '${p.film.replace(/\\/g, "/")}'`).join("\n"));
const whole = join(OUT, `${NAME}.mp4`);
run(["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", "-movflags", "+faststart", whole]);

// The captions, each phase's moved by the length of the phases before it.
const srt = (s) => { const ms = Math.round(s * 1000), p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
let at = 0;
const lines = [], quietAllowed = [];
for (const p of phases) {
  const { sentences, end } = JSON.parse(readFileSync(join(p.dir, "timeline.json"), "utf8"));
  for (const s of sentences) lines.push({ from: at + s.from, to: at + s.to, text: s.text });
  // The quiet after a phase's last sentence: its takeaway, its card and the next phase's opening.
  quietAllowed.push([at + end, at + seconds(p.film) + 3]);
  at += seconds(p.film);
}
writeFileSync(join(OUT, `${NAME}.srt`), lines.map((s, i) => `${i + 1}\n${srt(s.from)} --> ${srt(s.to)}\n${s.text}\n`).join("\n"));

run(["-y", "-v", "error", "-i", whole, "-vf", "scale=1280:720:flags=lanczos", "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-pix_fmt", "yuv420p",
  "-c:a", "copy", "-movflags", "+faststart", join(OUT, `${NAME}-720p.mp4`)]);

// The checks.
const total = seconds(whole);
const lufs = +/I:\s+(-?[\d.]+) LUFS/.exec(run(["-hide_banner", "-i", whole, "-af", "ebur128", "-f", "null", "-"]).split("Summary")[1])[1];
const black = [...run(["-hide_banner", "-i", whole, "-vf", "blackdetect=d=0.3:pix_th=0.06:pic_th=0.999", "-an", "-f", "null", "-"]).matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
let gap = 0, gapAt = 0;
lines.forEach((s, i) => { const g = (lines[i + 1]?.from ?? s.to) - s.to; if (g > gap && !quietAllowed.some(([a, b]) => s.to >= a - 0.2 && s.to <= b)) { gap = g; gapAt = s.to; } });
console.log(`${whole}: ${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, "0")} (${total.toFixed(1)} s), ${lines.length} captions`);
console.log(`loudness ${lufs} LUFS: ${lufs <= -15.7 && lufs >= -17.5 ? "pass" : "FAIL"}`);
console.log(`black runs over 0.3 s: ${JSON.stringify(black.map(([a, b]) => [+a.toFixed(2), +b.toFixed(2)]))} (the joins are at ${phases.slice(0, 3).reduce((xs, p) => [...xs, (xs.at(-1) ?? 0) + seconds(p.film)], []).map((x) => x.toFixed(1)).join(", ")} s)`);
console.log(`longest gap between captions outside the phase cards: ${gap.toFixed(1)} s at ${gapAt.toFixed(1)} s`);
