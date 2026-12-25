/* Concept 6. What is needed to start. A calendar axis carries four access grants, each a diamond, arriving late. Before Akka
   one grey bar waits across the calendar until the last grant arrives, and a flag marks where work starts. On the second beat
   the same bar turns yellow and runs on past the flag, the flag slides back to day one, and each grant becomes a dashed ring,
   a mock standing in for that system. On the third beat each ring fills in the order its access arrives, and the mock becomes
   a connection. */
registerSlide({
  id: 'c06', act: 'legacy', title: 'Akka starts on day one without access', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, work waits until the last of four access grants arrives." },
    { t: 9.0, say: "Draft. With Akka, work starts on day one, and a mock stands in for each system." },
    { t: 13.0, say: "Draft. As each grant arrives, its mock becomes a connection." },
  ],
  GR: [['Original system', 640], ['Code base', 860], ['Dependencies', 1100], ['Integrations', 1380]],
  X0: 150, XE: 1740, Y: 574, BH: 56,

  render(root) {
    const X = CX, M = Mock, { X0, XE, Y, BH } = this;
    X.head(this, root, 'Akka starts on day one', 'without access.', 'Mocks stand in for each system until its access arrives.', 'sl-c06');
    this.ax = X.add(root, 'cx-hl', `left:${X0}px;top:${Y + BH + 22}px;width:${XE - X0}px`);
    this.d1 = X.add(root, 'cx-lb', `left:${X0}px;top:${Y + BH + 36}px;font-size:20px`, 'Day 1');
    this.bar = X.add(root, '', `left:${X0}px;top:${Y}px;height:${BH}px;border:2px solid;border-radius:6px`);
    this.w1 = X.add(root, 'cx-tx', `left:${X0 + 20}px;top:${Y + 15}px;color:var(--ink-2)`, 'Waiting for access');
    this.w2 = X.add(root, 'cx-tx', `left:${X0 + 20}px;top:${Y + 15}px;color:var(--yellow)`, 'Work');
    this.dm = this.GR.map((g) => X.add(root, '', `left:${g[1] - 15}px;top:${Y - 76}px;width:30px;height:30px;transform:rotate(45deg);border:3px solid`));
    this.gl = this.GR.map((g) => X.add(root, 'cx-lb', `left:${g[1] - 70}px;top:${Y + BH + 36}px;width:200px;font-size:20px;letter-spacing:.08em;white-space:nowrap`, g[0]));
    this.gl.forEach((el, i) => { el.style.left = (this.GR[i][1] - 20) + 'px'; });
    this.fl = X.add(root, '', `top:${Y - 124}px;width:0;height:${BH + 124 + 22}px;border-left:2px solid var(--yellow)`);
    this.ft = X.add(root, 'cx-tx y', `top:${Y - 134}px`, 'Work starts');
    this.lg = X.add(root, 'cx-tx', `left:150px;top:786px;font-size:24px;color:var(--ink-2)`, 'Mock becomes connection');
  },

  at(t) {
    const M = Mock, X = CX, { X0, XE } = this;
    X.headAt(this, t);
    const last = this.GR[3][1];
    const mv = M.p(t, X.B1 + 0.5, 1.8, 'inOutCubic');
    M.fade(this.ax, t, 1.6, 0.5); M.fade(this.d1, t, 1.6, 0.5);
    const grow = M.p(t, 1.9, 2.4, 'inOutCubic');
    const wEnd = X.lerp(X0 + (last - X0) * grow, XE, mv);
    X.place(this.bar, X0, this.Y, wEnd - X0);
    this.bar.style.opacity = M.prog(t, 1.9, 0.2);
    this.bar.style.background = X.mix(X.GF, X.YF, mv); this.bar.style.borderColor = X.mix(X.GB, X.YB, mv);
    this.w1.style.opacity = M.prog(t, 2.6, 0.5) * (1 - mv); this.w2.style.opacity = mv;
    this.GR.forEach((g, i) => {
      const arrive = 2.0 + i * 0.7, a = M.p(t, arrive, 0.5, 'outCubic');
      const el = this.dm[i], ring = M.p(t, X.B1 + 0.5, 0.8), fill = M.p(t, X.B2 + 0.5 + i * 0.7, 0.6);
      el.style.opacity = a;
      el.style.top = (this.Y - 76 - (1 - a) * 30) + 'px';
      el.style.background = ring < 0.5 ? X.mix(X.GF, X.GT, 0.8 * (1 - ring * 2)) : X.mix([255, 206, 74, 0], X.YB, fill);
      el.style.borderColor = X.mix(X.GT, X.YB, ring);
      el.style.borderStyle = ring > 0.3 && fill < 0.5 ? 'dashed' : 'solid';
      M.fade(this.gl[i], t, arrive + 0.2, 0.5);
    });
    const fx = X.lerp(last, X0, mv);
    X.place(this.fl, fx, this.Y - 124); X.place(this.ft, fx + 14, this.Y - 134);
    M.fade(this.fl, t, 4.2, 0.5); M.fade(this.ft, t, 4.2, 0.5);
    M.fade(this.lg, t, X.B2 + 0.4, 0.6);
  },
});
