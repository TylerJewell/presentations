/* Figure 1: a legacy system can be rebuilt and cleared for release in days. One line runs from the legacy system to
   release-ready. A point of light travels it, and each check on the way turns from grey to a tick as the light
   passes. Two clocks show the insurer's measured times: the first counts to a working version at the "Rebuilt"
   station, and the second counts on to release-ready, where the readiness check passed. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A legacy system can be rebuilt and cleared for release in days.');
  const L = fr.layer;
  window.DURATION = 13;

  const Y = 620, X0 = 300, X1 = 1620, STEP = (X1 - X0) / 6;
  const STATIONS = ['Behavior observed', 'Conflicts signed by the owner', 'Rebuilt', 'Same answers as the original', 'Exit conditions met'];
  const sx = (i) => X0 + STEP * (i + 1);

  const line = FX.path(L, { d: `M${X0} ${Y}H${X1}`, stroke: C.INK3, 'stroke-width': 2, pathLength: 1, 'stroke-dasharray': 1 });
  const lit = FX.path(L, { d: `M${X0} ${Y}H${X0}`, stroke: C.Y, 'stroke-width': 2.5 });
  const start = FX.el(L, 'circle', { cx: X0, cy: Y, r: 12, fill: C.INK });
  const end = FX.el(L, 'circle', { cx: X1, cy: Y, r: 12, fill: '#000', stroke: C.INK3, 'stroke-width': 2 });
  const startT = F.label(L, { x: X0, y: Y - 40, text: 'Legacy system', size: 30, weight: 600, colour: C.INK, anchor: 'middle' });
  const endT = F.label(L, { x: X1, y: Y - 40, text: 'Release-ready', size: 30, weight: 600, colour: C.INK3, anchor: 'middle' });

  // Each station is a small ring that becomes a tick once the light has passed it. The parity check is a match,
  // so its tick is green; the others are white.
  const st = STATIONS.map((s, i) => {
    const x = sx(i), colour = i === 3 ? C.GREEN : C.INK;
    const ring = FX.el(L, 'circle', { cx: x, cy: Y, r: 15, fill: '#000', stroke: C.INK3, 'stroke-width': 1.75 });
    const tick = FX.path(L, { d: `M${x - 7} ${Y}l5 5l9 -10`, fill: 'none', stroke: '#000', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    const lab = F.label(L, { x, y: Y + (i % 2 ? 108 : 62), text: s, size: 24, weight: 500, colour: C.INK2, anchor: 'middle' });
    return { x, ring, tick, lab, colour };
  });
  const dot = FX.el(L, 'circle', { cx: X0, cy: Y, r: 10, fill: C.Y });

  const clock = F.label(L, { x: sx(2), y: 450, text: '', size: 46, weight: 700, colour: C.Y, anchor: 'middle' });
  const leader = FX.path(L, { d: `M${sx(2)} 476V${Y - 24}`, stroke: C.Y, 'stroke-width': 1.5 });
  const clock2 = F.label(L, { x: X1 + 12, y: 340, text: '', size: 46, weight: 700, colour: C.Y, anchor: 'end' });
  const leader2 = FX.path(L, { d: `M${X1} 366V538`, stroke: C.Y, 'stroke-width': 1.5 });
  const fn = FX.note(fr.el, 'A Fortune Global 500 insurer’s mainframe system of 895 COBOL programs reached a working version in about 24 hours and passed its readiness check in 96 hours.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    F.drawn(line, M.prog(t, 0.8, 1.2));
    F.show(start, M.prog(t, 0.8, 0.4));
    F.show(end, M.prog(t, 1.6, 0.4));
    startT.set(M.prog(t, 0.9, 0.5));
    endT.set(M.prog(t, 1.7, 0.5));
    st.forEach((s, i) => { F.show(s.ring, M.prog(t, 1.4 + 0.15 * i, 0.4)); s.lab.set(M.prog(t, 1.6 + 0.15 * i, 0.5)); });

    // The light travels at an even pace from the legacy system to release-ready.
    const u = M.p(t, 3.0, 7.0, 'inOutCubic');
    const x = M.lerp(X0, X1, u);
    dot.setAttribute('cx', x.toFixed(1));
    F.show(dot, M.prog(t, 2.8, 0.3));
    lit.setAttribute('d', `M${X0} ${Y}H${x.toFixed(1)}`);
    st.forEach((s) => {
      const on = x >= s.x;
      s.ring.setAttribute('fill', on ? s.colour : '#000');
      s.ring.setAttribute('stroke', on ? s.colour : C.INK3);
      s.tick.style.opacity = on ? '1' : '0';
      s.lab.t.setAttribute('fill', on ? C.INK : C.INK2);
    });
    const done = u >= 1;
    end.setAttribute('fill', done ? C.Y : '#000');
    end.setAttribute('stroke', done ? C.Y : C.INK3);
    endT.t.setAttribute('fill', done ? C.Y : C.INK3);

    // The first count runs while the light travels to "Rebuilt" and stays there once it has passed. The second
    // starts at "Rebuilt" and runs on to release-ready.
    const k = Math.min(1, (x - X0) / (sx(2) - X0));
    const hours = Math.round(24 * k);
    clock.t.textContent = k >= 1 ? 'About 24 hours to a working version' : `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
    clock.set(M.prog(t, 2.8, 0.5));
    F.show(leader, M.prog(t, 2.8, 0.5));
    const k2 = Math.max(0, Math.min(1, (x - sx(2)) / (X1 - sx(2))));
    const hours2 = Math.round(24 + 72 * k2);
    clock2.t.textContent = done ? '96 hours to release-ready' : `${hours2} hours`;
    clock2.set(Math.min(1, k2 * 8));
    F.show(leader2, done ? 1 : 0);
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
