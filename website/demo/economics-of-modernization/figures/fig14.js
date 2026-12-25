/* Figure 10: eleven federal legacy systems cost $754 million a year to operate. Eleven systems and their combined
   run cost; the range a 20% to 60% reduction removes; then the share of the federal IT budget spent operating
   existing systems. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Eleven federal legacy systems cost $754 million a year to operate.');
  const L = fr.layer;
  window.DURATION = 13;

  const sys = Array.from({ length: 11 }, (_, i) => FX.rect(L, { x: 150 + i * 150, y: 320, width: 120, height: 70, rx: 8, fill: 'none', stroke: C.INK, 'stroke-width': 1.75 }));
  const sysT = F.label(L, { x: 150, y: 440, text: 'The 11 systems GAO lists as most in need of modernization', size: 24, colour: C.INK2 });

  const BX = 150, BW = 1620, BY = 500;
  const total = F.evidence(FX.rect(L, { x: BX, y: BY, width: 0, height: 56 }), 'measured');
  const totalT = F.label(L, { x: BX, y: BY + 100, text: '$754 million a year to operate', size: 34, weight: 700, colour: C.INK });
  // The saving at 20% to 60% of the run cost: solid to 20%, outlined to 60%.
  const lo = FX.rect(L, { x: BX + BW * 0.8, y: BY, width: 0, height: 56, fill: C.Y });
  const hi = FX.rect(L, { x: BX + BW * 0.4, y: BY, width: 0, height: 56, fill: 'none', stroke: C.Y, 'stroke-width': 2.5, 'stroke-dasharray': '10 6' });
  const savT = F.label(L, { x: BX + BW, y: BY + 100, text: '$151 million to $452 million a year less at a 20% to 60% reduction', size: 26, weight: 600, colour: C.Y, anchor: 'end' });

  const share = FX.cells(L, { x: 150, y: 760, cols: 50, n: 100, size: 22, gap: 10.4, colour: () => C.INK3 });
  const shareT = F.label(L, { x: 150, y: 735, text: '', size: 26, weight: 600, colour: C.INK });
  const fn = FX.note(fr.el, 'GAO-25-107795, July 2025. The 20% to 60% reduction comes from vendor-reported moves off the mainframe.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    sys.forEach((s, i) => F.show(s, M.prog(t, 0.8 + 0.12 * i, 0.4), 10));
    sysT.set(M.prog(t, 2.0, 0.6));
    total.setAttribute('width', (BW * M.p(t, 2.6, 1.6, 'inOutCubic')).toFixed(1));
    totalT.set(M.prog(t, 3.8, 0.6));
    // The saving draws back from the right end of the bar.
    const a = M.p(t, 5.2, 1.0, 'inOutCubic'), b = M.p(t, 6.0, 1.2, 'inOutCubic');
    lo.setAttribute('x', (BX + BW - BW * 0.2 * a).toFixed(1));
    lo.setAttribute('width', (BW * 0.2 * a).toFixed(1));
    hi.setAttribute('x', (BX + BW - BW * 0.6 * b).toFixed(1));
    hi.setAttribute('width', (BW * 0.6 * b).toFixed(1));
    savT.set(M.prog(t, 6.6, 0.6));
    shareT.t.textContent = 'About 80% of the federal IT budget goes to operating existing systems';
    shareT.set(M.prog(t, 8.2, 0.6));
    share.set(M.prog(t, 8.2, 0.8), 80 * M.p(t, 8.8, 2.0, 'inOutCubic'));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
