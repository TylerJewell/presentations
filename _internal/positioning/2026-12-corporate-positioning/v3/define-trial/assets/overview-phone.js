/* Plays the platform overview's figures below 900px, where the deck's 1920 x 1080 slides would be too small to read.
   Each figure is the phone drawing of one slide: the same picture and the same motion, laid out on a tall narrow
   stage in type set at its own size. A figure is built in a .ph-fig element, named by data-fig, by build(root, W)
   of its entry in FIG. build returns at(t, live, part): t is story time in seconds on the slide's own timeline,
   live is the wall clock for motion that keeps going, and part(key, el) is the story time since el came on screen.

   A figure whose entry has `from` is scrubbed. Its .track is taller than the screen, its .pin stays under the header,
   and the scroll position sets t between from and to, as overview-stage.js does at 900px and wider; the story up
   to `from` plays as the section scrolls up to the header. When the figure cannot fit the room the pin leaves under
   the headline at MINK of its size, the section is not pinned and t follows the figure's way up the screen. A
   figure without `from` plays through once each time it scrolls into view.

   Every figure plays whatever the reduced-motion setting. Without scripts, and in a
   browser without the observers used here, the .nar figures show instead. */
(function () {
  'use strict';
  if (!window.matchMedia || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;

  const clamp = (x) => Math.min(1, Math.max(0, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  /* 0 before a, 1 after b, linear between */
  const span = (v, a, b) => clamp((v - a) / (b - a));
  const prog = (t, start, dur) => clamp((t - start) / dur);
  const io3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const out3 = (x) => 1 - Math.pow(1 - x, 3);
  /* smootherstep: no velocity and no acceleration at either end, so a move starts and settles without a jolt */
  const sm = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
  const WHITE = [241, 241, 241], YELLOW = [255, 206, 74], GREY = [166, 166, 166];
  const mix = (a, b, k) => `rgb(${[0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * clamp(k))).join(',')})`;
  /* a number in 0..1 from two integers, so a field of marks is the same on every build */
  const hash = (a, b) => {
    let x = Math.imul(a + 0x9E3779B9, 0x85EBCA6B) ^ Math.imul(b + 0x7F4A7C15, 0xC2B2AE35);
    x ^= x >>> 15; x = Math.imul(x, 0x2C1B3C6D); x ^= x >>> 12; x = Math.imul(x, 0x297A2D39); x ^= x >>> 15;
    return (x >>> 0) / 4294967296;
  };

  const add = (root, html) => { const d = document.createElement('div'); d.innerHTML = html; return root.appendChild(d.firstElementChild); };
  const NS = 'http://www.w3.org/2000/svg';
  const svg = (tag, attrs, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  };
  const show = (el, t, start, dur = 0.5) => { const o = out3(prog(t, start, dur)); el.style.opacity = o.toFixed(3); return o; };
  const rise = (el, t, start, dy = 8, dur = 0.6) => {
    const p = out3(prog(t, start, dur));
    el.style.opacity = p.toFixed(3);
    el.style.transform = `translateY(${((1 - p) * dy).toFixed(2)}px)`;
  };
  /* a path made with pathLength 1 and a dash of 1 draws from its start; it is hidden until then, because a round cap
     shows as a point on a dash of no length */
  const draw = (path, t, start, dur, ease = io3) => {
    const p = ease(prog(t, start, dur));
    path.style.strokeDashoffset = (1 - p).toFixed(4);
    path.style.visibility = p > 0 ? 'visible' : 'hidden';
  };
  const DRAWN = { pathLength: 1, 'stroke-dasharray': 1 };

  /* The deck's two shared marks on a 48 x 48 grid: an idea is an unlit bulb, an existing system a rack of three bays. */
  const ICON = {
    idea: '<g fill="currentColor"><rect x="19.4" y="32" width="9.2" height="1.8"/><rect x="19.4" y="34.8" width="9.2" height="1.6"/>'
      + '<rect x="19.4" y="37.4" width="9.2" height="2.1"/><rect x="21.8" y="39.5" width="4.4" height="2.2"/></g>'
      + '<circle cx="24" cy="21" r="11" fill="none" stroke="currentColor" stroke-width="3"/>',
    system: '<g fill="none" stroke="currentColor" stroke-width="3"><rect x="11" y="6" width="26" height="36" rx="2.5"/>'
      + '<line x1="11" y1="18" x2="37" y2="18"/><line x1="11" y1="30" x2="37" y2="30"/></g>'
      + '<g fill="currentColor"><circle cx="30.5" cy="12" r="2.2"/><circle cx="30.5" cy="24" r="2.2"/><circle cx="30.5" cy="36" r="2.2"/></g>',
  };
  const icon = (name, h) => `<svg viewBox="0 0 48 48" width="${h}" height="${h}" aria-hidden="true">${ICON[name]}</svg>`;

  /* A canvas over a figure, at up to three device pixels a CSS pixel. begin() readies it for one frame. */
  function canvas(root, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 3), cv = document.createElement('canvas');
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.style.width = `${w}px`; cv.style.height = `${h}px`;
    root.appendChild(cv);
    const c = cv.getContext('2d');
    return {
      el: cv,
      begin() {
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.globalAlpha = 1; c.setLineDash([]); c.lineCap = 'butt'; c.lineJoin = 'miter';
        c.clearRect(0, 0, w, h);
        return c;
      },
    };
  }

  const FIG = {};

  /* ------------------------------------------------------------------------------------------------------------
     Slide 2. Time to production, from years to hours. The year line runs down the left with one tick a year, and
     the gap between years widens down the stage; 2026 is yellow with a tick for each month. Beside the line the
     unit words shrink from Years to Hours, each with the systems built in that time. The line ends on an open ring
     at 2027. The tip of the line moves faster and faster, and each year, row and 2027 appear as it reaches them. */
  FIG.time = {
    from: 2.2, to: 15, scrub: 1.6, live: true,
    /* [unit, word size, [[time, customer, use], ...]] */
    ROWS: [
      ['Years', 30, [['2 yrs', 'Fortune 500 telecom', 'Commerce platform'], ['1.5 yrs', 'Food delivery company', 'AI routing system']]],
      ['Months', 22.5, [['9 mos', 'Coupang', '1M TPS .NET replatform'], ['3 mos', 'Dojo', 'Merchant onboarding']]],
      ['Weeks', 19.5, [['12 wks', 'Top-5 North American bank', 'Payments system rewrite']]],
      ['Days', 16.5, [['4 days', 'Fortune Global 500 insurer', 'Underwriting calculator'], ['3 days', 'Fortune Global 500 insurer', 'Licensing and comp mainframe rewrite']]],
      ['Hours', 14, [['36 hrs', 'Global airline', 'RAG chat app with 100K+ rules'], ['12 hrs', 'Fortune Global 500 insurer', 'Illustration system rebuild']]],
    ],

    build(root) {
      root.classList.add('ph-tm');
      /* the 2027 line, one span a letter so it can be written out; "AI" in ideAItion is yellow */
      const letters = [['Continuous modernization and ide'], ['AI', 'ph-ai'], ['tion, a factory for every idea']]
        .map(([s, c]) => [...s].map((ch) => `<span${c ? ` class="${c}"` : ''}>${ch}</span>`).join('')).join('');
      root.innerHTML = this.ROWS.map(([unit, size, ents]) => `<div class="ph-tm-row"><div class="ph-tm-un" style="font-size:${size}px">${unit}</div><div>${
        ents.map(([tm, who, use]) => `<div class="ph-tm-en"><span class="ph-tm-t">${tm}</span><b>${who}</b><span class="ph-tm-d">${use}</span></div>`).join('')}</div></div>`).join('')
        + `<p class="ph-tm-nx">${letters}<u><b></b>${icon('idea', 16)}</u></p>`;
      const rows = [...root.querySelectorAll('.ph-tm-row')].map((el) => ({ top: el.offsetTop, un: el.firstElementChild, en: [...el.querySelectorAll('.ph-tm-en')] }));
      const nx = root.querySelector('.ph-tm-nx');

      /* the y of each year's tick. Years stands on 2018 to 2023, Months on 2024 and 2025, and Weeks, Days and Hours
         inside 2026; each gap from 2018 to 2024 is a tenth longer than the one before */
      const Y = { 2018: rows[0].top + 5, 2024: rows[1].top + 7, 2026: rows[2].top - 4, 2027: nx.offsetTop + 9 };
      const g0 = (Y[2024] - Y[2018]) * 0.1 / (Math.pow(1.1, 6) - 1);
      for (let k = 1; k < 6; k++) Y[2018 + k] = Y[2017 + k] + g0 * Math.pow(1.1, k - 1);
      Y[2025] = lerp(Y[2024], Y[2026], 0.42);

      const line = add(root, `<div class="ph-tm-ln" style="top:${Y[2018]}px;height:${Y[2026] - Y[2018]}px"></div>`);
      const line26 = add(root, `<div class="ph-tm-ln ph-y" style="top:${Y[2026]}px;height:${Y[2027] - Y[2026]}px"></div>`);
      /* month ticks inside 2026: eleven, each gap 1.15 times the one before */
      const G = [1]; for (let k = 1; k < 12; k++) G.push(G[k - 1] * 1.15);
      const sum = G.reduce((a, b) => a + b, 0);
      let my = Y[2026];
      const months = G.slice(0, 11).map((g) => { my += (g / sum) * (Y[2027] - Y[2026]); return { y: my, el: add(root, `<div class="ph-tm-mo" style="top:${my}px"></div>`) }; });
      const yrs = Object.keys(Y).map(Number).map((yr) => ({ yr,
        el: add(root, `<div class="ph-tm-yr${yr === 2026 ? ' ph-now' : yr === 2027 ? ' ph-next' : ''}" style="top:${Y[yr]}px"><div><span>${yr}</span><i></i></div></div>`) }));
      const fd = add(root, `<div class="ph-tm-fd" style="top:${Y[2027] + 6}px"><em></em><em></em><em></em></div>`);
      const ideas = [...fd.children], ltr = [...nx.querySelectorAll('span')], bulb = nx.querySelector('u'), glow = nx.querySelector('u b');

      /* the tip of the line passes through KEY, one [time, y] point for each row from Months to Hours and one for
         2027; each wait is shorter than the one before, so Hours follows Days almost at once */
      const S0 = 1.0, KEY = [[S0, Y[2018]]];
      [[4.8, rows[1].top - 2], [2.6, rows[2].top - 2], [1.6, rows[3].top - 2], [0.9, rows[4].top - 2], [0.6, Y[2027]]]
        .forEach(([dt, y]) => KEY.push([KEY[KEY.length - 1][0] + dt, y]));
      const at = (x, xi, yi) => {
        for (let k = 1; k < KEY.length; k++) {
          if (x <= KEY[k][xi]) return KEY[k - 1][yi] + (KEY[k][yi] - KEY[k - 1][yi]) * clamp((x - KEY[k - 1][xi]) / (KEY[k][xi] - KEY[k - 1][xi]));
        }
        return KEY[KEY.length - 1][yi];
      };
      const tipAt = (y) => (y <= Y[2018] ? S0 : at(y, 1, 0));
      const W0 = KEY[KEY.length - 1][0], WD = 1.8, BU = W0 + 0.2 + WD;

      return (t, live) => {
        const tip = t <= S0 ? Y[2018] : at(t, 0, 1);
        line.style.transform = `scaleY(${span(tip, Y[2018], Y[2026]).toFixed(4)})`;
        line26.style.transform = `scaleY(${span(tip, Y[2026], Y[2027]).toFixed(4)})`;
        months.forEach((m) => { m.el.style.opacity = prog(tip, m.y - 3, 3).toFixed(3); });
        yrs.forEach(({ yr, el }) => show(el, t, tipAt(Y[yr]) - 0.1, 0.4));
        rows.forEach((r, k) => {
          const s = k ? KEY[k][0] : S0;
          rise(r.un, t, s, 8, 0.5);
          r.en.forEach((el, i) => rise(el, t, s + 0.12 * i, 8, 0.5));
        });
        /* 2027: the line written out letter by letter, still speeding up, then the bulb lights and the line runs
           on under the ring, ideas leaving along it one after another */
        ltr.forEach((el, k) => show(el, t, W0 + 0.2 + WD * Math.sqrt(k / ltr.length), 0.12));
        show(bulb, t, BU, 0.4);
        glow.style.opacity = (prog(t, BU + 0.1, 0.5) * (0.32 + 0.14 * Math.sin(live * Math.PI * 2 / 3))).toFixed(3);
        fd.style.opacity = prog(t, W0, 0.6).toFixed(3);
        const run = prog(t, BU + 0.8, 0.6);
        ideas.forEach((el, j) => {
          const f = ((live / 3.6 + j / ideas.length) % 1 + 1) % 1;
          el.style.transform = `translateY(${(f * 26).toFixed(2)}px) scale(${(Math.min(1, f / 0.08) * (1 - f)).toFixed(3)})`;
          el.style.opacity = run.toFixed(3);
        });
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     The road with its stages held by cables: the picture slide 15 is drawn on. Seven lanes lie on the plain
     and run away from the viewer up the screen, one lane for each stage, and distance along a lane is calendar time.
     Built in series, each stage starts where the stage before it ended, so the seven step away to the yellow
     production line at the far end.

     Each constraint in FORCES is an anchor on the open ground beside the stages, with a cable to each thing it
     holds: `stages` are stage numbers from 0, each held at the near right corner of its top, and `joins` are the
     links after those stages, each held at its middle. Hand-offs stands at the far left, after its name; the other
     three stand at the right, before their names, one under another in the order of `row`. `how` is a line under a
     constraint's name.

     The figure owns the timeline and calls draw(s) for every frame, with the state of that instant in s: reach
     (how far the plain's dots have spread), line (how far the lane lines are drawn), head (how many stages are
     built), E[k] (how far stage k has slid forward) and was[k] (the same 0.7 s earlier), up[j] (how far constraint
     j has appeared), drawn and come (how far the production line is drawn and has come forward), and on each cable
     `on` and `rel`, how far it has reached its place and how far it has let go.

     Sliding forward, a stage closes into one slab and turns yellow. The six stages before Release come to rest side
     by side at the near edge, and Release keeps a short tail that ends on the production line once that has come
     forward. A dashed outline stays where each stage was. */
  function road(root, W, FORCES, bracket) {
    const STAGES = ['Plan', 'Budget', 'Allocate', 'Build', 'Test', 'Review', 'Release'];
    /* a narrow road is drawn deeper: its stages reach further under the names at the right, which need the room */
    const N = 7, ZF = 1.5, NEAR = W < 340 ? 392 : 346, FAR = 60;
    /* one-point perspective in px at the near edge (z = 1): the vanishing point (VX, VY) and the camera's height HC */
    const HC = (NEAR - FAR) * ZF / (ZF - 1), VX = W / 2, VY = NEAR - HC;
    const MG = 8, LW = (W - 2 * MG) / N, L0 = MG - W / 2, RIGHT = -L0, PAD = 4;
    const ZL = ZF + 0.02;        /* the production line while the stages are in series */
    const GZ = 0.024;            /* the gap in z between the end of one stage and the start of the next */
    const SLABS = 4, GAP = 0.004;
    const LA = 0.011, STEP = 0.002, TAIL = 0.026;   /* once they run together: a stage's length, each one's later start, and Release's length */
    const ZP = 1.04;             /* the production line once it has come forward */
    const HB = 7, HA = 2.5;      /* a slab's height built in series, and once the stages run together */
    const P = (x, z, h = 0) => [VX + x / z, VY + (HC - h) / z];
    const zs = (k) => 1 + (k * (ZF - 1)) / N;
    const after = (k) => [1 + k * STEP, 1 + k * STEP + (k === N - 1 ? TAIL : LA)];

    root.classList.add('ph-rd');
    const cv = canvas(root, W, NEAR + 4);
    /* the stage names stand in one row when a lane is wide enough for the longest of them, and in two when not */
    const two = LW < 47.5, foot = NEAR + (two ? 39 : 24);
    root.style.height = `${foot + (bracket ? 26 : 0)}px`;
    const ln = STAGES.map((s, k) => add(root, `<div class="ph-rd-ln" style="left:${VX + L0 + k * LW}px;top:${NEAR + 9 + (two && k % 2 ? 15 : 0)}px;width:${LW}px">${s}</div>`));
    const pr = add(root, '<div class="ph-rd-pr">Production</div>');
    const an = FORCES.map((f) => add(root, `<div class="ph-rd-an"><b>${f.name}</b>${f.how ? `<span>${f.how}</span>` : ''}</div>`));
    let sp = null, by = null;
    if (bracket) {
      sp = add(root, `<div class="ph-rd-sp" style="left:${MG}px;top:${foot}px;width:${W - 2 * MG}px"></div>`);
      by = add(root, `<div class="ph-rd-by" style="left:${MG}px;top:${foot + 10}px;width:${W - 2 * MG}px">${bracket}</div>`);
    }

    /* the anchors: the three at the right share one x, set by the widest name, and a `how` line wraps under its name.
       The top one stands below every stage that reaches under its name, and the bottom one leaves room under its
       `how` line for the word Production at the near edge. */
    const nameW = an.map((el) => { const r = document.createRange(); r.selectNodeContents(el.firstElementChild); return r.getBoundingClientRect().width; });
    const RB = Math.max(96, ...nameW.filter((_, j) => !FORCES[j].left)) + 2, RX = W - 3 - RB - 9;
    let top = FAR + 0.273 * (NEAR - FAR);
    for (let k = 0; k < N; k++) {
      const x = L0 + (k + 1) * LW - PAD;
      if (Math.max(P(x, zs(k), HB)[0], P(x, zs(k + 1) - GZ, HB)[0]) > RX - 7) top = Math.max(top, P(0, zs(k))[1] + 12);
    }
    const bottom = P(0, ZP)[1] - 59;
    FORCES.forEach((f, j) => {
      const el = an[j];
      if (f.left) { f.at = [MG + nameW[j] + 9, P(0, 1.47)[1]]; el.style.left = `${MG}px`; el.style.width = '112px'; }
      else { f.at = [RX, lerp(top, bottom, f.row / 2)]; el.style.left = `${RX + 9}px`; el.style.width = `${RB}px`; }
      el.style.top = `${f.at[1] - 8}px`;
    });

    /* every cable: its constraint, the point it holds, and the part of the build (in stages) at which it reaches */
    const CABLES = [];
    FORCES.forEach((f, j) => {
      (f.stages || []).forEach((k) => CABLES.push({ j, z: zs(k), to: P(L0 + (k + 1) * LW - PAD, zs(k), HB), from: k - 0.55 }));
      (f.joins || []).forEach((k) => CABLES.push({ j, join: k, z: zs(k + 1), to: P(L0 + (k + 1) * LW, zs(k + 1) - GZ / 2, HB), from: k + 0.45 }));
    });

    /* the plain's dots: a square grid on the ground, two columns to a lane */
    const dots = [];
    for (let iz = 0; iz <= 62; iz++) for (let ix = -10; ix <= 23; ix++) dots.push({ x: L0 + (ix + 0.5) * LW / 2, z: 1 + iz * 0.0145, u: hash(ix, iz) });

    return {
      N, CABLES, ln, an, pr, sp, by, canvas: cv.el,

      /* The word Production over the right end of its line: at the far end when `near` is false, and at the near
         edge, once the line has come forward, when true. */
      label(near) {
        const end = P(RIGHT + 6, near ? ZP : ZL);
        pr.style.right = `${near ? 2 : Math.max(2, W - end[0] - 34)}px`;
        pr.style.top = `${end[1] - 19}px`;
      },

      draw(s) {
        const c = cv.begin(), { head, E } = s;
        const quad = (pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
        const line = (a, b) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
        const dot = (p, r) => { c.beginPath(); c.arc(p[0], p[1], r, 0, 6.2832); c.fill(); };

        /* the plain: dots spread away from the viewer and fade to black past the production line */
        c.fillStyle = '#6e6e6e';
        for (const d of dots) {
          if (d.z > s.reach) continue;
          const p = P(d.x, d.z);
          if (p[0] < -4 || p[0] > W + 4) continue;
          const a = (1 - sm(span(d.z, 1.38, 1.72))) * span(s.reach - d.z, 0, 0.2);
          if (a < 0.02) continue;
          c.globalAlpha = a;
          dot(p, Math.max(0.6, (1.15 + 0.3 * d.u) / d.z));
        }
        c.globalAlpha = 1;

        /* the lane lines, drawn from the near edge to the far end */
        const zEnd = ZF + 0.03;
        if (s.line > 0) {
          const zl = lerp(1, zEnd, s.line);
          for (let i = 0; i <= N; i++) {
            const a = P(L0 + i * LW, 1), b = P(L0 + i * LW, zl);
            const g = c.createLinearGradient(0, a[1], 0, P(0, zEnd)[1]);
            g.addColorStop(0, 'rgba(241,241,241,.44)'); g.addColorStop(1, 'rgba(241,241,241,.2)');
            c.strokeStyle = g; c.lineWidth = 1;
            line(a, b);
          }
          c.strokeStyle = 'rgba(241,241,241,.44)';
          const a = P(L0, 1), b = P(RIGHT, 1);
          line(a, [lerp(a[0], b[0], s.line), a[1]]);
        }

        /* a stage's name is grey until its stage starts */
        ln.forEach((el, k) => { el.style.color = mix(GREY, WHITE, span(head, k, k + 0.25)); });

        /* on the ground: the outline each stage leaves behind */
        for (let k = 0; k < N; k++) {
          const g = Math.min(1, E[k] * 6);
          if (g <= 0) continue;
          const xa = L0 + k * LW + PAD, xb = xa + LW - 2 * PAD, za = zs(k), zb = zs(k + 1) - GZ;
          c.globalAlpha = g; c.strokeStyle = '#A6A6A6'; c.lineWidth = 1; c.setLineDash([4, 3.5]);
          quad([P(xa, za), P(xb, za), P(xb, zb), P(xa, zb)]); c.stroke();
          c.setLineDash([]); c.globalAlpha = 1;
        }

        /* a stage is four slabs, far slabs drawn first; sliding forward they close into one */
        const stage = (k) => {
          const built = clamp(head - k), e = E[k], to = after(k);
          const xa = L0 + k * LW + PAD, xb = xa + LW - 2 * PAD;
          const za = lerp(zs(k), to[0], e), zb = lerp(zs(k + 1) - GZ, to[1], e);
          const h = lerp(HB, HA, e), gap = GAP * (1 - sm(span(e, 0, 0.7))), len = (zb - za - (SLABS - 1) * gap) / SLABS;
          const col = mix(WHITE, YELLOW, sm(span(e, 0.45, 0.95)));
          /* while a stage slides, three hairlines trail from its far edge back over the ground it has just left */
          if (e > 0 && e < 1) {
            const zWas = lerp(zs(k + 1) - GZ, to[1], s.was[k]);
            c.strokeStyle = col; c.lineWidth = 1; c.globalAlpha = Math.min(1, (zWas - zb) * 30);
            [0.2, 0.5, 0.8].forEach((f) => { const x = lerp(xa, xb, f); line(P(x, zb), P(x, zWas)); });
            c.globalAlpha = 1;
          }
          const one = gap < 0.0002;
          for (let i = SLABS - 1; i >= 0; i--) {
            /* a slab grows away from the viewer and rises as its work is done */
            const q = clamp(built * SLABS - i);
            if (q <= 0) continue;
            const a = za + i * (len + gap), b = a + len * q + (one && i < SLABS - 1 ? 0.0003 : 0), hh = h * (0.3 + 0.7 * sm(q));
            /* the side that faces the vanishing point, then the front, as black faces with hairline edges */
            const xs = xa > 0 ? xa : xb < 0 ? xb : null;
            c.fillStyle = '#000'; c.strokeStyle = col; c.lineWidth = 1; c.lineJoin = 'round';
            if (xs !== null) { quad([P(xs, a), P(xs, b), P(xs, b, hh), P(xs, a, hh)]); c.fill(); c.stroke(); }
            if (i === 0 || !one) { quad([P(xa, a), P(xb, a), P(xb, a, hh), P(xa, a, hh)]); c.fill(); c.stroke(); }
            c.fillStyle = col;
            quad([P(xa, a, hh), P(xb, a, hh), P(xb, b, hh), P(xa, b, hh)]); c.fill(); c.stroke();
          }
        };
        for (let k = N - 1; k >= 0; k--) if (head > k) stage(k);

        /* the cables. Each runs from its anchor to the point it holds, reaches it as that stage starts, stays taut
           while the stages are in series, and draws back into its anchor when it lets go. A link's cable holds
           the middle of its tie. */
        CABLES.forEach((cb) => {
          const f = FORCES[cb.j];
          if (s.up[cb.j] <= 0) return;
          const A = f.at, B = cb.to, col = mix(WHITE, GREY, cb.rel), at = cb.on * (1 - cb.rel);
          const tip = [lerp(A[0], B[0], at), lerp(A[1], B[1], at)];
          c.strokeStyle = col; c.fillStyle = col;
          if (cb.join != null) {
            const k = cb.join, tie = span(cb.on, 0.9, 1) * (1 - span(cb.rel, 0, 0.25));
            if (tie > 0) {
              c.globalAlpha = tie; c.lineWidth = 2;
              line(P(L0 + (k + 1) * LW - PAD, zs(k + 1) - GZ, HB), P(L0 + (k + 1) * LW + PAD, zs(k + 1), HB));
            }
          }
          c.globalAlpha = s.up[cb.j]; c.lineWidth = 1.25;
          line(A, tip);
          if (at > 0) dot(tip, 2.5);
          c.globalAlpha = 1;
        });
        FORCES.forEach((f, j) => {
          const rel = Math.min(...CABLES.filter((cb) => cb.j === j).map((cb) => cb.rel)), col = mix(WHITE, GREY, rel);
          c.globalAlpha = s.up[j]; c.fillStyle = col;
          dot(f.at, 3.5);
          c.globalAlpha = 1;
          an[j].style.opacity = s.up[j].toFixed(3); an[j].firstElementChild.style.color = col;
        });

        /* production: a yellow line across the lanes, at the depth where the last stage ends */
        const prod = (z, p, color, w, dash) => {
          const a = P(L0 - 6, z), b = P(RIGHT + 6, z), m = (a[0] + b[0]) / 2;
          c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash || []);
          line([lerp(m, a[0], p), a[1]], [lerp(m, b[0], p), b[1]]);
          c.setLineDash([]);
        };
        if (s.come > 0) { c.globalAlpha = Math.min(1, s.come * 8); prod(ZL, 1, '#A6A6A6', 1, [4, 3.5]); c.globalAlpha = 1; }
        if (s.drawn > 0) prod(lerp(ZL, ZP, s.come), s.drawn, '#FFCE4A', lerp(1.5, 2.5, s.come));
      },
    };
  }

  /* how far stage k has slid forward at time t, when the cables start to let go at T2 */
  const slid = (k, t, T2) => { const s = T2 + 1.0 + 0.2 * k; return sm(span(t, s, s + 3.8 + 0.2 * k)); };
  const ROADEND = (T2) => T2 + 1.0 + 0.4 * 6 + 3.8;      /* the last stage comes to rest */
  /* The word Production stands at the far end until its line leaves, and at the near edge once the line is there:
     it cannot glide down beside the road past the constraints' names. */
  const production = (R, come) => { R.label(come >= 0.5); return come < 0.5 ? 1 - span(come, 0, 0.06) : span(come, 0.94, 1); };

  /* Slide 15. The road, set in whole: seven stages in series, held by the four constraints. A
     bracket draws under the seven stage names and the words Akka Specify rise under it. Every cable then lets go
     at once, the constraints' names turn grey, one line rises under each name, and the stages slide forward, shorten
     and turn yellow. */
  FIG.automates = {
    from: 1.6, to: 12.8, scrub: 1.5,
    build(root, W) {
      const FORCES = [
        { name: 'Funding cycles', row: 2, stages: [1], how: 'A token budget per idea' },
        { name: 'Scarce experts', row: 1, stages: [2, 3], how: 'AI captures how systems work' },
        { name: 'Hand-offs', left: true, joins: [0, 1, 2, 3, 4, 5], how: 'One pass through every stage' },
        { name: 'Gated reviews', row: 0, stages: [5, 6], how: 'Built to your policies' },
      ];
      const R = road(root, W, FORCES, 'Akka Specify'), N = R.N;
      const T1 = 3.2, T2 = 4.6, END = ROADEND(T2);
      const how = R.an.map((el) => el.lastElementChild);
      return (t) => {
        const set = show(R.canvas, t, 0.9, 0.6);
        R.CABLES.forEach((cb) => { cb.on = 1; cb.rel = sm(span(t, T2, T2 + 0.9)); });
        const come = sm(span(t, T2 + 2.0, END + 0.2));
        R.draw({
          reach: 1.9, line: 1, head: N,
          E: Array.from({ length: N }, (_, k) => slid(k, t, T2)), was: Array.from({ length: N }, (_, k) => slid(k, t - 0.7, T2)),
          up: FORCES.map(() => set), drawn: 1, come,
        });
        R.ln.forEach((el) => { el.style.opacity = set.toFixed(3); });
        R.pr.style.opacity = (set * production(R, come)).toFixed(3);
        /* the bracket draws outward from its middle */
        const cut = 50 * (1 - io3(span(t, T1, T1 + 0.9)));
        R.sp.style.clipPath = R.sp.style.webkitClipPath = `inset(0 ${cut}% 0 ${cut}%)`;
        rise(R.by, t, T1 + 0.4, 8);
        how.forEach((el) => rise(el, t, T2 + 0.3, 6));
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 4 of the 21-slide deck. What defines an AI platform, as a map. The roles stand in two columns over the
     platform's frame, and each column is pinned to it. Inside the frame the AI SDLC is a band under the top edge
     and a column down the left with the rail of its stations. Beside the column the AI governance boundary holds
     the AI runtime, AI memory, AI knowledge and AI optimization. Under the frame stand the names of what the
     company already has, each on a stub from the frame, in two rows so that no two names meet. Once the map has
     set in, a shipment climbs the rail every six seconds, one for each way of working in turn, and its way is
     lit. A system goes on into the runtime. The fourth is a control, in cyan, and it stops at the boundary. */
  FIG.define = {
    from: 3.2, to: 11, scrub: 1.2, live: true,
    /* the boundary's two tiles side by side need this width */
    min: 336,
    /* each role's mark, drawn on a 32 x 32 grid as on the slide */
    ROLES: [
      ['Engineers', '<path d="M12 9l-7 7 7 7M20 9l7 7-7 7"/>'],
      ['Analysts', '<path d="M4 27h24"/><rect x="6.5" y="16" width="5" height="8"/><rect x="13.5" y="10" width="5" height="14"/><rect x="20.5" y="5" width="5" height="19"/>'],
      ['AI transformation', '<path d="M26 13.5a10.5 10.5 0 0 0-19-3.5M6 18.5a10.5 10.5 0 0 0 19 3.5"/><path d="M7 4v6h6M25 28v-6h-6"/>'],
      ['Executives', '<circle cx="16" cy="16" r="12"/><path d="M21.5 10.5l-3.4 7.6-7.6 3.4 3.4-7.6z"/>'],
      ['Risk officers', '<path d="M16 3l11 4v8c0 7-4.6 11.6-11 14C9.6 26.6 5 22 5 15V7z"/><path d="M11 15.5l3.6 3.6 6.4-7.2"/>'],
      ['Data scientists', '<path d="M5 4v23h23"/><path d="M9 22c6-1 8-12 17-14"/><circle class="f" cx="12.5" cy="13" r="1.7"/><circle class="f" cx="19" cy="19" r="1.7"/><circle class="f" cx="23" cy="13.5" r="1.7"/>'],
    ],
    WAYS: ['No code', 'Low code', 'Pro code', 'Risk code'],
    DOCKS: ['Your tools', 'Systems of record', 'Your data', 'Third-party agents', 'Your models'],

    build(root, W) {
      root.classList.add('ph-df');
      const role = ([n, m]) => `<span><svg viewBox="-14 -14 60 60" aria-hidden="true"><circle class="rg" cx="16" cy="16" r="28"/>${m}</svg>${n}</span>`;
      root.innerHTML = `<div class="ph-df-au">${this.ROLES.map(role).join('')}</div>
        <div class="ph-df-fr"><em>AI platform</em>
          <div class="ph-df-sd"><b>AI SDLC</b>${this.WAYS.map((w) => `<span>${w}</span>`).join('')}</div>
          <div class="ph-df-bd">
            <div class="ph-df-col"><div class="lab">Pre-production</div></div>
            <div class="ph-df-gv"><b>AI governance</b><div class="lab">Production</div>
              <div class="ph-df-t run">AI runtime<u>${'<i><s></s></i>'.repeat(4)}</u></div>
              <div class="ph-df-t mem">AI memory</div><div class="ph-df-t know">AI knowledge</div>
              <div class="ph-df-t opt">AI optimization</div></div>
          </div>
        </div>
        <div class="ph-df-dk">${this.DOCKS.map((d) => `<span>${d}</span>`).join('')}</div>`;
      const q = (s) => [...root.querySelectorAll(s)], one = (s) => root.querySelector(s);
      const roles = q('.ph-df-au span'), fr = one('.ph-df-fr'), legend = fr.firstElementChild, band = one('.ph-df-sd');
      const ways = q('.ph-df-sd span'), col = one('.ph-df-col'), gv = one('.ph-df-gv'), dkBox = one('.ph-df-dk'), dk = q('.ph-df-dk span');
      const run = one('.ph-df-t.run'), mem = one('.ph-df-t.mem'), know = one('.ph-df-t.know'), opt = one('.ph-df-t.opt');
      const squares = q('.ph-df-t.run s');

      /* where an element stands in the figure: the figure is not yet scaled when it is built */
      const o = root.getBoundingClientRect();
      const box = (el) => { const r = el.getBoundingClientRect(); return { l: r.left - o.left, t: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top, w: r.width, h: r.height, cx: (r.left + r.right) / 2 - o.left, cy: (r.top + r.bottom) / 2 - o.top }; };
      const put = (cls, x, y, w, h) => add(root, `<i class="${cls}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;${w != null ? `width:${w.toFixed(1)}px;` : ''}${h != null ? `height:${h.toFixed(1)}px` : ''}"></i>`);
      const F = box(fr), B = box(band), C = box(col), G = box(gv), R = box(run), ME = box(mem), K = box(know), O = box(opt);

      /* each column of roles is pinned to the frame through the middle of its rings, and from there to the band */
      const pins = [0, 1].map((j) => {
        const ring = box(roles[j].firstElementChild);
        return [put('ph-df-pn', ring.cx - 0.5, ring.cy, null, B.t - ring.cy), put('ph-df-pt', ring.cx, F.t)];
      });

      /* the rail of the nine stations, from the foot of the column up to Ship, level with the runtime */
      const railX = C.cx, railTop = R.cy, railFoot = C.b - 12, sy = (k) => lerp(railFoot, railTop, k / 8);
      const rail = [put('ph-df-rl', railX - 0.5, railTop, null, railFoot - railTop)];
      for (let k = 0; k < 9; k++) rail.push(put('ph-df-nd', railX, sy(k)));
      /* what the SDLC ships leaves Ship for production, through the governance boundary */
      const out = put('ph-df-out', railX + 6, railTop - 0.75, R.l - railX - 8);
      const gate = put('ph-df-ck', G.l, railTop);

      /* the runtime keeps memory and reads knowledge; its agents call models through optimization */
      const lines = [put('ph-df-ln', ME.cx - 0.5, R.b, null, ME.t - R.b), put('ph-df-ln', K.cx - 0.5, R.b, null, K.t - R.b)];
      const call = put('ph-df-dl', (ME.r + K.l) / 2 - 0.75, R.b, null, O.t - R.b);

      /* the names under the frame, in two rows. Your tools stands under the rail and Your models at the right
         edge; Your data stands between them, and the two names of the lower row under the gaps on either side */
      const w = dk.map((el) => el.offsetWidth), c = [];
      c[0] = Math.max(w[0] / 2, railX); c[4] = W - w[4] / 2;
      c[2] = (c[0] + w[0] / 2 + c[4] - w[4] / 2) / 2;
      c[1] = (c[0] + w[0] / 2 + c[2] - w[2] / 2) / 2; c[3] = (c[2] + w[2] / 2 + c[4] - w[4] / 2) / 2;
      const left = c.map((x, k) => x - w[k] / 2), GAP = 8;
      /* the lower names move apart when they would meet, each still under its stub */
      const over = left[1] + w[1] + GAP - left[3];
      if (over > 0) { left[1] = Math.max(0, left[1] - over / 2); left[3] = Math.min(W - w[3], left[3] + over / 2); }
      const D = box(dkBox), LOW = [0, 1, 0, 1, 0], NAME = [14, 38];
      const docks = dk.map((el, k) => {
        el.style.left = `${left[k].toFixed(1)}px`; el.style.top = `${NAME[LOW[k]]}px`;
        return { name: el, stub: put('ph-df-st', c[k] - 0.75, D.t + 3, null, NAME[LOW[k]] - 6), port: put('ph-df-pt', c[k], D.t) };
      });

      const work = add(root, '<em class="ph-df-wk"></em>');
      const S1 = 4.8, W0 = S1 + 3.0, F0 = W0 + 1.7;
      const during = (x, a, b, d = 0.2) => prog(x, a, d) * (1 - prog(x, b - d, d));

      return (t, live) => {
        /* the roles, the frame they are pinned to, and what the company already has */
        roles.forEach((el, i) => rise(el, t, 0.9 + i * 0.16, 6));
        fr.style.borderColor = `rgba(255,206,74,${out3(prog(t, 1.9, 1.2)).toFixed(3)})`;
        show(legend, t, 2.4);
        pins.forEach(([line, port], j) => { show(line, t, 2.3 + j * 0.1, 0.4); show(port, t, 2.6 + j * 0.1, 0.3); });
        docks.forEach((d, k) => {
          const s = 2.9 + k * 0.18;
          rise(d.name, t, s, 6);
          show(d.stub, t, s + 0.4);
          d.stub.style.backgroundPositionY = `${((k === 4 ? 1 : -1) * live * 14) % 6}px`;
          show(d.port, t, s + 0.6, 0.3);
        });

        /* the map, in the order work passes through it */
        rise(band, t, S1 + 0.3, 6);
        show(col, t, S1 + 0.3);
        rail.forEach((el, k) => show(el, t, S1 + 0.6 + k * 0.04, 0.3));
        show(gv, t, S1 + 1.5);
        rise(run, t, S1 + 1.6, 6);
        show(out, t, S1 + 2.0); out.style.backgroundPositionX = `${(live * 14) % 6}px`;
        show(gate, t, S1 + 2.2, 0.3);
        rise(mem, t, S1 + 2.2, 6); show(lines[0], t, S1 + 2.5);
        rise(know, t, S1 + 2.4, 6); show(lines[1], t, S1 + 2.7);
        rise(opt, t, S1 + 2.6, 6); show(call, t, S1 + 2.9); call.style.backgroundPositionY = `${(live * 14) % 6}px`;

        /* a shipment: once as the map builds, then one every six seconds for each way of working in turn */
        const building = t < F0 + 1.2, turn = building ? 2 : Math.floor(live / 6) % 4, u = building ? t - W0 : live % 6, control = turn === 3;
        const up = io3(prog(u, 0, 1.0)), across = io3(prog(u, 1.0, 0.7));
        const x = lerp(railX, control ? G.l : R.l, across), y = lerp(railFoot, railTop, up);
        work.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        work.style.background = control ? 'var(--blue)' : '';
        work.style.opacity = (t < W0 ? 0 : during(u, 0, 1.75, 0.15)).toFixed(3);
        gate.style.transform = `translate(-50%,-50%) scale(${(1 + 0.6 * (control ? during(u, 1.5, 2.5, 0.3) : 0)).toFixed(3)})`;
        ways.forEach((el, i) => { el.style.color = t >= W0 && turn === i && u < 1.9 ? (i === 3 ? 'var(--blue)' : 'var(--yellow)') : ''; });
        /* the first shipment fills the runtime's squares */
        squares.forEach((el, i) => { el.style.height = `${(100 * io3(prog(t, F0 + i * 0.2, 0.5))).toFixed(1)}%`; });
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 4. The platform builds from the ground up: your environment, the Akka runtime with the systems running
     on it, the layer the four solutions share, and the four solutions on top. Then each solution lights in turn.
     Akka Specify takes an idea and an existing system in from above, and each becomes a system on the runtime; the
     Akka SDK and the runtime fill the runtime with systems; Akka Verify marks every system as governed; and Akka
     Optimize sends requests out to the models beside it. Last, the band under the platform grows to name the
     environments it runs in. */
  FIG.platform = {
    from: 2.6, to: 11, scrub: 1.4, live: true,
    SOL: [['Akka Specify', 'Builds production systems with AI.'],
      ['Akka SDK', 'Agents · Workflows · Entities · Views · Consumers · Timed actions · Endpoints'],
      ['Akka Verify', 'Applies AI controls to any system.'],
      ['Akka Optimize', 'Oversees and lowers token spend.']],
    ENVS: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Alibaba Cloud', 'Your Kubernetes', 'Sovereign cloud', 'Air-gapped'],

    build(root) {
      root.classList.add('ph-pl');
      const sol = ([n, s]) => `<div class="ph-pl-sol"><b>${n}</b><span>${s}</span></div>`;
      root.innerHTML = `<div class="ph-pl-in"><span>${icon('idea', 17)}Ideas<i></i></span><span>${icon('system', 17)}Existing systems<i></i></span></div>
        ${this.SOL.slice(0, 3).map(sol).join('')}
        <div class="ph-pl-r4">${sol(this.SOL[3])}<div class="ph-pl-cn"><i></i><i></i></div><div class="ph-pl-md"><b>Models</b><span>Frontier models and your own small models.</span></div></div>
        <div class="ph-pl-sh"><span>One definition of AI</span><span>One record of evidence</span><span>One governance model</span></div>
        <div class="ph-pl-rt"><b>Akka runtime</b><div class="ph-pl-tl">${'<i><u></u><s></s></i>'.repeat(10)}</div><span>Durable at 5M+ transactions a second.</span></div>
        <div class="ph-pl-eb"><div class="ph-pl-env"><div class="lab">Your environment</div><div class="ph-pl-envs">${this.ENVS.map((e) => `<span>${e}</span>`).join('')}</div></div></div>
        <em class="ph-pl-wk"></em><em class="ph-pl-wk"></em>`;
      const q = (s) => [...root.querySelectorAll(s)];
      const ins = q('.ph-pl-in span'), sols = q('.ph-pl-sol'), cn = q('.ph-pl-cn')[0], req = [...cn.children], md = q('.ph-pl-md')[0];
      const sh = q('.ph-pl-sh span'), rt = q('.ph-pl-rt')[0], tiles = q('.ph-pl-tl i'), eb = q('.ph-pl-eb')[0], env = q('.ph-pl-env')[0];
      const envs = q('.ph-pl-envs span'), work = q('.ph-pl-wk');

      /* the band keeps the room its full height takes, so the figure does not grow when the band does */
      const full = env.offsetHeight, low = env.firstElementChild.offsetHeight + 20;
      eb.style.height = `${full}px`;

      /* the way an input's work takes: down its connector into Akka Specify, then out of Akka Specify down the
         inside of the platform's left edge, along the gap over the runtime, and into its system */
      const way = (i) => {
        const s = sols[0], x0 = ins[i].offsetLeft + 8.75, tl = tiles[i], tx = tl.offsetLeft + 6, gy = rt.offsetTop - 3.5;
        return [[[x0, ins[i].offsetTop + ins[i].offsetHeight + 2], [x0, s.offsetTop + 6]],
          [[7, s.offsetTop + s.offsetHeight], [7, gy], [tx, gy], [tx, tl.offsetTop + 2]]];
      };
      const ways = [way(0), way(1)];
      const along = (pts, p) => {
        const len = pts.slice(1).map((b, i) => Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]));
        let d = p * len.reduce((a, b) => a + b, 0);
        for (let i = 0; i < len.length; i++) { if (d <= len[i] || i === len.length - 1) { const k = len[i] ? d / len[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } d -= len[i]; }
      };
      const hot = (k, a0) => `rgba(${Math.round(lerp(241, 255, k))},${Math.round(lerp(241, 206, k))},${Math.round(lerp(241, 74, k))},${lerp(a0, 1, k).toFixed(3)})`;
      /* the stack, then Akka Specify (S[1]), then the SDK, the runtime, Akka Verify and Akka Optimize (S[2]), then
         the environments (S[3]) */
      const S = [0, 2.2, 4.2, 8.0];

      return (t, live) => {
        /* from the ground up */
        show(env, t, 0.4, 0.8);
        rise(rt, t, 0.8, 10);
        sh.forEach((el, i) => rise(el, t, 1.3 + i * 0.1, 10));
        sols.forEach((el, i) => rise(el, t, 1.6 + (3 - i) * 0.15, 10));

        /* the solution being told is drawn in yellow; the yellow eases in and out over 0.4 s */
        const ramp = (a, b) => prog(t, a, 0.4) * (1 - prog(t, b, 0.4));
        const heat = [ramp(S[1], S[2]), ramp(S[2], S[3] - 0.2), ramp(S[2] + 0.6, S[3] - 0.2), ramp(S[2] + 1.2, S[3] - 0.2)];
        sols.forEach((el, i) => { el.style.borderColor = hot(heat[i], 0.55); el.firstElementChild.style.color = hot(heat[i], 1); });
        rt.style.borderColor = hot(heat[1], 0.55);

        /* Akka Specify: an idea and an existing system come in, and each becomes a system on the runtime */
        ins.forEach((el, i) => {
          rise(el, t, S[1] + 0.2 + 0.15 * i, -6);
          el.lastElementChild.style.backgroundPositionY = `${(live * 14) % 6}px`;
        });
        work.forEach((el, i) => {
          const t0 = S[1] + 0.9 + 0.4 * i, p2 = io3(prog(t, t0 + 0.9, 1.0));
          const [x, y] = p2 > 0 ? along(ways[i][1], p2) : along(ways[i][0], io3(prog(t, t0, 0.8)));
          el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
          el.style.opacity = (prog(t, t0, 0.15) * (1 - prog(t, t0 + 1.85, 0.3))).toFixed(3);
        });
        /* the runtime fills: the first two systems from Akka Specify, the rest as the SDK and the runtime are told;
           Akka Verify then marks every system as governed */
        tiles.forEach((tl, i) => {
          show(tl, t, 1.4 + i * 0.05, 0.4);
          const t0 = i === 0 ? S[1] + 2.6 : i === 1 ? S[1] + 3.0 : S[2] + 0.6 + (i - 2) * 0.12;
          tl.firstElementChild.style.height = `${(12 * io3(prog(t, t0, 0.5))).toFixed(2)}px`;
          show(tl.lastElementChild, t, S[2] + 1.4 + i * 0.05, 0.3);
        });

        /* Akka Optimize: requests go out to the models */
        rise(md, t, S[2] + 1.6, 8);
        cn.style.opacity = out3(prog(t, S[2] + 2.0, 0.5)).toFixed(3);
        cn.style.backgroundPositionX = `${(live * 14) % 6}px`;
        req.forEach((el, i) => {
          const t0 = S[2] + 2.2 + i * 0.4;
          el.style.left = `${(io3(prog(t, t0, 0.8)) * 100).toFixed(1)}%`;
          el.style.opacity = (prog(t, t0, 0.15) * (1 - prog(t, t0 + 0.8, 0.2))).toFixed(3);
        });

        /* the environments: the band grows under the platform and names each place it runs */
        env.style.height = `${lerp(low, full, io3(prog(t, S[3] + 0.1, 0.8))).toFixed(1)}px`;
        env.style.borderColor = hot(prog(t, S[3], 0.4), 0.5);
        envs.forEach((el, i) => rise(el, t, S[3] + 0.6 + i * 0.1, 8));
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 6. Akka Specify, opened up. An idea and an existing system join into the Akka Specify box, a rail runs
     down it through the nine stations from Discover to Ship, and a yellow line leads from the box to a yellow
     block, a production system. It sets in whole. The motion is the ideas: yellow points travelling the rail,
     several at once, each at its own station, on the live clock. */
  FIG.specify = {
    to: 8, live: true,
    STATIONS: ['Discover', 'Specify', 'Clarify', 'Plan', 'Tasks', 'Implement', 'Review', 'Conform', 'Ship'],
    build(root, W) {
      root.classList.add('ph-fa');
      root.innerHTML = `<div class="ph-fa-in"><span>${icon('idea', 22)}An idea</span><span>${icon('system', 22)}An existing system</span></div>
        <svg class="ph-fa-j" width="${W}" height="30" aria-hidden="true"></svg>
        <div class="ph-fa-bx"><b>Akka Specify</b><ol>${this.STATIONS.map((s) => `<li>${s}</li>`).join('')}</ol>${'<em class="ph-fa-id"></em>'.repeat(6)}</div>
        <div class="ph-fa-out"><u></u><i></i><b>A production system</b></div>`;
      const ins = [...root.querySelectorAll('.ph-fa-in span')], j = root.querySelector('.ph-fa-j'), bx = root.querySelector('.ph-fa-bx');
      /* each input's line leaves under the middle of its name and the two meet at the middle of the box's top */
      ins.forEach((el) => { const x = el.offsetLeft + el.offsetWidth / 2; svg('path', { d: `M${x} 4C${x} 20,${W / 2} 12,${W / 2} 30` }, j); });
      const li = [...bx.querySelectorAll('li')], ids = [...bx.querySelectorAll('.ph-fa-id')], ol = bx.querySelector('ol');
      const x = ol.offsetLeft + 12, y0 = ol.offsetTop + li[0].offsetTop + 11.5, run = li[li.length - 1].offsetTop - li[0].offsetTop;
      const all = [...root.children];
      return (t, live) => {
        all.forEach((el) => show(el, t, 0.3, 0.6));
        /* each idea enters at Discover, moves at the same slow pace and fades out at Ship, spaced so that several
           are on the rail at once */
        const lap = 9;
        ids.forEach((el, i) => {
          const f = (((live + i * (lap / ids.length)) % lap) + lap) % lap / lap;
          el.style.transform = `translate(${x}px,${(y0 + f * run).toFixed(1)}px)`;
          el.style.opacity = (prog(t, 0.8 + 0.15 * i, 0.5) * Math.min(1, f / 0.04, (1 - f) / 0.06)).toFixed(3);
        });
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 7. Inside Akka Specify. The Akka Specify box of slide 6 stands open down the screen. Its rail runs down
     the left through the nine stations, and the stations stand in four groups, each over the panel it shows.
     Discover: what the research studies beside the types of probe, in two thin columns that light in turn, the one
     running in yellow. Specify, Clarify: a screen mock in hairlines, two more behind it, takes the style guide
     under it and is approved. Plan, Tasks, Implement: tasks in groups, a parallel group's lanes filling together,
     over a token meter; past its 85% mark the work still running continues as a thinner bar. Review, Conform,
     Ship: eight exit conditions turn green and the status turns from not ready to ready to ship; then the
     migration plan lights row by row.
     The figure is taller than a phone screen, so it is not scrubbed: each panel builds once, as it comes on
     screen, and its stations are yellow while it builds. Ideas travel the rail on the live clock. */
  FIG.phases = {
    to: 1, live: true,
    /* the stations over each panel, and the panel's caption */
    PANELS: [[['Discover'], 'Research looks for inspiration. Probes study existing systems.'],
      [['Specify', 'Clarify'], 'Mocks follow your style and experience guidelines.'],
      [['Plan', 'Tasks', 'Implement'], 'Tasks run in parallel, each on the cheapest suitable model.'],
      [['Review', 'Conform', 'Ship'], 'An optional migration plan details how traffic and data move from an old system to a new one.']],
    STUDY: [['Research', ['Competitors', 'Alternatives', 'Substitutes', 'Inspiration', 'Status quo']],
      ['Probes', ['Interface', 'Behaviour', 'Comparison', 'Confidence', 'Appearance']]],
    SWATCH: ['var(--yellow)', 'var(--white)', 'var(--blue)', '#6b6b6b', '#2a2a2a'],
    /* the task groups: lanes in each group and its width; the second and fourth run in parallel */
    GROUPS: [[1, 64], [3, 112], [1, 64], [4, 112]],
    EXIT: 'Exit conditions ensure conformance to risk, security, architecture, privacy, and functional requirements.',
    /* the migration plan: its parts in order, and strategies each can run */
    PLAN: [['Replacement strategy', ['Strangler fig', 'Phased', 'Big bang']], ['Traffic movement', ['Shadow', 'Canary', 'Blue-green']],
      ['Data movement', ['Change capture', 'Dual write', 'Outbox']], ['Proof of equivalence', ['Differential', 'Golden master', 'Formal']],
      ['Rollback', ['Route flip', 'Fenced drain', 'Restore']], ['Decommission', ['Read-only', 'Archive', 'Retire']]],

    build(root) {
      root.classList.add('ph-pz');
      const col = ([n, list]) => `<div><div class="lab">${n}</div>${list.map((p) => `<span>${p}</span>`).join('')}</div>`;
      const body = [
        `<div class="ph-pz-two">${this.STUDY.map(col).join('')}</div>`,
        `<svg aria-hidden="true"></svg><div class="ph-pz-sw">${this.SWATCH.map((c) => `<i style="background:${c}"></i>`).join('')}<b>Aa</b></div><div class="lab">Your style guide</div>`,
        '<svg aria-hidden="true"></svg><div class="lab ph-pz-85">85%: a smaller model</div><div class="ph-pz-m"><u></u><s></s></div><div class="lab">Token allowance</div>',
        `<div class="ph-pz-ex"><span>${'<i></i>'.repeat(8)}</span><b>Not ready</b><b>Ready to ship</b></div><p>${this.EXIT}</p>
          <div class="ph-pz-pl"><div class="lab">Migration plan</div><div class="lab">Strategies</div>${this.PLAN.map(([n, ss], i) =>
    `<div class="ph-pz-nm"><i>${i + 1}</i>${n}</div><div class="ph-pz-sg">${ss.map((x) => `<span>${x}</span>`).join('')}</div>`).join('')}</div>`,
      ];
      /* the rail comes before the stations, so their points lie over it */
      root.innerHTML = `<b>Akka Specify</b><u class="ph-pz-rl"></u>${this.PANELS.map(([st, cap], k) =>
        `<div class="ph-pz-p"><ol>${st.map((n) => `<li>${n}</li>`).join('')}</ol><div class="ph-pz-c">${body[k]}</div><p class="ph-pz-cp">${cap}</p></div>`).join('')}${'<em class="ph-pz-id"></em>'.repeat(6)}`;
      const q = (s) => [...root.querySelectorAll(s)];
      const panels = q('.ph-pz-p'), bodies = q('.ph-pz-c'), caps = q('.ph-pz-cp'), cw = bodies[0].clientWidth;
      const rect = (parent, cls, x, y, w, h, rx) => svg('rect', { class: cls, x, y, width: w, height: h, rx }, parent);

      /* Specify, Clarify: the screen with two behind it, its wireframe (a side rail, a title, three cards and a
         chart line), the style that is wiped on over the title and the first card, and the approval */
      const mk = bodies[1].firstElementChild, mw = Math.min(210, cw - 30), mh = Math.round(mw * 0.6), wx = 1, wy = 21, cd = (mw - 54) / 3;
      mk.setAttribute('width', cw); mk.setAttribute('height', wy + mh + 1);
      [2, 1].forEach((k) => rect(mk, 'ph-pz-wb', wx + 10 * k, wy - 10 * k, mw, mh, 5));
      rect(mk, 'ph-pz-wf', wx, wy, mw, mh, 5);
      svg('path', { class: 'ph-pz-wf', d: `M${wx} ${wy + 16}h${mw}` }, mk);
      [0, 1, 2].forEach((k) => svg('circle', { class: 'ph-pz-ws', cx: wx + 10 + k * 8, cy: wy + 8, r: 2.4 }, mk));
      const line = [[.24, .91], [.385, .785], [.52, .84], [.665, .695], [.945, .74]].map(([a, b]) => `${(wx + mw * a).toFixed(1)},${(wy + mh * b).toFixed(1)}`).join(' ');
      const chart = svg('polyline', { class: 'ph-pz-ch', points: line }, mk);
      const wire = [rect(mk, 'ph-pz-ws', wx + 8, wy + 24, 28, mh - 32, 2), rect(mk, 'ph-pz-ws', wx + 46, wy + 25, 80, 8, 2),
        ...[0, 1, 2].map((k) => rect(mk, 'ph-pz-ws', wx + 46 + k * cd, wy + 42, cd - 6, 34, 2)), chart];
      const paint = [[rect(mk, 'ph-pz-py', wx + 46, wy + 42, 0, 34, 2), cd - 6], [rect(mk, 'ph-pz-pw', wx + 46, wy + 25, 0, 8, 2), 80]];
      const tick = svg('g', {}, mk);
      svg('circle', { class: 'ph-pz-ok', cx: wx + mw, cy: wy, r: 9 }, tick);
      svg('path', { class: 'ph-pz-ck', d: `M${wx + mw - 4.5} ${wy}l3 3l5.5 -6.5` }, tick);
      const sw = [bodies[1].children[1], bodies[1].children[2]];

      /* Plan, Tasks, Implement: the lanes of the groups side by side; each lane is an outline, the work done in it,
         and the thinner bar of the work done on a smaller model */
      const tk = bodies[2].firstElementChild, LH = 13, LG = 7, GG = 8;
      const total = this.GROUPS.reduce((n, g) => n + g[1], 0), sc = (cw - GG * (this.GROUPS.length - 1)) / total;
      tk.setAttribute('width', cw); tk.setAttribute('height', 4 * LH + 3 * LG + 2);
      const lanes = [], spans = [];
      let gx = 0, acc = 0;
      this.GROUPS.forEach(([n, w], g) => {
        const bw = w * sc;
        spans.push([acc / total, (acc + w) / total]);
        for (let k = 0; k < n; k++) {
          const y = 1 + k * (LH + LG);
          rect(tk, 'ph-pz-ln', gx + 0.6, y, bw - 1.2, LH, 2);
          lanes.push({ g, x: gx, w: bw, done: rect(tk, 'ph-pz-dn', gx, y, 0, LH, 2), small: rect(tk, 'ph-pz-dn', gx, y + LH * 0.3, 0, LH * 0.4, 1.5) });
        }
        gx += bw + GG; acc += w;
      });
      const fill = bodies[2].querySelector('u');

      const pills = q('.ph-pz-two span'), conds = q('.ph-pz-ex i'), [not, ready] = q('.ph-pz-ex b'), pl = q('.ph-pz-pl')[0], names = q('.ph-pz-nm');
      /* the rail runs through the middle of every station's point, and the ideas travel it */
      const li = q('li'), ids = q('.ph-pz-id'), group = li.map((el) => panels.indexOf(el.closest('.ph-pz-p')));
      const mid = (el) => el.offsetTop + el.offsetHeight / 2;
      const x = li[0].offsetLeft + 9.5, y0 = mid(li[0]), run = mid(li[li.length - 1]) - y0;
      q('.ph-pz-rl')[0].style.cssText = `left:${x - 0.75}px;top:${y0}px;height:${run}px`;

      return (t, live, part) => {
        show(root, part('box', root), 0, 0.6);
        const u = panels.map((el, k) => part(k, el)), up = part('plan', pl);
        /* a panel's stations are yellow while it builds; the last panel builds until its migration plan is lit */
        const busy = [u[0] < 3.3, u[1] < 3.1, u[2] < 3.7, up < 2.6];
        li.forEach((el, i) => el.classList.toggle('ph-on', u[group[i]] > 0.2 && busy[group[i]]));
        panels.forEach((el, k) => { show(bodies[k], u[k], 0, 0.5); rise(caps[k], u[k], 0.2); });
        const lap = 24;
        ids.forEach((el, i) => {
          const f = (((live + i * (lap / ids.length)) % lap) + lap) % lap / lap;
          el.style.transform = `translate(${x}px,${(y0 + f * run).toFixed(1)}px)`;
          el.style.opacity = Math.min(1, f / 0.02, (1 - f) / 0.03).toFixed(3);
        });

        /* Discover: the research and then the probes light one after another, the one running in yellow */
        pills.forEach((el, i) => {
          const s0 = 0.58 + i * 0.22;
          el.style.color = u[0] < s0 ? '' : u[0] < s0 + 0.22 ? 'var(--yellow)' : 'var(--white)';
        });

        /* Specify, Clarify: the wireframe builds, the style guide comes on and the mock takes it, then the approval */
        wire.forEach((el, i) => show(el, u[1], 0.4 + 0.12 * i, 0.3));
        sw.forEach((el) => show(el, u[1], 1.0, 0.4));
        const styled = span(u[1], 1.5, 1.9);
        paint.forEach(([el, w]) => el.setAttribute('width', (w * io3(styled)).toFixed(1)));
        chart.classList.toggle('ph-y', styled > 0.5);
        tick.style.opacity = span(u[1], 2.2, 2.45).toFixed(3);

        /* Plan, Tasks, Implement: the groups fill in order, a parallel group's lanes together; the meter follows the
           work, and past its 85% mark the work still running continues as the thinner bar */
        const work = out3(span(u[2], 0.4, 3.4)), cross = 0.85 / 0.95;
        lanes.forEach((ln) => {
          const [g0, g1] = spans[ln.g], f = clamp((work - g0) / (g1 - g0)), fc = clamp((cross - g0) / (g1 - g0));
          ln.done.setAttribute('width', (ln.w * Math.min(f, fc)).toFixed(1));
          ln.small.setAttribute('x', (ln.x + ln.w * fc).toFixed(1));
          ln.small.setAttribute('width', (ln.w * Math.max(0, f - fc)).toFixed(1));
        });
        fill.style.width = `${(95 * work).toFixed(2)}%`;

        /* Review, Conform, Ship: the exit conditions pass one by one and the status turns; the migration plan lights
           row by row once it is on screen */
        conds.forEach((el, i) => el.classList.toggle('ph-on', u[3] > 0.46 + i * 0.14));
        const rd = span(u[3], 1.55, 1.85);
        not.style.opacity = (1 - rd).toFixed(3); ready.style.opacity = rd.toFixed(3);
        names.forEach((el, i) => el.classList.toggle('ph-on', up > 0.4 + i / 3));
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 9. AI writes less, and reviewers review less. Slabs seen from above and to one side. On top lies one
     bright plane, outlined in yellow, with the component architecture drawn on it: the endpoint starts a workflow,
     the workflow calls an agent, which keeps its memory, and updates an entity; the entity's events build a view
     and reach a consumer; the endpoint queries the view. Under it stand nine quiet planes, one for each requirement
     Akka provides, each named on its front edge. The component plane and its architecture draw in first, the nine
     planes then appear under it from the top down, and last a request crosses the top plane on the live clock. */
  FIG.less = {
    from: 2.5, to: 12.5, scrub: 1.4, live: true,
    REQS: ['Identity', 'Durability', 'Replication', 'Failover', 'Scaling', 'Sharding', 'Circuit breakers', 'Caching', 'Backpressure'],
    /* [name, column, row] on the component plane */
    COMP: [['Endpoint', 0, 0], ['Workflow', 1, 0], ['Agent', 2, 0], ['View', 0, 1], ['Entity', 1, 1], ['Memory', 2, 1], ['Consumer', 1, 2]],
    /* [from, to, kind, share of the live cycle in which the request travels it] */
    EDGES: [['Endpoint', 'Workflow', 'call', 0, .16], ['Workflow', 'Agent', 'call', .18, .34], ['Agent', 'Memory', 'mem'],
      ['Workflow', 'Entity', 'call', .38, .52], ['Entity', 'View', 'event', .56, .72], ['Entity', 'Consumer', 'event', .56, .72],
      ['Endpoint', 'View', 'call', .78, .94]],

    build(root, W) {
      /* a plane spans the figure's width, H deep, leaning SK; the first runtime plane lies GAP under the
         component plane and the rest PITCH apart */
      const SK = 26, H = 160, GAP = 30, PITCH = 24, X1 = W - 1, CH = 26;
      const HT = GAP + 8 * PITCH + H + 6;
      root.classList.add('ph-ls');
      root.innerHTML = `<p>What AI writes</p><svg width="${W}" height="${HT}" aria-hidden="true"></svg><p>What Akka provides</p>`;
      const [s1, g, s2] = root.children;
      const text = (parent, x, y, str, cls, anchor) => { const el = svg('text', { x, y, class: cls, 'text-anchor': anchor || 'start' }, parent); el.textContent = str; return el; };
      /* a plane with its top edge at y: the slab's face, and its front and right edges giving it thickness */
      const plane = (y, cls = '') => {
        const pg = svg('g', {}, g);
        svg('path', { class: 'ph-ls-th ' + cls, d: `M1 ${y + H}v4H${X1 - SK}v-4M${X1 - SK} ${y + H + 4}L${X1} ${y + 4}V${y}` }, pg);
        svg('path', { class: 'ph-ls-pl ' + cls, d: `M${1 + SK} ${y}H${X1}L${X1 - SK} ${y + H}H1Z` }, pg);
        return pg;
      };
      /* the runtime planes, drawn from the lowest up so that each covers all but the front of the one under it */
      const rt = [];
      for (let k = 8; k >= 0; k--) {
        const y = 1 + GAP + k * PITCH, pg = plane(y);
        text(pg, 13, y + H - 7, this.REQS[k], 'ph-ls-rn');
        rt[k] = pg;
      }
      /* the component plane and its architecture: three columns of chips, the upper rows further along the lean */
      const top = plane(1, 'ph-y'), pos = {};
      const CW = Math.max(58, Math.min(78, (W - SK - 28 - 2 * 22) / 3)), colW = (W - SK - 28 - CW) / 2;
      this.COMP.forEach(([n, c, r]) => { const y = 14 + r * 50; pos[n] = [1 + SK * (1 - (y + CH / 2) / H) + 14 + c * colW, 1 + y]; });
      const eg = this.EDGES.map(([a, b, kind, f0, f1]) => {
        const [ax, ay] = pos[a], [bx, by] = pos[b];
        let p, q;
        if (ay === by) { const fw = bx > ax; p = [ax + (fw ? CW + 3 : -3), ay + CH / 2]; q = [bx + (fw ? -4 : CW + 4), by + CH / 2]; }
        else { p = [ax + CW / 2, ay + CH + 3]; q = [bx + CW / 2, by - 4]; }
        /* an arrowhead turned along the run */
        const ang = Math.atan2(q[1] - p[1], q[0] - p[0]), h = (da) => [q[0] - 6 * Math.cos(ang + da), q[1] - 6 * Math.sin(ang + da)];
        const [h1, h2] = [h(0.6), h(-0.6)], d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
        const line = svg('path', kind === 'event' ? { class: 'ph-ls-eg ph-ls-ev', d } : Object.assign({ class: 'ph-ls-eg', d }, DRAWN), top);
        const tip = kind === 'mem' ? null : svg('path', { class: 'ph-ls-eg', d: `M${h1[0].toFixed(1)} ${h1[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}L${h2[0].toFixed(1)} ${h2[1].toFixed(1)}` }, top);
        const dot = kind === 'mem' ? null : svg('circle', { class: 'ph-ls-rq', r: 3.2 }, top);
        return { line, tip, dot, p, q, kind, f0, f1 };
      });
      const cards = this.COMP.map(([n]) => {
        const c = svg('g', {}, top), [x, y] = pos[n];
        svg('rect', { class: 'ph-ls-cd', x, y, width: CW, height: CH, rx: 6 }, c);
        text(c, x + CW / 2, y + 17, n, 'ph-ls-nm', 'middle');
        return c;
      });
      const T2 = 5.4, T3 = 10.6;

      return (t, live) => {
        /* the component plane, and the architecture drawing on it */
        rise(top, t, 1.3, 10, 0.9);
        rise(s1, t, 1.5, 6);
        cards.forEach((c, i) => show(c, t, 1.9 + i * 0.14));
        eg.forEach((e, i) => {
          if (e.kind === 'event') { show(e.line, t, 3.0 + i * 0.12); e.line.style.strokeDashoffset = (-(live * 9) % 7).toFixed(2); }
          else draw(e.line, t, 3.0 + i * 0.12, 0.5);
          if (e.tip) show(e.tip, t, 3.4 + i * 0.12, 0.3);
        });
        /* each runtime plane appears under it in turn, from the top down */
        rt.forEach((pg, k) => rise(pg, t, T2 + 0.4 + k * 0.4, -10, 0.8));
        rise(s2, t, T2 + 4.0, 6);
        /* a request crosses the component plane, and only that plane, on the live clock */
        const f = (live / 6 % 1 + 1) % 1, on = out3(prog(t, T3 + 0.3, 0.5));
        eg.forEach((e) => {
          if (!e.dot) return;
          const u = prog(f, e.f0, e.f1 - e.f0), going = f > e.f0 && f < e.f1;
          e.dot.setAttribute('cx', lerp(e.p[0], e.q[0], u).toFixed(1));
          e.dot.setAttribute('cy', lerp(e.p[1], e.q[1], u).toFixed(1));
          e.dot.style.opacity = going ? (on * Math.min(1, u / 0.12, (1 - u) / 0.12)).toFixed(3) : 0;
        });
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 11. Region A on one cloud and, under it, Region B on another cloud, drawn the same: each holds the same
     field of grey entities in the same places, so each is a mirror of the other. A thin double helix joins the two
     regions and is at rest between changes.

     On the live clock one entity changes at a time, every EVERY seconds, starting in Region A and Region B in turn:
     it turns yellow and grows, is deleted, turns white, or is added where there was none. A ring pulses outward
     from it and a yellow point leaves it along a faintly drawn route. As the point reaches the helix, the helix
     turns so that its strands move towards the other region, and the point rides one strand across. The helix eases
     to rest as the point reaches the same entity in the other region, LAG seconds after the start, where the same
     change happens under the same ring. The change stays on both sides for HOLD seconds and then both sides return
     to grey together. The field and the helix are drawn from the live clock and a hash of each entity's index: no
     state is carried between frames. */
  FIG.runtime = {
    from: 2.6, to: 10.5, scrub: 0.8, live: true,
    RH: 140, GAP: 68, PADX: 12, PADT: 31, PADB: 9, ROWS: 4,
    SHADE: [[140, 140, 140], [98, 98, 98], [64, 64, 64]],
    EVERY: 2, D: 0.45, LAG: 1.2, HOLD: 9, DEP: 0.2, RIDE: 0.6, UP: 0.25, DOWN: 0.4, SPIN: 0.4, AMP: 15, WAVE: 44,

    build(root, W) {
      const F = this, { RH, GAP, PADX, PADT, PADB, ROWS, EVERY, D, LAG, HOLD, DEP, RIDE, AMP, WAVE } = F;
      const H = 2 * RH + GAP, TOP = [0, RH + GAP], y0 = RH, y1 = RH + GAP, cx = W / 2;
      root.classList.add('ph-rt');
      root.style.height = `${H}px`;
      const rgs = ['Region A, one cloud', 'Region B, another cloud'].map((n, r) => add(root, `<div class="ph-rt-rg" style="top:${TOP[r]}px;height:${RH}px"><b>${n}</b></div>`));
      const aa = add(root, `<div class="ph-rt-aa" style="left:${cx + AMP + 16}px;top:${RH + GAP / 2 - 5}px">Active-active</div>`);
      const cv = canvas(root, W, H);

      /* the entities, placed once, relative to a region's corner: a jittered grid, so both regions hold the same
         entity at the same place. About one place in seven is empty, which is where an entity can be added. */
      const COLS = Math.round((W - 2 * PADX) / 24), px = (W - 2 * PADX) / COLS, py = (RH - PADT - PADB) / ROWS;
      const ents = [], full = [], empty = [];
      for (let c = 0; c < COLS; c++) for (let k = 0; k < ROWS; k++) {
        const i = ents.length, on = hash(i, 8) < 0.86;
        ents.push({ x: PADX + (c + 0.5) * px + (hash(i, 1) - 0.5) * px * 0.3, y: PADT + (k + 0.5) * py + (hash(i, 2) - 0.5) * py * 0.3,
          r: 2.9 + 2.5 * Math.pow(hash(i, 3), 1.5), kind: Math.floor(hash(i, 4) * 5), flip: hash(i, 5) < 0.5 ? 1 : -1, grey: F.SHADE[Math.floor(hash(i, 6) * 3)], on });
        /* a change is picked away from the field's edge, so its ring stays inside the region */
        if (c > 0 && c < COLS - 1 && k > 0 && k < ROWS - 1) (on ? full : empty).push(i);
      }
      /* what each region shows of each entity at one instant: red, green, blue, scale; rewritten in full every frame */
      const buf = [new Float32Array(ents.length * 4), new Float32Array(ents.length * 4)];

      /* How far the helix's pattern has moved towards Region B at the live instant, in px. The helix moves only
         during a change, in the direction the change travels: it speeds up over UP, holds its pace while the point
         is on it, and slows to rest over DOWN. */
      const shift = (live) => {
        const V = F.SPIN * GAP / RIDE, a1 = DEP + (LAG - DEP - RIDE) / 2, a0 = a1 - F.UP, a2 = a1 + RIDE;
        const up = V * F.UP / 2, mid = V * RIDE, all = up + mid + V * F.DOWN / 2;
        const j = Math.floor(live / EVERY), q = live - j * EVERY;
        const d = q < a0 ? 0 : q < a1 ? V * (q - a0) * (q - a0) / (2 * F.UP) : q < a2 ? up + V * (q - a1)
          : q < a2 + F.DOWN ? up + mid + V * (q - a2) - V * (q - a2) * (q - a2) / (2 * F.DOWN) : all;
        return ((j % 2) + 2) % 2 ? all - d : d;
      };
      /* strand s of the helix at height y when its pattern has moved sh px: its x, and how near the viewer it is
         there (-1 behind .. 1 in front) */
      const strand = (s, y, sh) => { const a = ((y - y0 - sh) / WAVE + s / 2) * Math.PI * 2; return [cx + AMP * Math.sin(a), Math.cos(a)]; };
      const s3 = (v) => { const p = clamp(v); return p * p * (3 - 2 * p); };

      const paint = (live, rep) => {
        const g = cv.begin(), N = ents.length;
        for (let r = 0; r < 2; r++) for (let i = 0; i < N; i++) {
          const e = ents[i], b = buf[r], o = i * 4;
          b[o] = e.grey[0]; b[o + 1] = e.grey[1]; b[o + 2] = e.grey[2]; b[o + 3] = e.on ? 1 : 0;
        }
        /* the changes: change j starts at j * EVERY, in Region A when j is even and Region B when odd; the other
           region makes it LAG later; both return HOLD after the start. `what` is 0 yellow and larger, 1 deleted,
           2 white, 3 added. The entity is taken in a fixed stride through the list, so one is not picked again
           while it is held. */
        const back = 1.2, marks = [];
        for (let j = Math.floor((live - HOLD - back) / EVERY); j <= Math.floor(live / EVERY); j++) {
          const T = j * EVERY, from = ((j % 2) + 2) % 2, what = ((j % 4) + 4) % 4, n = Math.floor(j / 4);
          const list = what === 3 ? empty : full, pick = list[(((n * 4 + what) * 47) % list.length + list.length) % list.length];
          const e = ents[pick], out = 1 - io3(clamp((live - T - HOLD) / back)), w = [0, 0];
          for (let r = 0; r < 2; r++) {
            const b = buf[r], o = pick * 4, to = what === 2 ? WHITE : YELLOW;
            w[r] = io3(clamp((live - T - (r === from ? 0 : LAG)) / D)) * out;
            if (what !== 1) for (let c = 0; c < 3; c++) b[o + c] += (to[c] - b[o + c]) * w[r];
            b[o + 3] += ((what === 0 ? 1.5 : what === 1 ? 0 : what === 2 ? 1.25 : 1.2) - b[o + 3]) * w[r];
          }
          marks.push({ T, from, e, w });
        }
        for (let r = 0; r < 2; r++) {
          const b = buf[r];
          for (let i = 0; i < N; i++) {
            const e = ents[i], o = i * 4, s = e.r * b[o + 3];
            if (s < 0.3) continue;
            const x = e.x, y = TOP[r] + e.y;
            g.fillStyle = `rgb(${b[o] | 0},${b[o + 1] | 0},${b[o + 2] | 0})`;
            g.beginPath();
            if (e.kind === 0) g.arc(x, y, s, 0, 6.2832);
            else if (e.kind === 1) g.rect(x - s * 0.88, y - s * 0.88, s * 1.76, s * 1.76);
            else if (e.kind === 2) { const f = e.flip * s * 1.25; g.moveTo(x, y - f); g.lineTo(x + s * 1.2, y + f * 0.72); g.lineTo(x - s * 1.2, y + f * 0.72); }
            else if (e.kind === 3) { for (let v = 0; v < 6; v++) g.lineTo(x + s * 1.1 * Math.cos(v * 1.0472), y + s * 1.1 * Math.sin(v * 1.0472)); }
            else { g.moveTo(x, y - s * 1.3); g.lineTo(x + s * 1.3, y); g.lineTo(x, y + s * 1.3); g.lineTo(x - s * 1.3, y); }
            g.fill();
          }
        }

        /* the newest change's point at second q of the change: from the entity to its strand's end at the region's
           edge, along the strand across the helix, and from the far edge to the same entity in the other region */
        const sh = shift(live), cur = marks[marks.length - 1], leg = (LAG - DEP - RIDE) / 2;
        const ma = cur.from ? y1 : y0, mb = cur.from ? y0 : y1, ya = TOP[cur.from] + cur.e.y, yb = TOP[1 - cur.from] + cur.e.y, ex = cur.e.x;
        const pos = (q) => {
          const f = (q - DEP) / leg, c = (q - DEP - leg) / RIDE, k = (q - DEP - leg - RIDE) / leg;
          if (f < 1) return [ex + (strand(cur.from, ma, sh)[0] - ex) * s3(f), ya + (ma - ya) * f, 1];
          if (c < 1) { const y = ma + (mb - ma) * c, a = strand(cur.from, y, sh); return [a[0], y, a[1]]; }
          return [ex + (strand(cur.from, mb, sh)[0] - ex) * s3(1 - k), mb + (yb - mb) * k, 1];
        };
        const q = live - cur.T, pt = q > DEP && q < LAG ? pos(q) : null;

        /* the helix: the halves of each strand that are behind, then the rungs, then the halves in front. The strand
           the point rides is lit around the point. */
        g.lineCap = 'round';
        for (let pass = 0; pass < 2; pass++) {
          for (let s = 0; s < 2; s++) for (let y = y0; y < y1; y += 3) {
            const a = strand(s, y, sh), c = strand(s, Math.min(y1, y + 3), sh);
            if ((a[1] >= 0) !== !!pass) continue;
            const lit = pt && s === cur.from ? rep * clamp(1 - Math.abs(y - pt[1]) / 40) : 0;
            g.strokeStyle = `rgba(255,206,74,${Math.min(1, 0.3 + 0.26 * (a[1] + 1) + 0.7 * lit).toFixed(3)})`;
            g.lineWidth = 1 + 0.25 * (a[1] + 1) + 1.2 * lit;
            g.beginPath(); g.moveTo(a[0], y); g.lineTo(c[0], Math.min(y1, y + 3)); g.stroke();
          }
          if (!pass) {
            g.strokeStyle = 'rgba(241,241,241,.14)'; g.lineWidth = 1;
            for (let y = y0 + 7; y < y1; y += 7) { g.beginPath(); g.moveTo(strand(0, y, sh)[0], y); g.lineTo(strand(1, y, sh)[0], y); g.stroke(); }
          }
        }

        /* each change's ring: it stays on the entity while the change is held, and as the change is made two rings
           pulse outward from it once, in the region it starts in and LAG later in the other */
        marks.forEach(({ T, from, e, w }) => {
          const rr = e.r * 1.5 + 4.5;
          for (let r = 0; r < 2; r++) {
            if (w[r] <= 0) continue;
            const x = e.x, y = TOP[r] + e.y;
            g.strokeStyle = `rgba(255,206,74,${(rep * w[r] * 0.85).toFixed(3)})`; g.lineWidth = 1.25;
            g.beginPath(); g.arc(x, y, rr, 0, 6.2832); g.stroke();
            for (let n = 0; n < 2; n++) {
              const a = (live - T - (r === from ? 0 : LAG) - n * 0.22) / 0.9;
              if (a <= 0 || a >= 1) continue;
              g.strokeStyle = `rgba(255,206,74,${(rep * (1 - a)).toFixed(3)})`; g.lineWidth = 2 - a;
              g.beginPath(); g.arc(x, y, rr + 20 * out3(a), 0, 6.2832); g.stroke();
            }
          }
        });

        /* the newest change's route through the two regions, faintly, and its point with a short trail */
        const route = rep * clamp(q / 0.15) * (1 - clamp((q - LAG - 0.2) / 0.6));
        if (route > 0) {
          g.strokeStyle = `rgba(255,206,74,${(0.4 * route).toFixed(3)})`; g.lineWidth = 1;
          g.beginPath();
          for (let n = 0; n <= 90; n++) { const p = pos(DEP + (LAG - DEP) * n / 90); n ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }
          g.stroke();
        }
        if (pt) {
          g.lineWidth = 3.5;
          for (let n = 0; n < 10; n++) {
            const p = pos(Math.max(DEP, q - 0.12 * (1 - n / 10))), p2 = pos(Math.max(DEP, q - 0.12 * (1 - (n + 1) / 10)));
            g.strokeStyle = `rgba(255,206,74,${(rep * 0.85 * (n + 1) / 10).toFixed(3)})`;
            g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p2[0], p2[1]); g.stroke();
          }
          /* smaller and dimmer where its strand passes behind the other */
          const near = clamp(pt[2] + 1);
          g.fillStyle = `rgba(255,206,74,${(0.22 * rep * near).toFixed(3)})`;
          g.beginPath(); g.arc(pt[0], pt[1], 9, 0, 6.2832); g.fill();
          g.fillStyle = `rgba(255,206,74,${(rep * (0.6 + 0.4 * near)).toFixed(3)})`;
          g.beginPath(); g.arc(pt[0], pt[1], 3.4 + 1.2 * near, 0, 6.2832); g.fill();
        }
      };

      return (t, live) => {
        [...rgs, aa, cv.el].forEach((el) => show(el, t, 0.9, 0.6));
        /* the crossings start once the regions are in */
        paint(live, prog(t, 1.6, 0.5));
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 12. Apply AI controls to any system. The kinds of control a risk team applies stand at the top, Akka
     Verify under them, and under it the AI systems the company runs, one from a vendor and one built with Akka,
     each with one mark per kind of control. Lines run from every control into Akka Verify and from Akka Verify to
     every system. At the foot a band holds what is kept, in three cells, each with its own picture: the
     conversation as an exchange of messages with the next one being typed, the trace as a waterfall of spans with a
     playhead crossing it, and the evidence as a record whose controls are checked green. The motion is the flow:
     points travel every line on the live clock, controls into the systems and records down into the band; the
     playhead and the typing keep moving; the marks fill green once, as each part comes on screen. */
  FIG.verify = {
    to: 8, live: true,
    CONTROLS: ['Guardrails', 'Human in the loop', 'Sanitizers', 'Testing gates', 'Evaluations'],
    SYSTEMS: [['Claims assistant', ''], ['Lending agent', ''], ['Customer service agent', ''], ['Fraud model', 'From a vendor'], ['Policy administration', 'Built with Akka']],
    CAPTURE: [['Conversations', 'Every prompt and every answer.'], ['Traces', 'Every step, model call and tool call of every run.'], ['Evidence', 'Every control that fired, with its verdict.']],

    build(root, W) {
      root.classList.add('ph-vf');
      const pic = (body) => `<svg width="57" height="44" viewBox="0 0 140 108" aria-hidden="true">${body}</svg>`;
      const pics = [
        pic(`<rect class="ph-vf-ol" x="0" y="2" width="96" height="28" rx="12"/><line class="ph-vf-tx" x1="14" y1="16" x2="74" y2="16"/>
          <rect class="ph-vf-ym" x="40" y="40" width="100" height="28" rx="12"/><line class="ph-vf-tx ph-k" x1="54" y1="54" x2="122" y2="54"/>
          <rect class="ph-vf-ol" x="0" y="78" width="68" height="28" rx="12"/>
          <circle class="ph-vf-ym ph-vf-ty" cx="20" cy="92" r="4.5"/><circle class="ph-vf-ym ph-vf-ty" cx="34" cy="92" r="4.5"/><circle class="ph-vf-ym ph-vf-ty" cx="48" cy="92" r="4.5"/>`),
        pic([[0, 140], [6, 52], [16, 30], [60, 72], [70, 44]].map(([x, w], k) => `<rect class="ph-vf-ym" x="${x}" y="${2 + k * 21}" width="${w}" height="12" rx="2"/>`).join('')
          + '<line class="ph-vf-phd" x1="0" y1="-4" x2="0" y2="104"/>'),
        pic('<path class="ph-vf-ol" d="M14 1h88l24 24v82H14z"/><path class="ph-vf-ol" d="M102 1v24h24"/>'
          + [30, 56, 82].map((y) => `<rect class="ph-vf-gk" x="28" y="${y - 9}" width="18" height="18" rx="3"/><path class="ph-vf-ck" d="M32 ${y}l3.5 3.5 6.5-7.5"/><line class="ph-vf-tx" x1="58" y1="${y}" x2="${y === 56 ? 94 : 108}" y2="${y}"/>`).join('')),
      ];
      root.innerHTML = `<div class="lab">Your controls</div>
        <ul class="ph-vf-ct">${this.CONTROLS.map((c) => `<li><span>${c}</span></li>`).join('')}</ul>
        <div class="ph-vf-mid"><div class="lab">Your systems</div><div class="ph-vf-vb">Akka Verify</div></div>
        <ul class="ph-vf-sy">${this.SYSTEMS.map(([n, tag]) => `<li><div><b>${n}</b>${tag ? `<em>${tag}</em>` : ''}</div><span class="ph-vf-mk">${'<i></i>'.repeat(5)}</span></li>`).join('')}</ul>
        <div class="ph-vf-db">${this.CAPTURE.map(([n, l], k) => `<div class="ph-vf-cl">${pics[k]}<div><b>${n}</b><span>${l}</span></div></div>`).join('')}</div>`;
      const q = (s) => [...root.querySelectorAll(s)];
      const cts = q('.ph-vf-ct span'), vb = q('.ph-vf-vb')[0], sys = q('.ph-vf-sy li'), db = q('.ph-vf-db')[0];
      const marks = sys.map((li) => [...li.querySelectorAll('.ph-vf-mk i')]);
      const ov = root.appendChild(svg('svg', { class: 'ph-vf-ov', width: W, height: root.offsetHeight, 'aria-hidden': 'true' }));

      /* a trunk runs down the right: every control's line bends into it and enters Akka Verify from above, and it
         leaves Akka Verify to bend into each system's marks. Past the last system a white line carries the records
         on down into the band. */
      const TX = W - 13, vt = vb.offsetTop, vbm = vt + vb.offsetHeight, bt = db.offsetTop;
      const mk = (d, white) => { const el = svg('path', { class: 'ph-vf-ln', d }, ov); return { el, len: el.getTotalLength(), white }; };
      const paths = [
        ...cts.map((el) => { const li = el.parentElement, y = li.offsetTop + li.offsetHeight / 2; return mk(`M${el.offsetLeft + el.offsetWidth} ${y}C${TX} ${y},${TX} ${y},${TX} ${vt}`, false); }),
        ...sys.map((li) => { const m = li.lastElementChild, y = m.offsetTop + m.offsetHeight / 2; return mk(`M${TX} ${vbm}C${TX} ${y},${TX} ${y},${m.offsetLeft + m.offsetWidth + 5} ${y}`, false); }),
        mk(`M${TX} ${sys[4].lastElementChild.offsetTop + sys[4].lastElementChild.offsetHeight / 2}V${bt}`, true),
      ];
      const dots = paths.map((p) => [0, 1].map(() => svg('circle', { class: `ph-vf-fd${p.white ? ' ph-w' : ''}`, r: 2.6 }, ov)));
      const typing = q('.ph-vf-ty'), ph = q('.ph-vf-phd')[0], gk = q('.ph-vf-gk'), ck = q('.ph-vf-ck');
      const all = [...root.children];

      return (t, live, part) => {
        all.forEach((el) => show(el, t, 0.3, 0.6));
        /* the flow: points travel every line, from the controls through Akka Verify into the systems, and down
           into the band */
        const on = prog(t, 0.9, 0.5);
        paths.forEach((p, i) => dots[i].forEach((c, j) => {
          const f = ((live / 2.6 + j / 2 + i * 0.07) % 1 + 1) % 1, pt = p.el.getPointAtLength(f * p.len);
          c.setAttribute('cx', pt.x.toFixed(1)); c.setAttribute('cy', pt.y.toFixed(1));
          c.style.opacity = (on * Math.min(1, f / 0.08, (1 - f) / 0.08)).toFixed(3);
        }));
        /* every system's marks fill green once, quickly, as the first controls reach it */
        const ts = part('systems', sys[0].parentElement);
        marks.forEach((row, i) => row.forEach((el, k) => { el.style.background = `rgba(114,211,91,${prog(ts, 0.9 + i * 0.16 + k * 0.08, 0.3).toFixed(3)})`; }));
        /* the band: the evidence checks fill once; the next message is being typed and the playhead keeps crossing */
        const tb = part('band', db);
        gk.forEach((el, k) => {
          const f = prog(tb, 1.6 + k * 0.2, 0.3);
          el.style.fill = `rgba(114,211,91,${f.toFixed(3)})`; ck[k].style.opacity = f.toFixed(3);
        });
        typing.forEach((el, k) => { el.style.opacity = (0.35 + 0.65 * Math.max(0, Math.sin((live * 1.6 - k * 0.22) * Math.PI))).toFixed(3); });
        const x = ((live / 3.2) % 1 + 1) % 1 * 140;
        ph.setAttribute('x1', x.toFixed(1)); ph.setAttribute('x2', x.toFixed(1));
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 13. Akka Optimize shows what every idea and every system costs: a thin table of ideas in the factory and
     systems in production, each with where it is, its tokens and its cost to date; under it, the first idea's cost
     by station, as nine bars that grow once. */
  FIG.optimize = {
    to: 5,
    /* [name, where it is, tokens, cost] */
    ROWS: [['Notices modernization', 'Implement', '324M', '$311.91'], ['Claims intake', 'Specify', '46M', '$42.80'], ['Fraud review', 'Clarify', '12M', '$11.30'],
      ['Loan decisions', 'In production', '2.1B', '$1,940'], ['Customer service agent', 'In production', '3.4B', '$2,710']],
    /* the first idea's cost by station; the parts add up to its $311.91 */
    STATIONS: [['Discover', 12.40], ['Specify', 18.75], ['Clarify', 6.10], ['Plan', 21.90], ['Tasks', 8.66], ['Implement', 181.30], ['Review', 30.20], ['Conform', 24.60], ['Ship', 8.00]],

    build(root) {
      root.classList.add('ph-sp');
      const max = Math.max(...this.STATIONS.map((s) => s[1]));
      root.innerHTML = `<div class="ph-sp-h lab"><span>Ideas and systems</span><span>Tokens</span><span>Cost to date</span></div>
        ${this.ROWS.map(([n, w, k, c]) => `<div class="ph-sp-r"><div><b>${n}</b><em${w === 'In production' ? ' class="ph-live"' : ''}>${w}</em></div><span class="ph-sp-k">${k}</span><span class="ph-sp-c">${c}</span></div>`).join('')}
        <div class="ph-sp-cl lab">Cost by station</div>
        ${this.STATIONS.map(([n, v]) => `<div class="ph-sp-b"><span>${n}</span><i><u style="width:${(v / max * 100).toFixed(2)}%"></u></i><em>$${v.toFixed(2)}</em></div>`).join('')}`;
      const head = [...root.querySelectorAll('.ph-sp-h,.ph-sp-r')], cl = root.querySelector('.ph-sp-cl'), bars = [...root.querySelectorAll('.ph-sp-b')];
      return (t, live, part) => {
        head.forEach((el, i) => rise(el, t, 0.3 + i * 0.08, 6));
        /* the station bars grow once, when the chart comes on screen */
        const tc = part('chart', cl);
        show(cl, tc, 0, 0.5);
        bars.forEach((el, i) => {
          show(el.firstElementChild, tc, 0.1 + i * 0.06, 0.4);
          el.children[1].firstElementChild.style.transform = `scaleX(${out3(prog(tc, 0.4 + i * 0.08, 0.7)).toFixed(4)})`;
          show(el.lastElementChild, tc, 0.8 + i * 0.08, 0.4);
        });
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 17. Every system shares one runtime, so the cost of each falls as systems are added. A chart with hairline
     axes and no numbers: cost per system up, systems on the runtime across, a point for each system. A grey line
     stays flat, each system on its own; a yellow line starts at the same point, falls and flattens, on Akka. The
     axes and the grey line draw first, the yellow line after. */
  FIG.shared = {
    from: 2.0, to: 8.6, scrub: 1.0,
    build(root, W) {
      const H = 262, OX = 4, OY = 228, YT = 26, N = 8, X0 = 26, STEP = (W - 26 - 20) / (N - 1), FLAT = 78, FLOOR = 206;
      root.classList.add('ph-sh');
      root.style.height = `${H}px`;
      const g = root.appendChild(svg('svg', { width: W, height: H, 'aria-hidden': 'true' }));
      const axes = svg('path', Object.assign({ class: 'ph-sh-ax', d: `M${OX} ${YT}V${OY}H${W - 1}` }, DRAWN), g);
      const xs = [...Array(N)].map((_, i) => X0 + i * STEP);
      const pa = xs.map((x) => [x, FLAT]), pb = xs.map((x, i) => [x, FLOOR - (FLOOR - FLAT) * (0.12 + 0.88 / (i + 1))]);
      /* a smooth line through the points: each bend leans a fifth of the way along the run of its neighbours */
      const curve = pb.reduce((d, p, i) => {
        if (!i) return `M${p[0]} ${p[1]}`;
        const b = pb[i - 1], a = pb[i - 2] || b, n = pb[i + 1] || p;
        return `${d}C${(b[0] + (p[0] - a[0]) * 0.2).toFixed(1)} ${(b[1] + (p[1] - a[1]) * 0.2).toFixed(1)},${(p[0] - (n[0] - b[0]) * 0.2).toFixed(1)} ${(p[1] - (n[1] - b[1]) * 0.2).toFixed(1)},${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
      }, '');
      const la = svg('path', Object.assign({ class: 'ph-sh-la', d: `M${X0} ${FLAT}H${xs[N - 1]}` }, DRAWN), g);
      const lb = svg('path', Object.assign({ class: 'ph-sh-lb', d: curve }, DRAWN), g);
      const da = pa.map(([x, y]) => svg('circle', { class: 'ph-sh-da', cx: x, cy: y, r: 3.5 }, g));
      const db = pb.map(([x, y]) => svg('circle', { class: 'ph-sh-db', cx: x, cy: y, r: 4 }, g));
      const ly = add(root, `<div class="lab" style="left:${OX}px;top:0">Cost per system</div>`);
      const lx = add(root, `<div class="lab" style="right:0;top:${OY + 12}px">Systems on the runtime</div>`);
      const na = add(root, `<div class="ph-sh-n" style="right:${W - xs[N - 1] - 4}px;top:${FLAT - 26}px">Each system on its own</div>`);
      const nb = add(root, `<div class="ph-sh-n ph-y" style="right:${W - xs[N - 1] - 4}px;top:${pb[N - 1][1] - 28}px">On Akka</div>`);
      const T2 = 4.8;
      return (t) => {
        /* the axes, then the flat line, a point landing for each system as the line reaches it */
        draw(axes, t, 1.4, 0.9);
        show(ly, t, 1.7); show(lx, t, 2.0);
        draw(la, t, 2.4, 1.6, (x) => x);
        da.forEach((d, i) => show(d, t, 2.4 + 1.6 * i / (N - 1) - 0.05, 0.2));
        show(na, t, 4.0);
        /* the yellow line leaves the same point and falls away under it */
        draw(lb, t, T2 + 0.5, 2.4, (x) => x);
        db.forEach((d, i) => show(d, t, T2 + 0.5 + 2.4 * Math.pow(i / (N - 1), 0.82) - 0.05, 0.2));
        show(nb, t, T2 + 3.0);
      };
    },
  };

  /* ------------------------------------------------------------------------------------------------------------
     Slide 18. The plain of ideas: the house dot grid laid on a ground plane and seen from above and behind. Each
     mark is one idea, drawn as an unlit bulb where a bulb fits and as a point further off, and distance fades the
     plain to black. The plain spreads out from the first idea to the horizon and five ideas take a name. */
  FIG.limits = {
    to: 3.2, bleed: true,
    /* [name, column, row] on the plain's grid; the first is the idea the plain spreads from */
    NAMED: [['Loan origination', 0, 5], ['Fraud monitoring', 1, 9], ['Claims processing', -3, 3], ['Payments ledger', 1, 2], ['Customer loyalty', -2, 14]],

    build(root, W) {
      const H = 320, HY = 26, Z0 = 6, F = 44 * Z0, FOOT = H - 14;
      root.classList.add('ph-lm');
      root.style.height = `${H}px`;
      const cv = canvas(root, W, H);
      /* row iz lies Z0 + iz grid steps from the camera; the nearest row has its marks 44px apart at the foot */
      const P = (ix, iz) => [W / 2 + F * ix / (Z0 + iz), HY + (FOOT - HY) * Z0 / (Z0 + iz), Z0 / (Z0 + iz)];
      const pts = [], hero = this.NAMED[0];
      /* a named idea stands in a ring, its name beside it on the side that has the room */
      const named = this.NAMED.map(([text, ix, iz]) => {
        const [x, y, k] = P(ix, iz), el = add(root, `<div class="ph-lm-n">${text}</div>`), w = el.offsetWidth;
        const left = x + 15 + w > W - 6;
        el.style.top = `${y - 7}px`;
        el.style[left ? 'right' : 'left'] = `${left ? W - x + 15 : x + 15}px`;
        return { x, y, k, x0: left ? x - 19 - w : x - 12, x1: left ? x + 12 : x + 19 + w, d: Math.hypot(ix - hero[1], iz - hero[2]), el };
      });
      /* the plain's marks; none is drawn under a named idea or its name */
      for (let iz = 34; iz >= 0; iz--) {
        const half = Math.ceil((W / 2 + 24) * (Z0 + iz) / F);
        for (let ix = -half; ix <= half; ix++) {
          const [x, y, k] = P(ix, iz);
          if (named.some((n) => x > n.x0 && x < n.x1 && Math.abs(y - n.y) < 11)) continue;
          pts.push({ x, y, k, d: Math.hypot(ix - hero[1], iz - hero[2]), built: hash(ix, iz + 200) < 0.04, u: hash(ix + 90, iz) });
        }
      }
      const bulb = (c, x, y, r) => {
        c.beginPath(); c.arc(x, y - r * 0.25, r * 0.62, 0, 6.2832); c.stroke();
        c.fillRect(x - r * 0.3, y + r * 0.42, r * 0.6, r * 0.34);
      };
      const REACH = 46;

      return (t) => {
        const c = cv.begin(), reach = REACH * Math.pow(out3(span(t, 0.6, 2.6)), 1.6);
        for (const p of pts) {
          const a = span(reach - p.d, 0, 5) * (1 - sm(span(1 / p.k, 1.8, 6.2)));
          if (a < 0.02) continue;
          c.globalAlpha = a;
          const r = 9 * p.k;
          if (p.built) { c.fillStyle = '#F1F1F1'; c.beginPath(); c.arc(p.x, p.y, Math.max(0.9, r * 0.34), 0, 6.2832); c.fill(); }
          else if (r >= 3.2) { c.strokeStyle = c.fillStyle = '#6b6b6b'; c.lineWidth = Math.max(0.8, r * 0.13); bulb(c, p.x, p.y, r); }
          else { c.fillStyle = '#7a7a7a'; c.beginPath(); c.arc(p.x, p.y, Math.max(0.55, r * 0.26 + 0.2 * p.u), 0, 6.2832); c.fill(); }
        }
        named.forEach((n, i) => {
          const a = span(reach - n.d, 0, 5);
          if (a > 0) {
            c.globalAlpha = a; c.strokeStyle = c.fillStyle = '#F1F1F1'; c.lineWidth = 1.1;
            c.beginPath(); c.arc(n.x, n.y, 8.5, 0, 6.2832); c.stroke();
            bulb(c, n.x, n.y + 0.5, 7);
          }
          n.el.style.opacity = out3(span(t, 1.4 + 0.2 * i, 2.1 + 0.2 * i)).toFixed(3);
        });
      };
    },
  };

  /* ============================================================================================================
     The player. */
  const WIDE = matchMedia('(min-width: 900px)'), CALM = { matches: false, addEventListener() {} };
  const ROOM = 2;        /* story seconds a second when a figure plays by itself */
  const CHASE = 7;       /* the most story seconds a second a scrubbed figure moves toward the scroll position */
  const EASE = 6;        /* how sharply a scrubbed figure settles on the scroll position */
  const MINK = 0.86;     /* the smallest a figure is shown in a pin, as a share of its own size */
  const MAXK = 1.4;      /* and the largest any figure is shown, on a screen wider than a phone */
  const CAP = 430;       /* the widest a figure is built */
  const REST = 7.3;      /* the live instant every still figure is drawn at */
  const root = document.documentElement;

  const stages = [...document.querySelectorAll('.ph-fig[data-fig]')].filter((el) => FIG[el.dataset.fig]).map((el) => {
    const def = FIG[el.dataset.fig], track = def.from != null ? el.closest('.track') : null;
    return { el, def, track, pin: track && track.firstElementChild, sec: el.closest('.slide'), box: null, at: null,
      w: 0, t: 0, drawn: -1, on: false, played: false, pinned: false, parts: {} };
  });
  if (!stages.length) return;
  let phone = false, calm = false, clock = 0;

  /* The figures measure their own type when they are built, so the faces are asked for first. A phone that has not
     got them after FONTWAIT builds with the fallback face; `late` is true from then on. */
  const FONTWAIT = 1500;
  let faced = false, late = false;
  const fonts = document.fonts && document.fonts.load
    ? Promise.race([
      Promise.all([500, 600, 700].map((w) => document.fonts.load(`${w} 13px 'Instrument Sans'`))).then(() => { faced = true; }),
      new Promise((done) => setTimeout(() => { late = !faced; done(); }, FONTWAIT)),
    ]).catch(() => {})
    : Promise.resolve();

  function unpin(s) {
    if (!s.track) return;
    s.track.classList.remove('ph-pin'); s.sec.classList.remove('ph-sec');
    s.pinned = false;
  }

  /* The room a pin leaves its figure: the pin's height less its padding and everything else it holds. */
  function room(s) {
    const cs = getComputedStyle(s.pin);
    let used = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    [...s.pin.children].forEach((c) => {
      const m = getComputedStyle(c);
      if (m.display === 'none') return;
      used += c === s.el ? parseFloat(m.marginTop) : c.getBoundingClientRect().height + parseFloat(m.marginTop) + parseFloat(m.marginBottom);
    });
    return s.pin.clientHeight - used;
  }

  /* Sizes a built figure. A scrubbed figure is pinned when it fits the pin's room at MINK or more of its size; a
     figure is never shown above its own size on a phone, and up to MAXK of it on a wider screen. A figure with
     `min` is built no narrower than that, and a narrower screen shows it smaller. */
  function place(s) {
    if (!s.box) return;
    s.box.style.transform = ''; s.el.style.height = '';
    const w = s.w, h = s.box.offsetHeight, cw = s.el.clientWidth;
    let fit = Infinity;
    if (s.track && !calm) {
      s.track.style.setProperty('--pk', s.def.scrub);
      s.track.classList.add('ph-pin'); s.sec.classList.add('ph-sec');
      fit = room(s) / h;
      s.pinned = fit >= MINK;
      if (!s.pinned) { unpin(s); fit = Infinity; }
    } else unpin(s);
    const k = Math.min(s.def.bleed ? 1 : MAXK, cw / w, fit);
    s.box.style.width = `${w}px`;
    s.box.style.transform = Math.abs(k - 1) > 0.001 ? `scale(${k.toFixed(4)})` : '';
    s.el.style.height = `${Math.round(h * k)}px`;
  }

  function build(s) {
    const cw = Math.round(s.el.clientWidth), w = s.def.bleed ? cw : Math.max(s.def.min || 0, Math.min(cw, CAP));
    if (!w) return;
    if (!s.box || s.w !== w) {
      s.el.textContent = '';
      s.box = s.el.appendChild(document.createElement('div'));
      s.box.className = 'ph-in';
      s.box.style.width = `${w}px`;
      s.w = w; s.drawn = -1;
      s.at = s.def.build(s.box, w);
    }
    place(s);
    frame1(s);
  }

  /* The story time the scroll position asks for. Pinned: while the track rises to the header the time runs from 0
     to `from` over the second half of the rise, and while the pin holds it runs from `from` to `to`. Not pinned:
     the time runs from 0 to `to` as the figure crosses the screen, and ends with the figure's foot still clear of
     the foot of the screen. */
  function wanted(s) {
    const vh = window.innerHeight, d = s.def;
    if (!s.pinned) {
      const r = s.el.getBoundingClientRect(), a = 0.9 * vh, b = Math.min(0.2 * vh, 0.84 * vh - r.height);
      return d.to * clamp((a - r.top) / (a - b));
    }
    const r = s.track.getBoundingClientRect(), top = parseFloat(getComputedStyle(s.pin).top) || 0;
    if (r.top > top) return d.from * io3(clamp(clamp((vh - r.top) / (vh - top)) * 2 - 1));
    return d.from + clamp((top - r.top) / Math.max(1, r.height - s.pin.offsetHeight)) * (d.to - d.from);
  }

  function paint(s, live) {
    /* the story time since a part of the figure came on screen; a part below the screen has not started */
    const part = (key, el) => {
      if (calm) return 99;
      if (!(key in s.parts)) {
        const r = el.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.8 || r.bottom < 0) return -1;
        s.parts[key] = live;
      }
      return (live - s.parts[key]) * ROOM;
    };
    s.at(s.t, live, part);
    s.drawn = s.t;
  }

  /* one frame outside the run of frames: a figure just built, or a still one */
  function frame1(s) {
    if (!s.at) return;
    if (calm) { s.t = s.def.to; paint(s, REST); return; }
    if (s.track) s.t = wanted(s);
    paint(s, performance.now() / 1000);
  }

  function step(s, dt, live) {
    if (s.track) {
      const want = wanted(s), gap = want - s.t, move = gap * (1 - Math.exp(-dt * EASE));
      s.t = Math.abs(gap) < 0.004 ? want : s.t + Math.sign(move) * Math.min(Math.abs(move), CHASE * dt);
    } else if (s.played) s.t = Math.min(s.def.to, s.t + dt * ROOM);
    if (!s.def.live && s.drawn === s.t) return;
    paint(s, live);
  }

  let raf = 0, last = 0;
  function frame(now) {
    const live = now / 1000, dt = Math.min(0.1, last ? live - last : 0);
    last = live;
    let any = false;
    if (phone && !calm) stages.forEach((s) => { if (s.on && s.at) { any = true; step(s, dt, live); } });
    raf = any ? requestAnimationFrame(frame) : 0;
  }
  const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
  const find = (el) => stages.find((s) => s.el === el);

  /* Draws a figure while any of it is on screen. A figure that plays by itself starts once 45% of it, or of the
     screen when the figure is the taller, is in view, and starts again after it has left the screen. A scrubbed
     figure that comes back from above starts at its end. */
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const s = find(e.target);
      s.on = e.isIntersecting;
      if (!s.on) {
        s.parts = {};
        if (!s.track) { s.played = false; s.t = 0; } else if (e.boundingClientRect.top > 0) s.t = 0;
        return;
      }
      if (s.track && e.boundingClientRect.top < 0 && s.drawn < 0) s.t = s.def.to;
      if (!s.track && e.intersectionRect.height >= 0.45 * Math.min(e.boundingClientRect.height, window.innerHeight)) s.played = true;
      wake();
    });
  }, { threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9] });

  /* Every figure is built once the faces are in, so the page has its full height before it is scrolled. */
  function mode() {
    phone = !WIDE.matches; calm = CALM.matches;
    root.classList.toggle('ph-on', phone);
    if (!phone) { stages.forEach(unpin); return; }
    fonts.then(() => { if (!phone) return; stages.forEach(build); wake(); });
  }
  const listen = (mq) => (mq.addEventListener ? mq.addEventListener('change', mode) : mq.addListener(mode));
  listen(WIDE); listen(CALM);
  /* a turned phone or a resized window: a figure is rebuilt when its width changes, and sized again when not */
  window.addEventListener('resize', () => { clearTimeout(clock); clock = setTimeout(mode, 150); });
  /* figures built with the fallback face are built again when the web font arrives */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { if (!late || !phone) return; stages.forEach((s) => { s.w = 0; build(s); }); });
  }
  mode();
  stages.forEach((s) => seen.observe(s.el));
})();
