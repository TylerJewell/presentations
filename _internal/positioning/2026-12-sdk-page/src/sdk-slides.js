/* The eleven slides drawn for the Akka SDK page, in the sales deck's slide format: render(root) builds a slide on the
   1920 x 1080 stage and at(t) writes every style for story time t, so a slide is a pure function of t.
   build_deck.py places this file after the deck's libraries and its slides `less` and `runtime`, and
   assets/overview-stage.js plays the slides.

   The visual language is the deck's: a black ground, hairline pills for a company's own things, a yellow outline for
   a part built with Akka, grey capital labels, and points that travel a line for traffic. A yellow point is a
   request and a white point is a reply. Electric Green is a step or a test that passed, Fire Red a failure or a
   stopped request, River Blue a step that waits for a person. The page sets the headline, so no slide draws one. */
(function () {
  const M = window.Mock;
  const K = (window.SSlide = {});
  const Y = [255, 206, 74], W = [241, 241, 241], B = [0, 0, 0];
  K.Y = Y; K.W = W; K.B = B; K.C = [0, 219, 221]; K.R = [255, 84, 0];
  K.mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * M.clamp(k))).join(',')})`;

  K.css = () => M.style('s-s', `
    .s-s .s-ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
    .s-s .s-ln { fill: none; stroke: rgba(241,241,241,.45); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
    .s-s .s-ln.ev { stroke-dasharray: 5 6; }
    .s-s .s-ln.y { stroke: var(--yellow); stroke-width: 2; }
    .s-s .s-pt { fill: var(--yellow); }
    .s-s .s-pt.w { fill: var(--ink); }
    .s-s .s-pt.r { fill: var(--red); }
    .s-s .s-pt.b { fill: var(--cyan); }
    .s-s .s-pt.h { fill: #000; stroke: var(--ink); stroke-width: 2; }
    .s-s .s-lab { display: block; font: 600 19px/1.2 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
    .s-s .s-pill { box-sizing: border-box; height: 52px; border: 1.5px solid rgba(241,241,241,.7); border-radius: 26px; display: flex; align-items: center;
      justify-content: center; padding: 0 24px; font: 600 25px/1 var(--sans); color: var(--ink); white-space: nowrap; background: #000; }
    .s-s .s-chip { box-sizing: border-box; height: 56px; border: 2px solid var(--yellow); border-radius: 10px; display: flex; align-items: center; gap: 14px;
      padding: 0 18px; font: 600 24px/1 var(--sans); color: var(--ink); white-space: nowrap; background: #000; }
    .s-s .s-chip.big { height: 64px; font-size: 28px; justify-content: center; }
    .s-s .ic { flex: none; overflow: visible; }
    .s-s .ic * { fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
    .s-s .ic .ds { stroke-dasharray: 3 4; }
    .s-s .s-box { box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 12px; background: #000; }
    .s-s .s-card { box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.4); border-radius: 10px; background: #000; }
    .s-s .s-b { font: 600 25px/1.2 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
    .s-s .s-t { font: 500 22px/1.3 var(--sans); color: var(--ink-2); }
    .s-s .s-g { font: 500 20px/1.3 var(--sans); color: var(--soft-grey); }
    .s-s .s-w { font: 700 18px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; }
    .s-s .s-w.ok { color: var(--green); }
    .s-s .s-w.bad { color: var(--red); }
    .s-s .s-w.dim { color: var(--soft-grey); }
    .s-s .s-w.y { color: var(--yellow); }
    .s-s .s-w.b { color: var(--cyan); }
    .s-s .s-mk { fill: #000; stroke: var(--ink); stroke-linejoin: round; stroke-linecap: round; }
    .s-s .s-mk .s-nf { fill: none; }
    .s-s .s-tk { fill: none; stroke: var(--green); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
  `);

  /** An element placed on the stage, or in any positioned parent. */
  K.el = (parent, cls, x, y, html = '', css = '') => M.mount(parent, `<div class="${cls}" style="position:absolute;left:${x}px;top:${y}px;${css}">${html}</div>`).root;
  /** A full-stage layer for lines, points and marks. */
  K.ov = (root) => root.appendChild(M.html('<svg class="s-ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
  K.path = (ov, d, cls = '') => { const el = M.svg('path', { class: `s-ln ${cls}`, d }, ov); return { el, len: el.getTotalLength() }; };
  K.pt = (ov, cls = '', r = 6) => M.svg('circle', { class: `s-pt ${cls}`, r, style: 'opacity:0' }, ov);
  K.xy = (c, x, y, o = 1) => { c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.style.opacity = (+o).toFixed(3); };
  /** Puts a point at the share f of a path. */
  K.on = (c, p, f, o = 1) => { const q = p.el.getPointAtLength(M.clamp(f) * p.len); K.xy(c, q.x, q.y, o); };
  /** Points that keep travelling a path on the live clock, evenly spaced; back runs them from the end to the start. */
  K.flow = (dots, p, live, period, on, back) => dots.forEach((c, j) => {
    const f = ((live / period + j / dots.length) % 1 + 1) % 1;
    K.on(c, p, back ? 1 - f : f, on * Math.min(1, f / 0.1, (1 - f) / 0.1));
  });
  /** A point that travels a path once between story times a and b, fading in and out at the ends. */
  K.go = (c, p, t, a, b, back) => {
    const raw = M.prog(t, a, b - a), f = M.ease.inOutCubic(raw);
    K.on(c, p, back ? 1 - f : f, t > a && t < b ? Math.min(1, raw / 0.12, (1 - raw) / 0.12) : 0);
  };
  /** One point for each trip [path, from, to, back, class, radius], and the call that places them all at t. */
  K.trips = (ov, list) => list.map(([p, a, b, back, cls, r]) => ({ p, a, b, back, c: K.pt(ov, cls || '', r || 6) }));
  K.run = (trips, t) => trips.forEach((x) => K.go(x.c, x.p, t, x.a, x.b, x.back));
  /** An arrowhead at the end of a path, turned along its last stretch. */
  K.tip = (ov, p, cls = '') => {
    const a = p.el.getPointAtLength(p.len - 2), q = p.el.getPointAtLength(p.len), ang = Math.atan2(q.y - a.y, q.x - a.x);
    const h = (da) => `${(q.x - 11 * Math.cos(ang + da)).toFixed(1)} ${(q.y - 11 * Math.sin(ang + da)).toFixed(1)}`;
    return M.svg('path', { class: `s-ln ${cls}`, d: `M${h(0.6)}L${q.x.toFixed(1)} ${q.y.toFixed(1)}L${h(-0.6)}` }, ov);
  };

  /* One hairline icon for each kind of component on a 48 x 48 grid. The deck's slide `less` holds the others. */
  K.ICON = {
    Timer: '<circle cx="24" cy="27" r="16"/><path d="M24 17v10l7 4.500M19 5h10"/>',
  };
  K.icon = (name, px = 30) => `<svg class="ic" width="${px}" height="${px}" viewBox="0 0 48 48" aria-hidden="true">${K.ICON[name] || window.DeckSlides.less.ICON[name]}</svg>`;
  /** A component: its icon and its name in a yellow outline. */
  K.chip = (root, icon, x, y, w, name = icon, cls = '') => K.el(root, `s-chip ${cls}`, x, y, K.icon(icon) + `<span>${name}</span>`, `width:${w}px`);

  /* The marks of the Akka Verify page for three kinds of control, each in a 48 px box centred on its origin: an
     upright bar for a guardrail, a funnel on its side for a sanitizer and a gauge on a flat base for an evaluation.
     The person is the mark of someone who decides. */
  K.MARK = {
    guardrail: '<rect x="-5" y="-20" width="10" height="40" rx="2"/>',
    sanitizer: '<path d="M-15-20L15-6V6L-15 20Z"/>',
    evaluation: '<path d="M-20 10A20 20 0 0 1 20 10Z"/><path class="s-nf" d="M10-7.3l2.6-4.5"/><path class="s-nd s-nf" d="M0 10L-16 4.2"/>',
    human: '<circle cy="-9" r="9"/><path d="M-18 21A18 17 0 0 1 18 21Z"/>',
  };
  /** A mark at (x, y), s times its 48 px size, with a stroke of sw stage px. */
  K.mark = function (ov, kind, x, y, s = 1, sw = 1.75, rot = 0) {
    const g = M.svg('g', { class: 's-mk', transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` }, ov);
    g.innerHTML = K.MARK[kind];
    g.style.strokeWidth = (sw / s).toFixed(3);
    const nd = g.querySelector('.s-nd');
    return {
      g,
      /* 0 is a white outline; 1 is filled, in yellow for a control in force */
      lit(k, to = Y) { g.style.fill = K.mix(B, to, k); g.style.stroke = K.mix(W, to, k); if (nd) nd.style.stroke = K.mix(W, B, k); },
      needle(k) { nd.setAttribute('transform', `rotate(${(k * 122).toFixed(1)} 0 10)`); },
    };
  };
  K.tick = (ov, x, y, s = 1) => M.svg('path', { class: 's-tk', d: `M${x - 8 * s} ${y}l${5.5 * s} ${5.5 * s} ${10.5 * s} ${-12 * s}`, style: 'opacity:0' }, ov);
  K.fade = (els, t, start, dur = 0.6) => els.forEach((el) => M.fade(el, t, start, dur));
  K.op = (el, o) => { el.style.opacity = M.clamp(o).toFixed(3); };
  /** 0 before a, 1 between a and b, 0 after b, eased over d at each end. */
  K.win = (t, a, b, d = 0.3) => Math.min(M.ease.css(M.prog(t, a, d)), 1 - M.ease.css(M.prog(t, b, d)));
})();

/* ------------------------------------------------------------------------------------------------------------------
   An SDK that models entire AI systems. One service, outlined in yellow, holds the seven kinds of component. A
   caller stands outside on the left, and the models and a message broker outside on the right. The lines between
   them draw, solid for a call and dashed for events, and a request then keeps crossing on the live clock: caller to
   endpoint, endpoint to workflow, workflow to agent and on to a model, workflow to entity, and the entity's events to
   the view and through the consumer to the broker. The timer's call and the endpoint's query close each cycle. */
registerSlide({
  id: 'model',
  CW: 230,
  /* [name, x, y] of each chip */
  CHIPS: [['Timer', 540, 490], ['Endpoint', 540, 640], ['Agent', 865, 490], ['Workflow', 865, 640], ['View', 865, 790], ['Entity', 1190, 640], ['Consumer', 1190, 790]],
  /* [path, kind, share of the live cycle in which the request travels it] */
  EDGES: [
    ['M420 668H535', 'call', 0, .11], ['M770 668H860', 'call', .12, .22], ['M980 640V551', 'call', .24, .33],
    ['M1095 518H1515', 'call', .34, .46], ['M1095 668H1185', 'call', .48, .58], ['M1225 698L1080 786', 'ev', .60, .72],
    ['M1305 698V785', 'ev', .60, .72], ['M1420 818H1515', 'call', .74, .86], ['M705 548L884 636', 'call', .88, .98],
    ['M705 698L884 786', 'call', .88, .98],
  ],

  render(root) {
    const M = Mock, K = SSlide;
    root.classList.add('s-s', 's-md');
    K.css();
    M.style('s-md', `.s-md .svc > .s-lab { position: absolute; left: 28px; top: 24px; }`);
    this.svc = K.el(root, 's-box svc', 470, 392, '<span class="s-lab">One service</span>', 'width:1000px;height:528px;background:none');
    const ov = K.ov(root);
    this.eg = this.EDGES.map(([d, kind, f0, f1]) => {
      const p = K.path(ov, d, kind === 'ev' ? 'ev' : '');
      return { p, kind, f0, f1, tip: K.tip(ov, p), dot: K.pt(ov, '', 6.5) };
    });
    this.out = [K.el(root, 's-pill', 150, 642, 'Apps and agents', 'width:270px'), K.el(root, 's-pill', 1520, 492, 'Models', 'width:250px'),
      K.el(root, 's-pill', 1520, 792, 'Message broker', 'width:250px')];
    this.chips = this.CHIPS.map(([n, x, y]) => K.chip(root, n, x, y, this.CW));
  },

  at(t) {
    const M = Mock, K = SSlide;
    K.fade([this.svc, ...this.out], t, 0.3);
    this.chips.forEach((c, i) => M.rise(c, t, 0.9 + i * 0.12, { dy: 10, dur: 0.6, fade: 0.5 }));
    this.eg.forEach((e, i) => {
      if (e.kind === 'ev') { M.fade(e.p.el, t, 2.0 + i * 0.1, 0.5); M.march(e.p.el, M.abs(t), 14); } else M.draw(e.p.el, t, 2.0 + i * 0.1, 0.5, 'inOutCubic');
      M.fade(e.tip, t, 2.4 + i * 0.1, 0.3);
    });
    const f = M.loop(t, 7), on = M.ease.css(M.prog(t, 3.6, 0.5));
    this.eg.forEach((e) => {
      const u = M.prog(f, e.f0, e.f1 - e.f0);
      K.on(e.dot, e.p, u, f > e.f0 && f < e.f1 ? on * Math.min(1, u / 0.12, (1 - u) / 0.12) : 0);
    });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Agents keep their memory through every restart. A user, an agent, a model, the agent's tools and its session
   memory. A prompt travels to the agent and is written to memory; the agent calls the model, calls a tool, calls the
   model again and streams the answer back as a train of points. The agent then restarts: its outline dashes and it
   dims, while the memory card stays lit under the word Kept. */
registerSlide({
  id: 'agent',

  render(root) {
    const M = Mock, K = SSlide;
    root.classList.add('s-s', 's-ag');
    K.css();
    M.style('s-ag', `
      .s-ag .mem { width: 440px; height: 156px; padding: 20px 24px; }
      .s-ag .mem .row { display: flex; align-items: center; gap: 14px; height: 30px; margin-top: 14px; font: 500 22px/1 var(--sans); color: var(--ink-2); }
      .s-ag .mem .row i { flex: none; height: 16px; border-radius: 8px; box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.7); }
      .s-ag .mem .row i.a { border: 0; background: var(--yellow); }
      .s-ag .kept { position: absolute; right: 22px; top: 19px; display: flex; align-items: center; gap: 9px; }
      .s-ag .kept svg { overflow: visible; }
    `);
    const ov = K.ov(root);
    const pU = (this.pU = K.path(ov, 'M320 632H640')), pM = (this.pM = K.path(ov, 'M900 632C1110 632,1120 476,1330 476'));
    const pF = K.path(ov, 'M900 632H1330'), pS = K.path(ov, 'M770 664V762');
    K.path(ov, 'M900 632C1110 632,1120 704,1330 704');
    this.lines = [...ov.children];
    this.trips = K.trips(ov, [[pU, 1.0, 1.6], [pS, 1.6, 2.0], [pM, 2.0, 2.6], [pM, 2.7, 3.3, 1, 'w'], [pF, 3.4, 3.9], [pF, 4.0, 4.5, 1, 'w'],
      [pM, 4.6, 5.1], [pM, 5.2, 5.7, 1, 'w'], [pS, 5.8, 6.2],
      ...[0, 1, 2, 3].map((k) => [pU, 5.8 + k * 0.16, 6.6 + k * 0.16, 1, 'w', 4.5])]);
    this.amb = [K.pt(ov, '', 6), K.pt(ov, '', 6)];

    this.user = K.el(root, 's-pill', 150, 606, 'User', 'width:170px');
    this.agent = K.chip(root, 'Agent', 640, 600, 260, 'Agent', 'big');
    this.far = [K.el(root, 's-pill', 1330, 450, 'Model', 'width:190px'), K.el(root, 's-lab', 1332, 566, 'Tools'),
      K.el(root, 's-pill', 1330, 606, 'Your functions', 'width:260px'), K.el(root, 's-pill', 1330, 678, 'MCP tools', 'width:200px')];
    this.mem = K.el(root, 'mem s-card', 550, 762, `<span class="s-lab">Session memory</span>
      <div class="row"><i style="width:150px"></i>Question</div><div class="row"><i class="a" style="width:230px"></i>Answer</div>
      <div class="kept"><svg width="22" height="18" viewBox="-10 -9 22 18"><path class="s-tk" d="M-8 0l5.5 5.5 10.5-12"/></svg><span class="s-w ok">Kept</span></div>`);
    this.rows = [...this.mem.querySelectorAll('.row')];
    this.kept = this.mem.querySelector('.kept');
    this.rs = K.el(root, 's-w dim', 620, 560, 'Agent restarts', 'width:300px;text-align:center');
  },

  at(t) {
    const M = Mock, K = SSlide;
    K.fade([this.user, this.agent, this.mem, ...this.far, ...this.lines], t, 0.3);
    K.run(this.trips, t);
    M.rise(this.rows[0], t, 2.0, { dy: 8, dur: 0.5, fade: 0.4 });
    M.rise(this.rows[1], t, 6.2, { dy: 8, dur: 0.5, fade: 0.4 });
    /* the restart: the agent is gone for a moment, and what it remembered is not */
    const down = K.win(t, 7.2, 8.5, 0.35);
    this.agent.style.opacity = (M.ease.css(M.prog(t, 0.3, 0.6)) * (1 - 0.7 * down)).toFixed(3);
    this.agent.style.borderStyle = down > 0.5 ? 'dashed' : 'solid';
    K.op(this.rs, down);
    M.fade(this.kept, t, 7.7, 0.5);
    /* then the conversation goes on */
    const live = M.abs(t), on = M.prog(t, 9.0, 0.5);
    K.flow([this.amb[0]], this.pU, live, 5, on);
    K.flow([this.amb[1]], this.pM, live + 2, 5, on);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Autonomous agents coordinate their own work. A task arrives at a lead agent, which writes a task list and gives
   one subtask to each of three specialists. Each result returns as a white point and its line in the list takes a
   green tick. The task card then reads Done. */
registerSlide({
  id: 'team',
  WORK: [['Policy agent', 450, 'Check the policy', 4.9], ['Estimate agent', 607, 'Estimate the damage', 6.3], ['Fraud agent', 764, 'Check for fraud', 5.6]],

  render(root) {
    const M = Mock, K = SSlide;
    root.classList.add('s-s', 's-tm');
    K.css();
    M.style('s-tm', `
      .s-tm .task { width: 330px; height: 150px; padding: 20px 24px; display: flex; flex-direction: column; gap: 12px; }
      .s-tm .task .st { position: relative; height: 18px; margin-top: auto; }
      .s-tm .task .st span { position: absolute; left: 0; top: 0; }
      .s-tm .list { width: 440px; height: 196px; padding: 20px 24px; }
      .s-tm .list .row { display: flex; align-items: center; gap: 14px; height: 36px; margin-top: 6px; }
      .s-tm .list .row:first-of-type { margin-top: 12px; }
      .s-tm .list .row u { position: relative; flex: none; width: 22px; height: 22px; }
      .s-tm .list .row i { position: absolute; left: 3px; top: 3px; width: 16px; height: 16px; box-sizing: border-box; border: 1.5px solid var(--ink); border-radius: 50%; }
      .s-tm .list .row svg { position: absolute; left: 0; top: 2px; overflow: visible; }
    `);
    const ov = K.ov(root);
    const pT = K.path(ov, 'M480 635H640');
    K.path(ov, 'M780 667V760');
    const pW = [K.path(ov, 'M920 635C1190 635,1210 478,1480 478'), K.path(ov, 'M920 635H1480'), K.path(ov, 'M920 635C1190 635,1210 792,1480 792')];
    this.lines = [...ov.children];
    this.trips = K.trips(ov, [[pT, 1.0, 1.6], ...pW.map((p, i) => [p, 2.6 + i * 0.2, 3.3 + i * 0.2]),
      ...this.WORK.map(([, , , done], i) => [pW[i], done - 0.7, done, 1, 'w']), [pT, 6.5, 7.1, 1, 'w']]);

    this.task = K.el(root, 'task s-card', 150, 560, `<span class="s-lab">Task</span><span class="s-b">Assess claim 2291</span>
      <div class="st"><span class="s-w dim">In progress</span><span class="s-w ok">Done</span></div>`);
    this.st = [...this.task.querySelectorAll('.st span')];
    this.lead = K.chip(root, 'Agent', 640, 603, 280, 'Claims agent', 'big');
    this.work = this.WORK.map(([n, y]) => K.chip(root, 'Agent', 1480, y, 290, n));
    this.list = K.el(root, 'list s-card', 560, 760, '<span class="s-lab">Task list</span>'
      + this.WORK.map(([, , job]) => `<div class="row"><u><i></i><svg width="22" height="18" viewBox="-10 -9 22 18"><path class="s-tk" d="M-8 0l5.5 5.5 10.5-12"/></svg></u><span class="s-t">${job}</span></div>`).join(''));
    this.rows = [...this.list.querySelectorAll('.row')].map((r) => ({ r, o: r.querySelector('i'), k: r.querySelector('svg') }));
  },

  at(t) {
    const M = Mock, K = SSlide;
    K.fade([this.task, this.lead, this.list, ...this.work, ...this.lines], t, 0.3);
    K.run(this.trips, t);
    this.rows.forEach((x, i) => {
      M.rise(x.r, t, 1.8 + i * 0.15, { dy: 8, dur: 0.5, fade: 0.4 });
      const done = M.ease.css(M.prog(t, this.WORK[i][3], 0.3));
      K.op(x.o, 1 - done); K.op(x.k, done);
    });
    const end = M.ease.css(M.prog(t, 7.1, 0.4));
    K.op(this.st[0], 1 - end); K.op(this.st[1], end);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   A workflow resumes where it stopped. Five steps of a payment stand on one line. A yellow point runs the first two
   and each is saved. The process restarts: a red dashed line cuts the row between steps 2 and 3, the row dims, and
   the point returns at step 3, where it had stopped. Step 3 waits for a person, in blue, and is approved. Step 4
   fails once, in red, is retried and passes. Step 5 passes. The cut, the person and the retry stay on the picture. */
registerSlide({
  id: 'workflow',
  STEPS: ['Validate', 'Reserve funds', 'Approve', 'Transfer', 'Notify'],
  /* the story time each step is saved */
  SAVED: [1.6, 2.6, 5.5, 7.5, 8.4],
  PW: 250, Y: 560,

  render(root) {
    const M = Mock, K = SSlide, { PW, Y } = this;
    root.classList.add('s-s', 's-wf');
    K.css();
    M.style('s-wf', `
      .s-wf .s-pill { font-size: 26px; height: 60px; border-radius: 30px; }
      .s-wf .stat { height: 22px; }
      .s-wf .stat > div { position: absolute; left: 0; top: 0; width: 100%; display: flex; align-items: center; justify-content: center; gap: 9px; }
      .s-wf .stat svg { overflow: visible; }
      .s-wf .gap { width: 360px; text-align: center; font-size: 20px; }
      .s-wf .s-ln.cut { stroke: var(--red); stroke-width: 2; stroke-dasharray: 6 7; }
    `);
    const ov = K.ov(root), xs = (this.xs = this.STEPS.map((_, i) => 150 + i * (1620 - PW) / 4));
    this.line = K.path(ov, `M150 ${Y + 30}H1770`);
    /* the restart falls in the middle of the gap between steps 2 and 3 */
    const gx = (xs[1] + PW + xs[2]) / 2;
    this.cut = K.path(ov, `M${gx} ${Y - 60}V${Y + 172}`, 'cut');
    this.dot = K.pt(ov, '', 8);
    this.pills = this.STEPS.map((n, i) => K.el(root, 's-pill', xs[i], Y, n, `width:${PW}px`));
    this.nums = this.STEPS.map((_, i) => K.el(root, 's-lab', xs[i], Y - 42, `Step ${i + 1}`, `width:${PW}px;text-align:center`));
    const line = (i, y, html) => K.el(root, 'stat', xs[i] - 50, y, `<div>${html}</div>`, `width:${PW + 100}px`);
    const word = (i, cls, text) => line(i, Y + 134, `<span class="s-w ${cls}">${text}</span>`);
    this.saved = this.STEPS.map((_, i) => line(i, Y + 98, '<svg width="22" height="18" viewBox="-10 -9 22 18"><path class="s-tk" d="M-8 0l5.5 5.5 10.5-12"/></svg><span class="s-w ok">Saved</span>'));
    this.wait = word(2, 'b', 'Waits for a person');
    this.okd = word(2, 'b', 'Approved by a person');
    this.fail = word(3, 'bad', 'Failed');
    this.retry = word(3, 'y', 'Retry');
    this.again = word(3, 'dim', 'Retried once');
    this.who = K.mark(K.ov(root), 'human', xs[2] + PW / 2, Y - 104, 1.15, 2.4);
    this.gap = [K.el(root, 'gap s-w bad', gx - 180, Y + 190, 'Process restarts'), K.el(root, 'gap s-w y', gx - 180, Y + 220, 'Resumes at step 3')];
  },

  at(t) {
    const M = Mock, K = SSlide, { PW, Y, SAVED } = this, xs = this.xs, mid = (i) => xs[i] + PW / 2, css = M.ease.css;
    const down = K.win(t, 2.9, 3.9, 0.3), base = css(M.prog(t, 0.3, 0.6)) * (1 - 0.72 * down);
    [this.line.el, ...this.pills, ...this.nums].forEach((el) => K.op(el, base));
    M.fade(this.cut.el, t, 2.9, 0.4);
    M.fade(this.gap[0], t, 2.9, 0.4);
    M.fade(this.gap[1], t, 4.0, 0.4);

    /* where the process is: steps 1 and 2 before the restart, then on from step 3 */
    const e = M.ease.inOutCubic;
    let x = M.lerp(mid(0), mid(1), e(M.prog(t, 1.7, 0.5)));
    if (t >= 3.9) x = M.lerp(M.lerp(mid(2), mid(3), e(M.prog(t, 5.6, 0.5))), mid(4), e(M.prog(t, 7.6, 0.5)));
    /* the point goes out at the restart and comes back at step 3 */
    const seen = t < 2.9 ? M.prog(t, 0.9, 0.3) : t < 3.9 ? 1 - M.prog(t, 2.9, 0.3) : M.prog(t, 4.0, 0.3) * (1 - M.prog(t, 8.5, 0.4));
    K.xy(this.dot, x, Y + 76, seen);
    const at = t < 1.95 ? 0 : t < 3.9 ? 1 : t < 5.85 ? 2 : t < 7.85 ? 3 : 4, failing = t >= 6.2 && t < 6.9;
    this.pills.forEach((p, i) => { p.style.borderColor = i !== at || t < 0.9 || t >= SAVED[4] ? 'rgba(241,241,241,.7)' : failing ? 'var(--red)' : 'var(--yellow)'; });
    this.saved.forEach((s, i) => K.op(s, css(M.prog(t, SAVED[i], 0.3)) * (1 - 0.72 * down)));

    /* step 3 waits for a person, who approves it */
    K.op(this.wait, K.win(t, 4.3, 5.2, 0.2));
    K.op(this.okd, css(M.prog(t, 5.4, 0.3)));
    this.who.g.style.opacity = css(M.prog(t, 4.3, 0.3)).toFixed(3);
    this.who.lit(css(M.prog(t, 5.1, 0.3)), K.C);
    /* step 4 fails once and is retried */
    K.op(this.fail, K.win(t, 6.2, 6.75, 0.15));
    K.op(this.retry, K.win(t, 6.9, 7.35, 0.15));
    K.op(this.again, css(M.prog(t, 7.5, 0.3)));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Each entity owns its state and its history. Three commands stand on the left and the entity in the middle with its
   state in memory. The events on record stand on the right. The commands are handled one at a time: each changes
   the state and adds an event to the record. The entity then restarts: its state clears, a point returns from each
   event and the state is rebuilt. */
registerSlide({
  id: 'entity',
  /* [command, its event, the state after it, story time the command leaves] */
  CMD: [['Create order', 'Created', 'New', 1.0], ['Add an item', 'Item added', '1 item', 2.2], ['Pay', 'Paid', 'Paid', 3.4]],
  /* the middle of each command's pill */
  CY: [556, 660, 764],

  render(root) {
    const M = Mock, K = SSlide, { CMD, CY } = this;
    root.classList.add('s-s', 's-en');
    K.css();
    M.style('s-en', `
      .s-en .ent { width: 520px; height: 240px; padding: 28px 32px; }
      .s-en .ent .nm { display: flex; align-items: center; gap: 14px; font: 700 30px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .s-en .ent .s-lab { margin-top: 44px; }
      .s-en .ent .val { position: relative; height: 50px; margin-top: 10px; }
      .s-en .ent .val b { position: absolute; left: 0; top: 0; font: 700 44px/1.1 var(--sans); letter-spacing: -.02em; color: var(--ink); white-space: nowrap; }
      .s-en .log { width: 360px; height: 320px; padding: 24px 28px; }
      .s-en .log .row { display: flex; align-items: center; gap: 18px; height: 76px; border-top: 1px solid rgba(241,241,241,.22); font: 600 25px/1 var(--sans); color: var(--ink); }
      .s-en .log .row:first-of-type { margin-top: 16px; }
      .s-en .log .row i { width: 14px; font: 600 19px/1 var(--sans); font-style: normal; color: var(--soft-grey); }
      .s-en .s-note { width: 520px; text-align: center; }
    `);
    const ov = K.ov(root);
    const pIn = CY.map((y) => K.path(ov, y === 660 ? 'M400 660H655' : `M400 ${y}C530 ${y},530 660,655 660`));
    const pOut = K.path(ov, 'M1180 660H1405');
    this.lines = [...pIn.map((p) => p.el), pOut.el, K.tip(ov, pOut)];
    this.trips = K.trips(ov, [...CMD.map(([, , , a], i) => [pIn[i], a, a + 0.6]), ...CMD.map(([, , , a]) => [pOut, a + 0.6, a + 1.0]),
      ...CMD.map((_, i) => [pOut, 6.0 + i * 0.25, 6.6 + i * 0.25, 1, 'w'])]);
    this.lab = K.el(root, 's-lab', 150, 474, 'Commands, one at a time');
    this.cmds = CMD.map(([n], i) => K.el(root, 's-pill', 150, CY[i] - 26, n, 'width:250px'));
    this.ent = K.el(root, 'ent s-box', 660, 540, `<div class="nm">${K.icon('Entity', 34)}Order 1042</div><span class="s-lab">State in memory</span>
      <div class="val">${CMD.map(([, , v]) => `<b>${v}</b>`).join('')}</div>`);
    this.vals = [...this.ent.querySelectorAll('.val b')];
    this.log = K.el(root, 'log s-card', 1410, 500, '<span class="s-lab">Events on record</span>' + CMD.map(([, ev], i) => `<div class="row"><i>${i + 1}</i>${ev}</div>`).join(''));
    this.rows = [...this.log.querySelectorAll('.row')];
    this.notes = [K.el(root, 's-note s-w dim', 660, 806, 'Entity restarts'), K.el(root, 's-note s-w ok', 660, 806, 'Rebuilt from its events')];
  },

  at(t) {
    const M = Mock, K = SSlide, CMD = this.CMD, css = M.ease.css;
    K.fade([this.log, this.lab, ...this.cmds, ...this.lines], t, 0.3);
    K.run(this.trips, t);
    /* the state after each command, cleared by the restart and whole again once the events are replayed */
    const gone = K.win(t, 5.0, 7.1, 0.3);
    this.vals.forEach((v, i) => {
      const a = CMD[i][3] + 0.6, b = i < 2 ? CMD[i + 1][3] + 0.6 : 99;
      K.op(v, Math.min(M.prog(t, a, 0.2), 1 - M.prog(t, b - 0.2, 0.2)) * (1 - gone));
    });
    K.op(this.ent, css(M.prog(t, 0.3, 0.6)) * (1 - 0.55 * gone));
    this.ent.style.borderStyle = gone > 0.5 ? 'dashed' : 'solid';
    K.op(this.notes[0], K.win(t, 5.0, 6.9, 0.3));
    M.fade(this.notes[1], t, 7.2, 0.4);
    this.cmds.forEach((c, i) => { c.style.borderColor = t >= CMD[i][3] && t < CMD[i][3] + 1.0 ? 'var(--yellow)' : 'rgba(241,241,241,.7)'; });
    this.rows.forEach((r, i) => M.rise(r, t, CMD[i][3] + 0.95, { dy: 8, dur: 0.5, fade: 0.35 }));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Views and consumers follow every change. Three order entities stand on the left. Their events run on dashed lines
   to a view, drawn as a small table, and to a consumer that passes them to a message broker. Each row of the view
   fills as its event arrives. A query enters the view and its answer returns. Events then keep flowing. */
registerSlide({
  id: 'flow',
  /* [entity, y of its chip, the state its event carries, story time the event leaves] */
  ENT: [['Order 1041', 470, 'Paid', 1.2], ['Order 1042', 630, 'Shipped', 2.6], ['Order 1043', 790, 'Paid', 4.0]],

  render(root) {
    const M = Mock, K = SSlide;
    root.classList.add('s-s', 's-fl');
    K.css();
    M.style('s-fl', `
      .s-fl .view { width: 520px; height: 252px; padding: 18px 26px; border-color: var(--yellow); border-width: 2px; }
      .s-fl .view .hd { display: flex; align-items: center; gap: 14px; font: 600 24px/1 var(--sans); color: var(--ink); }
      .s-fl .view .hd .s-lab { margin-left: auto; }
      .s-fl .view .row { display: flex; align-items: center; justify-content: space-between; height: 54px; border-top: 1px solid rgba(241,241,241,.22); }
      .s-fl .view .row:first-of-type { margin-top: 16px; }
    `);
    const ov = K.ov(root);
    const pIn = this.ENT.map(([, y]) => K.path(ov, `M400 ${y + 28}C560 ${y + 28},560 658,700 658`, 'ev'));
    const pV = K.path(ov, 'M700 658C850 658,850 546,1000 546', 'ev'), pC = K.path(ov, 'M700 658C850 658,850 818,1000 818', 'ev');
    const pB = K.path(ov, 'M1260 818H1480'), pQ = K.path(ov, 'M1640 546H1520');
    this.ev = [...pIn, pV, pC].map((p) => p.el);
    this.solid = [pB.el, pQ.el];
    this.tips = [K.tip(ov, pV, ''), K.tip(ov, pC, ''), K.tip(ov, pB)];
    this.trips = K.trips(ov, [...this.ENT.flatMap(([, , , a], i) => [[pIn[i], a, a + 0.5], [pV, a + 0.5, a + 1.0], [pC, a + 0.5, a + 1.0], [pB, a + 1.0, a + 1.5]]),
      [pQ, 5.4, 5.9], [pQ, 6.0, 6.5, 1, 'w']]);
    this.amb = { pIn, pV, pC, pB, dots: [0, 1, 2, 3, 4, 5].map(() => K.pt(ov, '', 5.5)) };

    this.ents = this.ENT.map(([n, y]) => K.chip(root, 'Entity', 150, y, 250, n));
    this.lab = K.el(root, 's-lab', 640, 606, 'Events', 'width:120px;text-align:center');
    this.view = K.el(root, 'view s-card', 1000, 420, `<div class="hd">${K.icon('View')}View<span class="s-lab">Orders by status</span></div>`
      + this.ENT.map(([n, , s]) => `<div class="row"><span class="s-t">${n}</span><span class="s-w y">${s}</span></div>`).join(''));
    this.cells = [...this.view.querySelectorAll('.row .s-w')];
    this.cons = K.chip(root, 'Consumer', 1000, 790, 260);
    this.far = [K.el(root, 's-pill', 1480, 792, 'Message broker', 'width:260px'), K.el(root, 's-pill', 1640, 520, 'Query', 'width:130px')];
  },

  at(t) {
    const M = Mock, K = SSlide, live = M.abs(t);
    K.fade([...this.ents, this.lab, this.view, this.cons, ...this.far, ...this.ev, ...this.solid, ...this.tips], t, 0.3);
    this.ev.forEach((el) => M.march(el, live, 14));
    K.run(this.trips, t);
    this.cells.forEach((c, i) => M.fade(c, t, this.ENT[i][3] + 1.0, 0.3));
    /* events keep leaving the entities */
    const A = this.amb, on = M.prog(t, 6.8, 0.5);
    A.pIn.forEach((p, i) => K.flow([A.dots[i]], p, live + i * 1.3, 4, on));
    K.flow([A.dots[3]], A.pV, live + 0.6, 4, on); K.flow([A.dots[4]], A.pC, live + 1.9, 4, on); K.flow([A.dots[5]], A.pB, live + 2.6, 4, on);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Endpoints open a system to apps and agents. Three callers stand on the left. An HTTP, a gRPC and an MCP endpoint
   stand on the edge of the service, each on the line from its caller to a component inside. One call enters through
   each endpoint in turn and the endpoint fills yellow. The agent then calls a tool on an MCP server and an agent on
   another platform, and each answers. */
registerSlide({
  id: 'endpoints',
  /* [caller, endpoint, the component it reaches, y of the row, story time the call starts] */
  ROWS: [['Web and mobile apps', 'HTTP', 'Workflow', 462, 1.0], ['Other services', 'gRPC', 'View', 622, 2.3], ['AI assistants and agents', 'MCP', 'Agent', 782, 3.6]],

  render(root) {
    const M = Mock, K = SSlide;
    root.classList.add('s-s', 's-ep');
    K.css();
    M.style('s-ep', `
      .s-ep .svc > .s-lab { position: absolute; right: 26px; top: 24px; }
      .s-ep .s-chip.e { justify-content: center; transition: background-color .3s, color .3s; }
      .s-ep .s-chip.e.lit { background: var(--yellow); color: #000; }
      .s-ep .s-chip.e.lit .ic * { stroke: #000; }
      .s-ep .s-pill.l { justify-content: flex-start; }
    `);
    this.svc = K.el(root, 's-box svc', 700, 400, '<span class="s-lab">Your service</span>', 'width:640px;height:500px;background:none');
    const ov = K.ov(root);
    const pA = this.ROWS.map(([, , , y]) => K.path(ov, `M530 ${y + 28}H615`)), pB = this.ROWS.map(([, , , y]) => K.path(ov, `M785 ${y + 28}H1005`));
    const pT = K.path(ov, 'M1240 810C1330 810,1320 666,1400 666'), pO = K.path(ov, 'M1240 810C1330 810,1320 826,1400 826');
    this.lines = [...ov.children];
    this.tips = pB.map((p) => K.tip(ov, p));
    this.trips = K.trips(ov, [...this.ROWS.flatMap(([, , , , a], i) => [[pA[i], a, a + 0.5], [pB[i], a + 0.5, a + 1.0]]),
      [pT, 4.9, 5.4], [pT, 5.5, 6.0, 1, 'w'], [pO, 6.1, 6.6], [pO, 6.7, 7.2, 1, 'w']]);
    this.amb = { pA, pB, dots: [0, 1, 2, 3, 4, 5].map(() => K.pt(ov, '', 5.5)) };

    this.callers = this.ROWS.map(([n, , , y]) => K.el(root, 's-pill l', 150, y + 2, n, 'width:380px'));
    this.eps = this.ROWS.map(([, n, , y]) => K.chip(root, 'Endpoint', 615, y, 170, n, 'e'));
    this.comps = this.ROWS.map(([, , n, y]) => K.chip(root, n, 1010, y, 230));
    this.mcp = K.el(root, 's-lab', 800, 852, 'Tools · Resources · Prompts');
    this.far = [K.el(root, 's-pill', 1400, 640, 'Tools on MCP servers', 'width:370px'), K.el(root, 's-pill', 1400, 800, 'Agents on other platforms', 'width:370px')];
  },

  at(t) {
    const M = Mock, K = SSlide, live = M.abs(t);
    K.fade([this.svc, ...this.callers, ...this.eps, ...this.comps, ...this.far, ...this.lines, ...this.tips], t, 0.3);
    K.run(this.trips, t);
    this.eps.forEach((e, i) => e.classList.toggle('lit', t >= this.ROWS[i][4] + 0.45));
    M.fade(this.mcp, t, 4.1, 0.4);
    /* calls keep arriving at every endpoint */
    const A = this.amb, on = M.prog(t, 7.4, 0.5);
    A.pA.forEach((p, i) => K.flow([A.dots[i]], p, live + i * 1.1, 3.4, on));
    A.pB.forEach((p, i) => K.flow([A.dots[3 + i]], p, live + i * 1.1 - 1.2, 3.4, on));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Controls are built into every agent. An agent stands between a user, a model, its tools and a log. A guardrail
   stands on the line to the model and another on the line to the tools, a sanitizer on the line to the log and an
   evaluator on the answer's way back to the user. A red point stops at the first guardrail. A tool call passes the
   second. Three points enter the sanitizer and two leave. The evaluator's needle rises as an answer passes under it.
   A tile joins the record at the foot for each decision. */
registerSlide({
  id: 'controls',
  /* [colour of its tile in the record, story time it is recorded] for each decision */
  REC: [['red', 2.2], ['green', 3.7], ['green', 5.4], ['green', 7.0]],

  render(root) {
    const M = Mock, K = SSlide;
    root.classList.add('s-s', 's-ct');
    K.css();
    M.style('s-ct', `
      .s-ct .nm { width: 300px; text-align: center; }
      .s-ct .rec { width: 34px; height: 34px; border-radius: 6px; }
    `);
    const ov = K.ov(root);
    const pU = (this.pU = K.path(ov, 'M300 632H560'));
    const pM = (this.pM = K.path(ov, 'M800 632C1010 632,1000 470,1200 470H1560')), pT = (this.pT = K.path(ov, 'M800 632H1560'));
    const pL = (this.pL = K.path(ov, 'M800 632C1010 632,1000 794,1200 794H1560'));
    this.lines = [pU.el, pM.el, pT.el, pL.el];
    this.red = K.pt(ov, 'r', 8);
    this.tool = K.pt(ov, '', 7);
    this.san = [0, 1, 2].map((k) => K.pt(ov, k === 1 ? 'h' : 'w', 7));
    this.ans = K.pt(ov, 'w', 7);
    this.amb = [K.pt(ov, 'w', 5.5), K.pt(ov, 'w', 5.5)];
    this.mk = [K.mark(ov, 'guardrail', 1340, 470, 1.7, 3), K.mark(ov, 'guardrail', 1340, 632, 1.7, 3), K.mark(ov, 'sanitizer', 1340, 794, 1.7, 3),
      K.mark(ov, 'evaluation', 430, 632 - 12 - 17, 1.7, 3)];
    this.names = [K.el(root, 'nm s-lab', 1190, 396, 'Guardrail'), K.el(root, 'nm s-lab', 1190, 558, 'Guardrail'), K.el(root, 'nm s-lab', 1190, 720, 'Sanitizer'),
      K.el(root, 'nm s-lab', 280, 548, 'Evaluator')];
    this.stop = K.el(root, 's-w bad', 1010, 436, 'Stopped', 'width:296px;text-align:right');
    this.user = K.el(root, 's-pill', 150, 606, 'User', 'width:150px');
    this.agent = K.chip(root, 'Agent', 560, 600, 240, 'Agent', 'big');
    this.far = [K.el(root, 's-pill', 1560, 444, 'Model', 'width:210px'), K.el(root, 's-pill', 1560, 606, 'Tools', 'width:210px'), K.el(root, 's-pill', 1560, 768, 'Log', 'width:210px')];
    this.rlab = K.el(root, 's-lab', 150, 886, 'Every decision is recorded');
    this.rec = this.REC.map(([c], i) => K.el(root, 'rec', 560 + i * 50, 878, '', `background:var(--${c})`));
  },

  at(t) {
    const M = Mock, K = SSlide, mk = this.mk, live = M.abs(t);
    K.fade([this.user, this.agent, this.rlab, ...this.far, ...this.names, ...this.lines, ...mk.map((m) => m.g)], t, 0.3);
    const lit = (i, s) => mk[i].lit(M.ease.css(M.prog(t, s, 0.5)));

    /* the first guardrail: a red point reaches the bar on the way to the model and goes out there */
    const r = M.ease.outCubic(M.prog(t, 1.0, 1.0));
    K.on(this.red, this.pM, r * 0.655, Math.min(M.prog(t, 1.0, 0.15), 1 - M.prog(t, 2.2, 0.5)));
    K.op(this.stop, K.win(t, 1.9, 3.4, 0.3));
    lit(0, 1.9);

    /* the second guardrail: a tool call passes it */
    K.go(this.tool, this.pT, t, 2.7, 3.7);
    lit(1, 3.2);

    /* the sanitizer: three points enter the funnel on the way to the log, the hollow one stays in it */
    const sp = M.prog(t, 4.0, 1.7);
    this.san.forEach((c, k) => {
      const x = M.lerp(1010, 1600, sp) - k * 42, kept = k === 1;
      K.xy(c, kept ? Math.min(x, 1318) : x, 794, Math.min(M.clamp((x - 1030) / 40), kept ? 1 - M.clamp((x - 1290) / 30) : 1 - M.clamp((x - 1500) / 50)));
    });
    lit(2, 5.0);

    /* the evaluator: an answer passes under the gauge on its way to the user and the needle rises */
    K.go(this.ans, this.pU, t, 5.8, 6.9, 1);
    mk[3].needle(M.ease.inOutCubic(M.prog(t, 6.0, 0.9)));
    lit(3, 6.7);

    this.rec.forEach((el, i) => M.rise(el, t, this.REC[i][1], { dy: 8, dur: 0.4, fade: 0.3 }));
    /* answers and model calls keep crossing the controls */
    const on = M.prog(t, 7.4, 0.5);
    K.flow([this.amb[0]], this.pU, live, 5, on, true);
    K.flow([this.amb[1]], this.pM, live + 1.5, 5, on);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Test the whole system on your laptop. A laptop on the left holds the service and three rows: unit tests,
   integration tests and evaluations. Three replicas stand on the right under Production, drawn empty. Each row takes
   a green tick in turn. The service then travels to production and each replica fills. */
registerSlide({
  id: 'test',
  ROWS: [['Unit tests', 'One component at a time'], ['Integration tests', 'Components running together'], ['Evaluations', 'An agent’s answers and tool calls']],

  render(root) {
    const M = Mock, K = SSlide;
    root.classList.add('s-s', 's-te');
    K.css();
    M.style('s-te', `
      .s-te .scr { width: 760px; height: 440px; border: 1.5px solid rgba(241,241,241,.7); border-radius: 16px; box-sizing: border-box; }
      .s-te .scr > .s-lab { position: absolute; left: 30px; top: 26px; }
      .s-te .base { width: 840px; height: 3px; border-radius: 2px; background: rgba(241,241,241,.7); }
      .s-te .svc { width: 216px; height: 150px; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; }
      .s-te .svc div { display: grid; grid-template-columns: repeat(3, 34px); gap: 10px; }
      .s-te .svc i { height: 34px; border-radius: 5px; background: var(--yellow); }
      .s-te .svc.rep { transition: border-color .4s; }
      .s-te .svc.rep.off { border-color: rgba(241,241,241,.4); border-style: dashed; }
      .s-te .row { width: 430px; height: 92px; border-top: 1px solid rgba(241,241,241,.22); padding-top: 16px; box-sizing: border-box; }
      .s-te .row .s-g { display: block; margin-top: 5px; white-space: nowrap; }
      .s-te .same { width: 300px; text-align: center; }
    `);
    const glyph = '<div><i></i><i></i><i></i><i></i><i></i></div>';
    this.scr = K.el(root, 'scr', 190, 410, '<span class="s-lab">Your laptop</span>');
    this.base = K.el(root, 'base', 150, 866);
    this.svc = K.el(root, 'svc s-box', 222, 560, `<span class="s-b">Service</span>${glyph}`);
    this.rows = this.ROWS.map(([n, l], i) => K.el(root, 'row', 468, 490 + i * 104, `<span class="s-b">${n}</span><span class="s-g">${l}</span>`));
    const ov = K.ov(root);
    this.ticks = this.ROWS.map((_, i) => K.tick(ov, 862, 524 + i * 104, 1.5));
    this.go = K.path(ov, 'M940 635H1225');
    this.tip = K.tip(ov, this.go);
    this.dot = K.pt(ov, '', 9);
    this.same = K.el(root, 'same s-lab', 932, 588, 'The same service');
    this.prod = K.el(root, 's-lab', 1270, 500, 'Production');
    this.reps = [0, 1, 2].map((i) => K.el(root, 'svc rep s-box', 1270 + i * 168, 560, `<span class="s-b">Service</span>${glyph}`, 'width:148px;padding:18px 16px'));
    this.fill = this.reps.map((r) => [...r.children]);
  },

  at(t) {
    const M = Mock, K = SSlide;
    K.fade([this.scr, this.base, this.svc, this.prod, this.go.el, this.tip, this.same, ...this.reps, ...this.rows], t, 0.3);
    this.ticks.forEach((k, i) => M.draw(k, t, 1.3 + i * 0.8, 0.35));
    K.go(this.dot, this.go, t, 3.6, 4.5);
    this.reps.forEach((r, i) => {
      const s = 4.5 + i * 0.25;
      r.classList.toggle('off', t < s);
      K.fade(this.fill[i], t, s, 0.4);
    });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   An entire AI system in one binary. Three replicas of one service each hold a share of the agent sessions, drawn as
   points, beside one empty place. The words Start, Scale and Recover light in turn. At Scale a fourth replica joins
   and points move to it from the other three. At Recover one replica fails, in red, and its points move to the
   others. */
registerSlide({
  id: 'cluster',
  X: [150, 570, 990, 1410], Y: 430, W: 360, H: 290,
  CAP: [['Start', 'Each replica owns a share of the agent sessions.', 0.8], ['Scale', 'A new replica joins and takes its share.', 2.6],
    ['Recover', 'A replica fails and its sessions resume on the others.', 5.0]],

  render(root) {
    const M = Mock, K = SSlide, { X, Y, W, H } = this;
    root.classList.add('s-s', 's-cl');
    K.css();
    M.style('s-cl', `
      .s-cl .rep { width: ${W}px; height: ${H}px; background: none; }
      .s-cl .rep > span { position: absolute; left: 24px; top: 22px; }
      .s-cl .rep > .s-w { left: auto; right: 24px; }
      .s-cl .s-cap { width: 500px; }
      .s-cl .s-cap .s-w { display: block; font-size: 21px; margin-bottom: 12px; }
      .s-cl .s-cap .s-t { display: block; font-size: 23px; text-wrap: balance; }
    `);
    this.reps = X.map((x, i) => K.el(root, 'rep s-box', x, Y, `<span class="s-lab">Replica ${i + 1}</span>${i === 1 ? '<span class="s-w bad">Failed</span>' : ''}`));
    this.failed = this.reps[1].querySelector('.s-w');
    const ov = K.ov(root);
    /* cell k of replica r: four across, three down */
    const cell = (r, k) => [X[r] + 75 + (k % 4) * 70, Y + 112 + Math.floor(k / 4) * 64];
    /* a session's home at Start, after Scale and after Recover */
    this.dots = [];
    for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) {
      const a = cell(r, k);
      let b = a, c;
      if (k >= 9) b = cell(3, r * 3 + (k - 9));
      c = b;
      if (r === 1 && k < 9) c = cell([0, 2, 3][k % 3], 9 + Math.floor(k / 3));
      this.dots.push({ a, b, c, el: M.svg('circle', { class: 's-pt w', r: 10 }, ov), i: this.dots.length, mv: k >= 9, mv2: r === 1 && k < 9 });
    }
    this.caps = this.CAP.map(([w, l], i) => K.el(root, 's-cap', 150 + i * 560, Y + H + 52, `<span class="s-w">${w}</span><span class="s-t">${l}</span>`));
  },

  at(t) {
    const M = Mock, K = SSlide, e = M.ease.inOutCubic;
    this.reps.forEach((r, i) => K.op(r, M.ease.css(M.prog(t, 0.3 + (i < 3 ? i * 0.1 : 0), 0.6))));
    /* the fourth place is an empty outline until a replica joins there */
    const join = M.ease.css(M.prog(t, 2.6, 0.5)), fail = M.ease.css(M.prog(t, 5.0, 0.5));
    this.reps[3].style.borderColor = K.mix([120, 120, 120], K.Y, join);
    this.reps[3].style.borderStyle = join > 0.5 ? 'solid' : 'dashed';
    this.reps[3].firstElementChild.style.opacity = (0.35 + 0.65 * join).toFixed(3);
    this.reps[1].style.borderColor = K.mix(K.Y, K.R, fail);
    this.reps[1].style.borderStyle = fail > 0.5 ? 'dashed' : 'solid';
    K.op(this.failed, fail);
    this.dots.forEach((d) => {
      const p = d.mv ? e(M.prog(t, 3.0 + (d.i % 12 - 9) * 0.12 + Math.floor(d.i / 12) * 0.06, 1.0)) : 0;
      const q = d.mv2 ? e(M.prog(t, 5.5 + (d.i % 12) * 0.05, 1.0)) : 0;
      K.xy(d.el, M.lerp(M.lerp(d.a[0], d.b[0], p), d.c[0], q), M.lerp(M.lerp(d.a[1], d.b[1], p), d.c[1], q), M.ease.css(M.prog(t, 0.6 + d.i * 0.012, 0.4)));
      d.el.style.fill = (p > 0 && p < 1) || (q > 0 && q < 1) ? 'var(--yellow)' : '';
    });
    this.caps.forEach((c, i) => {
      const on = M.ease.css(M.prog(t, this.CAP[i][2], 0.4));
      K.op(c, 0.3 + 0.7 * on);
      c.firstElementChild.style.color = on > 0.5 ? 'var(--yellow)' : 'var(--soft-grey)';
    });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Patches and updates. Two rows of eight running systems. In the first a security patch leaves its pill along one line
   and drops into all eight at once. In the second a new version reaches the systems one after another. A system turns
   yellow once it is current. The sentences are the two rows of the deck's runtime slide. */
registerSlide({
  id: 'updates',
  ROWS: [['Instant patching', 'A security patch reaches every system at once.', 'Security patch', 430],
    ['Rolling updates', 'New versions roll out across the systems with no downtime.', 'New version', 670]],
  X: 1160, STEP: 82, S: 44,

  render(root) {
    const M = Mock, K = SSlide, { X, STEP, S } = this;
    root.classList.add('s-s', 's-up');
    K.css();
    M.style('s-up', `
      .s-up .up-c { width: 480px; }
      .s-up .up-c b { display: block; margin-bottom: 14px; font: 700 34px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .s-up .up-c span { display: block; font: 500 26px/1.35 var(--sans); color: var(--ink-2); text-wrap: balance; }
      .s-up .rule { left: 150px; width: 1620px; height: 1px; background: rgba(241,241,241,.22); }
    `);
    const ov = K.ov(root);
    K.el(root, 'rule', 150, 622, '');
    this.rows = this.ROWS.map(([n, s, pill, y]) => {
      const bus = y + 26, box = y + 86, end = X + 7 * STEP + S / 2;
      return { bus, box,
        cap: K.el(root, 'up-c', 150, y, `<b>${n}</b><span>${s}</span>`),
        pill: K.el(root, 's-pill', 760, y, pill),
        line: M.svg('path', { class: 's-ln', d: `M980 ${bus}H${end}${[...Array(8)].map((_, i) => `M${X + i * STEP + S / 2} ${bus}V${box}`).join('')}` }, ov),
        sys: [...Array(8)].map((_, i) => M.svg('rect', { x: X + i * STEP, y: box, width: S, height: S, rx: 5, 'stroke-width': 2 }, ov)),
        pts: [...Array(8)].map(() => M.svg('circle', { class: 's-pt', r: 7 }, ov)) };
    });
    this.rows.forEach((r) => { r.pill.style.width = '220px'; });
  },

  at(t) {
    const M = Mock, K = SSlide, { X, STEP, S } = this;
    this.rows.forEach((r, k) => {
      const on = M.ease.css(M.prog(t, 0.2 + k * 0.2, 0.6));
      [r.cap, r.pill, r.line, ...r.sys].forEach((el) => { el.style.opacity = on.toFixed(3); });
      r.sys.forEach((el, i) => {
        /* the patch leaves once and reaches the eight together; each new version leaves after the one before it */
        const t0 = k ? 2.6 + i * 0.45 : 1.2, x = X + i * STEP + S / 2;
        const p = M.ease.inOutCubic(M.prog(t, t0, 0.7)), q = M.prog(t, t0 + 0.7, 0.3), done = M.prog(t, t0 + 1.0, 0.3);
        K.xy(r.pts[i], M.lerp(980, x, p), M.lerp(r.bus, r.box, q), t > t0 && done < 1 ? 1 - done : 0);
        el.style.fill = K.mix(K.B, K.Y, done);
        el.style.stroke = K.mix(K.W, K.Y, done);
      });
    });
  },
});
