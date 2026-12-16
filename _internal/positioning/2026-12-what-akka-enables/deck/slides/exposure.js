/* Patch or rebuild, on one still slide in two columns divided by a hairline. Keeping it: 7x, as many vulnerabilities
   published in 2026 to date (109,348) as in all of 2020 (14,287), each one a patch to find, test and release.
   Rebuilding it: under $10K in tokens on average to re-platform an enterprise system, in hours; AI then keeps each rebuilt system patched and current from its
   specification. Everything sets in with the headline and
   stays; the slide does not build.
   The slide carries no source line. Sources: Tyler (2026-12-06) for the enterprise average, from the 65 open-source
   projects rebuilt (akka.io/blog, September 2026) and the token spend of the largest AI customers; Epoch AI annual sums from the CVE List (epoch.ai/data/cve, updated 2026-12-05); Mandiant M-Trends 2026
   (mean time to exploit −7 days); Anthropic's coordinated-disclosure dashboard (5,087 disclosed, 629 patched,
   2026-11-02). */
registerSlide({
  id: 'exposure',
  act: 'close',
  title: 'Rebuilding costs less than patching',
  transition: 'cross',
  /* the picture is set 30 px higher, for even space under the headline and inside the frame */
  SHIFT: -30,
  beats: [
    { t: 3.0, say: "With those constraints removed, the economics of modernization change. A few years ago a system took years to reach production. Now an enterprise re-platform takes hours, and on average it costs less than $10,000 in tokens. Meanwhile, AI is finding vulnerabilities faster than teams can patch them. More than seven times as many vulnerabilities have been published so far this year as in all of 2020. On average, attackers now exploit one a week before its patch is released. Every vulnerability in a system you keep is a patch your teams have to find, test and release, so keeping a legacy system costs more every year." },
    { t: 6.0, say: "Rebuilding it takes hours and, on average, less than $10,000 in tokens. Each rebuilt system has a specification. AI works from that specification to patch the system and keep it current, so technical debt does not build up, and the system costs less to maintain than the one it replaced." },
  ],

  render(root) {
    const M = Mock;
    root.classList.add('sl-ex');
    /* Three columns under one hairline each: the legacy column takes a fifth of the width, then the rebuild figure,
       then the token table. Under the 7x figure a strip of ticks, one tick a patch, runs seven times closer together
       at the right end than at the left. Labels, figures and sentences share one line across the columns. */
    M.style('sl-ex', `
      .sl-ex .ex { position: absolute; font: 500 27px/1.35 var(--sans, 'Instrument Sans'), sans-serif; color: var(--ink); }
      .sl-ex .ex-lab { color: var(--soft-grey, #A6A6A6); }
      .sl-ex .ex-fig { font: 700 124px/.8 'Instrument Sans', sans-serif; letter-spacing: -.05em; font-variant-numeric: tabular-nums; white-space: nowrap; margin: 0; }
      .sl-ex .ex-y { color: var(--yellow); }
      .sl-ex .ex-say { margin: 0; text-wrap: balance; }
      .sl-ex .ex-hair { position: absolute; height: 0; border-top: 1px solid rgba(241,241,241,.22); transform-origin: left center; }
      .sl-ex .ex-ticks i { position: absolute; top: 0; width: 2px; height: 100%; background: var(--ink); transform-origin: center bottom; }
      .sl-ex .ex-row { display: grid; grid-template-columns: 290px 1fr 130px; align-items: center; height: 62px; border-top: 1px solid rgba(241,241,241,.22); white-space: nowrap; }
      .sl-ex .ex-row:last-child { border-bottom: 1px solid rgba(241,241,241,.22); }
      .sl-ex .ex-row .c { color: var(--yellow); text-align: right; font-variant-numeric: tabular-nums; }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Rebuilding costs', '<span class="tk-y">less than patching.</span>']);
    const el = (h) => M.mount(root, h).root;
    this.hairs = [el('<div class="ex-hair" style="left:150px;top:340px;width:330px"></div>'),
      el('<div class="ex-hair" style="left:560px;top:340px;width:1210px"></div>')];
    this.left = [el('<div class="ex ex-lab" style="left:150px;top:362px">Keeping a legacy system</div>'),
      el('<p class="ex ex-fig" style="left:150px;top:428px">7x</p>')];
    this.fig7 = this.left[1];
    this.ticksBox = el('<div class="ex ex-ticks" style="left:150px;top:548px;width:330px;height:30px"></div>');
    this.sayL = el('<p class="ex ex-say" style="left:150px;top:606px;width:330px">as many vulnerabilities published in 2026 as in 2020. Each one is a patch to find, test and release.</p>');
    this.right = [el('<div class="ex ex-lab" style="left:560px;top:362px">Rebuilding it</div>'),
      el('<p class="ex ex-fig ex-y" style="left:560px;top:428px">&lt;$10K</p>'),
      el('<p class="ex ex-say" style="left:560px;top:606px;width:360px">in tokens, on average, to re-platform an enterprise system.</p>')];
    this.labT = el('<div class="ex ex-lab" style="left:1010px;top:362px">Token cost to pre-production</div>');
    const rows = [['John Hancock', 'Three mainframe systems', 18000], ['Manulife', 'Underwriting calculator', 4700],
      ['Akka', 'Loan-servicing system', 95], ['Redash', 'Data dashboards', 244], ['Uptime Kuma', 'Uptime monitoring', 171],
      ['OPAL', 'Policy administration', 301]];
    const table = el('<div class="ex" style="left:1010px;top:420px;width:760px"></div>');
    this.rows = rows.map(([co, pr, v]) => {
      const r = M.html(`<div class="ex-row"><span>${co}</span><span>${pr}</span><span class="c">$${v.toLocaleString('en-US')}</span></div>`);
      table.appendChild(r); r.v = v; return r;
    });
    /* Tick k stands where the running count of patches reaches k, for a rate that grows from 1 to 7 along the strip. */
    const W = 328, COUNT = 21, RATE = COUNT * Math.log(7) / 6 / W;
    this.W = W;
    this.ticks = [];
    for (let k = 0; k <= COUNT; k++) {
      const i = document.createElement('i');
      i.x = W * Math.log(1 + k * Math.log(7) / (RATE * W)) / Math.log(7);
      i.style.left = i.x + 'px';
      this.ticksBox.appendChild(i);
      this.ticks.push(i);
    }
  },

  at(t) {
    const M = Mock;
    const at = (s, d) => Math.min(1, Math.max(0, (t - s) / d));
    const out = (x) => 1 - Math.pow(1 - x, 3);
    const rise = (e, k) => { const o = out(k); e.style.opacity = o; e.style.transform = `translateY(${(1 - o) * 14}px)`; };
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    this.hairs[0].style.transform = `scaleX(${out(at(0.9, 0.6))})`;
    rise(this.left[0], at(1.0, 0.5));
    rise(this.fig7, at(1.1, 0.6));
    /* a sweep at constant speed raises each tick as it passes, so the ticks arrive faster and faster */
    const sweep = at(1.2, 1.8);
    this.fig7.textContent = Math.round(Math.pow(7, sweep)) + 'x';
    this.ticks.forEach((i) => { i.style.transform = `scaleY(${out(at(1.2 + 1.8 * i.x / this.W, 0.3))})`; });
    rise(this.sayL, at(2.8, 0.6));
    this.hairs[1].style.transform = `scaleX(${out(at(3.0, 0.9))})`;
    this.right.forEach((e, k) => rise(e, at(3.2 + k * 0.3, 0.6)));
    rise(this.labT, at(4.0, 0.5));
    this.rows.forEach((r, k) => {
      const e = out(at(4.2 + k * 0.22, 0.6));
      r.style.opacity = e;
      r.style.transform = `translateX(${(1 - e) * 48}px)`;
      r.lastChild.textContent = '$' + Math.round(r.v * out(at(4.3 + k * 0.22, 0.7))).toLocaleString('en-US');
    });
  },
});
