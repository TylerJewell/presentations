/* Akka Optimize then lowers the token spend, in two ways shown as one picture that builds and stays.
   Routing: on the left the task plan, a block of 144 small marks that reads as hundreds of tasks. Tasks leave it,
   pass through Akka Optimize, which weighs cost, performance and accuracy, and sort between three models of different
   sizes, so no one model takes them all. They keep flowing on the live clock.
   Training: on the second beat the repetitive tasks in the plan light together in yellow; a fourth, smaller model
   appears, "Your model, trained on your data", its training line fills, and that work moves over to it.
   Under the picture a thin row names what Akka Optimize handles, each word lighting as it happens: selection,
   routing, training, inference, management. On the third beat the CCS Medical card rises on the right with its latency gain. */
registerSlide({
  id: 'optimize',
  act: 'risk',
  title: 'Akka Optimize then lowers the token spend',
  transition: 'cross',
  beats: [
    { t: 5.0, say: "A plan for a single system can hold hundreds of tasks. Akka Optimize looks at each one and routes it to the model that suits it, weighing cost, performance and accuracy, so every task runs on the cheapest model that does it well." },
    { t: 10.4, say: "For work that repeats, it goes further. Akka Optimize trains a smaller model on your own data and moves that work to it, a step at a time, within limits you set. Selection, routing, training, inference and management are all handled by Akka Optimize." },
    { t: 13.4, say: "CCS Medical runs its models and its model training on Akka Optimize. We moved both over from AdaptiveML in two months, and the models now answer with 90% lower latency on half the GPUs." },
  ],

  /* the task plan's block of marks, the Akka Optimize box, and the models: [name, centre y, size of its mark] */
  GX: 150, GY: 463, COLS: 8, ROWS: 18, GP: 13, CY: 580, RX: 410, RW: 240, RH: 84, EX: 890,
  MODELS: [['Large model', 450, 44], ['Mid-size model', 545, 34], ['Small model', 640, 26], ['Your model', 745, 18]],
  HANDLES: ['Selection', 'Routing', 'Training', 'Inference', 'Management'],
  N: 40,

  render(root) {
    const M = Mock, { GX, GY, COLS, ROWS, GP, CY, RX, RW, RH, EX } = this;
    root.classList.add('sl-opt');
    M.style('sl-opt', `
      .sl-opt .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-opt .ov text { font-family: var(--sans); fill: var(--ink); white-space: pre; }
      .sl-opt .ov .t-l { font-weight: 600; font-size: 20px; letter-spacing: .14em; text-transform: uppercase; fill: var(--soft-grey); }
      .sl-opt .ov .t-c { font-weight: 500; font-size: 20px; fill: var(--ink-2); }
      .sl-opt .ov .t-n { font-weight: 700; font-size: 26px; letter-spacing: -.01em; }
      .sl-opt .ov .t-r { font-weight: 700; font-size: 26px; letter-spacing: -.01em; }
      .sl-opt .ov .t-h { font-weight: 600; font-size: 24px; }
      .sl-opt .ov .pa { fill: none; stroke: rgba(241,241,241,.3); stroke-width: 1.5; }
      .sl-opt .ov .st { stroke: var(--yellow); stroke-width: 3; stroke-linecap: round; }
      .sl-opt .ov .md { fill: #000; stroke: var(--ink); stroke-width: 1.5; }
      .sl-opt .ov .md.y { stroke: var(--yellow); stroke-width: 2; }
      .sl-opt .ov .rt { fill: #0B0B0E; stroke: var(--yellow); stroke-width: 2; }
      .sl-opt .ov .trk { stroke: rgba(241,241,241,.3); stroke-width: 3; stroke-linecap: round; }
      .sl-opt .ov .trn { stroke: var(--yellow); stroke-width: 3; stroke-linecap: round; }
      .sl-opt .ov .hr { stroke: rgba(241,241,241,.22); stroke-width: 1; }
      .sl-opt > .st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .sl-opt .card { left: 1270px; top: 440px; width: 500px; box-sizing: border-box; padding: 30px 36px 32px; display: flex; flex-direction: column; gap: 16px; }
      .sl-opt .card .wm { line-height: 0; }
      .sl-opt .card .dk-fig { font-size: 150px; }
      .sl-opt .card .dk-say { font-size: 25px; }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka Optimize then lowers', '<span class="tk-y">the token spend.</span>']);
    this.sub = M.mount(root, '<p class="st">It routes every task to the right model, and trains small models on your data for repetitive work.</p>').root;

    const ov = root.appendChild(M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    const S = (tag, a) => M.svg(tag, a, ov);
    const text = (x, y, str, cls, anchor = 'start') => { const el = S('text', { x, y, class: cls, 'text-anchor': anchor }); el.textContent = str; return el; };

    /* the task plan; a mark is repetitive work when its noise falls under the share that repeats */
    this.lplan = text(GX, GY - 20, 'Task plan', 't-l');
    this.marks = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const el = S('rect', { x: GX + c * GP, y: GY + r * GP, width: 8, height: 8, rx: 1.5 });
      this.marks.push({ el, r, rep: M.noise(r * COLS + c + 11) < 0.42 });
    }
    const gx1 = GX + COLS * GP + 6, OX = RX + RW;
    this.pin = S('path', { class: 'pa', d: `M${gx1} ${CY}H${RX}` });
    this.out = this.MODELS.map(([, y]) => S('path', { class: 'pa', d: `M${OX} ${CY}C${OX + 130} ${CY} ${EX - 130} ${y} ${EX} ${y}` }));
    /* the tasks in flight, drawn before the box so that a task passing through it is hidden inside it */
    this.strokes = Array.from({ length: this.N }, () => S('line', { class: 'st' }));
    this.box = S('rect', { class: 'rt', x: RX, y: CY - RH / 2, width: RW, height: RH, rx: 10 });
    this.lbox = text(RX + RW / 2, CY + 9, 'Akka Optimize', 't-r', 'middle');
    this.crit = ['Cost', 'Performance', 'Accuracy'].map((s, k) => text(RX + RW / 2 + [-128, -10, 128][k], CY + RH / 2 + 38, s, 't-c', 'middle'));

    /* the models, each mark sized to its model; the last is the one trained on your data */
    this.mods = this.MODELS.map(([n, y, sz], k) => {
      const g = M.svg('g', {}, ov);
      M.svg('rect', { class: 'md' + (k === 3 ? ' y' : ''), x: EX + 1, y: y - sz / 2, width: sz, height: sz, rx: 3 }, g);
      const tx = M.svg('text', { x: EX + 66, y: y + (k === 3 ? -4 : 9), class: 't-n' }, g);
      tx.textContent = n;
      return g;
    });
    const ym = this.MODELS[3][1];
    const sub = M.svg('text', { x: EX + 66, y: ym + 24, class: 't-c' }, this.mods[3]);
    sub.textContent = 'Trained on your data.';
    this.tx0 = EX + 66; this.tx1 = EX + 66 + 190; this.ty = ym + 42;
    M.svg('path', { class: 'trk', d: `M${this.tx0} ${this.ty}H${this.tx1}` }, this.mods[3]);
    this.trn = M.svg('path', { class: 'trn' }, this.mods[3]);

    /* what Akka Optimize handles, as one thin row */
    this.hr = S('path', { class: 'hr', d: 'M150 846H1190' });
    this.lh = text(150, 886, 'Akka Optimize handles', 't-l');
    this.hs = this.HANDLES.map((s, k) => text(512 + [0, 140, 256, 380, 512][k], 887, s, 't-h'));

    this.card = M.mount(root, `<div class="card tk-card"><div class="wm">${Logos.img('CCS Medical', 54)}</div><p class="dk-fig"><span data-k="n">0</span>%</p><p class="dk-say">lower latency, on half the GPUs, for the CCS Medical models after they moved to Akka Optimize from AdaptiveML.</p></div>`);
  },

  at(t) {
    const M = Mock, B = this.beats, Lv = M.abs(t), T2 = B[0].t, T3 = B[1].t;
    const show = (el, start, dur = 0.5) => { el.style.opacity = M.ease.css(M.prog(t, start, dur)).toFixed(3); };
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.rise(this.sub, t, 1.0, { dy: 10 });

    /* beat 1: the plan, Akka Optimize and what it weighs, then the three models it routes between */
    show(this.lplan, 1.3);
    const rep = M.prog(t, T2 + 0.4, 0.5) > 0.5;
    this.marks.forEach((m) => {
      m.el.style.opacity = M.prog(t, 1.4 + m.r * 0.04, 0.3).toFixed(3);
      /* beat 2: the repetitive tasks light together */
      m.el.style.fill = m.rep && rep ? 'var(--yellow)' : 'rgba(241,241,241,.42)';
    });
    M.draw(this.pin, t, 2.1, 0.5, 'inOutCubic');
    show(this.box, 2.3); show(this.lbox, 2.4);
    this.crit.forEach((el, k) => show(el, 2.8 + k * 0.18));
    const moved = M.p(t, T2 + 2.6, 1.6, 'inOutCubic');
    this.mods.forEach((g, k) => {
      const st = k < 3 ? 3.0 + k * 0.22 : T2 + 0.9;
      M.draw(this.out[k], t, k < 3 ? st : T2 + 2.3, 0.8, 'inOutCubic');
      M.rise(g, t, st + 0.5 * (k < 3), { dy: 10, dur: 0.6, fade: 0.5 });
    });
    /* the new model trains before any work moves to it */
    const tr = M.p(t, T2 + 1.2, 1.3, 'inOutCubic');
    this.trn.setAttribute('d', `M${this.tx0} ${this.ty}H${M.lerp(this.tx0, this.tx1, tr).toFixed(1)}`);
    this.trn.style.opacity = tr > 0.01 ? 1 : 0;

    /* tasks flow on the live clock: each takes the model that suits it, and once your model is trained the
       repetitive ones move over to it */
    const on = M.prog(t, 3.9, 0.6);
    const Li = this.pin._L || (this.pin._L = this.pin.getTotalLength());
    const Lo = this.out.map((p) => p._L || (p._L = p.getTotalLength())), Lt = Li + Math.max(...Lo) + this.RW;
    this.strokes.forEach((s, i) => {
      const period = 3.4, u = (((Lv / period) + i / this.N) % 1 + 1) % 1, cycle = Math.floor(Lv / period + i / this.N);
      const r = M.noise(i * 31 + cycle * 7);
      let k = r < 0.2 ? 0 : r < 0.55 ? 1 : 2;
      if (M.noise(i * 17 + 3) < 0.42 && M.noise(i * 5 + cycle * 3) < moved) k = 3;
      const p = this.out[k], d = u * Lt;
      const at = (q) => (q <= Li ? this.pin.getPointAtLength(Math.max(0, q)) : q <= Li + this.RW ? { x: this.RX + (q - Li), y: this.CY } : p.getPointAtLength(Math.min(Lo[k], (q - Li - this.RW) / (Lt - Li - this.RW) * Lo[k])));
      const a = at(d), b = at(Math.max(0, d - 14));
      s.setAttribute('x1', b.x.toFixed(1)); s.setAttribute('y1', b.y.toFixed(1));
      s.setAttribute('x2', a.x.toFixed(1)); s.setAttribute('y2', a.y.toFixed(1));
      s.style.opacity = (on * Math.min(1, u / 0.04, (1 - u) / 0.05)).toFixed(3);
    });

    /* the row under the picture: each word lights as Akka Optimize does it */
    show(this.hr, 2.6); show(this.lh, 2.6);
    const lit = [3.0, 4.0, T2 + 1.2, T2 + 2.8, T2 + 3.8];
    this.hs.forEach((el, k) => {
      show(el, 2.7 + k * 0.1);
      el.style.fill = t >= lit[k] ? 'var(--ink)' : 'var(--soft-grey)';
    });

    /* beat 3: the proof */
    M.rise(this.card.root, t, T3 + 0.3, { dy: 22 });
    M.countUp(this.card.n, t, T3 + 0.6, 1.2, 0, 90);
  },
});
