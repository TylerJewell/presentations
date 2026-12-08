/* Inside Akka Specify. The slide opens on the frame the factory slide ends on, without its table: the inputs on the
   left, the Akka Specify box with its rail of nine stations and the ideas travelling it on the same live clock, and
   the production system on the right. Once the dissolve is over, the inputs and the output fade and the box opens out
   to the gutters and down the stage. As it opens, its stations regroup over four panels, so each panel sits under the
   stations it shows; the ideas keep travelling the rail. Each panel builds on its beat and holds, its stations lit
   yellow while it builds.
   Discover: two thin columns, what the research studies (competitors, alternatives, substitutes, inspiration and the
   status quo) and the types of built-in probe; each lights in turn, the one running in yellow.
   Specify, Clarify: a screen mock in hairlines, two more behind it, takes the company's style (a palette and a type
   specimen under it) and is approved.
   Plan, Tasks, Implement: four lanes of tasks in groups, each on the model suited to it, the parallel groups filling together, over a token meter
   that fills toward its allowance; past the 85% mark the work still running continues on a smaller model, drawn as a
   thinner bar.
   Review, Conform, Ship: eight exit conditions turn green, with a line on what they check, and the status turns from
   not ready to ready to ship; then
   the migration plan, a thin table of its six numbered parts and the strategies each can run, lights row by
   row. */
registerSlide({
  id: 'phases',
  act: 'specify',
  title: 'Akka Specify discovers, plans, tests and ships every system',
  transition: 'cross',
  beats: [
    { t: 6.4, say: "Inside Akka Specify, every station does work a coding assistant does not. Discovery starts with research: the competitors, the alternatives and substitutes, the products that inspire the idea, and what happens if nothing is built. For an existing system, built-in probes run against a copy of it, and each probe asks one question. The clock probe finds behaviour that changes with time alone, such as expiry and scheduling. The adverse probe withdraws a dependency and records how the system fails. The answers probe asks the old and the new system the same question and compares what they return. Every finding records the evidence that settled it." },
    { t: 9.8, say: "For every screen, Akka Specify creates mocks in your style and experience guidelines, and your team approves them before any code is written." },
    { t: 13.8, say: "The plan breaks the work into phases, and each phase has an acceptance test and a rollback. For a modernization, the plan names the cutover and how traffic returns to the old system. Tasks run in parallel wherever they can, and each runs on the cheapest, fastest model suited to it, within a token allowance. When work reaches 85 percent of its allowance, it moves to a smaller model." },
    { t: 18.6, say: "Nothing ships until every exit condition passes. Where a new system replaces an old one, an optional migration plan takes each capability through six parts, and each part runs the strategy that suits it: a strangler fig or a parallel run to replace the system, shadow traffic or a canary to move its traffic, change data capture or dual writes to move its data, then proof that the two systems are equivalent, a rollback path, and the decommissioning of the old system." },
  ],

  STATIONS: ['Discover', 'Specify', 'Clarify', 'Plan', 'Tasks', 'Implement', 'Review', 'Conform', 'Ship'],
  /* the factory slide's box, and the box it opens into */
  Y: 500, BX: 540, BW: 980, BH: 210, OX: 1570,
  TOP1: 340, BX1: 150, BW1: 1620, BH1: 598,
  /* the rail sits RY0 under the top of the factory slide's box and RY1 under the top of the open one */
  RY0: 119, RY1: 92,
  /* the four panels [left, right], the panel each station sits over, the top of the pictures, and the line the
     captions stand on: they differ in length, so they share a bottom edge just inside the box */
  PANELS: [[190, 510], [550, 850], [890, 1190], [1230, 1730]],
  GROUP: [0, 1, 1, 2, 2, 2, 3, 3, 3],
  PT: 498, CB: 922,
  CAPTIONS: ['Research looks for inspiration. Probes study existing systems.', 'Mocks follow your style and experience guidelines.',
    'Tasks run in parallel, each on the cheapest suitable model.', 'An optional migration plan details how traffic and data move from an old system to a new one.'],
  EXIT: 'Exit conditions ensure conformance to risk, security, architecture, privacy, and functional requirements.',
  /* what discovery studies: the options in its landscape and the inspiration a person names (ai-marketplace
     commands/discover landscape), and the types of its built-in probes (akka/cli internal/discovery/probe.go) */
  STUDY: [['Research', ['Competitors', 'Alternatives', 'Substitutes', 'Inspiration', 'Status quo']],
    ['Probes', ['Interface', 'Behaviour', 'Comparison', 'Confidence', 'Appearance']]],
  /* the task groups of the plan: lanes in each group and its width; the second and fourth run in parallel */
  GROUPS: [[1, 64], [3, 112], [1, 64], [4, 112]],
  /* the migration plan: its parts in order, and strategies each can run */
  PLAN: [['Replacement strategy', ['Strangler fig', 'Phased', 'Big bang']],
    ['Traffic movement', ['Shadow', 'Canary', 'Blue-green']],
    ['Data movement', ['Change capture', 'Dual write', 'Outbox']],
    ['Proof of equivalence', ['Differential', 'Golden master', 'Formal']],
    ['Rollback', ['Route flip', 'Fenced drain', 'Restore']],
    ['Decommission', ['Read-only', 'Archive', 'Retire']]],

  render(root) {
    const M = Mock, { Y, BX, BW, BH, OX, PT, CB } = this;
    root.classList.add('sl-ph');
    M.style('sl-ph', `
      .sl-ph .mk { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-ph .mk path { fill: none; stroke: rgba(241,241,241,.55); stroke-width: 2; }
      .sl-ph .mk path.y { stroke: var(--yellow); }
      .sl-ph .mk .dv { stroke: rgba(241,241,241,.22); stroke-width: 1; }
      .sl-ph .mk .lane { fill: none; stroke: rgba(241,241,241,.35); stroke-width: 1.5; }
      .sl-ph .mk .done { fill: var(--ink); }
      .sl-ph .mk .wf { fill: #000; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .sl-ph .mk .wb { fill: #000; stroke: rgba(241,241,241,.3); stroke-width: 1.5; }
      .sl-ph .mk .ws { fill: rgba(241,241,241,.22); }
      .sl-ph .in { left: 150px; display: flex; align-items: center; gap: 14px; font: 700 34px/1.05 var(--sans); letter-spacing: -.015em; color: var(--ink); white-space: nowrap; }
      .sl-ph .bx { box-sizing: border-box; border: 2px solid var(--ink); border-radius: 8px; }
      .sl-ph .bx h3 { position: absolute; left: 28px; top: 22px; margin: 0; font: 700 34px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .sl-ph .rail { height: 1.5px; background: rgba(241,241,241,.4); }
      .sl-ph .st { width: 0; height: 0; }
      .sl-ph .st i { position: absolute; left: -6px; top: -6px; width: 12px; height: 12px; border-radius: 50%; background: var(--ink); }
      .sl-ph .st span { position: absolute; left: 0; top: 22px; transform: translateX(-50%); font: 500 20px/1 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .sl-ph .id { left: 0; top: 0; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--yellow); }
      .sl-ph .out { left: ${OX}px; top: ${Y - 40}px; display: flex; flex-direction: column; gap: 14px; }
      .sl-ph .out i { width: 64px; height: 64px; border-radius: 6px; background: var(--yellow); }
      .sl-ph .out b { font: 700 30px/1.1 var(--sans); letter-spacing: -.015em; color: var(--ink); white-space: nowrap; }
      .sl-ph .cap { top: auto; bottom: ${1080 - CB}px; margin: 0; font: 500 22px/1.3 var(--sans); color: var(--ink); text-wrap: balance; }
      .sl-ph .lb { font: 600 13px/1 var(--sans); letter-spacing: .16em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-ph .stat { font: 600 20px/1 var(--sans); white-space: nowrap; }
      .sl-ph .xt { margin: 0; font: 500 19px/1.35 var(--sans); color: var(--ink-2); }
      .sl-ph .pr { display: grid; grid-template-columns: 1fr 1fr; column-gap: 20px; }
      .sl-ph .pr .lb { height: 30px; }
      .sl-ph .pr .p { height: 40px; display: flex; align-items: center; border-top: 1px solid rgba(241,241,241,.16); font: 500 19px/1 var(--sans); color: var(--soft-grey); white-space: nowrap; }
      .sl-ph .sw { display: flex; align-items: center; gap: 10px; }
      .sl-ph .sw i { width: 20px; height: 20px; border-radius: 50%; }
      .sl-ph .sw b { margin-left: 6px; font: 700 28px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .sl-ph .pl { display: grid; grid-template-columns: 234px 1fr; }
      .sl-ph .pl > div { height: 34px; display: flex; align-items: center; border-top: 1px solid rgba(241,241,241,.16); white-space: nowrap; }
      .sl-ph .pl .hd { height: 30px; border-top: none; }
      .sl-ph .pl .nm { font: 500 19px/1 var(--sans); color: var(--ink-2); }
      .sl-ph .pl .nm i { width: 24px; font: 600 15px/1 var(--sans); font-style: normal; color: var(--soft-grey); }
      .sl-ph .pl .sg { gap: 14px; font: 500 15px/1 var(--sans); color: var(--soft-grey); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka Specify discovers, plans, tests', '<span class="tk-y">and ships every system.</span>']);

    const svg = M.html('<svg class="mk" viewBox="0 0 1920 1080" aria-hidden="true"></svg>');
    root.appendChild(svg);
    const S = (tag, a) => M.svg(tag, a, svg);

    /* the factory slide's frame: its inputs, their connectors, the box, the rail, and the output */
    const ys = [Y - 60, Y + 60];
    this.ins = [[Icons.idea(56), 'An idea', ys[0]], [Icons.system(56), 'An existing<br>system', ys[1]]].map(([ic, s, y]) =>
      M.mount(root, `<div class="in" style="top:${y - 28}px;height:56px">${ic}<span>${s}</span></div>`).root);
    this.lin = ys.map((y, i) => S('path', { d: `M${i ? 432 : 352} ${y} H470 C505 ${y},${BX - 25} ${Y},${BX} ${Y}` }));
    this.bx = M.mount(root, `<div class="bx"><h3>Akka Specify</h3></div>`).root;
    this.rail = M.mount(root, `<div class="rail"></div>`).root;
    this.sts = this.STATIONS.map((n) => M.mount(root, `<div class="st"><i></i><span>${n}</span></div>`).root);
    this.ids = [0, 1, 2, 3, 4, 5].map(() => M.mount(root, `<div class="id"></div>`).root);
    this.lout = S('path', { class: 'y', d: `M${BX + BW} ${Y} H${OX - 20}` });
    this.out = M.mount(root, `<div class="out"><i></i><b>A production<br>system</b></div>`).root;

    /* where the stations settle: spread evenly across the middle of the panel they sit over */
    this.sx1 = this.STATIONS.map((_, i) => {
      const g = this.GROUP[i], [a, b] = this.PANELS[g], n = this.GROUP.filter((x) => x === g).length, j = this.GROUP.slice(0, i).filter((x) => x === g).length;
      const pitch = Math.min(150, (b - a - 60) / Math.max(1, n - 1));
      return (a + b) / 2 + (j - (n - 1) / 2) * pitch;
    });
    this.dvs = [0, 1, 2].map((i) => {
      const x = (this.PANELS[i][1] + this.PANELS[i + 1][0]) / 2;
      return S('line', { class: 'dv', x1: x, y1: PT - 12, x2: x, y2: CB });
    });
    this.caps = this.PANELS.map(([a, b], i) => M.mount(root, `<p class="cap" style="left:${a}px;width:${b - a}px">${this.CAPTIONS[i]}</p>`).root);

    /* Discover: what the research covers beside the types of probe, as two thin columns */
    const [p0, p1] = this.PANELS[0];
    const col = ([n, list]) => `<div><div class="lb">${n}</div>${list.map((p) => `<div class="p">${p}</div>`).join('')}</div>`;
    this.pr = M.mount(root, `<div class="pr" style="left:${p0}px;top:${PT + 46}px;width:${p1 - p0}px">${this.STUDY.map(col).join('')}</div>`).root;
    this.pills = [...this.pr.querySelectorAll('.p')];

    /* Specify, Clarify: a screen mock in hairlines with two behind it, the style guide under it, and the approval */
    const [m0, m1] = this.PANELS[1], wx = m0, wy = PT + 46, ww = m1 - m0 - 30, wh = 176;
    this.mk = {
      back: [2, 1].map((k) => S('rect', { class: 'wb', x: wx + 15 * k, y: wy - 15 * k, width: ww, height: wh, rx: 6 })),
      win: [S('rect', { class: 'wf', x: wx, y: wy, width: ww, height: wh, rx: 6 }), S('line', { class: 'wf', x1: wx, y1: wy + 22, x2: wx + ww, y2: wy + 22 }),
        ...[0, 1, 2].map((k) => S('circle', { class: 'ws', cx: wx + 14 + k * 12, cy: wy + 11, r: 3.5 }))],
      /* the wireframe: a side rail, a title, three cards, and a chart line */
      parts: [S('rect', { class: 'ws', x: wx + 10, y: wy + 32, width: 40, height: wh - 42, rx: 3 }),
        S('rect', { class: 'ws', x: wx + 62, y: wy + 34, width: 110, height: 12, rx: 2 }),
        ...[0, 1, 2].map((k) => S('rect', { class: 'ws', x: wx + 62 + k * ((ww - 72) / 3), y: wy + 58, width: (ww - 72) / 3 - 8, height: 46, rx: 3 })),
        S('polyline', { points: `${wx + 64},${wy + 160} ${wx + 104},${wy + 138} ${wx + 140},${wy + 148} ${wx + 180},${wy + 122} ${wx + ww - 14},${wy + 130}`, fill: 'none', stroke: 'rgba(241,241,241,.5)', 'stroke-width': 2 })],
      /* the style, wiped on at full colour over the first card and the title */
      paint: [S('rect', { x: wx + 62, y: wy + 58, width: 0, height: 46, rx: 3, fill: 'var(--yellow)', 'data-w': (ww - 72) / 3 - 8 }),
        S('rect', { x: wx + 62, y: wy + 34, width: 0, height: 12, rx: 2, fill: 'var(--ink)', 'data-w': 110 })],
      tick: [S('circle', { cx: wx + ww, cy: wy, r: 13, fill: 'var(--green)' }), S('path', { d: `M${wx + ww - 6} ${wy} l4 4 l8 -9`, fill: 'none', stroke: '#000', 'stroke-width': 2.4 })],
    };
    this.mk.sw = M.mount(root, `<div class="sw" style="left:${wx}px;top:${wy + wh + 30}px">${['var(--yellow)', 'var(--ink)', 'var(--cyan)', '#6b6b6b', '#2a2a2a'].map((c) => `<i style="background:${c}"></i>`).join('')}<b>Aa</b></div>`).root;
    this.mk.swl = M.mount(root, `<div class="lb" style="left:${wx}px;top:${wy + wh + 66}px">Your style guide</div>`).root;

    /* Plan, Tasks, Implement: lanes of tasks in groups, and the token meter under them */
    const [q0, q1] = this.PANELS[2], LH = 26, LG = 13, GG = 14, LT = PT + 16;
    const total = this.GROUPS.reduce((s, [, w]) => s + w, 0), scale = (q1 - q0) / (total + GG * (this.GROUPS.length - 1));
    this.p2 = { blocks: [], spans: [] };
    let gx = q0, acc = 0;
    this.GROUPS.forEach(([n, w], g) => {
      const bw = w * scale;
      this.p2.spans.push([acc / total, (acc + w) / total]);
      for (let k = 0; k < n; k++) {
        const y = LT + k * (LH + LG);
        this.p2.blocks.push({
          g, x: gx, y, w: bw,
          o: S('rect', { class: 'lane', x: gx, y, width: bw, height: LH, rx: 3 }),
          f: S('rect', { class: 'done', x: gx, y, width: 0, height: LH, rx: 3 }),
          s: S('rect', { class: 'done', x: gx, y: y + LH * 0.3, width: 0, height: LH * 0.4, rx: 2 }),
        });
      }
      gx += bw + GG * scale; acc += w;
    });
    const my = LT + 4 * (LH + LG) + 70, mw = q1 - q0, tx = q0 + 0.85 * mw;
    this.p2.meter = {
      w: mw,
      track: S('rect', { class: 'lane', x: q0, y: my, width: mw, height: 14, rx: 7 }),
      fill: S('rect', { x: q0, y: my, width: 0, height: 14, rx: 7, fill: 'var(--yellow)' }),
      tick: S('line', { x1: tx, y1: my - 10, x2: tx, y2: my + 24, stroke: 'var(--ink)', 'stroke-width': 2 }),
    };
    this.p2.tlab = M.mount(root, `<div class="lb" style="right:${1920 - tx - 2}px;top:${my - 30}px;color:var(--ink-2)">85%: a smaller model</div>`).root;
    this.p2.lab = M.mount(root, `<div class="lb" style="left:${q0}px;top:${my + 34}px">Token allowance</div>`).root;

    /* Review, Conform, Ship: exit conditions and the status, then the optional migration plan as a thin table */
    const [r0, r1] = this.PANELS[3];
    this.p3 = { conds: [...Array(8)].map((_, i) => S('circle', { cx: r0 + 10 + i * 28, cy: PT + 10, r: 10, fill: 'none', stroke: 'rgba(241,241,241,.5)', 'stroke-width': 1.5 })) };
    this.p3.not = M.mount(root, `<div class="stat" style="left:${r0 + 8 * 28 + 10}px;top:${PT}px;color:var(--ink-2)">Not ready</div>`).root;
    this.p3.ready = M.mount(root, `<div class="stat" style="left:${r0 + 8 * 28 + 10}px;top:${PT}px;color:var(--green)">Ready to ship</div>`).root;
    this.p3.xt = M.mount(root, `<p class="xt" style="left:${r0}px;top:${PT + 34}px;width:${r1 - r0}px">${this.EXIT}</p>`).root;
    this.p3.pl = M.mount(root, `<div class="pl" style="left:${r0}px;top:${PT + 96}px;width:${r1 - r0}px">
      <div class="hd lb">Migration plan</div><div class="hd lb">Strategies</div>
      ${this.PLAN.map(([n, ss]) => `<div class="nm"><i>${this.PLAN.findIndex((r) => r[0] === n) + 1}</i>${n}</div><div class="sg">${ss.map((x) => `<span>${x}</span>`).join('')}</div>`).join('')}</div>`).root;
    this.p3.rows = this.PLAN.map((_, i) => {
      const nm = this.p3.pl.children[2 + 2 * i], sg = this.p3.pl.children[3 + 2 * i];
      return { nm, num: nm.querySelector('i') };
    });
  },

  at(t) {
    const M = Mock, B = this.beats;
    const span = (a, b) => M.clamp((t - a) / (b - a));
    const io = M.ease.inOutCubic, out3 = M.ease.outCubic;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* once the dissolve from the factory slide is over (0.8 s at the deck's double speed), the box opens out to the
       gutters, up and down the stage, and its stations regroup over the panels, while the inputs and output fade */
    const k = io(span(1.7, 3.1)), lerp = (a, b) => a + (b - a) * k;
    const bx = lerp(this.BX, this.BX1), bw = lerp(this.BW, this.BW1), top = lerp(this.Y - this.BH / 2, this.TOP1);
    const bh = lerp(this.BH, this.BH1), ry = top + lerp(this.RY0, this.RY1);
    Object.assign(this.bx.style, { left: `${bx}px`, top: `${top}px`, width: `${bw}px`, height: `${bh}px` });
    const fadeOut = (1 - span(1.5, 2.2)).toFixed(3);
    [...this.ins, this.out, ...this.lin, this.lout].forEach((el) => { el.style.opacity = fadeOut; });

    /* the panels and their stations: each panel builds from the end of the previous beat to its own */
    const P = [[3.1, B[0].t - 0.3], [B[0].t + 0.3, B[1].t - 0.3], [B[1].t + 0.3, B[2].t - 0.3], [B[2].t + 0.3, B[3].t - 0.3]];
    const sx0 = this.STATIONS.map((_, i) => this.BX + 60 + (i * (this.BW - 120)) / 8);
    const sx = sx0.map((x, i) => lerp(x, this.sx1[i]));
    this.sts.forEach((el, i) => {
      const [a, b] = P[this.GROUP[i]], on = Math.min(span(a, a + 0.4), 1 - span(b, b + 0.6));
      Object.assign(el.style, { left: `${sx[i]}px`, top: `${ry + 1}px` });
      el.querySelector('i').style.background = on > 0.5 ? 'var(--yellow)' : 'var(--ink)';
      el.querySelector('span').style.color = on > 0.5 ? 'var(--ink)' : 'var(--ink-2)';
    });
    Object.assign(this.rail.style, { left: `${sx[0]}px`, top: `${ry}px`, width: `${sx[8] - sx[0]}px` });
    this.dvs.forEach((el) => M.fade(el, t, 2.9, 0.5));
    this.caps.forEach((el, i) => M.rise(el, t, P[i][0] + 0.2, { dy: 10 }));

    /* the ideas keep travelling the rail on the live clock, as on the factory slide */
    const lap = 9, live = M.abs(t);
    this.ids.forEach((el, i) => {
      const f = (((live + i * (lap / this.ids.length)) % lap) + lap) % lap / lap;
      Object.assign(el.style, { left: `${sx[0] + f * (sx[8] - sx[0])}px`, top: `${ry + 1}px`, opacity: Math.min(1, f / 0.04, (1 - f) / 0.06).toFixed(3) });
    });

    /* Discover: the research and then the probes light one after another, the one running in yellow */
    const [a1, b1] = P[0], d1 = (b1 - a1 - 0.8) / this.pills.length;
    M.fade(this.pr, t, a1, 0.5);
    this.pills.forEach((el, i) => {
      const s0 = a1 + 0.5 + i * d1, lit = span(s0, s0 + 0.15), run = lit * (1 - span(s0 + d1, s0 + d1 + 0.15));
      el.style.color = run > 0.5 ? 'var(--yellow)' : lit > 0.5 ? 'var(--ink)' : 'var(--soft-grey)';
    });

    /* Specify, Clarify: the screens draw in, the wireframe builds, the style guide comes on and the mock takes it,
       then the approval */
    const [a2] = P[1], mk = this.mk;
    [...mk.back, ...mk.win].forEach((el) => M.fade(el, t, a2, 0.5));
    mk.parts.forEach((el, i) => M.fade(el, t, a2 + 0.4 + 0.12 * i, 0.3));
    [mk.sw, mk.swl].forEach((el) => M.fade(el, t, a2 + 1.0, 0.4));
    const styled = span(a2 + 1.5, a2 + 1.9);
    mk.paint.forEach((el) => el.setAttribute('width', (el.dataset.w * io(styled)).toFixed(1)));
    mk.parts[5].setAttribute('stroke', styled > 0.5 ? 'var(--yellow)' : 'rgba(241,241,241,.5)');
    const ok = span(a2 + 2.2, a2 + 2.45).toFixed(3);
    mk.tick.forEach((el) => { el.style.opacity = ok; });

    /* Plan and tasks: the groups fill in order, a parallel group's lanes together; the meter follows the work, and
       past its 85% mark the work still running continues as a thinner bar, on a smaller model */
    const [a3, b3] = P[2], p2 = this.p2, w2 = out3(span(a3 + 0.4, b3)), cross = 0.85 / 0.95;
    p2.blocks.forEach((bk) => {
      const [g0, g1] = p2.spans[bk.g], f = M.clamp((w2 - g0) / (g1 - g0)), fc = M.clamp((cross - g0) / (g1 - g0));
      bk.o.style.opacity = M.clamp((t - a3) / 0.5).toFixed(3);
      bk.f.setAttribute('width', (bk.w * Math.min(f, fc)).toFixed(1));
      bk.s.setAttribute('x', (bk.x + bk.w * fc).toFixed(1));
      bk.s.setAttribute('width', (bk.w * Math.max(0, f - fc)).toFixed(1));
    });
    [p2.meter.track, p2.meter.tick, p2.lab, p2.tlab].forEach((el) => M.fade(el, t, a3, 0.5));
    p2.meter.fill.setAttribute('width', (p2.meter.w * 0.95 * w2).toFixed(1));

    /* Ship: the exit conditions pass one by one and the status turns; then the migration plan lights row by row,
       in the order of its parts */
    const [a4, b4] = P[3], p3 = this.p3;
    p3.conds.forEach((el, i) => {
      el.style.opacity = M.clamp((t - a4) / 0.5).toFixed(3);
      const on = span(a4 + 0.4 + i * 0.14, a4 + 0.52 + i * 0.14) > 0.5;
      el.setAttribute('fill', on ? 'var(--green)' : 'none');
      el.setAttribute('stroke', on ? 'var(--green)' : 'rgba(241,241,241,.5)');
    });
    const rd = span(a4 + 1.55, a4 + 1.85);
    p3.not.style.opacity = (M.clamp((t - a4) / 0.5) * (1 - rd)).toFixed(3);
    p3.ready.style.opacity = rd.toFixed(3);
    M.rise(p3.xt, t, a4 + 0.2, { dy: 10 });
    M.fade(p3.pl, t, a4 + 0.3, 0.5);
    const st = a4 + 1.9, step = (b4 - st - 0.3) / p3.rows.length;
    p3.rows.forEach(({ nm, num }, i) => {
      const on = span(st + i * step, st + i * step + 0.2) > 0.5;
      nm.style.color = on ? 'var(--ink)' : 'var(--ink-2)';
      num.style.color = on ? 'var(--yellow)' : 'var(--soft-grey)';
    });
  },
});
