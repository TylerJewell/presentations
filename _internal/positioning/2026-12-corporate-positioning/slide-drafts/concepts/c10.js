/* Concept 10. Systems in progress at once. One year, drawn as twelve lanes under four quarters. On the first beat four long bars
   each fill most of the year in their own lane. On the second beat each long bar splits into three short bars, and the
   copies drop into the two lanes below it, so every lane carries short bars and the four long bars have become thirty-six.
   On the third beat a line sweeps across the year and every short bar it crosses lights, which shows how many are in
   progress at one moment. */
registerSlide({
  id: 'c10', act: 'legacy', title: 'The same year holds many more projects', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, a year holds a few long projects." },
    { t: 9.0, say: "Draft. With Akka, each long project splits into short ones, and they fill the lanes beside it." },
    { t: 13.0, say: "Draft. At any moment in the year, many systems are in progress at once." },
  ],
  LN: 12, X0: 150, W: 1620, Y0: 436, P: 32, BH: 22, NOW: 0.52,

  render(root) {
    const X = CX, { LN, X0, W, Y0, P, BH } = this;
    X.head(this, root, 'The same year holds', 'many more projects.', 'Long projects give way to short ones that run side by side.', 'sl-c10');
    this.q = ['Q1', 'Q2', 'Q3', 'Q4'].map((s, i) => X.add(root, 'cx-lb', `left:${X0 + i * W / 4}px;top:${Y0 - 40}px;font-size:20px`, s));
    this.qd = [0, 1, 2, 3].map((i) => X.add(root, '', `left:${X0 + i * W / 4}px;top:${Y0 - 8}px;width:0;height:${LN * P + 6}px;border-left:1px solid rgba(241,241,241,.2)`));
    this.pc = [];
    for (let l = 0; l < LN; l++) for (let j = 0; j < 3; j++) {
      const p = Math.floor(l / 3) * 3, parent = l === p && j === 0;
      const el = X.add(root, '', `height:${BH}px;border:2px solid;border-radius:5px`);
      const fx = j * 0.33 + (l % 4) * 0.012;
      this.pc.push({ el, l, j, p, parent, fx });
    }
    this.cur = X.add(root, '', `top:${Y0 - 14}px;width:0;height:${LN * P + 14}px;border-left:3px solid var(--ink)`);
    this.ct = X.add(root, 'cx-lb', `top:${Y0 + LN * P + 6}px;color:var(--ink)`, 'Today');
  },

  at(t) {
    const M = Mock, X = CX, { X0, W, Y0, P, NOW } = this;
    X.headAt(this, t);
    this.q.forEach((el, i) => M.fade(el, t, 1.6 + i * 0.15, 0.5));
    this.qd.forEach((el, i) => M.fade(el, t, 1.6 + i * 0.15, 0.5));
    const nowX = X0 + NOW * W, sweep = M.p(t, X.B2 + 0.5, 2.6, 'inOutCubic');
    const cx = X0 + sweep * (nowX - X0);
    this.pc.forEach((k) => {
      const py = Y0 + k.p * P, ly = Y0 + k.l * P, px = X0, pw = W * 0.96;
      const s = X.B1 + 0.5 + (k.l - k.p) * 0.35 + k.j * 0.15, q = M.p(t, s, 1.6, 'inOutCubic');
      const x = X.lerp(px, X0 + k.fx * W, q), w = X.lerp(pw, W * 0.29, q), y = X.lerp(py, ly, q);
      let a;
      if (k.parent) a = M.prog(t, 1.9 + (k.p / 3) * 0.4, 0.3); else a = M.prog(t, s, 0.3);
      if (k.parent && t < X.B1) { X.place(k.el, px, py, pw * M.p(t, 1.9 + (k.p / 3) * 0.4, 1.0, 'inOutCubic')); }
      else X.place(k.el, x, y, w);
      k.el.style.opacity = a;
      const on = t > X.B2 + 0.5 && cx >= x && cx <= x + w ? M.prog(t, X.B2 + 0.5, 0.2) : 0;
      k.el.style.background = on ? X.mix(X.YF, [255, 206, 74, 0.7], 1) : X.mix(X.GF, X.YF, q);
      k.el.style.borderColor = X.mix(X.GB, X.YB, q);
    });
    X.place(this.cur, cx); this.cur.style.opacity = M.prog(t, X.B2 + 0.4, 0.3);
    X.place(this.ct, cx - 30); this.ct.style.opacity = M.prog(t, X.B2 + 0.4, 0.3);
  },
});
