/* The nine slides drawn for the Akka Optimize page, in the sales deck's slide format: render(root) builds a slide on
   the 1920 x 1080 stage and at(t) writes every style for story time t, so a slide is a pure function of t.
   build_deck.py places this file after the deck's libraries and its slides `spend`, `optimize` and `shared`, and
   assets/overview-stage.js plays the slides.

   The visual language is the deck's: a black ground, hairline pills for a company's own things, a yellow outline for
   a part of Akka, grey capital labels, and points that travel a line for requests. Electric Green is a result inside
   its limit, Fire Red a crossed limit or a forecast over budget. The page sets the headline, so no slide draws one. */
(function () {
  const M = window.Mock;
  const O = (window.OSlide = {});
  const Y = [255, 206, 74], W = [241, 241, 241], K = [0, 0, 0], G = [166, 166, 166], GR = [114, 211, 91], R = [255, 84, 0];
  Object.assign(O, { Y, W, K, G, GR, R });
  O.mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * M.clamp(k))).join(',')})`;

  O.css = () => M.style('o-s', `
    .dk.o-s { font: 500 20px/1.2 var(--sans); }
    .o-s .o-ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; pointer-events: none; }
    .o-s .o-ln { fill: none; stroke: rgba(241,241,241,.38); stroke-width: 1.5; }
    .o-s .o-ln.y { stroke: var(--yellow); stroke-width: 2.5; }
    .o-s .o-ln.d { stroke-dasharray: 9 9; }
    .o-s .o-pt { fill: var(--ink); }
    .o-s .o-pt.y { fill: var(--yellow); }
    .o-s .o-pt.h { fill: #000; stroke: var(--ink); stroke-width: 2; }
    .o-s .o-lab { font: 600 19px/1.2 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
    .o-s .o-pill { box-sizing: border-box; height: 52px; border: 1.5px solid rgba(241,241,241,.7); border-radius: 26px; display: flex; align-items: center;
      padding: 0 24px; font: 600 25px/1 var(--sans); color: var(--ink); white-space: nowrap; background: #000; }
    .o-s .o-pill.y { border: 2px solid var(--yellow); }
    .o-s .o-box { box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 10px; background: #000; }
    .o-s .o-card { box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.4); border-radius: 10px; background: #000; }
    .o-s .o-h { font: 700 30px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); white-space: nowrap; text-align: center; }
    .o-s .o-b { font: 600 25px/1.2 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
    .o-s .o-t { font: 500 22px/1.3 var(--sans); color: var(--ink-2); }
    .o-s .o-g { font: 500 20px/1.3 var(--sans); color: var(--soft-grey); }
    .o-s .o-n { font: 500 24px/1 var(--sans); color: var(--ink-2); font-variant-numeric: tabular-nums; white-space: nowrap; text-align: right; }
    .o-s .o-n.c { font-weight: 700; color: var(--yellow); }
    .o-s .o-w { font: 700 18px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; }
    .o-s .o-w.ok { color: var(--green); }
    .o-s .o-w.bad { color: var(--red); }
    .o-s .o-w.dim { color: var(--soft-grey); }
    .o-s .o-w.y { color: var(--yellow); }
    .o-s .o-mk { fill: #000; stroke: var(--ink); stroke-linejoin: round; stroke-linecap: round; }
    .o-s .o-tk { fill: none; stroke: var(--green); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    .o-s .o-rl { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.2); }
  `);

  /** An element placed on the stage, or in any positioned parent. */
  O.el = (parent, cls, x, y, html = '', css = '') => M.mount(parent, `<div class="${cls}" style="position:absolute;left:${x}px;top:${y}px;${css}">${html}</div>`).root;
  /** A full-stage layer for lines, points and marks. */
  O.ov = (root) => root.appendChild(M.html('<svg class="o-ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
  O.path = (ov, d, cls = '') => { const el = M.svg('path', { class: `o-ln ${cls}`, d }, ov); return { el, len: el.getTotalLength() }; };
  O.pt = (ov, cls = '', r = 5) => M.svg('circle', { class: `o-pt ${cls}`, r, style: 'opacity:0' }, ov);
  O.xy = (c, x, y, o = 1) => { c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.style.opacity = M.clamp(+o).toFixed(3); };
  /** Puts a point at the share f of a path. */
  O.on = (c, p, f, o = 1) => { const q = p.el.getPointAtLength(M.clamp(f) * p.len); O.xy(c, q.x, q.y, o); };
  /** Points that keep travelling a path on the live clock, evenly spaced; back runs them from the end to the start. */
  O.flow = (dots, p, live, period, on, back) => dots.forEach((c, j) => {
    const f = ((live / period + j / dots.length) % 1 + 1) % 1;
    O.on(c, p, back ? 1 - f : f, on * Math.min(1, f / 0.1, (1 - f) / 0.1));
  });
  /** A point that travels a path once between two story times, fading in and out at its ends. */
  O.run = (c, p, t, a, b, back) => { const f = M.ease.inOutCubic(M.prog(t, a, b - a)), g = M.prog(t, a, b - a); O.on(c, p, back ? 1 - f : f, Math.min(1, g / 0.12, (1 - g) / 0.12)); };
  /** A person, in a 48 px box centred on (x, y), s times that size. */
  O.human = (ov, x, y, s = 1, sw = 2) => {
    const g = M.svg('g', { class: 'o-mk', transform: `translate(${x} ${y}) scale(${s})` }, ov);
    g.innerHTML = '<circle cy="-9" r="9"/><path d="M-18 21A18 17 0 0 1 18 21Z"/>';
    g.style.strokeWidth = (sw / s).toFixed(3);
    return g;
  };
  O.tick = (ov, x, y, s = 1) => M.svg('path', { class: 'o-tk', d: `M${x - 8 * s} ${y}l${5.5 * s} ${5.5 * s} ${10.5 * s} ${-12 * s}`, style: 'opacity:0' }, ov);
  O.fade = (els, t, start, dur = 0.6) => els.forEach((el) => M.fade(el, t, start, dur));
  O.op = (el, o) => { el.style.opacity = M.clamp(o).toFixed(3); };
  O.grow = (el, k) => { el.style.transform = `scaleX(${M.clamp(k).toFixed(4)})`; };
})();

/* ------------------------------------------------------------------------------------------------------------------
   Every model call passes through one gateway. Agents stand on the left, models on the right and the Akka gateway
   between them, and white points keep travelling every line. One request is followed in yellow: it crosses the
   gateway, a point drops into the record under the picture, and the record fills: who sent it, which model
   answered, its tokens in five classes and its cost. */
registerSlide({
  id: 'gateway',
  AGENTS: [470, 546, 622, 698],
  MODELS: [['Large model', 500], ['Mid-size model', 584], ['Small model', 668]],
  /* [class of token, its share of the longest bar] */
  CLASSES: [['Input', 0.92], ['Cache read', 0.34], ['Cache write', 0.1], ['Output', 0.28], ['Reasoning', 0.14]],
  GX: 790, GW: 300, GY: 430, GH: 308, CY: 836, CH: 118,

  render(root) {
    const M = Mock, O = OSlide, { GX, GW, GY, GH, CY, CH } = this, mid = GY + GH / 2;
    root.classList.add('o-s', 'o-gw');
    O.css();
    M.style('o-gw', `
      .o-gw .rec { width: 1620px; height: ${CH}px; }
      .o-gw .f { position: absolute; top: 20px; }
      .o-gw .f span { display: block; }
      .o-gw .f b { display: block; margin-top: 16px; font: 600 26px/1 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .o-gw .f b.c { margin-top: 10px; font: 700 36px/1 var(--sans); color: var(--yellow); font-variant-numeric: tabular-nums; }
      .o-gw .tk { position: absolute; top: 62px; width: 150px; }
      .o-gw .tk i { display: block; height: 10px; border-radius: 2px; background: var(--yellow); transform-origin: 0 50%; }
      .o-gw .tk span { display: block; margin-top: 10px; font: 500 19px/1 var(--sans); color: var(--ink-2); white-space: nowrap; }
    `);
    const ov = O.ov(root);
    this.ins = this.AGENTS.map((y, i) => { const gy = mid - 60 + i * 40; return O.path(ov, `M340 ${y}C560 ${y},570 ${gy},${GX} ${gy}`); });
    this.outs = this.MODELS.map(([, y], i) => { const gy = mid - 40 + i * 40; return O.path(ov, `M${GX + GW} ${gy}C${GX + GW + 200} ${gy},1290 ${y},1490 ${y}`); });
    this.drop = O.path(ov, `M${GX + GW / 2} ${GY + GH}V${CY}`);
    this.ai = this.ins.map(() => [O.pt(ov, '', 5), O.pt(ov, '', 5)]);
    this.ao = this.outs.map(() => [O.pt(ov, '', 5), O.pt(ov, '', 5)]);
    this.req = O.pt(ov, 'y', 8);
    this.dp = O.pt(ov, 'y', 7);
    this.frame = [O.el(root, 'o-lab', 150, 396, 'Your agents'), O.el(root, 'o-lab', 1490, 396, 'Models'),
      O.el(root, 'o-lab', 150, CY - 38, 'One record for each request'),
      ...this.AGENTS.map((y) => O.el(root, 'o-pill', 150, y - 26, 'Agent', 'width:190px;justify-content:center')),
      ...this.MODELS.map(([n, y]) => O.el(root, 'o-pill', 1490, y - 26, n, 'width:280px;justify-content:center')),
      O.el(root, 'o-box', GX, GY, '', `width:${GW}px;height:${GH}px`),
      O.el(root, 'o-h', GX, mid - 15, 'Akka gateway', `width:${GW}px`)];
    this.rec = O.el(root, 'rec o-card', 150, CY, `
      <div class="f" style="left:30px"><span class="o-lab">Sent by</span><b data-k="a">Agent</b></div>
      <div class="f" style="left:250px"><span class="o-lab">Answered by</span><b data-k="m">Large model</b></div>
      <div class="f" style="left:540px"><span class="o-lab">Tokens</span></div>
      ${this.CLASSES.map(([n, k], i) => `<div class="tk" style="left:${540 + i * 172}px"><i style="width:${Math.round(k * 150)}px"></i><span>${n}</span></div>`).join('')}
      <div class="f" style="left:1440px"><span class="o-lab">Cost</span><b class="c">$0.000</b></div>`);
    this.vals = [...this.rec.querySelectorAll('.f b:not(.c)')];
    this.cost = this.rec.querySelector('b.c');
    this.bars = [...this.rec.querySelectorAll('.tk')].map((el) => ({ bar: el.firstElementChild, name: el.lastElementChild }));
  },

  at(t) {
    const M = Mock, O = OSlide, live = M.abs(t);
    O.fade([...this.frame, this.rec, this.drop.el, ...this.ins.map((p) => p.el), ...this.outs.map((p) => p.el)], t, 0.3);
    /* every agent's requests cross the gateway to a model */
    const on = M.prog(t, 0.9, 0.5);
    this.ins.forEach((p, i) => O.flow(this.ai[i], p, live + i * 0.7, 3.2, on));
    this.outs.forEach((p, i) => O.flow(this.ao[i], p, live + i * 1.1 + 1.6, 3.2, on));
    /* one request is followed: into the gateway, on to a model, and down into the record */
    O.run(this.req, t < 2.7 ? this.ins[0] : this.outs[0], t, t < 2.7 ? 1.5 : 2.8, t < 2.7 ? 2.6 : 3.9);
    O.run(this.dp, this.drop, t, 2.8, 3.5);
    this.vals.forEach((el, i) => M.fade(el, t, 3.5 + i * 0.4, 0.4));
    this.bars.forEach((b, i) => {
      O.grow(b.bar, M.ease.outCubic(M.prog(t, 4.3 + i * 0.15, 0.5)));
      M.fade(b.name, t, 4.3 + i * 0.15, 0.4);
    });
    M.fade(this.cost, t, 5.1, 0.3);
    M.countUp(this.cost, t, 5.2, 1.0, 0, 0.035, (v) => '$' + v.toFixed(3));
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Know who spent every AI dollar. Four rows divide the same week: by team, by agent, by use case and by model. Each
   row is one bar cut into its parts, with a name and an amount under each part. A row's parts grow from the left in
   turn while the row's total counts up, and every row ends on the same total. The figures are a sample. */
registerSlide({
  id: 'owners',
  TOTAL: 4812,
  ROWS: [
    ['By team', [['Support', 2502], ['Lending', 1588], ['Compliance', 722]]],
    ['By agent', [['Applicant support', 2165], ['Eligibility assessor', 1203], ['Notice writer', 722], ['Other agents', 722]]],
    ['By use case', [['Applicant questions', 2165], ['Eligibility assessments', 1203], ['Notices', 722], ['Other use cases', 722]]],
    ['By model', [['Large model', 3371], ['Reasoning model', 982], ['Small model', 459]]],
  ],
  X: 150, W: 1620, Y0: 392, RH: 140, GAP: 5,

  render(root) {
    const M = Mock, O = OSlide, { X, W, Y0, RH, GAP, TOTAL } = this;
    root.classList.add('o-s', 'o-ow');
    O.css();
    M.style('o-ow', `
      .o-ow .seg { height: 14px; border-radius: 3px; background: var(--yellow); transform-origin: 0 50%; }
      .o-ow .nm b { display: block; font: 600 24px/1.15 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .o-ow .nm span { display: block; margin-top: 4px; font: 500 22px/1 var(--sans); color: var(--ink-2); font-variant-numeric: tabular-nums; }
      .o-ow .tot { width: 220px; text-align: right; font: 700 26px/1 var(--sans); color: var(--ink); font-variant-numeric: tabular-nums; }
    `);
    this.rows = this.ROWS.map(([name, parts], r) => {
      const top = Y0 + r * RH, room = W - GAP * (parts.length - 1);
      let x = X;
      const segs = parts.map(([n, v]) => {
        const w = v / TOTAL * room;
        const seg = { v, bar: O.el(root, 'seg', x.toFixed(1), top + 34, '', `width:${w.toFixed(1)}px`), nm: O.el(root, 'nm', x.toFixed(1), top + 60, `<b>${n}</b><span>$${M.fmt.int(v)}</span>`) };
        x += w + GAP;
        return seg;
      });
      return { lab: O.el(root, 'o-lab', X, top, name), tot: O.el(root, 'tot', X + W - 220, top - 6, '$0'), segs };
    });
  },

  at(t) {
    const M = Mock, O = OSlide;
    this.rows.forEach((row, r) => {
      const s = 0.5 + r * 1.3;
      M.fade(row.lab, t, s, 0.4); M.fade(row.tot, t, s, 0.4);
      let sum = 0;
      row.segs.forEach((seg, k) => {
        const p = M.ease.outCubic(M.prog(t, s + 0.2 + k * 0.3, 0.5));
        O.grow(seg.bar, p);
        M.rise(seg.nm, t, s + 0.3 + k * 0.3, { dy: 10, dur: 0.5, fade: 0.4 });
        sum += seg.v * p;
      });
      Talk.txt(row.tot, '$' + M.fmt.int(sum));
    });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every conversation and trace carries its cost. On the left a list of conversations, each with its turns, tokens and
   cost. The first one lights and a line runs from it to its trace on the right: the steps of one request as bars on
   one time axis, with the tokens and the cost of the model call. The figures are a sample. */
registerSlide({
  id: 'inspect',
  /* [the opening question, or none for a row drawn as two bars; turns; tokens; cost] */
  CONVS: [['Which documents do you still need?', '1', '11,412', '$0.034'], ['', '3', '31,900', '$0.097'], ['', '2', '20,480', '$0.061']],
  /* [step, where its bar starts, how long it is, tokens, cost] */
  STEPS: [['Agent', 0, 1, '', ''], ['Tool call', 0.06, 0.2, '', ''], ['Model call', 0.3, 0.66, '11,412', '$0.034']],
  Y0: 436, RH: 88,

  render(root) {
    const M = Mock, O = OSlide, { Y0, RH } = this;
    root.classList.add('o-s', 'o-in');
    O.css();
    M.style('o-in', `
      .o-in .cv { width: 740px; height: ${RH - 12}px; }
      .o-in .cv svg { position: absolute; left: 22px; top: 22px; }
      .o-in .cv .q { position: absolute; left: 74px; top: 24px; font: 500 21px/1.3 var(--sans); color: var(--ink); white-space: nowrap; }
      .o-in .cv u { position: absolute; left: 74px; height: 8px; border-radius: 4px; background: rgba(241,241,241,.28); }
      .o-in .cv .o-n { position: absolute; top: 26px; }
      .o-in .st { width: 810px; height: ${RH}px; }
      .o-in .st b { position: absolute; left: 0; top: 30px; }
      .o-in .st i { position: absolute; top: 36px; height: 16px; border-radius: 3px; background: var(--yellow); transform-origin: 0 50%; }
      .o-in .st .o-n { position: absolute; top: 32px; }
      .o-in .hd { text-align: right; }
    `);
    const ov = O.ov(root);
    this.link = M.svg('path', { class: 'o-ln y', d: `M892 ${Y0 + 38}H950` }, ov);
    const bubble = '<svg width="34" height="32" viewBox="0 0 34 32" fill="none" stroke="#F1F1F1" stroke-width="1.6" aria-hidden="true"><rect x="1" y="1" width="22" height="13" rx="6.5"/><rect x="11" y="18" width="22" height="13" rx="6.5"/></svg>';
    this.lhd = [O.el(root, 'o-lab', 150, 396, 'Conversations'), O.el(root, 'o-lab hd', 570, 396, 'Turns', 'width:80px'),
      O.el(root, 'o-lab hd', 660, 396, 'Tokens', 'width:110px'), O.el(root, 'o-lab hd', 780, 396, 'Cost', 'width:90px')];
    this.convs = this.CONVS.map(([q, turns, tok, cost], i) => O.el(root, 'cv o-card', 150, Y0 + i * RH, `${bubble}
      ${q ? `<span class="q">${q}</span>` : '<u style="top:26px;width:250px"></u><u style="top:44px;width:160px"></u>'}
      <span class="o-n" style="left:420px;width:80px">${turns}</span><span class="o-n" style="left:510px;width:110px">${tok}</span><span class="o-n c" style="left:630px;width:90px">${cost}</span>`));
    this.rhd = [O.el(root, 'o-lab', 960, 396, 'The trace of one request'), O.el(root, 'o-lab hd', 1530, 396, 'Tokens', 'width:110px'), O.el(root, 'o-lab hd', 1680, 396, 'Cost', 'width:90px')];
    this.steps = this.STEPS.map(([n, a, w, tok, cost], i) => {
      const el = O.el(root, 'st', 960, Y0 + i * RH - 6, `<div class="o-rl"></div><b class="o-b">${n}</b><i style="left:${170 + a * 350}px;width:${w * 350}px"></i>
        <span class="o-n" style="left:570px;width:110px">${tok}</span><span class="o-n c" style="left:720px;width:90px">${cost}</span>`);
      return { el, bar: el.querySelector('i'), figs: [...el.querySelectorAll('.o-n')] };
    });
    this.foot = O.el(root, 'o-g', 1130, Y0 + 3 * RH + 6, '2.78 seconds from the request to the answer', 'white-space:nowrap');
    this.end = O.el(root, '', 960, Y0 + 3 * RH - 6, '<div class="o-rl"></div>', 'width:810px;height:1px');
  },

  at(t) {
    const M = Mock, O = OSlide;
    O.fade(this.lhd, t, 0.3);
    this.convs.forEach((el, i) => M.rise(el, t, 0.5 + i * 0.18, { dy: 12, dur: 0.6, fade: 0.5 }));
    /* the first conversation is opened */
    const k = M.ease.css(M.prog(t, 1.6, 0.5));
    this.convs[0].style.borderColor = O.mix([96, 96, 96], O.Y, k);
    this.convs[0].style.boxShadow = `inset 0 0 0 ${k.toFixed(2)}px #FFCE4A`;
    M.draw(this.link, t, 2.0, 0.4);
    O.fade([...this.rhd, this.end, ...this.steps.map((s) => s.el)], t, 2.3, 0.5);
    this.steps.forEach((s, i) => {
      O.grow(s.bar, M.ease.outCubic(M.prog(t, 2.7 + i * 0.45, 0.5)));
      O.fade(s.figs, t, 4.2, 0.4);
    });
    M.fade(this.foot, t, 4.6, 0.4);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Every budget has an owner and a forecast. A chart of one month: the cost to date as a solid yellow line up to
   Today, and the forecast as a dashed line to the end of the month, red while it ends over the last threshold. Three
   hairlines cross the chart at 80%, 100% and 110% of the budget, each with the action the budget owner set. The
   month advances: the line crosses 80% and the first action lights, crosses 100% and the second lights, and the
   reroute flattens the line, so the forecast ends under the third threshold, which stays armed. */
registerSlide({
  id: 'budgets',
  OX: 200, OY: 900, XR: 1240, YT: 440, H: 360,
  /* today is day D0 when the chart opens and day D1 when it settles */
  D0: 15, D1: 26,
  /* cost as a share of the budget on day d: it rises at S1 a day, and at S2 a day once the reroute acts at 100% */
  S1: 0.62 / 15, S2: 0.006,
  /* [share of the budget, action, where its label stands, the word it takes once it has acted] */
  LEVELS: [[1.1, 'Block new requests', 490, ''], [1, 'Reroute to a smaller model', 590, 'Rerouted'], [0.8, 'Notify the owner', 690, 'Notified']],

  render(root) {
    const M = Mock, O = OSlide, { OX, OY, XR, YT } = this;
    root.classList.add('o-s', 'o-bg');
    O.css();
    M.style('o-bg', `
      .o-bg .lv { width: 440px; display: flex; align-items: baseline; gap: 16px; }
      .o-bg .lv b { flex: none; width: 82px; font: 700 32px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); font-variant-numeric: tabular-nums; }
      .o-bg .lv span { font: 600 25px/1.15 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .o-bg .lv em { position: absolute; left: 98px; top: 42px; font-style: normal; }
      .o-bg .key { display: flex; align-items: center; gap: 14px; font: 600 22px/1 var(--sans); color: var(--ink); white-space: nowrap; }
      .o-bg .key i { width: 44px; border-top: 4px solid var(--yellow); }
      .o-bg .key i + span + i { margin-left: 26px; border-top: 3px dashed var(--ink); }
      .o-bg .fc { stroke-width: 3; stroke-dasharray: 10 9; stroke-linecap: round; fill: none; }
      .o-bg .cl { fill: none; stroke: var(--yellow); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
      .o-bg .td { stroke: rgba(241,241,241,.5); stroke-width: 1.5; stroke-dasharray: 4 6; }
    `);
    const ov = O.ov(root), y = (p) => OY - p * this.H;
    this.axes = M.svg('path', { class: 'o-ln', d: `M${OX} ${YT}V${OY}H${XR}` }, ov);
    this.lines = this.LEVELS.map(([p, , ly]) => M.svg('path', { class: 'o-ln', d: `M${OX} ${y(p)}H${XR + 20}C${XR + 60} ${y(p)},${XR + 40} ${ly},${XR + 80} ${ly}` }, ov));
    this.today = M.svg('line', { class: 'td' }, ov);
    this.fc = M.svg('line', { class: 'fc' }, ov);
    this.cl = M.svg('path', { class: 'cl' }, ov);
    this.dot = M.svg('circle', { r: 7, fill: '#FFCE4A' }, ov);
    this.end = M.svg('circle', { r: 6 }, ov);
    this.who = O.human(ov, XR + 112, 404, 0.62, 2);
    this.labs = [O.el(root, 'o-lab', OX, 396, 'Cost, as a share of the budget'), O.el(root, 'o-lab', OX, OY + 16, 'Days of the month'),
      O.el(root, 'o-lab', XR + 140, 396, 'Budget owner'),
      O.el(root, 'key', OX + 30, 452, '<i></i><span>Cost to date</span><i></i><span>Forecast</span>')];
    this.ltd = O.el(root, 'o-lab', 0, OY + 16, 'Today', 'width:120px;text-align:center');
    this.levels = this.LEVELS.map(([p, act, ly, word]) => {
      const el = O.el(root, 'lv', XR + 96, ly - 20, `<b>${Math.round(p * 100)}%</b><span>${act}</span><em class="o-w dim">Armed</em>`);
      return { el, p, done: word, pct: el.children[0], word: el.children[2] };
    });
  },

  at(t) {
    const M = Mock, O = OSlide, { OX, OY, XR, H, S1, S2, D0, D1 } = this;
    const x = (d) => OX + d / 30 * (XR - OX), y = (p) => OY - p * H, D100 = 1 / S1;
    /* the story time at which the cost reaches a share of the budget; it stops short of the last threshold */
    const when = (p) => (p > 1 ? Infinity : 3.4 + (p / S1 - D0) / (D1 - D0) * 3.6);
    const cost = (d) => (d <= D100 ? S1 * d : 1 + S2 * (d - D100));
    M.draw(this.axes, t, 0.3, 0.8, 'inOutCubic');
    O.fade([...this.labs, ...this.lines, this.who, ...this.levels.map((l) => l.el)], t, 0.6);
    /* the month so far, then the days that follow */
    const d = t < 3.4 ? D0 * M.ease.outCubic(M.prog(t, 1.2, 1.4)) : M.lerp(D0, D1, M.prog(t, 3.4, 3.6)), c = cost(d);
    this.cl.setAttribute('d', `M${x(0)} ${y(0)}L${x(Math.min(d, D100)).toFixed(1)} ${y(cost(Math.min(d, D100))).toFixed(1)}${d > D100 ? `L${x(d).toFixed(1)} ${y(c).toFixed(1)}` : ''}`);
    this.cl.style.opacity = d > 0.05 ? 1 : 0;
    this.dot.setAttribute('cx', x(d).toFixed(1)); this.dot.setAttribute('cy', y(c).toFixed(1));
    this.dot.style.opacity = M.prog(t, 1.2, 0.2);
    const on = M.prog(t, 2.5, 0.4);
    this.today.setAttribute('x1', x(d).toFixed(1)); this.today.setAttribute('x2', x(d).toFixed(1));
    this.today.setAttribute('y1', (y(c) + 12).toFixed(1)); this.today.setAttribute('y2', OY);
    this.today.style.opacity = on; this.ltd.style.opacity = on;
    this.ltd.style.left = `${(x(d) - 60).toFixed(1)}px`;
    /* the forecast runs on at the rate of the day; after the reroute that rate is the lower one */
    const fe = M.lerp(c + S1 * (30 - d), c + S2 * (30 - d), M.ease.inOutCubic(M.prog(t, when(1), 0.9)));
    const ink = O.mix(O.W, O.R, (fe - 1.1) / 0.04);
    ['x1', 'y1', 'x2', 'y2'].forEach((a, i) => this.fc.setAttribute(a, [x(d), y(c), x(30), y(fe)][i].toFixed(1)));
    this.fc.style.stroke = ink; this.fc.style.opacity = on;
    this.end.setAttribute('cx', x(30)); this.end.setAttribute('cy', y(fe).toFixed(1));
    this.end.style.fill = ink; this.end.style.opacity = on;
    /* a threshold acts when the cost reaches it */
    this.levels.forEach((l) => {
      const k = M.ease.css(M.prog(t, when(l.p), 0.4));
      l.pct.style.color = O.mix(O.W, O.Y, k);
      l.word.style.color = O.mix(O.G, O.Y, k);
      Talk.txt(l.word, k > 0.5 ? l.done : 'Armed');
    });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   The gateway lowers cost before any model answers. Three kinds of request enter the Akka gateway from the left, and
   what each one costs stands on the right. A repeated request stops at the gateway and its stored answer returns: no
   tokens. The turns of one conversation reach the same model, and most of the prompt is billed at the cached rate.
   A new request reaches a model at the full rate. */
registerSlide({
  id: 'techniques',
  /* [request, what the gateway does, centre y] */
  ROWS: [['A repeated request', 'Returns the stored answer', 530], ['The next turn of a conversation', 'Keeps the same model', 660], ['A new request', 'Routes it to a model', 790]],
  GX: 800, GW: 340,

  render(root) {
    const M = Mock, O = OSlide, { GX, GW } = this;
    root.classList.add('o-s', 'o-tq');
    O.css();
    M.style('o-tq', `
      .o-tq .rq { width: 440px; font: 600 27px/1.15 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .o-tq .do { width: ${GW}px; text-align: center; font: 500 23px/1.2 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .o-tq .pay { width: 280px; }
      .o-tq .pay b { display: block; font: 700 30px/1 var(--sans); letter-spacing: -.02em; color: var(--green); white-space: nowrap; }
      .o-tq .pay .br { position: relative; height: 16px; }
      .o-tq .pay .br i { position: absolute; top: 0; bottom: 0; box-sizing: border-box; border-radius: 3px; transform-origin: 0 50%; }
      .o-tq .pay .br i.c { left: 0; width: 76%; border: 1.5px solid var(--ink); }
      .o-tq .pay .br i.f { background: var(--yellow); }
      .o-tq .pay span { display: block; margin-top: 12px; font: 500 20px/1.25 var(--sans); color: var(--ink-2); }
    `);
    const ov = O.ov(root), ys = this.ROWS.map((r) => r[2]);
    this.inl = ys.map((y) => O.path(ov, `M610 ${y}H${GX}`));
    this.outl = ys.map((y, i) => O.path(ov, `M${GX + GW} ${y}H1250`, i ? '' : 'd'));
    this.back = O.pt(ov, 'y', 7);
    this.inp = [[O.pt(ov, '', 6)], [O.pt(ov, '', 6), O.pt(ov, '', 6), O.pt(ov, '', 6)], [O.pt(ov, '', 6)]];
    this.outp = [[], [O.pt(ov, '', 6), O.pt(ov, '', 6), O.pt(ov, '', 6)], [O.pt(ov, '', 6)]];
    this.frame = [O.el(root, 'o-lab', 150, 396, 'Requests'), O.el(root, 'o-lab', 1490, 396, 'What you pay'),
      ...this.ROWS.map(([n, , y]) => O.el(root, 'rq', 150, y - 16, n)),
      O.el(root, 'o-box', GX, 430, '', `width:${GW}px;height:430px`), O.el(root, 'o-h', GX, 456, 'Akka gateway', `width:${GW}px`),
      ...this.ROWS.map(([, d, y]) => O.el(root, 'do', GX, y - 14, d)),
      O.el(root, 'o-pill', 1250, ys[1] - 26, 'Model', 'width:170px;justify-content:center'), O.el(root, 'o-pill', 1250, ys[2] - 26, 'Model', 'width:170px;justify-content:center'),
      O.el(root, 'o-g', 1250, ys[0] - 13, 'No model is called', 'white-space:nowrap;background:#000;padding:0 0 0 14px')];
    this.pay = [O.el(root, 'pay', 1490, ys[0] - 15, '<b>No tokens</b>'),
      O.el(root, 'pay', 1490, ys[1] - 8, '<div class="br"><i class="c"></i><i class="f" style="left:78%;width:22%"></i></div><span>The repeated part is billed at the cached rate</span>'),
      O.el(root, 'pay', 1490, ys[2] - 8, '<div class="br"><i class="f" style="left:0;width:100%"></i></div><span>The full rate</span>')];
    this.bars = [this.pay[1].querySelector('.c'), this.pay[1].querySelector('.f'), this.pay[2].querySelector('.f')];
    this.caps = [this.pay[1].lastElementChild, this.pay[2].lastElementChild];
  },

  at(t) {
    const M = Mock, O = OSlide, live = M.abs(t);
    O.fade([...this.frame, ...this.inl.map((p) => p.el), ...this.outl.map((p) => p.el)], t, 0.3);
    /* a repeated request goes in, and the stored answer comes back out */
    const on1 = M.prog(t, 1.0, 0.4), f = ((live / 3) % 1 + 1) % 1;
    O.on(this.inp[0][0], this.inl[0], f * 2, on1 * (f < 0.5 ? Math.min(1, f / 0.06, (0.5 - f) / 0.06) : 0));
    O.on(this.back, this.inl[0], 2 - f * 2, on1 * (f >= 0.5 ? Math.min(1, (f - 0.5) / 0.06, (1 - f) / 0.06) : 0));
    M.rise(this.pay[0], t, 2.4, { dy: 10, dur: 0.6, fade: 0.5 });
    /* the turns of one conversation reach the same model */
    const on2 = M.prog(t, 3.0, 0.4);
    O.flow(this.inp[1], this.inl[1], live, 2.4, on2); O.flow(this.outp[1], this.outl[1], live + 1.0, 2.4, on2);
    O.fade([this.pay[1]], t, 4.2, 0.3);
    O.grow(this.bars[0], M.ease.outCubic(M.prog(t, 4.3, 0.6))); O.grow(this.bars[1], M.ease.outCubic(M.prog(t, 4.8, 0.4)));
    M.fade(this.caps[0], t, 4.9, 0.4);
    /* a new request reaches a model and is paid for in full */
    const on3 = M.prog(t, 5.2, 0.4);
    O.flow(this.inp[2], this.inl[2], live + 0.4, 2.8, on3); O.flow(this.outp[2], this.outl[2], live + 1.6, 2.8, on3);
    O.fade([this.pay[2]], t, 5.9, 0.3);
    O.grow(this.bars[2], M.ease.outCubic(M.prog(t, 6.0, 0.7)));
    M.fade(this.caps[1], t, 6.5, 0.4);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Routing rules are tested on last week's requests. Three use cases stand on the left, each beside a cluster of marks
   for its requests, and every one runs through the Akka gateway to the large model. A draft rule writes into the
   gateway. Recorded requests run through it again, the first use case's new route to the small model draws as a
   dashed yellow line, and the card under the picture counts the requests that would change model, with the cost
   under each route. The figures are a sample. */
registerSlide({
  id: 'routing',
  CASES: [['Applicant questions', 480], ['Eligibility assessments', 600], ['Notices', 720]],
  MODELS: [['Large model', 540], ['Small model', 680]],
  RULE: ['Applicant questions', 'go to the small model'],
  GX: 820, GW: 320, CY: 826,

  render(root) {
    const M = Mock, O = OSlide, { GX, GW, CY } = this;
    root.classList.add('o-s', 'o-rt');
    O.css();
    M.style('o-rt', `
      .o-rt .mk { width: 9px; height: 9px; border-radius: 2px; background: rgba(241,241,241,.5); }
      .o-rt .rule { width: 276px; height: 150px; padding: 18px 20px; }
      .o-rt .rule b { display: block; margin-top: 14px; font: 600 23px/1.2 var(--sans); color: var(--ink); white-space: nowrap; min-height: 28px; }
      .o-rt .rule i { display: block; margin-top: 4px; font: 500 22px/1.2 var(--sans); font-style: normal; color: var(--ink-2); white-space: nowrap; }
      .o-rt .res { width: 1620px; height: 96px; }
      .o-rt .res div { position: absolute; top: 26px; display: flex; align-items: baseline; gap: 16px; white-space: nowrap; }
      .o-rt .res b { font: 700 42px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); font-variant-numeric: tabular-nums; }
      .o-rt .res b.y { color: var(--yellow); }
      .o-rt .res span { font: 500 24px/1 var(--sans); color: var(--ink-2); }
    `);
    const ov = O.ov(root), gy = [540, 600, 660];
    this.ins = this.CASES.map(([, y], i) => O.path(ov, `M606 ${y}C720 ${y},710 ${gy[i]},${GX} ${gy[i]}`));
    this.outs = gy.map((g) => O.path(ov, `M${GX + GW} ${g}C${GX + GW + 170} ${g},1300 540,1460 540`));
    this.route = O.path(ov, `M${GX + GW} ${gy[0]}C${GX + GW + 170} ${gy[0]},1300 680,1460 680`, 'y d');
    this.ai = this.ins.map(() => [O.pt(ov, '', 5), O.pt(ov, '', 5)]);
    this.ao = this.outs.map(() => [O.pt(ov, '', 5), O.pt(ov, '', 5)]);
    this.rp = [0, 1, 2, 3, 4].map(() => O.pt(ov, 'h', 5));
    this.rq = [0, 1, 2].map(() => O.pt(ov, 'y', 5.5));
    this.frame = [O.el(root, 'o-lab', 150, 396, 'Use cases, named by you'), O.el(root, 'o-lab', 1460, 396, 'Models'),
      O.el(root, 'o-lab', 150, CY - 38, 'Replayed on last week’s requests'),
      ...this.CASES.map(([n, y]) => O.el(root, 'o-pill', 266, y - 26, n, 'width:340px;justify-content:center')),
      ...this.MODELS.map(([n, y]) => O.el(root, 'o-pill', 1460, y - 26, n, 'width:270px;justify-content:center')),
      O.el(root, 'o-box', GX, 430, '', `width:${GW}px;height:296px`), O.el(root, 'o-h', GX, 454, 'Akka gateway', `width:${GW}px`)];
    /* each use case's requests: a cluster of marks, the same on every build */
    this.CASES.forEach(([, y], r) => { for (let i = 0; i < 15; i++) this.frame.push(O.el(root, 'mk', 150 + (i % 5) * 16 + Math.round(M.noise(r * 31 + i) * 4), y - 22 + Math.floor(i / 5) * 16 + Math.round(M.noise(r * 17 + i + 5) * 4))); });
    this.rule = O.el(root, 'rule o-card', GX + 22, 512, '<div class="o-lab">Draft rule</div><b></b><i></i>');
    this.rl = [this.rule.children[1], this.rule.children[2]];
    this.card = O.el(root, 'res o-card', 150, CY, `<div style="left:30px"><b>0</b><span>of 8,840 requests would change model</span></div>
      <div style="left:940px"><b>$217</b><span>as routed</span></div><div style="left:1250px"><b class="y">$27</b><span>under the draft rule</span></div>`);
    this.res = [...this.card.children];
    this.count = this.res[0].firstElementChild;
  },

  at(t) {
    const M = Mock, O = OSlide, live = M.abs(t);
    O.fade([...this.frame, this.card, ...this.ins.map((p) => p.el), ...this.outs.map((p) => p.el)], t, 0.3);
    const on = M.prog(t, 0.9, 0.5);
    this.ins.forEach((p, i) => O.flow(this.ai[i], p, live + i * 0.8, 3.4, on));
    this.outs.forEach((p, i) => O.flow(this.ao[i], p, live + i * 0.8 + 1.7, 3.4, on));
    /* the draft rule writes into the gateway */
    M.fade(this.rule, t, 1.8, 0.4);
    this.RULE.forEach((s, i) => Talk.txt(this.rl[i], s.slice(0, Math.round(s.length * M.prog(t, 2.3 + i * 0.7, 0.7)))));
    /* last week's requests run through it again, and the route the draft would give the first use case shows */
    const play = M.ramp(t, 3.7, 6.4, 0.4, 0.6);
    O.flow(this.rp, this.ins[0], live, 1.5, play);
    O.flow(this.rq, this.route, live + 0.3, 1.5, play);
    M.fade(this.route.el, t, 4.2, 0.6);
    M.fade(this.res[0], t, 4.2, 0.4);
    M.countUp(this.count, t, 4.4, 1.6, 0, 6190);
    M.fade(this.res[1], t, 6.1, 0.4); M.fade(this.res[2], t, 6.5, 0.4);
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   A new model starts with five percent. Two experiments, one above the other. In each, a use case's work reaches the
   Akka gateway and divides between the proven model and the new one; the new model's branch is as wide as its share.
   A track of four steps shows the share, with a person over each step someone approved, and two ranges show the
   limits the owner set, each with a point for the new model. The first experiment is approved step by step and is
   promoted. In the second the failures point leaves its range, the branch closes and the experiment is rolled back. */
registerSlide({
  id: 'experiments',
  /* [use case, centre y, [story time, share] for each change of share, the word it ends on, when] */
  ROWS: [['One use case', 520, [[1.2, 0.05], [2.6, 0.25], [3.6, 0.5], [4.6, 1]], 'Promoted', 5.3],
    ['Another use case', 760, [[5.9, 0.05], [7.5, 0]], 'Rolled back', 7.8]],
  STEPS: ['5%', '25%', '50%', '100%'],
  SX: 1262, SP: 74, LX: 1550, LW: 200, LIM: 0.66,

  render(root) {
    const M = Mock, O = OSlide, { SX, SP, LX, LW, LIM } = this;
    root.classList.add('o-s', 'o-ex');
    O.css();
    M.style('o-ex', `
      .o-ex .sv { width: 80px; text-align: center; font: 600 22px/1 var(--sans); color: var(--ink); font-variant-numeric: tabular-nums; }
      .o-ex .br { fill: none; stroke: rgba(241,241,241,.5); stroke-linecap: round; }
      .o-ex .zn { fill: none; stroke: rgba(241,241,241,.5); stroke-width: 1.5; }
      .o-ex .lm { stroke: var(--ink); stroke-width: 2.5; }
      .o-ex .tr { stroke: rgba(241,241,241,.4); stroke-width: 2; }
      .o-ex .tf { stroke: var(--yellow); stroke-width: 4; stroke-linecap: round; }
      .o-ex .nd { fill: #000; stroke: var(--ink); stroke-width: 2; }
    `);
    const ov = O.ov(root);
    this.head = [O.el(root, 'o-lab', SX - 20, 396, 'Share of the work'), O.el(root, 'o-lab', LX, 396, 'Limits you set')];
    this.rows = this.ROWS.map(([name, y, , word], r) => {
      const row = { y, frame: [] };
      row.feed = O.path(ov, `M410 ${y}H500`);
      row.old = M.svg('path', { class: 'br', d: `M730 ${y}C830 ${y},840 ${y - 48},940 ${y - 48}` }, ov);
      row.neu = M.svg('path', { class: 'br', d: `M730 ${y}C830 ${y},840 ${y + 48},940 ${y + 48}` }, ov);
      row.po = { el: row.old, len: row.old.getTotalLength() }; row.pn = { el: row.neu, len: row.neu.getTotalLength() };
      row.do = [O.pt(ov, '', 5), O.pt(ov, '', 5)]; row.dn = [O.pt(ov, '', 5), O.pt(ov, '', 5)];
      /* the steps: a track, a node for each share, and the person who approved it */
      row.track = M.svg('line', { class: 'tr', x1: SX, y1: y, x2: SX + 3 * SP, y2: y }, ov);
      row.fill = M.svg('line', { class: 'tf', x1: SX, y1: y, x2: SX, y2: y }, ov);
      row.nodes = this.STEPS.map((_, i) => M.svg('circle', { class: 'nd', cx: SX + i * SP, cy: y, r: 9 }, ov));
      row.people = this.STEPS.map((_, i) => (r || !i ? null : [O.human(ov, SX + i * SP - 8, y - 46, 0.56, 1.8), O.tick(ov, SX + i * SP + 16, y - 52, 0.9)]));
      /* the limits: a range, the limit as a tick across it, and the new model's point */
      row.limits = [y - 26, y + 40].map((ly) => {
        M.svg('line', { class: 'zn', x1: LX, y1: ly, x2: LX + LW, y2: ly }, ov);
        M.svg('line', { class: 'lm', x1: LX + LW * LIM, y1: ly - 11, x2: LX + LW * LIM, y2: ly + 11 }, ov);
        return M.svg('circle', { r: 8, cx: LX + LW * 0.3, cy: ly, style: 'opacity:0' }, ov);
      });
      row.frame = [O.el(root, 'o-pill', 150, y - 26, name, 'width:260px;justify-content:center'),
        O.el(root, 'o-box', 500, y - 34, '', 'width:230px;height:68px'), O.el(root, 'o-h', 500, y - 12, 'Akka gateway', 'width:230px;font-size:25px'),
        O.el(root, 'o-pill', 940, y - 74, 'Proven model', 'width:250px;justify-content:center'), O.el(root, 'o-pill', 940, y + 22, 'New model', 'width:250px;justify-content:center'),
        ...this.STEPS.map((s, i) => O.el(root, 'sv', SX + i * SP - 40, y + 22, s)),
        O.el(root, 'o-g', LX, y - 62, 'Cost'), O.el(root, 'o-g', LX, y + 4, 'Failures'), row.feed.el, row.track, ...row.nodes];
      row.word = O.el(root, `o-w ${r ? 'bad' : 'ok'}`, SX - 20, y + 66, word);
      row.note = r ? O.el(root, 'o-g', SX - 20, y + 92, 'The work returns to the proven model', 'white-space:nowrap') : null;
      return row;
    });
    this.zones = [...ov.querySelectorAll('.zn,.lm')];
  },

  at(t) {
    const M = Mock, O = OSlide, live = M.abs(t), { SX, SP, LX, LW } = this;
    O.fade([...this.head, ...this.zones], t, 0.3);
    this.rows.forEach((row, r) => {
      const [, , steps, , end] = this.ROWS[r];
      O.fade(row.frame, t, 0.3);
      /* the share the new model has now, and how far along the track that is */
      let share = 0, at = -1;
      steps.forEach(([s, v], i) => { const k = M.ease.inOutCubic(M.prog(t, s, 0.5)); share = M.lerp(share, v, k); at = v ? Math.max(at, i - 1 + k) : M.lerp(at, -1, k); });
      const show = M.ease.css(M.prog(t, 0.3, 0.6));
      row.old.style.strokeWidth = (1.5 + 6 * (1 - share)).toFixed(2); row.old.style.opacity = show;
      row.neu.style.strokeWidth = (1.5 + 6 * share).toFixed(2); row.neu.style.opacity = (show * (share > 0.001 ? 1 : 0.35)).toFixed(3);
      row.neu.style.strokeDasharray = share > 0.001 ? '' : '6 8';
      O.flow(row.do, row.po, live + r, 2.6, show * (share < 0.999 ? 1 : 0));
      O.flow(row.dn, row.pn, live + r + 0.7, 2.6, share > 0.001 ? 1 : 0);
      row.fill.setAttribute('x2', (SX + Math.max(0, at) * SP).toFixed(1));
      row.fill.style.opacity = at > 0 ? 1 : 0;
      row.nodes.forEach((n, i) => { const k = M.clamp(at - i + 1); n.style.fill = O.mix(O.K, O.Y, k); n.style.stroke = O.mix(O.W, O.Y, k); });
      row.people.forEach((p, i) => { if (!p) return; O.op(p[0], M.prog(t, steps[i][0] - 0.5, 0.25)); M.draw(p[1], t, steps[i][0] - 0.3, 0.25); });
      /* the new model's cost and its failures, each against its limit */
      const out = r ? M.ease.inOutCubic(M.prog(t, 6.6, 0.7)) : 0, seen = M.prog(t, steps[0][0] + 0.5, 0.3);
      row.limits.forEach((c, i) => {
        const k = i ? out : 0;
        c.setAttribute('cx', (LX + LW * M.lerp(i ? 0.38 : 0.3, 0.9, k)).toFixed(1));
        c.style.fill = O.mix(O.GR, O.R, (k - 0.4) / 0.2); c.style.opacity = seen;
      });
      M.fade(row.word, t, end, 0.4);
      if (row.note) M.fade(row.note, t, end + 0.3, 0.4);
    });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Your own work trains a model you own. Five stations from left to right: the requests the gateway recorded, a large
   model as the teacher, the owner's evaluations as the grader, a small chart of quality with the score the owner set,
   and the trained model on the owner's GPUs. The records stack, a point travels station to station, three ticks land
   on the grader, the first version stops under the line and the second rises past it, and the model takes its place.
   A line then returns to the records: the model's answers are recorded and train the next version. */
registerSlide({
  id: 'training',
  HEADS: [[150, 'Recorded requests'], [500, 'Teacher'], [840, 'Grader'], [1160, 'Quality'], [1500, 'Runs on your GPUs']],
  CY: 580, BASE: 690, LINE: 520,

  render(root) {
    const M = Mock, O = OSlide, { CY, BASE, LINE } = this;
    root.classList.add('o-s', 'o-tn');
    O.css();
    M.style('o-tn', `
      .o-tn .rb { width: 230px; height: 14px; border-radius: 3px; background: rgba(241,241,241,.55); }
      .o-tn .rb.y { background: var(--yellow); }
      .o-tn .col { width: 60px; border-radius: 3px 3px 0 0; transform-origin: 50% 100%; box-sizing: border-box; }
      .o-tn .col.a { border: 1.5px solid var(--soft-grey); border-bottom: 0; }
      .o-tn .col.b { background: var(--yellow); }
      .o-tn .vn { width: 60px; text-align: center; font: 600 22px/1 var(--sans); color: var(--ink); }
    `);
    const ov = O.ov(root);
    this.links = [O.path(ov, `M380 ${CY}H500`), O.path(ov, `M730 ${CY}H840`), O.path(ov, `M1090 ${CY}H1160`), O.path(ov, `M1420 ${CY}H1500`)];
    this.loop = O.path(ov, `M1635 660V790H265V690`);
    this.axis = [M.svg('path', { class: 'o-ln', d: `M1160 ${BASE}H1420` }, ov), M.svg('path', { class: 'o-ln d', d: `M1160 ${LINE}H1420`, style: 'stroke:#F1F1F1' }, ov)];
    this.runner = this.links.map(() => O.pt(ov, 'y', 7));
    this.back = [O.pt(ov, 'y', 6), O.pt(ov, 'y', 6), O.pt(ov, 'y', 6)];
    this.pass = O.tick(ov, 1375, 462, 1.4);
    this.frame = [...this.HEADS.map(([x, n]) => O.el(root, 'o-lab', x, 396, n)),
      O.el(root, 'o-pill', 500, CY - 26, 'Large model', 'width:230px;justify-content:center'),
      O.el(root, 'o-card', 840, CY - 70, '<div class="o-b" style="text-align:center;margin-top:22px">Your evaluations</div>', 'width:250px;height:140px'),
      O.el(root, 'o-g', 1160, LINE - 34, 'The score you set', 'white-space:nowrap'),
      O.el(root, 'o-card', 1500, CY - 80, '', 'width:270px;height:160px'), ...this.links.map((p) => p.el), ...this.axis];
    this.ticks = [915, 965, 1015].map((x) => O.tick(O.ov(root), x, 606, 1.3));
    this.recs = [0, 1, 2, 3, 4, 5, 6].map((i) => O.el(root, 'rb', 150, 478 + i * 30));
    this.next = O.el(root, 'rb y', 150, 448);
    this.v1 = [O.el(root, 'col a', 1215, 585, '', `height:${BASE - 585}px`), O.el(root, 'vn', 1215, BASE + 12, 'v1')];
    this.v2 = [O.el(root, 'col b', 1345, 490, '', `height:${BASE - 490}px`), O.el(root, 'vn', 1345, BASE + 12, 'v2')];
    this.mine = [O.el(root, 'o-pill y', 1530, CY - 52, 'Your model', 'width:210px;justify-content:center'),
      O.el(root, 'o-g', 1500, CY + 22, 'Trained on your data.', 'width:270px;text-align:center')];
    this.note = O.el(root, 'o-g', 265, 804, 'Its answers are recorded and train the next version.', 'width:1370px;text-align:center;font-size:22px');
  },

  at(t) {
    const M = Mock, O = OSlide, live = M.abs(t);
    O.fade(this.frame, t, 0.3);
    this.recs.forEach((el, i) => M.rise(el, t, 0.6 + (6 - i) * 0.12, { dy: 10, dur: 0.5, fade: 0.4 }));
    /* the records go to the teacher, and its answers to the grader */
    [1.8, 2.6, 4.3, 7.1].forEach((s, i) => O.run(this.runner[i], this.links[i], t, s, s + 0.6));
    this.ticks.forEach((tk, i) => M.draw(tk, t, 3.3 + i * 0.4, 0.3));
    /* the first version stops under the score the owner set; the second rises past it */
    const grow = (el, k) => { el.style.transform = `scaleY(${M.clamp(k).toFixed(4)})`; };
    grow(this.v1[0], M.ease.outCubic(M.prog(t, 4.9, 0.7))); M.fade(this.v1[1], t, 4.9, 0.4);
    grow(this.v2[0], M.ease.outCubic(M.prog(t, 5.9, 0.9))); M.fade(this.v2[1], t, 5.9, 0.4);
    M.draw(this.pass, t, 6.8, 0.3);
    this.mine.forEach((el, i) => M.rise(el, t, 7.6 + i * 0.3, { dy: 10, dur: 0.6, fade: 0.5 }));
    /* its answers are recorded too */
    M.draw(this.loop.el, t, 8.2, 1.4, 'inOutCubic');
    M.fade(this.note, t, 8.8, 0.5);
    O.flow(this.back, this.loop, live, 5.4, M.prog(t, 9.6, 0.5));
    M.rise(this.next, t, 9.7, { dy: -10, dur: 0.6, fade: 0.5 });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Serve models on your own GPUs. The Akka gateway stands at the left. Two serving endpoints run on GPU pools the owner
   controls: an open-weight model and the owner's trained model. Requests travel from the gateway to each endpoint.
   Each endpoint takes a price set from what its GPUs cost, and a row of GPU hours by pool fills under them. */
registerSlide({
  id: 'serving',
  EP: [['Open-weight model', 'GPU pool A', 470], ['Your model', 'GPU pool B', 640]],
  render(root) {
    const M = Mock, O = OSlide;
    root.classList.add('o-s', 'o-sv');
    O.css();
    M.style('o-sv', `.o-sv .gb { height: 14px; border-radius: 3px; background: var(--yellow); transform-origin: 0 50%; }`);
    const ov = O.ov(root);
    this.heads = [O.el(root, 'o-lab', 150, 396, 'Gateway'), O.el(root, 'o-lab', 700, 396, 'Serving on your GPUs'), O.el(root, 'o-lab', 1360, 396, 'Price')];
    this.gw = O.el(root, 'o-pill y', 150, 555 - 26, 'Akka gateway', 'width:260px;justify-content:center');
    this.links = this.EP.map(([, , y]) => O.path(ov, `M410 555C560 555 560 ${y + 48} 700 ${y + 48}`));
    this.runs = this.EP.map((_, i) => [0, 1, 2].map(() => O.pt(ov, 'y', 6)));
    this.cards = this.EP.map(([m, pool, y]) => O.el(root, 'o-card', 700, y, `<div class="o-b" style="margin:20px 0 0 26px">${m}</div><div class="o-g" style="margin:6px 0 0 26px">${pool}</div>`, 'width:520px;height:110px'));
    this.prices = this.EP.map(([, , y]) => O.el(root, 'o-g', 1360, y + 34, 'Set from what its GPUs cost', 'white-space:nowrap;color:#F1F1F1'));
    this.plinks = this.EP.map(([, , y]) => O.path(ov, `M1220 ${y + 48}H1340`));
    this.hl = O.el(root, 'o-lab', 700, 800, 'GPU hours by pool');
    this.bars = [[1040, 0.9], [1040, 0.55]].map(([x], i) => O.el(root, 'gb', x, 800 + i * 26, '', 'width:520px'));
    this.bl = ['A', 'B'].map((n, i) => O.el(root, 'o-g', 1580, 792 + i * 26, n));
  },
  at(t) {
    const M = Mock, O = OSlide, live = M.abs(t);
    O.fade([...this.heads, this.gw], t, 0.3);
    this.links.forEach((p, i) => M.draw(p.el, t, 0.8 + i * 0.3, 0.8));
    this.cards.forEach((el, i) => M.rise(el, t, 1.2 + i * 0.4, { dy: 12, dur: 0.6, fade: 0.5 }));
    this.runs.forEach((d, i) => O.flow(d, this.links[i], live, 2.4, M.prog(t, 2.2 + i * 0.3, 0.4)));
    this.plinks.forEach((p, i) => M.draw(p.el, t, 3.4 + i * 0.3, 0.5));
    this.prices.forEach((el, i) => M.rise(el, t, 3.7 + i * 0.3, { dy: 8, dur: 0.5, fade: 0.4 }));
    M.fade(this.hl, t, 4.6, 0.4);
    [0.9, 0.55].forEach((k, i) => { this.bars[i].style.transform = `scaleX(${(k * M.ease.outCubic(M.prog(t, 4.9 + i * 0.3, 1.0))).toFixed(4)})`; M.fade(this.bl[i], t, 5.2 + i * 0.3, 0.4); });
  },
});

/* ------------------------------------------------------------------------------------------------------------------
   Cost falls while accuracy and performance hold. On the left a thin ledger of three changes: what each was estimated
   to save a day, what it saved, and the result. On the right the first change before and after: the cost of one
   request, the time to answer, the evaluations passed and the month-end forecast. The ledger's rows rise, the
   realized figures count up and each result lands; the before column sets in and the after column follows. The
   figures are a sample. */
registerSlide({
  id: 'proof',
  /* [change, estimate, realized, result, its colour] */
  LEDGER: [['A use case moved to a small model', '$248 to $279', 262, 'Within estimate', 'ok'],
    ['A prompt read from the cache', '$60 to $80', 52, 'Short of estimate', 'dim'],
    ['A second use case moved', '$120 to $150', 0, 'Rolled back', 'bad']],
  /* [measure, before, after] */
  PAIRS: [['Cost of one request', '$0.035', '$0.0044'], ['Time to answer', '1.3 s', '0.41 s'], ['Evaluations passed', '', ''], ['Budget forecast', 'Over', 'Within']],
  Y0: 436, RH: 92,

  render(root) {
    const M = Mock, O = OSlide, { Y0, RH } = this;
    root.classList.add('o-s', 'o-pf');
    O.css();
    M.style('o-pf', `
      .o-pf .rw { height: ${RH}px; }
      .o-pf .rw > * { position: absolute; top: 30px; }
      .o-pf .rw .o-rl { top: 0; }
      .o-pf .rw .o-w { top: 34px; }
      .o-pf .rw .o-n.c { font-size: 27px; top: 28px; }
      .o-pf .lg > .o-b { top: 17px; }
      .o-pf .lg > .o-w { top: 54px; }
      .o-pf .rw .o-n.w { color: var(--ink); font-weight: 700; }
      .o-pf .hd { text-align: right; }
    `);
    const ov = O.ov(root);
    this.lhd = [O.el(root, 'o-lab', 150, 396, 'Change and result'), O.el(root, 'o-lab hd', 670, 396, 'Estimated a day', 'width:250px'),
      O.el(root, 'o-lab hd', 950, 396, 'Realized a day', 'width:230px')];
    this.ledger = this.LEDGER.map(([n, est, , res, cls], i) => {
      const el = O.el(root, 'rw lg', 150, Y0 + i * RH, `<div class="o-rl"></div><b class="o-b">${n}</b><span class="o-n" style="left:520px;width:250px">${est}</span>
        <span class="o-n c" style="left:800px;width:230px">${i < 2 ? '$0' : '–'}</span><span class="o-w ${cls}">${res}</span>`, 'width:1030px');
      return { el, est: el.children[2], real: el.children[3], res: el.children[4] };
    });
    this.lend = O.el(root, '', 150, Y0 + 3 * RH, '<div class="o-rl"></div>', 'width:1030px;height:1px');
    this.rhd = [O.el(root, 'o-lab', 1310, 396, 'First change'), O.el(root, 'o-lab hd', 1500, 396, 'Before', 'width:120px'), O.el(root, 'o-lab hd', 1650, 396, 'After', 'width:120px')];
    this.pairs = this.PAIRS.map(([n, a, b], i) => {
      const cls = i === 3 ? ['o-w bad', 'o-w ok'] : ['o-n', `o-n ${i ? 'w' : 'c'}`];
      const el = O.el(root, 'rw', 1310, Y0 + i * RH, `<div class="o-rl"></div><span class="o-t" style="white-space:nowrap">${n}</span>
        <span class="${cls[0]}" style="right:150px">${a}</span><span class="${cls[1]}" style="right:0">${b}</span>`, 'width:460px');
      return { el, name: el.children[1], a: el.children[2], b: el.children[3] };
    });
    this.rend = O.el(root, '', 1310, Y0 + 4 * RH, '<div class="o-rl"></div>', 'width:460px;height:1px');
    /* the same evaluations pass before and after: three ticks in each column */
    const ty = Y0 + 2 * RH + 44;
    this.tk = [[1552, 1578, 1604], [1702, 1728, 1754]].map((xs) => xs.map((x) => O.tick(ov, x, ty, 0.95)));
  },

  at(t) {
    const M = Mock, O = OSlide;
    O.fade([...this.lhd, this.lend], t, 0.3);
    this.ledger.forEach((r, i) => {
      M.rise(r.el, t, 0.5 + i * 0.25, { dy: 12, dur: 0.6, fade: 0.5 });
      M.fade(r.est, t, 1.2 + i * 0.25, 0.4);
      M.fade(r.real, t, 2.0 + i * 0.3, 0.3);
      if (i < 2) M.countUp(r.real, t, 2.0 + i * 0.3, 1.0, 0, this.LEDGER[i][2], (v) => '$' + Math.round(v));
      M.fade(r.res, t, 3.2 + i * 0.3, 0.4);
    });
    O.fade([...this.rhd, this.rend], t, 4.2, 0.4);
    this.pairs.forEach((p, i) => {
      O.fade([p.el], t, 4.2, 0.4);
      M.fade(p.name, t, 4.3 + i * 0.12, 0.4);
      M.fade(p.a, t, 4.8 + i * 0.15, 0.4);
      M.fade(p.b, t, 5.6 + i * 0.3, 0.4);
    });
    this.tk[0].forEach((k, i) => M.draw(k, t, 5.1 + i * 0.08, 0.25));
    this.tk[1].forEach((k, i) => M.draw(k, t, 6.2 + i * 0.08, 0.25));
  },
});
