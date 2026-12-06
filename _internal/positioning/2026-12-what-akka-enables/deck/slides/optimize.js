/* Akka Optimize then lowers the token spend. One picture that builds and stays: model requests come in on the left,
   pass through Akka Optimize, and split between a large model from a vendor and a small model trained on the
   company's data. On the second beat the share going to the small model grows, and under the picture the experiment
   that moves it steps through 5, 25, 50 and 100 percent of the traffic. On the third the CCS Medical card rises on the
   right, and the picture holds with requests still flowing. */
registerSlide({
  id: 'optimize',
  act: 'risk',
  title: 'Akka Optimize then lowers the token spend',
  transition: 'cross',
  beats: [
    { t: 4.0, say: "Akka Optimize then lowers that spend. It finds the avoidable cost: prompts that skip the cache, failed attempts, duplicate requests, reasoning above the median, tool definitions that are never called, and answers that run long. It also sits between your agents and the models. It sends the hard requests to a large model from a vendor, and the routine ones to a small model trained on your own data, which costs less to run." },
    { t: 8.0, say: "Each move to a smaller model is an experiment. It takes five percent of real traffic, then twenty-five, fifty, and all of it, within cost and failure limits the owner sets, and the owner decides each step. The ledger keeps every estimated saving beside the saving realized." },
    { t: 11.0, say: "CCS Medical runs its models and its model training on Akka Optimize. We moved both over from AdaptiveML in two months." },
  ],

  /* the source, the router box, and the two model ends */
  SX: 150, SY: 600, RX: 380, RW: 220, RH: 84, EX: 880, LY: 470, SMY: 730, N: 30,

  render(root) {
    const M = Mock;
    root.classList.add('sl-opt');
    M.style('sl-opt', `
      .sl-opt .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-opt .ov .pa { fill: none; stroke: rgba(241,241,241,.3); stroke-width: 1.5; }
      .sl-opt .ov .st { stroke: var(--yellow); stroke-width: 3; stroke-linecap: round; }
      .sl-opt .ov .md { fill: none; stroke: var(--ink); stroke-width: 1.5; }
      .sl-opt .ov .md.sm { stroke: var(--yellow); }
      .sl-opt .ov .rt { fill: #0B0B0E; stroke: var(--yellow); stroke-width: 2; }
      .sl-opt .rl { display: flex; align-items: center; justify-content: center; font: 700 26px/1 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .sl-opt .ml { display: flex; flex-direction: column; gap: 8px; }
      .sl-opt .ml b { font: 700 28px/1 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .sl-opt .ml span { font: 500 21px/1.2 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .sl-opt > .st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); }
      .sl-opt > .xl { left: var(--gut); top: 930px; font: 600 19px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-opt > .xr { left: 400px; top: 939px; width: 450px; height: 1.5px; background: rgba(241,241,241,.3); }
      .sl-opt > .xs { top: 918px; width: 90px; height: 42px; box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.5); border-radius: 21px; background: #000; z-index: 1;
        display: flex; align-items: center; justify-content: center; font: 600 20px/1 var(--sans); color: var(--ink-2); }
      .sl-opt > .xs.on { border-color: var(--yellow); background: var(--yellow); color: #000; }
      .sl-opt .sl { font: 600 19px/1 var(--sans); letter-spacing: .16em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-opt .card { left: 1250px; top: 380px; width: 520px; box-sizing: border-box; padding: 34px 40px 36px; display: flex; flex-direction: column; gap: 18px; }
      .sl-opt .card .wm { font: 700 38px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .sl-opt .card .dk-fig { font-size: 170px; }
      .sl-opt .card .dk-say { font-size: 25px; }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka Optimize then lowers', '<span class="tk-y">the token spend.</span>']);
    this.st = M.mount(root, '<p class="st">It removes avoidable cost and moves routine work to small models.</p>').root;
    this.xl = M.mount(root, '<div class="xl">Experiment</div>').root;
    this.xs = ['5%', '25%', '50%', '100%'].map((s, k) => M.mount(root, `<div class="xs" style="left:${370 + k * 150}px">${s}</div>`).root);
    this.xr = M.mount(root, '<div class="xr"></div>').root;

    const { SX, SY, RX, RW, RH, EX, LY, SMY } = this;
    const ov = M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>');
    root.appendChild(ov);
    const OX = RX + RW;
    const path = (ey) => `M${OX} ${SY}C${OX + 150} ${SY} ${EX - 150} ${ey} ${EX} ${ey}`;
    this.pin = M.svg('path', { class: 'pa', d: `M${SX} ${SY}H${RX}` }, ov);
    this.pl = M.svg('path', { class: 'pa', d: path(LY) }, ov);
    this.ps = M.svg('path', { class: 'pa', d: path(SMY) }, ov);
    /* drawn before the box, so a request passing through it is hidden inside it */
    this.strokes = Array.from({ length: this.N }, () => M.svg('line', { class: 'st' }, ov));
    this.box = M.svg('rect', { class: 'rt', x: RX, y: SY - RH / 2, width: RW, height: RH, rx: 10 }, ov);
    this.ends = [
      M.svg('rect', { class: 'md', x: EX + 0.75, y: LY - 21.25, width: 42.5, height: 42.5, rx: 4 }, ov),
      M.svg('rect', { class: 'md sm', x: EX + 0.75, y: SMY - 13.25, width: 26.5, height: 26.5, rx: 3 }, ov),
    ];
    this.rl = M.mount(root, `<div class="rl" style="left:${RX}px;top:${SY - RH / 2}px;width:${RW}px;height:${RH}px">Akka Optimize</div>`).root;
    this.src0 = M.mount(root, `<div class="sl" style="left:${SX}px;top:${SY - 46}px">Model requests</div>`).root;
    this.labs = [
      M.mount(root, `<div class="ml" style="left:${EX + 66}px;top:${LY - 30}px"><b>Large model</b><span>Hard requests.<br>From a model vendor.</span></div>`).root,
      M.mount(root, `<div class="ml" style="left:${EX + 66}px;top:${SMY - 30}px"><b>Small model</b><span>Routine requests.<br>Trained on your data.</span></div>`).root,
    ];
    this.card = M.mount(root, `<div class="card tk-card"><div class="wm">${Logos.img('CCS Medical', 60)}</div><p class="dk-fig"><span data-k="n">0</span><span class="u">months</span></p><p class="dk-say">Akka migrated the CCS Medical models and small-model training to Akka Optimize from AdaptiveML in two months.</p></div>`);

    /* the picture, centred in the stage height below the headline */
    const pic = M.html('<div class="mk-world"></div>');
    [...root.children].filter((el) => !el.matches('.tk-top, .dk-src, .mk-dotgrid, .st, .xl, .xs, .xr')).forEach((el) => pic.appendChild(el));
    root.appendChild(pic);
    pic.style.transform = 'translateY(60px)';
  },

  at(t) {
    const M = Mock, B = this.beats, Lv = M.abs(t);
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.rise(this.st, t, 1.0, { dy: 10 });

    /* the picture draws on the first beat */
    const D = 1.0;
    M.fade(this.src0, t, D, 0.6);
    M.draw(this.pin, t, D, 0.6, 'inOutCubic');
    M.fade(this.box, t, D + 0.4, 0.5);
    M.fade(this.rl, t, D + 0.5, 0.5);
    M.draw(this.pl, t, D + 0.9, 0.9, 'inOutCubic');
    M.draw(this.ps, t, D + 1.1, 0.9, 'inOutCubic');
    this.ends.forEach((e, i) => M.fade(e, t, D + 1.6 + i * 0.2, 0.5));
    this.labs.forEach((l, i) => M.rise(l, t, D + 1.8 + i * 0.2, { dy: 10 }));

    /* requests flow from the start; the small model's share grows from a third to most of them on the second beat */
    const share = M.lerp(0.35, 0.8, M.p(t, B[0].t + 0.3, 2.4, 'inOutCubic'));
    const on = M.prog(t, D + 2.0, 0.6);
    const Li = this.pin._L || (this.pin._L = this.pin.getTotalLength());
    const Ll = this.pl._L || (this.pl._L = this.pl.getTotalLength()), Ls = this.ps._L || (this.ps._L = this.ps.getTotalLength());
    const Lt = Li + Math.max(Ll, Ls);
    this.strokes.forEach((s, i) => {
      const period = 3.0, u = (((Lv / period) + i / this.N) % 1 + 1) % 1;
      const cycle = Math.floor(Lv / period + i / this.N);
      const toSmall = M.noise(i * 31 + cycle * 7) < share;
      const p = toSmall ? this.ps : this.pl, L = toSmall ? Ls : Ll;
      /* along the way in, through the box (hidden inside it), and out along the chosen path */
      const d = u * Lt;
      const at = (q) => (q <= Li ? this.pin.getPointAtLength(Math.max(0, q)) : p.getPointAtLength(Math.min(L, (q - Li) / (Lt - Li) * L)));
      const a = at(d), b = at(Math.max(0, d - 14));
      s.setAttribute('x1', b.x.toFixed(1)); s.setAttribute('y1', b.y.toFixed(1));
      s.setAttribute('x2', a.x.toFixed(1)); s.setAttribute('y2', a.y.toFixed(1));
      s.style.opacity = (on * Math.min(1, u / 0.04, (1 - u) / 0.05)).toFixed(3);
    });

    /* the experiment steps through its shares as the small model's share grows */
    [this.xl, this.xr, ...this.xs].forEach((el) => M.fade(el, t, D + 1.8, 0.5));
    this.xs.forEach((el, k) => el.classList.toggle('on', t >= B[0].t + 0.3 + k * 0.6));

    const C = B[1].t + 0.3;
    M.rise(this.card.root, t, C, { dy: 22 });
    M.countUp(this.card.n, t, C + 0.3, 1.2, 0, 2);
  },
});
