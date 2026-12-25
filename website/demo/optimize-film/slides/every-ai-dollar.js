/* Every AI dollar, the Akka Optimize commercial: one continuous shot over the plain of the every-idea film, in
   32 beats, one spoken sentence each. storyboard-commercial.md gives the picture for every beat.

   Every bulb on the plain is a system in production, and every point of light leaving a bulb is one request to a
   model. The shot has three parts. It opens wide, on the bill and the questions two executives ask about it. The
   horizon then opens into a band, which is the gateway seen close, and the pictures inside the band follow one
   applicant's question from three and a half cents to under half a cent. The band closes, the camera rises, and
   the same loop runs on every system.

   Every time below is a time on this slide's own clock. A beat's hold is the last moment of its animation. */
registerSlide({
  id: 'every-ai-dollar',
  act: 'film',
  title: 'Every AI dollar',
  beats: [
    { t: 5.5, say: 'Every AI system you put into production adds to your AI bill.' },
    { t: 11.0, say: 'The bill arrives once a month, as one total from each model vendor.' },
    { t: 17.5, say: 'A chief financial officer asks who spent it, on what work, and whether it was worth it.' },
    { t: 26.0, say: 'A chief AI officer asks whether each job is on the right model, and whether the company could own that model.' },
    { t: 34.0, say: 'Akka Optimize shows where every AI dollar goes, and sends each task to the best model for it.' },
    { t: 40.0, say: 'Here is one request: a loan applicant asks which documents are still needed.' },
    { t: 51.0, say: 'The AI system sends that question to a model, and the model charges by the token, a piece of a word, for everything it reads and writes.' },
    { t: 58.5, say: 'Every request passes through one gateway, where Akka records it and prices it: three and a half cents.' },
    { t: 65.5, say: 'Questions like it arrive sixty-two thousand times a week, and Akka groups them into one use case.' },
    { t: 74.5, say: 'That accounting is called tokenomics, and it divides the whole bill by team, by AI agent, by use case, and by model.' },
    { t: 79.5, say: 'Every budget has an owner, and shows where the month will end.' },
    { t: 87.5, say: 'Akka also lists the spending that was avoidable, such as paying full price to read the same instructions again.' },
    { t: 93.5, say: 'Past the gateway are the models, from any vendor, each at its own price.' },
    { t: 97.5, say: "Today the most expensive one answers the applicant's question." },
    { t: 107.5, say: "A routing rule sends each kind of work to the model that fits it, and Akka first replays last week's requests to show what the rule would change." },
    { t: 112.0, say: 'The questions Akka recorded can also teach a model.' },
    { t: 120.5, say: 'Akka trains a small model on them, with a large model as the teacher and your own evaluations as the grader.' },
    { t: 126.5, say: 'The owner sets a quality bar, and the small model has to clear it.' },
    { t: 133.5, say: 'Akka runs the model on your own GPUs, and prices each answer from what those GPUs cost.' },
    { t: 138.5, say: 'The new model starts with five percent of the applicant questions.' },
    { t: 145.5, say: 'The owner sets the limits it must stay within: what it costs, and how often it fails.' },
    { t: 151.5, say: 'When a new model crosses a limit, Akka returns the work to the proven model.' },
    { t: 157.0, say: 'A person approves each step, until the new model answers every applicant question.' },
    { t: 161.5, say: "The applicant's question now costs under half a cent." },
    { t: 168.5, say: 'A ledger shows what the change saved each day, beside what it was estimated to save.' },
    { t: 174.5, say: 'The answers pass the same evaluations at the same rate, and they arrive sooner.' },
    { t: 178.0, say: 'The budget is back on plan.' },
    { t: 183.5, say: "The new model's answers are recorded too, and they train the next one." },
    { t: 188.0, say: 'The same loop runs on every AI system you own.' },
    { t: 193.0, say: 'Akka Optimize gives you full control over what your AI costs.' },
    { t: 196.0, say: 'Own your intelligence.' },
    { t: 201.0, say: 'Contact us, and we will show you where your AI dollars go.' },
  ],

  // Camera poses, as in the every-idea film. Each puts the horizon a third of the way down. The plain is built for HIGH.
  WIDE: { dist: 1911.3, elev: 0.2323, tz: 1271 },
  TRAVEL: { dist: 700, elev: 0.29, tz: 754 },
  HIGH: { dist: 3200, elev: 0.30, tz: 3676 },
  BAND: [262, 742],                // the gateway band's top and bottom when it is open
  // Marked systems after the plain's own five. Two of the five are not named in this film.
  MORE: [{ text: 'Service desk', ix: -10, iz: 2 }, { text: 'Customer onboarding', ix: -4, iz: -7 }, { text: 'Contract review', ix: 9, iz: -14 }],
  SHOWN: [0, 1, 2, 5, 6, 7],
  LEFT: [0, 0, 1, 0, 0, 1, 1, 1],
  VENDORS: [['Vendor A', 61480], ['Vendor B', 27950], ['Vendor C', 12310]],
  // One headline at a time in the black above the horizon: its lines, when it rises and when it leaves. A
  // fourth entry gives each line its own time, where the voice names the lines one by one.
  HEADS: [
    [['Every AI system adds', 'to your AI bill.'], 0.6, 5.3],
    [['The bill arrives once a month,', 'one total from each vendor.'], 5.8, 10.8],
    [['Who spent it? On what work?', 'Was it worth it?'], 12.9, 17.3, [12.9, 14.8]],
    [['Is each job on the right model?', 'Could we own it?'], 18.8, 25.8, [18.8, 21.6]],
    [['One applicant’s question.'], 35.0, 39.8],
    [['A model charges by the token,', 'a piece of a word.'], 40.3, 50.8],
    [['Three and a half cents.'], 55.8, 58.3],
    [['The same question,', '61,900 times a week.'], 58.9, 65.3],
    [['Tokenomics: where', 'every AI dollar goes.'], 66.0, 74.3],
    [['Every budget has an owner.'], 74.9, 79.3],
    [['Akka shows where every AI dollar', 'goes, and who spent it.'], 80.0, 87.3],
    [['Models from any vendor,', 'each at its own price.'], 88.0, 97.3],
    [['A rule is tested on last week', 'before it is used.'], 98.0, 107.3],
    [['Recorded questions', 'can teach a model.'], 107.9, 120.3],
    [['The owner sets', 'the quality bar.'], 120.9, 126.3],
    [['The work your AI already does', 'trains a model you own.'], 127.0, 133.3],
    [['A new model starts', 'with five percent.'], 134.0, 138.3],
    [['The owner sets the limits.'], 139.0, 145.3],
    [['Akka returns the work', 'to the proven model.'], 147.6, 151.3],
    [['Each task goes to', 'the best model for it.'], 152.0, 156.8],
    [['Under half a cent.'], 159.1, 161.3],
    [['A ledger shows what', 'each change saved.'], 162.0, 168.3],
    [['The same accuracy,', 'and a faster answer.'], 169.0, 174.3],
    [['Cost falls while accuracy', 'and performance hold.'], 174.9, 177.9],
    [['Its answers train', 'the next model.'], 178.5, 183.3],
    [['The same loop runs on', 'every AI system you own.'], 184.0, 187.8],
    [['Full control over', 'what your AI costs.'], 188.5, 192.8],
  ],

  render(root) {
    const M = Mock, T = Talk, B = Band;
    root.classList.add('sl-od');
    M.style('sl-od', `
      .sl-od .sky { left: 0; right: 0; text-align: center; }
      .sl-od .eb { top: 52px; }
      .sl-od .pr { top: 104px; }
      .sl-od .pr .t { font: 700 58px/1.12 var(--sans); letter-spacing: -.035em; color: var(--ink); }
      .sl-od .hd { top: 84px; }
      .sl-od .hd .t { font: 700 70px/1.06 var(--sans); letter-spacing: -.04em; color: var(--ink); }
      .sl-od .hd.one { top: 132px; }
      .sl-od .vt { left: 0; top: 0; width: 1920px; height: 80px; }
      .sl-od .vt > div { position: absolute; top: 0; width: 400px; text-align: center; }
      .sl-od .vt i { display: block; font: 600 16px/1 var(--sans); font-style: normal; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-2); }
      .sl-od .vt b { display: block; margin-top: 6px; font: 700 38px/1 var(--sans); letter-spacing: -.03em; color: var(--ink); font-variant-numeric: tabular-nums; }
      .sl-od .band { left: 0; width: 1920px; background: #000; overflow: hidden; box-sizing: border-box; border-top: 1.5px solid var(--yellow); border-bottom: 1.5px solid var(--yellow); }
      .sl-od .band > div { position: absolute; left: 0; width: 1920px; height: 480px; }
      .sl-od .mk { top: 100px; }
      .sl-od .cl { top: 196px; font: 700 70px/1.1 var(--sans); letter-spacing: -.04em; color: var(--ink); }
      .sl-od .ak { top: 190px; font: 600 40px/1.2 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .sl-od .ak b { display: block; margin-top: 14px; font: 600 24px/1 var(--sans); letter-spacing: .08em; color: var(--yellow); }
    `);
    this.plain = Plain.create(root, -this.HIGH.dist * Math.cos(this.HIGH.elev), this.MORE);
    // The requests are drawn on a layer of their own, over the plain and under every label.
    const cv = document.createElement('canvas'), dpr = window.devicePixelRatio || 1;
    cv.width = 1920 * dpr; cv.height = 1080 * dpr; cv.style.cssText = 'left:0;top:0;width:1920px;height:1080px';
    root.appendChild(cv);
    this.req = { ctx: cv.getContext('2d'), dpr };
    // Each system sends a request every few seconds. Seeded, so a frame comes out the same on every render.
    let seed = 23;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    this.em = [[0, 0], [8, 5], [-11, -4], [-10, 2], [-4, -7], [9, -14]].map(([ix, iz]) => ({ x: ix * 60, z: iz * 60, period: 2.3 + 0.8 * rnd(), ph: 4 * rnd() }));
    for (let i = 0; i < 260; i++) this.em.push({ x: Math.round((rnd() * 2 - 1) * 36) * 60, z: Math.round(-18 + rnd() * 70) * 60, period: 2.9 + 2.2 * rnd(), ph: 6 * rnd() });

    const sky = (cls) => root.appendChild(M.html(`<div class="sky ${cls}"></div>`));
    const el = (html) => M.mount(root, html).root;
    this.eb = el('<div class="sky eb tk-eb">Akka Optimize</div>');
    this.pr = T.lines(sky('pr'), ['Akka Optimize shows where', '<span class="tk-y">every AI dollar</span> goes, and sends', 'each task to the best model for it.'], 't');
    this.heads = this.HEADS.map(([lines]) => T.lines(sky(lines.length === 1 ? 'hd one' : 'hd'), lines, 't'));
    this.vt = M.mount(root, `<div class="vt">${this.VENDORS.map(([name], i) => `<div style="left:${280 + 480 * i}px"><i>${name}</i><b data-k="v${i}">$0</b></div>`).join('')}</div>`);

    // The gateway band. Its pictures keep their place on the stage while the band opens about them.
    this.band = el('<div class="band"><div></div></div>');
    this.bandIn = this.band.firstChild;
    this.flow = B.flow(this.bandIn); this.split = B.split(this.bandIn); this.budget = B.budget(this.bandIn);
    this.avoid = B.avoid(this.bandIn); this.ledger = B.ledger(this.bandIn); this.quality = B.quality(this.bandIn);

    this.mk = el(`<div class="sky mk">${M.markSVG(70)}</div>`);
    this.cl = el('<div class="sky cl">Own your intelligence.</div>');
    this.ak = el('<div class="sky ak">Contact us, and we will show you<br>where your AI dollars go.<b>akka.io</b></div>');
  },

  at(t) {
    const M = Mock, T = Talk;
    const span = (a, b) => M.clamp((t - a) / (b - a));
    const sm = (x) => x * x * x * (x * (x * 6 - 15) + 10);
    const io = M.ease.inOutCubic, out3 = M.ease.outCubic;
    const live = M.abs ? M.abs(t) : t;
    const shown = (a, b, c, d) => out3(span(a, b)) * (1 - span(c, d));

    /* ---------- the camera ---------- */
    const mix = (a, b, k) => ({ dist: a.dist * Math.pow(b.dist / a.dist, k), elev: M.lerp(a.elev, b.elev, k), tz: M.lerp(a.tz, b.tz, k), z: M.lerp(a.z || 0, b.z || 0, k) });
    const rise = sm(span(183.6, 188.4));
    let cam = mix(this.WIDE, this.TRAVEL, sm(span(30.5, 35.5)));
    cam.z = 1000 * span(0, 184);                                  // a slow, even drift forward for the whole shot
    cam = mix(cam, this.WIDE, rise);
    cam.x = 8 * Math.sin((live * 2 * Math.PI) / 12);              // a slow sway keeps a held frame alive

    /* ---------- the plain: every system is in production, and each is named at the opening and the close ---------- */
    const bandK = io(span(32.6, 34.6)) * (1 - io(span(183.7, 185.3)));
    const names = [], tags = [];
    this.SHOWN.forEach((i, j) => {
      names[i] = out3(span(1.0 + 0.25 * j, 1.7 + 0.25 * j)) * (1 - span(30.4, 31.2)) + out3(span(185.4 + 0.25 * j, 186.1 + 0.25 * j)) * (1 - span(192.4, 193.0));
      tags[i] = t >= 186.5 + 0.3 * j ? 'On plan' : '';
    });
    const o = this.plain.draw({
      cam,
      reach: Plain.REACH, white: t >= 187.8 ? 1e9 : Plain.REACH * Math.pow(span(184.8, 187.8), 2.6), yellow: 1e9, heroYellow: 1,
      shipped: [1, 1, 1, 1, 1, 1, 1, 1], names, tags, left: this.LEFT,
      lonely: 0, lonelyPhase: 0, rings: [], stationZ: [700, 2500], stationA: 0, line: 0, lineA: 0, ship: 0, lines: 0,
      horizonLine: bandK > 0.001 ? 0 : 1, horizonPulse: 0, leaders: [], feed: { a: 0 }, cross: [], lights: [], bars: [],
    });

    /* ---------- the requests: a point of light leaves each system and runs to the horizon ---------- */
    const { ctx, dpr } = this.req;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, 1920, 1080); ctx.fillStyle = ctx.strokeStyle = '#fff'; ctx.lineCap = 'round';
    for (const e of this.em) {
      const u = ((live + e.ph) % e.period) / 2.4;
      if (u >= 1) continue;
      const s = o.project(e.x, e.z + 5600 * u * u), back = o.project(e.x, e.z + 5600 * Math.pow(Math.max(0, u - 0.02), 2));
      if (!s || !back) continue;
      const r = Math.max(1.2, Math.min(3.6, 4400 / s[2]));
      // A short tail behind the light, no longer than 18 px, so a still shows which way it moves.
      const dx = back[0] - s[0], dy = back[1] - s[1], len = Math.hypot(dx, dy) || 1, k = Math.min(1, 18 / len);
      ctx.globalAlpha = Math.min(1, u * 10) * (1 - Math.max(0, (u - 0.75) / 0.25));
      ctx.lineWidth = r; ctx.beginPath(); ctx.moveTo(s[0] + dx * k, s[1] + dy * k); ctx.lineTo(s[0], s[1]); ctx.stroke();
      ctx.beginPath(); ctx.arc(s[0], s[1], r, 0, 6.2832); ctx.fill();
    }

    /* ---------- the sky: one line of type at a time ---------- */
    const swap = (h, a, b, each) => { if (each) h.ln.forEach((l, i) => M.lineRise(l, t, each[i], 1.0)); else T.linesAt(h, t, a, 0.14, 1.0); h.el.style.opacity = 1 - io(span(b, b + 0.5)); };
    M.riseOut(this.eb, t, 26.2, 32.4);
    swap(this.pr, 26.4, 32.4);
    this.heads.forEach((h, i) => swap(h, this.HEADS[i][1], this.HEADS[i][2], this.HEADS[i][3]));
    M.rise(this.mk, t, 193.3);
    M.riseOut(this.cl, t, 193.6, 196.0);
    M.rise(this.ak, t, 196.4);

    /* ---------- the bill: one total from each vendor, standing on the horizon ---------- */
    this.vt.root.style.transform = `translateY(${(o.horizon - 70).toFixed(1)}px)`;
    this.vt.root.style.opacity = M.ease.css(span(5.9, 6.6)) * (1 - span(25.7, 26.4));      // the totals leave as the promise rises
    this.VENDORS.forEach(([, n], i) => M.countUp(this.vt[`v${i}`], t, 6.1 + 0.3 * i, 3.4, 0, n, (v) => '$' + Math.round(v).toLocaleString('en-US')));

    /* ---------- the gateway band ---------- */
    const top = M.lerp(o.horizon, this.BAND[0], bandK), bottom = M.lerp(o.horizon, this.BAND[1], bandK);
    M.set(this.band, { opacity: bandK > 0.001 ? 1 : 0, top: `${top.toFixed(1)}px`, height: `${(bottom - top).toFixed(1)}px` });
    this.bandIn.style.top = `${(this.BAND[0] - top).toFixed(1)}px`;

    // The first request's place on its line, by time: slow from the system, through the gateway, and on.
    const KEYS = [[35.4, 0], [40.0, 0.14], [51.0, 0.24], [53.1, this.flow.gate], [57.6, 0.62]];
    let hero = null;
    if (t >= KEYS[0][0]) { const n = KEYS.findIndex((k) => t < k[0]), i = n < 0 ? KEYS.length - 1 : Math.max(1, n), a = KEYS[i - 1], b = KEYS[i];
      hero = M.lerp(a[1], b[1], M.clamp((t - a[0]) / (b[0] - a[0]))); }
    const first = t < 70, later = t >= 170;
    this.flow.set({
      a: Math.min(1, span(34.0, 34.8) * (1 - span(65.3, 65.9)) + span(87.5, 88.2) * (1 - span(161.3, 161.9)) + span(178.2, 178.9) * (1 - span(183.3, 183.9))),
      phase: live, zoom: first ? M.lerp(1.6, 1.25, io(span(58.4, 60.4))) : 1,
      src: out3(span(34.2, 35.0)), gw: span(34.6, 36.2),
      hero, heroA: span(35.4, 35.8) * (1 - span(56.6, 57.6)),
      say: shown(36.6, 37.4, 57.6, 58.3), weekly: first ? out3(span(59.6, 60.4)) : 0,
      tokens: [span(42.97, 44.6), span(46.85, 48.2)], merge: span(55.3, 56.6),
      tray: span(54.06, 54.26) + 23 * span(59.0, 65.0), lift: span(108.2, 111.6), formed: span(127.2, 128.8),
      next: 10 * span(179.2, 181.2), lift2: span(181.0, 183.2),
      stream: span(58.6, 59.6), label: out3(span(62.6, 63.4)), week: span(63.2, 64.0), cheap: span(159.0, 160.0),
      models: [span(88.6, 89.6), span(89.5, 90.5), span(90.4, 91.4)], vendor: span(94.0, 95.2),
      rule: shown(97.93, 98.7, 107.2, 107.8), replay: span(101.95, 102.9) * (1 - span(107.2, 107.8)), count: out3(span(104.07, 104.9)),
      teach: span(114.37, 115.4) * (1 - span(120.4, 121.0)), evals: span(116.19, 119.4),
      bar: span(121.0, 122.2) * (1 - span(133.4, 134.0)), v2: span(122.6, 124.4),
      exp: later ? 0 : out3(span(134.6, 135.4)),
      share: -1 + span(134.8, 135.8) + span(152.93, 153.6) + span(153.72, 154.4) + span(154.69, 155.6),
      limits: [span(141.28, 142.2), span(142.24, 143.2)],
      ask: span(151.86, 152.3) * (1 - span(156.6, 157.0)), approved: span(152.58, 152.9),
      elig: { a: later ? 0 : out3(span(145.7, 146.3)), branch: span(146.2, 146.7) * (1 - span(147.9, 148.7)), cross: span(146.7, 147.5), back: span(148.4, 149.2) },
    });
    this.split.set({ a: span(66.0, 66.8) * (1 - span(74.2, 74.7)), total: span(67.6, 68.4), rows: [69.27, 70.12, 71.35, 72.46].map((s) => span(s, s + 1.1)) });
    this.budget.set({ a: span(74.7, 75.3) * (1 - span(79.2, 79.7)) + span(174.6, 175.2) * (1 - span(178.0, 178.5)),
      grow: t < 100 ? span(75.2, 76.8) : 1, prj: t < 100 ? span(77.0, 78.3) : 1, over: t < 100 ? 1 : 1 - span(175.6, 177.0) });
    this.avoid.set({ a: span(79.7, 80.3) * (1 - span(87.2, 87.7)), kinds: [82.48, 83.78, 84.64].map((s) => span(s, s + 0.9)) });
    this.ledger.set({ a: span(162.0, 162.6) * (1 - span(168.2, 168.7)), rows: [span(163.0, 164.0), span(165.4, 166.4)] });
    this.quality.set({ a: span(168.8, 169.4) * (1 - span(174.2, 174.7)), evals: [span(169.25, 170.3), span(170.29, 171.4)], times: [span(171.93, 172.6), span(172.41, 173.2)] });
  },
});
