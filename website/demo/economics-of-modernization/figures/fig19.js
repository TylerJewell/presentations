/* Figure 15: a Fortune Global 500 insurer rebuilt two separate systems. Two pieces of work side by side: the
   underwriting calculator's 2,000 test cases turning green, and the mainframe system's programs, copybooks and jobs. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A Fortune Global 500 insurer rebuilt two separate systems.');
  const L = fr.layer;
  window.DURATION = 13;

  const a = F.block(L, { x: 150, y: 300, w: 780, h: 640, label: 'Underwriting calculator' });
  const aSub = F.label(L, { x: 176, y: 384, text: 'Rebuilt from spreadsheets and a workflow platform', size: 22, colour: C.INK3 });
  const grid = FX.cells(L, { x: 190, y: 420, cols: 64, n: 2000, size: 8, gap: 3.5, outline: 'rgba(241,241,241,.25)' });
  const aRes = F.label(L, { x: 176, y: 900, text: '', size: 30, weight: 700, colour: C.GREEN });

  const b = F.block(L, { x: 990, y: 300, w: 780, h: 640, label: 'Mainframe licensing and compensation' });
  const COUNTS = [[895, 'COBOL programs'], [1109, 'copybooks'], [309, 'batch jobs']];
  const nums = COUNTS.map(([, k], i) => ({ n: F.label(L, { x: 1016, y: 440 + i * 90, text: '', size: 56, weight: 700, colour: C.INK }),
    k: F.label(L, { x: 1240, y: 440 + i * 90, text: k, size: 28, colour: C.INK2 }) }));
  const bRes1 = F.label(L, { x: 1016, y: 780, text: 'A working replacement in about 24 hours', size: 30, weight: 700, colour: C.Y });
  const bRes2 = F.label(L, { x: 1016, y: 830, text: 'About 200 hours of people’s time', size: 28, weight: 600, colour: C.INK });
  const bRes3 = F.label(L, { x: 1016, y: 900, text: 'Readiness check passed in 96 hours', size: 24, colour: C.INK3 });
  const fn = FX.note(fr.el, 'Customer data, described by rank and industry.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    a.set(M.prog(t, 0.8, 0.9));
    aSub.set(M.prog(t, 1.2, 0.5));
    const g = 2000 * M.p(t, 2.0, 5.0, 'inOutCubic');
    grid.set(M.prog(t, 1.4, 0.8), g);
    aRes.t.textContent = `${Math.round(g).toLocaleString('en-US')} of 2,000 cases, 492,000 values, matched`;
    aRes.set(M.prog(t, 2.2, 0.5));
    b.set(M.prog(t, 3.0, 0.9));
    nums.forEach((x, i) => {
      const v = Math.round(COUNTS[i][0] * M.p(t, 3.8 + 0.4 * i, 1.6, 'outCubic'));
      x.n.t.textContent = v.toLocaleString('en-US');
      x.n.set(M.prog(t, 3.6 + 0.4 * i, 0.5));
      x.k.set(M.prog(t, 3.8 + 0.4 * i, 0.5));
    });
    bRes1.set(M.prog(t, 7.2, 0.6), 10);
    bRes2.set(M.prog(t, 7.8, 0.6), 10);
    bRes3.set(M.prog(t, 8.4, 0.6), 10);
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
