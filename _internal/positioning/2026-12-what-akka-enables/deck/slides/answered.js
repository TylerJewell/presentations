/* What slows every rollout, answered. The eight rows of the challenges slide return in the same order and grouping,
   each challenge named in white; beside each, the part of Akka that answers it, in yellow, and how, in one sentence on
   one line. The table sets in with the headline and the answers rise in row by row, once; the slide then holds. */
registerSlide({
  id: 'answered',
  act: 'close',
  title: 'Akka removes what slows every rollout',
  transition: 'cross',
  /* the picture is set 8 px higher, to end inside the frame */
  SHIFT: -8,
  beats: [
    { t: 4.0, say: "Earlier I described what slows a system on its way to production: people, process, culture and technology. Akka answers each of them. Akka Specify discovers how each system works, so work no longer waits for a few experts, and every idea gets its own software factory, so ideas no longer wait in a backlog. Every system is built to your policies, and work starts on stubs before access is granted. The Akka platform gives each system parity testing, a migration plan and HA/DR. Akka Verify applies AI controls to any system. The Akka infrastructure runs on any hyperscaler or on Kubernetes, with sovereign and air-gapped options. And Akka Optimize makes token spend visible and brings it down." },
  ],

  /* [group, challenge, the part of Akka that answers it, how, and 2 where the statement takes two lines]; the group's
     name shows on the first row of its group */
  ROWS: [
    ['People', 'Scarce experts', 'Akka Specify', 'Discovery captures how each system works.'],
    ['People', 'Limited capacity', 'Akka Specify', 'Every idea gets its own software factory.'],
    ['Process', 'Policy reviews', 'Akka Specify', 'Every system is built to your policies.'],
    ['Process', 'Integration', 'Akka Specify', 'Akka stubs each integration so that testing starts early.'],
    ['Process', 'Production readiness', 'Akka platform', 'Parity, a migration plan and HA/DR come built in.'],
    ['Culture', 'Oversight of AI', 'Akka Verify', 'Apply AI controls to any system.'],
    ['Technology', 'Where it runs', 'Akka infrastructure', 'Run on any hyperscaler or Kubernetes, sovereign or air-gapped.'],
    ['Technology', 'Token cost', 'Akka Optimize', 'Token spend is visible, and it comes down.'],
  ],
  TOP: 352, PITCH: 74, LINE: 30,

  render(root) {
    const M = Mock;
    root.classList.add('sl-an');
    M.style('sl-an', `
      .sl-an .rw { left: var(--gut); width: 1620px; }
      .sl-an .rw .rl { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.14); }
      .sl-an .rw.g .rl { background: rgba(241,241,241,.32); }
      .sl-an .rw .gp { position: absolute; left: 0; top: 30px; font: 600 19px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-an .rw .nm { position: absolute; left: 200px; top: 23px; font: 700 29px/1.1 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .sl-an .rw .an { position: absolute; left: 530px; top: 0; right: 0; height: 100%; }
      .sl-an .rw .by { position: absolute; left: 0; top: 23px; font: 700 29px/1.1 var(--sans); letter-spacing: -.01em; color: var(--yellow); white-space: nowrap; }
      .sl-an .rw .tx { position: absolute; left: 300px; right: 0; top: 24px; margin: 0; font: 500 27px/1.1 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-an .rw .tx.w2 { white-space: normal; text-wrap: balance; }
      .sl-an .end { left: var(--gut); width: 1620px; height: 1px; background: rgba(241,241,241,.32); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka removes what slows', '<span class="tk-y">every rollout.</span>']);
    let y = this.TOP;
    this.rows = this.ROWS.map(([gp, nm, by, tx, lines], i) => {
      const first = !i || this.ROWS[i - 1][0] !== gp, h = this.PITCH + (lines === 2 ? this.LINE : 0);
      const el = M.mount(root, `<div class="rw${first ? ' g' : ''}" style="top:${y}px;height:${h}px"><div class="rl"></div>
        ${first ? `<div class="gp">${gp}</div>` : ''}<div class="nm">${nm}</div>
        <div class="an"><div class="by">${by}</div><p class="tx${lines === 2 ? ' w2' : ''}">${tx}</p></div></div>`).root;
      y += h;
      return { el, an: el.querySelector('.an') };
    });
    this.end = M.mount(root, `<div class="end" style="top:${y}px"></div>`).root;
  },

  at(t) {
    const M = Mock;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    [...this.rows.map((r) => r.el), this.end].forEach((el) => M.fade(el, t, 0.9, 0.6));
    this.rows.forEach((r, i) => M.rise(r.an, t, 1.5 + i * 0.16, { dy: 10 }));
  },
});
