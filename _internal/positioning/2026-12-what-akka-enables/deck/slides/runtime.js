/* Every system Akka builds is durable, resilient and kept current. One picture that settles: a region holding a grid
   of systems, many teams' systems on one infrastructure, and beside it a second region on another cloud, drawn dashed
   as the option it is, joined by a replication link with points travelling both ways (active-active). On the second beat an update sweeps across
   the systems on the live clock, one column at a time, region after region, and keeps sweeping: each system it passes
   is ringed in white as it takes the new version, which shows rolling updates and patching reaching every system.
   Below, a thin table of five rows names what the infrastructure provides. It sets in with the headline. */
registerSlide({
  id: 'runtime',
  act: 'platform',
  title: 'Every system Akka builds is durable, resilient and kept current',
  transition: 'cross',
  beats: [
    { t: 4.0, say: "Every system Akka builds runs on the Akka runtime, in your environment. The runtime keeps each system's state through failures and scales with load, and it runs systems at more than five million transactions a second. Many systems run in one region. When a system needs more, you can run it in several regions, across clouds, active-active, for six nines of availability. If a region fails, its systems recover in under a minute and no data is lost." },
    { t: 8.4, say: "The infrastructure also keeps every system current. Many systems share one operated infrastructure. New versions roll out with no downtime, and a security patch reaches every system at once. A rebuilt system stays current for as long as it runs." },
  ],

  /* the two regions, and the grid of systems in each */
  RG: [[150, 'Region A, one cloud'], [1050, 'Region B, another cloud']], RW: 720, RY: 360, RH: 236, COLS: 8, ROWS_N: 3, SQ: 34, GAP: 22,
  ROWS: [
    ['Resilience', 'The runtime keeps every system durable through failures, at over 5M transactions a second.'],
    ['Active-active', 'Run a system across regions and clouds, for six nines of availability.'],
    ['Rolling updates', 'New versions roll out across the systems with no downtime.'],
    ['Multi-tenant', 'Many systems run on the same shared infrastructure, lowering the cost to operate any single service.'],
    ['Instant patching', 'A security patch reaches every system at once.'],
  ],
  TOP: 640, PITCH: 62,

  render(root) {
    const M = Mock, { RW, RY, RH, COLS, ROWS_N, SQ, GAP } = this;
    root.classList.add('sl-rt');
    M.style('sl-rt', `
      .sl-rt .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-rt .ov .ln { stroke: rgba(241,241,241,.45); stroke-width: 1.5; }
      .sl-rt .ov .dt { fill: var(--yellow); }
      .sl-rt .rg { width: ${RW}px; height: ${RH}px; top: ${RY}px; box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 8px; }
      .sl-rt .rg b { position: absolute; left: 24px; top: 20px; font: 600 19px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--yellow); }
      .sl-rt .rg.op { border-style: dashed; }
      .sl-rt .sq { width: ${SQ}px; height: ${SQ}px; border-radius: 4px; background: var(--yellow); }
      .sl-rt .sq i { position: absolute; left: -7px; top: -7px; right: -7px; bottom: -7px; border: 2px solid var(--ink); border-radius: 8px; opacity: 0; }
      .sl-rt .aa { top: ${RY + RH / 2 - 76}px; line-height: 1.4 !important; left: ${150 + RW}px; width: ${1050 - 150 - RW}px; text-align: center; font: 600 17px/1 var(--sans); letter-spacing: .12em;
        text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-rt .rw { left: 150px; width: 1620px; height: ${this.PITCH}px; }
      .sl-rt .rw .rl { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.22); }
      .sl-rt .rw .lb { position: absolute; left: 0; top: 21px; font: 600 19px/1.2 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-rt .rw .tx { position: absolute; left: 340px; top: 15px; margin: 0; font: 500 27px/1.2 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-rt .end { left: 150px; width: 1620px; height: 1px; background: rgba(241,241,241,.22); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Every system Akka builds is durable,', '<span class="tk-y">resilient and kept current.</span>']);

    /* the regions and their systems; columns are numbered across both regions, left to right, for the sweep */
    const gw = COLS * SQ + (COLS - 1) * GAP, gh = ROWS_N * SQ + (ROWS_N - 1) * GAP;
    this.rgs = this.RG.map(([x, n]) => M.mount(root, `<div class="rg" style="left:${x}px"><b>${n}</b></div>`).root);
    this.sqs = [];
    this.RG.forEach(([x], r) => {
      const gx = x + (RW - gw) / 2, gy = RY + 62 + (RH - 62 - gh) / 2 - 6;
      for (let c = 0; c < COLS; c++) for (let k = 0; k < ROWS_N; k++) {
        const el = M.mount(root, `<div class="sq" style="left:${gx + c * (SQ + GAP)}px;top:${gy + k * (SQ + GAP)}px"><i></i></div>`).root;
        this.sqs.push({ el, ring: el.firstElementChild, col: r * COLS + c });
      }
    });

    /* the replication link between the regions, points travelling both ways */
    const ov = root.appendChild(M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    this.lx = [150 + RW + 2, 1050 - 2];
    this.ly = [RY + RH / 2 - 12, RY + RH / 2 + 12];
    this.lns = this.ly.map((y) => M.svg('line', { class: 'ln', x1: this.lx[0], y1: y, x2: this.lx[1], y2: y }, ov));
    this.dts = [0, 1, 2, 3].map(() => M.svg('circle', { class: 'dt', r: 4.5 }, ov));
    this.aa = M.mount(root, `<div class="aa">Active-active<br>option</div>`).root;
    this.rgs[1].classList.add('op');

    this.rows = this.ROWS.map(([lb, tx], i) =>
      M.mount(root, `<div class="rw" style="top:${this.TOP + i * this.PITCH}px"><div class="rl"></div><div class="lb">${lb}</div><p class="tx">${tx}</p></div>`).root);
    this.end = M.mount(root, `<div class="end" style="top:${this.TOP + this.ROWS.length * this.PITCH}px"></div>`).root;
  },

  at(t) {
    const M = Mock, B = this.beats, live = M.abs(t);
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* everything sets in with the headline */
    [...this.rgs, this.aa, ...this.rows, this.end, ...this.sqs.map((s) => s.el)].forEach((el) => M.fade(el, t, 0.9, 0.6));
    this.lns.forEach((el) => { el.style.opacity = M.ease.css(M.prog(t, 0.9, 0.6)).toFixed(3); });

    /* replication: points cross the link both ways on the live clock */
    const on = M.prog(t, 1.4, 0.5), span = this.lx[1] - this.lx[0];
    this.dts.forEach((c, j) => {
      const dir = j % 2, f = ((live / 1.4 + (j >> 1) / 2) % 1 + 1) % 1;
      c.setAttribute('cx', (dir ? this.lx[1] - f * span : this.lx[0] + f * span).toFixed(1));
      c.setAttribute('cy', this.ly[dir]);
      c.style.opacity = (on * Math.min(1, f / 0.15, (1 - f) / 0.15)).toFixed(3);
    });

    /* an update sweeps every system, column by column across both regions, from the second beat on and without
       stopping; each system is ringed as the sweep passes it */
    const start = B[0].t + 0.3, n = this.COLS * 2 + 2, lap = 4.5, pause = 0;
    const u = ((live % (lap + pause)) + (lap + pause)) % (lap + pause), vis = M.prog(t, start, 0.4);
    const head = u > lap ? -10 : (u / lap) * n;
    this.sqs.forEach((s) => {
      const d = head - s.col;
      s.ring.style.opacity = (vis * (d >= 0 && d < 2 ? (d < 0.3 ? d / 0.3 : 1 - (d - 0.3) / 1.7) : 0)).toFixed(3);
    });
  },
});
