/* Concept 1. Each phase names its dimension. Five rows, Plan to Migrate. On the first beat each phase is a long grey bar. On
   the second beat the same bar collapses in place to its short yellow length, and a dashed outline stays at the old length
   so the loss of length is seen. On the third beat each row's statement names what changed in that phase. */
registerSlide({
  id: 'c01', act: 'legacy', title: 'Each phase changes along its own dimension', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, each phase of a modernization is a long stretch of work." },
    { t: 9.0, say: "Draft. With Akka, each phase collapses in place to a short stretch." },
    { t: 13.0, say: "Draft. Every phase changes along its own dimension, and the statement beside each row names it." },
  ],
  ROWS: [
    ['Plan', 0.55, 0.05, 'Probes supply knowledge of the old system'],
    ['Budget', 0.40, 0.04, 'A token budget carries a spending limit'],
    ['Build', 1.00, 0.10, 'AI does the work and people decide'],
    ['Test', 0.85, 0.14, 'The whole system\u2019s behaviour is compared'],
    ['Migrate', 0.90, 0.20, 'Each step is the size of one capability'],
  ],
  X0: 340, W: 700, Y0: 420, PITCH: 86, BH: 44,

  render(root) {
    const M = Mock, X = CX, { X0, W, Y0, PITCH, BH } = this;
    X.head(this, root, 'Each phase changes', 'along its own dimension.', 'The same bars collapse in place, and each row says what changed.', 'sl-c01');
    this.lb = this.ROWS.map((r, i) => X.add(root, 'cx-lb', `left:150px;top:${Y0 + i * PITCH + 11}px`, r[0]));
    this.gh = this.ROWS.map((r, i) => X.add(root, '', `left:${X0}px;top:${Y0 + i * PITCH}px;width:${r[1] * W}px;height:${BH}px;border:1.5px dashed rgba(241,241,241,.6);border-radius:6px`));
    this.bar = this.ROWS.map((r, i) => X.add(root, '', `left:${X0}px;top:${Y0 + i * PITCH}px;height:${BH}px;border-radius:6px;border:2px solid;width:0`));
    this.tx = this.ROWS.map((r, i) => X.add(root, 'cx-tx', `left:1100px;top:${Y0 + i * PITCH + 8}px`, r[3]));
  },

  at(t) {
    const M = Mock, X = CX, { W } = this;
    X.headAt(this, t);
    this.ROWS.forEach((r, i) => {
      M.fade(this.lb[i], t, 1.6, 0.5);
      const grow = M.p(t, 1.9 + i * 0.4, 0.9, 'inOutCubic');
      const col = M.p(t, X.B1 + 0.4 + i * 0.5, 1.1, 'inOutCubic');
      const wb = r[1] * W, wa = r[2] * W;
      const cur = t < X.B1 ? grow * wb : X.lerp(wb, wa, col);
      const b = this.bar[i];
      b.style.width = Math.max(cur, 0).toFixed(1) + 'px';
      b.style.opacity = M.prog(t, 1.9 + i * 0.4, 0.2);
      b.style.background = X.mix(X.GF, X.YF, col);
      b.style.borderColor = X.mix(X.GB, X.YB, col);
      this.gh[i].style.opacity = col > 0 ? Math.min(1, col * 4) : 0;
      M.rise(this.tx[i], t, X.B2 + 0.3 + i * 0.35, { dy: 8 });
    });
  },
});
