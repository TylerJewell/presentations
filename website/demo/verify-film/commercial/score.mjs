// The score and designed sounds of the Akka Verify commercial, made the way the Optimize commercial's are
// (../../optimize-film/score.mjs): the every-idea film's instruments (../../every-idea/film/synth.js), D major, one
// chord for each beat, a pulse from the promise on, and a short silence before the closing line.
// Every time is a time on the slide's own clock, read from the beat starts in slides/every-ai-control.js, so a sound
// stays on its event when the beats are re-timed. `at` and `film` map slide time into the film.
// Returns the spans of film time in which every sound is silent.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("./slides/every-ai-control.js", import.meta.url), "utf8");
const B = Function(`return ${/const B = (\{[\s\S]*?\});/.exec(src)[1]}`)();

export function score({ film, total, sounds, at, many, N, rnd }) {
  const B3 = 246.94;
  const b = (id, dt = 0) => B[id] + dt;

  /* ---------- the score: one chord for each beat ---------- */
  const OPEN = [N.D2, N.A2, N.E3, N.A3], REL = [N.B1, N.Fs2, N.D3, N.A3], IV = [N.G1, N.D2, N.B2, N.D3, N.G3],
    V = [N.A1, N.E2, N.Cs3, N.E3, N.A3], I = [N.D2, N.A2, N.D3, N.Fs3, N.A3], II = [N.E2, N.B2, N.E3, N.G3],
    SUS = [N.A1, N.E2, N.D3, N.E3, N.A3], HOME = [N.D2, N.A2, N.D3, N.Fs3, N.A3, N.D4];
  const CHORDS = [
    ["1.1", OPEN, 0.045, 3],      // the risk every system carries: open, unresolved
    ["1.2", REL, 0.045],          // the committee's schedule: the relative minor
    ["1.3", IV, 0.05],            // the week's new issues
    ["1.4", [N.D2, N.A2, N.D3, N.Fs3, N.A3, N.E4], 0.055],   // the promise: home, with the ninth
    ["2.1", II, 0.05, 2],         // the camera arrives at one system: a new place, E minor
    ["2.2", IV, 0.05], ["2.3", I, 0.05],
    ["3.1", REL, 0.045], ["3.2", IV, 0.05], ["3.3", V, 0.05], ["3.4", II, 0.05], ["3.5", SUS, 0.05], ["3.6", I, 0.055],
    ["4.1", REL, 0.045], ["4.2", IV, 0.05], ["4.3", II, 0.05], ["4.4", SUS, 0.05], ["4.5", I, 0.055],
    ["5.1", HOME, 0.06],          // the controls in force: home
    ["5.2", IV, 0.05], ["5.3", REL, 0.045], ["5.4", IV, 0.05], ["5.5", SUS, 0.05], ["5.6", I, 0.055],
    ["5.7", II, 0.05], ["5.8", IV, 0.05], ["5.9", V, 0.05],
    ["6.1", I, 0.055], ["6.2", REL, 0.045], ["6.3", IV, 0.05], ["6.4", V, 0.05],
    ["7.1", II, 0.05, 2], ["7.2", IV, 0.05], ["7.3", SUS, 0.05],
    ["8.1", V, 0.055],            // every system: held on the fifth
    ["8.2", [N.D2, N.A2, N.D3, N.Fs3, N.A3, N.D4, N.Fs4], 0.075, 0.5, 4.5],   // continuous governance: the full chord
  ].map(([id, f, g, attack, release]) => ({ t: b(id, 0.3), f, g, attack, release }));
  CHORDS.forEach((c, i) => {
    const end = i + 1 < CHORDS.length ? film(CHORDS[i + 1].t) : total - 4.5;
    sounds.push({ type: "pad", t: film(c.t), to: end, f: c.f, g: c.g, attack: c.attack ?? 1.4, release: c.release ?? 2.2 });
  });
  // The pulse plays the upper notes of the chord in force, three to a second, from the promise on. It thins to every
  // other note while the camera is down at the lending system, and grows with the full chord.
  const full = film(b("8.2", 0.3));
  for (let t = film(b("1.4", 0.5)), i = 0; t < total - 9; t += 1 / 3, i++) {
    if (t > film(b("2.1")) && t < film(b("8.1")) && i % 2) continue;
    const chord = [...CHORDS].reverse().find((c) => film(c.t) <= t).f.slice(-3);
    sounds.push({ type: "pluck", t, f: chord[i % 3] * 2, g: t >= full ? 0.034 : 0.024, pan: i % 2 ? 0.3 : -0.3 });
  }

  /* ---------- part 1: the plain, the committee, the promise ---------- */
  at(0.6, "bell", { f: N.A5, g: 0.08, dur: 3.2 });
  at(0.5, "sweep", { to: 5.0, f0: 240, f1: 1200, g: 0.025 });
  many(6, (j) => at(1.0 + 0.25 * j, "tick", { g: 0.04, pan: [0, 0.4, -0.6, -0.5, -0.2, 0.6][j] }));
  // The committee's schedule draws across the foot of the frame.
  at(b("1.2", 0.4), "gliss", { to: b("1.2", 2.4), f0: 220, f1: 330, g: 0.018 });
  at(b("1.2", 2.4), "mallet", { f: N.D4, g: 0.07, pan: -0.4 });
  // New issues arrive at the systems, and the board's question.
  many(9, (i) => at(b("1.3", 0.9 + 0.42 * i), "blip", { f: 1200 * Math.pow(2, (i % 3) / 12), g: 0.014, dur: 0.05, pan: -0.6 + 0.15 * i }));
  at(b("1.3", 4.7), "tone", { to: b("1.4", -0.4), f: [B3, N.E4], g: 0.02 });
  at(b("1.3", 4.7), "mallet", { f: N.E4, g: 0.08 });
  // The promise: two notes, the fifth and the home note, then a note for each line as it rises.
  at(b("1.4", 0.3), "bell", { f: N.A4, g: 0.12 });
  at(b("1.4", 0.55), "bell", { f: N.D5, g: 0.13, dur: 3.4 });
  [[4.5, N.Fs4], [7.3, N.A4], [10.3, N.D5]].forEach(([dt, f]) => at(b("1.4", dt), "mallet", { f, g: 0.07 }));
  // The camera comes down to the lending system.
  at(b("2.1", -3.0), "sweep", { to: b("2.1", 1.5), f0: 1200, f1: 260, g: 0.03 });
  at(b("2.1", 1.2), "sub", { f0: 82, f1: 55, dur: 1.2, g: 0.14 });

  /* ---------- part 2: the risks and the sheet ---------- */
  [0, 1].forEach((k) => at(b("2.1", 0.8 + 1.6 * k), "gliss", { to: b("2.1", 2.4 + 1.6 * k), f0: 300, f1: 600, g: 0.016 }));
  many(5, (i) => at(b("2.1", 3.2 + 0.8 * i), "tick", { g: 0.04, f: 2600, pan: 0.2 + 0.1 * i }));
  at(b("2.2", 0.1), "sweep", { to: b("2.2", 1.1), f0: 700, f1: 2400, g: 0.02, spread: true });
  const NAMED = [2.4, 5.2, 6.9];
  [N.D4, N.Fs4, N.A4].forEach((f, k) => at(b("2.2", NAMED[k]), "mallet", { f, g: 0.08, pan: -0.3 + 0.3 * k }));
  at(b("2.2", NAMED[0] + 0.1), "gliss", { to: b("2.2", NAMED[0] + 1.7), f0: 220, f1: 440, g: 0.018 });
  [2, 1, 0, 1, 1].forEach((from, i) => at(b("2.2", NAMED[from] + 1.0 + 0.25 * i), "tick", { g: 0.03, f: 3000, pan: 0.3 }));
  [N.D5, N.E5, N.Fs5, N.A5, N.D6].forEach((f, i) => at(b("2.3", 0.3 + 0.4 * i), "blip", { f, g: 0.03, dur: 0.08, pan: 0.3 }));
  at(b("2.3", 2.4), "confirm", {});

  /* ---------- part 3: five kinds of control ---------- */
  [N.D4, N.E4, N.Fs4, N.A4, N.B4].forEach((f, i) => at(b("3.1", 0.2 + 0.45 * i), "mallet", { f, g: 0.075, pan: -0.4 + 0.2 * i }));
  // The guardrail: a light passes, and a red one is stopped.
  at(b("3.2", 0.8), "gliss", { to: b("3.2", 2.6), f0: 440, f1: 660, g: 0.014 });
  at(b("3.2", 3.8), "blip", { f: 300, f1: 220, g: 0.06, dur: 0.22, pan: -0.4 });
  // The sanitizer: the personal detail goes out, and two details pass.
  at(b("3.3", 0.8), "gliss", { to: b("3.3", 4.2), f0: 440, f1: 520, g: 0.012 });
  at(b("3.3", 2.5), "blip", { f: 330, f1: 260, g: 0.045, dur: 0.16, pan: -0.4 });
  // The evaluation: the needle swings, and the decline passes.
  at(b("3.4", 2.0), "gliss", { to: b("3.4", 3.6), f0: 330, f1: 660, g: 0.018 });
  at(b("3.4", 3.6), "confirm", {});
  // The testing gate: three tests pass, the arm lifts, and the release goes through.
  many(3, (j) => at(b("3.5", 1.6 + 0.6 * j), "tick", { g: 0.045, f: 2600, pan: -0.4 }));
  at(b("3.5", 3.4), "gliss", { to: b("3.5", 4.2), f0: 440, f1: 880, g: 0.02 });
  at(b("3.5", 4.2), "confirm", {});
  // Human oversight: the loan waits, the person approves, and it goes on.
  at(b("3.6", 1.8), "tone", { to: b("3.6", 3.2), f: [N.A3, N.E4], g: 0.018 });
  at(b("3.6", 3.4), "confirm", {});
  at(b("3.6", 3.8), "bell", { f: N.D5, g: 0.06, pan: -0.4 });

  /* ---------- part 4: described, created, tested, handed over ---------- */
  at(b("4.1", 0.3), "sweep", { to: b("4.1", 1.0), f0: 600, f1: 1800, g: 0.018, spread: true });
  many(12, (i) => at(b("4.1", 1.0 + 0.5 * i), "tick", { g: 0.014, f: 4200, pan: 0.1 * (i % 3) }));
  at(b("4.1", 4.2), "bell", { f: N.A4, g: 0.06 });
  at(b("4.2", 0.2), "sweep", { to: b("4.2", 1.0), f0: 700, f1: 2400, g: 0.02, spread: true });
  many(5, (i) => many(3, (k) => at(b("4.2", 1.3 + (i ? 2.0 + 0.5 * i : 0) + 0.9 * k), "blip", { f: [N.D5, N.E5, N.Fs5][k], g: 0.022, dur: 0.06, pan: 0.3 })));
  // Staging: the release waits at the gate while each attack is turned away.
  at(b("4.3", 0.2), "sweep", { to: b("4.3", 2.0), f0: 260, f1: 900, g: 0.02 });
  many(4, (k) => { at(b("4.3", 2.2 + 1.2 * k), "blip", { f: 320, f1: 240, g: 0.04, dur: 0.16, pan: 0.3 }); at(b("4.3", 2.5 + 1.2 * k), "tick", { g: 0.04, f: 2400 }); });
  at(b("4.4", 1.6), "gliss", { to: b("4.4", 2.3), f0: 440, f1: 880, g: 0.02 });
  at(b("4.4", 2.4), "confirm", {});
  at(b("4.4", 3.4), "bell", { f: N.Fs5, g: 0.06 });
  many(5, (i) => at(b("4.5", 1.2 + 0.3 * i), "blip", { f: 900 * Math.pow(2, i / 10), g: 0.02, dur: 0.06, pan: 0.5 }));
  at(b("4.5", 2.9), "confirm", { pan: 0.45 });

  /* ---------- part 5: in force in production ---------- */
  at(b("5.1", -1.2), "sweep", { to: b("5.1", 1.0), f0: 300, f1: 1400, g: 0.025 });
  at(b("5.1", 0.3), "bell", { f: N.D5, g: 0.07, pan: -0.5 });
  at(b("5.1", 0.5), "gliss", { to: b("5.1", 3.0), f0: 220, f1: 440, g: 0.016 });
  // Each mark fills yellow as the ring is drawn round to it.
  [[0.71, N.A4], [1.75, N.D5], [2.38, N.Fs5], [2.79, N.A5]].forEach(([dt, f]) => at(b("5.1", dt), "mallet", { f, g: 0.07 }));
  at(b("5.1", 2.0), "sub", { f0: 73.4, f1: 55, dur: 1.0, g: 0.1 });
  // Each party as it is named.
  [[2.3, N.D4], [3.2, N.E4], [4.6, N.Fs4], [5.4, N.A4], [6.3, N.B4], [7.2, N.D5]].forEach(([dt, f], i) => at(b("5.2", dt), "mallet", { f, g: 0.07, pan: [-0.6, -0.4, 0.4, 0.6, 0.5, -0.5][i] }));
  // A hidden instruction is stopped at the guardrail.
  at(b("5.3", 0.3), "gliss", { to: b("5.3", 2.4), f0: 600, f1: 420, g: 0.014 });
  at(b("5.3", 2.5), "blip", { f: 300, f1: 220, g: 0.06, dur: 0.22, pan: 0.3 });
  at(b("5.3", 2.6), "tick", { g: 0.04, f: 2000, pan: 0.3 });
  // Personal details go out at the sanitizer; two details reach the log.
  at(b("5.4", 0.1), "tick", { g: 0.03, f: 2600 });
  at(b("5.4", 1.75), "blip", { f: 330, f1: 260, g: 0.045, dur: 0.16 });
  [2.7, 3.38].forEach((dt) => at(b("5.4", dt), "blip", { f: N.A5, g: 0.025, dur: 0.07 }));
  // A large loan waits for the credit officer, who approves it.
  at(b("5.5", 1.3), "tone", { to: b("5.5", 3.8), f: [N.A3, N.E4], g: 0.018 });
  at(b("5.5", 3.5), "confirm", { pan: -0.4 });
  at(b("5.5", 3.9), "gliss", { to: b("5.5", 4.9), f0: 660, f1: 440, g: 0.014 });
  // Every check is recorded: one quiet note for each bar on the rail.
  many(44, (k) => at(b("5.6", 0.4 + k / 9), "blip", { f: 1400 * Math.pow(2, (k % 4) / 24), g: 0.012, dur: 0.04, pan: -0.5 + (k / 44) }));
  // The trace goes out to each party and back, and a node sets where it crosses each control.
  at(b("5.7", 0.4), "tone", { to: b("5.7", 7.9), f: [N.D4, N.A4], g: 0.014 });
  [0.081, 0.203, 0.405, 0.612].forEach((f, j) => at(b("5.7", 0.4 + 7.5 * f), "bell", { f: [N.E5, N.Fs5, N.A5, N.B4 * 2][j], g: 0.045, pan: [-0.5, -0.4, 0.4, 0.5][j] }));
  at(b("5.7", 7.9), "bell", { f: N.D5, g: 0.06 });
  // The Evidence card: each result arrives and links to the one before it.
  at(b("5.8", 0), "sweep", { to: b("5.8", 1.4), f0: 900, f1: 300, g: 0.02 });
  many(8, (r) => at(b("5.8", 2.0 + 0.3 * r), "tick", { g: 0.035, f: 3000 + 120 * r, pan: 0.3 }));
  [[1.4, N.D4], [2.2, N.Fs4], [3.2, N.A4], [4.0, N.D5]].forEach(([dt, f]) => at(b("5.9", dt), "mallet", { f, g: 0.075, pan: 0.4 }));
  at(b("5.9", 4.9), "stamp", { g: 0.08 });

  /* ---------- part 6: the AI already running ---------- */
  at(b("6.1", -1.5), "sweep", { to: b("6.2", -1.0), f0: 240, f1: 1500, g: 0.03 });
  [N.A5, N.Fs5, N.D5].forEach((f, j) => at(b("6.1", 1.4 + 0.6 * j), "bell", { f, g: 0.05, pan: -0.5 + 0.2 * j }));
  // The gateway: traffic passes, a request is stopped, and the ring turns solid.
  at(b("6.2", 1.6), "tick", { g: 0.04, f: 2400, pan: -0.3 });
  at(b("6.2", 4.4), "tick", { g: 0.035, f: 2000, pan: -0.3 });
  at(b("6.2", 5.2), "blip", { f: 300, f1: 220, g: 0.055, dur: 0.22, pan: -0.3 });
  at(b("6.2", 5.2), "gliss", { to: b("6.2", 6.0), f0: 330, f1: 660, g: 0.018 });
  at(b("6.2", 6.0), "confirm", {});
  // Agents evaluated from their logs.
  many(8, (i) => at(b("6.3", 1.6 + 0.2 * i), "blip", { f: 1000 * Math.pow(2, i / 16), g: 0.016, dur: 0.05, pan: -0.4 }));
  at(b("6.3", 3.6), "confirm", {});
  at(b("6.3", 4.4), "bell", { f: N.Fs5, g: 0.05, pan: -0.4 });
  // A guardrail added through the SDK stops a red light.
  at(b("6.4", 1.4), "gliss", { to: b("6.4", 2.4), f0: 330, f1: 660, g: 0.018 });
  at(b("6.4", 2.6), "tick", { g: 0.04, f: 2600, pan: -0.3 });
  at(b("6.4", 4.6), "blip", { f: 300, f1: 220, g: 0.055, dur: 0.22, pan: -0.3 });
  at(b("6.4", 5.2), "confirm", {});

  /* ---------- part 7: change ---------- */
  at(b("7.1", 0.4), "gliss", { to: b("7.1", 2.6), f0: 300, f1: 450, g: 0.016 });
  at(b("7.1", 2.4), "blip", { f: 660, g: 0.04, dur: 0.12, pan: 0.2 });
  at(b("7.1", 2.5), "tick", { g: 0.04, f: 2200, pan: 0.2 });
  many(5, (i) => at(b("7.2", 1.0 + 0.3 * i), "tick", { g: 0.03, f: 2800, pan: 0.4 }));
  at(b("7.2", 3.2), "tick", { g: 0.04, f: 2200, pan: 0.2 });
  [N.D5, N.E5, N.Fs5, N.A5, N.D6].forEach((f, i) => at(b("7.2", 4.0 + 0.2 * i), "blip", { f, g: 0.026, dur: 0.07, pan: 0.2 }));
  at(b("7.2", 5.2), "gliss", { to: b("7.2", 5.8), f0: 440, f1: 880, g: 0.02 });
  at(b("7.2", 5.6), "confirm", {});
  at(b("7.2", 5.7), "bell", { f: N.Fs5, g: 0.06, dur: 2.4 });
  [1.0, 2.6].forEach((dt, k) => {
    at(b("7.3", dt), "mallet", { f: [N.E4, N.A4][k], g: 0.07, pan: 0.4 + 0.2 * k });
    at(b("7.3", dt + 0.6), "tick", { g: 0.035, f: 2400, pan: 0.4 + 0.2 * k });
    at(b("7.3", dt + 0.95), "blip", { f: N.D5, g: 0.026, dur: 0.08, pan: 0.4 + 0.2 * k });
  });

  /* ---------- the close ---------- */
  // Every ring on the plain turns solid as the wave crosses it, and the camera rises.
  at(b("8.1", 0.6), "sweep", { to: b("8.1", 5.8), f0: 1500, f1: 8000, g: 0.04, spread: true });
  at(b("8.1", 3.0), "sweep", { to: b("8.2", -0.6), f0: 240, f1: 1500, g: 0.03 });
  many(6, (j) => { at(b("8.1", 1.0 + 0.6 * j), "tick", { g: 0.03, pan: [0, 0.4, -0.6, -0.5, -0.2, 0.6][j] }); at(b("8.1", 1.3 + 0.7 * j), "bell", { f: [N.D5, N.Fs5, N.A5, N.D6, N.A5, N.Fs5][j], g: 0.045, pan: [0, 0.4, -0.6, -0.5, -0.2, 0.6][j] }); });
  // The bed carries straight into the full chord: low weight, bright air and a scatter of notes. A rest before
  // this line was heard as the voice hesitating.
  const dips = [];
  at(b("8.2", 0.3), "sub", { f0: 82, f1: 36.7, dur: 1.6, g: 0.2 });
  at(b("8.2", 0.3), "sweep", { to: b("8.2", 3.0), f0: 1500, f1: 9000, g: 0.04, spread: true });
  many(40, () => at(b("8.2", 0.4) + 2.8 * Math.pow(rnd(), 0.8), "bell", { f: [N.D5, N.Fs5, N.A5, N.D6][Math.floor(rnd() * 4)] * 2, g: 0.011, pan: rnd() * 1.8 - 0.9, dur: 0.9 }));
  // The mark: the promise's two notes and the third that completes them. One more note for the ask.
  at(b("8.3", 0.2), "bell", { f: N.A4, g: 0.11 });
  at(b("8.3", 0.36), "bell", { f: N.D5, g: 0.12 });
  at(b("8.3", 0.52), "bell", { f: N.Fs5, g: 0.14, dur: 4.5 });
  at(b("8.3", 0.2), "sub", { f0: N.D2, f1: N.D2, dur: 2.5, g: 0.11 });
  at(b("8.4", 0.4), "bell", { f: N.A5, g: 0.06, dur: 3.5 });
  return dips;
}
