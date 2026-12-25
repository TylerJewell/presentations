/* Concept 7. Proof of correctness. A grid of 504 test cells. On the first beat a small sample lights in grey. On the second beat
   a beam crosses the grid from left to right and the whole grid lights yellow, each cell run through the old system above the
   grid and the new system below it. On the third beat the figure 15,282 of 15,308 cases settles beside the grid. */
registerSlide({
  id: 'c07', act: 'legacy', title: 'Every test case runs through both systems', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, a sample of the test cases is run, and the rest are assumed." },
    { t: 9.0, say: "Draft. With Akka, the whole grid runs through the old system and the new one." },
    { t: 13.0, say: "Draft. The figure on this system is 15,282 of 15,308 cases." },
  ],
  COLS: 36, ROWS: 12, PX: 33, CS: 24, X0: 150, Y0: 446,

  render(root) {
    const X = CX, M = Mock, { COLS, ROWS, PX, CS, X0, Y0 } = this;
    X.head(this, root, 'Every test case runs', 'through both systems.', 'A sample gives way to the whole set of cases.', 'sl-c07');
    let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    this.cells = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const el = X.add(root, '', `left:${X0 + c * PX}px;top:${Y0 + r * PX}px;width:${CS}px;height:${CS}px;border-radius:4px`);
      this.cells.push({ el, c, r, sample: rnd() < 0.03, jit: rnd() * 0.25 });
    }
    this.old = X.add(root, 'cx-lb', `left:${X0}px;top:${Y0 - 40}px`, 'Old system');
    this.nw = X.add(root, 'cx-lb', `left:${X0}px;top:${Y0 + ROWS * PX + 8}px`, 'New system');
    this.smp = X.add(root, 'cx-lb', `left:1000px;top:${Y0 - 40}px;color:var(--ink-2)`, 'Sample');
    this.beam = X.add(root, '', `top:${Y0 - 16}px;width:4px;height:${ROWS * PX + 32}px;background:var(--yellow);box-shadow:0 0 28px 6px rgba(255,206,74,.45)`);
    this.num = X.add(root, '', `left:1440px;top:560px`, '<div class="cx-tx y" data-k="n" style="font:700 96px/1 var(--sans);letter-spacing:-.03em"></div><div class="cx-tx" style="margin-top:14px">of 15,308 cases</div>');
  },

  at(t) {
    const M = Mock, X = CX, { COLS, PX, X0 } = this;
    X.headAt(this, t);
    const sweep = M.p(t, X.B1 + 0.5, 3.4, 'inOutCubic');
    this.cells.forEach((k, i) => {
      const a = M.prog(t, 1.6 + (k.c / COLS) * 1.2 + k.jit, 0.4);
      const lit = M.prog(sweep, (k.c / COLS) * 0.93 + k.jit * 0.04, 0.05);
      let bg = X.mix([241, 241, 241, 0.05], [241, 241, 241, 0.05], 0), br = X.mix([241, 241, 241, 0.14], [241, 241, 241, 0.14], 0);
      if (k.sample) { bg = X.mix(X.GF, [241, 241, 241, 0.55], M.prog(t, 3.3, 0.5)); }
      if (lit > 0) { bg = X.mix(k.sample ? [241, 241, 241, 0.55] : [241, 241, 241, 0.05], [255, 206, 74, 0.9], lit); }
      k.el.style.background = bg; k.el.style.opacity = a;
    });
    M.fade(this.smp, t, 3.4, 0.5, 0, 1); this.smp.style.opacity *= 1 - M.prog(t, X.B1 + 0.4, 0.4);
    const bx = X0 + sweep * (COLS * PX);
    X.place(this.beam, bx); this.beam.style.opacity = sweep > 0 && sweep < 1 ? 1 : 0;
    M.fade(this.old, t, 1.6, 0.5); M.fade(this.nw, t, X.B1 + 0.4, 0.5);
    M.rise(this.num, t, X.B2 + 0.4, { dy: 10 });
    const n = M.p(t, X.B2 + 0.5, 2.2, 'outCubic') * 15282;
    this.num.firstChild.textContent = Math.round(n).toLocaleString('en-US');
  },
});
