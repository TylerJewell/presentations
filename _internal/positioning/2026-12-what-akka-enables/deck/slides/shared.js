/* The second saving: every system shares one runtime, so the cost of each falls as systems are added. One chart and a
   proof beside it. The chart has hairline axes and no numbers, since none are measured: "Cost per system" up,
   "Systems on the runtime" across, a point for each system. A grey line stays flat, each system on its own; a yellow
   line starts at the same point, falls and flattens, on Akka. The gap that opens between them is the message. Beside
   it, Manulife's Python systems rebuilt on Akka: two figures that count up once. The axes and the grey line draw on
   the first beat, the yellow line on the second, the figures on the third. Everything stays.
   Source for the figures: Tyler (2026-12-09), Manulife's Python systems rebuilt on Akka. */
registerSlide({
  id: 'shared',
  act: 'close',
  title: 'Akka gets cheaper with every system',
  transition: 'cross',
  beats: [
    { t: 4.8, say: "Rebuilding is only the first saving. When each system runs on its own, it brings its own servers and memory, so the cost per system stays the same however many you run." },
    { t: 9.2, say: "On Akka, every system shares one runtime. Capacity you pay for once serves every system, so the cost per system falls with each one you add." },
    { t: 12.6, say: "And the systems themselves run better. Manulife rebuilt its Python systems on Akka, and they reached three hundred percent higher concurrency and ninety-three percent lower latency. Manulife's sales agent in Singapore went from three point one percent technical errors to two hundredths of a percent." },
  ],

  /* the axes meet at (OX, OY); the y axis rises to YT and the x axis runs to XR. N systems, the first at X0 and STEP
     apart. Both lines start at FLAT; the yellow one falls toward FLOOR as a fixed part plus a share of the runtime */
  OX: 190, OY: 820, YT: 440, XR: 960, N: 8, X0: 250, STEP: 92, FLAT: 520, FLOOR: 770,

  render(root) {
    const M = Mock, { OX, OY, YT, XR, N, X0, STEP, FLAT, FLOOR } = this;
    root.classList.add('sl-sh');
    M.style('sl-sh', `
      .sl-sh .pt { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-sh .pt text { font-family: var(--sans); white-space: pre; }
      .sl-sh .pt .t-l { font-weight: 600; font-size: 20px; letter-spacing: .14em; text-transform: uppercase; fill: var(--soft-grey); }
      .sl-sh .pt .t-n { font-weight: 600; font-size: 24px; fill: var(--ink-2); }
      .sl-sh .pt .t-n.y { fill: var(--yellow); }
      .sl-sh .pt .ax { fill: none; stroke: rgba(241,241,241,.4); stroke-width: 1.5; }
      .sl-sh .pt .la { fill: none; stroke: var(--ink-3); stroke-width: 3; stroke-linecap: round; }
      .sl-sh .pt .lb { fill: none; stroke: var(--yellow); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
      .sl-sh .pt .da { fill: #000; stroke: var(--ink-3); stroke-width: 3; }
      .sl-sh .pt .db { fill: var(--yellow); }
      .sl-sh .pf { left: 1300px; top: 420px; width: 470px; display: flex; flex-direction: column; align-items: flex-start; }
      .sl-sh .pf .who { display: flex; align-items: center; gap: 14px; font: 700 34px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); white-space: nowrap; }
      .sl-sh .pf .who i { font-style: normal; font-weight: 500; color: var(--ink-3); }
      .sl-sh .pf .dk-fig2 { margin-top: 28px; font-size: 104px; }
      .sl-sh .pf .dk-fig2 + .dk-lab { margin-top: 12px; color: var(--ink-2); }
    `);
    M.dotGrid(root);
    const top = root.appendChild(M.html('<div class="tk-top"></div>'));
    this.head = Talk.lines(top, ['Akka gets cheaper', '<span class="tk-y">with every system.</span>']);
    this.sub = top.appendChild(M.html('<p class="tk-m">Every system operates on shared memory and compute.</p>'));
    const g = root.appendChild(M.html('<svg class="pt" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    const text = (x, y, str, cls, anchor = 'start') => { const el = M.svg('text', { x, y, class: cls, 'text-anchor': anchor }, g); el.textContent = str; return el; };

    this.axes = M.svg('path', { class: 'ax', d: `M${OX} ${YT}V${OY}H${XR}` }, g);
    this.ly = text(OX, YT - 22, 'Cost per system', 't-l');
    this.lx = text(XR, OY + 40, 'Systems on the runtime', 't-l', 'end');

    /* where each system's point sits on each line */
    const xs = [...Array(N)].map((_, i) => X0 + i * STEP);
    const pa = xs.map((x) => [x, FLAT]), pb = xs.map((x, i) => [x, FLOOR - (FLOOR - FLAT) * (0.12 + 0.88 / (i + 1))]);
    this.la = M.svg('path', { class: 'la', d: `M${pa[0][0]} ${FLAT}H${pa[N - 1][0]}` }, g);
    this.lb = M.svg('path', { class: 'lb', d: Talk.smooth(pb, 0.4) }, g);
    this.da = pa.map(([x, y]) => M.svg('circle', { class: 'da', cx: x, cy: y, r: 6 }, g));
    this.db = pb.map(([x, y]) => M.svg('circle', { class: 'db', cx: x, cy: y, r: 7 }, g));
    this.na = text(xs[N - 1] + 26, FLAT + 8, 'Each system on its own', 't-n');
    this.nb = text(xs[N - 1] + 26, pb[N - 1][1] + 8, 'On Akka', 't-n y');

    this.pf = M.mount(root, `<div class="pf"><div class="who">Manulife Python<i>→</i>Akka</div>
      <p class="dk-fig2"><span data-k="a">0</span>%</p><div class="dk-lab">higher concurrency</div>
      <p class="dk-fig2"><span data-k="b">0</span>%</p><div class="dk-lab">lower latency</div>
      <p class="dk-fig2"><span data-k="c">0</span>%</p><div class="dk-lab">Sales agent errors, from 3.1%</div></div>`);
  },

  at(t) {
    const M = Mock, B = this.beats, { N } = this, T2 = B[0].t, T3 = B[1].t;
    const show = (el, start, dur = 0.5) => { el.style.opacity = M.ease.css(M.prog(t, start, dur)).toFixed(3); };
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.rise(this.sub, t, 1.0, { dy: 12 });

    /* beat 1: the axes, then the flat line, a point landing for each system as the line reaches it */
    M.draw(this.axes, t, 1.4, 0.9, 'inOutCubic');
    show(this.ly, 1.7); show(this.lx, 2.0);
    M.draw(this.la, t, 2.4, 1.6, 'linear');
    this.da.forEach((d, i) => show(d, 2.4 + 1.6 * i / (N - 1) - 0.05, 0.2));
    show(this.na, 4.0);

    /* beat 2: the yellow line leaves the same point and falls away under it */
    M.draw(this.lb, t, T2 + 0.5, 2.4, 'linear');
    this.db.forEach((d, i) => show(d, T2 + 0.5 + 2.4 * Math.pow(i / (N - 1), 0.82) - 0.05, 0.2));
    show(this.nb, T2 + 3.0);

    /* beat 3: the proof, its figures counting up once */
    M.rise(this.pf.root, t, T3 + 0.4, { dy: 12 });
    M.countUp(this.pf.a, t, T3 + 0.7, 1.4, 0, 300);
    M.countUp(this.pf.b, t, T3 + 0.9, 1.4, 0, 93);
    M.countUp(this.pf.c, t, T3 + 1.1, 1.4, 3.1, 0.02, (v) => v.toFixed(2));
  },
});
