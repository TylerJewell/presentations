/* AI writes less, and reviewers review less: beat 7 of the IdeAItion commercial, with the nine runtime requirements
   from the four-minute film. On the left, the Akka runtime is a yellow outline holding the nine requirements it
   provides; above it, the business logic, the only part AI writes, drawn as a small architecture of Akka components:
   an endpoint, an agent with its memory, a workflow, an entity with a view, and a consumer, with work travelling
   through them on the live clock. On the right, the measure: Air
   Canada's code went from 210,000 lines to 9,000. The runtime and its requirements build on the first beat, the
   business logic on the second, the global airline's figure on the third. Everything stays. */
registerSlide({
  id: 'less',
  act: 'specify',
  title: 'AI writes less, and reviewers review less',
  transition: 'cross',
  beats: [
    { t: 4.0, say: "Every system Akka Specify builds targets the Akka runtime, so the runtime is known before any code is generated. The runtime already provides the hardest requirements: identity, durability, replication, failover, scaling, sharding, circuit breakers, caching, and backpressure." },
    { t: 7.0, say: "AI writes only the business logic, composed from Akka components: endpoints, agents with their memory, workflows, entities, views and consumers. Each component already carries the runtime's capabilities. AI writes less, and your reviewers review less." },
    { t: 10.0, say: "That is what compresses the time to production. A global airline's code went from 210,000 lines to 9,000, and the system was built in 36 hours." },
  ],

  /* the business logic's components: [name, x, width, row]; row 0 is the main flow, row 1 hangs under the one above */
  COMP: [['Endpoint', 178, 130, 0], ['Agent', 377, 110, 0], ['Memory', 372, 120, 1], ['Workflow', 556, 136, 0], ['Entity', 761, 100, 0],
    ['View', 766, 90, 1], ['Consumer', 930, 140, 0]],
  BT: 412, BH: 210, RT: 676,
  REQS: ['Identity', 'Durability', 'Replication', 'Failover', 'Scaling', 'Sharding', 'Circuit breakers', 'Caching', 'Backpressure'],

  render(root) {
    const M = Mock;
    root.classList.add('sl-ls');
    M.style('sl-ls', `
      .sl-ls .lb { font: 600 20px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-ls .bl { left: var(--gut); top: ${this.BT}px; width: 950px; height: ${this.BH}px; box-sizing: border-box; border: 1.5px solid var(--ink); border-radius: 8px; }
      .sl-ls .bl h3 { position: absolute; left: 28px; top: 22px; margin: 0; font: 700 28px/1 var(--sans); letter-spacing: -.015em; color: var(--ink); }
      .sl-ls .ar { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-ls .ar .ln { fill: none; stroke: rgba(241,241,241,.45); stroke-width: 1.5; }
      .sl-ls .ar .dt { fill: var(--yellow); }
      .sl-ls .cm { height: 44px; box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.7); border-radius: 22px; background: #000;
        display: flex; align-items: center; justify-content: center; font: 600 20px/1 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-ls .rt { left: var(--gut); top: ${this.RT}px; width: 950px; height: 176px; box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 8px; padding: 24px 28px; }
      .sl-ls .rt h3 { margin: 0; font: 700 28px/1 var(--sans); letter-spacing: -.015em; color: var(--yellow); }
      .sl-ls .rq { left: 0; top: 0; font: 500 22px/1 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-ls .vr { left: 1180px; top: 412px; width: 0; height: 440px; border-left: 1.5px solid rgba(241,241,241,.22); }
      .sl-ls .fg { left: 1260px; top: 520px; display: flex; flex-direction: column; align-items: flex-start; }
      .sl-ls .fg img { height: 26px; width: auto; display: block; }
      .sl-ls .fg .nb { margin-top: 36px; display: flex; align-items: center; gap: 22px; font: 700 104px/1 var(--sans); letter-spacing: -.04em; white-space: nowrap; }
      .sl-ls .fg .nb .was { color: var(--ink-3); }
      .sl-ls .fg .nb i { font-style: normal; font-weight: 500; font-size: 72px; color: var(--ink-3); }
      .sl-ls .fg .nb .now { color: var(--yellow); }
      .sl-ls .fg .un { margin-top: 18px; font: 600 30px/1.2 var(--sans); color: var(--ink); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['AI writes less,', '<span class="tk-y">and reviewers review less.</span>']);

    this.lbs = [['AI writes', 376], ['The runtime provides', 640]].map(([s, y]) => M.mount(root, `<div class="lb" style="left:150px;top:${y}px">${s}</div>`).root);
    this.bl = M.mount(root, '<div class="bl"><h3>Business logic, composed from Akka components</h3></div>').root;
    /* the components, joined by lines drawn under them, so the work travelling a line passes behind each component */
    const ar = root.appendChild(M.html('<svg class="ar" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    const y0 = this.BT + 102, y1 = this.BT + 168;
    this.cy = [y0, y1];
    const main = this.COMP.filter((c) => c[3] === 0), first = main[0], last = main[main.length - 1];
    this.flow = { x0: first[1] + first[2], x1: last[1], y: y0 };
    this.lns = [M.svg('path', { class: 'ln', d: `M${first[1] + first[2] / 2} ${y0}H${last[1] + last[2] / 2}` }, ar),
      ...this.COMP.filter((c) => c[3] === 1).map(([, x, w]) => M.svg('path', { class: 'ln', d: `M${x + w / 2} ${y0}V${y1}` }, ar))];
    this.dts = [0, 1, 2].map(() => M.svg('circle', { class: 'dt', r: 5 }, ar));
    this.cms = this.COMP.map(([n, x, w, r]) => M.mount(root, `<div class="cm" style="left:${x}px;top:${this.cy[r] - 22}px;width:${w}px">${n}</div>`).root);
    this.rt = M.mount(root, '<div class="rt"><h3>Akka runtime</h3></div>').root;
    /* the nine requirements in three columns of three inside the runtime */
    this.rqs = this.REQS.map((s, i) => M.mount(root, `<div class="rq" style="left:${178 + (i % 3) * 300}px;top:${this.RT + 68 + Math.floor(i / 3) * 34}px">${s}</div>`).root);

    this.vr = M.mount(root, '<div class="vr"></div>').root;
    this.fg = M.mount(root, `<div class="fg">${Logos.pseudo('Global airline', 34)}
      <div class="nb"><span class="was">210K</span><i>→</i><span class="now">9K</span></div><div class="un">lines of code in 72 hours</div></div>`).root;
  },

  at(t) {
    const M = Mock, B = this.beats;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* the runtime and its nine requirements, on the first beat */
    M.fade(this.lbs[1], t, 1.4, 0.5);
    M.rise(this.rt, t, 1.5, { dy: 12 });
    this.rqs.forEach((el, i) => M.rise(el, t, 1.9 + i * 0.16, { dy: 8, dur: 0.5, fade: 0.4 }));

    /* the business logic, on the second */
    M.fade(this.lbs[0], t, B[0].t + 0.3, 0.5);
    M.rise(this.bl, t, B[0].t + 0.4, { dy: 12 });
    this.cms.forEach((el, i) => M.rise(el, t, B[0].t + 0.7 + i * 0.08, { dy: 8, dur: 0.5, fade: 0.4 }));
    this.lns.forEach((el) => M.draw(el, t, B[0].t + 0.7, 0.8, 'inOutCubic'));
    /* work travels the main flow from the endpoint to the consumer on the live clock, so it never stops */
    const { x0, x1, y } = this.flow, live = M.abs(t), on = M.prog(t, B[0].t + 1.5, 0.5);
    this.dts.forEach((c, j) => {
      const f = ((live / 3 + j / 3) % 1 + 1) % 1;
      c.setAttribute('cx', (x0 - 60 + f * (x1 - x0 + 120)).toFixed(1));
      c.setAttribute('cy', y);
      c.style.opacity = (on * Math.min(1, f / 0.08, (1 - f) / 0.08)).toFixed(3);
    });

    /* the measure, on the third */
    M.fade(this.vr, t, B[1].t + 0.3, 0.5);
    M.rise(this.fg, t, B[1].t + 0.4, { dy: 12 });
  },
});
