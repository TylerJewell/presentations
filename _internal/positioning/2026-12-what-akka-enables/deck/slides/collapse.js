/* Time to production, from years to hours. On the left a year line runs down the stage with one tick per year, and the
   gap between years widens from 16 px at 2018 to 365 px for 2026, so the pace of change is seen to grow. 2026 is drawn
   in yellow with a small tick for each month, and the month gaps widen down the year in the same way. Beside the line
   the unit words, Years, Months, Weeks, Days and Hours, shrink; Years sits on 2018 to 2021, Months on 2024 to 2025,
   and Weeks, Days and Hours inside 2026. On the right each unit holds two systems: a fixed-width time, right-aligned
   and level with the logo, then the logo over its use case. The line runs on to an open ring at 2027, with one quiet
   line beside it. The year line draws down the stage faster and faster, and each year, month tick, row and 2027
   appear as the line reaches them: the wait from Years to Months is the longest, and each wait after it shortens by a
   growing margin, so Hours follows Days almost at once. */
registerSlide({
  id: 'collapse',
  act: 'opening',
  title: 'AI (with Akka) is accelerating time to production',
  transition: 'cross',
  beats: [
    { t: 14.5, say: "Before I talk about AI adoption, I want to show you what we have seen across our own customer projects. Verizon's commerce platform took two years to reach production. Swiggy's AI-driven driver routing took a year and a half. Senior, experienced engineers built both. In 2024 and 2025 the time fell to months. Coupang's .NET application took nine months, and Dojo's merchant onboarding took three. This year, with AI doing the work, it fell to weeks and then to days. CCS Medical moved its model training in eight weeks, and a top-five North American bank built its payments system in twelve weeks. Manulife rebuilt its underwriting calculator in four days, and John Hancock rebuilt its licensing and compensation mainframe in three. Now it takes hours. A global airline's RAG chat application, which follows more than 100,000 rules, took 36 hours, and its code went from 210,000 lines to 9,000; and John Hancock's illustration system took 12. Dojo and John Hancock built theirs with college graduates and product managers. And it keeps getting shorter. In 2027, modernization and ideation become continuous: a factory for every idea." },
  ],

  /* [unit, word size, y of the row's centre, [[logo file, or 'airline' or 'bank' for an unnamed customer, time, use case], ...]] */
  ROWS: [
    ['Years', 104, 376, [['verizon', '2 yrs', 'Commerce platform'], ['swiggy', '1.5 yrs', '3M TPS AI-routing']]],
    ['Months', 84, 491, [['coupang', '9 mos', '1M TPS .NET replatform'], ['dojo', '3 mos', 'Merchant onboarding']]],
    ['Weeks', 64, 598, [['ccsmedical', '8 wks', 'Model training'], ['bank', '12 wks', '$500B payments system rewrite']]],
    ['Days', 50, 703, [['manulife', '4 days', 'Underwriting calculator'], ['johnhancock', '3 days', 'Licensing and comp mainframe rewrite']]],
    ['Hours', 40, 810, [['airline', '36 hrs', 'RAG chat app with 100K+ rules'], ['johnhancock', '12 hrs', 'Illustration system rebuild']]],
  ],
  /* the y of each year's tick; the gaps widen down the stage */
  TICK: { 2018: 345, 2019: 361, 2020: 379, 2021: 399, 2022: 421, 2023: 445, 2024: 472, 2025: 510, 2026: 553, 2027: 918 },
  /* logo heights as a share of 44 px, set by eye so the marks carry the same weight */
  K: { verizon: .74, swiggy: .96, coupang: .86, manulife: .74, johnhancock: .86, dojo: .64, ccsmedical: .84 },
  BANK: 'Top-5 North American bank',

  render(root) {
    const M = Mock, T = this.TICK;
    root.classList.add('sl-col');
    M.style('sl-col', `
      .sl-col .yl { left: 262px; width: 0; border-left: 1.5px solid rgba(241,241,241,.35); transform-origin: top; }
      .sl-col .yl.y { border-left-color: var(--yellow); }
      .sl-col .mo { left: 255px; width: 15px; height: 1.5px; background: rgba(255,206,74,.75); }
      .sl-col .fd { left: 262px; width: 0; height: 60px; border-left: 1.5px solid; border-image: linear-gradient(rgba(241,241,241,.35), transparent) 1; }
      .sl-col .yr { left: 150px; width: 128px; height: 0; }
      .sl-col .yr > div { position: absolute; left: 0; top: 0; transform: translateY(-50%); display: flex; align-items: center; }
      .sl-col .yr span { width: 92px; text-align: right; font: 600 18px/1 var(--sans); color: var(--ink-3); font-variant-numeric: tabular-nums; }
      .sl-col .yr i { margin-left: 14px; width: 13px; height: 13px; border-radius: 50%; background: var(--ink-3); }
      .sl-col .yr.on span { color: var(--yellow); font-size: 24px; }
      .sl-col .yr.on i { background: var(--yellow); }
      .sl-col .yr.nx span { color: var(--yellow); font-size: 24px; }
      .sl-col .yr.nx i { margin-left: 12px; width: 17px; height: 17px; background: #000; border: 2.5px solid var(--yellow); box-sizing: border-box; }
      .sl-col .un { left: 320px; height: 0; }
      .sl-col .un > div { position: absolute; left: 0; top: 0; transform: translateY(-50%); font: 700 64px/1 var(--sans); letter-spacing: -.04em; color: var(--ink); white-space: nowrap; }
      .sl-col .en { width: 440px; height: 0; }
      .sl-col .en > div { position: absolute; left: 0; top: 0; width: 440px; transform: translateY(-50%); display: grid; grid-template-columns: 140px 1fr; align-items: start; }
      .sl-col .en .t { height: 44px; display: flex; align-items: flex-end; justify-content: flex-end; padding: 0 22px 2px 0; box-sizing: border-box;
        font: 700 32px/1 var(--sans); letter-spacing: -.02em; color: var(--yellow); white-space: nowrap; font-variant-numeric: tabular-nums; }
      .sl-col .en .lw { height: 44px; display: flex; align-items: flex-end; }
      .sl-col .en .lw img { display: block; width: auto; }
      .sl-col .en .bk { font: 700 22px/1 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; padding-bottom: 6px; }
      .sl-col .en p { margin: 8px 0 0; font: 500 22px/1.15 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .sl-col .nx2 { left: 272px; width: 1498px; height: 0; }
      .sl-col .nx2 > div { position: absolute; left: 0; top: 0; width: 1498px; transform: translateY(-50%); display: flex; align-items: center; gap: 18px; }
      .sl-col .nx2 i { flex: none; width: 34px; height: 1.5px; background: var(--yellow); }
      .sl-col .nx2 b { flex: none; font: 500 24px/1 var(--sans); letter-spacing: .005em; color: var(--ink-2); white-space: nowrap; }
      .sl-col .nx2 b .ai { color: var(--yellow); }
      .sl-col .nx2 s { position: relative; flex: 1; height: 1.5px; background: linear-gradient(90deg, rgba(255,206,74,.7), transparent 70%); }
      .sl-col .nx2 s em { position: absolute; top: -3.25px; left: 0; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--yellow); opacity: 0; }
      .sl-col .nx2 u { position: relative; flex: none; display: flex; color: var(--yellow); text-decoration: none; margin: -8px -4px 0 -2px; }
      .sl-col .nx2 u .gl { position: absolute; left: 50%; top: 43%; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%;
        background: var(--yellow); filter: blur(7px); opacity: 0; }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['AI (with Akka) is accelerating', '<span class="tk-y">time to production.</span>']);

    /* the year line to 2026 in grey, 2026 itself in yellow */
    this.line = M.mount(root, `<div class="yl" style="top:${T[2018]}px;height:${T[2026] - T[2018]}px"></div>`).root;
    this.line26 = M.mount(root, `<div class="yl y" style="top:${T[2026]}px;height:${T[2027] - T[2026]}px"></div>`).root;
    /* month ticks inside 2026: eleven between January and the next year, each gap 1.15 times the one before */
    const G = [1]; for (let k = 1; k < 12; k++) G.push(G[k - 1] * 1.15);
    const sum = G.reduce((a, b) => a + b, 0);
    let y = T[2026];
    this.months = G.slice(0, 11).map((g) => { y += (g / sum) * (T[2027] - T[2026]); return { y, el: M.mount(root, `<div class="mo" style="top:${y}px"></div>`).root }; });
    this.fd = M.mount(root, `<div class="fd" style="top:${T[2027]}px"></div>`).root;
    this.yrs = Object.keys(T).map(Number).map((yr) => ({
      yr,
      el: M.mount(root, `<div class="yr${yr === 2026 ? ' on' : yr === 2027 ? ' nx' : ''}" style="top:${T[yr]}px"><div><span>${yr}</span><i></i></div></div>`).root,
    }));
    const logo = (f) => (f === 'airline' ? Logos.pseudo('Global airline', 36) : f === 'bank' ? Logos.pseudo(this.BANK, 36)
      : `<img src="logos/${f}.svg" alt="${f}" style="height:${Math.round(44 * this.K[f])}px">`);
    this.rows = this.ROWS.map(([unit, size, ry, ents]) => ({
      ry,
      un: M.mount(root, `<div class="un" style="top:${ry}px"><div style="font-size:${size}px">${unit}</div></div>`).root,
      en: ents.map(([f, tm, line], i) => M.mount(root, `<div class="en" style="left:${i ? 1236 : 800}px;top:${ry}px"><div>
        <span class="t">${tm}</span><div><div class="lw">${logo(f)}</div><p>${line}</p></div></div></div>`).root),
    }));
    /* the 2027 line, one span per letter so it can be written out from left to right; "AI" in ideAItion is yellow */
    const words = [['Continuous modernization and ide'], ['AI', 'ai'], ['tion, a factory for every idea']];
    const letters = words.map(([s, c]) => [...s].map((ch) => `<span${c ? ` class="${c}"` : ''}>${ch === ' ' ? '&nbsp;' : ch}</span>`).join('')).join('');
    this.nx = M.mount(root, `<div class="nx2" style="top:${T[2027]}px"><div><i></i><b>${letters}</b><u><span class="gl"></span>${Icons.idea(34)}</u><s>${'<em></em>'.repeat(4)}</s></div></div>`).root;
    this.nxBulb = this.nx.querySelector('u');
    this.nxGlow = this.nx.querySelector('u .gl');
    this.nxIdeas = [...this.nx.querySelectorAll('s em')];
    this.nxTick = this.nx.querySelector('i');
    this.nxLetters = [...this.nx.querySelectorAll('b span')];
    this.nxTail = this.nx.querySelector('s');
  },

  at(t) {
    const M = Mock, T = this.TICK;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* the tip of the year line sweeps from 2018 to 2027 through the first beat, speeding up as it goes: it passes
       through KEY, one [time, y] point for each row from Months to Hours and one for 2027, and each wait is shorter than
       the one before by a growing margin (about a half, then a third), so Years to Months is the longest and Hours follows Days almost at once. tipAt gives the time the
       tip reaches a given y, so each row and 2027 arrive as the line reaches them */
    const S0 = 1.0, y0 = T[2018];
    const KEY = [[S0, y0]];
    [[4.8, 451], [2.6, 558], [1.6, 663], [0.9, 770], [0.6, T[2027]]].forEach(([dt, y]) => KEY.push([KEY[KEY.length - 1][0] + dt, y]));
    const D = KEY[KEY.length - 1][0] - S0;
    const lerp = (x, xi, yi) => {
      for (let k = 1; k < KEY.length; k++) {
        if (x <= KEY[k][xi]) return KEY[k - 1][yi] + (KEY[k][yi] - KEY[k - 1][yi]) * M.clamp((x - KEY[k - 1][xi]) / (KEY[k][xi] - KEY[k - 1][xi]));
      }
      return KEY[KEY.length - 1][yi];
    };
    const tip = t <= S0 ? y0 : lerp(t, 0, 1);
    const tipAt = (y) => (y <= y0 ? S0 : lerp(y, 1, 0));
    const frac = (a, b) => M.clamp((tip - a) / (b - a));
    this.line.style.transform = `scaleY(${frac(T[2018], T[2026]).toFixed(4)})`;
    this.line26.style.transform = `scaleY(${frac(T[2026], T[2027]).toFixed(4)})`;
    this.months.forEach((m) => { m.el.style.opacity = M.prog(tip, m.y - 6, 6); });
    this.yrs.forEach(({ yr, el }) => M.fade(el, t, tipAt(T[yr]) - 0.1, 0.4));
    this.rows.forEach((r) => {
      const s = tipAt(r.ry - 40);
      M.rise(r.un, t, s, { dy: 10, dur: 0.5, fade: 0.4 });
      r.en.forEach((el) => M.rise(el, t, s, { dy: 10, dur: 0.5, fade: 0.4 }));
    });

    /* 2027, as the line reaches it: the tick, then the line written out letter by letter from left to right, still
       speeding up (letter k appears at the square root of its share of the run, so the pace keeps rising), then the
       trailing rule draws out to the right */
    const W0 = S0 + D, WD = 1.8, n = this.nxLetters.length;
    M.fade(this.fd, t, W0, 0.6);
    M.fade(this.nxTick, t, W0, 0.3);
    this.nxLetters.forEach((el, k) => M.fade(el, t, W0 + 0.2 + WD * Math.sqrt(k / n), 0.12));
    /* then the bulb lights at the end of the words, the rule draws out from it, and the line runs on: the bulb glows
       softly and ideas leave it one after another along the rule, shrinking away as the rule fades, on the live clock */
    const BU = W0 + 0.2 + WD, live = M.abs(t);
    M.fade(this.nxBulb, t, BU, 0.4);
    const lit = M.prog(t, BU + 0.1, 0.5);
    this.nxGlow.style.opacity = (lit * (0.32 + 0.14 * Math.sin(live * Math.PI * 2 / 3))).toFixed(3);
    this.nxTail.style.transformOrigin = 'left center';
    this.nxTail.style.transform = `scaleX(${M.ease.outCubic(M.prog(t, BU + 0.2, 0.6)).toFixed(4)})`;
    const run = M.prog(t, BU + 0.8, 0.6);
    this.nxIdeas.forEach((el, j) => {
      const f = ((live / 4.8 + j / this.nxIdeas.length) % 1 + 1) % 1;
      el.style.left = `${(f * 70).toFixed(2)}%`;
      /* full-strength yellow that shrinks away as the rule fades, since dimmed yellow reads as brown on black */
      el.style.opacity = run.toFixed(3);
      el.style.transform = `scale(${(Math.min(1, f / 0.06) * (1 - f)).toFixed(3)})`;
    });
  },
});
