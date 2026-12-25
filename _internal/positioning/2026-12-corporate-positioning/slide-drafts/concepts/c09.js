/* Concept 9. Portfolio. Twenty-eight systems stand as bars ordered by yearly run cost, tallest at the left, under a horizontal
   line that marks where modernizing pays for itself. On the first beat the line sits high and only the tallest bars reach it.
   On the second beat the same line falls, and each bar it passes turns yellow. On the third beat a label names the
   bars above the line as worth modernizing. */
registerSlide({
  id: 'c09', act: 'legacy', title: 'More systems cross the line where modernizing pays', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. A portfolio of systems, ordered by what each costs to run in a year. Few cross the line where modernizing pays for itself." },
    { t: 9.0, say: "Draft. With Akka the line falls, and system after system crosses it." },
    { t: 13.0, say: "Draft. Every system above the line is now worth modernizing." },
  ],
  N: 28, X0: 150, PX: 58, BW: 44, BASE: 800, TOP: 400, Y1: 520, Y2: 700,

  hgt(i) { return 40 + 330 * Math.exp(-0.105 * i); },

  render(root) {
    const X = CX, { N, X0, PX, BW, BASE, Y1 } = this;
    X.head(this, root, 'More systems cross the line', 'where modernizing pays.', 'Systems stand in order of yearly run cost, and the line falls.', 'sl-c09');
    this.bar = Array.from({ length: N }, (_, i) => { const h = this.hgt(i); return X.add(root, '', `left:${X0 + i * PX}px;top:${BASE - h}px;width:${BW}px;height:${h}px;border:2px solid;border-radius:4px 4px 0 0`); });
    this.base = X.add(root, 'cx-hl', `left:${X0}px;top:${BASE + 4}px;width:${N * PX}px`);
    this.ax = X.add(root, 'cx-lb', `left:${X0}px;top:${BASE + 20}px;font-size:20px`, 'Systems by yearly run cost');
    this.ln = X.add(root, '', `left:${X0 - 20}px;width:${N * PX + 40}px;height:0;border-top:3px solid var(--yellow)`);
    this.ll = X.add(root, 'cx-tx y', `left:${X0 + N * PX - 360}px`, 'Modernizing pays for itself');
    this.ok = X.add(root, 'cx-tx', `left:640px;top:470px;color:var(--ink)`, 'Worth modernizing');
  },

  at(t) {
    const M = Mock, X = CX, { N, Y1, Y2, BASE } = this;
    X.headAt(this, t);
    const fall = M.p(t, X.B1 + 0.5, 3.4, 'inOutCubic');
    const ly = X.lerp(Y1, Y2, fall);
    this.ln.style.top = ly + 'px'; this.ll.style.top = (ly - 40) + 'px';
    M.fade(this.ln, t, 3.6, 0.5); M.fade(this.ll, t, 3.8, 0.5);
    M.fade(this.base, t, 1.6, 0.5); M.fade(this.ax, t, 1.6, 0.5);
    this.bar.forEach((el, i) => {
      const h = this.hgt(i);
      el.style.opacity = M.prog(t, 1.8 + i * 0.05, 0.4);
      el.style.height = (h * M.p(t, 1.8 + i * 0.05, 0.9)) + 'px';
      el.style.top = (BASE - h * M.p(t, 1.8 + i * 0.05, 0.9)) + 'px';
      const hot = (BASE - h) <= ly ? 1 : 0;
      const c = hot;
      el.style.background = X.mix(X.GF, X.YF, c); el.style.borderColor = X.mix(X.GB, X.YB, c);
    });
    M.rise(this.ok, t, X.B2 + 0.4, { dy: 8 });
  },
});
