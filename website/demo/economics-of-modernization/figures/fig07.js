/* Figure 6: the 2027 roadmap takes in work planned for later years and work that was never planned. Short legacy
   modernization projects finish in 2026; initiatives planned for 2028 and 2029 move into 2027; and two initiatives
   that were never on the roadmap appear in 2027. The initiatives are drawn as examples. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'The 2027 roadmap takes in work planned for later years and work that was never planned.');
  const L = fr.layer;
  window.DURATION = 14;

  const rm = FX.roadmap(L, { x: 720, y: 360, w: 1050, h: 620 });
  const lab = (y, text, colour = C.INK2) => F.label(L, { x: 150, y: y + 30, text, size: 25, weight: 500, colour });
  const ROW = [380, 450, 560, 630, 700, 820, 890];

  // Beat 1: short modernization projects in 2026.
  const modT = lab(ROW[0], 'Legacy modernization');
  const PROJ = [[0.05, 0.3, 0], [0.25, 0.5, 1], [0.45, 0.72, 0], [0.62, 0.92, 1]];
  const projects = PROJ.map(([s, e, r]) => ({ r: FX.rect(L, { x: rm.X(s), y: ROW[r] + 6, width: 0, height: 34, rx: 4, fill: C.INK }), s, e }));

  // Beat 2: initiatives planned for 2028 and 2029 move into 2027.
  const INIT = [['Agent-assisted claims', 2.1, 2.7], ['Real-time pricing', 2.3, 2.95], ['New product launch', 3.1, 3.85]];
  const initT = INIT.map(([n], i) => lab(ROW[2 + i], n));
  const inits = INIT.map(([, s, e], i) => ({ r: FX.rect(L, { x: rm.X(s), y: ROW[2 + i] + 6, width: rm.X(e) - rm.X(s), height: 34, rx: 4, fill: 'none', stroke: C.INK, 'stroke-width': 1.75 }), s, e }));
  const SHIFT = [1.05, 1.15, 2.0];

  // Beat 3: initiatives that were never on the roadmap.
  const NEW = [['Real-time underwriting', 1.25, 1.75], ['Customer self-service on the new services', 1.4, 1.95]];
  const newT = NEW.map(([n], i) => lab(ROW[5 + i], n, C.Y));
  const news = NEW.map(([, s, e], i) => FX.rect(L, { x: rm.X(s), y: ROW[5 + i] + 6, width: rm.X(e) - rm.X(s), height: 34, rx: 4, fill: 'none', stroke: C.Y, 'stroke-width': 2, 'stroke-dasharray': '1' }));
  const newHead = F.label(L, { x: 150, y: ROW[5] - 22, text: 'Not on the roadmap before', caps: true, size: 19, weight: 600, colour: C.Y });
  const fn = FX.note(fr.el, 'Initiatives are drawn as examples.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    rm.set(M.prog(t, 0.8, 0.8));
    modT.set(M.prog(t, 1.2, 0.5));
    projects.forEach((p, i) => p.r.setAttribute('width', ((rm.X(p.e) - rm.X(p.s)) * M.p(t, 1.6 + 0.35 * i, 0.9, 'inOutCubic')).toFixed(1)));

    initT.forEach((l, i) => l.set(M.prog(t, 3.4 + 0.25 * i, 0.5)));
    const move = M.p(t, 5.0, 2.2, 'inOutCubic');
    inits.forEach((b, i) => {
      F.show(b.r, M.prog(t, 3.6 + 0.25 * i, 0.5));
      b.r.setAttribute('x', rm.X(b.s - SHIFT[i] * move).toFixed(1));
      const here = move > 0.98;
      b.r.setAttribute('fill', here ? C.Y : 'none');
      b.r.setAttribute('stroke', here ? C.Y : C.INK);
    });

    newHead.set(M.prog(t, 8.2, 0.5));
    newT.forEach((l, i) => l.set(M.prog(t, 8.6 + 0.4 * i, 0.5)));
    news.forEach((r, i) => {
      r.setAttribute('pathLength', '1');
      F.drawn(r, M.prog(t, 8.8 + 0.4 * i, 1.0));
    });
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
