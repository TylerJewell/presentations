/* Concept 5. A thin table of what changes. Seven rows with a small uppercase label column and hairline rules between rows. On
   the first beat each row shows its value before Akka in grey. On the second beat each value rolls, in place and row by row,
   into its value with Akka: the grey word leaves upward under a mask and the yellow word rises into the same cell. On the
   third beat one closing line states the effect. */
registerSlide({
  id: 'c05', act: 'legacy', title: 'Seven things change when AI does the work', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Each row is one thing a modernization depends on, as it stands before Akka." },
    { t: 9.0, say: "Draft. With Akka, each value changes in its own row." },
    { t: 13.0, say: "Draft. Each change removes a wait between one phase and the next." },
  ],
  ROWS: [['Time', 'Months or years', 'Days'], ['People', 'Large teams', 'One owner per phase'], ['Access', 'Needed up front', 'Arrives as it comes'],
    ['Proof', 'A sample', 'Every case'], ['Cost', 'People\u2019s hours', 'Tokens'], ['Risk', 'One cutover', 'Small steps'], ['After cutover', 'Code only', 'A specification']],
  Y0: 396, RP: 58, X1: 150, X2: 520, X3: 1000,

  render(root) {
    const X = CX, M = Mock, { Y0, RP, X1, X2, X3 } = this;
    X.head(this, root, 'Seven things change', 'when AI does the work.', 'Each row states what a modernization looks like with Akka.', 'sl-c05');
    M.style('sl-c05', '.sl-c05 .cl { overflow: hidden; height: 40px; }  .sl-c05 .cl > div { position: absolute; left: 0; top: 0; white-space: nowrap; }');
    this.rule = this.ROWS.map((r, i) => X.add(root, 'cx-hl', `left:${X1}px;top:${Y0 + i * RP - 8}px;width:1620px`));
    this.rule.push(X.add(root, 'cx-hl', `left:${X1}px;top:${Y0 + this.ROWS.length * RP - 8}px;width:1620px`));
    this.lb = this.ROWS.map((r, i) => X.add(root, 'cx-lb', `left:${X1}px;top:${Y0 + i * RP + 8}px;font-size:20px`, r[0]));
    this.cell = this.ROWS.map((r, i) => {
      const c = X.add(root, 'cl', `left:${X2}px;top:${Y0 + i * RP + 3}px;width:880px`, `<div class="cx-tx" style="color:var(--ink-2)">${r[1]}</div><div class="cx-tx y">${r[2]}</div>`);
      return [c, c.children[0], c.children[1]];
    });
    this.end = X.add(root, 'cx-tx', `left:${X1}px;top:${Y0 + this.ROWS.length * RP + 14}px`, 'Each change removes a wait between phases.');
  },

  at(t) {
    const M = Mock, X = CX;
    X.headAt(this, t);
    this.rule.forEach((el, i) => M.fade(el, t, 1.6 + i * 0.12, 0.5));
    this.ROWS.forEach((r, i) => {
      M.fade(this.lb[i], t, 1.8 + i * 0.3, 0.5);
      const [c, a, b] = this.cell[i];
      const p = M.p(t, X.B1 + 0.4 + i * 0.45, 0.8, 'inOutCubic');
      a.style.top = (-44 * p).toFixed(1) + 'px';
      b.style.top = (44 * (1 - p)).toFixed(1) + 'px';
      c.style.opacity = M.prog(t, 1.8 + i * 0.3, 0.4);
    });
    M.rise(this.end, t, X.B2 + 0.5, { dy: 8 });
  },
});
