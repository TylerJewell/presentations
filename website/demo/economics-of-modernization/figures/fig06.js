/* Figure 5: multi-year programs fold into projects that fit inside a year. The roadmap holds a modernization
   program across four years and the initiatives that wait on it. The program folds into short projects running
   side by side, and the initiatives that waited move a year earlier. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Multi-year programs split into projects that each finish within a year.');
  const L = fr.layer;
  window.DURATION = 13;

  const rm = FX.roadmap(L, { x: 520, y: 360, w: 1250, h: 600 });
  const lab = (y, text) => F.label(L, { x: 150, y: y + 30, text, size: 26, weight: 500, colour: C.INK2 });
  const ROW = [380, 470, 560, 690, 780, 870];

  // The program and the short projects it folds into.
  const progT = lab(ROW[0], 'Modernization');
  const program = FX.rect(L, { x: rm.X(0.05), y: ROW[0] + 6, width: 0, height: 36, rx: 4, fill: C.INK3 });
  const PROJ = [[0.05, 0.3, 0], [0.2, 0.45, 1], [0.35, 0.65, 2], [0.5, 0.8, 0], [0.6, 0.95, 1]];
  const projects = PROJ.map(([s, e, r]) => ({ r: FX.rect(L, { x: rm.X(s), y: ROW[r] + 6, width: 0, height: 36, rx: 4, fill: C.Y }), s, e }));

  // Initiatives that wait on legacy changes: they start in 2028 behind the program, and move into 2027.
  const INIT = [['Agent-assisted claims', 2.1, 2.9], ['Real-time pricing', 2.3, 3.2], ['New product launch', 2.6, 3.6]];
  const initT = INIT.map(([n], i) => lab(ROW[3 + i], n));
  const inits = INIT.map(([, s, e], i) => ({ r: FX.rect(L, { x: rm.X(s), y: ROW[3 + i] + 6, width: rm.X(e) - rm.X(s), height: 36, rx: 4, fill: 'none', stroke: C.INK, 'stroke-width': 1.75 }), s, e }));
  const waitT = F.label(L, { x: rm.X(2.1), y: 680, text: 'Waiting on legacy changes', size: 21, colour: C.INK3 });
  const fn = FX.note(fr.el, 'Public-sector IT projects take 24% longer than planned on average (Flyvbjerg and Budzier, 1,355 projects).');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    rm.set(M.prog(t, 0.8, 0.8));
    progT.set(M.prog(t, 1.2, 0.5));
    const fold = M.p(t, 6.0, 1.8, 'inOutCubic');
    program.setAttribute('width', ((rm.X(2.9) - rm.X(0.05)) * M.p(t, 1.6, 1.6, 'inOutCubic')).toFixed(1));
    program.style.opacity = (1 - fold).toFixed(3);
    projects.forEach((p, i) => {
      const k = M.p(t, 6.4 + 0.25 * i, 0.9, 'inOutCubic');
      p.r.setAttribute('width', ((rm.X(p.e) - rm.X(p.s)) * k).toFixed(1));
    });
    initT.forEach((l, i) => l.set(M.prog(t, 3.2 + 0.3 * i, 0.5)));
    const move = M.p(t, 8.8, 2.0, 'inOutCubic');
    inits.forEach((b, i) => {
      F.show(b.r, M.prog(t, 3.4 + 0.3 * i, 0.5));
      b.r.setAttribute('x', (rm.X(b.s - 1.0 * move)).toFixed(1));
      b.r.setAttribute('fill', move > 0.98 ? C.Y : 'none');
      b.r.setAttribute('stroke', move > 0.98 ? C.Y : C.INK);
    });
    waitT.set(M.prog(t, 4.4, 0.5) * (1 - move));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
