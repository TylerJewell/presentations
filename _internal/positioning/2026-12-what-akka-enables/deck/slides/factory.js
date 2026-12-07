/* Akka Specify, opened up. "An idea" and "An existing system" on the left join into a wide Akka Specify box, and
   inside it a rail crosses the nine stations of the console's Ideas page: Discover, Specify, Clarify, Plan, Tasks,
   Implement, Review, Conform and Ship. A yellow line leads from the box to a yellow block, "A production system".
   Below, a thin table of three rows says what AI writes, what your people do, and and the policies each system is built to. All of it
   sets in with the headline and does not build. The only motion is the ideas: yellow points travelling the rail,
   several at once, each at its own station, on the live clock so they keep moving. */
registerSlide({
  id: 'factory',
  act: 'specify',
  title: 'Akka Specify builds production systems with AI',
  transition: 'cross',
  beats: [
    { t: 3.0, say: "Akka Specify takes an idea, or an existing system, and builds a production system with AI. Each one moves through nine stations: discover, specify, clarify, plan, tasks, implement, review, conform, and ship, where the migration is planned. Many ideas move through at once, each at its own station. Before any code is written, Akka Specify discovers how the system works, probes it, and asks clarifying questions until the specification has no open ambiguity. Akka Specify anchors every system on plain-spoken probes, specifications and exit conditions, so anyone in the company can start an idea or contribute to one, and your team answers questions to remove areas of ambiguity. Dojo and John Hancock built theirs with college graduates and product managers. AI coding assistants write the specification, the design and the code, and your people see and control every decision AI makes. Each system is built to your risk, identity, security, architecture and privacy policies, on the Akka SDK." },
  ],

  STATIONS: ['Discover', 'Specify', 'Clarify', 'Plan', 'Tasks', 'Implement', 'Review', 'Conform', 'Ship'],
  Y: 500, BX: 540, BW: 980, BH: 210, OX: 1570,

  render(root) {
    const M = Mock, { Y, BX, BW, BH, OX } = this;
    root.classList.add('sl-fa');
    M.style('sl-fa', `
      .sl-fa .mk { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-fa .mk path { fill: none; stroke: rgba(241,241,241,.55); stroke-width: 2; }
      .sl-fa .mk path.y { stroke: var(--yellow); }
      .sl-fa .in { left: 150px; display: flex; align-items: center; gap: 14px; font: 700 34px/1.05 var(--sans); letter-spacing: -.015em; color: var(--ink); white-space: nowrap; }
      .sl-fa .bx { left: ${BX}px; top: ${Y - BH / 2}px; width: ${BW}px; height: ${BH}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 8px; }
      .sl-fa .bx h3 { position: absolute; left: 28px; top: 22px; margin: 0; font: 700 34px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .sl-fa .rail { left: ${BX + 60}px; top: ${Y + 14}px; width: ${BW - 120}px; height: 1.5px; background: rgba(241,241,241,.4); }
      .sl-fa .st { width: 0; height: 0; }
      .sl-fa .st i { position: absolute; left: -6px; top: -6px; width: 12px; height: 12px; border-radius: 50%; background: var(--ink); }
      .sl-fa .st span { position: absolute; left: 0; top: 22px; transform: translateX(-50%); font: 500 20px/1 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .sl-fa .id { left: 0; top: 0; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--yellow); }
      .sl-fa .out { left: ${OX}px; top: ${Y - 40}px; display: flex; flex-direction: column; gap: 14px; }
      .sl-fa .out i { width: 64px; height: 64px; border-radius: 6px; background: var(--yellow); }
      .sl-fa .out b { font: 700 30px/1.1 var(--sans); letter-spacing: -.015em; color: var(--ink); white-space: nowrap; }
      .sl-fa .rw { left: 150px; width: 1620px; height: 64px; }
      .sl-fa .rw .rl { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.22); }
      .sl-fa .rw .lb { position: absolute; left: 0; top: 21px; font: 600 20px/1.2 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-fa .rw .tx { position: absolute; left: 340px; top: 15px; margin: 0; font: 500 30px/1.2 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-fa .end { left: 150px; width: 1620px; top: 960px; height: 1px; background: rgba(241,241,241,.22); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka Specify builds', '<span class="tk-y">production systems with AI.</span>']);

    const svg = M.html('<svg class="mk" viewBox="0 0 1920 1080" aria-hidden="true"></svg>');
    root.appendChild(svg);
    const ys = [Y - 60, Y + 60];
    /* each input is its icon and its name, centred on its connector */
    this.ins = [[Icons.idea(56), 'An idea', ys[0]], [Icons.system(56), 'An existing<br>system', ys[1]]].map(([ic, s, y]) =>
      M.mount(root, `<div class="in" style="top:${y - 28}px;height:56px">${ic}<span>${s}</span></div>`).root);
    this.lin = ys.map((y, i) => M.svg('path', { d: `M${i ? 432 : 352} ${y} H470 C505 ${y},${BX - 25} ${Y},${BX} ${Y}` }, svg));
    this.bx = M.mount(root, `<div class="bx"><h3>Akka Specify</h3></div>`).root;
    this.rail = M.mount(root, `<div class="rail"></div>`).root;
    /* station x positions, evenly spaced along the rail */
    this.sx = this.STATIONS.map((_, i) => BX + 60 + (i * (BW - 120)) / (this.STATIONS.length - 1));
    this.sts = this.STATIONS.map((n, i) => M.mount(root, `<div class="st" style="left:${this.sx[i]}px;top:${Y + 15}px"><i></i><span>${n}</span></div>`).root);
    this.ids = [0, 1, 2, 3, 4, 5].map(() => M.mount(root, `<div class="id"></div>`).root);
    this.lout = M.svg('path', { class: 'y', d: `M${BX + BW} ${Y} H${OX - 20}` }, svg);
    this.out = M.mount(root, `<div class="out"><i></i><b>A production<br>system</b></div>`).root;
    this.rows = [['AI', 'AI coding assistants write the specification, the design and the code.'],
      ['Specifications', 'Discovery, probes and clarification resolve ambiguity before any code is written.'],
      ['Your people', 'Anyone can start an idea. Your team answers questions to remove areas of ambiguity.'],
      ['Your policies', 'Built to your risk, identity, security, architecture and privacy policies.']]
      .map(([lb, tx], i) => M.mount(root, `<div class="rw" style="top:${704 + i * 64}px"><div class="rl"></div><div class="lb">${lb}</div><p class="tx">${tx}</p></div>`).root);
    this.end = M.mount(root, `<div class="end"></div>`).root;
  },

  at(t) {
    const M = Mock, { Y } = this;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* the picture and the table set in together with the headline, and do not build */
    [...this.ins, this.bx, this.rail, ...this.sts, this.out, ...this.rows, this.end].forEach((el) => M.fade(el, t, 0.9, 0.6));
    [...this.lin, this.lout].forEach((el) => { el.style.strokeDasharray = 'none'; el.style.opacity = M.ease.css(M.prog(t, 0.9, 0.6)).toFixed(3); });

    /* ideas travel the rail on the live clock, so they keep moving once the slide has settled: each enters at
       Discover, moves at the same slow pace, and fades out at Ship, spaced so that several are in flight at once */
    const x0 = this.sx[0], span = this.sx[this.sx.length - 1] - x0, lap = 9, live = M.abs(t);
    this.ids.forEach((el, i) => {
      const f = (((live + i * (lap / this.ids.length)) % lap) + lap) % lap / lap;
      el.style.left = `${x0 + f * span}px`;
      el.style.top = `${Y + 15}px`;
      el.style.opacity = (M.prog(t, 1.4 + 0.15 * i, 0.5) * Math.min(1, f / 0.04, (1 - f) / 0.06)).toFixed(3);
    });
  },
});
