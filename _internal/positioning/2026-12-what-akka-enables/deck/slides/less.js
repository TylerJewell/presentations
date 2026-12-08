/* AI writes less, and reviewers review less. One picture in the perspective of slide 5: slabs seen from above and to
   one side. On top lies one bright plane, outlined in yellow, with the component architecture drawn on it: the
   endpoint starts a workflow, the workflow calls an agent, which keeps its memory, and updates an entity; the entity's
   events build a view and reach a consumer; the endpoint queries the view. That plane is what AI writes and your team
   reviews. Under it stand nine quiet planes, one for each requirement Akka provides, each named on its front edge.
   The component plane and its architecture draw in on the first beat, the nine planes appear under it from the top
   down on the second, and on the third a request crosses the top plane on the live clock while the measure rises
   beside the stack: a global airline's RAG chat application went from 210K lines of code to 9K, in 36 hours. */
registerSlide({
  id: 'less',
  act: 'specify',
  title: 'AI writes less, and reviewers review less',
  transition: 'cross',
  beats: [
    { t: 5.4, say: "Every system Akka Specify builds is composed from Akka components. An endpoint starts a workflow, the workflow calls an agent with its memory and updates an entity, and the entity's events build a view and reach a consumer. This is the layer AI writes, and the layer your team reviews." },
    { t: 10.6, say: "Everything under it, Akka provides: identity, durability, replication, failover, scaling, sharding, circuit breakers, caching, and backpressure. AI writes none of it, and your team reviews none of it." },
    { t: 13.8, say: "That is why AI writes less, and your reviewers review less. A global airline's RAG chat application went from 210,000 lines of code to 9,000, and it was built in 36 hours." },
  ],

  /* a plane spans X0 to X1, H deep on the stage, leaning SK; the component plane's top is TOP, the first runtime
     plane lies GAP under it and the rest PITCH apart */
  X0: 150, X1: 1150, SK: 70, H: 176, TOP: 345, GAP: 64, PITCH: 38,
  REQS: ['Identity', 'Durability', 'Replication', 'Failover', 'Scaling', 'Sharding', 'Circuit breakers', 'Caching', 'Backpressure'],
  /* one hairline icon per component on a 48 x 48 grid */
  ICON: {
    Endpoint: '<rect x="30" y="6" width="12" height="36" rx="2"/><path d="M5 14H24M19 10l5 4-5 4M5 24H24M19 20l5 4-5 4M5 34H24M19 30l5 4-5 4"/>',
    Workflow: '<rect x="4" y="5" width="15" height="10" rx="2"/><rect x="17" y="19" width="15" height="10" rx="2"/><rect x="29" y="33" width="15" height="10" rx="2"/><path d="M11 15v9h6M24 29v9h5"/>',
    Agent: '<path d="M24 14c1 6.500 3.500 9 10 10-6.500 1-9 3.500-10 10-1-6.500-3.500-9-10-10 6.500-1 9-3.500 10-10z"/><path d="M38.200 9.800A20 20 0 1 0 44 24M38.500 4v6h-6"/>',
    Memory: '<path d="M24 7l18 9-18 9-18-9zM6 24l18 9 18-9M6 32l18 9 18-9"/>',
    Entity: '<ellipse cx="15" cy="11" rx="11" ry="4.500"/><path d="M4 11v26c0 2.500 5 4.500 11 4.500s11-2 11-4.500V11M4 24c0 2.500 5 4.500 11 4.500s11-2 11-4.500"/><path d="M33 10h11M33 18h11M33 26h11M38.500 33v8M34.500 37h8"/>',
    View: '<rect x="5" y="8" width="38" height="32" rx="2"/><path d="M5 18h38M5 29h38M18 8v32M31 18v22"/>',
    Consumer: '<path class="ds" d="M4 10c12 0 14 14 26 14M4 24h26M4 38c12 0 14-14 26-14"/><circle cx="37" cy="24" r="7"/><path d="M34.500 24h5M37.500 21.500l2.500 2.500-2.500 2.500"/>',
  },
  /* [name, column, row] on the component plane, and each chip's width */
  COMP: [['Endpoint', 0, 0], ['Workflow', 1, 0], ['Agent', 2, 0], ['Memory', 3, 0], ['View', 0, 1], ['Entity', 1, 1], ['Consumer', 2, 1]],
  CW: 160, CH: 44, CP: 232,
  /* [from, to, kind, share of the live cycle in which the request travels it] */
  EDGES: [['Endpoint', 'Workflow', 'call', 0, .16], ['Workflow', 'Agent', 'call', .18, .34], ['Agent', 'Memory', 'mem'],
    ['Workflow', 'Entity', 'call', .38, .52], ['Entity', 'View', 'event', .56, .72], ['Entity', 'Consumer', 'event', .56, .72],
    ['Endpoint', 'View', 'call', .78, .94]],

  render(root) {
    const M = Mock, { X0, X1, SK, H, TOP, GAP, PITCH, CW, CH, CP } = this;
    root.classList.add('sl-ls');
    M.style('sl-ls', `
      .lk { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .lk text { font-family: var(--sans); fill: var(--ink); white-space: pre; }
      .lk .pl { fill: #060606; stroke: rgba(241,241,241,.5); stroke-width: 1.5; stroke-linejoin: round; }
      .lk .th { fill: none; stroke: rgba(241,241,241,.28); stroke-width: 1.5; stroke-linejoin: round; }
      .lk .pl.y { stroke: var(--yellow); stroke-width: 2; }
      .lk .th.y { stroke: var(--yellow); }
      .lk .rn { font-weight: 500; font-size: 20px; fill: var(--ink-2); }
      .lk .cd { fill: #000; stroke: var(--yellow); stroke-width: 2; }
      .lk .ic * { fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
      .lk .ic .ds { stroke-dasharray: 3 4; }
      .lk .nm { font-weight: 600; font-size: 20px; }
      .lk .eg { fill: none; stroke: rgba(241,241,241,.85); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
      .lk .eg.ev { stroke-dasharray: 5 6; }
      .lk .rq { fill: var(--yellow); }
      .sl-ls .say { left: 1230px; width: 520px; margin: 0; font: 500 28px/1.28 var(--sans); color: var(--ink); text-wrap: balance; }
      .sl-ls .fg { left: 1230px; top: auto; display: flex; flex-direction: column; align-items: flex-start; }
      /* the application's name is set as the pseudo-logo's label is, a clear gap after it, so the two read as one line */
      .sl-ls .fg .who { display: flex; align-items: center; gap: 26px; font: 700 20px/1 var(--sans); letter-spacing: -.015em; color: #F1F1F1; white-space: nowrap; }
      .sl-ls .fg .nb { margin-top: 10px; display: flex; align-items: center; gap: 20px; font: 700 96px/1 var(--sans); letter-spacing: -.04em; white-space: nowrap; }
      .sl-ls .fg .nb .was { color: var(--ink-3); }
      .sl-ls .fg .nb i { font-style: normal; font-weight: 500; font-size: 66px; color: var(--ink-3); }
      .sl-ls .fg .nb .now { color: var(--yellow); }
      .sl-ls .fg .un { margin-top: 6px; font: 600 28px/1.2 var(--sans); color: var(--ink); white-space: nowrap; }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['AI writes less,', '<span class="tk-y">and reviewers review less.</span>']);
    const g = root.appendChild(M.html('<svg class="lk" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    const text = (parent, x, y, str, cls) => { const el = M.svg('text', { x, y, class: cls }, parent); el.textContent = str; return el; };
    /* a plane with its top edge at y: the slab's face, and its front and right edges giving it thickness */
    const plane = (y, cls = '') => {
      const pg = M.svg('g', {}, g);
      M.svg('path', { class: 'th ' + cls, d: `M${X0} ${y + H}v7H${X1 - SK}v-7M${X1 - SK} ${y + H + 7}L${X1} ${y + 7}V${y}` }, pg);
      M.svg('path', { class: 'pl ' + cls, d: `M${X0 + SK} ${y}H${X1}L${X1 - SK} ${y + H}H${X0}Z` }, pg);
      return pg;
    };
    /* the runtime, drawn from the lowest plane up so that each plane covers all but the front of the one under it */
    this.rt = [];
    for (let k = 8; k >= 0; k--) {
      const y = TOP + GAP + k * PITCH, pg = plane(y);
      text(pg, X0 + 30, y + H - 12, this.REQS[k], 'rn');
      this.rt[k] = pg;
    }
    /* the component plane, and on it the architecture: the upper row sits further along the plane's lean */
    this.top = plane(TOP, 'y');
    const lean = (y) => SK * (1 - y / H), pos = {};
    this.COMP.forEach(([n, c, r]) => { const y = r ? 110 : 22; pos[n] = [X0 + lean(y + CH / 2) + 34 + c * CP, TOP + y]; });
    this.eg = this.EDGES.map(([a, b, kind, f0, f1]) => {
      const [ax, ay] = pos[a], [bx, by] = pos[b];
      let p, q;
      if (ay === by) { const fw = bx > ax; p = [ax + (fw ? CW + 5 : -5), ay + CH / 2]; q = [bx + (fw ? -6 : CW + 6), by + CH / 2]; }
      else { p = [ax + CW / 2, ay + CH + 5]; q = [bx + CW / 2, by - 7]; }
      /* an arrowhead turned along the run */
      const ang = Math.atan2(q[1] - p[1], q[0] - p[0]), h = (da) => [q[0] - 11 * Math.cos(ang + da), q[1] - 11 * Math.sin(ang + da)];
      const [h1, h2] = [h(0.6), h(-0.6)];
      const line = M.svg('path', { class: 'eg' + (kind === 'event' ? ' ev' : ''), d: `M${p[0]} ${p[1]}L${q[0]} ${q[1]}` }, this.top);
      const tip = kind === 'mem' ? null : M.svg('path', { class: 'eg', d: `M${h1[0].toFixed(1)} ${h1[1].toFixed(1)}L${q[0]} ${q[1]}L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}` }, this.top);
      const dot = kind === 'mem' ? null : M.svg('circle', { class: 'rq', r: 5.5 }, this.top);
      return { line, tip, dot, p, q, kind, f0, f1 };
    });
    this.cards = this.COMP.map(([n]) => {
      const c = M.svg('g', {}, this.top), [x, y] = pos[n];
      M.svg('rect', { class: 'cd', x, y, width: CW, height: CH, rx: 8 }, c);
      const ic = M.svg('svg', { class: 'ic', x: x + 14, y: y + 8, width: 28, height: 28, viewBox: '0 0 48 48' }, c);
      ic.innerHTML = this.ICON[n];
      text(c, x + 52, y + 29, n, 'nm');
      return c;
    });

    /* one label beside each: level with the component plane, and with the top of the stack, above the measure */
    this.s1 = M.mount(root, `<p class="say" style="top:${TOP + H / 2 - 18}px">What AI writes</p>`).root;
    this.s2 = M.mount(root, `<p class="say" style="top:${TOP + H + GAP + PITCH - 34}px">What Akka provides</p>`).root;
    /* the measure, its bottom edge level with the bottom of the stack */
    this.fg = M.mount(root, `<div class="fg" style="bottom:${1080 - (TOP + GAP + 8 * PITCH + H + 7)}px"><div class="who">${Logos.pseudo('Global airline', 34)}<span>RAG chat application</span></div>
      <div class="nb"><span class="was">210K</span><i>→</i><span class="now">9K</span></div><div class="un">lines of code in 36 hours</div></div>`).root;
  },

  at(t) {
    const M = Mock, B = this.beats, T2 = B[0].t, T3 = B[1].t;
    const show = (el, start, dur = 0.5) => { el.style.opacity = M.ease.css(M.prog(t, start, dur)).toFixed(3); };
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* beat 1: the component plane, and the architecture drawing on it */
    M.rise(this.top, t, 1.3, { dy: 14, dur: 0.9, fade: 0.6 });
    this.cards.forEach((c, i) => show(c, 1.9 + i * 0.14));
    this.eg.forEach((e, i) => {
      if (e.kind === 'event') { show(e.line, 3.0 + i * 0.12); M.march(e.line, M.abs(t), 14); } else M.draw(e.line, t, 3.0 + i * 0.12, 0.5, 'inOutCubic');
      if (e.tip) show(e.tip, 3.4 + i * 0.12, 0.3);
    });
    M.rise(this.s1, t, 4.2, { dy: 10 });

    /* beat 2: the runtime's planes appear under it one by one, from the top down */
    this.rt.forEach((pg, k) => M.rise(pg, t, T2 + 0.4 + k * 0.4, { dy: -16, dur: 0.8, fade: 0.5 }));
    M.rise(this.s2, t, T2 + 4.0, { dy: 10 });

    /* beat 3: a request crosses the component plane, and only that plane, on the live clock; the measure rises */
    const f = M.loop(t, 6), on = M.ease.css(M.prog(t, T3 + 0.3, 0.5));
    this.eg.forEach((e) => {
      if (!e.dot) return;
      const u = M.prog(f, e.f0, e.f1 - e.f0), live = f > e.f0 && f < e.f1;
      e.dot.setAttribute('cx', M.lerp(e.p[0], e.q[0], u).toFixed(1));
      e.dot.setAttribute('cy', M.lerp(e.p[1], e.q[1], u).toFixed(1));
      e.dot.style.opacity = live ? (on * Math.min(1, u / 0.12, (1 - u) / 0.12)).toFixed(3) : 0;
    });
    M.rise(this.fg, t, T3 + 1.0, { dy: 12, dur: 0.7, fade: 0.55 });
  },
});
