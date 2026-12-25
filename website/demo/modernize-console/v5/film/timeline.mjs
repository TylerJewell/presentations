// Lays the film out on one clock, from ../narration.json, the cut voice (../durations.json) and the recordings in
// ../capture/states. A scene lasts as long as its voice, or as long as its recording needs with its holds shortened,
// whichever is longer. Time beyond the voice goes into the pauses, so no silence runs long; the holds then fill the
// scene. ../cues.json pins parts of a recording to sentences: [first photograph, sentence, seconds after it starts].
// Writes out/timeline.json and data.js, which the film page reads.
//   node website/demo/modernize-console/v5/film/timeline.mjs [--seg=N]
// With --seg, the timeline covers that segment only, and its clock starts at the segment's first scene.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ORDER, SEG, SEGMENTS } from "./order.mjs";

const FILM = dirname(fileURLToPath(import.meta.url));
const ROOT = join(FILM, "..");
mkdirSync(join(FILM, "out"), { recursive: true });
const json = (...p) => JSON.parse(readFileSync(join(...p), "utf8"));
const lines = json(ROOT, "narration.json"), clips = json(ROOT, "durations.json"), cues = json(ROOT, "cues.json");
const FPS = 30, LEAD = 0.35, PAUSE = 0.8, TAIL = 1.2;
// The longest a pause grows, and the share of a recording's holds a scene must keep.
const STRETCH = 2.2, HOLDS = 0.45;
const ZOOM = 6.2; // seconds the close view takes, from the dissolve in to the end of the scene
// Scene 45 opens on the platform drawing and then shows the Ship station; scene 49 is the web app, 51 the field of ideas.
const RECORDING = { 45: "45s", 49: "webapp", 51: "bulbs" };
const old = json(ROOT, "..", "v3", "capture", "states.json");

const segs = [], sentences = [], recs = [];
let at = 0;
ORDER.forEach((id, k) => {
  const texts = lines[id].split(/(?<=[.!?])\s+/);
  const spoken = texts.map((_, i) => clips[`${id}.${i + 1}`].seconds);
  const voice = LEAD + spoken.reduce((a, b) => a + b, 0) + PAUSE * (texts.length - 1) + TAIL;
  const name = RECORDING[id] ?? id;
  const file = join(ROOT, "capture", "states", `${name}.json`);
  const rec = existsSync(file) ? json(file) : name === "webapp" ? { seq: old[name].seq.slice(old[name].seq.findIndex((f) => f.mark === "load")), zoom: null }
    : name === "bulbs" ? { seq: old[name].seq, zoom: null } : null;
  const moving = rec ? rec.seq.length / FPS : 0, held = rec ? rec.seq.reduce((n, f) => n + (f.hold ?? 0), 0) : 0;
  // A row that spans the screen, as on 23, is no closer gone into.
  // A close view that would enlarge by less than 1.3 times is left out: from a 1024 px window the whole screen already reads.
  const near = (b) => Math.min(1.8, 1920 / (b.w + 80), 1080 / (b.h + 80)) < 1.3;
  const zoom = id === "23" || !rec?.zoom || near(rec.zoom) ? null : rec.zoom, close = zoom ? ZOOM : 0.4;
  const least = !rec || name === "bulbs" || cues[name] || id === "45" ? 0 : moving + HOLDS * held + close;
  const full = !rec || id === "45" ? 0 : moving + held + close;
  let len = Math.max(voice, least, Math.min(full, voice + 0.9 * texts.length));
  if (id === "45") len = voice + 2.6;
  if (id === "51") len = Math.max(len, 11);
  len = +len.toFixed(3);
  const extra = len - voice, slots = texts.length - 1;
  const wider = id === "45" || !slots ? 0 : Math.min((extra * 0.75) / slots, STRETCH);
  const rest = extra - wider * slots;
  const later = id === "45" || id === "51" ? 0 : Math.min(Math.max(rest * 0.5, rest - 1.8), 3);
  let t = at + LEAD + later;
  const first = sentences.length;
  texts.forEach((text, i) => {
    sentences.push({ id: `${id}.${i + 1}`, scene: id, text, from: +t.toFixed(3), to: +(t + spoken[i]).toFixed(3), file: clips[`${id}.${i + 1}`].file });
    t += spoken[i] + PAUSE + wider;
  });
  segs.push({ k, id, start: +at.toFixed(3), len, clipAt: +(at + LEAD + later).toFixed(3), file: null });

  const moment = (sid, dt) => sentences.slice(first).find((s) => s.id === sid).from + dt;
  if (rec && name === "bulbs") recs.push({ name, full: true, start: +(at + 0.1).toFixed(3), frames: rec.seq.map((f, n) => [n, +(at + 0.1 + n / FPS).toFixed(3)]), seq: rec.seq, zoom: null });
  else if (rec && cues[name]) {
    const pins = cues[name].map(([n, sid, dt]) => [n, Math.max(at, moment(sid, dt))]);
    let u = at;
    const frames = rec.seq.map((f, n) => { const pin = pins.find((p) => p[0] === n); if (pin) u = Math.max(u, pin[1]); const on = u; u += 1 / FPS; return [n, +on.toFixed(3)]; });
    recs.push({ name, start: +at.toFixed(3), frames, seq: rec.seq, zoom: null });
  } else if (rec) {
    // The Ship screen comes on once the platform drawing has lit its last check.
    const start = id === "45" ? sentences.at(-1).to + 0.4 : at;
    const end = at + len - (zoom ? ZOOM : 0);
    const grow = held ? Math.max(0.2, (end - start - moving - 0.15) / held) : 1;
    let u = start + 0.1;
    const frames = rec.seq.map((f, n) => { const on = u; u += 1 / FPS + (f.hold ?? 0) * grow; return [n, +on.toFixed(3)]; });
    // The tour of the finished system comes before the station bar and the hand-off strip, so its screens fill the frame.
    const tour = /^D\d/.test(id) || id === "26" || id === "27";
    recs.push({ name, ...(tour ? { full: true } : {}), start: +start.toFixed(3), frames, seq: rec.seq, zoom: zoom && { box: zoom, in: +(at + len - ZOOM + 0.2).toFixed(3), out: +(at + len - 1.3).toFixed(3) } });
  }
  at += len;
});
// A station shot shows photographs taken at its own size (../capture/native), placed pixel for pixel; one is used only
// when its recording matches the one the film is timed on, photograph for photograph.
const unsharp = [];
for (const r of recs) {
  if (r.full) continue;
  const file = join(ROOT, "capture", "states-native", `${r.name}.json`);
  const nat = existsSync(file) ? json(file) : null;
  const same = nat && nat.seq.length === r.seq.length && (!r.zoom || existsSync(join(ROOT, "capture", "native", r.name, "zoom.png")));
  if (same) r.native = true; else unsharp.push(r.name);
}
if (unsharp.length) console.error(`station recordings without native photographs: ${unsharp.join(", ")}`);
// The film fades in at its first scene and out at its last; a segment joins the next with no fade.
for (const s of segs) Object.assign(s, { fadeIn: s.id === "1" ? 0.35 : 0, fadeOut: s.id === "51" ? 0.35 : 0, t0: s.start, t1: s.start + s.len, anim: s.len });
const total = +at.toFixed(3);
writeFileSync(join(FILM, "out", "timeline.json"), JSON.stringify({ total, segs, sentences }, null, 1));
writeFileSync(join(FILM, "data.js"), "/* Generated by timeline.mjs. */\n" + `window.FILMDATA = ${JSON.stringify({ total, scenes: segs, sentences, recs, seg: SEG, all: SEGMENTS.flat() })};\n`);
const missing = ORDER.filter((id) => !["1", "2", "3", "4", "5", "22", "44", "50", "D0", "M2", "M3", "M4", "M5"].includes(id) && !recs.some((r) => r.name === (RECORDING[id] ?? id)));
const gaps = sentences.slice(1).map((s, i) => [s.from - sentences[i].to, sentences[i].id]).sort((a, b) => b[0] - a[0]);
console.log(`longest silences: ${gaps.slice(0, 5).map(([g, id]) => `${g.toFixed(1)} s after ${id}`).join(", ")}`);
console.log(`${segs.length} scenes, ${total.toFixed(1)} s (${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, "0")}); ${recs.length} recordings${missing.length ? `; missing: ${missing.join(" ")}` : ""}`);
