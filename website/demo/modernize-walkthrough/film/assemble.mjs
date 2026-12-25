// Cuts each narration clip at its speech, one clip a sentence (film/sentences/audio, from demo/sample/tts.mjs
// --dir=film/sentences), and records each cut clip's length for render.mjs --voiced.
//   node demo/modernize-walkthrough/film/assemble.mjs
// The voice opens each clip on an intake and trails off after its last word, and both read as a breath after a pause,
// so each clip is cut from just before its first word's attack to just after its last word's decay, with a short fade
// at each cut. Levels are measured against the clip's own loud speech. The pauses between sentences are placed by the
// renderer, from pacing.config.json. Writes sentences/cut/<id>.wav and sentences/clips.json.
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const FILM = dirname(fileURLToPath(import.meta.url));
const lines = JSON.parse(readFileSync(join(FILM, "sentences", "narration.json"), "utf8"));
const clips = JSON.parse(readFileSync(join(FILM, "sentences", "durations.json"), "utf8"));
const OUT = join(FILM, "sentences", "cut");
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

// The span of one clip that holds speech: from just before the first word's attack to just after the last word's decay.
const speech = (file, secs) => {
  const env = level(file);
  let on = -1, off = -1;
  for (let i = 0; i + 2 < env.db.length; i++) if (env.db[i] > env.peak - ATTACK && env.db[i + 1] > env.peak - ATTACK && env.db[i + 2] > env.peak - ATTACK) { on = i; break; }
  for (let i = env.db.length - 1; i >= 1; i--) if (env.db[i] > env.peak - DECAY && env.db[i - 1] > env.peak - DECAY) { off = i; break; }
  if (on < 0 || off < on) return [0, secs];
  return [Math.max(0, on * HOP - LEAD), Math.min(secs, (off + 1) * HOP + TAIL_AFTER)];
};

const cut = {};
for (const id of Object.keys(lines)) {
  const entry = clips[id];
  if (!entry) throw new Error(`no clip for ${id}`);
  // tts.mjs records the path as given on its command line, so the clip is found by its name in sentences/audio.
  const clip = { ...entry, file: join(FILM, "sentences", "audio", basename(entry.file.replace(/\\/g, "/"))) };
  const [a, b] = speech(clip.file, clip.seconds), len = b - a;
  const file = join(OUT, `${id}.wav`);
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", clip.file, "-af",
    `aformat=sample_rates=48000:channel_layouts=mono,atrim=${a.toFixed(4)}:${b.toFixed(4)},asetpts=PTS-STARTPTS,` +
    `afade=t=in:d=${FADE_IN}:curve=qsin,afade=t=out:st=${Math.max(0, len - FADE_OUT).toFixed(4)}:d=${FADE_OUT}:curve=qsin`,
    "-c:a", "pcm_s16le", file], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`${id}: ffmpeg failed\n${r.stderr}`);
  const seconds = +spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }).stdout;
  cut[id] = { file, seconds, source: clip.file };
}
writeFileSync(join(FILM, "sentences", "clips.json"), JSON.stringify(cut, null, 2));
const total = Object.values(cut).reduce((t, c) => t + c.seconds, 0);
console.log(`${Object.keys(cut).length} clips, ${total.toFixed(1)} s of speech`);
