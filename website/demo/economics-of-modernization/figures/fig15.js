/* Figure 14: the tokens a rebuild used did not rise with the size of the system. Ten measured points, one per full
   rebuild, placed by lines of source and tokens used, appear from the smallest system to the largest. Two dashed lines
   then mark the lowest and highest token counts across the whole width. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'The tokens a rebuild used did not rise with the size of the system.');
  const L = fr.layer;
  window.DURATION = 12;

  // Lines of source and tokens (billions) for the ten full rebuilds, from the port metrics.
  const PORTS = [[8898, 0.755], [9713, 0.769], [16783, 2.148], [19225, 0.802], [20770, 1.219], [21353, 1.740],
    [23383, 1.287], [43992, 0.491], [53667, 1.153], [63053, 1.233]];
  const X0 = 300, X1 = 1700, XMAX = 70000, BASE = 900, TOP = 400, YMAX = 2.5;
  const px = (n) => X0 + (X1 - X0) * n / XMAX;
  const py = (b) => BASE - (BASE - TOP) * b / YMAX;

  const grid = [0.5, 1, 1.5, 2, 2.5].map((b) => ({
    line: FX.path(L, { d: `M${X0} ${py(b)}H${X1}`, stroke: C.INK3, 'stroke-width': 1, opacity: 0.35 }),
    lab: F.label(L, { x: X0 - 18, y: py(b) + 8, text: `${b} billion`, size: 22, colour: C.INK2, anchor: 'end' }),
  }));
  const axis = FX.path(L, { d: `M${X0} ${BASE}H${X1}`, stroke: C.INK3, 'stroke-width': 1.5, pathLength: 1, 'stroke-dasharray': 1 });
  const ticks = [0, 20000, 40000, 60000].map((n) =>
    F.label(L, { x: px(n), y: BASE + 40, text: n.toLocaleString('en-US'), size: 22, colour: C.INK2, anchor: 'middle' }));
  const xT = F.label(L, { x: X1, y: BASE + 84, text: 'Lines of source in the system', size: 24, colour: C.INK2, anchor: 'end' });
  const yT = F.label(L, { x: X0 - 18, y: TOP - 40, text: 'Tokens used by the rebuild', size: 24, colour: C.INK2, anchor: 'start' });

  const lo = Math.min(...PORTS.map((p) => p[1])), hi = Math.max(...PORTS.map((p) => p[1]));
  const bandLo = FX.path(L, { d: `M${X0} ${py(lo)}H${X1}`, stroke: C.Y, 'stroke-width': 1.5, 'stroke-dasharray': '8 8' });
  const bandHi = FX.path(L, { d: `M${X0} ${py(hi)}H${X1}`, stroke: C.Y, 'stroke-width': 1.5, 'stroke-dasharray': '8 8' });
  const bandT = F.label(L, { x: X1, y: py(hi) - 18, text: '0.49 to 2.15 billion tokens a rebuild', size: 30, weight: 600, colour: C.Y, anchor: 'end' });
  bandT.t.classList.add('halo');

  const dots = PORTS.map(([n, b]) => FX.el(L, 'circle', { cx: px(n), cy: py(b), r: 13, fill: C.Y }));
  const fn = FX.note(fr.el, 'Ten open-source systems rebuilt in full with Akka Specify, August and September 2026. Measured.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    F.drawn(axis, M.prog(t, 0.8, 1.0));
    grid.forEach((g, i) => { F.show(g.line, M.prog(t, 1.0 + 0.08 * i, 0.5)); g.lab.set(M.prog(t, 1.1 + 0.08 * i, 0.5)); });
    ticks.forEach((k, i) => k.set(M.prog(t, 1.2 + 0.08 * i, 0.5)));
    xT.set(M.prog(t, 1.5, 0.5));
    yT.set(M.prog(t, 1.5, 0.5));
    dots.forEach((d, i) => F.show(d, M.prog(t, 2.4 + 0.35 * i, 0.4)));
    F.show(bandLo, M.prog(t, 6.6, 0.6));
    F.show(bandHi, M.prog(t, 6.6, 0.6));
    bandT.set(M.prog(t, 7.0, 0.6));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
