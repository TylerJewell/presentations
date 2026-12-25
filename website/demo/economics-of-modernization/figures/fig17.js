/* Figure 13: sixty-five open-source projects were ported, and ten were rebuilt in full. A grid of 65 ports fills;
   ten of them turn yellow as full rebuilds, and their parity cases count up. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Sixty-five open-source projects were ported, and ten were rebuilt in full.');
  const L = fr.layer;
  window.DURATION = 12;

  const FULL = new Set([3, 9, 14, 20, 27, 33, 41, 46, 52, 60]);
  const grid = FX.cells(L, { x: 150, y: 330, cols: 13, n: 65, size: 72, gap: 22, colour: (i) => (FULL.has(i) ? C.Y : C.INK) });
  const fullT = F.label(L, { x: 1430, y: 370, text: '', size: 30, weight: 600, colour: C.INK });
  const keyA = FX.rect(L, { x: 1430, y: 420, width: 26, height: 26, rx: 4, fill: C.INK });
  const keyAT = F.label(L, { x: 1472, y: 442, text: 'Ported', size: 26, colour: C.INK2 });
  const keyB = FX.rect(L, { x: 1430, y: 470, width: 26, height: 26, rx: 4, fill: C.Y });
  const keyBT = F.label(L, { x: 1472, y: 492, text: 'Rebuilt in full', size: 26, colour: C.INK2 });
  const hours = F.label(L, { x: 150, y: 860, text: '99.3 hours of agent time for all 65', size: 30, weight: 600, colour: C.INK });
  const parity = FX.big(fr.el, { x: 150, y: 905, size: 52 });
  const fn = FX.note(fr.el, 'akka.io/blog, September 2026. Parity was measured against cases the porting program chose.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    const fill = 65 * M.p(t, 1.4, 3.2, 'inOutCubic');
    grid.set(M.prog(t, 0.8, 0.8), fill);
    // Full rebuilds show white while the grid fills, and turn yellow together afterwards.
    const yel = t > 5.2;
    grid.rs.forEach((r, i) => {
      if (!FULL.has(i) || fill < i + 1) return;
      r.setAttribute('fill', yel ? C.Y : C.INK);
      r.setAttribute('stroke', yel ? C.Y : C.INK);
    });
    F.show(keyA, M.prog(t, 1.6, 0.5)); keyAT.set(M.prog(t, 1.6, 0.5));
    F.show(keyB, M.prog(t, 5.2, 0.5)); keyBT.set(M.prog(t, 5.2, 0.5));
    hours.set(M.prog(t, 5.0, 0.6));
    const n = Math.round(15282 * M.p(t, 6.6, 2.4, 'outCubic'));
    parity.set(M.prog(t, 6.4, 0.5), `${n.toLocaleString('en-US')} of 15,308 cases matched in the ten full rebuilds`);
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
