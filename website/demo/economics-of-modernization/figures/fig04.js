/* Figure 3: modernizing a system now costs a fraction of its annual operating cost. Each column is one system's yearly run cost. A
   line marks the cost of modernizing one system. When the line is a multi-year program, only the costliest systems
   stand above it; when it is a rebuild, most do, and they light. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Modernizing a system now costs a fraction of its annual operating cost.');
  const L = fr.layer;
  window.DURATION = 13;

  const BASE = 960, X0 = 150, X1 = 1770, N = 36;
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const H = Array.from({ length: N }, () => 70 + Math.pow(rnd(), 1.7) * 470);
  const step = (X1 - X0) / N;
  const cols = H.map((h, i) => {
    const x = X0 + step * (i + 0.5);
    return { h, x, line: FX.path(L, { d: `M${x} ${BASE}V${BASE - h}`, stroke: C.INK3, 'stroke-width': 3, pathLength: 1, 'stroke-dasharray': 1 }),
      dot: FX.el(L, 'circle', { cx: x, cy: BASE - h, r: 9, fill: '#000', stroke: C.INK, 'stroke-width': 1.75 }) };
  });
  const axis = FX.path(L, { d: `M${X0} ${BASE}H${X1}`, stroke: C.INK3, 'stroke-width': 1.5, pathLength: 1, 'stroke-dasharray': 1 });
  const axT = F.label(L, { x: X0, y: BASE + 44, text: 'Each column is one system’s yearly run cost', size: 24, colour: C.INK2 });

  const HIGH = BASE - 500, LOW = BASE - 95;
  const thr = FX.path(L, { d: `M${X0} 0H${X1}`, stroke: C.Y, 'stroke-width': 2.5 });
  const thrT = F.label(L, { x: X1, y: 0, text: '', size: 26, weight: 600, colour: C.Y, anchor: 'end' });
  thrT.t.classList.add('halo');
  const count = F.label(L, { x: X0, y: 330, text: '', size: 30, weight: 600, colour: C.INK });
  const fn = FX.note(fr.el, 'The portfolio is drawn. The two levels of the line come from the worked examples in the article.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    F.drawn(axis, M.prog(t, 0.8, 1.0));
    axT.set(M.prog(t, 1.2, 0.6));
    cols.forEach((c, i) => {
      F.drawn(c.line, M.p(t, 1.2 + i * 0.04, 0.9));
      F.show(c.dot, M.prog(t, 1.6 + i * 0.04, 0.4));
    });
    const fall = M.p(t, 6.0, 3.2, 'inOutCubic');
    const y = M.lerp(HIGH, LOW, fall);
    thr.setAttribute('d', `M${X0} ${y}H${X1}`);
    F.show(thr, M.prog(t, 3.2, 0.6));
    thrT.t.setAttribute('y', (y - 16).toFixed(1));
    thrT.t.textContent = fall < 0.5 ? 'Cost of a multi-year program' : 'Cost of a rebuild';
    thrT.set(M.prog(t, 3.4, 0.6) * (1 - 2.2 * Math.min(fall, 1 - fall)));
    let lit = 0;
    cols.forEach((c) => {
      const on = t > 3.6 && BASE - c.h < y;
      if (on) lit++;
      c.line.setAttribute('stroke', on ? C.Y : C.INK3);
      c.dot.setAttribute('fill', on ? C.Y : '#000');
      c.dot.setAttribute('stroke', on ? C.Y : C.INK);
    });
    // The portfolio is drawn, so the label names the systems that light and gives no count.
    count.t.textContent = 'Lit: systems that cost more to run each year than to modernize';
    count.set(M.prog(t, 4.0, 0.6));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
