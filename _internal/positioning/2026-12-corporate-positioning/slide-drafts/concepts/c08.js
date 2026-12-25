/* Concept 8. Cost by component. A stacked bar of three labelled layers, people's hours, model usage in tokens and parallel run.
   On the first beat the before bar builds from the base up, almost all people's hours and parallel run. On the second beat the
   same three layers slide right and change height: people's hours and the parallel run shrink, and the model usage layer grows
   from nothing. A dashed outline keeps the old bar's height. On the third beat each layer is named beside the new bar. */
registerSlide({
  id: 'c08', act: 'legacy', title: 'Cost moves from people\u2019s hours to tokens', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, the cost of a modernization is people's hours and a long parallel run." },
    { t: 9.0, say: "Draft. With Akka, the same bar shrinks. People's hours and the parallel run fall, and model usage appears." },
    { t: 13.0, say: "Draft. Each layer is named beside the new bar." },
  ],
  /* layers from the base up: people's hours, model usage, parallel run. [x, height] before and after; width 300 */
  LAY: ['People\u2019s hours', 'Model usage in tokens', 'Parallel run'],
  H0: [230, 0, 120], H1: [44, 56, 26], XA: 330, XB: 960, BASE: 790, BW: 300,

  render(root) {
    const X = CX, { XA, BASE, BW, H0 } = this;
    X.head(this, root, 'Cost moves from', 'people\u2019s hours to tokens.', 'The same bar shrinks, and its layers change in size.', 'sl-c08');
    const tot = H0.reduce((a, b) => a + b, 0);
    this.gh = X.add(root, '', `left:${XA}px;top:${BASE - tot}px;width:${BW}px;height:${tot}px;border:1.5px dashed rgba(241,241,241,.6);border-radius:4px;background:rgba(241,241,241,.06)`);
    this.ly = this.LAY.map(() => X.add(root, '', `left:${XA}px;width:${BW}px;border:2px solid;border-radius:4px`));
    this.t0 = X.add(root, 'cx-lb', `left:${XA}px;top:${BASE + 22}px`, 'Before');
    this.t1 = X.add(root, 'cx-lb', `left:${this.XB}px;top:${BASE + 22}px;color:var(--yellow)`, 'With Akka');
    this.ll = this.LAY.map((s) => X.add(root, 'cx-tx', `left:${this.XB + BW + 56}px`, s));
    this.lk = this.LAY.map(() => X.add(root, 'cx-hl', `left:${this.XB + BW + 8}px;width:40px`));
  },

  at(t) {
    const M = Mock, X = CX, { XA, XB, BASE, BW, H0, H1 } = this;
    X.headAt(this, t);
    M.fade(this.t0, t, 1.6, 0.5); M.fade(this.t1, t, X.B1 + 0.6, 0.5);
    const grow = M.p(t, 1.9, 2.2, 'inOutCubic'), mv = M.p(t, X.B1 + 0.5, 2.6, 'inOutCubic');
    const COL = [[X.GF, X.YF, X.GB, X.YB], [X.GF, X.BF, X.GB, X.BB], [X.GF, X.YF, X.GB, X.YB]];
    let y = BASE;
    this.ly.forEach((el, i) => {
      const h = X.lerp(H0[i] * grow, H1[i], mv);
      y -= h;
      X.place(el, X.lerp(XA, XB, mv), y, BW, h);
      el.style.opacity = h > 1 ? 1 : 0;
      el.style.background = X.mix(COL[i][0], COL[i][1], mv); el.style.borderColor = X.mix(COL[i][2], COL[i][3], mv);
      const mid = y + h / 2;
      this.ll[i].style.top = (mid - 16) + 'px'; this.lk[i].style.top = mid + 'px';
      M.fade(this.ll[i], t, X.B2 + 0.4 + i * 0.35, 0.5); M.fade(this.lk[i], t, X.B2 + 0.4 + i * 0.35, 0.5);
    });
    this.gh.style.opacity = M.prog(t, X.B1 + 0.6, 0.6);
  },
});
