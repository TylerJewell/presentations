/* Concept 2. Three states on one timeline. Lane one is the five phases before AI, as five contiguous segments. The first beat draws
   it. On the second beat a copy of the lane drops below the first and only its Build segment shortens, ending at a pull request,
   so every later segment slides left by that amount and keeps its length. On the third beat a third copy drops from the
   second and all five segments shorten and turn yellow. The same five segments carry every state. */
registerSlide({
  id: 'c02', act: 'legacy', title: 'Akka shortens all five phases', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before AI, a modernization is five phases one after another." },
    { t: 9.0, say: "Draft. AI coding tools shorten Build and end at a pull request. Every other phase keeps its length." },
    { t: 13.0, say: "Draft. With Akka, all five phases shorten." },
  ],
  PH: ['Plan', 'Budget', 'Build', 'Test', 'Migrate'],
  S: [[.10, .10, .30, .25, .25], [.10, .10, .10, .25, .25], [.03, .03, .04, .04, .05]],
  X0: 450, W: 1280, GAP: 8, Y: [470, 612, 754], SH: 52,

  xs(s) { const { X0, W, GAP } = this; let x = X0; return s.map((f) => { const r = [x, f * W]; x += f * W + GAP; return r; }); },

  render(root) {
    const X = CX;
    X.head(this, root, 'Akka shortens all five', 'phases of a modernization.', 'AI coding tools shorten Build and stop at a pull request.', 'sl-c02');
    this.G = this.S.map((s) => this.xs(s));
    const mk = (lane, k) => this.PH.map((p, i) => X.add(root, '', `top:${this.Y[0]}px;height:${this.SH}px;border:2px solid;border-radius:6px`));
    this.lane = [0, 1, 2].map(mk);
    this.pn = this.PH.map((p, i) => X.add(root, 'cx-lb', `left:${this.G[0][i][0]}px;top:${this.Y[0] - 40}px;font-size:19px;letter-spacing:.1em`, p));
    this.ln = ['Before AI', 'AI coding tools', 'Akka'].map((s, i) => X.add(root, 'cx-lb', `left:150px;top:${this.Y[i] + 16}px`, s));
    this.pr = X.add(root, 'cx-tx y', `left:${this.G[1][2][0] + this.G[1][2][1] + 14}px;top:${this.Y[1] - 38}px;font-size:24px`, 'Pull request');
    this.prl = X.add(root, '', `left:${this.G[1][2][0] + this.G[1][2][1] + 3}px;top:${this.Y[1] - 12}px;width:0;height:${this.SH + 24}px;border-left:2px solid var(--yellow)`);
  },

  at(t) {
    const M = Mock, X = CX;
    X.headAt(this, t);
    const L = this.lane, G = this.G;
    M.fade(this.ln[0], t, 1.6, 0.5);
    this.pn.forEach((el, i) => M.fade(el, t, 1.8 + i * 0.3, 0.5));
    L[0].forEach((el, i) => {
      const g = G[0][i], p = M.p(t, 1.9 + i * 0.5, 0.8, 'inOutCubic');
      X.place(el, g[0], this.Y[0], g[1] * p);
      el.style.opacity = M.prog(t, 1.9 + i * 0.5, 0.15);
      el.style.background = X.mix(X.GF, X.GF, 0); el.style.borderColor = X.mix(X.GB, X.GB, 0);
    });

    /* lane two: a copy drops from lane one, then Build shortens and the later segments slide left */
    const drop = M.p(t, X.B1 + 0.4, 1.3, 'inOutCubic'), shrink = M.p(t, X.B1 + 1.9, 1.5, 'inOutCubic');
    M.fade(this.ln[1], t, X.B1 + 0.5, 0.5);
    L[1].forEach((el, i) => {
      const a = G[0][i], b = G[1][i];
      X.place(el, X.lerp(a[0], b[0], shrink), X.lerp(this.Y[0], this.Y[1], drop), X.lerp(a[1], b[1], shrink));
      el.style.opacity = t > X.B1 + 0.35 ? 1 : 0;
      const hot = i === 2 ? shrink : 0;
      el.style.background = X.mix(X.GF, X.YF, hot); el.style.borderColor = X.mix(X.GB, X.YB, hot);
    });
    M.fade(this.prl, t, X.B1 + 3.2, 0.5); M.fade(this.pr, t, X.B1 + 3.3, 0.5);

    /* lane three: a copy drops from lane two and every segment shortens */
    const drop3 = M.p(t, X.B2 + 0.4, 1.3, 'inOutCubic'), shrink3 = M.p(t, X.B2 + 1.9, 1.6, 'inOutCubic');
    M.fade(this.ln[2], t, X.B2 + 0.5, 0.5);
    L[2].forEach((el, i) => {
      const a = G[1][i], b = G[2][i];
      X.place(el, X.lerp(a[0], b[0], shrink3), X.lerp(this.Y[1], this.Y[2], drop3), X.lerp(a[1], b[1], shrink3));
      el.style.opacity = t > X.B2 + 0.35 ? 1 : 0;
      const from = i === 2 ? 1 : 0, c = X.lerp(from, 1, shrink3);
      el.style.background = X.mix(X.GF, X.YF, c); el.style.borderColor = X.mix(X.GB, X.YB, c);
    });
  },
});
