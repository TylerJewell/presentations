/* Figure 8: the rebuild costs 84% to 98% less than the rewrite for a 21,000-line service. Two bars on one dollar
   scale; each is drawn to the top of its range, with the range written beside it. The rewrite's team is an
   assumption; the rebuild's people's hours are an assumption and its model usage an estimate. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'The rebuild costs 84% to 98% less than the rewrite for a 21,000-line service.');
  const L = fr.layer;
  window.DURATION = 11;

  const X = 150, S = 1300 / 778000;
  const rw = F.bar(L, { x: X, y: 440, h: 64, scale: S, title: 'A traditional rewrite', segments: [{ v: 778000, kind: 'assumption', label: '4 engineers for 6 to 12 months' }] });
  const rwT = F.label(L, { x: X, y: 560, text: 'About $390,000 to $780,000', size: 34, weight: 700, colour: C.INK });
  const rb = F.bar(L, { x: X, y: 720, h: 64, scale: S, title: 'A rebuild with Akka Specify', segments: [
    { v: 2400, kind: 'estimate', label: '' }, { v: 60000, kind: 'assumption', label: '' }] });
  const rbT = F.label(L, { x: X + 140, y: 765, text: 'About $16,000 to $62,000: model usage and 160 to 640 hours of people’s time', size: 26, weight: 600, colour: C.INK });
  const res = FX.txt(fr.el, { x: X, y: 860, w: 1600, html: 'People’s hours decide the saving. At four times the hours, the rebuild still costs 38% to 69% less.' });
  const fn = FX.note(fr.el, 'The rewrite team and the rebuild’s hours are assumptions; model usage is from Akka’s ten full open-source rebuilds. Loaded cost from BLS.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    rw.set(M.p(t, 0.9, 2.0, 'inOutCubic'));
    rwT.set(M.prog(t, 2.6, 0.6));
    rb.set(M.p(t, 3.8, 0.8, 'inOutCubic'));
    rbT.set(M.prog(t, 4.4, 0.6));
    res.set(M.prog(t, 5.6, 0.6));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
