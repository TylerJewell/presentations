/* Figure A: one idea. A year of running a mainframe application is drawn as 52 weeks, and the cost of
   modernizing it fills its share of those weeks in yellow. The inputs, ranges and evidence behind the two
   figures are in the article's table, not here. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Modernizing a mainframe application costs a fraction of its annual operating cost.');
  const L = fr.layer;
  window.DURATION = 12;

  const X = 150, W = 1620, Y0 = 470, H = 100;
  const WEEKS = 44300 / 18750;   // the cost of modernizing, in weeks of running the application

  const yearT = F.label(L, { x: X, y: Y0 - 28, text: 'One year of running the application: about $975,000', size: 34, weight: 600, colour: C.INK });
  const box = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  Object.entries({ x: X, y: Y0, width: W, height: H, fill: 'none', stroke: C.INK, 'stroke-width': 1.75, pathLength: 1 }).forEach(([k, v]) => box.setAttribute(k, v));
  L.appendChild(box);
  const wk = F.weeks(L, { x: X, y: Y0, w: W, h: H, filled: WEEKS });

  const sw = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  Object.entries({ x: X, y: Y0 + H + 42, width: 26, height: 26, fill: C.Y }).forEach(([k, v]) => sw.setAttribute(k, v));
  L.appendChild(sw);
  const modT = F.label(L, { x: X + 42, y: Y0 + H + 65, text: 'Modernizing it: about $44,000', size: 34, weight: 600, colour: C.INK });

  const res = M.html('<div style="position:absolute;left:150px;top:720px;font:700 88px/1 var(--sans);letter-spacing:-.035em;color:var(--yellow);white-space:nowrap"></div>');
  fr.el.appendChild(res);

  const fn = F.notes(fr.el, "Example: a 300-MIPS application maintained by 3 people. Run cost from vendor and BLS figures; people's time measured on a Fortune Global 500 insurer's port. The article shows the ranges.");

  // The result counts whole weeks while the yellow fills, then settles on the spoken figure.
  const spoken = (p) => {
    if (p >= 1) return 'about 2 and a half weeks';
    const n = Math.floor(WEEKS * F.io(p));
    return n === 0 ? '' : n === 1 ? 'about 1 week' : `about ${n} weeks`;
  };

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    yearT.set(M.prog(t, 1.2, 0.6), 10);
    F.drawn(box, M.prog(t, 1.4, 1.0));
    const fill = M.prog(t, 5.0, 2.0);
    wk.set(M.prog(t, 2.4, 1.6), fill);
    F.show(sw, M.prog(t, 4.6, 0.5));
    modT.set(M.prog(t, 4.6, 0.6), 10);
    F.show(res, M.prog(t, 5.9, 0.4), 12);
    res.textContent = spoken(fill);
    fn.set(M.prog(t, 1.6, 0.8));
  };
})();
