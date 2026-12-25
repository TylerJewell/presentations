/* Figure 20: a run pauses when its forecast reaches the spending limit. The console's cost against the limit and a
   task's model and effort level, each under a lens; then the cost so far and its forecast, which reaches the
   limit, and the run pauses until a person resumes it. The forecast chart is drawn: the recorded run has no
   capture of a pause. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A run pauses when its forecast reaches the spending limit.');
  const L = fr.layer;
  window.DURATION = 14;

  const sc = FX.screen(fr.el, { src: 'conformTop.jpg', x: 150, y: 300, w: 1180 });
  const COST = [1600, 500, 420, 110], TASKS = [600, 1150, 2100, 200];
  const lc = FX.lens(fr.el, { src: 'conformTop.jpg', region: COST, x: 1380, y: 330, w: 390 });
  const lcT = FX.txt(fr.el, { x: 1380, y: 330 + lc.h + 16, w: 390, size: 22, html: 'Cost of the work so far, against its spending limit' });
  const lt = FX.lens(fr.el, { src: 'progress.jpg', region: TASKS, x: 150, y: 820, w: 1180 });
  const ltT = FX.txt(fr.el, { x: 1380, y: 830, w: 390, size: 22, html: 'Each task carries its model and effort level' });

  // The forecast chart.
  const X0 = 260, X1 = 1700, Y0 = 900, Y1 = 380, MAX = 180;
  const yv = (v) => Y0 - (v / MAX) * (Y0 - Y1);
  const axis = FX.path(L, { d: `M${X0} ${Y1 - 20}V${Y0}H${X1}`, fill: 'none', stroke: C.INK3, 'stroke-width': 1.5 });
  const limit = FX.path(L, { d: `M${X0} ${yv(150)}H${X1}`, stroke: C.INK, 'stroke-width': 1.75, 'stroke-dasharray': '10 8' });
  const limitT = F.label(L, { x: X0 + 10, y: yv(150) - 16, text: 'Spending limit $150', size: 24, weight: 600, colour: C.INK });
  const spent = FX.path(L, { d: '', fill: 'none', stroke: C.INK, 'stroke-width': 3 });
  const fore = FX.path(L, { d: '', fill: 'none', stroke: C.Y, 'stroke-width': 2.5, 'stroke-dasharray': '10 8' });
  const spentT = F.label(L, { x: 0, y: 0, text: 'Spent so far', size: 22, colour: C.INK2 });
  const foreT = F.label(L, { x: 0, y: 0, text: 'Forecast at completion', size: 22, colour: C.Y });
  const pause = F.label(L, { x: 0, y: 0, text: 'Paused at the spending limit', size: 28, weight: 700, colour: C.Y });
  const who = FX.person(L, { x: 0, y: 0, r: 14, colour: C.INK });
  const whoT = F.label(L, { x: 0, y: 0, text: 'A person resumes it', size: 24, colour: C.INK });
  const fn = FX.note(fr.el, 'Screens from the recorded loan-servicing rebuild in the modernize film. The forecast chart is drawn.');

  const NOW = 0.55, SP = (u) => 95 * Math.pow(u / NOW, 1.15);
  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    const out = 1 - M.prog(t, 6.4, 0.7);
    sc.set(M.prog(t, 0.6, 0.8) * out, COST, M.prog(t, 1.6, 0.5) * out * (1 - M.prog(t, 3.6, 0.4)));
    lc.set(M.prog(t, 2.0, 0.6) * out); lcT.set(M.prog(t, 2.4, 0.5) * out);
    lt.set(M.prog(t, 3.8, 0.6) * out); ltT.set(M.prog(t, 4.2, 0.5) * out);

    const c = M.prog(t, 7.0, 0.6);
    F.show(axis, c); F.show(limit, c); limitT.set(c);
    const k = M.p(t, 7.4, 1.8, 'inOutCubic');
    const pts = [];
    for (let i = 0; i <= 40; i++) { const u = (NOW * i) / 40 * k; pts.push(`${(X0 + u * (X1 - X0)).toFixed(1)} ${yv(SP(u)).toFixed(1)}`); }
    spent.setAttribute('d', 'M' + pts.join('L'));
    const end = [X0 + NOW * k * (X1 - X0), yv(SP(NOW * k))];
    spentT.t.setAttribute('x', (end[0] + 30).toFixed(1)); spentT.t.setAttribute('y', (end[1] + 56).toFixed(1));
    spentT.set(M.prog(t, 8.8, 0.5));
    // The forecast extends the pace of the work to completion and crosses the limit.
    const f = M.p(t, 9.4, 1.6, 'inOutCubic');
    const fx = (u) => X0 + u * (X1 - X0), fy = (u) => yv(95 + (u - NOW) * 190);
    const uEnd = NOW + (1 - NOW) * f;
    fore.setAttribute('d', `M${fx(NOW)} ${fy(NOW)}L${fx(uEnd)} ${fy(uEnd)}`);
    F.show(fore, M.prog(t, 9.4, 0.2));
    foreT.t.setAttribute('x', (fx(1) - 10).toFixed(1)); foreT.t.setAttribute('y', (fy(1) - 18).toFixed(1));
    foreT.t.setAttribute('text-anchor', 'end');
    foreT.set(M.prog(t, 10.6, 0.5));
    const cross = NOW + (150 - 95) / 190;
    pause.t.setAttribute('x', (fx(cross) - 30).toFixed(1)); pause.t.setAttribute('y', (yv(150) - 60).toFixed(1));
    pause.t.setAttribute('text-anchor', 'end');
    pause.set(M.prog(t, 11.2, 0.5));
    who.g.setAttribute('transform', `translate(${(fx(cross) - 450).toFixed(1)} ${(yv(150) - 120).toFixed(1)})`);
    who.set(M.prog(t, 12.0, 0.5));
    whoT.t.setAttribute('x', (fx(cross) - 425).toFixed(1)); whoT.t.setAttribute('y', (yv(150) - 112).toFixed(1));
    whoT.set(M.prog(t, 12.0, 0.5));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
