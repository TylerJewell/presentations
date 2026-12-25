// Cuts each sentence's clip (../sentences, from demo/sample/tts.mjs) to its speech, as ../../v3/film/assemble.mjs
// does: from just before the first word's attack to just after the last word's decay, with a short fade at each cut,
// because the voice opens on an intake and trails off after the last word. Every clip is brought to the median level
// of the clips' speech. Writes ../audio/cut/<sentence>.wav and ../durations.json; film/timeline.mjs places them.
//   node website/demo/modernize-console/v4/film/assemble.mjs
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const clips = JSON.parse(readFileSync(join(ROOT, "sentences", "durations.json"), "utf8"));
const OUT = join(ROOT, "audio", "cut");
mkdirSync(OUT, { recursive: true });

const HOP = 0.01;
const ATTACK = 14, DECAY = 40, LEAD = 0.045, TAIL_AFTER = 0.07, FADE_IN = 0.02, FADE_OUT = 0.09;

const level = (f) => {
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", f, "-ac", "1", "-ar", "22050", "-f", "f32le", "-"], { maxBuffer: 1 << 28 });
  const x = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, Math.floor(r.stdout.length / 4));
  const hop = Math.round(22050 * HOP), db = [];
  for (let i = 0; i + hop <= x.length; i += hop) {
    let e = 0;
    for (let j = i; j < i + hop; j++) e += x[j] * x[j];
    db.push(10 * Math.log10(e / hop + 1e-12));
  }
  const sorted = [...db].sort((a, b) => a - b);
  return { db, peak: sorted[Math.floor(sorted.length * 0.98)] };
};

const envs = Object.fromEntries(Object.entries(clips).map(([id, c]) => [id, level(c.file)]));
const speech = (env, secs) => {
  let on = -1, off = -1;
  for (let i = 0; i + 2 < env.db.length; i++) if (env.db[i] > env.peak - ATTACK && env.db[i + 1] > env.peak - ATTACK && env.db[i + 2] > env.peak - ATTACK) { on = i; break; }
  for (let i = env.db.length - 1; i >= 1; i--) if (env.db[i] > env.peak - DECAY && env.db[i - 1] > env.peak - DECAY) { off = i; break; }
  if (on < 0 || off < on) return [0, secs];
  return [Math.max(0, on * HOP - LEAD), Math.min(secs, (off + 1) * HOP + TAIL_AFTER)];
};
const speechLevel = (env) => { const on = env.db.filter((d) => d > env.peak - 20);
  return 10 * Math.log10(on.reduce((a, d) => a + Math.pow(10, d / 10), 0) / on.length); };
const levels = Object.fromEntries(Object.keys(clips).map((id) => [id, speechLevel(envs[id])]));
const target = Object.values(levels).sort((a, b) => a - b)[Math.floor(Object.keys(levels).length / 2)];

const durations = {}, abrupt = [];
for (const [id, clip] of Object.entries(clips)) {
  const [a, b] = speech(envs[id], clip.seconds), len = b - a, gain = Math.max(-3, Math.min(3, target - levels[id]));
  // A clip whose own recording ends while the voice is still loud was cut off by the generator.
  const end = envs[id].db.slice(-3);
  if (Math.max(...end) > envs[id].peak - 20) abrupt.push(id);
  const file = join(OUT, `${id}.wav`);
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", clip.file, "-af",
    `aformat=sample_rates=44100:channel_layouts=mono,atrim=${a.toFixed(4)}:${b.toFixed(4)},asetpts=PTS-STARTPTS,volume=${gain.toFixed(2)}dB,` +
    `afade=t=in:d=${FADE_IN}:curve=qsin,afade=t=out:st=${Math.max(0, len - FADE_OUT).toFixed(4)}:d=${FADE_OUT}:curve=qsin`, "-c:a", "pcm_s16le", file], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`${id}: ffmpeg failed\n${r.stderr}`);
  const seconds = +spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }).stdout;
  // What the cut leaves out after the speech, against the clip's loud level: a word's end left behind would show here.
  const after = envs[id].db.slice(Math.ceil(b / HOP)), left = after.length ? Math.max(...after) - envs[id].peak : -99;
  durations[id] = { file, seconds, left: +left.toFixed(1) };
}
writeFileSync(join(ROOT, "durations.json"), JSON.stringify(durations, null, 1));
const loudest = Object.entries(durations).sort((x, y) => y[1].left - x[1].left).slice(0, 4);
console.log(`${Object.keys(durations).length} clips, ${Object.values(durations).reduce((n, d) => n + d.seconds, 0).toFixed(0)} s of speech; ` +
  `recordings ending while loud: ${abrupt.join(" ") || "none"}; loudest sound left after a cut: ${loudest.map(([id, d]) => `${id} ${d.left} dB`).join(", ")}`);
