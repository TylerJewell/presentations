/* Figure 11: capabilities with a lot of state move last. One legacy system's capabilities move to the new system in
   order: read-only first, rules with little state next, and the stateful capability last. The time axis is drawn,
   not measured. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Capabilities with a lot of state move last.');
  const L = fr.layer;
  window.DURATION = 13;

  const ROWS = [['Policy questions', 'Reads only', 0.3], ['Commission calculations', 'Rules, little state', 0.58], ['Payments', 'A lot of state', 0.95]];
  const X0 = 720, X1 = 1770, Y = [380, 520, 660];
  const names = ROWS.map(([n, k], i) => ({
    n: F.label(L, { x: 150, y: Y[i] + 30, text: n, size: 30, weight: 600, colour: C.INK }),
    k: F.label(L, { x: 150, y: Y[i] + 66, text: k, size: 22, colour: C.INK3 }),
  }));
  const bars = ROWS.map(([, , end], i) => ({ r: FX.rect(L, { x: X0, y: Y[i] + 6, width: 0, height: 44, rx: 4, fill: 'none', stroke: C.INK, 'stroke-width': 1.75 }), end, i }));
  const done = ROWS.map((_, i) => F.label(L, { x: 0, y: Y[i] + 38, text: 'Moved', size: 22, weight: 600, colour: C.Y }));
  const axis = FX.path(L, { d: `M${X0} 790H${X1}`, stroke: C.INK3, 'stroke-width': 1.5, pathLength: 1, 'stroke-dasharray': 1 });
  const axT = F.label(L, { x: X1, y: 830, text: 'Time', size: 22, colour: C.INK3, anchor: 'end' });
  const note = FX.txt(fr.el, { x: 150, y: 870, w: 1620, html: 'Read-only capabilities can be checked against the original without writing to the data.' });

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    names.forEach((n, i) => { n.n.set(M.prog(t, 0.8 + 0.3 * i, 0.5)); n.k.set(M.prog(t, 1.0 + 0.3 * i, 0.5)); });
    F.drawn(axis, M.prog(t, 1.6, 1.0));
    axT.set(M.prog(t, 2.2, 0.5));
    const run = M.p(t, 2.6, 7.4, 'inOutCubic');
    bars.forEach((b, i) => {
      const k = Math.min(run / b.end, 1);
      const w = (X1 - X0) * b.end * k;
      b.r.setAttribute('width', Math.max(0, w).toFixed(1));
      const moved = run >= b.end;
      b.r.setAttribute('fill', moved ? C.Y : 'none');
      b.r.setAttribute('stroke', moved ? C.Y : C.INK);
      done[i].t.setAttribute('x', (X0 + w + 18).toFixed(1));
      done[i].set(moved ? 1 : 0);
    });
    note.set(M.prog(t, 10.4, 0.7));
  };
})();
