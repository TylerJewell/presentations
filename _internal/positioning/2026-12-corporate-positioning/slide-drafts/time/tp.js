/* The path used by T1 and T3: nine segments from the start to Production, four work segments (Plan, Build, Test, Release)
   with a wait segment before, between and after them. Every segment is one element for the whole slide. Beat 1 draws the
   long path. Beat 2 shortens each work segment in place and the waits keep their length. Beat 3 closes each wait in turn so
   the segments slide together, and a dashed outline keeps the old length with the wait names dimmed. */
window.TP = {
  WORK: ['Plan', 'Build', 'Test', 'Release'],
  WAIT: ['Scarce experts', 'Limited capacity', 'Integration', 'Policy reviews', 'Production readiness'],
  GAP: 6, X0: 150, Y: 640, SH: 90,

  /* left edge and width of each of the nine segments; shrink[i] and close[k] run 0..1 */
  layout(c, shrink, close, grow) {
    const out = []; let x = this.X0;
    for (let j = 0; j < 9; j++) {
      const isWait = j % 2 === 0, k = j >> 1;
      const full = isWait ? c.wt * (1 - close[k]) : CX.lerp(c.wb, c.wa, shrink[k]);
      out.push([x, full * (grow ? grow[j] : 1)]);
      x += full + (isWait ? this.GAP * (1 - close[k]) : this.GAP);
    }
    return { seg: out, end: x - this.GAP };
  },

  render(slide, root, c) {
    const X = CX, Y = this.Y, SH = this.SH;
    slide.c = c;
    X.head(slide, root, c.l1, c.l2, c.sub, c.id);
    Mock.style('tp-css', `
      .tp-sg { border: 2px solid; border-radius: 6px; }
      .tp-wt { background-image: repeating-linear-gradient(135deg, rgba(241,241,241,.30) 0 3px, transparent 3px 12px); }
      .tp-wl { font: 500 23px/1.15 var(--sans); color: var(--ink-2); text-align: center; display: flex; justify-content: center; }
      .tp-wk { font: 600 27px/1 var(--sans); color: var(--ink); display: flex; justify-content: center; white-space: nowrap; }
      .tp-sm { font: 500 25px/1.2 var(--sans); color: var(--soft-grey); white-space: nowrap; }
      .tp-rb { overflow: hidden; }
      .tp-rb > div { white-space: nowrap; }
    `);
    slide.st.style.whiteSpace = 'normal'; slide.st.style.maxWidth = '1500px';
    const f = this.layout(c, [0, 0, 0, 0], [0, 0, 0, 0, 0]);
    slide.G0 = f; slide.endFull = f.end;
    slide.ghost = X.add(root, '', `left:${this.X0 - 12}px;top:${Y - 14}px;width:${f.end - this.X0 + 24}px;height:${SH + 28}px;border:1.5px dashed rgba(241,241,241,.6);border-radius:10px`);
    slide.seg = Array.from({ length: 9 }, (_, j) => X.add(root, 'tp-sg' + (j % 2 === 0 ? ' tp-wt' : ''), `top:${Y}px;height:${SH}px`));
    slide.wk = this.WORK.map((w) => X.add(root, 'tp-wk', `top:${Y - 44}px`, w));
    slide.wl = this.WAIT.map((w, k) => X.add(root, 'tp-wl', `top:${Y + SH + 18}px;width:${c.wt + 40}px`, w));
    slide.s0 = X.add(root, 'cx-tx', `left:${this.X0}px;top:${Y - 200}px;white-space:nowrap`, 'An idea or an existing system');
    slide.pd = X.add(root, 'cx-tx y', `top:${Y - 142}px;transform:translateX(-100%)`, 'Production');
    slide.alone = X.add(root, 'tp-sm', `left:${c.alx}px;top:${Y - 142}px;transform:translateX(-100%)`, 'AI coding tools alone');
  },

  /* keyframes common to both slides; returns the layout used so a slide can place its end block */
  at(slide, t) {
    const M = Mock, X = CX, c = slide.c, Y = this.Y, G0 = slide.G0;
    X.headAt(slide, t);
    const shrink = [0, 1, 2, 3].map((i) => M.p(t, X.B1 + 0.6 + i * 0.55, 1.0, 'inOutCubic'));
    const close = [0, 1, 2, 3, 4].map((k) => M.p(t, X.B2 + 0.5 + k * 0.6, 0.9, 'inOutCubic'));
    const grow = Array.from({ length: 9 }, (_, j) => (t < X.B1 ? M.p(t, 1.9 + j * 0.3, 0.6, 'inOutCubic') : 1));
    const f = this.layout(c, shrink, close, grow);
    const fl = this.layout(c, shrink, close);
    f.seg.forEach((s, j) => {
      const el = slide.seg[j], isWait = j % 2 === 0, k = j >> 1;
      X.place(el, s[0], Y, Math.max(s[1], 0));
      el.style.opacity = (t < X.B1 ? M.prog(t, 1.9 + j * 0.3, 0.15) : 1) * (isWait ? Math.min(1, s[1] / 10) : 1);
      const hot = isWait ? 0 : shrink[k];
      el.style.backgroundColor = X.mix(isWait ? [241, 241, 241, 0.04] : X.GF, X.YF, hot);
      el.style.borderColor = X.mix(X.GB, X.YB, hot);
    });
    slide.wk.forEach((el, i) => {
      const s = fl.seg[2 * i + 1];
      X.place(el, s[0], Y - 44, s[1]);
      M.fade(el, t, 1.9 + (2 * i + 1) * 0.3, 0.5);
    });
    const rel = M.p(t, X.B2 + 0.4, 1.4, 'inOutCubic');
    slide.wl.forEach((el, k) => {
      const s = fl.seg[2 * k], cur = s[0] + s[1] / 2, orig = G0.seg[2 * k][0] + slide.c.wt / 2;
      X.place(el, X.lerp(cur, orig, rel) - (slide.c.wt + 40) / 2, Y + this.SH + 18);
      el.style.opacity = M.prog(t, 1.9 + 2 * k * 0.3, 0.5) * (1 - 0.65 * M.p(t, X.B2 + 0.4, 0.8, 'inOutCubic'));
    });
    M.fade(slide.s0, t, 1.6, 0.5);
    slide.pd.style.left = fl.end + 'px';
    slide.pd.style.opacity = M.prog(t, 4.2, 0.5);
    slide.ghost.style.opacity = M.prog(t, X.B2 + 0.3, 0.8);
    slide.alone.style.opacity = Math.min(M.prog(t, X.B1 + 0.5, 0.5), 1 - M.prog(t, X.B2 + 0.2, 0.4));
    return fl;
  },
};
