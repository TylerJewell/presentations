/* Figure 28: one governance covers the modernization and the system it produces. The Akka Agentic AI Platform is
   drawn as one outline: its governance layer across the top, its runtime layer across the bottom. Between them, on
   the left, a modernization runs through the Akka Specify stations, pauses at its spending limit and resumes when the
   owner approves; the governance layer lights over it. The replacement then ships into the right half as an Akka
   system, and the same governance layer lights over it. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'One governance covers the modernization and the system it produces.');
  const L = fr.layer;
  window.DURATION = 13;

  const PX = 150, PW = 1620, IX = 180, IW = 1560, MID = 960;
  const plat = FX.el(L, 'rect', { x: PX, y: 290, width: PW, height: 680, rx: 14, fill: 'none', stroke: C.Y, 'stroke-width': 2, pathLength: 1, 'stroke-dasharray': 1 });
  const platT = F.label(L, { x: PX + 24, y: 328, text: 'Akka Agentic AI Platform', size: 21, weight: 700, colour: C.Y, caps: true });

  // Governance layer across the top, lit separately over each half.
  const GY = 348, GH = 110;
  const litL = FX.el(L, 'rect', { x: IX, y: GY, width: MID - IX, height: GH, fill: C.Y, opacity: 0 });
  const litR = FX.el(L, 'rect', { x: MID, y: GY, width: IX + IW - MID, height: GH, fill: C.Y, opacity: 0 });
  const govR = FX.el(L, 'rect', { x: IX, y: GY, width: IW, height: GH, rx: 10, fill: 'none', stroke: C.Y, 'stroke-width': 1.5 });
  const govT = F.label(L, { x: IX + 22, y: GY + 32, text: 'Governance', size: 17, weight: 600, colour: C.Y, caps: true });
  const govI = ['Identity', 'Policy', 'Spending limit', 'Record'].map((text, j) =>
    F.label(L, { x: IX + 195 + j * 390, y: GY + 82, text, size: 30, weight: 700, colour: C.INK, anchor: 'middle' }));

  // Runtime layer across the bottom.
  const RY = 830, RH = 116;
  const rtR = FX.el(L, 'rect', { x: IX, y: RY, width: IW, height: RH, rx: 10, fill: 'none', stroke: C.INK3, 'stroke-width': 1.5 });
  const rtT = F.label(L, { x: IX + 22, y: RY + 32, text: 'Runtime', size: 17, weight: 600, colour: C.INK2, caps: true });
  const rtI = ['Durability', 'Ordering', 'Recovery', 'Replication and scaling'].map((text, j) =>
    F.label(L, { x: IX + 195 + j * 390, y: RY + 82, text, size: 26, weight: 600, colour: C.INK2, anchor: 'middle' }));

  // Between the layers: the modernization on the left, the system in production on the right.
  const div = FX.path(L, { d: `M${MID} ${GY + GH + 14}V${RY - 14}`, stroke: C.INK3, 'stroke-width': 1.5, 'stroke-dasharray': '6 8' });
  const leftT = F.label(L, { x: IX + 22, y: 510, text: 'Akka Specify: the modernization', size: 17, weight: 600, colour: C.INK2, caps: true });
  const rightT = F.label(L, { x: MID + 30, y: 510, text: 'The system in production', size: 17, weight: 600, colour: C.INK2, caps: true });

  const SY = 680, SX0 = 230, SX1 = 860;
  const STATIONS = ['Discover', 'Specify', 'Plan', 'Implement', 'Conform'];
  const sx = (i) => SX0 + (SX1 - SX0) * i / (STATIONS.length - 1);
  const line = FX.path(L, { d: `M${SX0} ${SY}H${SX1}`, stroke: C.INK3, 'stroke-width': 2, pathLength: 1, 'stroke-dasharray': 1 });
  const lit = FX.path(L, { d: `M${SX0} ${SY}H${SX0}`, stroke: C.Y, 'stroke-width': 2.5 });
  const st = STATIONS.map((text, i) => ({
    ring: FX.el(L, 'circle', { cx: sx(i), cy: SY, r: 11, fill: '#000', stroke: C.INK3, 'stroke-width': 1.75 }),
    lab: F.label(L, { x: sx(i), y: SY + 50, text, size: 22, weight: 500, colour: C.INK2, anchor: 'middle' }),
  }));
  const dot = FX.el(L, 'circle', { cx: SX0, cy: SY, r: 10, fill: C.Y });
  const pause = F.label(L, { x: sx(3), y: SY - 40, text: '', size: 22, weight: 600, colour: C.Y, anchor: 'middle' });

  const ship = FX.path(L, { d: `M${SX1 + 24} ${SY}H${MID + 50}`, stroke: C.Y, 'stroke-width': 2, pathLength: 1, 'stroke-dasharray': 1 });
  const sys = F.akkaSystem(L, { x: MID + 60, y: 545, w: 690, h: 250, label: 'The replacement', colour: C.Y,
    nodes: [['endpoint', 110, 145], ['workflow', 270, 145], ['entity', 430, 145], ['view', 590, 145]], edges: [[0, 1], [1, 2], [2, 3]], size: 46 });

  const fn = FX.note(fr.el, 'Source: Akka Agentic AI Platform. The scene shows five of the nine Akka Specify stations.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    F.drawn(plat, M.prog(t, 0.6, 1.0));
    platT.set(M.prog(t, 0.9, 0.5));
    F.show(govR, M.prog(t, 1.2, 0.4)); govT.set(M.prog(t, 1.2, 0.4));
    govI.forEach((g, j) => g.set(M.prog(t, 1.3 + j * 0.12, 0.4)));
    F.show(rtR, M.prog(t, 1.6, 0.4)); rtT.set(M.prog(t, 1.6, 0.4));
    rtI.forEach((r, j) => r.set(M.prog(t, 1.7 + j * 0.1, 0.4)));
    F.show(div, M.prog(t, 2.0, 0.5));
    leftT.set(M.prog(t, 2.1, 0.5));
    rightT.set(M.prog(t, 2.2, 0.5));
    F.drawn(line, M.prog(t, 2.3, 0.8));
    st.forEach((s, i) => { F.show(s.ring, M.prog(t, 2.4 + i * 0.1, 0.3)); s.lab.set(M.prog(t, 2.5 + i * 0.1, 0.4)); });

    // Governance lights over the modernization while it runs.
    litL.setAttribute('opacity', (0.12 * M.prog(t, 2.9, 0.6)).toFixed(3));

    // The work travels, pauses at its spending limit before Implement, resumes on approval, and reaches Conform.
    const a = M.p(t, 3.2, 1.6, 'inOutCubic'), b = M.p(t, 6.4, 1.8, 'inOutCubic');
    const x = t < 6.4 ? M.lerp(SX0, sx(3) - 30, a) : M.lerp(sx(3) - 30, SX1, b);
    dot.setAttribute('cx', x.toFixed(1));
    F.show(dot, M.prog(t, 3.0, 0.3));
    lit.setAttribute('d', `M${SX0} ${SY}H${x.toFixed(1)}`);
    st.forEach((s, i) => {
      const on = x >= sx(i) - 1;
      s.ring.setAttribute('fill', on ? C.INK : '#000');
      s.ring.setAttribute('stroke', on ? C.INK : C.INK3);
      s.lab.t.setAttribute('fill', on ? C.INK : C.INK2);
    });
    const paused = t >= 4.8 && t < 6.4;
    pause.t.textContent = t < 5.6 ? 'Paused at the spending limit' : 'The owner approves';
    pause.t.setAttribute('fill', t < 5.6 ? C.Y : C.GREEN);
    pause.set(paused ? M.prog(t, 4.8, 0.3) : (t >= 6.4 ? 1 - M.prog(t, 6.4, 0.4) : 0));
    govI[2].t.setAttribute('fill', paused && t < 5.6 ? C.Y : C.INK);

    // The replacement ships into the right half, and the same governance lights over it.
    F.drawn(ship, M.prog(t, 8.4, 0.6));
    sys.set(M.p(t, 8.8, 1.4));
    litR.setAttribute('opacity', (0.12 * M.prog(t, 10.0, 0.6)).toFixed(3));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
