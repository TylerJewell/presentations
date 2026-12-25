/* Figure 7: each obligation of a legacy system ends at the system's retirement date. Four obligations run on a
   timeline to 2030; a retirement marker falls in mid-2027, and the part of each obligation after the marker dims
   away. The obligations are drawn as examples. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Each obligation of a legacy system ends at the system’s retirement date.');
  const L = fr.layer;
  window.DURATION = 12;

  const rm = FX.roadmap(L, { x: 720, y: 380, w: 1050, h: 560, years: [2026, 2027, 2028, 2029, 2030] });
  const OBL = ['License and support', 'Hardware lease', 'Outsourcing agreement', 'Specialist staff'];
  const Y = [420, 530, 640, 750];
  const END = 4.85, RET = 1.5;
  const bars = OBL.map((n, i) => ({
    t: F.label(L, { x: 150, y: Y[i] + 30, text: n, size: 27, weight: 500, colour: C.INK }),
    before: FX.rect(L, { x: rm.X(0), y: Y[i] + 6, width: 0, height: 36, rx: 4, fill: C.INK }),
    after: FX.rect(L, { x: rm.X(RET), y: Y[i] + 6, width: 0, height: 36, rx: 4, fill: 'none', stroke: C.INK, 'stroke-width': 1.75 }),
  }));
  const marker = FX.path(L, { d: `M${rm.X(RET)} 400V880`, stroke: C.Y, 'stroke-width': 2.5, pathLength: 1, 'stroke-dasharray': 1 });
  const markT = F.label(L, { x: rm.X(RET), y: 920, text: 'System retired', size: 28, weight: 700, colour: C.Y, anchor: 'middle' });
  const fn = FX.note(fr.el, 'Obligations are drawn as examples. A CFO lists them from the company’s own contracts and leases.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    rm.set(M.prog(t, 0.8, 0.8));
    const run = M.p(t, 1.4, 2.4, 'inOutCubic');
    const fade = M.p(t, 6.0, 1.6, 'inOutCubic');
    bars.forEach((b, i) => {
      b.t.set(M.prog(t, 1.0 + 0.2 * i, 0.5));
      const x = rm.X(END * run);
      b.before.setAttribute('width', Math.max(0, Math.min(x, rm.X(RET)) - rm.X(0)).toFixed(1));
      b.after.setAttribute('width', Math.max(0, x - rm.X(RET) - 2).toFixed(1));
      b.after.setAttribute('fill', fade < 0.01 ? C.INK : 'none');
      b.after.style.opacity = (1 - 0.9 * fade).toFixed(3);
    });
    F.drawn(marker, M.prog(t, 4.6, 1.0));
    markT.set(M.prog(t, 5.0, 0.6));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
