// Adds the film's sound to its picture: a quiet synthesised score and the voice.
//   node website/demo/modernize-console/v5/film/sound.mjs [--wav]
// reads the timing from film/out/timeline.json (each sentence's cut clip and when it starts) and the picture
// film/out/modernize-v5-picture.mp4; writes film/out/modernize-v5-voice.wav, -sound.wav and modernize-v5.mp4.
// --wav stops after the WAV. The synthesiser is ../../../every-idea/film/synth.js.
// The score is kept smooth on purpose: long chords that cross-fade from scene to scene at one steady level, and a
// single soft note where a scene changes. It has no pulse, no noise, no low hits and no runs of short notes, and it
// does not dip under each sentence, because a bed that moves in and out under a continuous voice is heard as the
// sound coming and going.
import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const DIR = dirname(fileURLToPath(import.meta.url));
const SEG = Number(process.argv.find((a) => a.startsWith("--seg="))?.slice(6) ?? 0);
const OUT = join(DIR, "out"), NAME = SEG ? `modernize-v5-seg${SEG}` : "modernize-v5";
const { total, segs: scenes, sentences } = JSON.parse(readFileSync(join(OUT, "timeline.json"), "utf8"));
// Decibels the score sits under the voice.
const UNDER = 19;

// Notes of D major, in Hz.
const N = { G1: 49, A1: 55, B1: 61.74, D2: 73.42, E2: 82.41, Fs2: 92.5, A2: 110, B2: 123.47, Cs3: 138.59, D3: 146.83, E3: 164.81, Fs3: 185,
  G3: 196, A3: 220, D4: 293.66, Fs4: 369.99, A4: 440, D5: 587.33, Fs5: 739.99 };
const HOME = [N.D2, N.A2, N.Fs3, N.A3], LIFT = [N.G1, N.D2, N.B2, N.D3, N.G3], FIFTH = [N.A1, N.E2, N.Cs3, N.E3, N.A3],
  MINOR = [N.B1, N.Fs2, N.D3, N.Fs3, N.A3], EMIN = [N.E2, N.B2, N.E3, N.G3];
// One chord a scene, so the harmony moves when the picture does. Neighbouring scenes share notes, so each change
// is a few voices moving under held ones. A station ends on the home chord or the fifth, where it hands on.
const FULL = [N.D2, N.A2, N.D3, N.Fs3, N.A3, N.D4, N.Fs4];
const CHORD = {
  1: HOME, 2: HOME, 3: LIFT, 4: EMIN, 5: LIFT,                                               // the opening and the stations
  6: FIFTH, 7: MINOR, 8: LIFT, 9: FIFTH,                                                     // the idea
  10: HOME, 11: LIFT, 12: EMIN, 13: MINOR, 14: LIFT, 15: FIFTH, 16: MINOR, 17: HOME,         // Discover
  18: LIFT, 19: FIFTH, 20: HOME, 21: EMIN,                                                   // Specify and Clarify
  22: LIFT, 23: HOME, 24: MINOR, 25: LIFT, 26: FIFTH, 27: EMIN, 28: MINOR, 29: HOME,         // Plan and the design
  30: FIFTH, 31: LIFT, 32: LIFT, 33: HOME,                                                             // Tasks and Implement
  34: EMIN, 35: MINOR, 36: FIFTH, 37: LIFT, 38: HOME, 39: FIFTH,                             // Review, and the stations that run again
  40: EMIN, 41: LIFT, 42: HOME, 43: FIFTH, 44: LIFT, 45: HOME,                               // Conform and Ship
  46: HOME, 47: FIFTH, 48: LIFT, 49: EMIN, 50: LIFT, 51: FULL                                                                         // the close: the full chord
};
const sounds = [];
// Scenes added in the fifth cut (D, R and M numbers) take the chords in turn.
const TURN = [HOME, LIFT, FIFTH, EMIN, LIFT, MINOR];
const chord = (s, i) => (/^\d/.test(s.id) ? CHORD[parseInt(s.id, 10)] : null) ?? TURN[i % TURN.length];
scenes.forEach((s, i) => {
  const end = i + 1 < scenes.length ? scenes[i + 1].start + 1.2 : total - 0.4, last = i === scenes.length - 1;
  sounds.push({ type: "pad", t: Math.max(0, s.start - 1.2), to: end, f: chord(s, i), g: last ? 0.06 : 0.05, attack: 2.6, release: last ? 4 : 3 });
});
// Each new headline arrives on one soft note from its chord.
scenes.slice(1).forEach((s, i) => sounds.push({ type: "bell", t: s.start + 0.45, f: chord(s, i + 1).at(-1) * 2, g: 0.022, dur: 2.2 }));
// The close: three notes of the home chord under the last headline.
const close = scenes.at(-1).id === "51" ? scenes.at(-1).start : null;
if (close !== null) [[N.A4, 0.05], [N.D5, 0.055], [N.Fs5, 0.055]].forEach(([f, g], k) => sounds.push({ type: "bell", t: close + 0.6 + 0.3 * k, f, g, dur: 3.4 }));

/* ---------- synthesise ---------- */
let browser;
try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: "msedge" }); }
const page = await browser.newPage();
page.on("pageerror", (e) => console.error(String(e)));
await page.addScriptTag({ path: join(DIR, "..", "..", "..", "every-idea", "film", "synth.js") });
// No lines and no dips: the score holds one level from the first frame to the last.
const made = await page.evaluate((job) => window.renderSound(job), { total, sounds, lines: [], dips: [] });
const chunks = [];
for (let a = 0; a < made.bytes; a += 3 << 20) chunks.push(Buffer.from(await page.evaluate(([x, y]) => window.soundBytes(x, y), [a, Math.min(made.bytes, a + (3 << 20))]), "base64"));
await browser.close();
const pcm = Buffer.concat(chunks), head = Buffer.alloc(44);
head.write("RIFF", 0); head.writeUInt32LE(36 + pcm.length, 4); head.write("WAVEfmt ", 8); head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20);
head.writeUInt16LE(2, 22); head.writeUInt32LE(48000, 24); head.writeUInt32LE(48000 * 4, 28); head.writeUInt16LE(4, 32); head.writeUInt16LE(16, 34);
head.write("data", 36); head.writeUInt32LE(pcm.length, 40);
const wav = join(OUT, `${NAME}-sound.wav`);
writeFileSync(wav, Buffer.concat([head, pcm]));
console.log(`${sounds.length} sounds, ${(pcm.length / 192000).toFixed(1)} s, peak ${made.peak.toFixed(2)}`);
if (process.argv.includes("--wav")) process.exit(0);

/* ---------- mix ---------- */
// The voice and the score are summed and levelled with one fixed gain to -16 LUFS, true peak -1.8 dB, so nothing in
// the mix rides the level up and down.
const lufs = (f) => +/I:\s+(-?[\d.]+) LUFS/.exec(spawnSync("ffmpeg", ["-hide_banner", "-i", f, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).stderr.split("Summary")[1])[1];
// The voice track: every sentence's clip at its moment, in silence.
const RATE = 44100, track = new Float32Array(Math.ceil(total * RATE));
for (const x of sentences) {
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", x.file, "-ac", "1", "-ar", String(RATE), "-f", "f32le", "-"], { maxBuffer: 1 << 28 });
  const clip = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, Math.floor(r.stdout.length / 4)), from = Math.round(x.from * RATE);
  for (let i = 0; i < clip.length && from + i < track.length; i++) track[from + i] += clip[i];
}
const voice = join(OUT, `${NAME}-voice.wav`);
const made2 = spawnSync("ffmpeg", ["-y", "-v", "error", "-f", "f32le", "-ar", String(RATE), "-ac", "1", "-i", "-", "-c:a", "pcm_s16le", voice], { input: Buffer.from(track.buffer) });
if (made2.status !== 0) throw new Error("voice track failed");
const args = ["-y", "-hide_banner", "-loglevel", "info", "-i", join(OUT, `${NAME}-picture.mp4`), "-i", wav, "-i", voice];
const voiceL = lufs(voice);
const bus = `[2:a]aformat=sample_rates=48000:channel_layouts=stereo[vb];` +
  `[1:a]volume=${(voiceL - UNDER - lufs(wav)).toFixed(1)}dB,afade=t=in:d=1.5,afade=t=out:st=${(total - 2.5).toFixed(2)}:d=2.5[sb];[vb][sb]amix=inputs=2:normalize=0:dropout_transition=0,apad`;
const LN = "loudnorm=I=-16:TP=-2.3:LRA=11";
const pass1 = spawnSync("ffmpeg", [...args, "-filter_complex", `${bus},${LN}:print_format=json[a]`, "-map", "[a]", "-t", total.toFixed(2), "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 26 });
const js = JSON.parse(pass1.stderr.slice(pass1.stderr.lastIndexOf("{"), pass1.stderr.lastIndexOf("}") + 1));
const mix = `${bus},${LN}:measured_I=${js.input_i}:measured_TP=${js.input_tp}:measured_LRA=${js.input_lra}:measured_thresh=${js.input_thresh}:offset=${js.target_offset}:linear=true[a]`;
const final = join(OUT, `${NAME}.mp4`);
const m = spawnSync("ffmpeg", [...args.map((x) => (x === "info" ? "error" : x)), "-filter_complex", mix, "-map", "0:v", "-map", "[a]", "-t", total.toFixed(2),
  "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", final], { stdio: "inherit" });
if (m.status !== 0) { console.error("ffmpeg (mix) failed"); process.exit(1); }
console.log(`${final}: voice ${voiceL.toFixed(1)} LUFS with the score ${UNDER} dB under it; final ${lufs(final).toFixed(1)} LUFS`);
