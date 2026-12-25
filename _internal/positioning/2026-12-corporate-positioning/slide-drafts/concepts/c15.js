/* Concept 15. One measured system. Five measures of a single modernization, each an empty track with a label. On the first beat
   the tracks and labels draw. On the second beat each track fills from the left as its measure is taken, the cases track
   to its full length. On the third beat each value settles at the right of its track: the verified figure for cases
   compared, and a pending marker for each figure that has no source yet. The insurer is named by rank and industry. */
registerSlide({
  id: 'c15', act: 'legacy', title: 'One system, measured from start to pre-production', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. One modernization at a Fortune Global 500 insurer, with five measures to take." },
    { t: 9.0, say: "Draft. Each measure fills in as the work is measured, and the comparison of cases runs to the end." },
    { t: 13.0, say: "Draft. Every case was compared, 2,000 of 2,000. The other figures wait for their sources." },
  ],
  M: [['Size', 0.7], ['Time to pre-production', 0.3], ['People\u2019s hours', 0.25], ['Cases compared', 1.0], ['Token cost', 0.4]],
  Y0: 420, RP: 84, TX: 640, TW: 640, VX: 1360,

  render(root) {
    const X = CX, { Y0, RP, TX, TW, VX } = this;
    X.head(this, root, 'One system, measured from', 'start to pre-production.', 'The measures of one modernization at a Fortune Global 500 insurer.', 'sl-c15');
    this.lb = this.M.map((m, i) => X.add(root, 'cx-lb', `left:150px;top:${Y0 + i * RP + 4}px`, m[0]));
    this.tr = this.M.map((m, i) => X.add(root, '', `left:${TX}px;top:${Y0 + i * RP}px;width:${TW}px;height:30px;border:2px solid rgba(241,241,241,.34);border-radius:6px`));
    this.fl = this.M.map((m, i) => X.add(root, '', `left:${TX}px;top:${Y0 + i * RP}px;height:30px;border:2px solid var(--yellow);background:rgba(255,206,74,.3);border-radius:6px;width:0`));
    this.vl = this.M.map((m, i) => X.add(root, i === 3 ? 'cx-tx y' : 'tk-pend', `left:${VX}px;top:${Y0 + i * RP - (i === 3 ? 0 : 1)}px;${i === 3 ? 'font-size:34px;font-weight:700' : ''}`, i === 3 ? '2,000 of 2,000' : 'Figure pending'));
  },

  at(t) {
    const M = Mock, X = CX, { TW } = this;
    X.headAt(this, t);
    this.M.forEach((m, i) => {
      M.fade(this.lb[i], t, 1.7 + i * 0.25, 0.5); M.fade(this.tr[i], t, 1.7 + i * 0.25, 0.5);
      const f = M.p(t, X.B1 + 0.5 + i * 0.45, 2.0, 'inOutCubic');
      X.place(this.fl[i], this.TX, this.Y0 + i * this.RP, Math.max(0, f * m[1] * TW));
      this.fl[i].style.opacity = f > 0 ? 1 : 0;
      M.rise(this.vl[i], t, X.B2 + 0.3 + i * 0.3, { dy: 8 });
    });
  },
});
