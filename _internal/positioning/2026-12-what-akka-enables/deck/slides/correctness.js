/* Every change passes conformance testing before it reaches production. One picture that sets in whole with the
   headline: test cases on the left feed both the original system and the replacement; each pair of answers leaves the
   two systems and meets at a comparison point, where it turns green, in a stream that never stops. Beside it the four
   kinds of conformance test mark green one after another: parity with the original, integration tests, evaluation
   runs and adversarial red-teaming. Under it the results table, Manulife's underwriting calculator and the
   eighth-largest global bank's payments prototype, with the answers that were the same and those that differed with the cause found that count up once,
   quickly. */
registerSlide({
  id: 'correctness',
  act: 'specify',
  title: 'Every change passes conformance testing before it reaches production',
  transition: 'cross',
  /* the picture is set 12 px higher, for even space under the headline and inside the frame */
  SHIFT: -12,
  beats: [
    { t: 5.0, say: "Before a system reaches production, it passes its conformance tests. We use the original system to ensure conformity and to guarantee correctness. The same test cases run through the original system and the replacement, and every pair of answers is compared. Integration tests run against your existing systems, evaluation runs score the AI the system uses, and adversarial red-teaming attacks it. Manulife rebuilt its underwriting calculator this way, and all 2,000 test cases gave the same answer on both systems. The eighth-largest global bank had a prototype of the cheque-deposit part of its $500 billion payments system in one working day. 99.4% of the answers were identical, and every difference was explained. A system is released only when nothing is unexplained." },
  ],

  /* the paths a test case takes: from the source, through a system, to the comparison point */
  SRC: [214, 524], CMP: [1250, 524], BX0: 430, BX1: 1060, TOPY: 458, BOTY: 590, BH: 74,
  ROWS: [
    ['Manulife', 'Underwriting calculator, 2,000 test cases', [2000, 0], (v) => Math.round(v).toLocaleString('en-US')],
    ['The eighth-largest global bank', 'Payments prototype, built in one working day', [99.4, 0.6], (v) => v.toFixed(1) + '%'],
  ],
  COLS: [1450, 1770],
  CHECKS: ['Parity with the original', 'Integration tests', 'Evaluation runs', 'Adversarial red-teaming'],
  N: 16,

  render(root) {
    const M = Mock;
    root.classList.add('sl-correctness');
    const { BX0, BX1, TOPY, BOTY, BH } = this;
    M.style('sl-correctness', `
      .sl-correctness .st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); }
      .sl-correctness .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-correctness .ov .ln { fill: none; stroke: rgba(241,241,241,.45); stroke-width: 1.5; }
      .sl-correctness .ov .src { fill: var(--ink); }
      .sl-correctness .ov .cmp { fill: #000; stroke: var(--green); stroke-width: 2; }
      .sl-correctness .ov .dt { fill: var(--yellow); }
      .sl-correctness .ov .dt.ok { fill: var(--green); }
      .sl-correctness .sy { left: ${BX0}px; width: ${BX1 - BX0}px; height: ${BH}px; box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.55);
        border-radius: 4px; background: #000; display: flex; align-items: center; padding: 0 26px; font: 700 30px/1 var(--sans); letter-spacing: -.015em; color: var(--ink); }
      .sl-correctness .lb { font: 600 17px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-correctness .lb.g { color: var(--green); }
      .sl-correctness .th { bottom: ${1080 - 741}px; line-height: 1.35; text-align: right; }
      .sl-correctness .ck { left: 1330px; display: flex; align-items: center; gap: 16px; font: 600 25px/1 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-correctness .ck i { width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--green); box-sizing: border-box; }
      .sl-correctness .ck.on i { background: var(--green); }
      .sl-correctness .rw { left: var(--gut); width: 1620px; height: 84px; }
      .sl-correctness .rw .rl { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.2); }
      .sl-correctness .rw .nm { position: absolute; left: 0; top: 22px; white-space: nowrap; }
      .sl-correctness .rw .nm b { display: block; font: 700 30px/1 var(--sans); letter-spacing: -.015em; color: var(--ink); }
      .sl-correctness .rw .nm span { display: block; margin-top: 8px; font: 500 20px/1 var(--sans); color: var(--ink-3); }
      .sl-correctness .rw .v { position: absolute; top: 20px; width: 240px; text-align: right; font: 700 48px/1 var(--sans); letter-spacing: -.02em;
        color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .sl-correctness .rw .v.g { color: var(--green); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Every change passes conformance testing', '<span class="tk-y">before it reaches production.</span>']);
    this.st = M.mount(root, `<p class="st">When a system is replaced, we use the original to ensure conformity and to guarantee correctness.</p>`).root;

    /* the two routes, drawn under the systems' boxes, which hide the work while it runs */
    const ov = root.appendChild(M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    const [sx, sy] = this.SRC, [cx, cy] = this.CMP;
    const route = (y) => [[sx, sy], [BX0 - 60, y], [BX1 + 60, y], [cx, cy]];
    this.routes = [route(TOPY), route(BOTY)].map((pts) => {
      const segs = pts.slice(1).map((p, k) => Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]));
      return { pts, segs, len: segs.reduce((a, c) => a + c, 0), el: M.svg('path', { class: 'ln', d: 'M' + pts.map((p) => p.join(' ')).join('L') }, ov) };
    });
    this.dots = Array.from({ length: this.N }, () => this.routes.map(() => M.svg('circle', { class: 'dt', r: 6 }, ov)));
    this.src = M.svg('circle', { class: 'src', cx: sx, cy: sy, r: 9 }, ov);
    this.cmp = M.svg('circle', { class: 'cmp', cx, cy, r: 12 }, ov);
    this.sys = [['Original system', TOPY], ['Replacement, built with Akka', BOTY]]
      .map(([s, y]) => M.mount(root, `<div class="sy" style="top:${y - BH / 2}px">${s}</div>`).root);
    this.labs = [
      M.mount(root, `<div class="lb" style="left:${sx - 64}px;top:${sy + 26}px">Test cases</div>`).root,
    ];
    this.cks = this.CHECKS.map((s, i) => M.mount(root, `<div class="ck" style="top:${cy - 96 + i * 56 - 12}px"><i></i>${s}</div>`).root);

    /* the results table */
    this.ths = ['Same answer', 'Different, cause found'].map((s, k) =>
      M.mount(root, `<div class="lb th" style="left:${this.COLS[k] - 300}px;width:300px">${s}</div>`).root);
    this.rows = this.ROWS.map(([who, sys], i) => {
      const r = M.mount(root, `<div class="rw" style="top:${756 + i * 112}px"><div class="rl"></div>
        <div class="nm">${Logos.of(who) ? Logos.img(who, 40) : `<b>${who}</b>`}<span>${sys}</span></div>
        ${this.COLS.map((x, k) => `<div class="v" style="left:${x - 150 - 240}px">0</div>`).join('')}</div>`);
      return { el: r.root, vs: [...r.root.querySelectorAll('.v')] };
    });
  },

  at(t) {
    const M = Mock;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    /* the whole picture and the table set in with the headline */
    [this.st, this.src, ...this.sys, this.cmp, ...this.labs, ...this.cks, ...this.ths].forEach((el) => M.fade(el, t, 0.9, 0.6));
    this.routes.forEach((r) => { r.el.style.strokeDasharray = 'none'; r.el.style.opacity = M.ease.css(M.prog(t, 0.9, 0.6)).toFixed(3); });
    this.cks.forEach((el, i) => el.classList.toggle('on', t >= 1.6 + i * 0.15));

    /* pairs of test cases stream from the first beat on, evenly spaced and at one speed, on the live clock so they
       never stop at a pause; each pair turns green as it meets at the comparison point and fades just past it */
    const on = M.prog(t, 1.2, 0.5), life = 2.4, cyc = 1.12, live = M.abs(t);
    this.dots.forEach((pair, k) => {
      const u = ((((live / life) + (k * cyc) / this.N) % cyc) + cyc) % cyc;
      pair.forEach((c, j) => {
        if (on <= 0) { c.style.opacity = '0'; return; }
        const r = this.routes[j];
        let d = Math.min(1, u) * r.len, s = 0;
        while (s < r.segs.length - 1 && d > r.segs[s]) { d -= r.segs[s]; s++; }
        const f = Math.min(1, d / r.segs[s]), a = r.pts[s], b = r.pts[s + 1];
        c.setAttribute('cx', M.lerp(a[0], b[0], f).toFixed(1));
        c.setAttribute('cy', M.lerp(a[1], b[1], f).toFixed(1));
        c.classList.toggle('ok', u >= 1);
        c.style.opacity = (on * (u >= 1 ? 1 - (u - 1) / (cyc - 1) : M.clamp(u * 12))).toFixed(3);
      });
    });

    /* the results, counted up quickly once the table has set in */
    this.rows.forEach((r, i) => {
      const at = 0.9;
      M.fade(r.el, t, at, 0.6);
      const [, , vals, fmt] = this.ROWS[i];
      r.vs.forEach((el, k) => M.countUp(el, t, 1.3, 0.8, 0, vals[k], (v) => fmt(v, k)));
    });
  },
});
