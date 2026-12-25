/* Concept 14. Policy reviews. A line of five stations, Plan to Migrate. On the first beat five grey review chips are stacked in
   a queue at the far right, after the last station. On the second beat the same chips fly left, one to each station, and each
   chip's word turns from Review into Exit condition. On the third beat a yellow marker travels the line and every station
   it reaches takes a check mark. */
registerSlide({
  id: 'c14', act: 'legacy', title: 'Exit conditions are checked at every step', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, policy reviews queue at the end of the timeline, after the work is done." },
    { t: 9.0, say: "Draft. With Akka, each review moves to its own station, where it becomes an exit condition." },
    { t: 13.0, say: "Draft. The work passes each station, and each exit condition is checked as it passes." },
  ],
  PH: ['Plan', 'Budget', 'Build', 'Test', 'Migrate'], X0: 150, XE: 1770, Y: 640,

  render(root) {
    const X = CX, M = Mock, { Y, X0, XE } = this;
    X.head(this, root, 'Exit conditions are', 'checked at every step.', 'Reviews no longer queue at the end of a modernization.', 'sl-c14');
    this.sx = this.PH.map((p, i) => 300 + i * 270);
    this.line = X.add(root, 'cx-hl', `left:${X0}px;top:${Y}px;width:${XE - X0}px;border-top:2px solid rgba(241,241,241,.4)`);
    this.nd = this.sx.map((x) => X.add(root, '', `left:${x - 14}px;top:${Y - 14}px;width:28px;height:28px;border-radius:50%;border:3px solid;background:#000`));
    this.pn = this.PH.map((p, i) => X.add(root, 'cx-lb', `left:${this.sx[i] - 60}px;top:${Y + 34}px;width:120px;text-align:center`, p));
    this.ck = this.sx.map((x) => X.add(root, '', `left:${x - 14}px;top:${Y - 14}px;width:28px;height:28px;border-radius:50%;background:var(--yellow)`,
      '<svg class="cx-a" style="left:5px;top:5px" width="18" height="18" viewBox="0 0 32 32" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17l8 8 14-17"/></svg>'));
    this.ch = this.PH.map((p, i) => X.add(root, '', `width:200px;height:54px;border:2px solid;border-radius:10px;display:flex;align-items:center;justify-content:center`,
      '<span class="cx-tx" style="position:absolute;color:var(--ink-2)">Review</span><span class="cx-tx" style="position:absolute;color:var(--yellow);opacity:0">Exit condition</span>'));
    this.qh = X.add(root, 'cx-lb', `left:1500px;top:${Y - 366}px;font-size:20px`, "Queue");
    this.mk = X.add(root, '', `top:${Y - 11}px;width:22px;height:22px;border-radius:50%;background:var(--ink);box-shadow:0 0 24px 6px rgba(255,206,74,.5)`);
  },

  at(t) {
    const M = Mock, X = CX, { Y } = this;
    X.headAt(this, t);
    M.fade(this.line, t, 1.6, 0.5);
    this.nd.forEach((el, i) => { M.fade(el, t, 1.7 + i * 0.2, 0.5); });
    this.pn.forEach((el, i) => M.fade(el, t, 1.7 + i * 0.2, 0.5));
    M.fade(this.qh, t, 3.2, 0.5); this.qh.style.opacity *= 1 - M.prog(t, X.B1 + 0.4, 0.4);
    const mkP = M.p(t, X.B2 + 0.5, 3.0, 'inOutCubic');
    this.ch.forEach((el, i) => {
      const qx = 1530, qy = Y - 330 + i * 62;
      const q = M.p(t, X.B1 + 0.5 + i * 0.35, 1.5, 'inOutCubic');
      const tx = this.sx[i] - 100, ty = Y - 130;
      X.place(el, X.lerp(qx, tx, q), X.lerp(qy, ty, q));
      el.style.opacity = M.prog(t, 1.9 + i * 0.25, 0.4);
      el.style.background = X.mix(X.GF, X.YF, q); el.style.borderColor = X.mix(X.GB, X.YB, q);
      el.children[0].style.opacity = 1 - M.prog(q, 0.4, 0.4); el.children[1].style.opacity = M.prog(q, 0.6, 0.4);
    });
    const mx = X.lerp(this.sx[0], this.sx[4], mkP);
    X.place(this.mk, mx - 11); this.mk.style.opacity = M.prog(t, X.B2 + 0.4, 0.3) * (1 - M.prog(mkP, 0.97, 0.03));
    this.nd.forEach((el, i) => {
      const hit = t > X.B2 + 0.5 && mx >= this.sx[i] - 1 ? 1 : 0;
      el.style.borderColor = X.mix(X.GB, X.YB, M.prog(t, X.B1 + 0.5 + i * 0.35 + 1.2, 0.4));
      this.ck[i].style.opacity = hit ? M.prog(mkP, (this.sx[i] - this.sx[0]) / (this.sx[4] - this.sx[0]) - 0.06, 0.05) : 0;
    });
  },
});
