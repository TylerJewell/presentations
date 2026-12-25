// Renders the short Ideas film. Each scene is shown at one fixed framing: a still (capture/img/<scene>.png), or a
// recorded interaction whose frames change at times set against the scene's spoken sentences (pacing.js). Scenes are
// joined by a 0.5 s dissolve, with a fade from and to black; each line starts 0.35 s after its scene is fully on screen.
// Writes out/ideas-film-short-silent.mp4, out/timeline.json for mix.mjs, and out/ideas-film-short.srt.
//   node website/demo/ideas-film-short/film/render.mjs
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url)), ROOT = join(DIR, "..");
const OUT = join(DIR, "out"), TMP = join(OUT, "scenes"); mkdirSync(TMP, { recursive: true });
const IMG = join(ROOT, "capture", "img");
const read = (f) => JSON.parse(readFileSync(join(ROOT, f), "utf8"));
const dur = read("durations.json"), text = read("sentences/narration.json"), cfg = read("film/pacing.config.json"), frames = read("capture/frames.json");
const marks = JSON.parse(/MOCK_PACING = (.*);/.exec(readFileSync(join(ROOT, "pacing.js"), "utf8"))[1]).marks;
const ids = Object.keys(dur), XF = 0.5, LEAD = 0.35, HEAD = 0.6;

// Frame times in seconds from the start of the scene's speech; earlier times are clamped to the scene's start.
const even = (n, from, to) => Array.from({ length: n }, (_, k) => from + ((to - from) * k) / Math.max(1, n - 1));
const TIMES = {
  2: (m) => { const [, s2] = m; return [-0.9, -0.3, ...even(7, 0.1, 2.0), 2.3, s2[1] + 0.05, s2[1] + 0.45, s2[1] + 1.35, ...even(4, s2[1] + 1.65, s2[1] + 2.25)]; },
  4: (m) => [-0.9, 0.4, ...even(24, 0.6, 3.6), 3.8, m[1][1] + 0.1],
};

let t = 0;
const scenes = ids.map((id, i) => {
  const lead = (i === 0 ? HEAD : XF) + LEAD;
  const d = lead + dur[id].seconds + (i === ids.length - 1 ? 2.5 : cfg.tail);
  const s = { id, start: t, d, clipAt: t + lead, lead };
  t += d - XF; return s;
});
const total = scenes.at(-1).start + scenes.at(-1).d;

for (const s of scenes) {
  const f = frames[s.id];
  const list = f.still ? [{ img: f.still, at: 0 }]
    : (() => { const ts = TIMES[s.id](marks[s.id]); if (ts.length !== f.seq.length) throw new Error(`scene ${s.id}: ${f.seq.length} frames, ${ts.length} times`);
        return f.seq.map((x, k) => ({ img: x.img, at: Math.max(0, s.lead + ts[k]) })); })();
  const lines = list.map((x, k) => `file '${join(IMG, x.img).replaceAll(String.fromCharCode(92), "/")}'\nduration ${((k + 1 < list.length ? list[k + 1].at : s.d) - x.at).toFixed(3)}`);
  lines.push(`file '${join(IMG, list.at(-1).img).replaceAll(String.fromCharCode(92), "/")}'`);
  writeFileSync(join(TMP, `${s.id}.txt`), lines.join("\n") + "\n");
  const r = spawnSync("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", join(TMP, `${s.id}.txt`), "-vf", "fps=30,format=yuv420p",
    "-t", s.d.toFixed(3), "-c:v", "libx264", "-crf", "16", "-preset", "fast", join(TMP, `${s.id}.mp4`)], { stdio: "inherit" });
  if (r.status !== 0) process.exit(1);
}

const args = ["-y", "-v", "error"]; scenes.forEach((s) => args.push("-i", join(TMP, `${s.id}.mp4`)));
let chain = "", prev = "[0:v]";
scenes.slice(1).forEach((s, k) => { const o = `[x${k}]`; chain += `${prev}[${k + 1}:v]xfade=transition=fade:duration=${XF}:offset=${s.start.toFixed(3)}${o};`; prev = o; });
chain += `${prev}fade=t=in:d=${HEAD},fade=t=out:st=${(total - 1.2).toFixed(2)}:d=1.2,format=yuv420p[v]`;
const r = spawnSync("ffmpeg", [...args, "-filter_complex", chain, "-map", "[v]", "-t", total.toFixed(2), "-r", "30",
  "-c:v", "libx264", "-crf", "18", "-preset", "medium", join(OUT, "ideas-film-short-silent.mp4")], { stdio: "inherit" });
if (r.status !== 0) process.exit(1);

writeFileSync(join(OUT, "timeline.json"), JSON.stringify({ total,
  segs: scenes.map((s) => ({ file: dur[s.id].file, clipAt: s.clipAt })),
  sentences: scenes.flatMap((s) => marks[s.id].map(([, a, b]) => ({ from: s.clipAt + a, to: s.clipAt + b }))) }, null, 2));
const ts = (x) => { const ms = Math.round(x * 1000), p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
const sentIds = Object.keys(text); let n = 0;
writeFileSync(join(OUT, "ideas-film-short.srt"), scenes.flatMap((s) => marks[s.id].map(([, a, b], k) => {
  const id = sentIds.filter((x) => x.split(".")[0] === s.id)[k];
  return `${++n}\n${ts(s.clipAt + a)} --> ${ts(s.clipAt + b)}\n${text[id]}\n`; })).join("\n"));
console.log(`total ${total.toFixed(1)} s`);
