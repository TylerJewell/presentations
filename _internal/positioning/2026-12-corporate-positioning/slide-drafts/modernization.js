/* Draft for slide 3. A modernization before Akka and with Akka, drawn as two timelines on one time axis. The phases
   name the rows on the left: Plan, Budget, Build, Test, Migrate. Before Akka, each phase is a long grey bar in a
   staircase that crosses the whole stage, and each bar is filled with the people doing that phase's work. With Akka,
   the same staircase is compressed into the first stretch of the axis: short yellow bars, each ending on one yellow
   person, who makes that phase's decision. The freed width on each row carries what Akka changes in that phase, in
   words taken from the deck's other slides. Before builds on the first beat, the compressed staircase on the second,
   the changes on the third. Everything stays. The headline and subtitle are drafts. */
registerSlide({
  id: 'modernization',
  act: 'legacy',
  title: 'Akka accelerates every phase of a modernization',
  transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. Before Akka, a modernization ran phase after phase over months or years, and people did the work of every phase." },
    { t: 8.0, say: "Draft. With Akka, the same phases run in under a week. AI does the work, and people make the decision that closes each phase." },
    { t: 13.0, say: "Draft. Every phase runs faster." },
  ],

  PHASES: ['Plan', 'Budget', 'Build', 'Test', 'Migrate'],
  /* [start, end] of each phase as a fraction of the axis, and the people drawn in it before Akka */
  BEFORE: [[0, 0.17, 4], [0.12, 0.26, 3], [0.24, 0.66, 14], [0.54, 0.87, 10], [0.8, 1, 6]],
  AFTER: [[0, 0.035], [0.02, 0.05], [0.04, 0.09], [0.06, 0.11], [0.09, 0.13]],
  /* what changes in each phase, in the words of the slide named */
  CHANGE: ['Research looks for inspiration. Probes study existing systems.',              // phases
    'Akka Optimize shows what every idea and every system costs.',                          // spend
    'AI writes less, and reviewers review less.',                                           // less
    'Every system passes conformance testing before it reaches production.',               // correctness
    'An optional migration plan details how traffic and data move from an old system to a new one.'], // phases
  X0: 450, W: 1320, H1: 384, H2: 690, PITCH: 52, BH: 36,

  person(h, cls) {
    return `<svg class="mo-p ${cls}" viewBox="0 0 24 28" width="${(h * 24 / 28).toFixed(1)}" height="${h}" aria-hidden="true">`
      + '<circle cx="12" cy="7" r="5.5"/><path d="M2 27c0-6.6 4.5-11 10-11s10 4.4 10 11z"/></svg>';
  },

  render(root) {
    const M = Mock, { X0, W, H1, H2, PITCH, BH } = this;
    root.classList.add('sl-mo');
    M.style('sl-mo', `
      .sl-mo .st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); }
      .sl-mo .hd { left: ${X0}px; display: flex; align-items: baseline; gap: 22px; white-space: nowrap; }
      .sl-mo .hd .lb { font: 600 20px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-mo .hd .du { font: 700 30px/1 var(--sans); letter-spacing: -.015em; color: var(--ink); }
      .sl-mo .hd .du.y { color: var(--yellow); }
      .sl-mo .pn { left: var(--gut); width: 260px; height: ${BH}px; display: flex; align-items: center;
        font: 600 19px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-mo .bb { height: ${BH}px; box-sizing: border-box; border-radius: 6px; background: rgba(241,241,241,.10); border: 1.5px solid rgba(241,241,241,.30);
        display: flex; align-items: center; gap: 6px; padding: 0 10px; overflow: hidden; transform-origin: 0 50%; }
      .sl-mo .ab { height: ${BH}px; box-sizing: border-box; border-radius: 6px; background: rgba(255,206,74,.16); border: 2px solid var(--yellow); transform-origin: 0 50%; }
      .sl-mo .mo-p { display: block; flex: none; fill: var(--soft-grey); }
      .sl-mo .mo-p.y { fill: var(--yellow); }
      .sl-mo .dp { height: ${BH}px; display: flex; align-items: center; }
      .sl-mo .ch { height: ${BH}px; display: flex; align-items: center; font: 500 23px/1 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-mo .ax { left: ${X0}px; width: ${W}px; height: 0; border-top: 1px solid rgba(241,241,241,.22); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka accelerates every phase', '<span class="tk-y">of a modernization.</span>']);
    this.st = M.mount(root, '<p class="st">AI does the work of each phase, and people make each decision.</p>').root;

    const row = (top, i) => top + 46 + i * PITCH;
    this.h1 = M.mount(root, `<div class="hd" style="top:${H1}px"><span class="lb">Before Akka</span><span class="du">Months or years</span></div>`).root;
    this.h2 = M.mount(root, `<div class="hd" style="top:${H2}px"><span class="lb">With Akka</span><span class="du y">Under a week</span></div>`).root;
    this.pn = [H1, H2].flatMap((top) => this.PHASES.map((p, i) => M.mount(root, `<div class="pn" style="top:${row(top, i)}px">${p}</div>`).root));
    this.ax = [H1, H2].map((top) => M.mount(root, `<div class="ax" style="top:${row(top, 5) - 8}px"></div>`).root);

    this.bb = this.BEFORE.map(([a, b, n], i) => M.mount(root, `<div class="bb" style="left:${X0 + a * W}px;top:${row(H1, i)}px;width:${(b - a) * W}px">${this.person(24, '').repeat(n)}</div>`).root);
    this.ab = this.AFTER.map(([a, b], i) => M.mount(root, `<div class="ab" style="left:${X0 + a * W}px;top:${row(H2, i)}px;width:${(b - a) * W}px"></div>`).root);
    this.dp = this.AFTER.map(([, b], i) => M.mount(root, `<div class="dp" style="left:${X0 + b * W + 8}px;top:${row(H2, i)}px">${this.person(28, 'y')}</div>`).root);
    this.ch = this.CHANGE.map((s, i) => M.mount(root, `<div class="ch" style="left:${X0 + 0.175 * W}px;top:${row(H2, i)}px">${s}</div>`).root);
  },

  at(t) {
    const M = Mock, B = this.beats;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.fade(this.st, t, 1.3, 0.6);

    /* before Akka: each phase grows across the axis in turn, slowly */
    M.fade(this.h1, t, 1.6, 0.5);
    this.pn.slice(0, 5).forEach((el) => M.fade(el, t, 1.6, 0.5));
    M.fade(this.ax[0], t, 1.6, 0.5);
    this.bb.forEach((el, i) => { const s = 2.0 + i * 0.5; el.style.opacity = M.prog(t, s, 0.2); el.style.transform = `scaleX(${M.p(t, s, 0.9, 'inOutCubic').toFixed(3)})`; });

    /* with Akka: the same phases, compressed, each closed by one person's decision */
    M.fade(this.h2, t, B[0].t + 0.2, 0.5);
    this.pn.slice(5).forEach((el) => M.fade(el, t, B[0].t + 0.2, 0.5));
    M.fade(this.ax[1], t, B[0].t + 0.2, 0.5);
    this.ab.forEach((el, i) => { const s = B[0].t + 0.6 + i * 0.12; el.style.opacity = M.prog(t, s, 0.1); el.style.transform = `scaleX(${M.p(t, s, 0.3, 'outCubic').toFixed(3)})`; });
    this.dp.forEach((el, i) => M.rise(el, t, B[0].t + 1.4 + i * 0.15, { dy: 8, dur: 0.5, fade: 0.4 }));

    /* what changes in each phase, in the freed width */
    this.ch.forEach((el, i) => M.rise(el, t, B[1].t + 0.3 + i * 0.3, { dy: 8 }));
  },
});
