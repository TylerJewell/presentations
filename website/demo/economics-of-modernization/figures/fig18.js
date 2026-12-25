/* Figure 14: a recorded loan-servicing rebuild cost $94.84 in model usage. The console's idea screen, with the cost
   against the spending limit under a lens; then the 23 cases sent to both systems: 17 gave the same answer, and
   each of the 6 that differed traced to a decision the owner signed. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A recorded loan-servicing rebuild cost $94.84 in model usage.');
  const L = fr.layer;
  window.DURATION = 14;

  const sc = FX.screen(fr.el, { src: 'conformTop.jpg', x: 150, y: 300, w: 1180 });
  const COST = [1600, 500, 420, 110];
  const ln = FX.lens(fr.el, { src: 'conformTop.jpg', region: COST, x: 1380, y: 420, w: 390 });
  const lnT = FX.txt(fr.el, { x: 1380, y: 420 + ln.h + 22, w: 390, size: 24, html: 'Model usage for the whole rebuild, against a spending limit of $150' });

  // The cases sent to both systems.
  const SAME = 17, N = 23;
  const cs = Array.from({ length: N }, (_, i) => FX.rect(L, { x: 150 + i * 70, y: 560, width: 54, height: 54, rx: 6, fill: 'none', stroke: C.INK3, 'stroke-width': 1.5 }));
  const ps = Array.from({ length: N - SAME }, (_, j) => FX.person(L, { x: 150 + (SAME + j) * 70 + 27, y: 590, r: 12, colour: C.Y }));
  const t1 = F.label(L, { x: 150, y: 500, text: '23 cases sent to both systems', size: 30, weight: 600, colour: C.INK });
  const t2 = F.label(L, { x: 150, y: 680, text: '17 gave the same answer', size: 28, weight: 600, colour: C.GREEN });
  const t3 = F.label(L, { x: 150, y: 730, text: '6 differed, each by a decision the owner signed', size: 28, weight: 600, colour: C.Y });
  const usage = F.label(L, { x: 150, y: 400, text: 'Model usage: $94.84, against a spending limit of $150', size: 34, weight: 700, colour: C.INK });
  const fn = FX.note(fr.el, 'The modernize film on akka.io: 15 runs and 168.2 million tokens. Its first readiness check met 18 of 31 conditions; 28 after the fixes.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    const out = 1 - M.prog(t, 6.6, 0.8);
    sc.set(M.prog(t, 0.6, 0.8) * out, COST, M.prog(t, 2.0, 0.6) * out);
    ln.set(M.prog(t, 2.8, 0.7) * out);
    lnT.set(M.prog(t, 3.4, 0.6) * out);
    const k = M.prog(t, 7.4, 0.5);
    t1.set(k);
    usage.set(k);
    const filled = N * M.p(t, 8.0, 3.2, 'inOutCubic');
    cs.forEach((c, i) => {
      F.show(c, k);
      const on = filled >= i + 1;
      const same = i < SAME;
      c.setAttribute('fill', on && same ? C.GREEN : 'none');
      c.setAttribute('stroke', on ? (same ? C.GREEN : C.Y) : C.INK3);
    });
    ps.forEach((p, j) => p.set(filled >= SAME + j + 1 ? 1 : 0));
    t2.set(M.prog(t, 10.0, 0.5));
    t3.set(M.prog(t, 11.4, 0.6));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
