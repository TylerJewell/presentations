// What the film draws itself: the scenes with no console screen, the bar that marks the station, and the hand-off
// strip under the screen. The film is rendered a segment at a time, so each drawing is made only when its scenes are
// in the segment, and the bar starts a segment at the station the segment opens in.
(function () {
  'use strict';
  const { S, scene, span, io, D } = window.FILMKIT, FX = window.FX;
  const fx = [], graphics = [];
  const has = (...ids) => ids.every((id) => !!scene(id));
  const st = (id) => scene(id).start, en = (id) => scene(id).start + scene(id).len;
  const F = (id, f) => S(id, f, 'frac');
  const full = (a, b) => graphics.push([a, b]);
  const ALL = D.all ?? D.scenes.map((s) => s.id);
  const before = (id) => ALL.indexOf(String(id)) < ALL.indexOf(D.scenes[0].id);

  /* 1, 2, 4 and 3: Akka, the software factory, the existing system, what the film shows. */
  if (has(1, 2, 3, 4)) {
    full(0, en(3) - 0.4);
    fx.push(FX.intro({ t0: 0, t1: en(1) + 0.3, at: [F('1.2', 0.22), F('1.2', 0.44), F('1.2', 0.62), F('1.2', 0.8)], focus: en(1) - 0.8 }));
    fx.push(FX.factory({ t0: st(2) - 0.3, t1: en(2) + 0.3, idea: S('2.2', 0.3), system: S('2.2', 1.2), out: F('2.2', 0.75), from: S('2.1', 0.3), to: F('2.1', 0.95) }));
    fx.push(FX.legacy({ t0: st(4) - 0.3, t1: en(4) + 0.3, faces: S('4.1', 0.4), part: S('4.3', 0.5), next: S('4.3', 2.4) }));
    fx.push(FX.agenda({ t0: st(3) - 0.3, t1: en(3) + 0.3, at: [S('3.1', 0.4), S('3.2', 0.6), F('3.2', 0.75)] }));
  }
  /* D0: the finished system, before the console opens on it. */
  if (has('D0')) {
    full(st('D0') - 0.1, en('D0') - 0.4);
    fx.push(FX.finished({ t0: st('D0') - 0.3, t1: en('D0') + 0.3, at: [F('D0.2', 0.45), F('D0.2', 0.8), S('D0.3', 0.3)] }));
  }
  /* 5: the nine stations, after the tour of the built system. */
  if (has(5)) {
    full(st(5) - 0.1, en(5) - 0.4);
    fx.push(FX.stationIntro({ t0: st(5) - 0.3, t1: en(5) - 0.1, hand: S('5.3', 0.2), at: [S('5.4', 0.1), S('5.5', 0.1), F('5.5', 0.55), S('5.6', 0.1), F('5.6', 0.5), S('5.7', 0.1), F('5.7', 0.5), S('5.8', 0.1), F('5.8', 0.72)] }));
  }

  /* 22. The components Akka provides. */
  if (has(22)) {
    full(st(22) - 0.1, en(22) - 0.4);
    fx.push(FX.components({ t0: st(22) - 0.3, t1: en(22) + 0.3, items: [
      { name: 'Event sourced entity', does: ['Durable state, kept as', 'a history of events'], at: S('22.2', 0.3) },
      { name: 'Key value entity', does: ['Durable state, kept as', 'a single value'], at: S('22.2', 1.2) },
      { name: 'Workflow', does: ['A long process, one step', 'at a time; it resumes', 'where it stopped'], at: S('22.3', 0.3) },
      { name: 'View', does: ['Answers queries over', 'what entities record'], at: S('22.4', 0.2) },
      { name: 'Consumer', does: ['Reacts to events as', 'they are recorded'], at: F('22.4', 0.38) },
      { name: 'Endpoint', does: ['Serves requests over', 'HTTP and gRPC'], at: F('22.4', 0.72) },
    ] }));
  }

  /* 44 and the first part of 45. The platform receives the release, and its checks light as they are said. */
  if (has(44, 45)) {
    const shown = window.FILMDATA.recs.find((r) => r.name === '45s')?.start ?? en(45);
    full(st(44) - 0.1, shown - 0.5);
    fx.push(FX.platform({ t0: st(44) - 0.3, t1: shown, leave: S('44.1', 0.2), checks: [F('44.1', 0.35), F('44.1', 0.85), S('44.2', 0.6), S('45.1', 1.2), S('45.2', 0.2)] }));
  }

  /* M2 to M5: the cutover plan, drawn as one picture that changes with each scene. */
  if (has('M2', 'M3', 'M4', 'M5')) {
    full(st('M2') - 0.1, en('M5') - 0.4);
    fx.push(FX.sideBySide({ t0: st('M2') - 0.3, t1: en('M5') + 0.3, cond: st('M3'), check: st('M4'), known: S('M4.2', 0.3), met: F('M4.2', 0.85), swap: st('M5') }));
  }

  /* 50 and 51. The recap; then every idea lit, and the closing card. */
  if (has(50, 51)) {
    full(st(50) - 0.1, st(51) - 0.2);
    fx.push(FX.recap({ t0: st(50) - 0.3, t1: st(51) - 0.1, at: [0.46, 0.54, 0.63, 0.7, 0.77, 0.85, 0.93].map((f) => F('50.2', f)) }));
    fx.push(FX.endcard({ t0: S('51.1', 4.4), t1: en(51) + 5 }));
  }

  /* The bar marks the station being covered. It travels back from Review to Plan, and through the stations that run
     again. A step whose scene comes before the segment sets where the bar starts. */
  const STEPS = [
    [10, () => st(10) - 0.3, 0], [18, () => st(18) - 0.3, 1], [21, () => st(21) - 0.3, 2], [22, () => st(22) - 0.3, 3],
    [30, () => st(30) - 0.3, 4], [32, () => st(32) - 0.3, 5], [34, () => st(34) - 0.3, 6], [36, () => S('36.1', 1.0), 3, 1.6], [39, () => S('39.2', 0.1), 4],
    [39, () => S('39.2', 1.4), 5], [39, () => S('39.2', 2.8), 6], ['39a', () => st('39a') - 0.3, 7], [43, () => st(43) - 0.3, 8]];
  let startAt = -1;
  const steps = [];
  for (const [id, at, pos, dur = 0.7] of STEPS) {
    if (has(id)) steps.push([at(), pos, dur]);
    else if (before(id)) startAt = pos;
  }
  if (steps.length || startAt >= 0) {
    const place = (t) => { let cur = startAt; for (const [at, pos, dur] of steps) if (t >= at) cur += (pos - cur) * io(span(t, at, at + dur)); return cur; };
    const t0 = has(5) ? en(5) - 0.6 : has(6) ? st(6) - 0.3 : 0;
    const t1 = has(47) ? en(47) - 0.1 : D.total;
    fx.push(FX.bar({ t0, t1, at: place }));
  }

  /* The hand-off through each station, in its band under the screen. */
  const HANDS = [
    ['6', '9', 'The idea, the materials, the people, the standard, the limits', 'An idea in motion at Discover', () => S('9.3', 0.6)],
    ['10', '17', "The idea, the materials, the bank's standard and probes", '113 findings, 2 screens, the agreed understanding', () => S('17.1', 0.4)],
    ['18', '20', 'The findings and the agreed understanding', 'The approved specification', () => S('20.1', 'end', -0.2)],
    ['21', '21', 'The approved specification', 'The specification, every open question answered', () => S('21.2', 1.6)],
    ['22', '29', 'The settled specification', 'The design, the screens, the reviews, the cutover plan', () => S('29.1', 0.2)],
    ['30', '31', 'The plan', '62 tasks in 8 phases', () => S('31.2', 'end', -0.4)],
    ['32', '33', 'The task list and the data model gate', 'A built service with its tests', () => S('33.2', 0.4)],
    ['34', '36', 'The build, the specification and the plan', 'A finding, and a return to Plan', () => S('36.1', 1.2)],
    ['37', '39', 'The finding from Review', 'A changed plan, built and passed by Review', () => S('39.2', 3.4)],
    ['39a', 'M1', 'The reviewed build and the exit conditions from every source', 'The verdict, the reviews approved, the cutover plan approved', () => S('42.2', 'end', -0.5)],
    ['43', '49', 'The verdict, the cutover plan and the lane, Deploy to Akka', 'A service on Akka, running beside Fineract', () => S('45.2', 0.8)],
  ];
  for (const [a, b, takes, hands, lit] of HANDS) {
    if (has(a, b)) fx.push(FX.strip({ t0: st(a) + 0.1, t1: en(b) - 0.1, takes, hands, lit: lit() }));
  }

  window.SHOTS = { fx, graphics };
})();
