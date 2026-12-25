/* Figure 6: a modernized system keeps its specification, decisions and tests beside its code. The system opens into
   the three records, a requirement is traced to its task and its test, and a later change runs through the same
   steps as the rebuild. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A modernized system keeps its specification, decisions and tests beside its code.');
  const L = fr.layer;
  window.DURATION = 13;

  const COLS = [
    ['Specification', ['A loan over the product limit is refused', 'An approver cannot approve their own application']],
    ['Decisions', ['Follow the written policy limit', 'Signed by the owner of lending']],
    ['Tests', ['Applications at each product limit', 'Same answers as the original']],
    ['Code', ['Java, built from Akka components', 'Changed only through the specification']],
  ];
  const X = [150, 570, 990, 1410], Y = 330, W = 360, H = 330;
  const blocks = COLS.map(([name, lines], i) => ({
    b: F.block(L, { x: X[i], y: Y, w: W, h: H, label: name, colour: i === 3 ? C.Y : C.INK }),
    ls: lines.map((s, j) => {
      const n = M.html(`<div style="position:absolute;left:${X[i] + 24}px;top:${Y + 84 + j * 112}px;width:${W - 48}px;font:500 24px/1.3 var(--sans);color:var(--ink-2)">${s}</div>`);
      fr.el.appendChild(n);
      return { set: (a, dy) => F.show(n, a, dy) };
    }),
  }));
  // The trace runs from each record to the next along the foot of the blocks.
  const trace = [0, 1, 2].map((i) => F.rail(L, { d: `M${X[i] + W} ${Y + H - 50}H${X[i + 1]}`, dots: 1, speed: 0.5, dot: 5, phase: i * 0.3 }));

  // A later change runs through the same steps.
  const STEPS = ['Specify', 'Plan', 'Build', 'Test', 'Release'];
  const SY = 820, sx = (i) => 300 + i * 330;
  const stepLine = FX.path(L, { d: `M${sx(0)} ${SY}H${sx(4)}`, stroke: C.INK3, 'stroke-width': 1.75, pathLength: 1, 'stroke-dasharray': 1 });
  const stepMarks = STEPS.map((s, i) => ({ c: FX.el(L, 'circle', { cx: sx(i), cy: SY, r: 8, fill: '#000', stroke: C.INK, 'stroke-width': 1.75 }),
    t: F.label(L, { x: sx(i), y: SY + 48, text: s, caps: true, size: 19, weight: 600, colour: C.INK2, anchor: 'middle' }) }));
  const later = F.label(L, { x: 150, y: SY - 40, text: 'A later change runs through the same steps', size: 26, weight: 600, colour: C.INK });
  const dot = FX.el(L, 'circle', { cx: sx(0), cy: SY, r: 9, fill: C.Y });
  const fn = FX.note(fr.el, 'Examples from the recorded loan-servicing rebuild in the modernize film on akka.io.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    blocks.forEach((b, i) => {
      b.b.set(M.prog(t, 0.9 + 0.6 * i, 0.9));
      b.ls.forEach((l, j) => l.set(M.prog(t, 1.5 + 0.6 * i + 0.25 * j, 0.6), 8));
    });
    trace.forEach((r, i) => r.set(M.prog(t, 4.0 + 0.4 * i, 0.6), t));
    later.set(M.prog(t, 6.4, 0.6));
    F.drawn(stepLine, M.prog(t, 6.6, 1.0));
    stepMarks.forEach((m, i) => { F.show(m.c, M.prog(t, 6.8 + 0.2 * i, 0.4)); m.t.set(M.prog(t, 6.9 + 0.2 * i, 0.4)); });
    const run = M.p(t, 8.4, 3.4, 'inOutCubic');
    dot.setAttribute('cx', M.lerp(sx(0), sx(4), run).toFixed(1));
    F.show(dot, M.prog(t, 8.2, 0.3));
    stepMarks.forEach((m, i) => {
      const passed = run * 4 >= i - 0.02 && t > 8.4;
      m.c.setAttribute('fill', passed ? C.Y : '#000');
      m.c.setAttribute('stroke', passed ? C.Y : C.INK);
    });
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
