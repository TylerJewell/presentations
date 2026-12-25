/* Concept 12. Step size and the way back. Between an old system box and a new system box, the first beat draws one wide bar, the
   single cutover. On the second beat the same bar splits into five capability-sized steps as gaps open between its slices.
   On the third beat a return arrow is drawn under every step, from its end back to its start. The slide shows a plan, and no
   component moves traffic. */
registerSlide({
  id: 'c12', act: 'legacy', title: 'Each capability-sized step has a way back', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, a migration is one cutover from the old system to the new one." },
    { t: 9.0, say: "Draft. With Akka, the plan breaks the cutover into steps, each the size of one capability." },
    { t: 13.0, say: "Draft. Each step in the plan has a way back." },
  ],
  N: 5, XS: 440, XE: 1500, GAP: 24, Y: 520, BH: 76,

  render(root) {
    const X = CX, M = Mock, { N, XS, XE, GAP, Y, BH } = this;
    X.head(this, root, 'Each capability-sized step', 'has a way back.', 'A migration plan breaks one cutover into steps, and each step can return.', 'sl-c12');
    const box = (x, s, y) => X.add(root, 'cx-tx', `left:${x}px;top:${y}px;width:240px;height:${BH}px;border:2px solid rgba(241,241,241,.4);border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--ink-2)`, s);
    this.old = box(150, 'Old system', Y); this.nw = box(1530, 'New system', Y);
    this.outer = X.add(root, '', `left:${XS}px;top:${Y}px;width:${XE - XS}px;height:${BH}px;border:2px solid rgba(241,241,241,.4);border-radius:8px`);
    this.one = X.add(root, 'cx-tx', `left:${XS}px;top:${Y + 26}px;width:${XE - XS}px;text-align:center;color:var(--ink-2)`, 'One cutover');
    this.sl = Array.from({ length: N }, (_, i) => X.add(root, 'cx-tx', `top:${Y}px;height:${BH}px;border:2px solid transparent;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:26px`, `Step ${i + 1}`));
    const svg = M.svg('svg', { width: 1920, height: 1080, viewBox: '0 0 1920 1080', style: 'position:absolute;left:0;top:0;pointer-events:none' }, root);
    const sw = (XE - XS - GAP * (N - 1)) / N;
    this.G = Array.from({ length: N }, (_, i) => [XS + i * (sw + GAP), sw]);
    this.arc = this.G.map(([x, w]) => {
      const a = x + w - 14, b = x + 14, y0 = Y + BH + 10;
      const p = M.svg('path', { d: `M${a},${y0} C${a},${y0 + 90} ${b},${y0 + 90} ${b},${y0 + 8}`, fill: 'none', stroke: '#FFCE4A', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
      const h = M.svg('path', { d: `M${b - 10},${y0 + 20} L${b},${y0 + 6} L${b + 10},${y0 + 20}`, fill: 'none', stroke: '#FFCE4A', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
      return [p, h];
    });
    this.rt = X.add(root, 'cx-tx y', `left:${XS}px;top:${Y + BH + 130}px;width:${XE - XS}px;text-align:center`, 'Each step can return');
  },

  at(t) {
    const M = Mock, X = CX, { N, XS, XE, Y } = this;
    X.headAt(this, t);
    M.rise(this.old, t, 1.6, { dy: 8 }); M.rise(this.nw, t, 1.6, { dy: 8 });
    const grow = M.p(t, 1.9, 1.6, 'inOutCubic'), sp = M.p(t, X.B1 + 0.6, 2.2, 'inOutCubic');
    const full = XE - XS, sl = full / N;
    X.place(this.outer, XS, Y, full * grow); this.outer.style.opacity = (M.prog(t, 1.9, 0.2)) * (1 - M.prog(sp, 0, 0.3));
    this.one.style.opacity = M.prog(t, 3.0, 0.5) * (1 - M.prog(sp, 0, 0.3));
    this.sl.forEach((el, i) => {
      const [gx, gw] = this.G[i];
      X.place(el, X.lerp(XS + i * sl * grow, gx, sp), Y, X.lerp(sl * grow, gw, sp));
      el.style.opacity = M.prog(t, 1.9, 0.2);
      el.style.background = X.mix(X.GF, X.YF, sp); el.style.borderColor = X.mix([241, 241, 241, 0], X.YB, sp);
      el.style.color = sp > 0.5 ? 'var(--ink)' : 'transparent';
    });
    this.arc.forEach(([p, h], i) => {
      M.draw(p, t, X.B2 + 0.4 + i * 0.35, 0.9, 'inOutCubic');
      h.style.opacity = M.prog(t, X.B2 + 1.1 + i * 0.35, 0.2);
    });
    M.rise(this.rt, t, X.B2 + 2.4, { dy: 8 });
  },
});
