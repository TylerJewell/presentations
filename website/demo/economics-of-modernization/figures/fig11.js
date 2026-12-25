/* Figure 7: a legacy system's yearly run cost compared with the one-time cost of replacing it. Two bars on one dollar
   scale, for the mainframe application in the article's worked example. The run cost repeats every year; the
   replacement is paid once. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A legacy system’s yearly run cost is compared with the one-time cost of replacing it.');
  const L = fr.layer;
  window.DURATION = 12;

  const X = 150, S = 1500 / 975000;
  const run = F.bar(L, { x: X, y: 440, h: 64, scale: S, title: 'Running the application, every year', segments: [
    { v: 510000, kind: 'estimate', label: 'Capacity and licenses, about $510,000' },
    { v: 465000, kind: 'estimate', label: 'People, about $465,000' }] });
  const once = F.bar(L, { x: X, y: 720, h: 64, scale: S, title: 'Replacing it, once', segments: [
    { v: 25600, kind: 'estimate', label: '' }, { v: 18700, kind: 'measured', label: '' }] });
  const onceT = F.label(L, { x: X + 90, y: 765, text: 'About $44,000: model usage and about 200 hours of people’s time', size: 26, weight: 600, colour: C.INK });
  const yrs = [1, 2, 3].map((k) => F.label(L, { x: X + 1500 + 20, y: 482, text: '', size: 26, weight: 700, colour: C.INK2 }));
  const res = FX.txt(fr.el, { x: X, y: 860, w: 1600, html: 'The run cost comes back every year until the old system is switched off.' });
  const fn = FX.note(fr.el, 'Example: a 300-MIPS application maintained by 3 people. Run cost from vendor and BLS figures; people’s time measured on a Fortune Global 500 insurer’s port.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    run.set(M.p(t, 0.9, 2.4, 'inOutCubic'));
    once.set(M.p(t, 4.0, 1.0, 'inOutCubic'));
    onceT.set(M.prog(t, 4.8, 0.6));
    yrs[0].t.textContent = 'a year';
    yrs[0].set(M.prog(t, 3.2, 0.6));
    res.set(M.prog(t, 6.4, 0.7));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
