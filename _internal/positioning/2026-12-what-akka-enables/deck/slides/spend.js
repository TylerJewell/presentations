/* Akka Optimize shows what every idea and every system costs. One picture that sets in whole with the headline: a
   thin table of ideas in the factory and systems in production, each with where it is, its tokens and its cost to
   date; under it, the first idea's cost by station, as nine columns that grow once. The figures are a sample. */
registerSlide({
  id: 'spend',
  act: 'risk',
  title: 'Akka Optimize shows what every idea and every system costs',
  transition: 'cross',
  beats: [
    { t: 5.0, say: "Every model call your factories and your systems make goes through Akka Optimize, which records its tokens and prices them. So every idea and every modernization has a known cost, from its first prompt to production, station by station, and every system in production has its cost to date. When a cost changes, Akka Optimize explains why: volume, model mix, prompt size, cache use, response size, and price. Every budget has an owner and a forecast, and the owner sets its thresholds in advance: notify, reroute, or block." },
  ],

  /* [name, where it is, tokens, cost] */
  ROWS: [
    ['Notices modernization', 'Implement', '324M', '$311.91'],
    ['Claims intake', 'Specify', '46M', '$42.80'],
    ['Fraud review', 'Clarify', '12M', '$11.30'],
    ['Loan decisions', 'In production', '2.1B', '$1,940'],
    ['Customer service agent', 'In production', '3.4B', '$2,710'],
  ],
  /* the first idea's cost by station; the parts add up to its $311.91 */
  STATIONS: [['Discover', 12.40], ['Specify', 18.75], ['Clarify', 6.10], ['Plan', 21.90], ['Tasks', 8.66], ['Implement', 181.30], ['Review', 30.20], ['Conform', 24.60], ['Ship', 8.00]],
  TX: 150, TW: 1620, TT: 392, RP: 56, CB: 930, CMAX: 120,

  render(root) {
    const M = Mock, { TX, TW, TT, RP, CB, CMAX } = this;
    root.classList.add('sl-sp');
    M.style('sl-sp', `
      .sl-sp .lab { font: 600 19px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-sp .rw { left: ${TX}px; width: ${TW}px; height: ${RP}px; }
      .sl-sp .rw .rl { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.2); }
      .sl-sp .rw span { position: absolute; top: 14px; font: 500 28px/1 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .sl-sp .rw span.n { left: 0; font-weight: 700; color: var(--ink); }
      .sl-sp .rw span.w { left: 640px; }
      .sl-sp .rw span.w.p { color: var(--green); }
      .sl-sp .rw span.k { right: 300px; text-align: right; font-variant-numeric: tabular-nums; }
      .sl-sp .rw span.c { right: 0; text-align: right; font-weight: 700; color: var(--yellow); font-variant-numeric: tabular-nums; }
      .sl-sp .end { left: ${TX}px; width: ${TW}px; height: 1px; background: rgba(241,241,241,.2); }
      .sl-sp .col { width: 64px; background: var(--yellow); border-radius: 3px 3px 0 0; transform-origin: bottom; }
      .sl-sp .cv { width: 160px; text-align: center; font: 600 19px/1 var(--sans); color: var(--ink-2); font-variant-numeric: tabular-nums; }
      .sl-sp .cn { width: 160px; text-align: center; font: 500 20px/1 var(--sans); color: var(--ink-3); white-space: nowrap; }
      .sl-sp .base { left: ${TX}px; top: ${CB}px; width: ${TW}px; height: 1px; background: rgba(241,241,241,.35); }
      .sl-sp .smp { font: 500 18px/1 var(--sans); color: var(--ink-3); white-space: nowrap; }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka Optimize shows what every idea', '<span class="tk-y">and every system costs.</span>']);

    /* the table of ideas and systems */
    this.hd = [
      M.mount(root, `<div class="lab" style="left:${TX}px;top:${TT - 36}px">Ideas and systems</div>`).root,
      M.mount(root, `<div class="lab" style="left:${TX + 640}px;top:${TT - 36}px">Where</div>`).root,
      M.mount(root, `<div class="lab" style="left:${TX + TW - 300 - 200}px;width:200px;text-align:right;top:${TT - 36}px">Tokens</div>`).root,
      M.mount(root, `<div class="lab" style="left:${TX + TW - 200}px;width:200px;text-align:right;top:${TT - 36}px">Cost to date</div>`).root,
    ];
    this.rows = this.ROWS.map(([n, w, k, c], i) => M.mount(root, `<div class="rw" style="top:${TT + i * RP}px"><div class="rl"></div>
      <span class="n">${n}</span><span class="w${w === 'In production' ? ' p' : ''}">${w}</span><span class="k">${k}</span><span class="c">${c}</span></div>`).root);
    this.end = M.mount(root, `<div class="end" style="top:${TT + this.ROWS.length * RP}px"></div>`).root;

    /* the first idea's cost by station */
    const ly = CB - CMAX - 70;
    this.chl = M.mount(root, `<div class="lab" style="left:${TX}px;top:${ly}px">Notices modernization, cost by station</div>`).root;
    this.smp = M.mount(root, `<div class="smp" style="left:${TX + TW - 300}px;width:300px;text-align:right;top:${ly}px">Sample figures</div>`).root;
    const max = Math.max(...this.STATIONS.map((s) => s[1])), step = TW / this.STATIONS.length;
    this.cols = this.STATIONS.map(([n, v], i) => {
      const cx = TX + step * i + step / 2, h = Math.max(3, (v / max) * CMAX);
      return {
        bar: M.mount(root, `<div class="col" style="left:${cx - 32}px;top:${CB - h}px;height:${h}px"></div>`).root,
        val: M.mount(root, `<div class="cv" style="left:${cx - 80}px;top:${CB - h - 28}px">$${v.toFixed(2)}</div>`).root,
        nm: M.mount(root, `<div class="cn" style="left:${cx - 80}px;top:${CB + 14}px">${n}</div>`).root,
      };
    });
    this.base = M.mount(root, `<div class="base"></div>`).root;
  },

  at(t) {
    const M = Mock;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* the table and the chart's frame set in with the headline; the station columns grow once */
    [this.smp, ...this.hd, ...this.rows, this.end, this.chl, this.base, ...this.cols.map((c) => c.nm)].forEach((el) => M.fade(el, t, 0.9, 0.6));
    this.cols.forEach((c, i) => {
      c.bar.style.transform = `scaleY(${M.ease.outCubic(M.prog(t, 1.2 + i * 0.06, 0.6)).toFixed(4)})`;
      M.fade(c.val, t, 1.5 + i * 0.06, 0.4);
    });
  },
});
