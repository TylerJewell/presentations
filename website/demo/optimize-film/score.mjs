// The score and designed sounds of the Akka Optimize commercial. Every time is a time on the slide's own clock,
// the clock slides/every-ai-dollar.js uses for the picture's events; `at` and `film` map it into the film.
// Returns the spans of film time in which every sound is silent. The instruments are the every-idea film's
// (../every-idea/film/synth.js), and the key is D major, as in that film.
export function score({ film, total, sounds, at, many, N, rnd }) {
  const B3 = 246.94;

  /* ---------- the score: one chord for each headline ---------- */
  const CHORDS = [
    { t: 0.3, f: [N.D2, N.A2, N.E3, N.A3], g: 0.045, attack: 3 },                    // the bill: open, unresolved
    { t: 5.8, f: [N.B1, N.Fs2, N.D3, N.A3], g: 0.045 },                              // one total from each vendor: the relative minor
    { t: 12.9, f: [N.G1, N.D2, N.B2, N.D3, N.G3], g: 0.05 },                         // the finance officer's questions
    { t: 18.8, f: [N.A1, N.E2, N.Cs3, N.E3, N.A3], g: 0.05 },                        // the AI officer's questions: held on the fifth
    { t: 26.4, f: [N.D2, N.A2, N.D3, N.Fs3, N.A3, N.E4], g: 0.055 },                 // the promise: home, with the major third
    { t: 33.0, f: [N.E2, N.B2, N.E3, N.G3], g: 0.05, attack: 2 },                    // the gateway opens: a new place, E minor
    { t: 40.3, f: [N.G1, N.D2, N.B2, N.D3, N.G3], g: 0.05 },                         // the token
    { t: 51.0, f: [N.A1, N.E2, N.Cs3, N.E3, N.A3], g: 0.05 },                        // the gateway records it
    { t: 55.8, f: [N.D2, N.A2, N.Fs3, N.A3], g: 0.05 },                              // its price: home
    { t: 58.9, f: [N.B1, N.Fs2, N.D3, N.Fs3, N.A3], g: 0.045 },                      // every week
    { t: 66.0, f: [N.G1, N.D2, N.B2, N.D3, N.G3], g: 0.055 },                        // tokenomics
    { t: 74.9, f: [N.A1, N.E2, N.D3, N.E3, N.A3], g: 0.05 },                         // the budget: suspended
    { t: 80.0, f: [N.D2, N.A2, N.D3, N.Fs3, N.A3], g: 0.055 },                       // where every dollar goes: home
    { t: 88.0, f: [N.E2, N.B2, N.E3, N.G3], g: 0.05 },                               // the models
    { t: 98.0, f: [N.G1, N.D2, N.B2, N.D3, N.G3], g: 0.05 },                         // the rule, tried on last week
    { t: 107.9, f: [N.B1, N.Fs2, N.D3, N.Fs3, N.A3], g: 0.045 },                     // recorded questions teach a model
    { t: 120.9, f: [N.A1, N.E2, N.Cs3, N.E3, N.A3], g: 0.05 },                       // the quality bar
    { t: 127.0, f: [N.D2, N.A2, N.D3, N.Fs3, N.A3, N.D4], g: 0.06 },                 // a model you own: home
    { t: 134.0, f: [N.G1, N.D2, N.B2, N.D3], g: 0.05 },                              // five percent
    { t: 139.0, f: [N.A1, N.E2, N.D3, N.E3, N.A3], g: 0.05 },                        // the limits: suspended
    { t: 147.6, f: [N.B1, N.Fs2, N.D3, N.A3], g: 0.045 },                            // back to the proven model
    { t: 152.0, f: [N.D2, N.A2, N.Fs3, N.A3, N.D4], g: 0.055 },                      // the best model for each task: home
    { t: 159.1, f: [N.G1, N.D2, N.B2, N.D3, N.G3], g: 0.055 },                       // under half a cent
    { t: 162.0, f: [N.B1, N.Fs2, N.D3, N.Fs3, N.A3], g: 0.045 },                     // the ledger
    { t: 169.0, f: [N.A1, N.E2, N.Cs3, N.E3, N.A3], g: 0.05 },                       // accuracy and speed
    { t: 174.9, f: [N.D2, N.A2, N.D3, N.Fs3, N.A3], g: 0.055 },                      // cost falls: home
    { t: 178.5, f: [N.G1, N.D2, N.B2, N.D3, N.G3], g: 0.05 },                        // the next model
    { t: 184.0, f: [N.A1, N.E2, N.Cs3, N.E3, N.A3], g: 0.055 },                      // every system: held on the fifth
    { t: 188.5, f: [N.D2, N.A2, N.D3, N.Fs3, N.A3, N.D4, N.Fs4], g: 0.075, attack: 0.5, release: 4.5 },   // full control: the full chord
  ];
  CHORDS.forEach((c, i) => {
    const end = i + 1 < CHORDS.length ? film(CHORDS[i + 1].t) : total - 4.5;
    sounds.push({ type: "pad", t: film(c.t), to: end, f: c.f, g: c.g, attack: c.attack ?? 1.4, release: c.release ?? 2.2 });
  });
  // The pulse plays the upper notes of the chord in force, three to a second, from the promise on. It thins to
  // every other note while the camera is at the gateway, and stops for the film's silence.
  for (let t = film(26.6), i = 0; t < total - 9; t += 1 / 3, i++) {
    if (t > film(188.0) && t < film(188.5)) continue;
    if (t > film(33.0) && t < film(184.0) && i % 2) continue;
    const chord = [...CHORDS].reverse().find((c) => film(c.t) <= t).f.slice(-3);
    sounds.push({ type: "pluck", t, f: chord[i % 3] * 2, g: t >= film(188.5) ? 0.034 : 0.024, pan: i % 2 ? 0.3 : -0.3 });
  }

  /* ---------- the bill ---------- */
  at(0.6, "bell", { f: N.A5, g: 0.08, dur: 3.2 });
  at(0.5, "sweep", { to: 5.0, f0: 240, f1: 1200, g: 0.025 });
  many(6, (j) => at(1.0 + 0.25 * j, "tick", { g: 0.04, pan: [0, 0.4, -0.6, -0.5, -0.2, 0.6][j] }));
  // Three totals count up, and each lands on a note that leaves the chord open.
  at(6.1, "gliss", { to: 9.6, f0: 220, f1: 440, g: 0.018 });
  [N.D4, N.E4, N.A4].forEach((f, i) => at(9.5 + 0.3 * i, "mallet", { f, g: 0.085, pan: -0.5 + 0.5 * i }));
  // The two officers' questions: a held tone, and a note for each line.
  at(12.9, "tone", { to: 17.0, f: [B3, N.E4], g: 0.02 });
  [[12.9, N.E4], [14.8, N.A4]].forEach(([t, f]) => at(t, "mallet", { f, g: 0.08 }));
  at(18.8, "tone", { to: 25.4, f: [N.A3, N.E4], g: 0.02 });
  [[18.8, N.Fs4], [21.6, N.B4]].forEach(([t, f]) => at(t, "mallet", { f, g: 0.08 }));
  // The promise: two notes, the fifth and the home note. They return under the mark with a third.
  at(26.4, "bell", { f: N.A4, g: 0.12 });
  at(26.65, "bell", { f: N.D5, g: 0.13, dur: 3.4 });

  /* ---------- where every dollar goes: the gateway opens, and one request is followed ---------- */
  at(30.5, "sweep", { to: 35.5, f0: 1200, f1: 260, g: 0.03 });
  at(32.6, "sub", { f0: 82, f1: 55, dur: 1.2, g: 0.16 });
  at(32.6, "sweep", { to: 34.6, f0: 600, f1: 5200, g: 0.035, spread: true });
  at(32.6, "tone", { to: 35.0, f: [N.E4, N.B4], g: 0.026 });
  at(35.4, "bell", { f: N.A5, g: 0.06, pan: -0.5 });
  at(36.6, "tick", { g: 0.035, f: 2400, pan: -0.4 });
  // What the model reads and what it writes.
  at(42.97, "gliss", { to: 44.6, f0: 300, f1: 600, g: 0.02 });
  at(44.6, "tick", { g: 0.04, f: 3000, pan: -0.3 });
  at(46.85, "tick", { g: 0.04, f: 3600, pan: -0.3 });
  // The request passes the gateway, leaves its record, and takes its price.
  at(53.1, "bell", { f: N.D5, g: 0.07 });
  at(54.06, "tick", { g: 0.05, f: 2200 });
  at(55.8, "confirm", {});
  at(55.9, "bell", { f: N.Fs5, g: 0.08, dur: 2.4 });
  // The same question, all week: the picture draws back, and the records gather.
  at(58.4, "sweep", { to: 60.4, f0: 1500, f1: 500, g: 0.025 });
  many(23, (i) => at(59.0 + (6.0 * i) / 23, "blip", { f: 900 * Math.pow(2, i / 23), g: 0.016, dur: 0.05, pan: -0.25 }));
  at(62.6, "tick", { g: 0.04, f: 2600, pan: 0.2 });
  at(63.2, "bell", { f: N.A4, g: 0.06, pan: 0.2 });
  // Tokenomics: the total, and a note of the home chord for each of the four divisions.
  at(65.3, "sweep", { to: 66.8, f0: 700, f1: 2400, g: 0.022, spread: true });
  at(67.6, "bell", { f: N.D5, g: 0.08, pan: -0.5 });
  [N.D4, N.Fs4, N.A4, N.D5].forEach((f, i) => { const t = [69.27, 70.12, 71.35, 72.46][i]; at(t, "mallet", { f, g: 0.08, pan: 0.3 });
    many(3, (j) => at(t + 0.12 + 0.14 * j, "tick", { g: 0.022, f: 4200, pan: 0.2 + 0.2 * j })); });
  // The budget: the month so far, the projection, and the projection passing the budget.
  at(75.2, "gliss", { to: 76.8, f0: 220, f1: 330, g: 0.02 });
  at(77.0, "gliss", { to: 78.3, f0: 330, f1: 520, g: 0.022 });
  at(78.3, "blip", { f: 300, f1: 220, g: 0.05, dur: 0.22, pan: 0.4 });
  // Three kinds of avoidable spending: three falling notes.
  [N.E4, N.D4, B3].forEach((f, k) => at([82.48, 83.78, 84.64][k], "mallet", { f, g: 0.075, pan: -0.5 + 0.5 * k }));

  /* ---------- the right model for each job ---------- */
  at(87.5, "sweep", { to: 88.6, f0: 700, f1: 2400, g: 0.02, spread: true });
  // Three models, each cheaper than the last: three falling notes.
  [N.A4, N.Fs4, N.D4].forEach((f, k) => at(88.6 + 0.9 * k, "mallet", { f, g: 0.075, pan: 0.5 }));
  at(94.0, "gliss", { to: 95.2, f0: 440, f1: 880, g: 0.02 });
  at(95.2, "bell", { f: N.A5, g: 0.045, pan: 0.5 });
  // The draft rule, last week replayed through it, and the count.
  at(97.93, "tick", { g: 0.04, f: 2600 });
  many(14, (i) => at(101.95 + 0.15 * i, "blip", { f: 1400 * Math.pow(2, -i / 14), g: 0.016, dur: 0.05, pan: 0.05 * i }));
  at(104.07, "confirm", {});

  /* ---------- a model you own ---------- */
  // The records leave the gateway and gather where the model will stand.
  many(24, (i) => at(108.2 + (3.2 * i) / 24, "blip", { f: 700 * Math.pow(2, i / 24), g: 0.018, dur: 0.05, pan: -0.2 + (0.7 * i) / 24 }));
  at(111.6, "bell", { f: N.D5, g: 0.06, pan: 0.5 });
  // The teacher's answers, and a rising note for each evaluation passed.
  at(114.37, "tone", { to: 116.2, f: [N.D4, N.A4], g: 0.02 });
  [N.D5, N.E5, N.Fs5, N.A5, N.D6].forEach((f, i) => at(116.19 + 0.64 * i, "blip", { f, g: 0.03, dur: 0.08, pan: 0.45 }));
  // The quality bar, the first version under it, and the second that clears it.
  at(121.0, "tick", { g: 0.035, f: 2000, pan: 0.5 });
  at(121.6, "mallet", { f: N.A4, g: 0.07, pan: 0.5 });
  at(122.2, "blip", { f: 330, f1: 300, g: 0.035, dur: 0.14, pan: 0.5 });
  at(122.6, "gliss", { to: 124.0, f0: 440, f1: 660, g: 0.018 });
  at(124.0, "confirm", {});
  // The model takes its place: the promise's two notes, and the third that completes them.
  at(127.2, "bell", { f: N.A4, g: 0.1, pan: 0.4 });
  at(127.45, "bell", { f: N.D5, g: 0.1, pan: 0.4 });
  at(127.7, "bell", { f: N.Fs5, g: 0.12, dur: 4, pan: 0.4 });
  at(129.3, "tick", { g: 0.035, f: 3000, pan: 0.5 });

  /* ---------- tried safely ---------- */
  at(134.6, "tick", { g: 0.035, f: 2400 });
  at(134.8, "gliss", { to: 135.8, f0: 330, f1: 660, g: 0.02 });
  at(135.8, "bell", { f: N.E5, g: 0.055 });
  [[141.28, N.E4], [142.24, N.A4]].forEach(([t, f]) => at(t, "mallet", { f, g: 0.075 }));
  // A second use case crosses its limit, and its work returns.
  at(145.7, "tick", { g: 0.035, f: 2000, pan: -0.3 });
  at(147.3, "blip", { f: 300, f1: 220, g: 0.06, dur: 0.25 });
  at(147.9, "gliss", { to: 148.7, f0: 660, f1: 330, g: 0.02 });
  at(148.9, "bell", { f: N.B4, g: 0.05 });
  // A person approves, and the share steps up to all of it.
  at(151.86, "tick", { g: 0.035, f: 2200 });
  at(152.58, "confirm", {});
  [N.Fs5, N.A5, N.D6].forEach((f, k) => at([152.93, 153.72, 154.69][k], "bell", { f, g: 0.06 }));

  /* ---------- was it worth it ---------- */
  at(159.0, "gliss", { to: 160.0, f0: 660, f1: 330, g: 0.02 });
  at(160.0, "confirm", {});
  at(160.1, "bell", { f: N.D6, g: 0.05, dur: 2 });
  at(163.0, "stamp", { g: 0.08 });
  at(165.4, "tick", { g: 0.035, f: 1800 });
  // The same evaluations pass, before and after: two runs of quiet notes. Then the two times to answer.
  many(19, (i) => { at(169.25 + 0.05 * i, "blip", { f: 1200 * Math.pow(2, i / 38), g: 0.014, dur: 0.04, pan: -0.5 + 0.02 * i }); at(170.29 + 0.05 * i, "blip", { f: 1200 * Math.pow(2, i / 38), g: 0.014, dur: 0.04, pan: -0.5 + 0.02 * i }); });
  at(171.93, "gliss", { to: 172.6, f0: 220, f1: 330, g: 0.02 });
  at(172.41, "gliss", { to: 172.7, f0: 660, f1: 880, g: 0.02 });
  at(173.0, "bell", { f: N.A5, g: 0.05, pan: 0.4 });
  // The projection falls back inside the budget.
  at(175.6, "gliss", { to: 177.0, f0: 520, f1: 330, g: 0.022 });
  at(177.0, "confirm", {});
  at(177.1, "bell", { f: N.D5, g: 0.07 });

  /* ---------- the close ---------- */
  // The new model's answers are recorded, and travel out to the next version.
  many(10, (i) => at(179.2 + 0.2 * i, "blip", { f: 900 * Math.pow(2, i / 20), g: 0.016, dur: 0.05, pan: -0.25 }));
  many(10, (i) => at(181.0 + 0.2 * i, "blip", { f: 1000 * Math.pow(2, i / 10), g: 0.016, dur: 0.05, pan: -0.2 + 0.07 * i }));
  at(183.2, "bell", { f: N.A5, g: 0.045, pan: 0.5 });
  // The band closes and the camera rises: air falling, then rising, and bright air as the wave crosses the plain.
  at(183.7, "sweep", { to: 185.3, f0: 4200, f1: 700, g: 0.03, spread: true });
  at(183.6, "sweep", { to: 188.4, f0: 240, f1: 1500, g: 0.03 });
  at(184.8, "sweep", { to: 187.8, f0: 1500, f1: 8000, g: 0.045, spread: true });
  many(6, (j) => { at(185.4 + 0.25 * j, "tick", { g: 0.03, pan: [0, 0.4, -0.6, -0.5, -0.2, 0.6][j] }); at(186.5 + 0.3 * j, "bell", { f: [N.D5, N.Fs5, N.A5, N.D6, N.A5, N.Fs5][j], g: 0.045, pan: [0, 0.4, -0.6, -0.5, -0.2, 0.6][j] }); });
  // A beat of silence, then the full chord: low weight, bright air and a scatter of notes.
  const dips = [[film(188.05), film(188.5)]];
  at(188.5, "sub", { f0: 82, f1: 36.7, dur: 1.6, g: 0.2 });
  at(188.5, "sweep", { to: 191.2, f0: 1500, f1: 9000, g: 0.04, spread: true });
  many(40, () => at(188.6 + 2.8 * Math.pow(rnd(), 0.8), "bell", { f: [N.D5, N.Fs5, N.A5, N.D6][Math.floor(rnd() * 4)] * 2, g: 0.011, pan: rnd() * 1.8 - 0.9, dur: 0.9 }));
  // The mark: the promise's two notes and the third that completes them. One more note for the ask.
  at(193.3, "bell", { f: N.A4, g: 0.11 });
  at(193.46, "bell", { f: N.D5, g: 0.12 });
  at(193.62, "bell", { f: N.Fs5, g: 0.14, dur: 4.5 });
  at(193.3, "sub", { f0: N.D2, f1: N.D2, dur: 2.5, g: 0.11 });
  at(196.4, "bell", { f: N.A5, g: 0.06, dur: 3.5 });
  return dips;
}
