/* Patch or rebuild, on one still slide in two columns divided by a hairline. Keeping it: 7x, as many vulnerabilities
   published in 2026 to date (109,348) as in all of 2020 (14,287), each one a patch to find, test and release.
   Rebuilding it: under $10K in tokens on average to re-platform an enterprise system, in hours; AI then keeps each rebuilt system patched and current from its
   specification. Everything sets in with the headline and
   stays; the slide does not build.
   A source line at the foot names both. Sources: Tyler (2026-12-06) for the enterprise average, from the 65 open-source
   projects rebuilt (akka.io/blog, September 2026) and the token spend of the largest AI customers; Epoch AI annual sums from the CVE List (epoch.ai/data/cve, updated 2026-12-05); Mandiant M-Trends 2026
   (mean time to exploit −7 days); Anthropic's coordinated-disclosure dashboard (5,087 disclosed, 629 patched,
   2026-11-02). */
registerSlide({
  id: 'exposure',
  act: 'close',
  title: 'Rebuilding costs less than patching',
  transition: 'cross',
  beats: [
    { t: 3.0, say: "With those challenges answered, the economics of modernization change. A few years ago a system took years to reach production. Now an enterprise re-platform takes hours, and on average it costs less than $10,000 in tokens. Meanwhile, AI is finding vulnerabilities faster than teams can patch them. More than seven times as many vulnerabilities have been published so far this year as in all of 2020. On average, attackers now exploit one a week before its patch is released. Every vulnerability in a system you keep is a patch your teams have to find, test and release, so keeping a legacy system costs more every year." },
    { t: 6.0, say: "Rebuilding it takes hours and, on average, less than $10,000 in tokens. Each rebuilt system has a specification. AI works from that specification to patch the system and keep it current, so technical debt does not build up, and the system costs less to maintain than the one it replaced." },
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
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Rebuilding costs', '<span class="tk-y">less than patching.</span>']);
    this.vr = M.mount(root, '<div class="vr"></div>').root;
    this.cols = [
      M.mount(root, `<div class="col" style="left:150px"><div class="dk-lab">Keeping a legacy system</div><p class="dk-fig">7x</p>
        <p class="dk-say">as many vulnerabilities published in 2026 as in 2020. Each one is a patch to find, test and release.</p></div>`).root,
      M.mount(root, `<div class="col r" style="left:1070px"><div class="dk-lab">Rebuilding it</div><p class="dk-fig">&lt;$10K</p>
        <p class="dk-say">in tokens, on average, to re-platform an enterprise system in hours.</p>
        <p class="dk-say">AI then works from each system's specification to patch it and keep it current, so technical debt does not build up.</p></div>`).root,
    ];
    this.src = M.mount(root, '<div class="dk-src">Sources: vulnerabilities, the CVE List as summed by Epoch AI. Token cost, the 65 open-source projects we rebuilt and the token spend of our largest AI customers.</div>').root;
  },

  at(t) {
    const M = Mock;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.fade(this.vr, t, 0.9, 0.6);
    [...this.cols, this.src].forEach((el) => M.fade(el, t, 0.9, 0.6));
  },
});
