/* Figure 21: on the platform, the specification and the checks cover only the business behavior. A legacy system
   holds eight concerns. The Akka Agentic AI Platform is drawn as one outline holding its layers: governance, the Akka
   components and the runtime. The four infrastructure concerns are taken over by the runtime layer and tick as
   guaranteed; the four business concerns become the top layer, the only part declared for this system and checked
   against the original. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'On the platform, the specification and the checks cover only the business behavior.');
  const L = fr.layer;
  window.DURATION = 13;

  const BUSINESS = ['Business rules', 'Processes', 'Queries', 'Interfaces'];
  const INFRA = ['State storage', 'Delivery, ordering', 'Recovery', 'Replication, scaling'];

  // The legacy system holds all eight concerns.
  const legacy = F.block(L, { x: 150, y: 300, w: 470, h: 665, label: 'Legacy system' });
  const rows = [...BUSINESS, ...INFRA].map((text, i) => F.label(L, { x: 176, y: 410 + i * 66, text, size: 28, weight: 600, colour: C.INK }));

  // The platform: one outline holding its layers.
  const PX = 740, PW = 1030, IX = 770, IW = 970;
  const plat = FX.el(L, 'rect', { x: PX, y: 300, width: PW, height: 665, rx: 14, fill: 'none', stroke: C.Y, 'stroke-width': 2, pathLength: 1, 'stroke-dasharray': 1 });
  const platT = F.label(L, { x: PX + 24, y: 338, text: 'Akka Agentic AI Platform', size: 21, weight: 700, colour: C.Y, caps: true });
  const col = (j) => IX + 22 + j * (IW / 4);

  // Top layer: this system's business behavior, declared and checked.
  const sysR = FX.el(L, 'rect', { x: IX, y: 356, width: IW, height: 112, rx: 10, fill: 'rgba(255,206,74,0.08)', stroke: C.Y, 'stroke-width': 1.5 });
  const sysT = F.label(L, { x: IX + 22, y: 388, text: 'This system: declared and checked against the original', size: 17, weight: 600, colour: C.Y, caps: true });
  const sysI = BUSINESS.map((text, j) => F.label(L, { x: col(j), y: 440, text, size: 26, weight: 600, colour: C.INK }));

  // Governance layer.
  const govR = FX.el(L, 'rect', { x: IX, y: 482, width: IW, height: 100, rx: 10, fill: 'none', stroke: C.INK3, 'stroke-width': 1.5 });
  const govT = F.label(L, { x: IX + 22, y: 512, text: 'Governance', size: 17, weight: 600, colour: C.INK2, caps: true });
  const govI = ['Identity', 'Policy', 'Spending limit', 'Record'].map((text, j) => F.label(L, { x: col(j), y: 556, text, size: 24, weight: 500, colour: C.INK2 }));

  // Components layer, drawn with the Akka component glyphs.
  const comp = F.akkaSystem(L, { x: IX, y: 596, w: IW, h: 190, label: 'Components', colour: C.INK3,
    nodes: ['agent', 'workflow', 'entity', 'view', 'consumer', 'timer', 'endpoint'].map((k, i) => [k, 80 + i * 135, 108]), edges: [], size: 42 });
  const compT = ['Agent', 'Workflow', 'Entity', 'View', 'Consumer', 'Timer', 'Endpoint'].map((s, i) =>
    F.label(L, { x: IX + 80 + i * 135, y: 596 + 166, text: s, size: 17, colour: C.INK3, anchor: 'middle' }));

  // Runtime layer: the infrastructure every system receives.
  const rtR = FX.el(L, 'rect', { x: IX, y: 800, width: IW, height: 140, rx: 10, fill: 'none', stroke: C.INK3, 'stroke-width': 1.5 });
  const rtT = F.label(L, { x: IX + 22, y: 830, text: 'Runtime: guaranteed for every system', size: 17, weight: 600, colour: C.INK2, caps: true });
  // Spaced by label width: the four runtime labels differ in length by a factor of two.
  const RTX = [792, 1015, 1285, 1465];
  const rtI = INFRA.map((text, j) => {
    const cx = RTX[j] + 12, cy = 890;
    return {
      ring: FX.el(L, 'circle', { cx, cy: cy - 8, r: 12, fill: C.GREEN }),
      tick: FX.path(L, { d: `M${cx - 5} ${cy - 8}l4 4l7 -8`, fill: 'none', stroke: '#000', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
      lab: F.label(L, { x: cx + 22, y: cy, text, size: 22, weight: 600, colour: C.INK }),
    };
  });

  const fn = FX.note(fr.el, 'Source: Akka Agentic AI Platform. The ten full rebuilds on it replaced 280,837 lines of source with 147,173.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    legacy.set(M.prog(t, 0.6, 0.8));

    // The platform and its fixed layers.
    F.drawn(plat, M.prog(t, 1.6, 1.0));
    platT.set(M.prog(t, 1.9, 0.5));
    F.show(govR, M.prog(t, 2.3, 0.4)); govT.set(M.prog(t, 2.3, 0.4));
    govI.forEach((g, j) => g.set(M.prog(t, 2.4 + j * 0.08, 0.4)));
    comp.set(M.p(t, 2.6, 1.4));
    compT.forEach((c, i) => c.set(M.prog(t, 3.2 + i * 0.06, 0.4)));
    F.show(rtR, M.prog(t, 3.4, 0.4)); rtT.set(M.prog(t, 3.4, 0.4));

    // The runtime takes over the infrastructure concerns.
    rtI.forEach((r, j) => {
      const t0 = 4.6 + j * 0.3;
      F.show(r.ring, M.prog(t, t0 + 0.3, 0.3)); F.drawn(r.tick, M.prog(t, t0 + 0.4, 0.3));
      r.lab.set(M.prog(t, t0, 0.5), 10);
    });
    // The business concerns become this system's top layer.
    F.show(sysR, M.prog(t, 6.6, 0.5)); sysT.set(M.prog(t, 6.7, 0.5));
    sysI.forEach((s, j) => s.set(M.prog(t, 7.0 + j * 0.25, 0.5), 10));

    // Each legacy concern dims once the platform or the specification holds it.
    rows.forEach((r, i) => {
      const moved = i >= 4 ? M.prog(t, 4.6 + (i - 4) * 0.3, 0.5) : M.prog(t, 7.0 + i * 0.25, 0.5);
      r.set(Math.min(M.prog(t, 0.9 + i * 0.1, 0.4), 1 - 0.75 * moved));
    });
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
