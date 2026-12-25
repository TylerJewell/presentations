// Mixes the Ideas film's sound onto its picture: each scene's cut narration (audio/paced, from film/assemble.mjs) at the
// time the timeline gives it, and the music bed from demo/mock/sound as the rbc film mixes it (rbc/film/render.mjs):
// about 18 dB under the voice between lines, a further 18 dB down from just before each line until just after it, on a
// fixed curve, with a wide cut around 2.5 kHz. The mix is measured, then levelled with one fixed gain to -16 LUFS,
// -1.8 dBTP. AAC 192k at 48 kHz.
//   node website/demo/ideas-film-short/film/mix.mjs     film/out/ideas-film-short-silent.mp4 -> film/out/ideas-film-short.mp4
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const OUT = join(DIR, "out");
const { total, segs, sentences } = JSON.parse(readFileSync(join(OUT, "timeline.json"), "utf8"));
const MUSIC = join(DIR, "..", "..", "mock", "sound", "music.mp3");
const lufs = (f) => +/I:\s+(-?[\d.]+) LUFS/.exec(spawnSync("ffmpeg", ["-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }).stderr.split("Summary")[1])[1];

const voiced = segs.filter((s) => s.file).map((s) => ({ file: s.file, ms: Math.round(s.clipAt * 1000) }));
const args = ["-y", "-hide_banner", "-loglevel", "info", "-i", join(OUT, "ideas-film-short-silent.mp4")];
voiced.forEach((v) => args.push("-i", v.file));
args.push("-stream_loop", "-1", "-i", MUSIC);
const voiceL = voiced.reduce((a, v) => a + lufs(v.file), 0) / voiced.length;
const musicL = lufs(MUSIC);
// The duck follows each spoken sentence: down over 0.5 s from 1.1 s before it, back up over 1.0 s after it.
const duck = sentences.map((s) => `clip(min((t-${(s.from - 1.1).toFixed(2)})/0.5,(${(s.to + 1.15).toFixed(2)}-t)/1.0),0,1)`).reduce((a, e) => `max(${a},${e})`);
const m0 = voiced.length + 1;
const bus = `${voiced.map((v, i) => `[${i + 1}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=${v.ms}|${v.ms}[a${i}]`).join(";")};` +
  `${voiced.map((_, i) => `[a${i}]`).join("")}amix=inputs=${voiced.length}:normalize=0:dropout_transition=0[vb];` +
  `[${m0}:a]atrim=0:${total.toFixed(2)},aformat=sample_rates=48000:channel_layouts=stereo,volume=${(voiceL - 18 - musicL).toFixed(1)}dB,equalizer=f=2500:t=o:w=1.6:g=-6,` +
  `volume='pow(10,-18*${duck}/20)':eval=frame,afade=t=in:d=2.5,afade=t=out:st=${(total - 4).toFixed(2)}:d=4[md];` +
  `[vb][md]amix=inputs=2:normalize=0:dropout_transition=0,apad`;
const LN = "loudnorm=I=-16:TP=-1.8:LRA=11";
const pass1 = spawnSync("ffmpeg", [...args, "-filter_complex", `${bus},${LN}:print_format=json[a]`, "-map", "[a]", "-t", total.toFixed(2), "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 26 });
const js = JSON.parse(pass1.stderr.slice(pass1.stderr.lastIndexOf("{"), pass1.stderr.lastIndexOf("}") + 1));
const mix = `${bus},${LN}:measured_I=${js.input_i}:measured_TP=${js.input_tp}:measured_LRA=${js.input_lra}:measured_thresh=${js.input_thresh}:offset=${js.target_offset}:linear=true[a]`;
const final = join(OUT, "ideas-film-short.mp4");
const m = spawnSync("ffmpeg", [...args.map((x) => (x === "info" ? "error" : x)), "-filter_complex", mix, "-map", "0:v", "-map", "[a]", "-t", total.toFixed(2),
  "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", final], { stdio: "inherit" });
if (m.status !== 0) { console.error("ffmpeg (mix) failed"); process.exit(1); }
console.log(`film/out/ideas-film-short.mp4: voice ${voiceL.toFixed(1)} LUFS, music ${musicL.toFixed(1)} LUFS before levelling; final ${lufs(final).toFixed(1)} LUFS`);
