/* T2. A thin table, one row per phase: a label column, the value before, and the value now. Beat 1 shows the grey values.
   On beats 2 and 3 a marker travels down the labels and each new value rolls up in its own cell, grey to yellow, while the
   grey value beside it dims. */
registerSlide({
  id: 't2', act: 'legacy', title: 'Each phase, before and now', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before, every phase on the path to production waits for something." },
    { t: 9.0, say: "Draft. With AI and Akka, the start, the plan and the build each change, and the grey value dims beside the new one." },
    { t: 13.0, say: "Draft. Testing and release change too, and every phase has a new value." },
  ],
  ROWS: [
    ['Start', 'Waits in a backlog', 'Its own software factory'],
    ['Plan', 'Waits for a few experts', 'Discovery captures how it works'],
    ['Build', 'Waits for access', 'Starts on stubs'],
    ['Test', 'A sample of cases', 'Every case against the original'],
    ['Release', 'Reviews queue at the end', 'Exit conditions pass first'],
  ],
  Y0: 400, PITCH: 88, H: 88, XL: 150, XB: 430, XA: 1050, XE: 1770,

  render(root) {
    const X = CX, { Y0, PITCH, H, XL, XB, XA, XE } = this;
    X.head(this, root, 'Every phase on the path', 'to production changes.', 'Each phase starts sooner and finishes sooner.', 'sl-t2');
    Mock.style('t2-css', `
      .t2-b { font: 500 40px/${H}px var(--sans); color: var(--soft-grey); white-space: nowrap; }
      .t2-n { font: 600 40px/${H}px var(--sans); white-space: nowrap; }
      .t2-c { overflow: hidden; }
    `);
    this.hl = Array.from({ length: 6 }, (_, i) => X.add(root, 'cx-hl', `left:${XL}px;top:${Y0 + i * PITCH}px;width:${XE - XL}px`));
    this.lb = this.ROWS.map((r, i) => X.add(root, 'cx-lb', `left:${XL}px;top:${Y0 + i * PITCH + H / 2 - 11}px`, r[0]));
    this.bf = this.ROWS.map((r, i) => X.add(root, 't2-b', `left:${XB}px;top:${Y0 + i * PITCH}px;height:${H}px`, r[1]));
    this.af = this.ROWS.map((r, i) => X.add(root, 't2-c', `left:${XA}px;top:${Y0 + i * PITCH}px;width:${XE - XA}px;height:${H}px`, `<div class="t2-n" style="height:${H}px">${r[2]}</div>`));
    this.mk = Mock.mount(root, `<svg class="cx-a" style="left:${XL - 56}px;top:0" width="30" height="30" viewBox="0 0 30 30"><polygon points="4,3 26,15 4,27" fill="#FFCE4A"/></svg>`).root;
  },

  at(t) {
    const M = Mock, X = CX, { Y0, PITCH, H } = this;
    X.headAt(this, t);
    this.hl.forEach((el, i) => { el.style.opacity = M.prog(t, 1.7 + i * 0.15, 0.5); });
    this.ROWS.forEach((r, i) => {
      M.fade(this.lb[i], t, 1.8 + i * 0.3, 0.5);
      /* rows 0..2 change on beat 2, rows 3..4 on beat 3 */
      const s = i < 3 ? X.B1 + 0.5 + i * 1.1 : X.B2 + 0.5 + (i - 3) * 1.1;
      const p = M.p(t, s, 1.0, 'inOutCubic');
      const b = this.bf[i];
      b.style.opacity = M.prog(t, 2.2 + i * 0.35, 0.5) * (1 - 0.65 * p);
      const n = this.af[i].firstChild;
      n.style.transform = `translateY(${(1 - p) * H}px)`;
      n.style.color = X.mix([166, 166, 166, 1], [255, 206, 74, 1], p);
    });
    /* marker: rests at the row being changed, travels between rows */
    const at = [0, 1, 2, 3, 4].map((i) => (i < 3 ? X.B1 + 0.2 + i * 1.1 : X.B2 + 0.2 + (i - 3) * 1.1));
    let y = Y0 + H / 2 - 15, op = 0;
    at.forEach((s, i) => { y = i === 0 ? y : y + PITCH * M.p(t, s, 0.35, 'inOutCubic'); });
    op = M.prog(t, at[0], 0.3);
    this.mk.style.top = y + 'px'; this.mk.style.opacity = op;
  },
});
