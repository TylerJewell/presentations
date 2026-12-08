/* What slows a system on its way to production, as a thin table of eight rows separated by hairlines. The rows are
   grouped by people, process, culture and technology: the group's name sits in a small uppercase label on the first
   row of its group, then each row names the challenge and states it in one sentence on one line. The rest of the deck
   answers the rows in order. The table sets in with the headline and the slide does not build. */
registerSlide({
  id: 'challenges',
  act: 'legacy',
  title: 'People, process, culture and technology slow every rollout',
  transition: 'cross',
  /* the picture is set 16 px higher, for even space under the headline and inside the frame */
  SHIFT: -16,
  beats: [
    { t: 3.0, say: "Every executive team I meet wants AI running in its core business, and AI can now write the code in hours. What slows a system on its way to production is people, process, culture and technology. Only a few people know how each core system works, and every change waits for them. IT can staff only a few projects a year, so most ideas wait in a backlog. Risk, identity, security, architecture and privacy policies add reviews that slow, delay or stop a rollout. Every new system has to work with your existing systems and data, and access to them is granted slowly. A core system goes live only after it matches the original, its migration is planned, and it can survive the loss of a server or a region. You have to observe, understand and control every decision AI makes, while it builds software and while AI agents run in production. Residency and sovereignty rules limit where a system can run. And the token spend of every system has to be visible, and it has to come down." },
  ],

  /* [group, challenge, sentence]; the group's name shows on the first row of its group */
  ROWS: [
    ['People', 'Scarce experts', 'Only a few people know how each core system works.'],
    ['People', 'Limited capacity', 'IT staffs a few projects a year, so most ideas are backlogged.'],
    ['Process', 'Policy reviews', 'Risk, identity, security, architecture and privacy reviews slow rollout.'],
    ['Process', 'Integration', 'Access to existing systems and data is granted slowly.'],
    ['Process', 'Production readiness', 'Parity, conformance, migration planning, and HA/DR testing lengthen rollouts.'],
    ['Culture', 'Oversight of AI', 'Every AI decision must be observed, understood and controlled.'],
    ['Technology', 'Where it runs', 'Residency and sovereignty rules limit where a system can run.'],
    ['Technology', 'Token cost', 'Token spend must be visible and managed against budgets.'],
  ],
  TOP: 352, PITCH: 78,

  render(root) {
    const M = Mock;
    root.classList.add('sl-ch');
    M.style('sl-ch', `
      .sl-ch .rw { left: var(--gut); width: 1620px; height: ${this.PITCH}px; }
      .sl-ch .rw .rl { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.14); }
      .sl-ch .rw.g .rl { background: rgba(241,241,241,.32); }
      .sl-ch .rw .gp { position: absolute; left: 0; top: 30px; font: 600 19px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-ch .rw .nm { position: absolute; left: 250px; top: 23px; font: 700 29px/1.1 var(--sans); letter-spacing: -.01em; color: var(--yellow); white-space: nowrap; }
      .sl-ch .rw .tx { position: absolute; left: 640px; top: 24px; margin: 0; font: 500 27px/1.1 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-ch .end { left: var(--gut); width: 1620px; height: 1px; background: rgba(241,241,241,.32); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['People, process, culture and technology', '<span class="tk-y">slow every rollout.</span>']);
    this.rows = this.ROWS.map(([gp, nm, tx], i) => {
      const first = !i || this.ROWS[i - 1][0] !== gp;
      return M.mount(root, `<div class="rw${first ? ' g' : ''}" style="top:${this.TOP + i * this.PITCH}px"><div class="rl"></div>
        ${first ? `<div class="gp">${gp}</div>` : ''}<div class="nm">${nm}</div><p class="tx">${tx}</p></div>`).root;
    });
    this.end = M.mount(root, `<div class="end" style="top:${this.TOP + this.ROWS.length * this.PITCH}px"></div>`).root;
  },

  at(t) {
    const M = Mock;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    [...this.rows, this.end].forEach((el) => M.fade(el, t, 0.9, 0.6));
  },
});
