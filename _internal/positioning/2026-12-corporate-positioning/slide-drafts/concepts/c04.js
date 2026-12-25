/* Concept 4. Who does the work. Each phase row holds a crowd of grey people. On the second beat the crowd of each row converges
   on its first member, who stays, grows and turns yellow while the others dissolve into that person. On the third beat each
   row names the one decision that person carries. The same people perform the change. */
registerSlide({
  id: 'c04', act: 'legacy', title: 'One person carries each phase\u2019s decision', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, a crowd of people did the work of every phase." },
    { t: 9.0, say: "Draft. With Akka, AI does the work, and each crowd resolves into the one person who decides." },
    { t: 13.0, say: "Draft. Each person carries a named decision that closes the phase." },
  ],
  ROWS: [['Plan', 10, 'Answers discovery questions'], ['Budget', 8, 'Sets the token budget'], ['Build', 14, 'Approves the plan'],
    ['Test', 12, 'Signs the exit conditions'], ['Migrate', 9, 'Agrees each migration step']],
  X0: 340, PITCH: 46, Y0: 420, RP: 88, PH: 38,

  render(root) {
    const X = CX, { X0, Y0, RP, PH, PITCH } = this;
    X.head(this, root, 'One person carries', 'each phase\u2019s decision.', 'Crowds of people resolve into one decision-maker per phase.', 'sl-c04');
    this.lb = this.ROWS.map((r, i) => X.add(root, 'cx-lb', `left:150px;top:${Y0 + i * RP + 8}px`, r[0]));
    this.pp = this.ROWS.map((r, i) => Array.from({ length: r[1] }, (_, k) => X.add(root, '', `left:${X0 + k * PITCH}px;top:${Y0 + i * RP}px;transform-origin:50% 50%`, X.person(PH))));
    this.tx = this.ROWS.map((r, i) => X.add(root, 'cx-tx y', `left:560px;top:${Y0 + i * RP + 5}px`, r[2]));
  },

  at(t) {
    const M = Mock, X = CX, { PITCH } = this;
    X.headAt(this, t);
    this.ROWS.forEach((r, i) => {
      M.fade(this.lb[i], t, 1.6, 0.5);
      this.pp[i].forEach((el, k) => {
        const appear = M.prog(t, 1.9 + i * 0.35 + k * 0.05, 0.3);
        const c = M.p(t, X.B1 + 0.5 + i * 0.4, 1.5, 'inOutCubic');
        const svg = el.firstChild;
        if (k === 0) {
          el.style.opacity = appear;
          el.style.transform = `scale(${(1 + 0.45 * c).toFixed(3)})`;
          svg.style.fill = X.mix(X.GT, X.YB, c);
        } else {
          el.style.opacity = appear * (1 - M.prog(c, 0.55, 0.45));
          el.style.transform = `translateX(${(-k * PITCH * c).toFixed(1)}px)`;
        }
      });
      M.rise(this.tx[i], t, X.B2 + 0.3 + i * 0.35, { dy: 8 });
    });
  },
});
