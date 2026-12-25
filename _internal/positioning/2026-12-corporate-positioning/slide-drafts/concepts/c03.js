/* Concept 3. Building and migrating. One row of five phase segments, Plan to Migrate. On the first beat each is long. On the
   second beat Plan, Budget, Build and Test collapse to a thin cluster, leaving dashed outlines at their old lengths, and the
   Migrate segment slides left along the row and keeps its length, which divides into short steps. On the third beat a bracket
   names the cluster as days, a second bracket names Migrate as 8 to 18 months, and a flag marks decommissioning at its end. */
registerSlide({
  id: 'c03', act: 'legacy', title: 'Building takes days and migration takes months', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before AI, every phase is long, and Migrate is the last of five." },
    { t: 9.0, say: "Draft. Plan, Budget, Build and Test collapse. Migrate keeps its length and divides into short steps." },
    { t: 13.0, say: "Draft. The build takes days. The migration takes eight to eighteen months, and ends when the old system is decommissioned." },
  ],
  PH: ['Plan', 'Budget', 'Build', 'Test', 'Migrate'],
  S: [[.07, .05, .16, .12, .60], [.008, .006, .012, .010, .60]],
  X0: 150, W: 1500, GAP: 8, Y: 540, SH: 90, NSTEP: 8,

  xs(s) { const { X0, W, GAP } = this; let x = X0; return s.map((f) => { const r = [x, f * W]; x += f * W + GAP; return r; }); },

  render(root) {
    const X = CX, { Y, SH } = this;
    X.head(this, root, 'Building takes days,', 'and migration takes months.', 'Migration runs as short steps until the old system is decommissioned.', 'sl-c03');
    this.G = this.S.map((s) => this.xs(s));
    const G0 = this.G[0], G1 = this.G[1];
    this.ghost = [X.add(root, "", `left:${G0[0][0]}px;top:${Y - 74}px;width:${G0[4][0] + G0[4][1] - G0[0][0]}px;height:0;border-top:1.5px dashed rgba(241,241,241,.6)`)];
    this.seg = this.PH.map((p, i) => X.add(root, '', `top:${Y}px;height:${SH}px;border:2px solid;border-radius:6px`));
    this.pn = this.PH.map((p, i) => X.add(root, 'cx-lb', `left:${G0[i][0]}px;top:${Y - 42}px;font-size:20px;letter-spacing:.1em`, p));
    const ms = G1[4][0];
    this.step = Array.from({ length: this.NSTEP - 1 }, (_, k) => X.add(root, '', `left:${ms + G1[4][1] * (k + 1) / this.NSTEP}px;top:${Y}px;width:0;height:${SH}px;border-left:2px solid rgba(255,206,74,.7)`));
    const cEnd = G1[3][0] + G1[3][1];
    this.b1 = X.add(root, '', `left:${G1[0][0]}px;top:${Y + SH + 20}px;width:${cEnd - G1[0][0]}px;height:14px;border:2px solid var(--yellow);border-top:0`);
    this.t1 = X.add(root, 'cx-tx y', `left:${G1[0][0]}px;top:${Y + SH + 48}px`, 'Days');
    this.b2 = X.add(root, '', `left:${ms}px;top:${Y + SH + 20}px;width:${G1[4][1]}px;height:14px;border:2px solid var(--yellow);border-top:0`);
    this.t2 = X.add(root, 'cx-tx y', `left:${ms}px;top:${Y + SH + 48}px`, '8 to 18 months');
    this.fl = X.add(root, '', `left:${ms + G1[4][1] + 10}px;top:${Y - 60}px;width:0;height:${SH + 90}px;border-left:2px solid var(--ink-2)`);
    this.ft = X.add(root, 'cx-tx', `left:${ms + G1[4][1] + 26}px;top:${Y - 60}px`, 'Old system<br>decommissioned');
  },

  at(t) {
    const M = Mock, X = CX;
    X.headAt(this, t);
    const G0 = this.G[0], G1 = this.G[1];
    const mv = M.p(t, X.B1 + 0.6, 1.8, 'inOutCubic');
    this.seg.forEach((el, i) => {
      const grow = M.p(t, 1.9 + i * 0.5, 0.8, 'inOutCubic');
      const x = X.lerp(G0[i][0], G1[i][0], mv), w = X.lerp(G0[i][1], G1[i][1], mv) * (t < X.B1 ? grow : 1);
      X.place(el, x, this.Y, w);
      el.style.opacity = M.prog(t, 1.9 + i * 0.5, 0.15);
      const hot = i === 4 ? 0 : mv;
      el.style.background = X.mix(X.GF, X.YF, hot); el.style.borderColor = X.mix(X.GB, X.YB, hot);
    });
    this.pn.forEach((el, i) => {
      const g = M.fade(el, t, 1.8 + i * 0.4, 0.5);
      if (i < 4 && t > X.B1) el.style.opacity = g * (1 - M.prog(t, X.B1 + 0.3, 0.4));
      if (i === 4) X.place(el, X.lerp(G0[4][0], G1[4][0], mv), this.Y - 42);
    });
    this.ghost.forEach((el) => { el.style.opacity = M.prog(t, X.B1 + 0.7, 0.8); });
    this.step.forEach((el, k) => { el.style.opacity = M.prog(t, X.B1 + 2.4 + k * 0.12, 0.4); el.style.height = this.SH * M.p(t, X.B1 + 2.4 + k * 0.12, 0.4) + 'px'; });
    [this.b1, this.t1].forEach((el) => M.rise(el, t, X.B2 + 0.4, { dy: 8 }));
    [this.b2, this.t2].forEach((el) => M.rise(el, t, X.B2 + 1.0, { dy: 8 }));
    [this.fl, this.ft].forEach((el) => M.rise(el, t, X.B2 + 1.8, { dy: 8 }));
  },
});
