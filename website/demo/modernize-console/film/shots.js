/* The film's shots, on the film's clock. Every time is given from a spoken sentence (S('5.2', 1.5) is 1.5 s after
   sentence 5.2 starts; S('5.2', 0.4, 'frac') is 40% of the way through it), so the picture follows the voice when a
   line is recorded again.

   layers: the shots. Each is a captured screen from t under a camera that holds still ({ cx, cy, z } in screen px),
           dissolving in over `fade`; a recorded interaction pins its frames to times. A change of framing is a new
           shot of the same screen.
   spots:  the subject of the sentence, outlined, with the rest stepped back.
   fx:     the film's own graphics (fx.js). */
(function () {
  const { S, B, fit, scene, io, span } = window.FILMKIT, FX = window.FX;
  const layers = [], spots = [], fx = [];
  const at = (cx, cy, z) => ({ cx, cy, z });
  const spot = (t0, t1, box, o = {}) => spots.push({ t0, t1, box, ...o });
  const st = (id) => scene(id).start, en = (id) => scene(id).start + scene(id).len;
  const F = (id, f) => S(id, f, 'frac');
  const shot = (t, what, cam, fade = 0.5) => layers.push({ t, fade, cam, ...what });
  // A scene's first shot arrives a quarter of a second before the scene, so the dissolve straddles the change.
  const open = (id) => st(id) - 0.25;
  // A new framing of the screen already showing dissolves in more quickly than a new screen does.
  const CUT = 0.4;
  const union = (...bs) => { const x = Math.min(...bs.map((b) => b.x)), y = Math.min(...bs.map((b) => b.y));
    return { x, y, w: Math.max(...bs.map((b) => b.x + b.w)) - x, h: Math.max(...bs.map((b) => b.y + b.h)) - y }; };
  const tall = (b, h) => ({ ...b, h });
  // The console's reading column ends at x = 1310; this framing keeps it left of the graphics drawn beside it.
  const beside = (cy, z = 1.3) => at(1310 - 1340 / z + 960 / z, cy, z);

  /* 1. The System menu, Create a system, the name and the coding assistant. */
  const menu = { seq: 'menu', cursorWin: [[0, S('1.2', 2.2)]],
    pins: [['rest', 0.5], ['open', S('1.1', 0.5)], ['aim', S('1.1', 1.7)], ['dialog', S('1.1', 2.4)], ['toName', S('1.2', 0.5)], ['named', S('1.2', 1.6)], ['toFolder', S('1.2', 2.0)], ['folder', S('1.2', 3.0)], [-1, en(1)]] };
  shot(0, menu, at(760, 400, 1.22), 0);
  shot(S('1.1', 2.7), menu, fit(B('menu', 'dialog'), 1.22, 40, 0, 50), CUT);
  shot(S('1.1', 'end', 0.15), menu, fit(union(B('menu', 'nameRow'), B('menu', 'agentRow')), 1.5, 120, 0, 50), CUT);
  spot(S('1.2', 0.4), S('1.2', 1.9), B('menu', 'nameRow'), { pad: 8 });
  spot(S('1.2', 2.3), en(1) - 0.45, B('menu', 'agentRow'), { pad: 8 });
  // The new system's name leaves the dialog for the System picker in the top bar.
  fx.push(FX.fly({ t0: en(1) - 0.75, t1: en(1) + 0.35, from: B('menu', 'name'), to: { x: 152, y: 37 }, text: 'Loan Applications', size: 24 }));

  /* 2. Start with an idea: the owner's sentence typed as it is spoken, what happens today, then the lane and the limit. */
  shot(open(2), { seq: 'start', cursorWin: [[st(2), S('2.1', 0.7)], [S('2.3', 0), en(2)]],
    pins: [['rest', st(2) + 0.2], ['open', S('2.1', 0.3)], ['typed', S('2.2', 'end', -0.3)], ['toLane', F('2.3', 0.28)], ['lane', F('2.3', 0.42)], ['toLimit', F('2.3', 0.68)], ['limit', S('2.3', 'end')], [-1, en(2)]] },
    fit(B('start', 'dialog'), 1.42, 40, 0, 30));
  spot(S('2.1', 0.6), S('2.2', 'end', 0.2), B('start', 'words'), { pad: 6 });
  spot(F('2.3', 0.28), F('2.3', 0.62), B('start', 'lane'), { pad: 6 });
  spot(F('2.3', 0.7), en(2) - 0.45, B('start', 'limit'), { pad: 6 });
  fx.push(FX.fly({ t0: en(2) - 0.7, t1: en(2) + 0.4, from: B('start', 'words'), to: { x: 300, y: 196 }, text: 'Analyze our existing loan application system…', size: 22 }));

  /* 3. The idea opens into its workspace, and its nine stations. */
  const opening = { seq: 'opening', cursorWin: [[st(3), S('3.1', 1.1)], [S('3.1', 'end', -0.4), en(3)]],
    pins: [['rest', st(3) + 0.15], ['pressed', S('3.1', 0.15)], ['opened', S('3.1', 1.2)], ['aim', S('3.1', 'end', -0.3)], ['discover', S('3.1', 'end', 0.2)], [-1, en(3)]] };
  const stations = B('opening', 'stations'), sWalk = S('3.1', 1.8), sStep = (S('3.1', 'end') - sWalk) / 9;
  shot(open(3), opening, at(960, 440, 1.06));
  shot(S('3.1', 1.3), opening, fit(B('opening', 'stationRow'), 1.15, 30, 0, -70), CUT);
  spot(sWalk, S('3.1', 'end') + 0.1, null, { path: stations.map((b, i) => [sWalk + i * sStep, b]), pad: 4, glide: 0.2, dim: 0.35 });

  // The station rail at the foot of the frame, through discovery and the specification.
  fx.push(FX.rail({ t0: S('3.1', 0.7), t1: st(11) - 0.15, at: (t) => io(span(t, st(10) - 0.3, st(10) + 0.4)) }));

  /* 4. Discovery: what was studied, and the existing system drawn beside it. */
  shot(open(4), { state: 'system' }, beside(345, 1.3));
  spot(F('4.1', 0.5), F('4.1', 0.84), null, { path: [[F('4.1', 0.5), B('system', 'source')], [F('4.1', 0.68), B('system', 'running')]], pad: 4, dim: 0.35 });
  fx.push(FX.column({ t0: st(4) + 0.05, t1: en(9) - 0.05 }));
  fx.push(FX.system({ t0: st(4) + 0.3, t1: st(6) - 0.2, lit: [F('4.1', 0.55), F('4.1', 0.7), F('4.1', 0.88)],
    from: [B('system', 'source'), B('system', 'running'), null], linesUntil: en(4) - 0.2,
    pulses: [{ t: F('5.2', 0.42), from: B('probes', 'surface'), to: 0 }, { t: F('5.2', 0.74), from: B('probes', 'ordering'), to: 1 }] }));

  /* 5. The probe catalogue: one check for one question. */
  shot(open(5), { state: 'probes' }, beside(430, 1.3));
  spot(F('5.2', 0.38), F('5.2', 0.66), B('probes', 'surface'), { pad: 3, dim: 0.4 });
  spot(F('5.2', 0.7), en(5) - 0.4, B('probes', 'ordering'), { pad: 3, dim: 0.4 });

  /* 6. The inventory the first probes counted. */
  shot(open(6), { state: 'system' }, beside(520, 1.33));
  spot(F('6.1', 0.3), en(6) - 0.4, null, { path: [[F('6.1', 0.3), B('system', 'routes')], [F('6.1', 0.55), B('system', 'tables')], [F('6.1', 0.8), B('system', 'deps')]], pad: 3, dim: 0.35 });
  fx.push(FX.counts({ t0: st(6) + 0.15, t1: en(6), title: 'What the probes counted', items: [
    { n: 600, label: 'routes', at: F('6.1', 0.3) }, { n: 324, label: 'tables', at: F('6.1', 0.55) }, { n: 112, label: 'external dependencies', at: F('6.1', 0.8) }] }));

  /* 7. The probes that run the system: test applications at the edge of each rule. */
  shot(open(7), { state: 'behaviour' }, beside(480, 1.26));
  fx.push(FX.edge({ t0: S('7.1', 'end', -0.4), t1: en(7), total: 41, inside: 28, from: F('7.2', 0.08), to: F('7.2', 0.72) }));

  /* 8. The findings. */
  shot(open(8), { state: 'findings' }, beside(480, 1.24));
  fx.push(FX.counts({ t0: st(8) + 0.15, t1: en(8), y: 300, title: 'What discovery wrote', items: [{ n: 113, label: 'findings', at: F('8.1', 0.1) }] }));

  /* 9. A difference between the system and the policy, and the owner's decision. */
  const dec = B('decisions', 'facet');
  shot(open(9), { state: 'decisions' }, beside(dec.y + dec.h / 2, 1.28));
  spot(S('9.1', 0.2), F('9.2', 0.5), B('decisions', 'd1'), { pad: 3, dim: 0.4 });
  fx.push(FX.bars({ t0: S('9.1', 0.1), t1: en(9), a: { n: 150000, label: "Today's system accepts", at: F('9.1', 0.3) }, b: { n: 100000, label: 'The written policy allows', at: F('9.1', 0.74) }, decide: F('9.2', 0.35), keep: 1 }));

  /* 10. The specification, and one requirement opened to what it cites. */
  const spec = { seq: 'specReq', cursorWin: [[F('10.1', 0.28), F('10.1', 0.56)]],
    pins: [['rest', st(10) + 0.2], ['aim', F('10.1', 0.38)], ['open', F('10.1', 0.5)], [-1, en(10)]] };
  shot(open(10), spec, at(880, 500, 1.14));
  shot(F('10.1', 0.56), spec, fit(B('specReq', 'text'), 1.6, 80, 0, 55), CUT);
  spot(st(10) + 0.5, F('10.1', 0.34), B('specReq', 'stories'), { pad: 8, dim: 0.35 });
  spot(F('10.1', 0.66), en(10) - 0.4, B('specReq', 'text'), { pad: 10 });

  /* 11 and 12. Where the probes came from, and what the method has delivered: the film's own graphics. */
  fx.push(FX.ports({ t0: st(11) - 0.3, t1: st(12) + 0.3, from: st(11) + 0.2, to: F('11.1', 0.8) }));
  fx.push(FX.answerKey({ t0: st(12) - 0.3, t1: en(12) + 0.3, from: F('12.2', 0.05), to: S('12.2', 'end', 0.35) }));

  /* 13. Plan opens on the components Akka provides: the film's own graphic, each kind lit as its behaviour is said. */
  fx.push(FX.components({ t0: st(13) - 0.3, t1: en(13) + 0.3, items: [
    { name: 'Event sourced entity', does: ['Durable state, kept as', 'a history of events'], at: S('13.2', 0.3) },
    { name: 'Key value entity', does: ['Durable state, kept as', 'a single value'], at: F('13.2', 0.62) },
    { name: 'Workflow', does: ['A long process, one step', 'at a time; it resumes', 'where it stopped'], at: S('13.3', 0.3) },
    { name: 'View', does: ['Answers queries over', 'what entities record'], at: S('13.4', 0.2) },
    { name: 'Consumer', does: ['Reacts to events as', 'they are recorded'], at: F('13.4', 0.27) },
    { name: 'Endpoint', does: ['Serves requests over', 'HTTP and gRPC'], at: F('13.4', 0.52) },
    { name: 'Agent', does: ['Works with a model', 'and its tools'], at: F('13.4', 0.76) },
    { name: 'Timer', does: ['Schedules work for', 'a later time'], at: F('13.4', 0.94) }] }));

  /* 14. The plan's decisions: the components chosen for this system and why, then one of the owner's choices. */
  shot(st(13), { state: 'plan' }, beside(470, 1.3), 0.01);
  shot(S('14.4', 0) - 0.2, { state: 'plan2' }, beside(470, 1.3));
  spot(S('14.2', 0.2), S('14.2', 'end', 0.2), tall(B('plan', 'entity'), 58), { pad: 4, dim: 0.35 });
  spot(S('14.3', 0.2), S('14.3', 'end', 0.1), tall(B('plan', 'consumer'), 58), { pad: 4, dim: 0.35 });
  spot(S('14.4', 0.3), S('14.4', 'end', 0.2), tall(B('plan2', 'workflow'), 58), { pad: 4, dim: 0.35 });
  spot(S('14.5', 0.3), en(14) - 0.4, tall(B('plan2', 'pilot'), 58), { pad: 4, dim: 0.35 });
  fx.push(FX.column({ t0: st(14) - 0.2, t1: en(14) - 0.05 }));
  fx.push(FX.counts({ t0: st(14) + 0.3, t1: en(14), y: 300, title: 'The plan', items: [{ n: 19, label: 'decisions', at: F('14.1', 0.3) }] }));

  // The rail again, from Plan to Ship. It stays on Plan while the design and its documents are shown.
  const r1 = F('23.1', 0.1), r9 = S('23.1', 'end', 0.2);
  const step = (t, id) => io(span(t, st(id) - 0.3, st(id) + 0.4));
  fx.push(FX.rail({ t0: st(14) + 0.1, t1: en(24) - 0.1, drawFor: 0.6, at: (t) =>
    t < st(23) - 0.2 ? 3 + step(t, 19) + step(t, 21) + 2 * step(t, 22)
    : t < en(23) - 0.2 ? Math.max(7 * (1 - io(span(t, st(23) - 0.2, st(23) + 0.3))), 8 * span(t, r1, r9))
    : 8 }));

  /* 15. The Design page's architecture map, each kind of component lit as it is named. */
  const A = (...n) => union(...n.map((x) => B('architecture', x)));
  const map = A('ApprovalQueueEndpoint', 'LoanApplicationEndpoint', 'LoanHandoverWorkflow', 'ClientOpenLoansEntity', 'LoanApplicationsView', 'LoanHandoverConsumer');
  shot(open(15), { state: 'architecture' }, fit(map, 1.6, 130, 0, 55));
  spot(F('15.2', 0.55), en(15) - 0.4, null, { pad: 6, dim: 0.35, glide: 0.25, path: [
    [F('15.2', 0.55), A('ApprovalQueueEndpoint', 'HandoverEndpoint', 'LoanApplicationEndpoint')],
    [F('15.2', 0.67), A('LoanApplicationEntity', 'ClientOpenLoansEntity')],
    [F('15.2', 0.77), A('EligibilityCheckConsumer', 'LoanHandoverConsumer')],
    [F('15.2', 0.87), B('architecture', 'LoanApplicationsView')],
    [F('15.2', 0.95), B('architecture', 'LoanHandoverWorkflow')]] });

  /* 16. The diagrams, one opened; then a component opened to its purpose and its source. */
  shot(open(16), { state: 'diagrams' }, at(960, 430, 1.08));
  shot(F('16.1', 0.16), { state: 'diagramOpen' }, at(1470, 310, 1.55), 0.6);
  shot(F('16.1', 0.6), { state: 'componentOpen' }, at(1410, 440, 1.36), 0.6);

  /* 17. What the runtime guarantees: the three conditions on the Design page, in the order they are said. */
  const rt = B('runtime', 'rows');
  shot(open(17), { state: 'runtime' }, at(1050, 470, 1.15));
  spot(F('17.1', 0.3), F('17.1', 0.46), B('runtime', 'chip'), { pad: 5, dim: 0.35 });
  spot(F('17.1', 0.5), en(17) - 0.4, null, { pad: 3, dim: 0.35, path: [[F('17.1', 0.5), rt[1]], [F('17.1', 0.7), rt[2]], [F('17.1', 0.86), rt[0]]] });

  /* 18. The Story, and one of its pictures. */
  shot(open(18), { state: 'story' }, at(900, 330, 1.3));
  shot(F('18.1', 0.5), { state: 'storyOpen' }, at(1470, 520, 1.5), 0.6);

  /* 19. Tasks: the phases, and one task with its file and its model. */
  shot(open(19), { state: 'tasks' }, beside(440, 1.3));
  spot(F('19.2', 0.05), F('19.2', 0.5), B('tasks', 'task'), { pad: 3, dim: 0.35 });
  spot(F('19.2', 0.55), en(19) - 0.4, B('tasks', 'model'), { pad: 6, dim: 0.35 });
  fx.push(FX.column({ t0: st(19) + 0.05, t1: en(19) - 0.05 }));
  fx.push(FX.counts({ t0: st(19) + 0.2, t1: en(19), y: 260, title: 'The plan as tasks', items: [
    { n: 62, label: 'tasks', at: F('19.1', 0.45) }, { n: 10, label: 'phases', at: F('19.1', 0.8) }] }));

  /* 20. The plan band on the demo's larger modernization: every task a box, the agents at work, and a task that waits. */
  // The map's ten phase rows are evenly spaced, so a row's box is worked out from the map's.
  const bandMap = B('band', 'map'), bandRow = (n, m = n) => ({ x: bandMap.x, y: bandMap.y + ((n - 1) * bandMap.h) / 10, w: bandMap.w, h: ((m - n + 1) * bandMap.h) / 10 });
  const legend = { ...B('band', 'key'), w: bandMap.w + 60 };
  shot(open(20), { state: 'band' }, at(960, 480, 1));
  shot(S('20.3', 0) - 0.2, { state: 'band' }, at(840, 400, 1.3), CUT);
  shot(S('20.4', 0) - 0.2, { state: 'band' }, at(1190, 470, 1.3), CUT);
  spot(F('20.1', 0.45), S('20.1', 'end', 0.3), bandMap, { pad: 6, dim: 0.3 });
  spot(S('20.2', 0.2), S('20.2', 'end', 0.3), legend, { pad: 6, dim: 0.35 });
  spot(S('20.3', 0.3), F('20.3', 0.5), B('band', 'agents'), { pad: 4, dim: 0.35 });
  spot(F('20.3', 0.56), S('20.3', 'end', 0.2), bandRow(7, 9), { pad: 2, dim: 0.35 });
  spot(S('20.4', 0.3), F('20.4', 0.55), bandRow(8), { pad: 2, dim: 0.35 });
  spot(F('20.4', 0.6), en(20) - 0.4, B('band', 'decision'), { pad: 4, dim: 0.35 });

  /* 21. Implement: the progress of the tasks, then the runs with the transcript beside them. */
  const phases = B('progress', 'phases');
  shot(open(21), { state: 'progress' }, beside(440, 1.3));
  fx.push(FX.column({ t0: st(21) + 0.05, t1: S('21.2', 0) - 0.05 }));
  spot(F('21.1', 0.3), F('21.1', 0.7), B('progress', 'done'), { pad: 2, dim: 0.35 });
  spot(F('21.1', 0.74), S('21.1', 'end', 0.3), tall(phases, Math.min(phases.h, 840 - phases.y)), { pad: 2, dim: 0.3 });
  fx.push(FX.counts({ t0: st(21) + 0.2, t1: S('21.2', 0) - 0.1, y: 300, title: 'The build so far', items: [{ n: 35, label: 'of 62 tasks done', at: F('21.1', 0.35) }] }));
  shot(S('21.2', 0) - 0.15, { state: 'implement' }, at(1010, 420, 1.2), 0.6);
  spot(F('21.2', 0.08), F('21.2', 0.68), B('implement', 'run'), { pad: 4, dim: 0.35 });
  spot(F('21.2', 0.74), en(21) - 0.4, B('implement', 'transcript'), { pad: 4, dim: 0.35 });

  /* 22. Conform: the exit conditions, the first run and the second, in one framing so the change shows in place. */
  const exitCam = fit(B('conform1', 'exit'), 1.36, 60, 0, 40);
  shot(open(22), { state: 'conformTop' }, at(960, 470, 1.08));
  shot(S('22.1', 'end', 0.15), { state: 'conform1' }, exitCam);
  shot(F('22.2', 0.6), { state: 'conform2' }, exitCam, 0.9);
  spot(F('22.1', 0.2), S('22.1', 'end', -0.05), B('conformTop', 'conform'), { pad: 4, dim: 0.35 });
  spot(F('22.2', 0.08), F('22.2', 0.52), B('conform1', 'counts'), { pad: 6, dim: 0.35 });

  /* 23. Replay, from the first station to the last. */
  shot(open(23), { seq: 'replay', cursorWin: [[st(23), en(23)]], pins: [['rest', st(23) + 0.3], ['s1', r1], ['s9', r9], [-1, en(23)]] }, at(960, 430, 1.1));

  /* 24. The idea's menu. */
  const ideaMenu = { seq: 'ideamenu', cursorWin: [[st(24), F('24.1', 0.3)]], pins: [['rest', st(24) + 0.3], ['open', F('24.1', 0.1)], [-1, en(24)]] };
  shot(open(24), ideaMenu, at(1300, 340, 1.18));
  shot(F('24.1', 0.14), ideaMenu, fit(B('ideamenu', 'menu'), 1.7, 120, -150, 60), CUT);
  spot(F('24.1', 0.26), en(24) - 0.4, null, { path: [[F('24.1', 0.26), B('ideamenu', 'pause')], [F('24.1', 0.45), B('ideamenu', 'split')], [F('24.1', 0.76), B('ideamenu', 'limit')]], pad: 3, dim: 0.3 });

  /* 25. The Design page of the system as built: its components and its passing tests. */
  shot(open(25), { state: 'design' }, at(960, 470, 1.06));
  spot(S('25.1', 0.4), en(25) - 0.4, B('design', 'cards'), { pad: 6, dim: 0.3 });

  /* 26. A new idea, typed on the system that now exists: it extends this system. */
  shot(open(26), { seq: 'extend', cursorWin: [[st(26), S('26.1', 0.8)]],
    pins: [['rest', st(26) + 0.2], ['open', S('26.1', 0.3)], ['typed', S('26.1', 'end', 0.3)], [-1, en(26)]] },
    fit(B('extend', 'dialog'), 1.42, 40, 0, 30));
  spot(S('26.1', 0.6), S('26.1', 'end', 0.5), B('extend', 'words'), { pad: 6 });
  spot(S('26.2', 0.2), S('26.2', 'end', 0.6), B('extend', 'kind'), { pad: 4 });

  layers.sort((a, b) => a.t - b.t);
  window.SHOTS = { layers, spots, fx };
})();
