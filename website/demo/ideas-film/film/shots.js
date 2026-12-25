/* The Ideas film's shots, on the film's clock. Every time is given from a spoken sentence (S('3.2', 1.5) is 1.5 s
   after sentence 3.2 starts), so the picture follows the voice when a line is recorded again. Offsets inside a
   sentence come from the cut clips (every-idea/film/tools/phrases.py on audio/paced/<scene>.wav).

   camera: keys in page px ({ cx, cy, z }), joined by one smooth curve.
   layers: the captured state on screen from t, dissolving in over `fade`; a recorded interaction pins its frames
           to times.
   spots:  the subject of the sentence, outlined, with the rest stepped back. */
(function () {
  const { S, B, fit, sceneAt, D } = window.FILMKIT;
  const cam = [], layers = [], spots = [];
  const K = (t, c) => cam.push({ t, cam: c });
  const at = (cx, cy, z) => ({ cx, cy, z });
  const spot = (t0, t1, box, o = {}) => spots.push({ t0, t1, box, ...o });
  const end = (id) => S(id, 'end');

  /* Title card, then the list. */
  layers.push({ t: 0, state: 'list', fade: 0 });
  K(0, at(960, 540, 1));
  K(S('1.1', 0), at(990, 520, 1.04));

  /* 1. The list: each card one idea, its rail, and the four that need me. */
  K(S('1.2', 0.2), fit(B('list', 'rows'), 1.32, 40, -60, 20));
  spot(S('1.2', 0.3), end('1.2') + 0.2, B('list', 'rails'), { pad: 10 });
  K(S('1.3', 0.3), at(1460, 330, 1.5));
  spot(S('1.3', 0), end('1.3') + 0.6, B('list', 'needsAll'), { pad: 10 });

  /* 2. Start with an idea: the sentence typed, the lane and the limit chosen. */
  const s2 = S('2.1', 0);
  layers.push({ t: s2 - 1.2, seq: 'start', fade: 0.01, cursorWin: [[s2 - 1.2, s2 + 0.2], [S('2.2', 0.2), end('2.2') + 0.6]],
    pins: [[0, s2 - 1.2], [1, s2 - 0.45], [2, s2 + 0.15], [23, end('2.1') + 0.4], [24, S('2.2', 0.55)], [25, S('2.2', 1.0)], [26, S('2.2', 1.65)], [27, S('2.2', 2.0)], [30, S('2.2', 2.6)]] });
  K(s2 - 0.8, at(1560, 260, 1.45));
  K(s2 + 0.9, fit(B('start', 'dialog'), 1.45, 40, 0, -120));
  K(S('2.2', 0.2), fit(B('start', 'dialog'), 1.4, 40, 0, 40));
  K(S('2.2', 1.5), fit(B('start', 'laneLimit'), 1.75, 70));
  spot(s2 + 0.15, end('2.1') + 0.5, B('start', 'words'), { pad: 6 });
  spot(S('2.2', 0.1), S('2.2', 1.45), B('start', 'lane'), { pad: 6 });
  spot(S('2.2', 1.55), end('2.2') + 0.7, B('start', 'limit'), { pad: 6 });

  /* 3. Opened, the idea becomes a workspace: the card grows in place; its cost and how it advances. */
  const s3 = S('3.1', 0);
  layers.push({ t: s3 - 1.0, seq: 'opening', fade: 0.55, cursorWin: [[s3 - 0.6, s3 + 0.3]],
    pins: [[0, s3 - 1.0], [1, s3 - 0.25], [18, s3 + 1.1]] });
  layers.push({ t: end('3.1') + 0.3, state: 'ws', fade: 0.3 });
  K(s3 - 0.4, at(860, 330, 1.3));
  K(end('3.1'), at(1000, 470, 1.08));
  K(S('3.2', 0.9), fit(B('ws', 'facts'), 1.95, 60, 0, -10));
  K(end('3.2'), fit(B('ws', 'advance'), 2.0, 120, -160, 0));
  spot(S('3.2', 0), S('3.2', 1.85), B('ws', 'cost'), { pad: 8 });
  spot(S('3.2', 1.95), end('3.2') + 0.5, B('ws', 'advance'), { pad: 8 });

  /* 4. The stations, each lit as it is named; each leaves a receipt. */
  const s4 = S('4.1', 0), st = B('ws', 'stations');
  K(s4 + 1.2, at(830, 520, 1.7));
  K(s4 + 5.2, at(1080, 520, 1.72));
  K(s4 + 9.2, at(1340, 530, 1.7));
  const WORD = [2.40, 3.15, 4.10, 5.02, 5.76, 6.54, 7.30, 8.05, 8.95];
  spot(s4 + WORD[0] - 0.15, S('4.1', 'end') + 0.3, null, { path: WORD.map((w, i) => [s4 + w - 0.15, st[i]]), pad: 4, glide: 0.24 });
  K(S('4.2', 1.4), fit(B('ws', 'produced'), 1.65, 60));
  spot(S('4.2', 0.1), end('4.2') + 0.6, B('ws', 'produced'), { pad: 8 });

  /* 5. Specify, on the joint-applications idea: the specification read in place, then my approval given. */
  const s5 = S('5.1', 0), ap = s5 + 5.0;
  layers.push({ t: s5 - 0.9, seq: 'approve', fade: 0.6, cursorWin: [[ap - 0.9, ap + 0.7]],
    pins: [[0, s5 - 0.9], [1, ap - 0.9], [2, ap], [10, end('5.1') + 0.9]] });
  K(s5 + 0.3, at(980, 840, 1.0));
  spot(s5, s5 + 1.1, B('approve', 'title'), { pad: 8 });
  K(s5 + 2.4, at(960, 900, 1.04));
  spot(s5 + 1.15, s5 + 3.1, B('approve', 'summary'), { pad: 8 });
  K(s5 + 4.4, fit(B('approve', 'approval'), 1.4, 80, 0, 40));
  spot(s5 + 3.15, ap + 0.6, B('approve', 'approval'), { pad: 8 });

  /* 6. Clarify, on the broker idea: three open questions; one answered as a binding decision. */
  const s6 = S('6.1', 0), dc = s6 + 2.55;
  layers.push({ t: s6 - 0.9, seq: 'decide', fade: 0.6, cursorWin: [[dc - 0.6, s6 + 4.8]],
    pins: [[0, s6 - 0.9], [1, dc - 0.5], [2, dc], [3, dc + 0.3], [9, dc + 1.0], [10, dc + 1.3], [11, dc + 1.5], [12, dc + 1.8], [20, dc + 2.15], [21, dc + 2.3]] });
  K(s6 + 0.4, at(1000, 720, 1.05));
  spot(s6, s6 + 1.15, B('decide', 'title'), { pad: 8 });
  spot(s6 + 1.2, dc - 0.1, B('decide', 'questions'), { pad: 8 });
  K(dc + 0.6, fit(B('decide', 'q3'), 1.6, 120, 0, 120));
  spot(dc, dc + 2.2, B('decide', 'q3'), { pad: 8 });
  spot(dc + 2.35, end('6.1') + 0.9, B('decide', 'decided'), { pad: 8 });

  /* 7. Back on the notices idea, Implement, visit 2: each run recorded with its tasks, model, tokens and cost. */
  const s7 = S('7.1', 0);
  layers.push({ t: s7 - 0.9, state: 'impl2', fade: 0.6 });
  K(s7 + 0.4, at(900, 760, 1.12));
  K(s7 + 2.5, fit(B('impl2', 'run'), 1.6, 80, 0, -40));
  spot(s7 + 1.45, s7 + 3.7, B('impl2', 'run'), { pad: 8 });
  K(s7 + 3.9, fit(B('impl2', 'tasks'), 1.65, 80));
  spot(s7 + 3.75, s7 + 4.6, B('impl2', 'tasks'), { pad: 8 });
  K(end('7.1') - 0.5, fit(B('impl2', 'run'), 1.7, 80));
  spot(s7 + 4.65, end('7.1') + 0.8, B('impl2', 'run'), { pad: 8 });

  /* 8. The transcript beside the work: the failing test, and the turn that fixed it. */
  const s8 = S('8.1', 0), U = (a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.max(a.x + a.w, b.x + b.w) - Math.min(a.x, b.x), h: Math.max(a.y + a.h, b.y + b.h) - Math.min(a.y, b.y) });
  const fail = U(B('transcript', 'failTurn'), B('transcript', 'failText')), fix = U(B('transcript', 'fixText'), B('transcript', 'passed'));
  layers.push({ t: s8 - 0.9, state: 'transcript', fade: 0.6 });
  K(s8 + 0.8, fit(B('transcript', 'transcript'), 1.5, 40, -180, 0));
  spot(s8 + 0.05, s8 + 1.95, B('transcript', 'transcript'), { pad: 4, dim: 0.4 });
  K(s8 + 2.6, fit(fail, 2.0, 140, -60, 40));
  spot(s8 + 2.0, s8 + 4.2, fail, { pad: 6 });
  K(end('8.1') - 0.4, fit(fix, 1.9, 120, -60, 0));
  spot(s8 + 4.25, end('8.1') + 0.8, fix, { pad: 6, x: 1390, w: 458 });

  /* 9. Review sent the idea back; the timeline keeps both visits, and I drag back to the first plan to see why. */
  const s9 = S('9.1', 0), drag = window.IDEAS.states.drag.seq.length - 1;
  layers.push({ t: s9 - 0.9, seq: 'drag', fade: 0.6, cursorWin: [[S('9.2', -0.6), S('9.2', 2.6)]],
    pins: [[0, S('9.2', -0.6)], [1, S('9.2', 0)], [drag, S('9.2', 2.0)]] });
  K(s9 + 0.9, fit(B('ws', 'timeline'), 1.2, 30, 0, 30));
  spot(s9 + 0.1, s9 + 1.6, B('ws', 'plot'), { pad: 6 });
  K(S('9.1', 3.2), fit(B('drag', 'back'), 1.6, 200, 120, 60));
  spot(s9 + 1.65, end('9.1') + 0.3, B('drag', 'back'), { pad: 6 });
  K(S('9.2', 0.6), fit({ x: 248, y: 330, w: 1648, h: 300 }, 1.15, 20, 0, 60));
  spot(S('9.2', 0), S('9.2', 2.1), B('ws', 'plot'), { pad: 6, dim: 0.35 });
  layers.push({ t: S('9.2', 2.3), state: 'plan1', fade: 0.4 });
  K(end('9.2') + 0.1, fit(B('plan1', 'sentBack'), 1.55, 140, 0, -120));
  spot(S('9.2', 2.15), end('9.2') + 0.9, B('plan1', 'sentBack'), { pad: 8 });

  /* 10. Nothing is overwritten: the earlier visit and its failed run. */
  const s10 = S('10.1', 0);
  layers.push({ t: s10 - 0.9, state: 'impl1', fade: 0.6 });
  K(s10 + 0.6, fit({ x: 248, y: 320, w: 900, h: 320 }, 1.8, 40));
  spot(s10 - 0.1, s10 + 2.6, B('impl1', 'chips'), { pad: 8 });
  K(s10 + 3.2, fit(B('impl1', 'failedRun'), 1.5, 150, 0, -60));
  spot(s10 + 2.65, end('10.1') + 0.8, B('impl1', 'failedRun'), { pad: 8 });

  /* 11. Conform: the conditions, the two sign-offs, and mine given here. */
  const s11 = S('11.1', 0), so = S('11.2', 1.9);
  layers.push({ t: s11 - 0.9, seq: 'signoff', fade: 0.6, cursorWin: [[so - 0.9, so + 0.7]],
    pins: [[0, so - 0.9], [1, so], [9, so + 0.7], [10, so + 1.4]] });
  K(s11 + 0.9, fit(B('ws', 'exit'), 1.65, 80));
  spot(s11 + 0.1, end('11.1') + 0.3, B('ws', 'exitCounts'), { pad: 8 });
  K(S('11.2', 0.5), fit(B('ws', 'signoffs'), 1.6, 80, 0, 40));
  spot(S('11.2', 0), so - 0.45, B('ws', 'signoffs'), { pad: 8 });
  spot(so - 0.4, so + 0.05, B('ws', 'signoff1'), { pad: 8, fin: 0.2, fout: 0.2 });
  K(so + 1.0, fit({ x: 280, y: 720, w: 1046, h: 780 }, 1.4, 30, 0, 90));
  spot(so + 1.1, end('11.2') + 1.0, B('signoff', 'signedEvent'), { pad: 8 });

  /* 12. Ship: the lane hands the idea to our own pipeline; a shipped idea is read-only and takes a follow-up. */
  const s12 = S('12.1', 0);
  layers.push({ t: s12 - 0.9, state: 'ship', fade: 0.6 });
  K(s12 + 0.7, fit(B('ship', 'lane'), 1.6, 80));
  spot(s12 + 0.1, s12 + 1.5, B('ship', 'lane'), { pad: 8 });
  spot(s12 + 1.55, end('12.1') + 0.4, B('ship', 'handed'), { pad: 8 });
  K(end('12.1') - 0.5, fit(B('ship', 'handed'), 1.7, 120, 0, -60));
  const s122 = S('12.2', 0);
  layers.push({ t: s122 - 0.6, state: 'shipped', fade: 0.6 });
  K(s122 + 0.9, at(1420, 260, 1.6));
  spot(s122 + 0.05, s122 + 2.2, B('shipped', 'chips'), { pad: 8 });
  spot(s122 + 2.3, end('12.2') + 0.8, B('shipped', 'followUp'), { pad: 8 });
  K(end('12.2') + 0.3, at(1450, 300, 1.55));

  /* 13. Pull back to the whole workspace, then to the list; the end card over it. */
  const s13 = S('13.1', 0);
  layers.push({ t: s13 - 0.8, state: 'ws', fade: 0.6 });
  K(s13 + 1.4, at(960, 560, 1.08));
  layers.push({ t: s13 + 2.4, state: 'listAfter', fade: 0.8 });
  K(end('13.1') + 0.6, at(960, 540, 1.0));
  const endIn = end('13.1') + 1.0;
  K(D.total, at(960, 540, 1.04));

  window.SHOTS = {
    camera: cam, layers, spots,
    title: { eyebrow: 'Akka Specify', line: 'The Ideas page follows one idea from its first sentence until it ships.', out: S('1.1', -0.9) },
    end: { eyebrow: 'Akka Specify', line: 'Every station, decision and run is on the record.', sub: 'Specify › Ideas, in the Akka local console.', in: endIn },
  };
})();
