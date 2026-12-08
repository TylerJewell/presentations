/* What modernization is, in three stages that stay on screen together. Left: the legacy system is one sealed block
   with the business's capabilities inside it, out of order and every one tied to every other. Middle: each capability
   is lifted out of the block into its own section of the specification, in order, with one new function last, in
   yellow. Right: the modern system is four stacked planes seen from above and to one side: the API edge where
   applications and AI agents come in, one service for each section of the specification, each standing over its own
   data store, the event stream the services share, and the Akka runtime under all of it, which carries three
   properties. The legacy system builds on the first beat, the old capabilities' specification on the second, and their
   services on the third; on the fourth, after a short pause, the new function joins the specification and then gets
   its service. Everything stays. */
registerSlide({
  id: 'modern',
  act: 'modern',
  title: 'Modernization replatforms and migrates legacy systems',
  transition: 'cross',
  beats: [
    { t: 4.8, say: "A legacy system holds the capabilities your business runs on: customers, pricing, billing, payments, reporting. They are tied together inside one codebase, decades old, so a change to one is a change to all of them." },
    { t: 10.6, say: "Akka starts by specifying what the system does. Each capability is lifted out and specified on its own, in plain language your team can read and confirm." },
    { t: 17.6, say: "Then Akka builds the modern system from that specification, in layers. At the top, APIs that your applications and AI agents use. Under them, one service for each capability, each with its own data. The services talk over events, and everything stands on the Akka runtime, so each service scales and is patched on its own, and a failure stays contained." },
    { t: 21.2, say: "Then we go back to the specification and add what the old system never had, such as a fraud agent. It is built the same way: one more service, with its own data, on the same runtime." },
  ],

  CAPS: ['Customers', 'Pricing', 'Billing', 'Payments', 'Reporting'],
  NEW: 'Fraud agent',
  /* where each capability sits inside the legacy block: [x, baseline] */
  POS: [[176, 550], [208, 692], [330, 616], [316, 772], [176, 850]],
  /* the legacy block and the specification share a top and a height; the modern system's planes span X0 to X1 */
  /* the picture is drawn in stage coordinates and set 12 px lower as a whole, for room under the subtitle */
  BX: 150, BY: 476, BW: 300, BH: 424, SX: 530, SW: 220,
  X0: 830, X1: 1770, SK: 50, W: 130, PITCH: 141, SX0: 88,

  render(root) {
    const M = Mock, { BX, BY, BW, BH, SX, SW, X0, X1, SK, W, PITCH, SX0 } = this;
    root.classList.add('sl-md');
    M.style('sl-md', `
      .sl-md .pt { left: 0; top: 12px; width: 1920px; height: 1080px; overflow: visible; }
      .sl-md .pt text { font-family: var(--sans); fill: var(--ink); white-space: pre; }
      .sl-md .pt .t-h { font-weight: 700; font-size: 28px; letter-spacing: -.015em; }
      .sl-md .pt .t-l { font-weight: 600; font-size: 20px; letter-spacing: .14em; text-transform: uppercase; fill: var(--soft-grey); }
      .sl-md .pt .t-t { font-weight: 500; font-size: 24px; }
      .sl-md .pt .cap { font-weight: 500; font-size: 22px; }
      .sl-md .pt .cap.dim { fill: var(--ink-3); }
      .sl-md .pt .nm { font-weight: 600; font-size: 20px; }
      .sl-md .pt .t-y { fill: var(--yellow); }
      .sl-md .pt .ln { fill: none; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .sl-md .pt .ln.y { stroke: var(--yellow); stroke-width: 2; }
      .sl-md .pt .bus { fill: none; stroke: rgba(241,241,241,.6); stroke-width: 1.5; stroke-dasharray: 2 8; stroke-linecap: round; }
      .sl-md .pt .dt { fill: var(--yellow); }
      .sl-md .pt .bd { fill: #141414; stroke: rgba(241,241,241,.5); stroke-width: 2; }
      .sl-md .pt .lock { fill: none; stroke: var(--ink-3); stroke-width: 2.5; stroke-linejoin: round; }
      .sl-md .pt .tg { fill: none; stroke: rgba(241,241,241,.45); stroke-width: 1.5; }
      .sl-md .pt .doc { fill: #000; stroke: var(--ink); stroke-width: 1.5; stroke-linejoin: round; }
      .sl-md .pt .dv { stroke: rgba(241,241,241,.22); stroke-width: 1; }
      .sl-md .pt .sv rect { fill: #000; stroke: rgba(241,241,241,.8); stroke-width: 1.5; }
      .sl-md .pt .sv.y rect { stroke: var(--yellow); stroke-width: 2; }
      .sl-md .pt .db { fill: #000; stroke: rgba(241,241,241,.8); stroke-width: 1.5; }
      .sl-md .pt .db.y { stroke: var(--yellow); stroke-width: 2; }
      .sl-md .pt .pl { fill: #060606; stroke: rgba(241,241,241,.55); stroke-width: 1.5; stroke-linejoin: round; }
      .sl-md .pt .pl.y { stroke: var(--yellow); stroke-width: 2; }
      .sl-md .pt .th { fill: none; stroke: rgba(241,241,241,.3); stroke-width: 1.5; stroke-linejoin: round; }
      .sl-md .pt .th.y { stroke: var(--yellow); }
    `);
    M.dotGrid(root);
    const top = root.appendChild(M.html('<div class="tk-top"></div>'));
    this.head = Talk.lines(top, ['Modernization replatforms', '<span class="tk-y">and migrates legacy systems.</span>']);
    this.sub = top.appendChild(M.html('<p class="tk-m" style="max-width:1620px">Akka specifies what a system does, rebuilds it on a modern architecture, and then adds new features.</p>'));
    const g = root.appendChild(M.html('<svg class="pt" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    const text = (parent, x, y, str, cls, anchor = 'start') => {
      const el = M.svg('text', { x, y, class: cls, 'text-anchor': anchor }, parent);
      el.textContent = str;
      return el;
    };
    /* a straight horizontal arrow with a chevron at its end */
    const arrow = (x1, x2, y, cls = '') => M.svg('path', { class: 'ln ' + cls, d: `M${x1} ${y}H${x2}M${x2 - 10} ${y - 8}l10 8l-10 8` }, g);

    /* the legacy system: one sealed block, its capabilities inside it, the lock on its edge */
    this.t1 = text(g, BX, 446, 'Your legacy system', 't-h');
    this.box = M.svg('g', {}, g);
    M.svg('rect', { class: 'bd', x: BX, y: BY, width: BW, height: BH, rx: 10 }, this.box);
    this.tangle = M.svg('g', {}, this.box);
    this.dim = this.CAPS.map((n, i) => {
      const cg = M.svg('g', {}, this.box);
      cg._bg = M.svg('rect', { fill: '#141414', rx: 4 }, cg);
      cg._tx = text(cg, this.POS[i][0], this.POS[i][1], n, 'cap dim');
      return cg;
    });
    const lx = BX + BW, ly = BY + 52, lk = M.svg('g', {}, this.box);
    M.svg('circle', { cx: lx, cy: ly, r: 25, fill: '#141414', stroke: 'rgba(241,241,241,.5)', 'stroke-width': 2 }, lk);
    const lock = M.svg('g', { class: 'lock', transform: `translate(${lx} ${ly - 4}) scale(.6)` }, lk);
    M.svg('rect', { x: -24, y: -6, width: 48, height: 38, rx: 5 }, lock);
    M.svg('path', { d: 'M-14 -6v-12a14 14 0 0 1 28 0v12M0 9v9' }, lock);
    this.a1 = arrow(BX + BW + 14, SX - 14, BY + BH / 2);

    /* the specification: a section for each capability, in order, and the new function last */
    this.t2 = text(g, SX, 446, 'Its specification', 't-h');
    this.doc = M.svg('g', {}, g);
    M.svg('path', { class: 'doc', d: `M${SX} ${BY}H${SX + SW - 26}L${SX + SW} ${BY + 26}V${BY + BH}H${SX}Z` }, this.doc);
    M.svg('path', { class: 'ln', style: 'stroke:var(--ink)', d: `M${SX + SW - 26} ${BY}V${BY + 26}H${SX + SW}` }, this.doc);
    const rowY = (i) => BY + 70 + i * 62;
    this.dvs = this.CAPS.map((_, i) => M.svg('path', { class: 'dv', d: `M${SX + 24} ${rowY(i) + 22}H${SX + SW - 24}` }, g));
    this.mov = this.CAPS.map((n, i) => { const el = text(g, 0, 0, n, 'cap'); el._to = [SX + 24, rowY(i)]; return el; });
    this.nw = text(g, SX + 24, rowY(5), this.NEW, 'cap t-y');
    this.nw.style.fontWeight = 600;
    /* the new function is named as new, in a small label under its line inside the specification */
    this.nwTag = text(g, SX + 24, rowY(5) + 30, 'New', 't-l');
    this.nwTag.style.fill = 'var(--yellow)';
    this.a3 = arrow(SX + SW + 14, X0 - 14, BY + BH / 2, 'y');

    /* the modern system. A plane is a slab seen from above and to one side; its front and right edges give it thickness */
    this.t3 = text(g, X0, 446, 'Your modern system', 't-h');
    const plane = (y, h, cls = '') => {
      const pg = M.svg('g', {}, g);
      M.svg('path', { class: 'th ' + cls, d: `M${X0} ${y + h}v7H${X1 - SK}v-7M${X1 - SK} ${y + h + 7}L${X1} ${y + 7}V${y}` }, pg);
      M.svg('path', { class: 'pl ' + cls, d: `M${X0 + SK} ${y}H${X1}L${X1 - SK} ${y + h}H${X0}Z` }, pg);
      return pg;
    };
    this.pr = plane(806, 88, 'y');
    text(this.pr, X0 + 62, 842, 'Akka runtime', 't-h t-y').style.fontSize = '24px';
    this.props = ['Scales per service', 'Patched per service', 'Failures contained'].map((w, i) => text(g, X0 + 36 + i * 290, 876, w, 't-t'));
    this.pe = plane(734, 46);
    /* the event stream runs from the first service's line to the last one's, and its label leads into it from the
       plane's left end, on the same line, so no service line comes near the word */
    text(this.pe, X0 + 40, 767, 'Events', 't-l');
    this.bx0 = X0 + SX0 + W / 2; this.bx1 = X0 + SX0 + 5 * PITCH + W / 2;
    this.bus = M.svg('path', { class: 'bus', d: `M${this.bx0} 760H${this.bx1}` }, g);
    this.dts = [0, 1, 2].map(() => M.svg('circle', { class: 'dt', r: 5, cy: 760 }, g));
    this.ps = plane(644, 62);
    this.pa = plane(484, 46);
    text(this.pa, X0 + 72, 514, 'APIs', 't-l');
    text(this.pa, X1 - 62, 514, 'AI agents', 't-l', 'end');
    /* one service for each section of the specification: its name on a board under the API plane, its data store on
       the plane below, and a line down through both to the event stream */
    this.svs = [...this.CAPS.map((n) => [n, 0]), [this.NEW, 1]].map(([n, y], j) => {
      const x = X0 + SX0 + j * PITCH, cx = x + W / 2, sv = {};
      sv.lines = M.svg('path', { class: 'ln' + (y ? ' y' : ''), d: `M${cx} 530V562M${cx} 614V656M${cx} 690V760` }, g);
      sv.req = M.svg('circle', { class: 'dt', r: 4.5, cx }, g);
      sv.g = M.svg('g', { class: 'sv' + (y ? ' y' : '') }, g);
      M.svg('rect', { x, y: 562, width: W, height: 52, rx: 8 }, sv.g);
      text(sv.g, cx, 595, n, 'nm' + (y ? ' t-y' : ''), 'middle');
      sv.db = M.svg('path', { class: 'db' + (y ? ' y' : ''), d: `M${cx - 19} 662a19 6 0 0 0 38 0a19 6 0 0 0 -38 0v20a19 6 0 0 0 38 0v-20` }, g);
      return sv;
    });
  },

  at(t) {
    const M = Mock, B = this.beats, T2 = B[0].t, T3 = B[1].t, T4 = B[2].t;
    const rise = (el, start, dy = 12) => M.rise(el, t, start, { dy, dur: 0.7, fade: 0.55 });
    const show = (el, start, dur = 0.5) => { el.style.opacity = M.ease.css(M.prog(t, start, dur)).toFixed(3); };
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.rise(this.sub, t, 1.0, { dy: 12 });

    /* the lines that tie every capability to every other, and the patch that keeps each name clear of them: drawn
       on the first frame, when the names can be measured */
    if (!this.tg) {
      const c = this.dim.map((cg) => {
        const b = cg._tx.getBBox();
        cg._bg.setAttribute('x', b.x - 7); cg._bg.setAttribute('y', b.y - 1);
        cg._bg.setAttribute('width', b.width + 14); cg._bg.setAttribute('height', b.height + 2);
        return [b.x + b.width / 2, b.y + b.height / 2];
      });
      this.tg = [];
      c.forEach((a, i) => c.forEach((b, j) => {
        if (j <= i) return;
        const s = (i + j) % 2 ? 0.22 : -0.22, mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * s, my = (a[1] + b[1]) / 2 + (a[0] - b[0]) * s;
        this.tg.push(M.svg('path', { class: 'tg', d: `M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}` }, this.tangle));
      }));
    }

    /* beat 1: the sealed system and what is tied together inside it; it steps back once the new system is the subject */
    const back = M.lerp(1, 0.6, M.ease.css(M.prog(t, T3 + 0.2, 0.8)));
    rise(this.t1, 1.4); this.t1.style.opacity *= back;
    rise(this.box, 1.6); this.box.style.opacity *= back;
    this.dim.forEach((cg, i) => show(cg, 2.0 + i * 0.15));
    this.tg.forEach((el, k) => M.draw(el, t, 2.4 + k * 0.08, 0.7, 'inOutCubic'));

    /* beat 2: each capability is lifted out of the block into its own section of the specification, in order */
    M.draw(this.a1, t, T2 + 0.3, 0.5, 'inOutCubic');
    show(this.doc, T2 + 0.5);
    rise(this.t2, T2 + 0.5);
    this.mov.forEach((el, i) => {
      const st = T2 + 1.1 + i * 0.6, p = M.p(t, st, 1.2, 'inOutCubic'), from = this.POS[i];
      el.setAttribute('transform', `translate(${M.lerp(from[0], el._to[0], p).toFixed(1)} ${(M.lerp(from[1], el._to[1], p) - Math.sin(Math.PI * p) * 14).toFixed(1)})`);
      el.style.opacity = M.prog(t, st, 0.25).toFixed(3);
      show(this.dvs[i], st + 1.1, 0.4);
    });

    /* beat 3: the planes from the ground up, then one service for each capability the old system had */
    M.draw(this.a3, t, T3 + 0.3, 0.5, 'inOutCubic');
    rise(this.t3, T3 + 0.6);
    [this.pr, this.pe, this.ps, this.pa].forEach((el, k) => rise(el, T3 + 0.8 + k * 0.35));
    this.svs.forEach((sv, j) => {
      const st = j === 5 ? T4 + 1.5 : T3 + 2.4 + j * 0.3;
      rise(sv.g, st);
      show(sv.db, st + 0.2);
      M.draw(sv.lines, t, st + 0.3, 0.6);
      /* a request comes down from the API plane to the service, on the live clock */
      const f = M.loop(t, 2.6, j * 0.9);
      sv.req.setAttribute('cy', (532 + f * 28).toFixed(1));
      sv.req.style.opacity = (M.prog(t, Math.max(T3 + 5.0, st + 0.9), 0.5) * Math.min(1, f / 0.2, (1 - f) / 0.2)).toFixed(3);
    });
    M.fade(this.bus, t, T3 + 4.6, 0.5);
    const on = M.prog(t, T3 + 5.0, 0.5);
    this.dts.forEach((d, j) => {
      const f = M.loop(t, 7, j * 7 / this.dts.length);
      d.setAttribute('cx', (this.bx0 + f * (this.bx1 - this.bx0)).toFixed(1));
      d.style.opacity = (on * Math.min(1, f / 0.05, (1 - f) / 0.05)).toFixed(3);
    });
    this.props.forEach((el, i) => show(el, T3 + 5.2 + i * 0.4));

    /* beat 4, after a short pause: back to the specification for what the old system never had, then its service */
    rise(this.nw, T4 + 0.4, 8);
    rise(this.nwTag, T4 + 0.7, 8);
  },
});
