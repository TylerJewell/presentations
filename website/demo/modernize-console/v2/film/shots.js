/* The film's shots, on the film's clock. Every time is given from a spoken sentence (S('7.2', 1.5) is 1.5 s after
   sentence 5.2 starts; F('7.2', 0.4) is 40% of the way through it), so the picture follows the voice when a line is
   recorded again.

   layers: the shots. Each is a captured screen from t under a camera ({ cx, cy, z } in screen px), dissolving in over
           `fade`. A shot given a second camera travels to it at one even pace over its whole length, and only ever
           closer: a wider framing arrives on the dissolve to the next station. A recorded interaction pins its
           frames to times.
   spots:  the subject of the sentence, outlined, with the rest stepped back.
   fx:     the film's own drawings (fx.js). */
(function () {
  const { S, B, fit, scene, io, span } = window.FILMKIT, FX = window.FX;
  const layers = [], spots = [], fx = [];
  const at = (cx, cy, z) => ({ cx, cy, z });
  const spot = (t0, t1, box, o = {}) => spots.push({ t0, t1, box, ...o });
  const st = (id) => scene(id).start, en = (id) => scene(id).start + scene(id).len;
  const F = (id, f) => S(id, f, 'frac');
  const shot = (t, what, cam, cam2 = null, fade = 0.5) => layers.push({ t, fade, cam, cam2, ...what });
  // A scene's first shot arrives a quarter of a second before the scene, so the dissolve straddles the change.
  const open = (id) => st(id) - 0.25;
  const WIDE = at(960, 540, 1);
  // The station's working column runs from x = 280 to 1326, with the transcript to its right.
  const col = (cy, z) => at(803, cy, z);
  const box = (x, y, w, h) => ({ x, y, w, h });

  /* 1 to 3. The opening: Akka and its four solutions, what Akka Specify does with an idea, and what the film shows. */
  shot(0, { state: 'home' }, WIDE, null, 0);
  fx.push(FX.intro({ t0: 0, t1: en(1) + 0.3, at: [F('1.2', 0.22), F('1.2', 0.44), F('1.2', 0.62), F('1.2', 0.8)], focus: en(1) - 0.8 }));
  fx.push(FX.factory({ t0: st(2) - 0.3, t1: en(2) + 0.3, idea: S('2.2', 0.5), system: S('2.2', 1.4), out: F('2.2', 0.4), from: F('2.2', 0.5), to: F('2.2', 0.95) }));
  fx.push(FX.agenda({ t0: st(3) - 0.3, t1: en(3) + 0.3, at: [S('3.1', 0.6), F('3.2', 0.3), F('3.2', 0.75)] }));

  /* 4. The existing system, and the part of it that is rebuilt. */
  fx.push(FX.legacy({ t0: st(4) - 0.3, t1: en(4) + 0.3, faces: S('4.1', 0.4), part: S('4.2', 0.5), next: S('4.2', 2.4) }));

  /* 3. The console with the new system, and the nine stations. */
  shot(open(5), { state: 'home' }, at(560, 330, 1.7), at(560, 300, 1.85));
  // The strip of stations stays to the end and marks where the idea is, including its way back from Review to Plan.
  const PLACE = [[11, 0], [25, 1], [28, 2], [29, 3], [36, 4], [39, 5], [42, 6], [45, 3], [47, 4], [48, 5], [49, 7], [53, 8]];
  const place = (t) => { let cur = -0.6;
    for (let i = 0; i < PLACE.length; i++) { const [id, s] = PLACE[i], from = i ? PLACE[i - 1][1] : -0.6, t0 = id === 45 ? S('44.2', 0.4) : st(id) - 0.3;
      if (t >= t0) cur = from + (s - from) * io(span(t, t0, t0 + (id === 45 ? 1.6 : 0.7))); }
    // Review's second visit, inside scene 46.
    if (t >= S('48.1', 1.6) && t < st(49) - 0.3) cur = 5 + io(span(t, S('48.1', 1.6), S('48.1', 2.3)));
    return cur; };
  fx.push(FX.stationIntro({ t0: S('5.2', 0.6), t1: en(5) - 0.1, at: [S('5.3', 0.1), S('5.4', 0.1), F('5.4', 0.55), S('5.5', 0.1), F('5.5', 0.5), S('5.6', 0.1), F('5.6', 0.5), S('5.7', 0.1), F('5.7', 0.72)] }));
  fx.push(FX.bar({ t0: S('5.3', 0), t1: en(60) - 0.1, at: place }));

  /* 4 to 8. Start with an idea: the words, the materials, the people, the discovery track, then the lane and limit.
     One slow push over the dialog as it fills; the right-hand column gets its own framing. */
  const pins = [['rest', st(6) + 0.2], ['open', S('6.1', 0.4)], ['typed', S('6.1', 'end', -0.2)], ['materials', S('7.1', 0.3)], ['file', F('7.1', 0.3)],
    ['codebase', F('7.1', 0.5)], ['link', F('7.1', 0.72)], ['database', F('7.1', 0.94)], ['people', S('8.1', 0.4)], ['person', S('8.1', 3.0)],
    ['discovery', S('9.1', 0.3)], ['track', S('9.1', 1.6)], ['project', S('10.1', 0.8)], ['lane', S('10.1', 1.8)], ['limit', S('10.1', 3.4)], ['step', S('10.1', 5.0)], ['aim', en(10) - 0.5], [-1, en(10)]];
  const start = { seq: 'start', cursorWin: [[st(6), en(10)]], pins };
  shot(open(6), start, at(960, 540, 1.02), at(900, 540, 1.2));
  shot(open(10), start, fit(B('start', 'side'), 1.5, 150, -120, 0), fit(B('start', 'side'), 1.75, 110, -60, 0));
  spot(S('9.1', 2.2), en(9) - 0.4, B('start', 'probes'), { pad: 10, dim: 0.35 });
  spot(S('10.1', 0.2), S('10.1', 2.6), B('start', 'lane'), { pad: 8, dim: 0.3 });
  spot(S('10.1', 2.9), S('10.1', 4.6), B('start', 'limit'), { pad: 8, dim: 0.3 });
  spot(S('10.1', 4.9), en(10) - 0.4, B('start', 'advance'), { pad: 8, dim: 0.3 });

  /* 9. The idea in the list, at Discover. */
  shot(open(11), { state: 'inmotion' }, at(700, 270, 1.5), at(700, 240, 1.65));
  spot(st(11) + 0.5, en(11) - 0.4, B('inmotion', 'row'), { pad: 6, dim: 0.3 });

  /* 10 to 22. Discover: the station, then each step's pane. The steps stay in frame above the pane. */
  const tile = (state, name) => B(state, 'tile' + name);
  const step = (id, state, name, a, b) => { shot(open(id), { state }, a, b); if (name) spot(st(id) + 0.5, st(id) + 3.2, tile(state, name), { pad: 5, dim: 0.3 }); };
  shot(open(12), { state: 'disc' }, WIDE, col(600, 1.22));
  spot(S('12.2', 0.4), en(12) - 0.4, B('disc', 'steps'), { pad: 8, dim: 0.35 });
  step(13, 'discInputs', 'Inputs', col(520, 1.25), col(560, 1.4));
  step(14, 'discResearch', 'Research', col(520, 1.25), col(560, 1.42));
  spot(F('14.1', 0.5), en(14) - 0.4, B('discResearch', 'first'), { pad: 4, dim: 0.35 });
  step(15, 'discSystem', 'System', col(520, 1.25), col(640, 1.42));
  /* 14. Test applications at the edge of each lending rule: the film's own drawing beside the system step. */
  shot(open(16), { state: 'discSystem' }, col(640, 1.42), col(700, 1.5));
  fx.push(FX.column({ t0: st(16) + 0.05, t1: en(16) - 0.05 }));
  fx.push(FX.edge({ t0: st(16) + 0.2, t1: en(16), total: 41, inside: 28, from: S('16.2', 0.4), to: S('16.2', 'end', -0.4) }));
  /* 15. Where the system and the policy disagree: the owner's statement of the limit. */
  shot(open(17), { state: 'discConfirm' }, col(470, 1.3), col(470, 1.5));
  step(18, 'discConcepts', 'Concepts', col(520, 1.25), col(540, 1.42));
  spot(F('18.1', 0.3), en(18) - 0.4, B('discConcepts', 'first'), { pad: 4, dim: 0.35 });
  /* 17. The two outward steps, not run and skipped. */
  step(19, 'discLandscape', 'Landscape', col(420, 1.35), col(400, 1.5));
  shot(S('19.2', 0) - 0.2, { state: 'discScan' }, col(400, 1.5), null, 0.6);
  spot(S('19.2', 0.3), en(19) - 0.4, tile('discScan', 'Marketscan'), { pad: 5, dim: 0.3 });
  step(20, 'discMocks', 'Mocks', col(420, 1.35), col(400, 1.5));
  /* 19. The wish list. */
  shot(open(21), { state: 'disc' }, fit(B('disc', 'needs'), 1.3, 80, 0, 40), fit(B('disc', 'needs'), 1.5, 60, 0, 20));
  spot(S('21.2', 0.2), en(21) - 0.4, B('disc', 'needs'), { pad: 6, dim: 0.3 });
  /* 20 and 21. Confirm: the understanding, then the statements the owner decided and amended. */
  step(22, 'discConfirm', 'Confirm', col(520, 1.25), col(560, 1.4));
  shot(open(23), { state: 'discConfirm' }, col(560, 1.4), col(760, 1.5));
  /* 22. The station's figures, complete. */
  shot(open(24), { state: 'disc' }, fit(box(296, 280, 1014, 120), 1.35, 80, 0, 60), fit(box(296, 280, 1014, 120), 1.55, 60, 0, 40));

  /* 23 to 25. Specify: the specification, a requirement and what it rests on, and the owner's approval. */
  shot(open(25), { state: 'specRead' }, WIDE, col(640, 1.25));
  shot(open(26), { state: 'specReq' }, col(540, 1.3), col(560, 1.5));
  shot(open(27), { state: 'specNeeds' }, fit(box(280, 600, 1046, 190), 1.3, 80, 0, 0), fit(box(280, 600, 1046, 190), 1.5, 60, 0, 0));

  /* 26. Clarify: the questions, then the answers as decisions. */
  shot(open(28), { state: 'clarifyNeeds' }, fit(box(280, 600, 1046, 330), 1.25, 70, 0, 0), fit(box(280, 600, 1046, 330), 1.4, 60, 0, 0));
  shot(S('28.2', 0) - 0.2, { state: 'clarifyDone' }, col(640, 1.3), col(660, 1.4), 0.6);

  /* 27. Plan opens on the components Akka provides, each lit as its behaviour is said. */
  fx.push(FX.components({ t0: st(29) - 0.3, t1: en(29) + 0.3, items: [
    { name: 'Event sourced entity', does: ['Durable state, kept as', 'a history of events'], at: S('29.2', 0.3) },
    { name: 'Key value entity', does: ['Durable state, kept as', 'a single value'], at: S('29.2', 1.2) },
    { name: 'Workflow', does: ['A long process, one step', 'at a time; it resumes', 'where it stopped'], at: S('29.3', 0.3) },
    { name: 'View', does: ['Answers queries over', 'what entities record'], at: S('29.4', 0.2) },
    { name: 'Consumer', does: ['Reacts to events as', 'they are recorded'], at: F('29.4', 0.27) },
    { name: 'Endpoint', does: ['Serves requests over', 'HTTP and gRPC'], at: F('29.4', 0.52) },
    { name: 'Agent', does: ['Works with a model', 'and its tools'], at: F('29.4', 0.76) },
    { name: 'Timer', does: ['Schedules work for', 'a later time'], at: F('29.4', 0.94) }] }));

  /* 28 and 29. The plan's decisions, in one slow push. */
  shot(st(29), { state: 'plan1' }, col(700, 1.2), null, 0.01);
  shot(open(30), { state: 'plan1' }, col(700, 1.2), col(780, 1.45));

  /* 30 to 33. The Design page: the map, a component, the exit conditions, the Story. */
  const page = (cy, z) => at(1072, cy, z);
  shot(open(32), { state: 'design_architecture' }, page(360, 1.3), page(300, 1.55));
  shot(open(33), { state: 'component' }, at(1300, 500, 1.15), at(1380, 440, 1.32));
  shot(open(34), { state: 'design_exit-conditions' }, page(540, 1.02), page(470, 1.2));
  shot(open(35), { state: 'design_story' }, page(540, 1.02), page(440, 1.22));

  /* 34 to 36. Tasks: the list, then the plan band and its agents. */
  shot(open(36), { state: 'tasks1' }, col(720, 1.2), col(800, 1.42));
  shot(open(37), { state: 'band' }, WIDE, at(900, 440, 1.16));
  shot(open(38), { state: 'band' }, fit(B('band', 'agents'), 1.35, 60, 0, 120), fit(B('band', 'agents'), 1.6, 50, 0, 90));
  spot(st(38) + 0.5, F('38.1', 0.5), B('band', 'agents'), { pad: 6, dim: 0.35 });

  /* 37 to 39. Implement: the station, a run, and the tests in Design. */
  shot(open(39), { state: 'implement1' }, WIDE, col(700, 1.22));
  shot(open(40), { state: 'implement1' }, fit(B('implement1', 'run'), 1.35, 70, 0, 0), fit(B('implement1', 'run'), 1.55, 60, 0, 0));
  spot(st(40) + 0.5, en(40) - 0.4, B('implement1', 'run'), { pad: 6, dim: 0.3 });
  shot(open(41), { state: 'design_tests' }, page(540, 1.02), page(460, 1.2));

  /* 40 to 42. Review: the station, its finding, and the idea sent back to Plan. */
  shot(open(42), { state: 'review1' }, WIDE, at(1000, 560, 1.12));
  shot(open(43), { state: 'review1' }, fit(box(1344, 760, 520, 320), 1.55, 60, -60, 0), fit(box(1344, 760, 520, 320), 1.8, 50, -40, 0));
  shot(open(44), { state: 'review1' }, at(1000, 560, 1.12), fit(box(280, 690, 1046, 230), 1.4, 70, 0, 0));
  spot(S('44.2', 0.3), en(44) - 0.4, box(280, 700, 1046, 70), { pad: 6, dim: 0.3 });

  /* 43 and 44. Plan again: why it was sent back, the changed decision, and the design with the new component. */
  shot(open(45), { state: 'plan2' }, fit(B('plan2', 'sentBack'), 1.25, 80, 0, 60), fit(B('plan2', 'sentBack'), 1.45, 60, 0, 30));
  spot(st(45) + 0.4, S('45.1', 'end', 0.3), B('plan2', 'sentBack'), { pad: 6, dim: 0.3 });
  shot(S('45.2', 0) - 0.2, { state: 'plan2' }, fit(B('plan2', 'transcript'), 1.5, 50, 0, 0), fit(B('plan2', 'transcript'), 1.7, 40, 0, 0), 0.6);
  shot(open(46), { state: 'design_components' }, page(540, 1.05), page(460, 1.25));

  /* 45 and 46. The later stations run again: Tasks, Implement, Review. */
  shot(open(47), { state: 'tasks2' }, WIDE, at(1000, 520, 1.12));
  shot(open(48), { state: 'implement2' }, at(1000, 520, 1.1), at(1000, 540, 1.16));
  shot(S('48.1', 1.5), { state: 'review2' }, at(1000, 520, 1.1), at(1000, 500, 1.2), 0.6);

  /* 47 to 50. Conform: the exit conditions, the first run, the second, and the sign-off. */
  const exit = box(280, 720, 1046, 250);
  shot(open(49), { state: 'conform1' }, WIDE, col(640, 1.2));
  shot(open(50), { state: 'conform1' }, fit(exit, 1.4, 70, 0, 0));
  shot(open(51), { state: 'conform2' }, fit(exit, 1.4, 70, 0, 0), null, 0.9);
  shot(open(52), { state: 'conformSign' }, fit(box(280, 600, 1046, 200), 1.3, 80, 0, 0), fit(box(280, 600, 1046, 200), 1.5, 60, 0, 0));

  /* 51 and 52. Ship: the Deploy to Akka lane. */
  const lane = box(280, 790, 1046, 290);
  shot(open(53), { state: 'ship' }, WIDE, col(700, 1.2));
  shot(open(54), { state: 'ship' }, fit(lane, 1.3, 70, 0, 0), fit(lane, 1.5, 60, 0, -30));

  /* 53 to 56. The platform receives the release, and its five checks light as they are said. */
  fx.push(FX.platform({ t0: st(55) - 0.3, t1: en(58) + 0.3, leave: S('55.1', 0.2),
    checks: [F('55.1', 0.35), F('55.1', 0.85), S('56.1', 0.6), S('57.1', 1.2), S('58.1', 0.6)] }));
  shot(st(55), { state: 'ship' }, fit(lane, 1.5, 60, 0, -30), null, 0.01);

  /* 57. The idea, shipped, with its record. */
  shot(open(59), { state: 'ship' }, at(1072, 380, 1.15), at(1072, 330, 1.32));

  /* 58. A follow-up idea on the system that now exists. */
  shot(open(60), { seq: 'followup', cursorWin: [[st(60), S('60.1', 1.2)]], pins: [['rest', st(60) + 0.2], ['open', S('60.1', 0.4)], ['typed', S('60.1', 'end', 0.2)], [-1, en(60)]] },
    at(1072, 540, 1.05), fit(B('followup', 'dialog'), 1.5, 120, 0, 0));

  layers.sort((a, b) => a.t - b.t);
  window.SHOTS = { layers, spots, fx };
})();
