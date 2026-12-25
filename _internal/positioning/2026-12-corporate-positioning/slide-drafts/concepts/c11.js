/* Concept 11. Budget cycle. A strip of four years, 2026 to 2029. On the first beat three multi-year programs run as long bars
   across the strip. On the second beat each program splits in two, and the pieces shrink and drop into the 2026 column, which
   is outlined as one annual plan; a dashed outline keeps each program's old extent. On the third beat each project gains a
   token budget, an owner and a spending limit, drawn as a partly filled bar, a person and a capped line. */
registerSlide({
  id: 'c11', act: 'legacy', title: 'Modernization fits inside one annual plan', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, a modernization is a multi-year program that crosses several budget cycles." },
    { t: 9.0, say: "Draft. With Akka, each program splits into projects that fit inside one annual plan." },
    { t: 13.0, say: "Draft. Each project carries a token budget, an owner and a spending limit." },
  ],
  YRS: ['2026', '2027', '2028', '2029'], PROG: [[0, 3], [0, 4], [1, 3]],
  X0: 330, CW: 190, Y0: 456, RP: 60, BH: 36, TX: 1160, FILL: [0.6, 0.45, 0.8, 0.55, 0.7, 0.4],

  render(root) {
    const X = CX, M = Mock, { X0, CW, Y0, RP, BH, TX } = this;
    X.head(this, root, 'Modernization fits inside', 'one annual plan.', 'Multi-year programs become projects, each with a token budget, an owner and a spending limit.', 'sl-c11');
    this.yl = this.YRS.map((y, i) => X.add(root, 'cx-lb', `left:${X0 + i * CW + 10}px;top:${Y0 - 46}px`, y));
    this.yd = [0, 1, 2, 3, 4].map((i) => X.add(root, '', `left:${X0 + i * CW}px;top:${Y0 - 14}px;width:0;height:${6 * RP + 6}px;border-left:1px solid rgba(241,241,241,.2)`));
    this.plan = X.add(root, '', `left:${X0}px;top:${Y0 - 14}px;width:${CW}px;height:${6 * RP + 6}px;border:2px solid var(--yellow);border-radius:8px`);
    this.gh = this.PROG.map((p, k) => X.add(root, '', `left:${X0 + p[0] * CW + 6}px;top:${Y0 + k * 2 * RP}px;width:${(p[1] - p[0]) * CW - 12}px;height:${BH}px;border:1.5px dashed rgba(241,241,241,.6);border-radius:6px`));
    this.pc = [];
    this.PROG.forEach((p, k) => [0, 1].forEach((j) => {
      this.pc.push({ k, j, el: X.add(root, '', `height:${BH}px;border:2px solid;border-radius:6px`) });
    }));
    ['Token budget', 'Owner', 'Spending limit'].forEach((s, c) => X.add(root, 'cx-lb hd', `left:${TX + c * 210}px;top:${Y0 - 46}px;font-size:19px;letter-spacing:.08em`, s));
    this.hd = [...root.querySelectorAll('.hd')];
    this.cells = Array.from({ length: 6 }, (_, r) => {
      const y = Y0 + r * RP;
      return [
        X.add(root, '', `left:${TX}px;top:${y + 12}px;width:170px;height:12px;border:2px solid rgba(255,206,74,.9);border-radius:3px;background:linear-gradient(90deg,rgba(255,206,74,.7) ${this.FILL[r] * 100}%,transparent ${this.FILL[r] * 100}%)`),
        X.add(root, '', `left:${TX + 210 + 10}px;top:${y + 1}px`, X.person(34, 'y')),
        X.add(root, '', `left:${TX + 420}px;top:${y + 17}px;width:170px;height:0;border-top:2px solid var(--yellow)`),
        X.add(root, '', `left:${TX + 420 + 170}px;top:${y + 6}px;width:0;height:24px;border-left:3px solid var(--yellow)`),
      ];
    });
  },

  at(t) {
    const M = Mock, X = CX, { X0, CW, Y0, RP, BH } = this;
    X.headAt(this, t);
    this.yl.forEach((el, i) => M.fade(el, t, 1.6 + i * 0.12, 0.5));
    this.yd.forEach((el, i) => M.fade(el, t, 1.6, 0.5));
    this.gh.forEach((el) => { el.style.opacity = M.prog(t, X.B1 + 0.7, 0.8); });
    this.plan.style.opacity = M.prog(t, X.B1 + 1.6, 0.8);
    this.pc.forEach((c) => {
      const p = this.PROG[c.k], py = Y0 + c.k * 2 * RP, fy = Y0 + (c.k * 2 + c.j) * RP;
      const s = X.B1 + 0.5 + c.k * 0.3 + c.j * 0.25, q = M.p(t, s, 1.7, 'inOutCubic');
      const w0 = (p[1] - p[0]) * CW - 12, x0 = X0 + p[0] * CW + 6;
      let w = X.lerp(w0, CW - 24, q);
      if (t < X.B1 && c.j === 0) w = w0 * M.p(t, 1.9 + c.k * 0.4, 1.0, 'inOutCubic');
      X.place(c.el, X.lerp(x0, X0 + 12, q), X.lerp(py, fy, q), w);
      c.el.style.opacity = c.j === 0 ? M.prog(t, 1.9 + c.k * 0.4, 0.3) : M.prog(t, s, 0.3);
      c.el.style.background = X.mix(X.GF, X.YF, q); c.el.style.borderColor = X.mix(X.GB, X.YB, q);
    });
    this.hd.forEach((el, i) => M.fade(el, t, X.B2 + 0.3 + i * 0.25, 0.5));
    this.cells.forEach((cs, r) => cs.forEach((el, i) => M.rise(el, t, X.B2 + 0.4 + r * 0.22 + Math.floor(i / 2) * 0.0, { dy: 6, dur: 0.6, fade: 0.5 })));
  },
});
