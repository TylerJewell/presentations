/* Figure 12: the specification, the components and the runtime are fixed before code is generated. The factory
   line of the commercial: the specification, the Akka components a system may be built from, and the runtime band
   with the properties every system built from those components receives. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'The specification, the components and the runtime are fixed before code is generated.');
  const L = fr.layer;
  window.DURATION = 12;

  const spec = F.block(L, { x: 150, y: 360, w: 420, h: 320, label: 'Specification' });
  const specL = ['Business rules', 'Decisions', 'Tests'].map((s, i) => F.label(L, { x: 176, y: 460 + i * 60, text: s, size: 28, weight: 500, colour: C.INK2 }));

  const comp = F.akkaSystem(L, { x: 700, y: 360, w: 520, h: 320, label: 'Components', colour: C.INK,
    nodes: [['agent', 70, 140], ['workflow', 190, 140], ['entity', 310, 140], ['view', 430, 140], ['consumer', 130, 240], ['timer', 250, 240], ['endpoint', 370, 240]],
    edges: [], size: 44 });
  const compT = ['Agent', 'Workflow', 'Entity', 'View'].map((s, i) => F.label(L, { x: 770 + i * 120, y: 548, text: s, size: 17, colour: C.INK3, anchor: 'middle' }));

  const code = F.block(L, { x: 1350, y: 360, w: 420, h: 320, label: 'Generated code', colour: C.Y });
  const codeL = F.label(L, { x: 1376, y: 470, text: 'Only from the components', size: 28, weight: 500, colour: C.Y });
  const a1 = F.rail(L, { d: 'M570 520H700', dots: 1, dot: 5 }), a2 = F.rail(L, { d: 'M1220 520H1350', dots: 1, dot: 5 });

  // The runtime band under all three.
  const band = FX.path(L, { d: 'M150 800H1770', stroke: C.Y, 'stroke-width': 2.5, pathLength: 1, 'stroke-dasharray': 1 });
  const bandT = F.label(L, { x: 150, y: 776, text: 'The Akka runtime', caps: true, size: 19, weight: 600, colour: C.Y });
  const PROPS = ['Durability', 'Replication', 'Failover', 'Scaling'];
  const props = PROPS.map((p, i) => F.label(L, { x: 150 + i * 405, y: 860, text: p, size: 30, weight: 600, colour: C.INK }));
  const fn = FX.note(fr.el, 'Every system built from Akka SDK components receives these properties from the runtime.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    spec.set(M.prog(t, 0.8, 0.9));
    specL.forEach((s, i) => s.set(M.prog(t, 1.4 + 0.25 * i, 0.5)));
    a1.set(M.prog(t, 2.4, 0.5), t);
    comp.set(M.p(t, 2.6, 1.8));
    compT.forEach((s, i) => s.set(M.prog(t, 3.6 + 0.15 * i, 0.4)));
    a2.set(M.prog(t, 4.6, 0.5), t);
    code.set(M.prog(t, 4.9, 0.9));
    codeL.set(M.prog(t, 5.5, 0.5));
    F.drawn(band, M.prog(t, 6.4, 1.4));
    bandT.set(M.prog(t, 6.6, 0.5));
    props.forEach((p, i) => p.set(M.prog(t, 7.4 + 0.35 * i, 0.5), 10));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
