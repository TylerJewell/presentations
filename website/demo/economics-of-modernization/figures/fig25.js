/* Figure 22: many modernizations run at once, each through the same stations. Six lines cross the same nine station
   hairlines. A point of light moves along each line at its own pace. On two lines the light waits at a station beside
   a person mark that names the role asked for a decision; when the mark turns to a tick, the light moves on. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Many modernizations run at once, each through the same stations.');
  const L = fr.layer;
  window.DURATION = 14;

  const ST = ['Discover', 'Specify', 'Clarify', 'Plan', 'Tasks', 'Implement', 'Review', 'Conform', 'Ship'];
  const X0 = 470, X1 = 1700, SX = (s) => X0 + (s * (X1 - X0)) / 8;
  const LINES = [
    ['Lending', 1.05, 0.0], ['Claims', 0.82, 0.4, 2, 'Credit risk'], ['Billing', 1.25, 0.2],
    ['Policy administration', 0.9, 0.8, 6, 'Underwriting counsel'], ['Payments', 0.7, 0.1], ['Reporting', 1.1, 1.2],
  ];
  const YS = LINES.map((_, i) => 420 + i * 95);

  const hair = ST.map((s, i) => ({
    p: FX.path(L, { d: `M${SX(i)} 370V${YS[YS.length - 1] + 40}`, stroke: 'rgba(241,241,241,.22)', 'stroke-width': 1.5, pathLength: 1, 'stroke-dasharray': 1 }),
    t: F.label(L, { x: SX(i), y: 350, text: s, size: 20, weight: 600, colour: C.INK2, anchor: 'middle' }),
  }));
  const lines = LINES.map(([name, v, t0, stop, role], i) => {
    const y = YS[i];
    const o = {
      v, t0, stop, y,
      name: F.label(L, { x: 150, y: y + 8, text: name, size: 24, weight: 500, colour: C.INK }),
      line: FX.path(L, { d: `M${X0 - 40} ${y}H${X1}`, stroke: C.INK3, 'stroke-width': 1.5, pathLength: 1, 'stroke-dasharray': 1 }),
      lit: FX.path(L, { d: '', stroke: C.Y, 'stroke-width': 2.5 }),
      dot: FX.el(L, 'circle', { cx: X0, cy: y, r: 9, fill: C.Y }),
    };
    if (stop !== undefined) {
      o.person = FX.person(L, { x: SX(stop) + 34, y: y - 26, r: 12, colour: C.Y });
      o.tick = FX.path(L, { d: `M${SX(stop) + 24} ${y - 28}l7 7l13 -15`, fill: 'none', stroke: C.INK, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      o.role = F.label(L, { x: SX(stop) + 58, y: y - 20, text: role, size: 21, weight: 600, colour: C.Y });
      o.role.t.classList.add('halo');
    }
    return o;
  });
  const fn = FX.note(fr.el, 'Each modernization has an owner, a spending limit and its own pace; people are asked only for decisions.');

  const START = 3.0, WAIT = 2.2, S0 = -0.35;
  // Position along the line in station units: steady pace, with one wait at the station that needs a person.
  const pos = (o, t) => {
    const tt = t - START - o.t0;
    if (tt <= 0) return S0;
    if (o.stop === undefined) return Math.min(8, S0 + o.v * tt);
    const reach = (o.stop - S0) / o.v;
    if (tt < reach) return S0 + o.v * tt;
    if (tt < reach + WAIT) return o.stop;
    return Math.min(8, o.stop + o.v * (tt - reach - WAIT));
  };
  const waitOf = (o, t) => {
    const reach = START + o.t0 + (o.stop - S0) / o.v;
    return { on: t >= reach - 0.1, done: t >= reach + WAIT };
  };

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    hair.forEach((h, i) => { F.drawn(h.p, M.prog(t, 1.2 + 0.08 * i, 0.9)); h.t.set(M.prog(t, 1.4 + 0.08 * i, 0.5)); });
    lines.forEach((o, i) => {
      o.name.set(M.prog(t, 0.8 + 0.12 * i, 0.5));
      F.drawn(o.line, M.prog(t, 0.9 + 0.12 * i, 1.0));
      // The pace is a plain function of time, so the light's speed is even; it eases only into and out of a wait.
      const s = pos(o, t), x = SX(s);
      o.dot.setAttribute('cx', x.toFixed(1));
      F.show(o.dot, M.prog(t, START + o.t0 - 0.3, 0.3));
      o.lit.setAttribute('d', `M${SX(S0)} ${o.y}H${Math.max(SX(S0), x).toFixed(1)}`);
      if (o.stop !== undefined) {
        const w = waitOf(o, t);
        o.person.set(w.on && !w.done ? 1 : 0);
        o.tick.style.opacity = w.done ? '1' : '0';
        o.role.set(w.on ? 1 : 0);
      }
    });
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
