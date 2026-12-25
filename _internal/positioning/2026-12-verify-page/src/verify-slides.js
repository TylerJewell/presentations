/* The twelve slides drawn for the Akka Verify page, in the sales deck's slide format: render(root) builds a slide on
   the 1920 x 1080 stage and at(t) writes every style for story time t, so a slide is a pure function of t.
   build_deck.py places this file after the deck's libraries, and assets/overview-stage.js plays the slides.

   The visual language is the deck's: a black ground, hairline pills for a company's own things, a yellow outline for
   a part of Akka, grey capital labels, and points that travel a line for traffic. Electric Green is a check that
   passed, Fire Red an attack or a breach, River Blue a decision that is with an overseer. The page sets the
   headline, so no slide draws one. */
(function () {
  const M = window.Mock;
  const V = (window.VSlide = {});
  const Y = [255, 206, 74], W = [241, 241, 241], K = [0, 0, 0], G = [166, 166, 166];
  V.Y = Y; V.W = W; V.K = K; V.G = G;
  V.mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * M.clamp(k))).join(',')})`;

  V.css = () => M.style('v-s', `
    .v-s .v-ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
    .v-s .v-ln { fill: none; stroke: rgba(241,241,241,.38); stroke-width: 1.5; }
    .v-s .v-ln.y { stroke: var(--yellow); stroke-width: 2; }
    .v-s .v-ln.hid { stroke: none; }
    .v-s .v-pt { fill: var(--yellow); }
    .v-s .v-pt.w { fill: var(--ink); }
    .v-s .v-pt.r { fill: var(--red); }
    .v-s .v-pt.b { fill: var(--cyan); }
    .v-s .v-pt.h { fill: #000; stroke: var(--ink); stroke-width: 2; }
    .v-s .v-lab { font: 600 19px/1.2 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
    .v-s .v-pill { box-sizing: border-box; height: 52px; border: 1.5px solid rgba(241,241,241,.7); border-radius: 26px; display: flex; align-items: center;
      padding: 0 24px; font: 600 25px/1 var(--sans); color: var(--ink); white-space: nowrap; background: #000; }
    .v-s .v-box { box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 10px; background: #000; }
    .v-s .v-card { box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.4); border-radius: 10px; background: #000; }
    .v-s .v-b { font: 600 25px/1.2 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
    .v-s .v-t { font: 500 22px/1.3 var(--sans); color: var(--ink-2); }
    .v-s .v-g { font: 500 20px/1.3 var(--sans); color: var(--soft-grey); }
    .v-s .v-w { font: 700 18px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; }
    .v-s .v-w.ok { color: var(--green); }
    .v-s .v-w.bad { color: var(--red); }
    .v-s .v-w.dim { color: var(--soft-grey); }
    .v-s .v-w.y { color: var(--yellow); }
    .v-s .v-mk { fill: #000; stroke: var(--ink); stroke-linejoin: round; stroke-linecap: round; }
    .v-s .v-mk .v-nf { fill: none; }
    .v-s .v-tk { fill: none; stroke: var(--green); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    .v-s .v-lk { fill: #000; stroke: var(--ink); stroke-width: 1.75; stroke-linejoin: round; }
    .v-s svg.v-in { overflow: visible; flex: none; }
  `);

  /** An element placed on the stage, or in any positioned parent. */
  V.el = (parent, cls, x, y, html = '', css = '') => M.mount(parent, `<div class="${cls}" style="position:absolute;left:${x}px;top:${y}px;${css}">${html}</div>`).root;
  /** A full-stage layer for lines, points and marks. */
  V.ov = (root) => root.appendChild(M.html('<svg class="v-ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
  V.path = (ov, d, cls = '') => { const el = M.svg('path', { class: `v-ln ${cls}`, d }, ov); return { el, len: el.getTotalLength() }; };
  V.pt = (ov, cls = '', r = 5) => M.svg('circle', { class: `v-pt ${cls}`, r, style: 'opacity:0' }, ov);
  V.xy = (c, x, y, o = 1) => { c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.style.opacity = (+o).toFixed(3); };
  /** Puts a point at the share f of a path. */
  V.on = (c, p, f, o = 1) => { const q = p.el.getPointAtLength(M.clamp(f) * p.len); V.xy(c, q.x, q.y, o); };
  /** Points that keep travelling a path on the live clock, evenly spaced; back runs them from the end to the start. */
  V.flow = (dots, p, live, period, on, back) => dots.forEach((c, j) => {
    const f = ((live / period + j / dots.length) % 1 + 1) % 1;
    V.on(c, p, back ? 1 - f : f, on * Math.min(1, f / 0.1, (1 - f) / 0.1));
  });
  /** A point that crosses [x0, x1] at height y between two story times, fading in and out at the ends. */
  V.cross = (c, t, a, b, x0, x1, y) => { const p = M.prog(t, a, b - a); V.xy(c, M.lerp(x0, x1, p), y, Math.min(1, p / 0.12, (1 - p) / 0.12)); };

  /* The five kinds of control, each with its own outline in a 48 px box centred on its origin: an upright bar, a
     funnel on its side, a gauge on a flat base, a barrier whose arm lies on the line it guards, and a person. */
  V.MARK = {
    guardrail: '<rect x="-5" y="-20" width="10" height="40" rx="2"/>',
    sanitizer: '<path d="M-15-20L15-6V6L-15 20Z"/>',
    evaluation: '<path d="M-20 10A20 20 0 0 1 20 10Z"/><path class="v-nf" d="M10-7.3l2.6-4.5"/><path class="v-nd v-nf" d="M0 10L-16 4.2"/>',
    gate: '<rect x="-19" y="-4" width="7" height="24" rx="1.5"/><path class="v-arm v-nf" d="M-15 0H20"/>',
    human: '<circle cy="-9" r="9"/><path d="M-18 21A18 17 0 0 1 18 21Z"/>',
  };
  /** A mark at (x, y), s times its 48 px size, with a stroke of sw stage px. */
  V.mark = function (ov, kind, x, y, s = 1, sw = 1.75, rot = 0) {
    const g = M.svg('g', { class: 'v-mk', transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` }, ov);
    g.innerHTML = V.MARK[kind];
    g.style.strokeWidth = (sw / s).toFixed(3);
    const nd = g.querySelector('.v-nd'), arm = g.querySelector('.v-arm');
    return {
      g,
      /* 0 is a white outline; 1 is filled yellow, the state of a control in force */
      lit(k, to = Y) { g.style.fill = V.mix(K, to, k); g.style.stroke = V.mix(W, to, k); if (nd) nd.style.stroke = V.mix(W, K, k); },
      needle(k) { nd.setAttribute('transform', `rotate(${(k * 122).toFixed(1)} 0 10)`); },
      arm(k) { arm.setAttribute('transform', `rotate(${(-55 * k).toFixed(1)} -15 0)`); },
      show(o) { g.style.opacity = (+o).toFixed(3); },
    };
  };
  /** A mark in a small svg of its own, for a row of HTML. */
  V.inline = (kind, px) => `<svg class="v-in" data-mk="${kind}" width="${px}" height="${px}" viewBox="-24 -24 48 48" aria-hidden="true"></svg>`;
  V.adopt = (root, sw = 1.75) => [...root.querySelectorAll('svg[data-mk]')].map((s) => V.mark(s, s.dataset.mk, 0, 0, 1, sw * 48 / s.width.baseVal.value));

  V.tick = (ov, x, y, s = 1) => M.svg('path', { class: 'v-tk', d: `M${x - 8 * s} ${y}l${5.5 * s} ${5.5 * s} ${10.5 * s} ${-12 * s}`, style: 'opacity:0' }, ov);
  V.lock = (ov, x, y, s = 1) => M.svg('path', { class: 'v-lk', style: 'opacity:0',
    d: `M${x - 7 * s} ${y - 1 * s}h${14 * s}v${11 * s}h${-14 * s}zM${x - 4.5 * s} ${y - 1 * s}v${-4 * s}a${4.5 * s} ${4.5 * s} 0 0 1 ${9 * s} 0v${4 * s}` }, ov);
  V.fade = (els, t, start, dur = 0.6) => els.forEach((el) => M.fade(el, t, start, dur));
  V.op = (el, o) => { el.style.opacity = M.clamp(o).toFixed(3); };
})();

/* ------------------------------------------------------------------------------------------------------------------
   Every identified risk is governed by a control. One system stands at the left. At the top right three tiles name
   where controls come from. Under them a sheet holds five rows: a risk, the control that governs it and the control's
   source. A scan line crosses the system and the five risks rise into the sheet; the figure counts up; a point leaves
   each tile and the rows it feeds fill. */
registerSlide({
  id: 'risk',
  /* [risk, mark, kind, control, source, tile that feeds it] */
  ROWS: [
    ['Hidden instructions', 'guardrail', 'Guardrail', 'Hidden instructions cannot change a credit decision.', 'Threat landscape', 2],
    ['Personal details in logs', 'sanitizer', 'Sanitizer', 'No personal details are written to a log.', 'Privacy policy', 1],
    ['Declines without reasons', 'evaluation', 'Evaluation', 'Every decline gives the specific reasons.', 'Equal Credit Opportunity Act', 0],
    ['Untested releases', 'gate', 'Testing gate', 'No release ships until red-team tests pass.', 'Model risk policy', 1],
    ['Large loans without review', 'human', 'Human in the loop', 'A loan above the limit waits for a credit officer.', 'Lending policy', 1],
  ],
  TILES: ['Regulations and frameworks', 'Your policies', 'The threat landscape'],
  /* the story time each tile's point leaves it */
  FEED: [6.6, 4.9, 3.6],
  SX: 560, SW: 1210, TY: 396, HY: 540, HH: 44, RH: 78,

  render(root) {
    const M = Mock, V = VSlide, { SX, SW, TY, HY, HH, RH } = this, PY = HY + HH + 2.5 * RH;
    root.classList.add('v-s', 'v-rk');
    V.css();
    M.style('v-rk', `
      .v-rk .tile { width: 380px; height: 104px; padding: 0 26px; display: flex; align-items: center; gap: 18px; }
      .v-rk .tile b { font: 700 56px/1 var(--sans); letter-spacing: -.03em; color: var(--ink); font-variant-numeric: tabular-nums; min-width: 104px; }
      .v-rk .tile span { font: 600 23px/1.2 var(--sans); color: var(--ink); }
      .v-rk .sheet { width: ${SW}px; height: ${HH + 5 * RH}px; }
      .v-rk .hd { position: absolute; top: 0; height: ${HH}px; display: flex; align-items: center; font-size: 17px; }
      .v-rk .row { position: absolute; left: 0; width: 100%; height: ${RH}px; border-top: 1px solid rgba(241,241,241,.22); display: flex; align-items: center; }
      .v-rk .row i { flex: none; width: 14px; height: 14px; box-sizing: border-box; border: 1.5px solid var(--ink); border-radius: 50%; margin: 0 14px 0 28px; }
      .v-rk .rk { flex: none; width: 274px; white-space: nowrap; }
      .v-rk .row svg { margin-right: 18px; }
      .v-rk .ct { flex: none; width: 598px; display: flex; flex-direction: column; gap: 6px; }
      .v-rk .ct em { font: 600 16px/1 var(--sans); font-style: normal; letter-spacing: .12em; text-transform: uppercase; color: var(--soft-grey); }
      .v-rk .ct b { font: 600 22px/1.1 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .v-rk .src { flex: none; width: 200px; font: 600 16px/1.25 var(--sans); letter-spacing: .1em; text-transform: uppercase; color: var(--soft-grey); }
      .v-rk .scan { width: 3px; height: 84px; background: var(--ink); box-shadow: 0 0 18px 4px rgba(241,241,241,.45); }
    `);
    const ov = V.ov(root);
    const ys = this.ROWS.map((_, i) => HY + HH + (i + 0.5) * RH);
    this.fan = ys.map((y) => V.path(ov, `M470 ${PY}C520 ${PY},510 ${y},${SX} ${y}`));
    this.drop = this.TILES.map((_, k) => V.path(ov, `M${SX + k * 415 + 190} ${TY + 104}V${HY}`));
    this.dp = this.drop.map(() => V.pt(ov, '', 5.5));

    this.sys = V.el(root, 'v-pill', 150, PY - 26, 'Loan origination', 'width:320px;justify-content:center');
    this.scan = V.el(root, 'scan', 150, PY - 42);
    this.tiles = this.TILES.map((n, k) => V.el(root, 'tile v-card', SX + k * 415, TY, `${k ? '' : '<b>0</b>'}<span>${n}</span>`));
    this.num = this.tiles[0].querySelector('b');
    this.sheet = V.el(root, 'sheet v-card', SX, HY, `<div class="hd v-lab" style="left:56px">Risk</div><div class="hd v-lab" style="left:330px">Control</div><div class="hd v-lab" style="left:990px">Source</div>`
      + this.ROWS.map(([risk, mk, kind, ctl, src], i) => `<div class="row" style="top:${HH + i * RH}px"><i></i><span class="rk v-t">${risk}</span>${V.inline(mk, 44)}<div class="ct"><em>${kind}</em><b>${ctl}</b></div><span class="src">${src}</span></div>`).join(''));
    this.rows = [...this.sheet.querySelectorAll('.row')].map((r) => ({ o: r.children[0], rk: r.children[1], fed: [r.children[2], r.children[3], r.children[4]] }));
    V.adopt(this.sheet);
  },

  at(t) {
    const M = Mock, V = VSlide;
    V.fade([this.sys, ...this.tiles, this.sheet, ...this.drop.map((p) => p.el)], t, 0.3);
    /* the scan line crosses the system once */
    const sc = M.prog(t, 0.9, 1.3);
    this.scan.style.transform = `translateX(${(sc * 317).toFixed(1)}px)`;
    V.op(this.scan, Math.min(1, sc / 0.1, (1 - sc) / 0.1));
    /* each risk it finds rises into the first column */
    this.rows.forEach((r, i) => {
      const s = 1.5 + i * 0.3;
      M.draw(this.fan[i].el, t, s, 0.5);
      M.fade(r.o, t, s + 0.3, 0.3);
      M.rise(r.rk, t, s + 0.3, { dy: 12, dur: 0.6, fade: 0.5 });
    });
    M.countUp(this.num, t, 1.2, 2.0, 0, 241);
    /* a point leaves each tile, and the rows that tile feeds fill */
    this.drop.forEach((p, k) => { const f = M.prog(t, this.FEED[k], 0.5); V.on(this.dp[k], p, f, Math.min(1, f / 0.15, (1 - f) / 0.15)); });
    const order = [0, 0, 0];
    this.rows.forEach((r, i) => {
      const k = this.ROWS[i][5], s = this.FEED[k] + 0.5 + 0.25 * order[k]++;
      V.fade(r.fed, t, s, 0.5);
    });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Risk officers have five kinds of control. One line of traffic crosses the stage with the five marks standing on
   it, each over its name and what it does. Each mark makes its gesture in turn and fills yellow: a red point stops
   at the bar; three dots enter the funnel and two leave; the gauge's needle rises past its tick; two ticks land
   under the barrier and its arm lifts; a point stops at the person, turns blue and moves on with a tick. White
   traffic then keeps crossing. */
registerSlide({
  id: 'kinds',
  KINDS: [['guardrail', 'Guardrail', 'Stops what must not happen, as it happens'], ['sanitizer', 'Sanitizer', 'Removes what must not pass'],
    ['evaluation', 'Evaluation', 'Scores what a system produced against a standard'], ['gate', 'Testing gate', 'Lets a release go ahead only when its tests pass'],
    ['human', 'Human in the loop', 'Puts a decision in front of a qualified person']],
  LY: 620, S: 4.2,

  render(root) {
    const M = Mock, V = VSlide, { LY, S } = this;
    root.classList.add('v-s', 'v-kd');
    V.css();
    M.style('v-kd', `
      .v-kd .nm { width: 324px; text-align: center; font: 700 32px/1.1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .v-kd .ds { width: 296px; text-align: center; font: 500 24px/1.3 var(--sans); color: var(--ink-2); text-wrap: balance; }
    `);
    const ov = V.ov(root), xs = (this.xs = this.KINDS.map((_, i) => 312 + i * 324));
    this.line = V.path(ov, `M150 ${LY}H1770`);
    this.amb = [0, 1, 2].map(() => V.pt(ov, 'w', 6));
    this.red = V.pt(ov, 'r', 8);
    this.san = [0, 1, 2].map((k) => V.pt(ov, k === 1 ? 'h' : 'w', 7));
    this.ev = V.pt(ov, 'w', 7);
    this.gt = V.pt(ov, 'w', 7);
    this.hw = V.pt(ov, 'w', 7);
    this.hb = V.pt(ov, 'b', 9);
    /* the gauge stands over the line, and the line passes behind the person's chest */
    const dy = { evaluation: -12 - 10 * S, human: -4 * S };
    this.marks = this.KINDS.map(([k], i) => V.mark(ov, k, xs[i], LY + (dy[k] || 0), S, 3));
    this.ticks = [V.tick(ov, xs[3] - 14, LY + 44, 1.5), V.tick(ov, xs[3] + 40, LY + 44, 1.5), V.tick(ov, xs[4] + 72, LY - 78, 1.7)];
    this.names = this.KINDS.map(([, n], i) => V.el(root, 'nm', xs[i] - 162, LY + 132, n));
    this.lines = this.KINDS.map(([, , l], i) => V.el(root, 'ds', xs[i] - 148, LY + 180, l));
  },

  at(t) {
    const M = Mock, V = VSlide, { LY } = this, xs = this.xs, mk = this.marks, live = M.abs(t);
    V.fade([this.line.el, ...mk.map((m) => m.g), ...this.names, ...this.lines], t, 0.3);
    const lit = (i, s) => mk[i].lit(M.ease.css(M.prog(t, s, 0.5)));

    /* the guardrail: a red point reaches the bar and goes out there */
    const r = M.ease.outCubic(M.prog(t, 1.0, 1.0));
    V.xy(this.red, M.lerp(150, xs[0] - 32, r), LY, Math.min(M.prog(t, 1.0, 0.15), 1 - M.prog(t, 2.3, 0.5)));
    lit(0, 2.1);

    /* the sanitizer: three dots enter the funnel, the hollow one stays in it, two leave */
    const sp = M.prog(t, 3.0, 1.9);
    this.san.forEach((c, k) => {
      const x = M.lerp(xs[1] - 250, xs[1] + 230, sp) - k * 40, kept = k === 1;
      V.xy(c, kept ? Math.min(x, xs[1] - 14) : x, LY, Math.min(M.clamp((x - (xs[1] - 290)) / 30), kept ? 1 - M.clamp((x - (xs[1] - 30)) / 30) : 1 - M.clamp((x - (xs[1] + 130)) / 40)));
    });
    lit(1, 4.3);

    /* the evaluation: a point passes under the gauge and the needle settles past the tick */
    V.cross(this.ev, t, 5.2, 6.6, xs[2] - 190, xs[2] + 190, LY);
    mk[2].needle(M.ease.inOutCubic(M.prog(t, 5.6, 1.0)));
    lit(2, 6.5);

    /* the testing gate: a point waits at the level arm, two ticks land under it, the arm lifts and the point passes */
    const g1 = M.ease.outCubic(M.prog(t, 7.2, 0.7)), g2 = M.ease.inOutCubic(M.prog(t, 9.1, 0.8));
    V.xy(this.gt, M.lerp(xs[3] - 250, xs[3] - 104, g1) + g2 * 300, LY, Math.min(M.prog(t, 7.2, 0.15), 1 - M.prog(t, 9.6, 0.3)));
    M.draw(this.ticks[0], t, 8.0, 0.3); M.draw(this.ticks[1], t, 8.4, 0.3);
    mk[3].arm(M.ease.inOutCubic(M.prog(t, 8.8, 0.5)));
    lit(3, 9.3);

    /* human in the loop: a point stops at the person and turns blue; the person takes a tick and the point moves on */
    const h1 = M.ease.outCubic(M.prog(t, 9.9, 0.7)), h2 = M.ease.inOutCubic(M.prog(t, 11.6, 0.7));
    const hx = M.lerp(xs[4] - 250, xs[4] - 100, h1) + h2 * 250, blue = Math.min(M.prog(t, 10.6, 0.3), 1 - M.prog(t, 11.4, 0.2));
    const ho = Math.min(M.prog(t, 9.9, 0.15), 1 - M.prog(t, 12.0, 0.3));
    V.xy(this.hw, hx, LY, ho * (1 - blue)); V.xy(this.hb, hx, LY, ho * blue);
    M.draw(this.ticks[2], t, 11.1, 0.3);
    lit(4, 11.3);

    /* traffic keeps crossing every control */
    V.flow(this.amb, this.line, live, 7, M.prog(t, 12.3, 0.5));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   AI builds each control your risk officers describe. A card on the left is the risk officer, the yellow box in the
   middle is Akka Specify with three open dots, and a card on the right is the engineering team. The officer's words
   type into the card, a point runs to Akka Specify, the three dots fill in turn, and a filled guardrail mark travels
   to the engineering card, which takes the line "Ready to run". */
registerSlide({
  id: 'build',
  WORDS: 'Stop any instruction hidden in an uploaded document from changing a credit decision.',
  STEPS: ['Created', 'Validated', 'Tested'],

  render(root) {
    const M = Mock, V = VSlide;
    root.classList.add('v-s', 'v-bd');
    V.css();
    M.style('v-bd', `
      .v-bd .who { display: flex; align-items: center; gap: 14px; }
      .v-bd .say { width: 452px; font: 500 30px/1.32 var(--sans); letter-spacing: -.01em; color: var(--ink); }
      .v-bd .sp { font: 700 34px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); white-space: nowrap; }
      .v-bd .st { width: 140px; text-align: center; font: 500 22px/1 var(--sans); }
      .v-bd .rdy { font: 700 32px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); white-space: nowrap; }
    `);
    const ov = V.ov(root);
    this.l1 = V.path(ov, 'M680 620H790');
    this.l2 = V.path(ov, 'M1190 620H1300');
    this.p1 = V.pt(ov, 'w', 6);
    this.cards = [V.el(root, 'v-card', 150, 450, '', 'width:530px;height:340px'), V.el(root, 'v-box', 790, 470, '', 'width:400px;height:300px'),
      V.el(root, 'v-card', 1300, 450, '', 'width:470px;height:340px')];
    this.who = V.el(root, 'who', 186, 482, `${V.inline('human', 44)}<span class="v-lab">Risk officer</span>`);
    this.say = V.el(root, 'say', 186, 560);
    this.sp = V.el(root, 'sp', 790, 520, 'Akka Specify', 'width:400px;text-align:center');
    this.eng = V.el(root, 'v-lab', 1338, 494, 'Engineering team');
    this.steps = this.STEPS.map((s, i) => V.el(root, 'st', 800 + i * 120, 668, s));
    this.rdy = V.el(root, 'rdy', 1456, 612, 'Ready to run');
    V.adopt(this.who);
    const top = V.ov(root);
    this.dots = this.STEPS.map((_, i) => M.svg('circle', { cx: 870 + i * 120, cy: 628, r: 15, fill: '#000', stroke: '#F1F1F1', 'stroke-width': 2 }, top));
    this.mk = V.mark(top, 'guardrail', 0, 0, 2.2, 2);
  },

  at(t) {
    const M = Mock, V = VSlide;
    V.fade([...this.cards, this.who, this.sp, this.eng, ...this.steps, ...this.dots, this.l1.el, this.l2.el], t, 0.3);
    /* the officer's words type in */
    Talk.txt(this.say, this.WORDS.slice(0, Math.round(this.WORDS.length * M.prog(t, 0.9, 3.4))));
    V.on(this.p1, this.l1, M.prog(t, 4.4, 0.6), Math.min(M.prog(t, 4.4, 0.1), 1 - M.prog(t, 4.9, 0.1)));
    /* created, validated, tested */
    this.dots.forEach((d, i) => {
      const k = M.ease.css(M.prog(t, 5.2 + i * 0.8, 0.4));
      d.setAttribute('fill', V.mix(V.K, V.W, k));
      this.steps[i].style.color = V.mix(V.G, V.W, k);
    });
    /* the control leaves for engineering, ready to run */
    const go = M.ease.inOutCubic(M.prog(t, 7.6, 1.1));
    this.mk.g.setAttribute('transform', `translate(${M.lerp(1190, 1404, go).toFixed(1)} ${M.lerp(620, 628, go).toFixed(1)}) scale(2.2)`);
    this.mk.show(M.prog(t, 7.5, 0.3));
    this.mk.lit(1, V.W);
    M.rise(this.rdy, t, 8.7, { dy: 10, dur: 0.6, fade: 0.5 });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Each program governs its own AI systems. The corporate set of controls stands at the top with its version, and
   four programs stand under it. Points travel from the corporate set into every program. The first program widens
   to show its three systems and its cycle of six phases. A point crosses the phases: at each one two people appear,
   the one who prepared it and the one who signed it, and the phase closes with a lock. After Sign the three systems
   take a yellow ring and the words "In force". */
registerSlide({
  id: 'programs',
  PROGRAMS: ['Consumer lending AI', 'Hiring and HR AI', 'Internal assistants', 'Workplace technology'],
  SYSTEMS: [['Loan Applications', 180, 250], ['Loan Origination Assistant', 446, 346], ['Loan Servicing Assistant', 808, 326]],
  PHASES: ['Assess', 'Find', 'Author', 'Assemble', 'Review and analyze', 'Sign'],
  FY: 530, FH: 450, PY: 808, T0: 4.4, STEP: 0.62,

  render(root) {
    const M = Mock, V = VSlide, { FY, FH, PY } = this;
    root.classList.add('v-s', 'v-pg');
    V.css();
    M.style('v-pg', `
      .v-pg .cs { width: 420px; height: 76px; display: flex; align-items: center; justify-content: center; gap: 18px; }
      .v-pg .cs b { font: 700 28px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .v-pg .fr { top: ${FY}px; height: ${FH}px; padding: 22px 20px; font: 700 26px/1.15 var(--sans); letter-spacing: -.02em; color: var(--ink); overflow: hidden; }
      .v-pg .role { display: flex; align-items: center; gap: 9px; white-space: nowrap; }
      .v-pg .v-pill { height: 50px; padding: 0 20px; font-size: 22px; }
      .v-pg .ph { width: 170px; text-align: center; font: 600 21px/1.15 var(--sans); color: var(--ink); }
      .v-pg .sgn { width: 140px; border-top: 1.5px solid rgba(241,241,241,.6); padding-top: 7px; font: 500 18px/1 var(--sans); color: var(--soft-grey); white-space: nowrap; }
      .v-pg .ex { display: flex; align-items: center; gap: 22px; white-space: nowrap; }
      .v-pg .ex span { display: flex; align-items: center; gap: 8px; }
    `);
    const ov = V.ov(root);
    /* a frame's place before the first program widens, and after */
    this.x0 = this.PROGRAMS.map((_, i) => [150 + i * 412.5, 382.5]);
    this.x1 = [[150, 1030], [1210, 180], [1400, 180], [1590, 180]];
    this.feed = this.PROGRAMS.map(() => M.svg('path', { class: 'v-ln' }, ov));
    this.fd = this.PROGRAMS.map(() => V.pt(ov, 'w', 5));
    this.cs = V.el(root, 'cs v-card', 750, 392, '<b>Corporate set</b><span class="v-g">Version 3</span>');
    this.frames = this.PROGRAMS.map((n) => V.el(root, 'fr v-card', 0, FY, n));
    /* inside the open program */
    this.roles = V.el(root, 'ex v-g', 620, FY + 24, `<span class="role">${V.inline('human', 26)}Program owner</span><span class="role">${V.inline('human', 26)}Head of compliance</span>`);
    this.sys = this.SYSTEMS.map(([n, x, w]) => V.el(root, 'v-pill', x, FY + 84, n, `width:${w}px;justify-content:center`));
    this.inf = this.SYSTEMS.map(([, x, w]) => V.el(root, 'v-w y', x, FY + 146, 'In force', `width:${w}px;text-align:center`));
    const top = V.ov(root);
    this.px = this.PHASES.map((_, i) => 240 + i * 170);
    this.strip = V.path(top, `M${this.px[0]} ${PY}H${this.px[5]}`);
    this.node = this.px.map((x) => M.svg('circle', { cx: x, cy: PY, r: 9, fill: '#000', stroke: '#F1F1F1', 'stroke-width': 2 }, top));
    this.runner = V.pt(top, 'w', 7);
    this.lock = this.px.map((x) => V.lock(top, x, PY - 3, 1.5));
    this.people = this.px.map((x) => [V.mark(top, 'human', x - 20, PY - 56, 0.62, 1.75), V.mark(top, 'human', x + 20, PY - 56, 0.62, 1.75)]);
    this.names = this.PHASES.map((n, i) => V.el(root, 'ph', this.px[i] - 85, PY + 26, n));
    this.sign = [V.el(root, 'sgn', 880, PY + 112, 'Controls'), V.el(root, 'sgn', 1024, PY + 112, 'Implementation')];
    this.key = V.el(root, 'ex v-g', 180, PY + 104, `<span>${V.inline('human', 24)}Prepared it</span><span>${V.inline('human', 24)}Signed it</span>`);
    this.exc = V.el(root, 'v-g', 180, PY + 138, 'An exception is decided by a second person.', 'white-space:nowrap');
    const small = V.adopt(root, 1.5);
    /* the person who signed is drawn filled, in the key and over every phase */
    small[3].lit(1, V.W);
    this.people.forEach((p) => p[1].lit(1, V.W));
    this.open = [this.roles, ...this.sys, this.strip.el, ...this.node, ...this.names, this.key, this.exc];
  },

  at(t) {
    const M = Mock, V = VSlide, { FY, PY, T0, STEP } = this, live = M.abs(t);
    V.fade([this.cs, ...this.frames, ...this.feed], t, 0.3);
    /* the first program widens and the other three give it the room */
    const k = M.ease.inOutCubic(M.prog(t, 2.2, 1.0));
    this.frames.forEach((f, i) => {
      const x = M.lerp(this.x0[i][0], this.x1[i][0], k), w = M.lerp(this.x0[i][1], this.x1[i][1], k), cx = x + (i ? w / 2 : M.lerp(w / 2, 380, k));
      f.style.left = `${x.toFixed(1)}px`; f.style.width = `${w.toFixed(1)}px`;
      const p = { el: this.feed[i], len: 0 };
      p.el.setAttribute('d', `M960 468C960 ${FY - 20},${cx.toFixed(1)} 480,${cx.toFixed(1)} ${FY}`);
      p.len = p.el.getTotalLength();
      /* every program adopts the corporate set */
      const f1 = ((live / 2.6 + i * 0.21) % 1 + 1) % 1;
      V.on(this.fd[i], p, f1, M.prog(t, 0.9, 0.4) * Math.min(1, f1 / 0.1, (1 - f1) / 0.1));
    });
    V.fade(this.open, t, 3.2, 0.5);
    M.draw(this.strip.el, t, 3.4, 0.9);
    /* a point crosses the six phases; each takes the person who prepared it, the person who signed it, and a lock */
    const run = M.clamp((t - T0) / (5 * STEP));
    V.xy(this.runner, M.lerp(this.px[0], this.px[5], run), PY, Math.min(M.prog(t, T0 - 0.3, 0.2), 1 - M.prog(t, T0 + 5 * STEP + 0.5, 0.3)));
    this.px.forEach((_, i) => {
      const s = T0 + i * STEP;
      this.people[i][0].show(M.prog(t, s, 0.2));
      this.people[i][1].show(M.prog(t, s + 0.18, 0.2));
      V.op(this.lock[i], M.prog(t, s + 0.36, 0.2));
      V.op(this.node[i], Math.min(M.prog(t, 3.2, 0.5), 1 - M.prog(t, s + 0.36, 0.2)));
    });
    const end = T0 + 5 * STEP;
    /* Sign carries two signatures; the three systems are then in force */
    this.sign.forEach((el, i) => M.fade(el, t, end + 0.5 + i * 0.3, 0.4));
    const on = M.ease.css(M.prog(t, end + 1.3, 0.6));
    this.sys.forEach((el) => { el.style.borderColor = V.mix([172, 172, 172], V.Y, on); el.style.boxShadow = `inset 0 0 0 ${(on * 1).toFixed(2)}px #FFCE4A`; });
    this.inf.forEach((el, i) => M.fade(el, t, end + 1.4 + i * 0.12, 0.4));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every control is tested before release. On the right the system stands twice on one rail: as an outline under
   Staging, inside a dashed ring, and filled under Production, with a barrier between them. Three lanes run into
   staging from the left. Integration tests: a point runs three joined components beside a fixed model reply, and a
   clock's hand jumps. Evals: three cases of three runs fill green one run at a time, one fills grey, the pass rate
   stops short of its tick, the grey run is run again and the bar passes the tick. Red team: four attacks travel to
   the ring, three bend away, one breaks through, and the same attack run again bends away. Each lane takes a tick
   beside its name and one under the barrier; the arm lifts and a point crosses into production. */
registerSlide({
  id: 'tests',
  LANES: [['Integration tests', 392], ['Evals', 582], ['Red team', 772]],
  PARTS: [['Agent', 150, 116], ['Workflow', 306, 164], ['View', 510, 104]],
  STYLES: ['Encoded', 'Role play', 'Split payload', 'Over several turns'],
  CX: 1260, CY: 660, RX: 172, RY: 76,

  render(root) {
    const M = Mock, V = VSlide, { CX, CY, RX, RY } = this;
    root.classList.add('v-s', 'v-ts');
    V.css();
    M.style('v-ts', `
      .v-ts .ln { display: flex; align-items: center; gap: 16px; }
      .v-ts .ln svg { overflow: visible; }
      .v-ts .v-pill { height: 46px; padding: 0; justify-content: center; font-size: 22px; }
      .v-ts .fxd { width: 252px; height: 52px; display: flex; align-items: center; justify-content: center; font: 500 21px/1 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .v-ts .cs { font: 500 20px/1 var(--sans); color: var(--soft-grey); white-space: nowrap; }
      .v-ts .bar { width: 370px; height: 16px; box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.55); border-radius: 8px; overflow: hidden; }
      .v-ts .bar i { display: block; height: 100%; transform-origin: 0 50%; }
      .v-ts .thr { width: 2px; height: 44px; background: var(--ink); }
      .v-ts .at { font: 500 21px/1 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .v-ts .sys { width: 240px; height: 52px; padding: 0; justify-content: center; font-size: 22px; }
      .v-ts .sys.live { background: var(--ink); color: #000; border-color: var(--ink); }
      .v-ts .ring { fill: none; stroke: rgba(241,241,241,.75); stroke-width: 1.75; stroke-dasharray: 9 8; }
      .v-ts .clk { fill: #000; stroke: var(--ink); stroke-width: 1.75; stroke-linecap: round; }
      .v-ts .v-ln.atk { stroke: rgba(255,84,0,.5); }
    `);
    const ov = V.ov(root);
    /* the lanes' lines into staging, the rail, and the ring that attacks arrive at */
    this.in1 = V.path(ov, `M150 470H1010C1090 470,1060 ${CY - 12},${CX - 120} ${CY - 12}`);
    this.in2 = V.path(ov, `M940 ${CY}H${CX - 120}`);
    this.rail = V.path(ov, `M${CX + 120} ${CY}H1530`);
    this.ring = M.svg('ellipse', { class: 'ring', cx: CX, cy: CY, rx: RX, ry: RY }, ov);
    /* an attack runs along its row, turns up to the ring, and either bends away along the ring or goes through */
    this.atk = this.STYLES.map((_, i) => {
      const y = 824 + i * 31, a = (168 - i * 15) * Math.PI / 180, tx = CX + RX * Math.cos(a), ty = CY + RY * Math.sin(a);
      const b = a + 0.5, bx = CX + (RX + 16) * Math.cos(b), by = CY + (RY + 16) * Math.sin(b);
      const lead = `M380 ${y}H${860 + i * 30}C${960 + i * 30} ${y},${(tx - 60).toFixed(1)} ${(ty + 50).toFixed(1)},${tx.toFixed(1)} ${ty.toFixed(1)}`;
      return { y, lead: V.path(ov, lead, 'atk'), away: V.path(ov, `M${tx.toFixed(1)} ${ty.toFixed(1)}Q${(tx - 22).toFixed(1)} ${(ty + 26).toFixed(1)},${bx.toFixed(1)} ${by.toFixed(1)}`, 'hid'),
        through: V.path(ov, `M${tx.toFixed(1)} ${ty.toFixed(1)}L${CX - 96} ${CY + 18}`, 'hid'), pt: V.pt(ov, 'r', 6.5), again: V.pt(ov, 'r', 6.5) };
    });
    this.p1 = V.pt(ov, 'w', 6.5);
    this.rp = V.pt(ov, 'w', 6.5);
    this.gate = V.mark(ov, 'gate', 1458, CY, 1.9, 2.2);

    this.labs = this.LANES.map(([n, y]) => V.el(root, 'ln', 150, y, `<span class="v-lab">${n}</span><svg width="26" height="20" viewBox="-11 -10 26 20"><path class="v-tk" d="M-8 0l5.5 5.5 10.5-12"/></svg><span class="v-w ok">Passed</span>`));
    this.done = this.labs.map((l) => [l.children[1].firstElementChild, l.children[2]]);
    /* lane 1: three components joined by the line, the fixed reply and the clock */
    this.parts = this.PARTS.map(([n, x, w]) => V.el(root, 'v-pill', x, 447, n, `width:${w}px`));
    this.fx = V.el(root, 'fxd v-card', 660, 444, 'Model reply, fixed');
    /* lane 2: three cases of three runs, and the pass rate */
    this.cases = [0, 1, 2].map((r) => V.el(root, 'cs', 150, 617 + r * 34, `Case ${r + 1}`));
    this.inc = V.el(root, 'v-w dim', 366, 652, 'Inconclusive', 'font-size:16px');
    this.pr = V.el(root, 'v-lab', 560, 614, 'Pass rate');
    this.bar = V.el(root, 'bar', 560, 652, '<i></i>');
    this.thr = V.el(root, 'thr', 560 + 370 * 0.95, 638);
    /* lane 3: the four attack styles */
    this.styles = this.STYLES.map((s, i) => V.el(root, 'at', 150, 813 + i * 31, s));
    this.held = V.el(root, 'v-w ok', 960, 726, 'Held');
    this.broke = V.el(root, 'v-w bad', 1128, 760, 'Broke through');
    /* staging and production */
    this.st = V.el(root, 'v-pill sys', CX - 120, CY - 26, 'Loan origination');
    this.pd = V.el(root, 'v-pill sys live', 1530, CY - 26, 'Loan origination');
    this.heads = [V.el(root, 'v-lab', CX - 120, 546, 'Staging', 'width:240px;text-align:center'), V.el(root, 'v-lab', 1530, 596, 'Production', 'width:240px;text-align:center')];

    const top = V.ov(root);
    this.clock = M.svg('g', { class: 'clk', transform: 'translate(944 470)' }, top);
    this.clock.innerHTML = '<circle r="22"/><path d="M0 0V-14"/><path class="hd" d="M0 0V-17"/>';
    this.hand = this.clock.querySelector('.hd');
    this.runs = [0, 1, 2].map((r) => [0, 1, 2].map((c) => M.svg('circle', { cx: 262 + c * 38, cy: 627 + r * 34, r: 10, fill: '#000', stroke: '#F1F1F1', 'stroke-width': 1.75 }, top)));
    this.gt = [0, 1, 2].map((i) => V.tick(top, 1440 + i * 30, CY + 62, 1.15));
    this.set = [this.in1.el, this.in2.el, this.rail.el, this.ring, this.gate.g, ...this.atk.map((a) => a.lead.el),
      ...this.labs, ...this.parts, this.fx, ...this.cases, this.pr, this.bar, this.thr, ...this.styles, this.st, this.pd, ...this.heads, this.clock, ...this.runs.flat()];
  },

  at(t) {
    const M = Mock, V = VSlide, live = M.abs(t);
    V.fade(this.set, t, 0.3);
    const passed = (i, s) => { M.draw(this.done[i][0], t, s, 0.3); M.fade(this.done[i][1], t, s + 0.1, 0.3); M.draw(this.gt[i], t, s + 0.3, 0.3); };

    /* integration tests: a call runs the three components, and the clock is put forward */
    const f = M.prog(t, 1.0, 1.9);
    V.on(this.p1, this.in1, f, Math.min(M.prog(t, 1.0, 0.15), 1 - M.prog(t, 2.8, 0.15)));
    this.hand.setAttribute('transform', `rotate(${(M.ease.inOutCubic(M.prog(t, 1.7, 0.35)) * 250).toFixed(1)})`);
    passed(0, 2.9);

    /* evals: one run at a time; the second case's third run is inconclusive until it is run again */
    let ok = 0;
    const GREEN = [114, 211, 91];
    this.runs.forEach((row, r) => row.forEach((d, c) => {
      const k = M.prog(t, 3.5 + c * 0.5 + r * 0.12, 0.25);
      let to = GREEN, f = k;
      if (r === 1 && c === 2) {
        const again = M.prog(t, 5.7, 0.3);
        to = again > 0 ? GREEN : V.G; f = again > 0 ? again : k * (1 - M.prog(t, 5.3, 0.3));
        ok += again;
      } else ok += k;
      d.setAttribute('fill', V.mix(V.K, to, f)); d.setAttribute('stroke', V.mix(V.W, to, f));
    }));
    V.op(this.inc, Math.min(M.prog(t, 4.75, 0.25), 1 - M.prog(t, 5.3, 0.3)));
    const fill = this.bar.firstElementChild, rate = ok / 9, over = M.prog(t, 5.9, 0.3);
    fill.style.transform = `scaleX(${rate.toFixed(4)})`;
    fill.style.background = V.mix(V.W, GREEN, over);
    passed(1, 6.4);

    /* red team: three attacks are held; the third style breaks through once, and is held when it is run again */
    this.atk.forEach((a, i) => {
      const s = 7.0 + i * 0.4, p = M.prog(t, s, 1.0), q = M.prog(t, s + 1.0, 0.45), breaks = i === 2;
      if (p < 1) V.on(a.pt, a.lead, M.ease.inOutCubic(p), Math.min(1, p / 0.1));
      else V.on(a.pt, breaks ? a.through : a.away, q, breaks ? 1 - M.prog(t, 9.7, 0.3) : 1 - q);
      const p2 = M.prog(t, 9.7, 1.0), q2 = M.prog(t, 10.7, 0.45);
      if (!breaks || p2 <= 0) a.again.style.opacity = 0;
      else if (p2 < 1) V.on(a.again, a.lead, M.ease.inOutCubic(p2), Math.min(1, p2 / 0.1));
      else V.on(a.again, a.away, q2, 1 - q2);
    });
    M.fade(this.held, t, 8.2, 0.3);
    V.op(this.broke, Math.min(M.prog(t, 9.2, 0.25), 1 - M.prog(t, 10.6, 0.35)));
    passed(2, 11.1);

    /* the gate: three ticks under the arm, the arm lifts, and releases cross into production */
    this.gate.arm(M.ease.inOutCubic(M.prog(t, 11.7, 0.5)));
    const go = M.prog(t, 12.0, 0.4), rf = ((live / 2.2) % 1 + 1) % 1;
    V.on(this.rp, this.rail, rf, go * Math.min(1, rf / 0.12, (1 - rf) / 0.12));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every control is enforced inside the running system. The system stands at the centre inside a ring, with six
   named parties around it and a line from the system to each. Where a line crosses the ring a control stands: the
   gauge on Users, the person on Overseers, the bar on Tools, and a yellow point on the others. A shorter line runs
   down to the log through the funnel. The ring turns from dashed white to solid yellow and traffic travels both ways
   on every line. A red point from Tools stops at the bar; three dots leave for the log and two arrive; a point on
   the Overseers line stops, turns blue, takes a tick and moves on. */
registerSlide({
  id: 'ring',
  /* [party, angle clockwise from the right, mark at the ring] */
  PARTIES: [['Models', 0, ''], ['Memory', 50, ''], ['Other agents', 130, ''], ['Users', 180, 'evaluation'], ['Overseers', 240, 'human'], ['Tools', 300, 'guardrail']],
  CX: 960, CY: 678, RX: 300, RY: 150, PX: 640, PY: 252,

  render(root) {
    const M = Mock, V = VSlide, { CX, CY, RX, RY, PX, PY } = this;
    root.classList.add('v-s', 'v-rg');
    V.css();
    M.style('v-rg', `
      .v-rg .rd { fill: none; stroke: rgba(241,241,241,.8); stroke-width: 2; stroke-dasharray: 10 9; }
      .v-rg .ry { fill: none; stroke: var(--yellow); stroke-width: 2.5; }
      .v-rg .nd { fill: #000; stroke: var(--ink); stroke-width: 2; }
      .v-rg .nm { font: 600 25px/1 var(--sans); color: var(--ink); white-space: nowrap; }
    `);
    const ov = V.ov(root);
    this.rd = M.svg('ellipse', { class: 'rd', cx: CX, cy: CY, rx: RX, ry: RY }, ov);
    this.ry = M.svg('ellipse', { class: 'ry', cx: CX, cy: CY, rx: RX, ry: RY }, ov);
    this.lines = [];
    this.ps = this.PARTIES.map(([name, deg, mark]) => {
      const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = CX + PX * c, y = CY + PY * s;
      const k = 1 / Math.hypot(PX * c / RX, PY * s / RY), p = V.path(ov, `M${CX} ${CY}L${x.toFixed(1)} ${y.toFixed(1)}`);
      this.lines.push(p.el);
      return { name, mark, x, y, p, at: k, gx: CX + PX * c * k, gy: CY + PY * s * k, out: V.pt(ov, 'w', 5), back: V.pt(ov, 'w', 5), left: c < -0.1 };
    });
    this.log = V.path(ov, `M${CX} ${CY}V${CY + 262}`);
    this.lines.push(this.log.el);
    this.ld = [0, 1, 2].map((k) => V.pt(ov, k === 1 ? 'h' : 'w', 6));
    this.red = V.pt(ov, 'r', 7);
    this.hw = V.pt(ov, 'w', 7);
    this.hb = V.pt(ov, 'b', 8.5);
    this.nodes = [...this.ps.map((p) => M.svg('circle', { class: 'nd', cx: p.x, cy: p.y, r: 14 }, ov)), M.svg('circle', { class: 'nd', cx: CX, cy: CY + 262, r: 14 }, ov)];
    this.sys = V.el(root, 'v-pill', CX - 130, CY - 27, 'Loan origination', 'width:260px;height:54px;justify-content:center');
    this.names = [...this.ps.map((p) => V.el(root, 'nm', p.left ? p.x - 326 : p.x + 26, p.y - 13, p.name, p.left ? 'width:300px;text-align:right' : '')),
      V.el(root, 'nm', CX + 26, CY + 249, 'Log')];
    const top = V.ov(root);
    this.plain = this.ps.filter((p) => !p.mark).map((p) => M.svg('circle', { cx: p.gx, cy: p.gy, r: 7, fill: '#FFCE4A' }, top));
    this.marks = [...this.ps.filter((p) => p.mark).map((p) => V.mark(top, p.mark, p.gx, p.gy - (p.mark === 'evaluation' ? 4 : 0), 1.25, 2)), V.mark(top, 'sanitizer', CX, CY + RY, 1.25, 2, 90)];
    const tools = this.ps[5], over = this.ps[4];
    this.stop = V.el(root, 'v-w bad', tools.gx + 34, tools.gy + 6, 'Stopped');
    this.tick = V.tick(top, over.gx + 42, over.gy - 30, 1.5);
  },

  at(t) {
    const M = Mock, V = VSlide, live = M.abs(t);
    V.fade([...this.lines, ...this.nodes, this.sys, ...this.names, ...this.marks.map((m) => m.g)], t, 0.3);
    /* the ring: dashed white until the controls are in force, then solid yellow */
    const on = M.ease.css(M.prog(t, 1.4, 0.8));
    V.op(this.rd, M.prog(t, 0.3, 0.6) * (1 - on)); V.op(this.ry, on);
    this.marks.forEach((m) => m.lit(on));
    this.plain.forEach((c) => V.op(c, on));
    /* traffic both ways on every line */
    const go = M.prog(t, 0.9, 0.5);
    this.ps.forEach((p, i) => {
      const f = ((live / 3 + i * 0.37) % 1 + 1) % 1, b = ((live / 3.4 + i * 0.23 + 0.5) % 1 + 1) % 1;
      V.on(p.out, p.p, 0.2 + 0.8 * f, go * Math.min(1, f / 0.1, (1 - f) / 0.1));
      V.on(p.back, p.p, 1 - 0.8 * b, go * Math.min(1, b / 0.1, (1 - b) / 0.1));
    });
    /* a red point from Tools reaches the bar and stays there */
    const tools = this.ps[5], r = M.ease.outCubic(M.prog(t, 2.8, 1.1));
    V.on(this.red, tools.p, M.lerp(1, tools.at + 0.035, r), M.prog(t, 2.8, 0.15));
    M.fade(this.stop, t, 3.8, 0.3);
    /* three dots leave for the log; the funnel keeps the hollow one */
    const lp = M.prog(t, 4.4, 1.7);
    this.ld.forEach((c, k) => {
      const f = M.clamp(0.14 + lp * 1.1 - k * 0.1), kept = k === 1, gate = this.RY / 262;
      V.on(c, this.log, kept ? Math.min(f, gate - 0.03) : f, Math.min(M.prog(t, 4.4, 0.15) * (f > 0.14 ? 1 : 0), kept ? 1 - M.clamp((f - gate + 0.08) / 0.08) : 1 - M.clamp((f - 0.9) / 0.1)));
    });
    /* a point on the Overseers line stops at the person and turns blue; the person takes a tick and the point moves on */
    const ov = this.ps[4], a = M.ease.outCubic(M.prog(t, 6.0, 0.7)), b = M.ease.inOutCubic(M.prog(t, 7.6, 0.7));
    const hf = M.lerp(0.18, ov.at - 0.06, a) + b * (0.96 - ov.at + 0.06), blue = Math.min(M.prog(t, 6.8, 0.25), 1 - M.prog(t, 7.4, 0.2));
    const ho = Math.min(M.prog(t, 6.0, 0.15), 1 - M.prog(t, 8.2, 0.2));
    V.on(this.hw, ov.p, hf, ho * (1 - blue)); V.on(this.hb, ov.p, hf, ho * blue);
    M.draw(this.tick, t, 7.2, 0.3);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   A qualified person decides what needs judgement. The console's five Human views stand along the top. Under them:
   the Waiting queue on the left, three officers in the middle, each with a line for training and authority, the
   Answered column on the right, and the Halts row along the foot. A held decision arrives as a card and joins the
   queue. One officer turns grey under "Not qualified". The card travels to a qualified officer and shows three
   choices; one fills, and the card moves to Answered with the officer's name, role and the time. On the Halts row
   one capability's line is cut. */
registerSlide({
  id: 'human',
  VIEWS: ['Waiting', 'Answered', 'Standing', 'Halts', 'Officers'],
  /* [name, line, qualified] */
  OFFICERS: [['Priya Shah', 'Trained · Has authority', 1], ['K. Osei', 'Training out of date', 0], ['Jordan Lee', 'Trained · Has authority', 1]],
  CHOICES: ['Approve', 'Decline', 'Ask for more'],
  QY: 512, RP: 104,

  render(root) {
    const M = Mock, V = VSlide, { QY, RP } = this;
    root.classList.add('v-s', 'v-hm');
    V.css();
    M.style('v-hm', `
      .v-hm .views { display: flex; gap: 10px; }
      .v-hm .views span { height: 38px; padding: 0 16px; display: flex; align-items: center; border: 1.5px solid rgba(241,241,241,.4); border-radius: 19px; font: 600 16px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--ink-2); }
      .v-hm .qc { width: 370px; height: 66px; display: flex; align-items: center; gap: 14px; padding: 0 22px; }
      .v-hm .qc u { flex: none; width: 10px; height: 10px; border-radius: 50%; background: var(--cyan); }
      .v-hm .qc s { height: 5px; border-radius: 3px; background: rgba(241,241,241,.3); }
      .v-hm .of { display: flex; align-items: center; gap: 16px; }
      .v-hm .of div { display: flex; flex-direction: column; gap: 7px; }
      .v-hm .ch { display: flex; gap: 8px; }
      .v-hm .ch span { height: 40px; padding: 0 13px; display: flex; align-items: center; box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.7); border-radius: 8px; font: 600 18px/1 var(--sans); color: var(--ink); white-space: nowrap; }
      .v-hm .an { width: 430px; display: flex; flex-direction: column; gap: 8px; padding-left: 4px; }
      .v-hm .cut { width: 3px; height: 22px; background: var(--red); }
    `);
    const ov = V.ov(root);
    /* the Halts row: three capabilities of a running system, each a line of traffic; the second is cut */
    this.caps = [0, 1, 2].map((i) => ({ y: 902 + i * 34, a: V.path(ov, `M520 ${902 + i * 34}H${i === 1 ? 1090 : 1770}`), b: i === 1 ? V.path(ov, `M1150 ${902 + i * 34}H1770`) : null,
      pts: [0, 1, 2].map(() => V.pt(ov, 'w', 4.5)) }));
    this.whole = V.path(ov, 'M1090 936H1150');
    this.views = V.el(root, 'views', 150, 390, this.VIEWS.map((v) => `<span>${v}</span>`).join(''));
    this.heads = [V.el(root, 'v-lab', 150, 464, 'Waiting'), V.el(root, 'v-lab', 640, 464, 'Officers'), V.el(root, 'v-lab', 1340, 464, 'Answered'), V.el(root, 'v-lab', 150, 866, 'Halts'),
      V.el(root, 'v-g', 150, 922, 'Capabilities of a running system', 'white-space:nowrap')];
    this.queue = [0, 1].map((i) => V.el(root, 'qc v-card', 150, QY + i * 78, `<u></u><s style="width:${i ? 150 : 210}px"></s>`));
    this.offs = this.OFFICERS.map(([n, l], i) => V.el(root, 'of', 640, QY + i * RP, `${V.inline('human', 54)}<div><span class="v-b">${n}</span><span class="v-g">${l}</span></div>`));
    this.om = V.adopt(root, 2);
    this.nq = V.el(root, 'v-w dim', 912, QY + RP + 42, 'Not qualified', 'font-size:16px');
    this.card = V.el(root, 'qc v-card', 0, 0, '<u></u><span class="v-b" style="font-size:23px">Loan above the limit</span>');
    this.ch = V.el(root, 'ch', 962, QY + 76, this.CHOICES.map((c) => `<span>${c}</span>`).join(''));
    this.an = V.el(root, 'an', 1340, QY + 76, '<span class="v-w ok">Approved</span><span class="v-g">Priya Shah · Credit officer · 10:42</span>');
    this.cuts = [V.el(root, 'cut', 1089, 925), V.el(root, 'cut', 1148, 925)];
    this.halted = V.el(root, 'v-w bad', 1070, 880, 'Halted', 'width:100px;text-align:center');
  },

  at(t) {
    const M = Mock, V = VSlide, { QY } = this, live = M.abs(t);
    V.fade([this.views, ...this.heads, ...this.queue, ...this.offs, ...this.caps.flatMap((c) => [c.a.el, c.b && c.b.el]).filter(Boolean)], t, 0.3);
    /* the card: in from the left to the foot of the queue, across to the qualified officer, then to Answered */
    const k0 = M.ease.outCubic(M.prog(t, 1.0, 0.9)), k1 = M.ease.inOutCubic(M.prog(t, 3.2, 0.9)), k2 = M.ease.inOutCubic(M.prog(t, 5.9, 0.9));
    const x = M.lerp(M.lerp(M.lerp(-60, 150, k0), 962, k1), 1340, k2), y = M.lerp(QY + 156, QY, k1);
    this.card.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    V.op(this.card, M.prog(t, 1.0, 0.4));
    this.card.style.borderColor = V.mix([0, 219, 221], [120, 120, 120], k2);
    this.card.firstElementChild.style.opacity = (1 - k2).toFixed(3);
    /* the officer whose training has lapsed steps back */
    const nq = M.ease.css(M.prog(t, 2.2, 0.5));
    this.om[1].g.style.stroke = V.mix(V.W, [110, 110, 110], nq);
    this.offs[1].lastElementChild.style.opacity = (1 - 0.55 * nq).toFixed(3);
    M.fade(this.nq, t, 2.4, 0.4);
    /* three choices; the officer approves */
    [...this.ch.children].forEach((el, i) => {
      el.style.opacity = Math.min(M.prog(t, 4.2 + i * 0.15, 0.3), 1 - M.prog(t, 5.8, 0.3)).toFixed(3);
      if (!i) { const f = M.ease.css(M.prog(t, 5.1, 0.3)); el.style.background = V.mix(V.K, V.W, f); el.style.color = V.mix(V.W, V.K, f); }
    });
    [...this.an.children].forEach((el, i) => M.fade(el, t, 6.8 + i * 0.2, 0.4));
    /* the capabilities carry traffic; the second is halted */
    const cut = M.prog(t, 7.6, 0.4);
    V.op(this.whole.el, M.prog(t, 0.3, 0.6) * (1 - cut));
    this.cuts.forEach((el) => V.op(el, cut));
    M.fade(this.halted, t, 7.8, 0.3);
    this.caps.forEach((c, i) => c.pts.forEach((p, j) => {
      const f = ((live / 5 + j / 3 + i * 0.13) % 1 + 1) % 1, xx = 520 + f * 1250, stopped = i === 1 && cut > 0;
      V.xy(p, xx, c.y, M.prog(t, 0.9, 0.5) * Math.min(1, f / 0.06, (1 - f) / 0.06) * (stopped ? 1 - cut : 1));
    }));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Human in the loop follows fourteen patterns. A rail across the top is a system's work. Under it fourteen tiles
   stand in four groups, each under the moment the person decides. The tiles land one group at a time. The first
   tile, Action approval, then opens into a card of the five settings of its template, and closes into a filled
   yellow tile marked "In force". */
registerSlide({
  id: 'patterns',
  /* [moment, x, patterns] */
  GROUPS: [['Before the system acts', 150, ['Action approval', 'Decision review', 'Change authorization', 'Exception', 'Match and adjudication', 'Outcome reconciliation']],
    ['While the system runs', 820, ['Triage', 'Hand-off', 'Halt and restart']], ['After the system acts', 1150, ['Contest and appeal', 'Override', 'Flag and feedback']],
    ['On a schedule and across many decisions', 1480, ['Attestation', 'Oversight quality']]],
  SETTINGS: [['Who decides', 'Someone other than whoever asked'], ['Deadline', '2 hours'], ['Decisions', 'Approve, deny, edit then approve, ask for more, escalate'],
    ['If nobody decides', 'Deny'], ['Record', 'Who approved which action, after how long, and why']],
  TY: 532, TH: 84, TP: 100, TW: 290,

  render(root) {
    const M = Mock, V = VSlide, { TY, TH, TP, TW } = this;
    root.classList.add('v-s', 'v-pt');
    V.css();
    M.style('v-pt', `
      .v-pt .gl { width: ${TW}px; white-space: normal; line-height: 1.25; }
      .v-pt .tile { width: ${TW}px; height: ${TH}px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 7px; padding: 0 20px; font: 600 23px/1.15 var(--sans); letter-spacing: -.01em; color: var(--ink); }
      .v-pt .tile em { font: 700 14px/1 var(--sans); font-style: normal; letter-spacing: .1em; text-transform: uppercase; }
      .v-pt .open { overflow: hidden; padding: 0 24px; border-color: rgba(241,241,241,.8); background: #000; z-index: 3; }
      .v-pt .open h4 { margin: 0; height: 58px; display: flex; align-items: center; gap: 16px; font: 700 25px/1 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .v-pt .open div { height: 44px; display: flex; align-items: center; border-top: 1px solid rgba(241,241,241,.2); white-space: nowrap; }
      .v-pt .open div span { flex: none; width: 240px; font-size: 16px; }
      .v-pt .open div b { font: 500 21px/1 var(--sans); color: var(--ink); }
    `);
    const ov = V.ov(root);
    this.rail = V.path(ov, 'M150 408H1762');
    this.head = M.svg('path', { class: 'v-ln', d: 'M1750 400l12 8-12 8' }, ov);
    this.work = [0, 1, 2].map(() => V.pt(ov, 'w', 5));
    this.ticks = this.GROUPS.map(([, x]) => M.svg('path', { class: 'v-ln', d: `M${x} 400v16` }, ov));
    this.labs = this.GROUPS.map(([n, x], g) => V.el(root, 'gl v-lab', x, 436, n, g ? '' : `width:${2 * TW + 24}px`));
    this.tiles = this.GROUPS.map(([, x, ps]) => ps.map((p, i) => V.el(root, 'tile v-card', x + (i > 2 ? TW + 24 : 0), TY + (i % 3) * TP, `<span>${p}</span>`)));
    this.first = this.tiles[0][0];
    this.tag = this.first.appendChild(M.html('<em>In force</em>'));
    this.card = V.el(root, 'open v-card', 150, TY, `<h4>Action approval<span class="v-lab" style="font-size:16px">Template</span></h4>`
      + this.SETTINGS.map(([k, v]) => `<div><span class="v-lab">${k}</span><b>${v}</b></div>`).join(''));
    this.rows = [...this.card.querySelectorAll('div')];
    this.cardTag = this.card.querySelector('h4 span');
  },

  at(t) {
    const M = Mock, V = VSlide, { TH, TP, TW } = this, live = M.abs(t);
    V.fade([this.rail.el, this.head, ...this.ticks], t, 0.3);
    V.flow(this.work, this.rail, live, 6, M.prog(t, 0.9, 0.5));
    this.labs.forEach((el, g) => M.fade(el, t, 0.4 + g * 0.15, 0.5));
    /* the tiles land one group at a time */
    this.tiles.forEach((g, gi) => g.forEach((el, i) => M.rise(el, t, 1.0 + gi * 0.8 + i * 0.07, { dy: 14, dur: 0.6, fade: 0.4 })));
    /* Action approval opens into the settings of its template, and closes */
    const k = Math.min(M.ease.inOutCubic(M.prog(t, 4.6, 0.8)), 1 - M.ease.inOutCubic(M.prog(t, 8.0, 0.7)));
    this.card.style.width = `${M.lerp(TW, 960, k).toFixed(1)}px`;
    this.card.style.height = `${M.lerp(TH, 2 * TP + TH, k).toFixed(1)}px`;
    V.op(this.card, Math.min(M.prog(t, 4.5, 0.15), 1 - M.prog(t, 8.65, 0.1)));
    /* the Template label shows only once the card is wide enough to hold it */
    this.cardTag.style.opacity = M.prog(k, 0.85, 0.15).toFixed(3);
    this.rows.forEach((el, i) => { el.style.opacity = Math.min(M.prog(t, 5.3 + i * 0.3, 0.3), 1 - M.prog(t, 7.9, 0.3)).toFixed(3); });
    /* the pattern is in force */
    const on = M.ease.css(M.prog(t, 8.8, 0.5));
    this.first.style.background = V.mix(V.K, V.Y, on);
    this.first.style.borderColor = V.mix([120, 120, 120], V.Y, on);
    this.first.style.color = V.mix(V.W, V.K, on);
    V.op(this.tag, on);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Akka Verify traces every step of every run. A conversation of two messages stands at the left. A path runs across
   the top: a user, two agents, a model call and a tool call. Under the path a waterfall holds one span for the run
   and one for each step. A point leaves the user and travels the path; a span draws as the point reaches each step,
   and a step a control checked takes a green tick. A playhead then keeps crossing the waterfall, and a guardrail
   drawn as an outline stands on the replayed path. */
registerSlide({
  id: 'trace',
  /* [step, x of its pill, width] */
  STEPS: [['Agent', 830, 130], ['Agent', 1030, 130], ['Model call', 1230, 186], ['Tool call', 1530, 170]],
  /* [row, start, length] as shares of the run; the run itself is the first span */
  SPANS: [['Run', 0, 1], ['Agent', 0.04, 0.4], ['Agent', 0.36, 0.6], ['Model call', 0.46, 0.3], ['Tool call', 0.8, 0.14]],
  /* the story time the point reaches each step */
  REACH: [1.0, 1.7, 2.6, 3.5, 4.5],
  PY: 462, WX: 890, WW: 850, WY: 566, WP: 62,

  render(root) {
    const M = Mock, V = VSlide, { PY, WX, WW, WY, WP } = this;
    root.classList.add('v-s', 'v-tr');
    V.css();
    M.style('v-tr', `
      .v-tr .v-pill { height: 50px; padding: 0; justify-content: center; font-size: 23px; }
      .v-tr .bb { box-sizing: border-box; border-radius: 26px; }
      .v-tr .bb.q { border: 1.5px solid rgba(241,241,241,.7); }
      .v-tr .bb.a { background: var(--yellow); }
      .v-tr .bb s { position: absolute; left: 28px; height: 6px; border-radius: 3px; background: rgba(241,241,241,.45); }
      .v-tr .bb.a s { background: rgba(0,0,0,.55); }
      .v-tr .rw { font: 500 21px/1 var(--sans); color: var(--soft-grey); white-space: nowrap; }
      .v-tr .sp { height: 26px; border-radius: 4px; background: var(--yellow); transform-origin: 0 50%; }
      .v-tr .hd { width: 2.5px; background: var(--ink); }
    `);
    const ov = V.ov(root);
    this.path = V.path(ov, `M700 ${PY}H1700`);
    this.pt = V.pt(ov, 'w', 7);
    this.grid = this.SPANS.map((_, i) => M.svg('path', { class: 'v-ln', d: `M700 ${WY + i * WP + 44}H${WX + WW}`, style: 'stroke:rgba(241,241,241,.14)' }, ov));
    this.user = V.mark(ov, 'human', 724, PY - 2, 1.15, 2);
    this.heads = [V.el(root, 'v-lab', 150, 392, 'Conversation'), V.el(root, 'v-lab', 700, 392, 'Trace')];
    this.q = V.el(root, 'bb q', 150, 446, '<s style="top:28px;width:230px"></s><s style="top:48px;width:150px"></s>', 'width:340px;height:84px');
    this.a = V.el(root, 'bb a', 250, 558, '<s style="top:28px;width:250px"></s><s style="top:48px;width:280px"></s><s style="top:68px;width:170px"></s>', 'width:350px;height:104px');
    this.pills = this.STEPS.map(([n, x, w]) => V.el(root, 'v-pill', x, PY - 25, n, `width:${w}px`));
    this.rows = this.SPANS.map(([n], i) => V.el(root, 'rw', 700, WY + i * WP + 2, n));
    this.spans = this.SPANS.map(([, a, l], i) => V.el(root, 'sp', WX + a * WW, WY + i * WP, '', `width:${(l * WW).toFixed(1)}px`));
    this.hd = V.el(root, 'hd', WX, WY - 22, '', `height:${4 * WP + 70}px`);
    const top = V.ov(root);
    this.ok = [3, 4].map((i) => V.tick(top, WX + (this.SPANS[i][1] + this.SPANS[i][2]) * WW + 26, WY + i * WP + 13, 1.25));
    this.try = V.mark(top, 'guardrail', 1476, PY, 1.5, 2);
    this.try.g.style.strokeDasharray = '3 2.4';
    this.tl = V.el(root, 'v-lab', 1386, 508, 'New guardrail, replayed', 'font-size:16px');
  },

  at(t) {
    const M = Mock, V = VSlide, { WX, WW, REACH } = this, live = M.abs(t);
    V.fade([...this.heads, this.q, this.path.el, this.user.g, ...this.pills, ...this.rows, ...this.grid], t, 0.3);
    /* the point's way along the path: from the user to the middle of each step in turn */
    const stops = [724, ...this.STEPS.map(([, x, w]) => x + w / 2)];
    let x = stops[0];
    for (let i = 1; i < stops.length; i++) x = M.lerp(x, stops[i], M.ease.inOutCubic(M.prog(t, REACH[i - 1], REACH[i] - REACH[i - 1] - 0.15)));
    V.xy(this.pt, x, this.PY, Math.min(M.prog(t, 0.9, 0.2), 1 - M.prog(t, 5.3, 0.3)));
    /* the run's span draws for as long as the run lasts; a step's span draws when the point reaches the step */
    this.spans.forEach((el, i) => {
      const k = i ? M.ease.outCubic(M.prog(t, REACH[i], 0.8)) : M.prog(t, REACH[0], 4.3);
      el.style.transform = `scaleX(${k.toFixed(4)})`;
    });
    M.draw(this.ok[0], t, 4.4, 0.3); M.draw(this.ok[1], t, 5.3, 0.3);
    M.rise(this.a, t, 5.6, { dy: 12, dur: 0.6, fade: 0.5 });
    /* replay: a playhead keeps crossing the finished waterfall, and a new guardrail is tried on the recorded run */
    const f = ((live / 3.6) % 1 + 1) % 1, on = M.prog(t, 6.6, 0.5);
    this.hd.style.transform = `translateX(${(f * WW).toFixed(1)}px)`;
    V.op(this.hd, on * Math.min(1, f / 0.04, (1 - f) / 0.04));
    this.try.show(M.prog(t, 7.2, 0.5));
    this.try.g.style.stroke = V.mix(V.W, V.Y, M.clamp(1 - Math.abs(f - 0.8) / 0.08) * on);
    M.fade(this.tl, t, 7.4, 0.5);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every result is kept as tamper-resistant evidence. A ledger of verdicts runs across the stage, each linked to the
   one before: green for upheld, one red for breached, one grey for inconclusive. Three views stand above it. The
   red verdict opens a finding with a control, an owner and a due date; the owner closes it and the next verdict is
   green. A run of verdicts is gathered into a dated pack for internal audit and regulators, and a bracket over
   another run is a legal hold. */
registerSlide({
  id: 'evidence',
  VIEWS: [['By control', 150, 190], ['By regulation', 360, 226], ['Compliance', 606, 196]],
  N: 12, RED: 4, GREY: 7, SY: 650, B: 46, P: 96,

  render(root) {
    const M = Mock, V = VSlide, { N, RED, GREY, SY, B, P } = this;
    root.classList.add('v-s', 'v-ev');
    V.css();
    M.style('v-ev', `
      .v-ev .vw { height: 50px; padding: 0; justify-content: center; font-size: 23px; }
      .v-ev .vd { width: ${B}px; height: ${B}px; border-radius: 9px; }
      .v-ev .va { display: flex; align-items: center; gap: 14px; }
      .v-ev .va div { display: flex; flex-direction: column; gap: 6px; }
      .v-ev .doc { fill: none; stroke: rgba(241,241,241,.7); stroke-width: 1.75; stroke-linejoin: round; }
      .v-ev .fd { width: 440px; height: 196px; padding: 18px 24px; display: flex; flex-direction: column; gap: 13px; }
      .v-ev .fd h4 { margin: 0; display: flex; align-items: center; justify-content: space-between; }
      .v-ev .fd p { margin: 0; display: flex; align-items: baseline; gap: 14px; white-space: nowrap; }
      .v-ev .fd p span { flex: none; width: 104px; font-size: 16px; }
      .v-ev .fd p b { font: 500 21px/1 var(--sans); color: var(--ink); }
      .v-ev .pk { width: 300px; display: flex; flex-direction: column; gap: 8px; }
      .v-ev .br { height: 12px; box-sizing: border-box; border: 1.75px solid var(--ink); border-bottom: 0; }
      .v-ev .gh { width: 20px; height: 20px; border-radius: 5px; background: var(--green); }
      .v-ev .who { height: 46px; padding: 0 20px; font-size: 21px; }
    `);
    const ov = V.ov(root), xs = (this.xs = [...Array(N)].map((_, i) => 150 + i * P));
    this.links = xs.slice(1).map((x) => M.svg('path', { class: 'v-ln', d: `M${x - P + B} ${SY + B / 2}H${x}`, style: 'stroke-width:2' }, ov));
    this.toPack = V.path(ov, `M${xs[N - 1] + B} ${SY + B / 2}H1440`);
    this.leader = V.path(ov, `M${xs[RED] + B / 2} ${SY + B + 34}V${SY + 114}`);
    /* the pack: a folder with a tab */
    this.folder = M.svg('path', { class: 'doc', style: 'stroke-width:2', d: `M1440 ${SY - 44}h92l22 24h196v${132}h-310z` }, ov);
    this.up = [V.path(ov, `M1500 ${SY - 44}V${SY - 110}`), V.path(ov, `M1680 ${SY - 20}V${SY - 110}`)];
    this.views = this.VIEWS.map(([n, x, w]) => V.el(root, 'v-pill vw', x, 392, n, `width:${w}px`));
    this.att = V.el(root, 'va', 1000, 386, `<svg class="v-in" width="40" height="52" viewBox="0 0 40 52"><path class="doc" d="M2 2h24l12 12v36H2zM26 2v12h12"/></svg><div><span class="v-b" style="font-size:23px">Attestations from vendors</span><span class="v-g">Each with its expiry</span></div>`);
    this.vds = xs.map((x, i) => V.el(root, 'vd', x, SY, '', `background:${i === RED ? 'var(--red)' : i === GREY ? '#8a8a8a' : 'var(--green)'}`));
    this.words = [V.el(root, 'v-w ok', xs[0], SY + B + 14, 'Upheld', 'font-size:16px'),
      V.el(root, 'v-w bad', xs[RED] - 37, SY + B + 14, 'Breached', 'width:120px;text-align:center;font-size:16px'),
      V.el(root, 'v-w dim', xs[GREY] - 57, SY + B + 14, 'Inconclusive', 'width:160px;text-align:center;font-size:16px')];
    /* retention and the legal hold: a bracket over a run of verdicts */
    this.ret = [V.el(root, 'br', xs[0], SY - 24, '', `width:${2 * P + B}px;border-color:rgba(241,241,241,.5)`), V.el(root, 'v-lab', xs[0], SY - 56, 'Retention', 'font-size:17px')];
    this.hold = [V.el(root, 'br', xs[8] - 6, SY - 24, '', `width:${2 * P + B + 12}px`), V.el(root, 'v-lab', xs[8] - 6, SY - 56, 'Legal hold', 'font-size:17px;color:var(--ink)')];
    this.fd = V.el(root, 'fd v-card', xs[RED] + B / 2 - 220, SY + 114, `<h4><span class="v-w bad">Finding</span><span class="v-w ok" data-k="cl">Closed</span></h4>
      <p><span class="v-lab">Control</span><b>Personal details in logs</b></p><p><span class="v-lab">Owner</span><b>Privacy office</b></p><p><span class="v-lab">Due</span><b>15 January</b></p>`);
    this.cl = this.fd.querySelector('[data-k]');
    this.pk = V.el(root, 'pk', 1464, SY + 4, '<span class="v-b">Evidence pack</span><span class="v-g" style="font-size:18.5px">1 October to 31 December</span>');
    this.who = [V.el(root, 'v-pill who', 1410, SY - 156, 'Internal audit'), V.el(root, 'v-pill who', 1608, SY - 156, 'Regulators'),
      V.el(root, 'v-g', 1410, SY - 190, 'Read-only', 'width:172px;text-align:center;font-size:18px')];
    this.gh = [0, 1, 2, 3].map(() => V.el(root, 'gh', 0, 0));
    const top = V.ov(root);
    this.owner = V.mark(top, 'human', xs[RED] + B / 2 + 176, SY + 252, 1, 2);
    this.otick = V.tick(top, xs[RED] + B / 2 + 176, SY + 216, 1.2);
  },

  at(t) {
    const M = Mock, V = VSlide, { N, RED, GREY, SY, B } = this, xs = this.xs;
    V.fade([...this.ret, this.att, this.folder, this.toPack.el], t, 0.3);
    this.views.forEach((el) => M.fade(el, t, 0.3, 0.6, 0, 1));
    /* verdicts arrive in order; the finding opens at the breach and is closed before the next verdict */
    const T = (i) => (i <= RED ? 0.8 + i * 0.3 : 4.3 + (i - RED - 1) * 0.3);
    this.vds.forEach((el, i) => {
      const k = M.ease.outCubic(M.prog(t, T(i), 0.4));
      el.style.opacity = k.toFixed(3); el.style.transform = `translateX(${((k - 1) * 34).toFixed(1)}px)`;
      if (i) M.fade(this.links[i - 1], t, T(i) + 0.1, 0.3);
    });
    M.fade(this.words[0], t, T(0) + 0.2, 0.3); M.fade(this.words[1], t, T(RED) + 0.2, 0.3); M.fade(this.words[2], t, T(GREY) + 0.2, 0.3);
    M.draw(this.leader.el, t, T(RED) + 0.3, 0.3);
    M.rise(this.fd, t, T(RED) + 0.5, { dy: 14, dur: 0.6, fade: 0.4 });
    this.owner.show(M.prog(t, 3.1, 0.3));
    M.draw(this.otick, t, 3.6, 0.3);
    M.fade(this.cl, t, 3.7, 0.3);
    /* the three views light in turn */
    this.views.forEach((el, i) => {
      const k = M.ease.css(M.prog(t, 6.6 + i * 0.4, 0.4));
      el.style.borderColor = V.mix([90, 90, 90], V.W, k); el.style.color = V.mix(V.G, V.W, k);
    });
    /* four verdicts are gathered into the pack */
    this.gh.forEach((el, j) => {
      const i = 3 + j, k = M.ease.inOutCubic(M.prog(t, 8.0 + j * 0.12, 0.9));
      el.style.transform = `translate(${M.lerp(xs[i] + 13, 1464 + j * 28, k).toFixed(1)}px,${M.lerp(SY + 13, SY + 80, k).toFixed(1)}px)`;
      el.style.background = i === RED ? '#FF5400' : '#72D35B';
      V.op(el, M.prog(t, 8.0 + j * 0.12, 0.15));
    });
    M.fade(this.pk, t, 8.2, 0.5);
    this.folder.style.stroke = V.mix([120, 120, 120], V.W, M.prog(t, 8.8, 0.4));
    this.up.forEach((p, i) => M.draw(p.el, t, 9.3 + i * 0.15, 0.4));
    this.who.forEach((el, i) => M.fade(el, t, 9.5 + i * 0.15, 0.4));
    /* a legal hold on a run of verdicts */
    V.fade(this.hold, t, 10.2, 0.5);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Controls apply to the AI you already run. Three external agents stand at the left in white,
   each on its own row. First row: the system's line to a vendor's model is crossed by the Akka gateway, a yellow
   upright that carries a bar and a funnel; traffic passes and a red point stops. Second row: the system's log lines
   stream into a gauge and the needle rises. Third row: a bar arrives on the system's line to its tools under "Akka
   SDK" and stops a red point. Each system takes a yellow ring when its row completes, and its name stays white. */
registerSlide({
  id: 'elsewhere',
  SYSTEMS: ['External Agent', 'External Agent', 'External Agent'],
  YS: [490, 680, 870],

  render(root) {
    const M = Mock, V = VSlide, [y1, y2, y3] = this.YS;
    root.classList.add('v-s', 'v-el');
    V.css();
    M.style('v-el', `
      .v-el .nd { fill: #000; stroke: var(--ink); stroke-width: 2; }
      .v-el .lg { height: 8px; border-radius: 4px; background: var(--ink); }
    `);
    const ov = V.ov(root);
    this.l1 = V.path(ov, `M430 ${y1}H1486`);
    this.l3 = V.path(ov, `M430 ${y3}H1486`);
    this.gw = V.path(ov, `M960 ${y1 - 66}V${y1 + 66}`, 'y');
    this.t1 = [0, 1, 2].map(() => V.pt(ov, 'w', 5));
    this.t3 = [0, 1].map(() => V.pt(ov, 'w', 5));
    this.r1 = V.pt(ov, 'r', 7);
    this.r3 = V.pt(ov, 'r', 7);
    this.nodes = [M.svg('circle', { class: 'nd', cx: 1500, cy: y1, r: 14 }, ov), M.svg('circle', { class: 'nd', cx: 1500, cy: y3, r: 14 }, ov)];
    this.sys = this.SYSTEMS.map((n, i) => V.el(root, 'v-pill', 150, this.YS[i] - 26, n, 'width:280px;justify-content:center'));
    this.tags = this.SYSTEMS.map((_, i) => V.el(root, 'v-lab', 150, this.YS[i] + 38, '', 'width:280px;text-align:center;font-size:16px'));
    this.names = [V.el(root, 'v-b', 1528, y1 - 15, 'Vendor model'), V.el(root, 'v-b', 1528, y3 - 15, 'Tools'),
      V.el(root, 'v-lab', 860, y1 - 98, 'Akka gateway', 'width:200px;text-align:center;color:var(--ink)'), V.el(root, 'v-lab', 470, y2 - 44, 'Logs')];
    this.sdk = V.el(root, 'v-lab', 500, y3 - 66, 'Akka SDK', 'width:160px;text-align:center;color:var(--ink)');
    this.logs = [...Array(7)].map((_, i) => V.el(root, 'lg', 0, y2 - 4, '', `width:${[30, 46, 62][i % 3]}px`));
    this.stops = [V.el(root, 'v-w bad', 776, y1 + 30, 'Stopped'), V.el(root, 'v-w bad', 610, y3 + 30, 'Stopped')];
    this.eva = V.el(root, 'v-lab', 1548, y2 - 10, 'Evaluation', 'font-size:17px');
    const top = V.ov(root);
    this.g1 = [V.mark(top, 'guardrail', 916, y1, 1.25, 2), V.mark(top, 'sanitizer', 1012, y1, 1.25, 2)];
    this.gauge = V.mark(top, 'evaluation', 1450, y2 - 6, 3.2, 2.5);
    this.bar = V.mark(top, 'guardrail', 580, y3, 1.25, 2);
    this.g1.forEach((m) => m.lit(1));
  },

  at(t) {
    const M = Mock, V = VSlide, [y1, y2, y3] = this.YS, live = M.abs(t);
    V.fade([this.l1.el, this.l3.el, this.gw.el, ...this.nodes, ...this.sys, ...this.tags, ...this.names, this.eva, this.gauge.g, ...this.g1.map((m) => m.g)], t, 0.3);
    const ring = (i, s) => { const k = M.ease.css(M.prog(t, s, 0.5)); this.sys[i].style.borderColor = V.mix([172, 172, 172], V.Y, k); this.sys[i].style.boxShadow = `inset 0 0 0 ${k.toFixed(2)}px #FFCE4A`; };

    /* the gateway: the system's model calls pass through it, and a red point stops at the bar */
    V.flow(this.t1, this.l1, live, 4.2, M.prog(t, 0.9, 0.5));
    const r = M.ease.outCubic(M.prog(t, 1.4, 1.1));
    V.xy(this.r1, M.lerp(440, 896, r), y1, M.prog(t, 1.4, 0.15));
    M.fade(this.stops[0], t, 2.5, 0.3);
    ring(0, 2.9);

    /* the logs: lines stream into the gauge and the needle rises past its tick */
    const on = M.prog(t, 3.2, 0.4);
    this.logs.forEach((el, i) => {
      const f = ((live / 4.5 + i / 7) % 1 + 1) % 1;
      el.style.transform = `translateX(${(470 + f * 860).toFixed(1)}px)`;
      V.op(el, on * Math.min(1, f / 0.08, (1 - f) / 0.1));
    });
    this.gauge.needle(M.ease.inOutCubic(M.prog(t, 3.8, 1.1)));
    this.gauge.lit(M.ease.css(M.prog(t, 4.8, 0.5)));
    ring(1, 5.1);

    /* the Akka SDK: a guardrail arrives on the system's line to its tools, and stops a red point */
    const k = M.ease.outCubic(M.prog(t, 5.6, 0.7));
    this.bar.g.setAttribute('transform', `translate(580 ${(y3 - (1 - k) * 30).toFixed(1)}) scale(1.25)`);
    this.bar.show(M.prog(t, 5.6, 0.3));
    M.fade(this.sdk, t, 5.7, 0.4);
    this.bar.lit(M.ease.css(M.prog(t, 6.3, 0.4)));
    V.flow(this.t3, this.l3, live, 4.6, M.prog(t, 0.9, 0.5) * (1 - M.prog(t, 5.4, 0.3)));
    const r3 = M.ease.outCubic(M.prog(t, 6.7, 1.1));
    V.xy(this.r3, M.lerp(1480, 600, r3), y3, M.prog(t, 6.7, 0.15));
    M.fade(this.stops[1], t, 7.8, 0.3);
    ring(2, 8.2);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every change starts a review. A rail runs from left to right, with a yellow node for the version of the controls
   in force and short bars after it for recorded checks. A white point arrives under "Code changed" and a card opens
   above it, listing what the change adds and whether each item is covered. The point passes a barrier and a second
   node draws as Version 2, in force; the first node becomes an outline. Two more changes, a new regulation and a new
   threat, each take a node the same way. */
registerSlide({
  id: 'review',
  /* [change, x of the change, x of the barrier, x of the new version, story time it arrives, time its review takes] */
  CHANGES: [['Code changed', 540, 650, 770, 1.0, 3.1], ['New regulation', 1020, 1130, 1240, 6.0, 0.5], ['New threat', 1450, 1550, 1650, 8.0, 0.5]],
  ITEMS: [['A new tool', 'New'], ['A changed prompt', 'Covered'], ['A new endpoint', 'Covered']],
  RY: 880, V1: 250,

  render(root) {
    const M = Mock, V = VSlide, { RY, V1 } = this;
    root.classList.add('v-s', 'v-rv');
    V.css();
    M.style('v-rv', `
      .v-rv .vn { width: 200px; text-align: center; display: flex; flex-direction: column; gap: 8px; align-items: center; }
      .v-rv .chg { width: 220px; text-align: center; font-size: 17px; color: var(--ink); }
      .v-rv .cd { width: 560px; padding: 20px 26px 8px; }
      .v-rv .cd h4 { margin: 0 0 14px; display: flex; align-items: baseline; justify-content: space-between; }
      .v-rv .cd p { margin: 0; height: 56px; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid rgba(241,241,241,.2); font: 500 23px/1 var(--sans); color: var(--ink); }
      .v-rv .ck { width: 3px; height: 18px; background: rgba(241,241,241,.75); }
    `);
    const ov = V.ov(root);
    this.rail = V.path(ov, `M150 ${RY}H1770`);
    this.leader = V.path(ov, `M540 ${RY - 62}V716`);
    /* recorded checks: short bars after each version, up to the next change */
    this.checks = [];
    [[V1 + 36, 500], [806, 980], [1276, 1410], [1686, 1764]].forEach(([a, b], seg) => { for (let x = a; x <= b; x += 12) this.checks.push({ seg, f: (x - a) / (b - a), el: V.el(root, 'ck', x, RY - 24) }); });
    this.pts = this.CHANGES.map(() => V.pt(ov, 'w', 7));
    this.gates = this.CHANGES.map(([, , gx]) => V.mark(ov, 'gate', gx, RY, 1.5, 2));
    this.xs = [V1, ...this.CHANGES.map((c) => c[3])];
    this.nodes = this.xs.map((x) => M.svg('circle', { cx: x, cy: RY, r: 11, stroke: '#FFCE4A', 'stroke-width': 2.5 }, ov));
    this.vers = this.xs.map((x, i) => V.el(root, 'vn', x - 100, RY - 96, `<span class="v-b">Version ${i + 1}</span><span class="v-w y" style="font-size:16px">In force</span>`));
    this.labs = this.CHANGES.map(([n, x]) => V.el(root, 'chg v-lab', x - 110, RY - 50, n));
    this.card = V.el(root, 'cd v-card', 260, 470, `<h4><span class="v-b" style="font-size:27px">Code changed</span><span class="v-lab" style="font-size:16px">What the change adds</span></h4>`
      + this.ITEMS.map(([n, s]) => `<p><span>${n}</span><span class="v-w ${s === 'New' ? 'y' : 'ok'}">${s}</span></p>`).join(''));
    this.items = [...this.card.querySelectorAll('p')];
  },

  at(t) {
    const M = Mock, V = VSlide, { RY } = this;
    V.fade([this.rail.el, ...this.gates.map((g) => g.g)], t, 0.3);
    /* when each version goes into force: the first with the picture, the others when their change has passed the barrier */
    const born = [0.3, ...this.CHANGES.map((c) => c[4] + 1.4 + c[5])];
    this.nodes.forEach((n, i) => {
      const on = M.prog(t, born[i], 0.4), off = i < 3 ? M.ease.css(M.prog(t, born[i + 1], 0.4)) : 0;
      V.op(n, on);
      n.setAttribute('fill', V.mix(V.Y, V.K, off));
      M.fade(this.vers[i], t, born[i], 0.4);
      this.vers[i].lastElementChild.style.opacity = (1 - off).toFixed(3);
    });
    /* checks are recorded for as long as a version is in force */
    const ends = [...this.CHANGES.map((c) => c[4] + 0.8), born[3] + 0.7];
    this.checks.forEach((c) => { const a = born[c.seg] + 0.2; V.op(c.el, M.prog(t, a + (ends[c.seg] - a) * c.f, 0.15)); });
    /* each change arrives as a point, waits at the barrier while it is reviewed, and passes */
    this.CHANGES.forEach(([, x, gx, vx, s, wait], i) => {
      const a = M.ease.outCubic(M.prog(t, s, 0.8)), b = M.ease.inOutCubic(M.prog(t, s + 0.9 + wait, 0.6));
      V.xy(this.pts[i], M.lerp(M.lerp(x - 150, gx - 34, a), vx, b), RY, Math.min(M.prog(t, s, 0.15), 1 - M.prog(t, s + 1.4 + wait, 0.2)));
      M.fade(this.labs[i], t, s + 0.4, 0.4);
      this.gates[i].arm(M.ease.inOutCubic(M.prog(t, s + 0.7 + wait, 0.4)));
    });
    /* the first change opens its card: what the change adds, and whether the controls in force cover it */
    M.draw(this.leader.el, t, 1.9, 0.4);
    M.rise(this.card, t, 2.1, { dy: 16, dur: 0.6, fade: 0.4 });
    this.items.forEach((el, i) => M.fade(el, t, 2.7 + i * 0.4, 0.4));
  },
});
