// What the film draws itself: the scenes with no console screen, the bar that marks the station, and the hand-off
// strip under the screen.
(function () {
  'use strict';
  const { S, scene, span, io } = window.FILMKIT, FX = window.FX;
  const fx = [], graphics = [];
  const st = (id) => scene(id).start, en = (id) => scene(id).start + scene(id).len;
  const F = (id, f) => S(id, f, 'frac');
  const full = (a, b) => graphics.push([a, b]);

  /* 1 to 5. Akka, the software factory, what the film shows, the existing system, the stations. */
  full(0, en(5) - 0.4);
  fx.push(FX.intro({ t0: 0, t1: en(1) + 0.3, at: [F('1.2', 0.22), F('1.2', 0.44), F('1.2', 0.62), F('1.2', 0.8)], focus: en(1) - 0.8 }));
  fx.push(FX.factory({ t0: st(2) - 0.3, t1: en(2) + 0.3, idea: S('2.2', 0.3), system: S('2.2', 1.2), out: F('2.2', 0.75), from: S('2.1', 0.3), to: F('2.1', 0.95) }));
  fx.push(FX.agenda({ t0: st(3) - 0.3, t1: en(3) + 0.3, at: [S('3.1', 0.6), F('3.1', 0.45), F('3.1', 0.8)] }));
  fx.push(FX.legacy({ t0: st(4) - 0.3, t1: en(4) + 0.3, faces: S('4.1', 0.4), part: S('4.3', 0.5), next: S('4.3', 2.4) }));
  fx.push(FX.stationIntro({ t0: st(5) - 0.3, t1: en(5) - 0.1, hand: S('5.3', 0.2), at: [S('5.4', 0.1), S('5.5', 0.1), F('5.5', 0.55), S('5.6', 0.1), F('5.6', 0.5), S('5.7', 0.1), F('5.7', 0.5), S('5.8', 0.1), F('5.8', 0.72)] }));

  /* 22. The components Akka provides. */
  full(st(22) - 0.1, en(22) - 0.4);
  fx.push(FX.components({ t0: st(22) - 0.3, t1: en(22) + 0.3, items: [
    { name: 'Event sourced entity', does: ['Durable state, kept as', 'a history of events'], at: S('22.3', 0.3) },
    { name: 'Key value entity', does: ['Durable state, kept as', 'a single value'], at: S('22.3', 1.2) },
    { name: 'Workflow', does: ['A long process, one step', 'at a time; it resumes', 'where it stopped'], at: S('22.4', 0.3) },
    { name: 'View', does: ['Answers queries over', 'what entities record'], at: S('22.5', 0.2) },
    { name: 'Consumer', does: ['Reacts to events as', 'they are recorded'], at: F('22.5', 0.38) },
    { name: 'Endpoint', does: ['Serves requests over', 'HTTP and gRPC'], at: F('22.5', 0.72) },
  ] }));

  /* 44 and the first part of 45. The platform receives the release, and its checks light as they are said. */
  const shown = D45();
  full(st(44) - 0.1, shown - 0.5);
  fx.push(FX.platform({ t0: st(44) - 0.3, t1: shown, leave: S('44.1', 0.2), checks: [F('44.1', 0.35), F('44.1', 0.85), S('44.2', 0.6), S('45.1', 1.2), S('45.2', 0.2)] }));
  function D45() { return window.FILMDATA.recs.find((r) => r.name === '45s')?.start ?? en(45); }

  /* 50 and 51. The recap; then every idea lit, and the closing card. */
  full(st(50) - 0.1, st(51) - 0.2);
  fx.push(FX.recap({ t0: st(50) - 0.3, t1: st(51) - 0.1, at: [0.46, 0.54, 0.63, 0.7, 0.77, 0.85, 0.93].map((f) => F('50.2', f)) }));
  fx.push(FX.endcard({ t0: S('51.1', 4.4), t1: en(51) + 5 }));

  /* The bar marks the station being covered. It travels back from Review to Plan, and through the stations that run again. */
  const STEPS = [[st(10) - 0.3, 0], [st(18) - 0.3, 1], [st(21) - 0.3, 2], [st(22) - 0.3, 3], [st(30) - 0.3, 4], [st(32) - 0.3, 5], [st(34) - 0.3, 6],
    [S('36.1', 1.0), 3, 1.6], [S('39.2', 0.1), 4], [S('39.2', 1.4), 5], [S('39.2', 2.8), 6], [st('39a') - 0.3, 7], [st(43) - 0.3, 8]];
  const place = (t) => { let cur = -1; for (const [at, pos, dur = 0.7] of STEPS) if (t >= at) cur += (pos - cur) * io(span(t, at, at + dur)); return cur; };
  fx.push(FX.bar({ t0: en(5) - 0.6, t1: en(47) - 0.1, at: place }));

  /* The hand-off through each station, in its band under the screen. */
  const HANDS = [
    ['6', '9', 'The idea, the materials, the people, the standard, the limits', 'An idea in motion at Discover', S('9.3', 0.6)],
    ['10', '17', "The idea, the materials, the bank's standard and probes", '113 findings, 2 screens, the agreed understanding', S('17.1', 0.4)],
    ['18', '20', 'The findings and the agreed understanding', 'The approved specification', S('20.1', 'end', -0.2)],
    ['21', '21', 'The approved specification', 'The specification, every open question answered', S('21.2', 1.6)],
    ['22', '29', 'The settled specification', 'The plan: the architecture, the screens, the approvals', S('29.3', 0.2)],
    ['30', '31', 'The plan', '62 tasks in 8 phases', S('31.2', 'end', -0.4)],
    ['32', '33', 'The task list and the review gates', 'A built service with its tests', S('33.2', 0.4)],
    ['34', '36', 'The build, the specification and the plan', 'A finding, and a return to Plan', S('36.1', 1.2)],
    ['37', '39', 'The finding from Review', 'A changed plan, built and passed by Review', S('39.2', 3.4)],
    ['39a', '42', 'The reviewed build and the exit conditions', 'The verdict: ready to ship', S('42.3', 1.2)],
    ['43', '49a', 'The verdict and the lane, Deploy to Akka', 'A service on Akka, and its screens', S('45.2', 0.8)],
  ];
  for (const [a, b, takes, hands, lit] of HANDS) {
    fx.push(FX.strip({ t0: st(a) + 0.1, t1: en(b) - 0.1, takes, hands, lit }));
  }

  window.SHOTS = { fx, graphics };
})();
