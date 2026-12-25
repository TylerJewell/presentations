/* Figure 2: a black box holds up every initiative that needs a change to it. A legacy system turns opaque, a
   change request waits beside it while the initiatives that depend on it stall, and then the probes reach it from
   outside through the interfaces it already has, and it opens into its specification. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A black box delays each initiative that needs a change to it.');
  const L = fr.layer;
  window.DURATION = 14;

  // The system, and the fill that makes it a black box.
  const bx = { x: 760, y: 330, w: 420, h: 440 };
  const box = F.block(L, { ...bx, label: 'Legacy system' });
  const opaque = FX.rect(L, { x: bx.x + 1, y: bx.y + 1, width: bx.w - 2, height: bx.h - 2, rx: 9, fill: '#2a2a2a' });
  const why = F.label(L, { x: bx.x + bx.w / 2, y: bx.y + bx.h / 2 - 8, text: 'No source code', size: 26, weight: 600, colour: C.INK2, anchor: 'middle' });
  const why2 = F.label(L, { x: bx.x + bx.w / 2, y: bx.y + bx.h / 2 + 30, text: 'No one left who can explain it', size: 26, weight: 600, colour: C.INK2, anchor: 'middle' });

  // The change request waiting beside it.
  const req = F.block(L, { x: 150, y: 470, w: 420, h: 120, label: 'Change request' });
  const reqState = F.label(L, { x: 172, y: 556, text: 'Waiting', size: 26, weight: 600, colour: C.INK3 });
  const reqLine = F.rail(L, { d: 'M570 530H760', dashed: true, dots: 0 });

  // The initiatives that wait on the change, on a strip of years below.
  const rm = FX.roadmap(L, { x: 150, y: 880, w: 1620, h: 120, years: [2026, 2027, 2028, 2029] });
  const INIT = [[0.1, 1.5, 892], [0.5, 2.2, 932], [0.9, 2.9, 972]];
  const bars = INIT.map(([s, e, y]) => ({ r: FX.rect(L, { x: rm.X(s), y, width: 0, height: 22, rx: 3, fill: C.INK3 }), s, e }));
  const stall = F.label(L, { x: 1770, y: 852, text: 'Initiatives that need the change', size: 22, colour: C.INK3, anchor: 'end' });

  // The probes reach the box through its interfaces from the right, and it opens into its specification.
  const IFACES = ['Services', 'Message queues', 'Transactions', 'Database', 'Batch files'];
  const probes = IFACES.map((name, i) => {
    const y = bx.y + 80 + i * 76;
    return { r: F.rail(L, { d: `M1480 ${y}H${bx.x + bx.w}`, dots: 2, speed: 0.5, dot: 5, phase: i * 0.3 }),
      t: F.label(L, { x: 1500, y: y + 8, text: name, size: 22, colour: C.INK2 }) };
  });
  const SPEC = ['Business rules', 'Decisions', 'Tests'];
  const spec = SPEC.map((s, i) => F.label(L, { x: bx.x + 34, y: bx.y + 140 + i * 70, text: s, size: 30, weight: 600, colour: C.Y }));
  const fn = FX.note(fr.el, 'In 2020, most US states lacked staff who could change their unemployment insurance systems (GAO-23-105478).');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    const open = M.p(t, 9.2, 1.4, 'inOutCubic');
    box.set(M.prog(t, 0.8, 1.0), open > 0.5 ? { colour: C.Y, label: 'Specified system' } : {});
    opaque.style.opacity = (M.p(t, 2.0, 1.0) * (1 - open)).toFixed(3);
    why.set(M.prog(t, 2.6, 0.6) * (1 - open));
    why2.set(M.prog(t, 3.0, 0.6) * (1 - open));

    req.set(M.prog(t, 3.6, 0.8));
    reqLine.set(M.prog(t, 4.2, 0.6), t);
    reqState.set(M.prog(t, 4.4, 0.5));
    reqState.t.textContent = open > 0.5 ? 'Can now be made' : 'Waiting';
    reqState.t.setAttribute('fill', open > 0.5 ? C.Y : C.INK3);

    rm.set(M.prog(t, 4.8, 0.8));
    // Each initiative grows towards its end and stops where the change is needed; after the box opens, it finishes.
    bars.forEach((b, i) => {
      const grow = M.p(t, 5.2 + 0.3 * i, 1.6, 'inOutCubic');
      const stop = b.s + (b.e - b.s) * 0.45;
      const reach = M.lerp(b.s, stop, grow) + (b.e - stop) * M.p(t, 10.6 + 0.2 * i, 1.4, 'inOutCubic');
      b.r.setAttribute('width', Math.max(0, rm.X(reach) - rm.X(b.s)).toFixed(1));
      b.r.setAttribute('fill', open > 0.5 ? C.Y : C.INK3);
    });
    stall.set(M.prog(t, 6.8, 0.6));

    probes.forEach((p, i) => { p.r.set(M.prog(t, 7.4 + 0.25 * i, 0.9), t); p.t.set(M.prog(t, 7.4 + 0.25 * i, 0.6)); });
    spec.forEach((s, i) => s.set(M.prog(t, 10.0 + 0.3 * i, 0.6), 10));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
