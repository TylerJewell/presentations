/* Figure 1: the article's general figures. Three columns rise in turn under a hairline each: the people's hours to a
   release-ready replacement count up to 100 to 300, the yearly operating cost falls by up to 98%, and the two parity
   checks tick. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A modernization now takes hundreds of hours and lowers the cost to operate a system.');
  const L = fr.layer;
  window.DURATION = 12;

  const X = [150, 730, 1310], W = 460, TOP = 430;
  const col = (i, t0) => ({
    rule: FX.path(L, { d: `M${X[i]} ${TOP}H${X[i] + W}`, stroke: C.INK3, 'stroke-width': 1.5, pathLength: 1, 'stroke-dasharray': 1 }),
    eyebrow: F.label(L, { x: X[i], y: TOP + 44, text: ['People’s time', 'Cost to operate', 'Checked before release'][i], size: 22, weight: 600, colour: C.INK2, caps: true }),
    t0,
  });
  const cols = [col(0, 1.4), col(1, 4.2), col(2, 7.0)];

  // Column 1: hours count up to the range.
  const hours = F.label(L, { x: X[0], y: TOP + 226, text: '', size: 112, weight: 700, colour: C.Y });
  const hoursU = F.label(L, { x: X[0], y: TOP + 280, text: 'hours', size: 40, weight: 600, colour: C.INK });
  const hoursT = F.label(L, { x: X[0], y: TOP + 336, text: 'to a release-ready replacement', size: 26, colour: C.INK2 });

  // Column 2: the operating cost falls by up to 98%.
  const upTo = F.label(L, { x: X[1], y: TOP + 112, text: 'up to', size: 30, weight: 600, colour: C.INK2 });
  const pct = F.label(L, { x: X[1], y: TOP + 226, text: '', size: 112, weight: 700, colour: C.Y });
  const pctU = F.label(L, { x: X[1], y: TOP + 280, text: 'lower each year', size: 40, weight: 600, colour: C.INK });
  const pctT = F.label(L, { x: X[1], y: TOP + 336, text: 'once the old platform is switched off', size: 26, colour: C.INK2 });

  // Column 3: two parity checks tick.
  const checks = ['Functional parity', 'Performance parity'].map((text, i) => {
    const y = TOP + 150 + i * 90, cx = X[2] + 24;
    return {
      ring: FX.el(L, 'circle', { cx, cy: y - 14, r: 22, fill: C.GREEN }),
      tick: FX.path(L, { d: `M${cx - 10} ${y - 14}l7 7l13 -15`, fill: 'none', stroke: '#000', 'stroke-width': 3.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
      lab: F.label(L, { x: X[2] + 66, y, text, size: 44, weight: 700, colour: C.INK }),
    };
  });
  const parT = F.label(L, { x: X[2], y: TOP + 336, text: 'with the original system', size: 26, colour: C.INK2 });

  const fn = FX.note(fr.el, 'Sources: notes 26 and 27.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    cols.forEach((c) => { F.drawn(c.rule, M.prog(t, c.t0 - 0.6, 0.8)); c.eyebrow.set(M.prog(t, c.t0 - 0.4, 0.5)); });

    const k1 = M.p(t, 1.4, 2.0, 'outCubic');
    hours.t.textContent = `${Math.round(100 * k1)}–${Math.round(300 * k1)}`;
    hours.set(M.prog(t, 1.4, 0.3));
    hoursU.set(M.prog(t, 1.8, 0.5));
    hoursT.set(M.prog(t, 2.4, 0.6));

    const k2 = M.p(t, 4.2, 2.0, 'outCubic');
    pct.t.textContent = `${Math.round(98 * k2)}%`;
    upTo.set(M.prog(t, 4.0, 0.5));
    pct.set(M.prog(t, 4.2, 0.3));
    pctU.set(M.prog(t, 4.6, 0.5));
    pctT.set(M.prog(t, 5.2, 0.6));

    checks.forEach((c, i) => {
      const t0 = 7.0 + i * 0.8;
      F.show(c.ring, M.prog(t, t0, 0.4));
      F.drawn(c.tick, M.prog(t, t0 + 0.2, 0.4));
      c.lab.set(M.prog(t, t0, 0.5));
    });
    parT.set(M.prog(t, 8.6, 0.6));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
