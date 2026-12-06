/* Patch or rebuild, on one still slide in two columns divided by a hairline. Keeping it: 7x, as many vulnerabilities
   published in 2026 to date (109,348) as in all of 2020 (14,287), each one a patch to find, test and release.
   Rebuilding it: $18,000 in tokens for three mainframe systems; AI then keeps each one patched and current from its
   specification. Everything sets in with the headline and
   stays; the slide does not build.
   Sources: Epoch AI annual sums from the CVE List (epoch.ai/data/cve, updated 2026-12-05); Mandiant M-Trends 2026
   (mean time to exploit −7 days); Anthropic's coordinated-disclosure dashboard (5,087 disclosed, 629 patched,
   2026-11-02). */
registerSlide({
  id: 'exposure',
  act: 'risk',
  title: 'Rebuilding can now cost less than patching',
  transition: 'cross',
  beats: [
    { t: 3.0, say: "With the cost of every system known and lowered, the choice between patching a legacy system and rebuilding it changes. AI is finding vulnerabilities faster than teams can patch them. More than seven times as many vulnerabilities have been published so far this year as in all of 2020. On average, attackers now exploit one a week before its patch is released. Every vulnerability in a system you keep is a patch your teams have to find, test and release, so keeping a legacy system costs more every year." },
    { t: 6.0, say: "Three mainframe systems were rebuilt in under a week, and the tokens cost about $18,000. Each rebuilt system has a specification. AI works from that specification to patch the system and keep it current, so technical debt does not build up, and the system costs less to maintain than the one it replaced." },
  ],

  render(root) {
    const M = Mock;
    root.classList.add('sl-ex');
    M.style('sl-ex', `
      .sl-ex .col { top: 420px; width: 700px; display: flex; flex-direction: column; gap: 26px; }
      .sl-ex .col .dk-lab { font-size: 22px; }
      .sl-ex .col .dk-fig { font-size: 176px; }
      .sl-ex .col.r .dk-fig { color: var(--yellow); }
      .sl-ex .col .dk-say { font-size: 32px; color: var(--ink); }
      .sl-ex .vr { left: 959px; top: 420px; width: 0; height: 420px; border-left: 1.5px solid var(--line); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Rebuilding can now cost', '<span class="tk-y">less than patching.</span>']);
    this.vr = M.mount(root, '<div class="vr"></div>').root;
    this.cols = [
      M.mount(root, `<div class="col" style="left:150px"><div class="dk-lab">Keeping a legacy system</div><p class="dk-fig">7x</p>
        <p class="dk-say">as many vulnerabilities published in 2026 as in 2020. Each one is a patch to find, test and release.</p></div>`).root,
      M.mount(root, `<div class="col r" style="left:1070px"><div class="dk-lab">Rebuilding it</div><p class="dk-fig">$18,000</p>
        <p class="dk-say">in tokens to rebuild three mainframe systems.</p>
        <p class="dk-say">AI then works from each system's specification to patch it and keep it current, so technical debt does not build up.</p></div>`).root,
    ];
  },

  at(t) {
    const M = Mock;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.fade(this.vr, t, 0.9, 0.6);
    this.cols.forEach((el) => M.fade(el, t, 0.9, 0.6));
  },
});
