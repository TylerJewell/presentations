/* The eight slides drawn for the Akka Specify page, in the sales deck's slide format: render(root) builds a slide on
   the 1920 x 1080 stage and at(t) writes every style for story time t, so a slide is a pure function of t.
   build_deck.py places this file after the deck's libraries and its four Akka Specify slides, and
   assets/overview-stage.js plays them.

   The visual language is the deck's: a black ground, hairline pills for a company's own things, a yellow outline for
   a part of Akka, grey capital labels, and points that travel a line for work in motion. Electric Green is a check
   that passed, Fire Red a failed condition or a conflict, River Blue a question that is with a person. The page sets
   the headline, so no slide draws one. The svg layer lies under every HTML element of a slide. */
(function () {
  const M = window.Mock;
  const S = (window.SSlide = {});
  S.Y = [255, 206, 74]; S.W = [241, 241, 241]; S.K = [0, 0, 0]; S.G = [166, 166, 166];
  S.GR = [114, 211, 91]; S.R = [255, 84, 0]; S.B = [0, 219, 221]; S.D = [118, 118, 118];
  S.mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * M.clamp(k))).join(',')})`;

  S.css = () => M.style('s-s', `
    .s-s .s-ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
    .s-s .s-ln { fill: none; stroke: rgba(241,241,241,.38); stroke-width: 1.5; }
    .s-s .s-ln.y { stroke: var(--yellow); stroke-width: 2; }
    .s-s .s-ln.d { stroke-dasharray: 7 7; }
    .s-s .s-pt { fill: var(--yellow); }
    .s-s .s-pt.w { fill: var(--ink); }
    .s-s .s-pt.g { fill: var(--green); }
    .s-s .s-lab { font: 600 19px/1.2 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
    .s-s .s-pill { box-sizing: border-box; height: 52px; border: 1.5px solid rgba(241,241,241,.7); border-radius: 26px; display: flex; align-items: center;
      padding: 0 24px; font: 600 25px/1 var(--sans); color: var(--ink); white-space: nowrap; background: #000; }
    .s-s .s-chip { box-sizing: border-box; height: 46px; border: 1.5px solid rgba(241,241,241,.45); border-radius: 8px; display: flex; align-items: center;
      justify-content: center; padding: 0 10px; font: 600 22px/1 var(--sans); color: var(--ink); white-space: nowrap; background: #000; }
    .s-s .s-box { box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 10px; background: #000; }
    .s-s .s-card { box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.4); border-radius: 10px; background: #000; }
    .s-s .s-ttl { font: 700 30px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); white-space: nowrap; }
    .s-s .s-b { font: 600 24px/1.2 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
    .s-s .s-t { font: 500 22px/1.3 var(--sans); color: var(--ink-2); }
    .s-s .s-g { font: 500 20px/1.3 var(--sans); color: var(--soft-grey); }
    .s-s .s-w { font: 700 18px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; color: var(--ink); }
    .s-s .s-w.ok { color: var(--green); }
    .s-s .s-w.bad { color: var(--red); }
    .s-s .s-w.dim { color: var(--soft-grey); }
    .s-s .s-w.ask { color: var(--cyan); }
    .s-s .s-tk { fill: none; stroke: var(--green); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    .s-s .s-row { position: absolute; left: 0; width: 100%; box-sizing: border-box; border-top: 1px solid rgba(241,241,241,.22); display: flex; align-items: center; }
    .s-s .s-in { position: absolute; }
  `);

  /** An element placed on the stage, or in any positioned parent. */
  S.el = (parent, cls, x, y, html = '', css = '') => M.mount(parent, `<div class="${cls}" style="position:absolute;left:${x}px;top:${y}px;${css}">${html}</div>`).root;
  /** A full-stage layer for lines, points and marks. */
  S.ov = (root) => root.appendChild(M.html('<svg class="s-ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
  S.path = (ov, d, cls = '') => { const el = M.svg('path', { class: `s-ln ${cls}`, d }, ov); return { el, len: el.getTotalLength() }; };
  S.pt = (ov, cls = '', r = 5) => M.svg('circle', { class: `s-pt ${cls}`, r, style: 'opacity:0' }, ov);
  S.xy = (c, x, y, o = 1) => { c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.style.opacity = (+o).toFixed(3); };
  /** Puts a point at the share f of a path. */
  S.on = (c, p, f, o = 1) => { const q = p.el.getPointAtLength(M.clamp(f) * p.len); S.xy(c, q.x, q.y, o); };
  /** Points that keep travelling a path on the live clock, evenly spaced. */
  S.flow = (dots, p, live, period, on) => dots.forEach((c, j) => {
    const f = ((live / period + j / dots.length) % 1 + 1) % 1;
    S.on(c, p, f, on * Math.min(1, f / 0.1, (1 - f) / 0.1));
  });
  /** A point that travels a path once between two story times, fading in and out at the ends. */
  S.once = (c, p, t, a, b) => { const f = M.prog(t, a, b - a); S.on(c, p, f, Math.min(1, f / 0.15, (1 - f) / 0.15)); };
  S.tick = (ov, x, y, s = 1) => M.svg('path', { class: 's-tk', d: `M${x - 8 * s} ${y}l${5.5 * s} ${5.5 * s} ${10.5 * s} ${-12 * s}`, style: 'opacity:0' }, ov);
  S.fade = (els, t, start, dur = 0.6) => els.forEach((el) => M.fade(el, t, start, dur));
  S.op = (el, o) => { el.style.opacity = M.clamp(o).toFixed(3); };
  /** A chip that is grey before its turn, yellow while it runs and white once it has run. */
  S.chip = (el, run, done) => {
    el.style.color = done > 0 ? S.mix(S.Y, S.W, done) : S.mix(S.G, S.Y, run);
    el.style.borderColor = done > 0 ? S.mix(S.Y, S.D, done) : S.mix(S.D, S.Y, run);
  };
  /** A round mark that is hollow at k = 0 and filled with a colour at k = 1. */
  S.fill = (el, to, k) => { el.style.background = S.mix(S.K, to, k); el.style.borderColor = S.mix(S.D, to, k); };
})();

/* ------------------------------------------------------------------------------------------------------------------
   Discovery captures how your existing systems work. Five things a company provides stand at the left. Lines carry
   them into the Discovery box, where research reads them and then each type of probe runs in turn. Each finding
   leaves the box for the sheet at the right with its source. The last finding is a conflict: it goes to the system's
   owner and comes back decided. */
registerSlide({
  id: 'discover',
  GIVEN: ['Documents', 'Source code', 'A read-only database', 'A test copy of the system', 'People who know'],
  PROBES: ['Interface', 'Behaviour', 'Comparison', 'Confidence', 'Appearance'],
  /* [finding, source, the story time it arrives] */
  FOUND: [['A rule the code enforces', 'Source code', 2.3], ['A limit in the written policy', 'Documents', 2.9], ['What each business term means', 'People', 3.5],
    ['How the system answers at each limit', 'Probe', 5.0], ['The system and the policy disagree', 'Probe', 5.8]],
  PY: 428, PP: 96, PW: 370, BX: 610, BW: 360, CX: 1050, CW: 720, H: 436, HH: 56, RH: 76,

  render(root) {
    const M = Mock, S = SSlide, { PY, PP, PW, BX, BW, CX, CW, H, HH, RH } = this, MY = PY + H / 2, mid = (150 + PW + BX) / 2, cw = (BW - 56 - 14) / 2;
    root.classList.add('s-s', 's-dc');
    S.css();
    M.style('s-dc', `
      .s-dc .row { height: ${RH}px; padding: 0 28px; gap: 16px; }
      .s-dc .row i { flex: none; width: 14px; height: 14px; box-sizing: border-box; border: 1.5px solid var(--ink); border-radius: 50%; }
      .s-dc .ct { flex: 1; display: flex; flex-direction: column; gap: 6px; }
      .s-dc .ct b { font-size: 22px; }
      .s-dc .ct em { font: 600 16px/1 var(--sans); font-style: normal; letter-spacing: .12em; text-transform: uppercase; color: var(--soft-grey); }
      .s-dc .st { position: relative; flex: none; width: 198px; height: 18px; }
      .s-dc .st span { position: absolute; right: 0; top: 0; }
    `);
    const ov = S.ov(root);
    this.inp = this.GIVEN.map((_, i) => { const y = PY + i * PP + 26, by = MY + (i - 2) * 44; return S.path(ov, `M${150 + PW} ${y}C${mid} ${y},${mid} ${by},${BX} ${by}`); });
    this.ip = this.inp.map(() => S.pt(ov, 'w', 5));
    this.out = S.path(ov, `M${BX + BW} ${MY}H${CX}`, 'y');
    this.fp = S.pt(ov, '', 6);
    this.lab = S.el(root, 's-lab', 150, PY - 42, 'What you provide');
    this.pills = this.GIVEN.map((n, i) => S.el(root, 's-pill', 150, PY + i * PP, n, `width:${PW}px`));
    this.box = S.el(root, 's-box', BX, PY, '', `width:${BW}px;height:${H}px`);
    S.el(this.box, 's-ttl', 28, 28, 'Discovery');
    S.el(this.box, 's-lab', 28, 100, 'Research');
    this.res = S.el(this.box, 's-chip', 28, 132, 'Reads every source', `width:${BW - 56}px`);
    S.el(this.box, 's-lab', 28, 212, 'Probes');
    this.probes = this.PROBES.map((n, i) => S.el(this.box, 's-chip', 28 + (i % 2) * (cw + 14), 244 + Math.floor(i / 2) * 58, n, `width:${cw}px`));
    this.card = S.el(root, 's-card', CX, PY, '<div class="s-lab s-in" style="left:28px;top:20px">Findings</div>'
      + this.FOUND.map(([f, src], i) => `<div class="s-row row" style="top:${HH + i * RH}px"><i></i><div class="ct"><b class="s-b">${f}</b><em>${src}</em></div>${i === 4
        ? '<div class="st"><span class="s-w bad">Conflict</span><span class="s-w ask">With the owner</span><span class="s-w ok">Decided</span></div>' : ''}</div>`).join(''), `width:${CW}px;height:${H}px`);
    this.rows = [...this.card.querySelectorAll('.row')];
    this.dot = this.rows[4].querySelector('i');
    this.st = [...this.rows[4].querySelectorAll('.st span')];
  },

  at(t) {
    const M = Mock, S = SSlide, live = M.abs(t);
    S.fade([this.lab, ...this.pills, this.box, this.card], t, 0.3);
    this.inp.forEach((p, i) => { M.draw(p.el, t, 0.8 + i * 0.12, 0.6); S.flow([this.ip[i]], p, live + i * 0.9, 3.2, M.prog(t, 1.6, 0.5)); });
    M.draw(this.out.el, t, 1.6, 0.5);
    /* research reads what was provided, then each probe runs in turn */
    S.chip(this.res, M.prog(t, 1.8, 0.3), M.prog(t, 3.8, 0.3));
    this.probes.forEach((c, i) => S.chip(c, M.prog(t, 4.0 + i * 0.5, 0.25), M.prog(t, 4.5 + i * 0.5, 0.25)));
    /* a finding leaves the box and takes its row */
    let f = 0;
    this.rows.forEach((r, i) => {
      const a = this.FOUND[i][2], k = M.prog(t, a - 0.45, 0.45);
      if (k > 0 && k < 1) f = k;
      M.rise(r, t, a, { dy: 12, dur: 0.6, fade: 0.5 });
    });
    S.on(this.fp, this.out, f, Math.min(1, f / 0.15, (1 - f) / 0.15));
    /* the conflict goes to the system's owner and comes back decided */
    const c = M.prog(t, 6.2, 0.3), w = M.prog(t, 7.0, 0.3), d = M.prog(t, 8.0, 0.3);
    S.op(this.st[0], c - w); S.op(this.st[1], w - d); S.op(this.st[2], d);
    const col = d > 0 ? S.mix(S.B, S.GR, d) : w > 0 ? S.mix(S.R, S.B, w) : S.mix(S.K, S.R, c);
    this.dot.style.background = col;
    this.dot.style.borderColor = c > 0 ? (d > 0 ? S.mix(S.B, S.GR, d) : w > 0 ? S.mix(S.R, S.B, w) : S.mix(S.W, S.R, c)) : '';
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every requirement cites the finding it rests on. Findings stand in a sheet at the left and the specification in a
   sheet beside it. Each requirement is written in turn, with a line back to the finding it cites. At the right the
   open questions go to the system's owner and each comes back answered; under them a screen mock takes the company's
   style guide and is accepted. The mock is the one slide 7 of the deck draws. */
registerSlide({
  id: 'spec',
  /* [a finding, the requirement that cites it] */
  PAIRS: [['A limit in the written policy', 'The system enforces each limit in the policy.'], ['A rule the code enforces', 'The system keeps the history of every record.'],
    ['How the system answers at each limit', 'Every answer matches the original system.'], ['The owner’s decision on a conflict', 'The system applies the limit the owner chose.']],
  QS: ['Which source decides the limit?', 'Who may change a record?', 'What happens at month end?'],
  FX: 150, FW: 400, SX: 650, SW: 560, QX: 1300, PY: 428, H: 436, HH: 56, RH: 95,

  render(root) {
    const M = Mock, S = SSlide, { FX, FW, SX, SW, QX, PY, H, HH, RH } = this;
    root.classList.add('s-s', 's-sc');
    S.css();
    M.style('s-sc', `
      .s-sc .row { height: ${RH}px; padding: 0 30px; }
      .s-sc .row span { white-space: normal; text-wrap: balance; }
      .s-sc .qr { display: flex; align-items: center; gap: 16px; height: 30px; white-space: nowrap; }
      .s-sc .qr i { flex: none; width: 16px; height: 16px; border-radius: 50%; background: var(--cyan); }
      .s-sc .qr span { color: var(--ink); }
      .s-sc .wf { fill: #000; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .s-sc .wg { fill: rgba(241,241,241,.22); }
      .s-sc .swt { display: flex; align-items: center; gap: 9px; }
      .s-sc .swt i { width: 22px; height: 22px; border-radius: 50%; }
      .s-sc .swt b { margin-left: 6px; font: 700 28px/1 var(--sans); color: var(--ink); }
    `);
    const ov = S.ov(root), R = (a) => M.svg('rect', a, ov), sheet = (x, w, name, col, cls) => S.el(root, 's-card', x, PY,
      `<div class="s-lab s-in" style="left:30px;top:20px">${name}</div>` + this.PAIRS.map((p, i) => `<div class="s-row row" style="top:${HH + i * RH}px"><span class="${cls}">${p[col]}</span></div>`).join(''), `width:${w}px;height:${H}px`);
    this.cite = this.PAIRS.map((_, i) => S.path(ov, `M${FX + FW} ${PY + HH + (i + 0.5) * RH}H${SX}`));
    this.find = sheet(FX, FW, 'Findings', 0, 's-t');
    this.spec = sheet(SX, SW, 'Specification', 1, 's-b');
    this.reqs = [...this.spec.querySelectorAll('.row span')];

    this.ql = S.el(root, 's-lab', QX, PY - 42, 'Open questions');
    this.qw = [S.el(root, 's-w ask', QX + 470, PY - 41, 'With the owner', 'transform:translateX(-100%)'), S.el(root, 's-w ok', QX + 470, PY - 41, 'Answered', 'transform:translateX(-100%)')];
    this.qs = this.QS.map((q, i) => S.el(root, 'qr', QX, PY + 4 + i * 54, `<i></i><span class="s-t">${q}</span>`));
    this.qd = this.qs.map((el) => el.querySelector('i'));
    this.qt = this.QS.map((_, i) => S.tick(ov, QX + 8, PY + 19 + i * 54, 1.1));

    /* the mock: a window with a side rail, a title, three cards and a panel */
    const wx = QX, wy = 634, ww = 300, wh = 176, cw = (ww - 72) / 3 - 8;
    this.ml = S.el(root, 's-lab', QX, wy - 36, 'Screen mock');
    this.win = [R({ class: 'wf', x: wx, y: wy, width: ww, height: wh, rx: 6 }), M.svg('line', { class: 'wf', x1: wx, y1: wy + 22, x2: wx + ww, y2: wy + 22 }, ov),
      R({ class: 'wg', x: wx + 10, y: wy + 32, width: 40, height: wh - 42, rx: 3 }), R({ class: 'wg', x: wx + 62, y: wy + 34, width: 110, height: 12, rx: 2 }),
      ...[0, 1, 2].map((k) => R({ class: 'wg', x: wx + 62 + k * (cw + 8), y: wy + 58, width: cw, height: 46, rx: 3 })),
      R({ class: 'wg', x: wx + 62, y: wy + 116, width: ww - 76, height: 48, rx: 3 })];
    /* the style, wiped on at full colour over the title and the first card */
    this.paint = [R({ x: wx + 62, y: wy + 58, width: 0, height: 46, rx: 3, style: 'fill:var(--yellow)', 'data-w': cw }), R({ x: wx + 62, y: wy + 34, width: 0, height: 12, rx: 2, style: 'fill:var(--ink)', 'data-w': 110 })];
    this.swt = S.el(root, 'swt', wx, wy + wh + 20, ['var(--yellow)', 'var(--ink)', 'var(--cyan)', '#6b6b6b'].map((c) => `<i style="background:${c}"></i>`).join('') + '<b>Aa</b>');
    this.sl = S.el(root, 's-lab', wx + 186, wy + wh + 20, 'Your style guide', 'line-height:28px');
    this.acc = [S.tick(ov, wx + ww + 44, wy + 70, 1.6), S.el(root, 's-w ok', wx + ww + 32, wy + 98, 'Accepted')];
  },

  at(t) {
    const M = Mock, S = SSlide;
    S.fade([this.find, this.spec, this.ql, this.ml, this.swt, this.sl, ...this.win], t, 0.3);
    /* each requirement is written with a line back to the finding it cites */
    this.reqs.forEach((el, i) => { const a = 1.0 + i * 0.85; M.draw(this.cite[i].el, t, a, 0.5); M.rise(el, t, a + 0.35, { dy: 10, dur: 0.6, fade: 0.5 }); });
    /* each open question goes to the owner and comes back answered */
    this.qs.forEach((el, i) => {
      M.rise(el, t, 4.6 + i * 0.3, { dy: 10, dur: 0.6, fade: 0.5 });
      const k = M.prog(t, 6.0 + i * 0.6, 0.3);
      S.op(this.qd[i], 1 - k); S.op(this.qt[i], k);
    });
    const done = M.prog(t, 7.5, 0.3);
    S.op(this.qw[0], M.prog(t, 4.9, 0.3) - done); S.op(this.qw[1], done);
    /* the mock takes the style guide and is accepted */
    const st = M.ease.inOutCubic(M.prog(t, 8.0, 0.6));
    this.paint.forEach((el) => el.setAttribute('width', (el.dataset.w * st).toFixed(1)));
    this.acc.forEach((el) => S.op(el, M.prog(t, 8.8, 0.3)));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Each task runs on the cheapest suitable model. Nine tasks stand in four phases; the tasks of the second and fourth
   phases run in parallel. A thick bar is a task on a large model and a thin bar a task on a small one. The token
   meter under them follows the work. When the idea reaches 85% of its budget, the work still running on a large
   model continues as a thin bar, and the reroute line of the threshold card lights. The bars, the meter and its 85%
   mark are slide 7's. */
registerSlide({
  id: 'build',
  /* a phase is a list of tasks: [the seconds a task runs, 1 for a large model] */
  PHASES: [[[0.9, 1]], [[1.5, 0], [1.7, 0], [1.3, 1]], [[0.9, 1]], [[2.0, 1], [2.4, 1], [1.8, 0], [2.2, 0]]],
  /* the story time each phase starts, and the time the idea reaches 85% of its budget */
  START: [1.0, 2.2, 4.2, 5.4], T85: 6.6,
  ACTS: ['Notify the owner', 'Reroute to another model', 'Block the work'],
  X0: 150, CP: 285, TW: 220, TH: 44, MID: 560, LP: 70, MX: 150, MW: 1075, MY: 826,

  render(root) {
    const M = Mock, S = SSlide, { X0, CP, TW, TH, MID, LP, MX, MW, MY, START, T85 } = this;
    root.classList.add('s-s', 's-bd');
    S.css();
    M.style('s-bd', `
      .s-bd .slot { fill: #000; stroke: rgba(241,241,241,.45); stroke-width: 1.5; }
      .s-bd .bar { fill: var(--ink); }
      .s-bd .mt { fill: none; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .s-bd .mf { fill: var(--yellow); }
      .s-bd .mk { stroke: var(--ink); stroke-width: 2.5; }
      .s-bd .lg { display: flex; align-items: center; gap: 12px; }
      .s-bd .lg i { width: 40px; height: 8px; border-radius: 3px; background: var(--ink); }
      .s-bd .lg i.l { height: 22px; }
      .s-bd .lg span + i { margin-left: 26px; }
      .s-bd .th { height: 64px; padding: 0 28px; gap: 16px; }
      .s-bd .th i { flex: none; width: 12px; height: 12px; border-radius: 50%; background: var(--soft-grey); }
      .s-bd .has { display: flex; gap: 12px; }
    `);
    const ov = S.ov(root), R = (a) => M.svg('rect', a, ov), W = TW - 10;
    const ys = this.PHASES.map((ph) => ph.map((_, k) => MID + (k - (ph.length - 1) / 2) * LP));
    /* a line from every task of a phase to every task of the next */
    this.fan = [];
    for (let c = 0; c < 3; c++) ys[c].forEach((a) => ys[c + 1].forEach((b) => {
      const x = X0 + c * CP + TW, x2 = X0 + (c + 1) * CP;
      this.fan.push({ c, p: S.path(ov, `M${x} ${a}C${x + 36} ${a},${x2 - 36} ${b},${x2} ${b}`) });
    }));
    this.tasks = [];
    this.PHASES.forEach((ph, c) => ph.forEach(([dur, big], k) => {
      const x = X0 + c * CP, y = ys[c][k], s = START[c];
      /* the share of a large-model task that is done when the threshold is reached */
      const cut = big && s < T85 && s + dur > T85 ? (T85 - s) / dur : 1;
      const slot = R({ class: 'slot', x, y: y - TH / 2, width: TW, height: TH, rx: 5 });
      this.tasks.push({ s, dur, cut, slot, a: R({ class: 'bar', x: x + 5, y: y - (big ? 17 : 6), width: 0, height: big ? 34 : 12, rx: 3 }),
        b: R({ class: 'bar', x: x + 5 + W * cut, y: y - 6, width: 0, height: 12, rx: 3 }) });
    }));
    this.meter = [R({ class: 'mt', x: MX, y: MY, width: MW, height: 18, rx: 9 }), M.svg('line', { class: 'mk', x1: MX + 0.85 * MW, y1: MY - 10, x2: MX + 0.85 * MW, y2: MY + 28 }, ov)];
    this.mf = R({ class: 'mf', x: MX, y: MY, width: 0, height: 18, rx: 9 });
    this.labs = this.PHASES.map((_, c) => S.el(root, 's-lab', X0 + c * CP, 388, `Phase ${c + 1}`));
    this.lg = S.el(root, 'lg', 150, 716, '<i class="l"></i><span class="s-g">A large model</span><i></i><span class="s-g">A small model</span>');
    this.ml = S.el(root, 's-lab', MX, MY - 36, 'Token budget');
    this.m85 = S.el(root, 's-lab', MX + MW, MY - 36, '85%: a smaller model', 'transform:translateX(-100%)');
    this.card = S.el(root, 's-card', 1300, 428, '<div class="s-lab s-in" style="left:28px;top:20px">At a budget threshold</div>'
      + this.ACTS.map((a, i) => `<div class="s-row th" style="top:${60 + i * 64}px"><i></i><span class="s-b">${a}</span></div>`).join(''), 'width:470px;height:252px');
    this.re = this.card.querySelectorAll('.th')[1];
    this.hl = S.el(root, 's-lab', 1300, 728, 'Every budget has');
    this.has = S.el(root, 'has', 1300, 764, ['An owner', 'A forecast', 'Thresholds'].map((n) => `<span class="s-chip">${n}</span>`).join(''));
  },

  at(t) {
    const M = Mock, S = SSlide, { START, T85, TW, MW } = this, W = TW - 10;
    S.fade([...this.labs, this.lg, this.ml, this.m85, this.card, this.hl, this.has, ...this.meter, ...this.tasks.map((k) => k.slot)], t, 0.3);
    this.fan.forEach(({ c, p }) => M.draw(p.el, t, START[c + 1] - 0.3, 0.3));
    /* a phase's tasks fill together; past the threshold a large-model task continues as a thin bar */
    this.tasks.forEach((k) => {
      const p = M.prog(t, k.s, k.dur);
      k.a.setAttribute('width', (W * Math.min(p, k.cut)).toFixed(1));
      k.b.setAttribute('width', (W * Math.max(0, p - k.cut)).toFixed(1));
    });
    /* the meter follows the work, and rises more slowly on the smaller model */
    const m = t < T85 ? 0.85 * M.prog(t, 1.0, T85 - 1.0) : 0.85 + 0.09 * M.prog(t, T85, 1.4);
    this.mf.setAttribute('width', (MW * m).toFixed(1));
    const k = M.prog(t, T85, 0.3);
    this.m85.style.color = S.mix(S.G, S.Y, k);
    this.re.children[0].style.background = S.mix(S.G, S.Y, k);
    this.re.children[1].style.color = S.mix(S.W, S.Y, k);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every test case runs through both systems. Test cases leave the left in pairs, one through the original
   system and one through the replacement, and meet where the two answers are compared. Three results stand beside
   the comparison: matched, explained and unexplained. Matched pairs collect in green; one pair is explained by a
   decision of the owner; none is unexplained. The four checks under the picture pass in turn. The two routes and the
   four checks are slide 10's. */
registerSlide({
  id: 'parity',
  CHECKS: ['Parity with the original', 'Integration tests', 'Evaluation runs', 'Adversarial red-teaming'],
  TY: 470, MY: 560, BY: 650, CX: 1168, TX: 1300, P: 4.5,

  render(root) {
    const M = Mock, S = SSlide, { TY, MY, BY, CX, TX } = this;
    root.classList.add('s-s', 's-pr');
    S.css();
    M.style('s-pr', `
      .s-pr .sys { width: 440px; height: 60px; display: flex; align-items: center; justify-content: center; }
      .s-pr .cmp { fill: #000; stroke: var(--ink); stroke-width: 2; }
      .s-pr .eq { fill: none; stroke: var(--ink); stroke-width: 2.5; stroke-linecap: round; }
      .s-pr .cks { width: 1620px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; border-top: 1px solid rgba(241,241,241,.22); padding-top: 34px; }
      .s-pr .ck { display: flex; align-items: center; gap: 14px; }
      .s-pr .ck svg { flex: none; overflow: visible; }
    `);
    const ov = S.ov(root), route = (y) => S.path(ov, `M340 ${MY}C410 ${MY},400 ${y},470 ${y}H1010C1090 ${y},1080 ${MY},${CX - 18} ${MY}`);
    this.routes = [route(TY), route(BY)];
    this.rp = this.routes.map(() => [0, 1, 2].map(() => S.pt(ov, 'w', 6)));
    this.bins = [TY, MY, BY].map((y) => S.path(ov, `M${CX + 18} ${MY}C${CX + 80} ${MY},${CX + 70} ${y},${TX} ${y}`));
    this.mp = S.pt(ov, 'g', 6);
    this.ep = S.pt(ov, 'w', 6);
    this.marks = [M.svg('circle', { class: 'cmp', cx: CX, cy: MY, r: 18 }, ov),
      M.svg('path', { class: 'eq', d: `M${CX - 8} ${MY - 4.5}h16M${CX - 8} ${MY + 4.5}h16` }, ov)];
    /* the matched pairs collect in two rows */
    this.md = [...Array(18)].map((_, n) => M.svg('circle', { class: 's-pt g', cx: TX + 196 + (n % 9) * 30, cy: TY - 14 + Math.floor(n / 9) * 28, r: 9, style: 'opacity:0' }, ov));
    this.ed = M.svg('circle', { class: 's-pt w', cx: TX + 196, cy: MY, r: 9, style: 'opacity:0' }, ov);
    this.fixed = [...this.marks, S.el(root, 's-pill', 150, MY - 26, 'Test cases', 'width:190px;justify-content:center'), S.el(root, 's-lab', CX, MY + 50, 'Compared', 'transform:translateX(-50%)'),
      S.el(root, 'sys s-card', 530, TY - 30, '<span class="s-b">Original system</span>'), S.el(root, 'sys s-card', 530, BY - 30, '<span class="s-b">Replacement, built with Akka</span>'),
      S.el(root, 's-w ok', TX + 14, TY - 9, 'Matched'), S.el(root, 's-w', TX + 14, MY - 9, 'Explained'), S.el(root, 's-w dim', TX + 14, BY - 9, 'Unexplained')];
    this.et = S.el(root, 's-w dim', TX + 220, MY - 9, 'Owner’s decision');
    this.none = S.el(root, 's-w dim', TX + 187, BY - 9, 'None');
    this.row = S.el(root, 'cks', 150, 748, this.CHECKS.map((c) => `<div class="ck"><svg width="26" height="22" viewBox="-10 -11 24 22"><path class="s-tk" d="M-8 0l5.5 5.5 10.5-12"/></svg><span class="s-b">${c}</span></div>`).join('')
      + '<span class="s-w ok">Ready to ship</span>');
    this.cks = [...this.row.querySelectorAll('.s-tk')];
    this.vd = this.row.lastElementChild;
    this.fixed.push(this.row);
  },

  at(t) {
    const M = Mock, S = SSlide, { P } = this, live = M.abs(t);
    S.fade(this.fixed, t, 0.3);
    this.routes.forEach((p, i) => { M.draw(p.el, t, 0.5, 1.0); S.flow(this.rp[i], p, live, P, M.prog(t, 1.4, 0.5)); });
    this.bins.forEach((p, i) => M.draw(p.el, t, 1.3 + i * 0.1, 0.5));
    /* a pair that matches leaves the comparison as one green point, in step with the pairs that arrive */
    const f = ((live / (P / 3)) % 1 + 1) % 1, k = M.clamp(f / 0.4);
    S.on(this.mp, this.bins[0], k, k < 1 ? M.prog(t, 2.0, 0.4) * Math.min(1, k / 0.15, (1 - k) / 0.15) : 0);
    this.md.forEach((c, n) => S.op(c, M.prog(t, 2.3 + n * 0.27, 0.25)));
    /* one pair differs, and a decision of the owner explains it */
    S.once(this.ep, this.bins[1], t, 4.4, 5.0);
    S.op(this.ed, M.prog(t, 4.95, 0.2));
    S.op(this.et, M.prog(t, 5.2, 0.3));
    S.op(this.none, M.prog(t, 7.0, 0.3));
    this.cks.forEach((el, i) => S.op(el, M.prog(t, 6.2 + i * 0.5, 0.3)));
    S.op(this.vd, M.prog(t, 8.1, 0.3));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every build is checked against your policies. A company's five policies stand at the left and lead into the Exit
   conditions box, which names where conditions come from. The card at the right is one build: a grid of conditions
   and a verdict. The first run checks every condition and four fail, so the build is not ready. The second run meets
   them and the build is ready to ship. The five policies are slide 6's. */
registerSlide({
  id: 'exit',
  POLICIES: ['Risk', 'Identity', 'Security', 'Architecture', 'Privacy'],
  /* the conditions the first run fails */
  FAIL: [7, 16, 22, 33],
  PY: 428, PP: 96, PW: 270, BX: 530, BW: 470, CX: 1090, CW: 680, H: 436,

  render(root) {
    const M = Mock, S = SSlide, { PY, PP, PW, BX, BW, CX, CW, H } = this, MY = PY + H / 2, mid = (150 + PW + BX) / 2;
    root.classList.add('s-s', 's-ex');
    S.css();
    M.style('s-ex', `
      .s-ex .n { font: 700 64px/1 var(--sans); letter-spacing: -.03em; color: var(--ink); font-variant-numeric: tabular-nums; }
      .s-ex .hr { height: 1px; background: rgba(241,241,241,.22); }
      .s-ex .gd { display: grid; grid-template-columns: repeat(10, 30px); gap: 30px 27px; }
      .s-ex .gd i { width: 30px; height: 30px; box-sizing: border-box; border-radius: 50%; border: 1.5px solid rgb(118,118,118); }
      .s-ex .vd { font-size: 24px; }
    `);
    const ov = S.ov(root);
    this.inp = this.POLICIES.map((_, i) => { const y = PY + i * PP + 26, by = MY + (i - 2) * 44; return S.path(ov, `M${150 + PW} ${y}C${mid} ${y},${mid} ${by},${BX} ${by}`); });
    this.out = S.path(ov, `M${BX + BW} ${MY}H${CX}`, 'y');
    this.bp = S.pt(ov, '', 6);
    this.lab = S.el(root, 's-lab', 150, PY - 42, 'Your policies');
    this.pills = this.POLICIES.map((n, i) => S.el(root, 's-pill', 150, PY + i * PP, n, `width:${PW}px`));
    this.box = S.el(root, 's-box', BX, PY, '', `width:${BW}px;height:${H}px`);
    S.el(this.box, 's-ttl', 28, 28, 'Exit conditions');
    S.el(this.box, 's-lab', 28, 100, 'Akka catalog');
    this.n = S.el(this.box, 'n', 28, 130, '0');
    S.el(this.box, 's-g', 204, 164, 'to choose from');
    S.el(this.box, 'hr', 28, 222, '', `width:${BW - 56}px`);
    S.el(this.box, 's-lab', 28, 244, 'Your company');
    S.el(this.box, 's-t', 28, 274, 'Apply to every project');
    S.el(this.box, 'hr', 28, 326, '', `width:${BW - 56}px`);
    S.el(this.box, 's-lab', 28, 348, 'This project');
    S.el(this.box, 's-t', 28, 378, 'Adds stricter ones');
    this.card = S.el(root, 's-card', CX, PY, '', `width:${CW}px;height:${H}px`);
    S.el(this.card, 's-lab', 28, 20, 'This build');
    this.run = ['Run 1', 'Run 2'].map((r) => S.el(this.card, 's-lab', CW - 28, 20, r, 'transform:translateX(-100%)'));
    this.dots = [...S.el(this.card, 'gd', 68, 84, '<i></i>'.repeat(40)).children];
    S.el(this.card, 'hr', 28, 344, '', `width:${CW - 56}px`);
    this.vd = [S.el(this.card, 's-w bad vd', 28, 376, 'Not ready'), S.el(this.card, 's-w ok vd', 28, 376, 'Ready to ship')];
  },

  at(t) {
    const M = Mock, S = SSlide;
    S.fade([this.lab, ...this.pills, this.box, this.card], t, 0.3);
    this.inp.forEach((p, i) => M.draw(p.el, t, 0.7 + i * 0.12, 0.6));
    M.draw(this.out.el, t, 1.6, 0.5);
    M.countUp(this.n, t, 1.2, 1.6, 0, 1210);
    /* each run sends the build to be checked */
    const second = t >= 5.4;
    S.once(this.bp, this.out, t, second ? 5.9 : 2.1, second ? 6.3 : 2.5);
    /* the first run checks every condition and four fail; the second run meets them */
    const again = M.prog(t, 5.6, 0.3);
    this.dots.forEach((el, i) => {
      const f = this.FAIL.indexOf(i), a = M.prog(t, 2.6 + i * 0.05, 0.2), b = f < 0 ? 0 : M.prog(t, 6.4 + f * 0.35, 0.25);
      if (f < 0) S.fill(el, S.GR, a);
      else if (b > 0) S.fill(el, S.GR, b);
      else S.fill(el, S.R, a * (1 - again));
    });
    S.op(this.run[0], 1 - M.prog(t, 5.8, 0.2)); S.op(this.run[1], M.prog(t, 6.0, 0.2));
    S.op(this.vd[0], M.prog(t, 4.8, 0.3) - again); S.op(this.vd[1], M.prog(t, 7.9, 0.3));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every migration step can be undone. The migration plan stands at the left with its six parts, and the strategy
   chosen for each part shows in order. At the right four capabilities stand in the original system. Each moves to
   the replacement in turn, the read-only one first and the data-heavy one last, along a cutover line; a dashed
   rollback line then shows the way back. The bar under the two systems is the share of traffic on the replacement.
   The six parts and their strategies are slide 7's. */
registerSlide({
  id: 'migrate',
  PLAN: [['Replacement strategy', 'Strangler fig'], ['Traffic movement', 'Canary'], ['Data movement', 'Change capture'], ['Proof of equivalence', 'Differential'],
    ['Rollback', 'Route flip'], ['Decommission', 'Read-only']],
  CAPS: ['Read-only capability', 'Capability', 'Capability', 'Data-heavy capability'],
  /* the story time each capability starts to move */
  MOVE: [4.4, 5.6, 6.8, 8.0],
  PY: 428, H: 436, OX: 800, RX: 1440, SW: 330, SH: 322, BX: 800, BW: 970, BY: 822,

  render(root) {
    const M = Mock, S = SSlide, { PY, H, OX, RX, SW, SH, BX, BW, BY } = this, top = (i) => PY + 62 + i * 56;
    root.classList.add('s-s', 's-mg');
    S.css();
    M.style('s-mg', `
      .s-mg .pl { height: 58px; padding: 0 28px; gap: 16px; }
      .s-mg .pl i { flex: none; width: 22px; font: 700 22px/1 var(--sans); font-style: normal; color: var(--soft-grey); }
      .s-mg .pl b { flex: 1; }
      .s-mg .pl em { font: 600 17px/1 var(--sans); font-style: normal; letter-spacing: .1em; text-transform: uppercase; color: var(--ink); white-space: nowrap; }
      .s-mg .gh { width: 282px; height: 46px; box-sizing: border-box; border: 1.5px dashed rgba(241,241,241,.3); border-radius: 8px; }
      .s-mg .mv { width: 282px; font-size: 21px; }
      .s-mg .ah { fill: none; stroke: rgba(241,241,241,.6); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
      .s-mg .mt { fill: none; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .s-mg .mf { fill: var(--yellow); }
    `);
    const ov = S.ov(root), x0 = OX + SW;
    this.cut = this.CAPS.map((_, i) => S.path(ov, `M${x0} ${top(i) + 15}H${RX}`));
    this.cutA = this.CAPS.map((_, i) => M.svg('path', { class: 'ah', d: `M${RX - 12} ${top(i) + 9}l10 6l-10 6`, style: 'opacity:0' }, ov));
    this.back = this.CAPS.map((_, i) => M.svg('g', { style: 'opacity:0' }, ov));
    this.back.forEach((g, i) => { M.svg('path', { class: 's-ln d', d: `M${RX} ${top(i) + 31}H${x0}` }, g); M.svg('path', { class: 'ah', d: `M${x0 + 12} ${top(i) + 25}l-10 6l10 6` }, g); });
    /* what each kind of line between the systems is */
    const key = [M.svg('path', { class: 's-ln', d: `M${x0 + 30} 718h46` }, ov), M.svg('path', { class: 's-ln d', d: `M${x0 + 30} 744h46` }, ov)];
    this.meter = M.svg('rect', { class: 'mt', x: BX, y: BY, width: BW, height: 18, rx: 9 }, ov);
    this.mf = M.svg('rect', { class: 'mf', x: BX, y: BY, width: 0, height: 18, rx: 9 }, ov);

    this.plan = S.el(root, 's-box', 150, PY, '<div class="s-ttl s-in" style="left:28px;top:28px">Migration plan</div>'
      + this.PLAN.map(([n, s], i) => `<div class="s-row pl" style="top:${84 + i * 58}px"><i>${i + 1}</i><b class="s-b">${n}</b><em>${s}</em></div>`).join(''), `width:560px;height:${H}px`);
    this.rows = [...this.plan.querySelectorAll('.pl')].map((r) => ({ n: r.children[0], s: r.children[2] }));
    this.orig = S.el(root, 's-card', OX, PY, '<div class="s-lab s-in" style="left:24px;top:20px">Original system</div>', `width:${SW}px;height:${SH}px`);
    this.ghost = this.CAPS.map((_, i) => S.el(this.orig, 'gh', 24, 62 + i * 56, '', 'opacity:0'));
    this.ro = S.el(this.orig, 's-w', 24, SH - 34, 'Read-only');
    this.repl = S.el(root, 's-card', RX, PY, '<div class="s-lab s-in" style="left:24px;top:20px">Replacement</div>', `width:${SW}px;height:${SH}px`);
    this.caps = this.CAPS.map((n, i) => S.el(root, 's-chip mv', OX + 24, top(i), n));
    this.fixed = [this.plan, this.orig, this.repl, ...this.caps, this.meter, ...key, S.el(root, 's-lab', x0 + 88, 707, 'Cutover'), S.el(root, 's-lab', x0 + 88, 733, 'Rollback'),
      S.el(root, 's-lab', BX, BY - 36, 'Traffic on the replacement')];
  },

  at(t) {
    const M = Mock, S = SSlide, { MOVE, BW } = this, DX = this.RX - this.OX;
    S.fade(this.fixed, t, 0.3);
    /* the strategy chosen for each part of the plan */
    this.rows.forEach((r, i) => { const k = M.prog(t, 1.0 + i * 0.5, 0.3); r.n.style.color = S.mix(S.G, S.Y, k); S.op(r.s, k); });
    /* one capability at a time: the cutover, then the way back */
    let share = 0;
    this.caps.forEach((el, i) => {
      const p = M.ease.inOutCubic(M.prog(t, MOVE[i], 0.9));
      el.style.transform = `translateX(${(DX * p).toFixed(1)}px)`;
      M.draw(this.cut[i].el, t, MOVE[i] - 0.4, 0.4);
      S.op(this.cutA[i], M.prog(t, MOVE[i] - 0.1, 0.2));
      S.op(this.ghost[i], M.prog(t, MOVE[i] + 0.1, 0.3));
      S.op(this.back[i], M.prog(t, MOVE[i] + 0.9, 0.3));
      share += p / MOVE.length;
    });
    this.mf.setAttribute('width', (BW * share).toFixed(1));
    S.op(this.ro, M.prog(t, 9.1, 0.3));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Akka Specify works with the toolchain you have. Five kinds of tool a company already has stand on one line. Akka
   Specify is one box under all of them: a connector drops from each tool into the box, over a line that says what
   Akka Specify does in that tool. A change then travels the line from the coding assistant to deployment. */
registerSlide({
  id: 'toolchain',
  /* [a tool your teams have, what Akka Specify does there] */
  TOOLS: [['AI coding assistant', 'Runs as a plugin'], ['Repository', 'Keeps the specification beside the code'], ['CI pipeline', 'Checks every merge'],
    ['Security scanners', 'Reads the scan results'], ['Deployment', 'Records each release']],
  LY: 490, BY: 650, BH: 200,

  render(root) {
    const M = Mock, S = SSlide, { LY, BY, BH } = this;
    root.classList.add('s-s', 's-tc');
    S.css();
    M.style('s-tc', `
      .s-tc .does { width: 280px; text-align: center; text-wrap: balance; color: var(--ink); }
    `);
    const ov = S.ov(root), xs = this.TOOLS.map((_, i) => 312 + i * 324);
    this.line = S.path(ov, `M150 ${LY}H1770`);
    this.chg = [0, 1].map(() => S.pt(ov, '', 7));
    this.down = xs.map((x) => S.path(ov, `M${x} ${LY + 26}V${BY}`, 'y'));
    this.ticks = xs.map((x) => S.tick(ov, x + 32, (LY + 26 + BY) / 2 + 2, 1.4));
    this.lab = S.el(root, 's-lab', 150, 402, 'Your toolchain');
    this.pills = this.TOOLS.map(([n], i) => S.el(root, 's-pill', xs[i] - 150, LY - 26, n, 'width:300px;justify-content:center'));
    this.box = S.el(root, 's-box', 150, BY, '<div class="s-ttl s-in" style="left:32px;top:28px">Akka Specify</div>', `width:1620px;height:${BH}px`);
    this.does = this.TOOLS.map(([, d], i) => S.el(this.box, 'does s-t', xs[i] - 150 - 140, 104, d));
  },

  at(t) {
    const M = Mock, S = SSlide, live = M.abs(t);
    S.fade([this.lab, ...this.pills, this.box, this.line.el], t, 0.3);
    this.down.forEach((p, i) => {
      const a = 1.0 + i * 0.8;
      M.draw(p.el, t, a, 0.5);
      M.rise(this.does[i], t, a + 0.3, { dy: 10, dur: 0.6, fade: 0.5 });
      S.op(this.ticks[i], M.prog(t, a + 0.5, 0.3));
    });
    S.flow(this.chg, this.line, live, 7, M.prog(t, 5.2, 0.5));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Rebuilding costs less than patching. The left half is keeping a legacy system: one block for the vulnerabilities
   published in 2020 and seven for 2026, which stack up as the figure counts to 7x. The right half is rebuilding it:
   the token cost, and under it a specification that sends patches to the system. Every figure and line is slide
   16's. */
registerSlide({
  id: 'rebuild',

  render(root) {
    const M = Mock, S = SSlide;
    root.classList.add('s-s', 's-rb');
    S.css();
    M.style('s-rb', `
      .s-rb .v { font: 700 150px/1 var(--sans); letter-spacing: -.04em; color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .s-rb .v.y { color: var(--yellow); }
      .s-rb .tx { font: 500 24px/1.35 var(--sans); color: var(--ink-2); }
      .s-rb .bk { fill: var(--ink); }
      .s-rb .yr { width: 140px; text-align: center; }
      .s-rb .dv { width: 1px; height: 470px; background: rgba(241,241,241,.22); }
    `);
    const ov = S.ov(root), block = (x, k) => M.svg('rect', { class: 'bk', x, y: 770 - k * 48, width: 140, height: 40, rx: 4 }, ov);
    this.b26 = [0, 1, 2, 3, 4, 5, 6].map((k) => block(320, k));
    this.patch = S.path(ov, 'M1300 770H1500', 'y');
    this.pp = [0, 1].map(() => S.pt(ov, '', 6));
    this.n = S.el(root, 'v', 540, 466, '1x');
    this.left = [block(150, 0), this.b26[0], this.n, S.el(root, 's-lab', 150, 388, 'Keeping a legacy system'), S.el(root, 'yr s-g', 150, 824, '2020'), S.el(root, 'yr s-g', 320, 824, '2026'),
      S.el(root, 'tx', 540, 640, 'as many vulnerabilities published in 2026 as in 2020. Each one is a patch to find, test and release.', 'width:390px'),
      S.el(root, 'dv', 990, 396), S.el(root, 's-lab', 1060, 388, 'Rebuilding it')];
    this.cost = [S.el(root, 'v y', 1060, 466, '&lt;$10K'), S.el(root, 'tx', 1060, 640, 'in tokens, on average, to re-platform an enterprise system.', 'width:640px')];
    this.ends = [S.el(root, 's-pill', 1060, 744, 'Specification', 'width:240px;justify-content:center'), S.el(root, 's-pill', 1500, 744, 'System', 'width:270px;justify-content:center')];
    this.keep = S.el(root, 's-g', 1060, 814, 'AI then works from each system’s specification to patch it and keep it current, so technical debt does not build up.', 'width:710px');
  },

  at(t) {
    const M = Mock, S = SSlide, live = M.abs(t);
    S.fade(this.left, t, 0.3);
    /* the 2026 column stacks up, and the figure counts its blocks */
    let n = 1;
    this.b26.forEach((b, k) => { if (!k) return; const o = M.prog(t, 1.0 + k * 0.35, 0.25); S.op(b, o); if (o > 0.5) n = k + 1; });
    this.n.textContent = `${n}x`;
    this.cost.forEach((el, i) => M.rise(el, t, 3.9 + i * 0.4, { dy: 14, dur: 0.7, fade: 0.6 }));
    S.fade(this.ends, t, 5.0, 0.5);
    M.draw(this.patch.el, t, 5.3, 0.5);
    M.rise(this.keep, t, 5.6, { dy: 10, dur: 0.6, fade: 0.5 });
    /* patches keep travelling from the specification to the system */
    S.flow(this.pp, this.patch, live, 2.6, M.prog(t, 5.8, 0.5));
  },
});
