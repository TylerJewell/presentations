/* The drawn parts of phase 1, each a function of time that returns SVG for the 1920x1080 stage: the plain of AI
   systems (part 1), the people (part 2), the headline over the Programs list, and the card that names phase 2.
   The plain's dot grid does not change, so it is painted once on its own canvas (paintPlain); the bulbs, lines and
   rings are drawn over it each frame. */
(function () {
  const { span, io, out3, clamp } = window.FILMKIT;
  const Y = '#FFCE4A', INK = '#F1F1F1', GREY = '#A6A6A6', DIM = '#7a7a7a', PANEL = '#141414';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.fill ?? INK}" font-size="${o.size ?? 24}" font-weight="${o.weight ?? 500}" ` +
    `${o.anchor ? `text-anchor="${o.anchor}" ` : ''}${o.ls ? `letter-spacing="${o.ls}" ` : ''}opacity="${o.o ?? 1}">${esc(s)}</text>`;
  const group = (o, body) => (o <= 0.001 ? '' : `<g opacity="${o.toFixed(3)}">${body}</g>`);
  const label = (x, y, s, o = {}) => txt(x, y, s.toUpperCase(), { size: 17, weight: 600, fill: GREY, ls: '.16em', ...o });
  const fadeBoth = (t, t0, t1) => Math.min(io(span(t, t0, t0 + 0.6)), 1 - io(span(t, t1 - 0.6, t1)));
  const ground = () => `<rect width="1920" height="1080" fill="#000"/><defs><pattern id="dots" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="24" cy="24" r="1.3" fill="${Y}" opacity=".16"/></pattern></defs><rect width="1920" height="1080" fill="url(#dots)"/>`;
  // A headline that rises 18 px into place as it comes in.
  const rise = (t, at, x, y, s, o = {}) => { const u = out3(span(t, at, at + 0.9)); return group(u, txt(x, y + 18 * (1 - u), s, { size: 60, weight: 700, ...o })); };
  // A line that draws itself from a to b as u goes 0 to 1.
  const draw = (a, b, u, o = {}) => { const len = Math.hypot(b.x - a.x, b.y - a.y);
    return u <= 0 ? '' : `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${o.stroke ?? Y}" stroke-width="${o.w ?? 1.5}" stroke-dasharray="${len}" stroke-dashoffset="${len * (1 - clamp(u))}" opacity="${o.o ?? 0.9}"/>`; };
  // A circle that closes clockwise from the top as u goes 0 to 1.
  const ringPath = (c, r, u, o = {}) => { const len = 2 * Math.PI * r;
    return u <= 0 ? '' : `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="none" stroke="${o.stroke ?? Y}" stroke-width="${o.w ?? 2}" stroke-dasharray="${len}" stroke-dashoffset="${len * (1 - clamp(u))}" transform="rotate(-90 ${c.x} ${c.y})"/>`; };

  /* ---------- The plain ---------- */
  // The ground seen from a camera 420 units up with a 1400 px focal length; the horizon is at y = 500.
  const HY = 500, CH = 420, FL = 1400;
  const project = (x, z) => ({ x: 960 + (x * FL) / z, y: HY + (CH * FL) / z });
  // Four areas of the business, each a cluster of AI systems: [name, ground x, ground z].
  const AREAS = [['Lending', -615, 1367], ['Hiring and HR', -560, 2450], ['Customer service', 560, 2450], ['Employee assistants', 615, 1367]];
  // A cluster: a back row of three and a front row of three, spaced in proportion to its depth.
  const BULBS = AREAS.flatMap(([, ax, az], a) => [[-1, 0.1], [0, 0.1], [1, 0.1], [-0.5, -0.05], [0.5, -0.05], [1.5, -0.05]].map(([dx, dz], k) => {
    const z = az * (1 + dz), p = project(ax + dx * 0.085 * az, z), r = Math.max(8, 32000 / z);
    return { a, k, x: p.x, y: p.y, r, glass: { x: p.x, y: p.y - 2 * r } };
  }));
  BULBS.sort((p, q) => p.y - q.y);
  const REGIONS = [['European Union', 560], ['United Kingdom', 960], ['United States', 1360]];
  // Which regions each area's systems are offered in, as hairlines from its middle back bulb.
  const SERVES = [[0, 1], [0, 2], [1, 2], [0, 2]];

  /** Paints the dot grid of the plain once, on a 3840x2160 canvas. */
  function paintPlain(cv) {
    const ctx = cv.getContext('2d');
    ctx.scale(2, 2);
    ctx.fillStyle = Y;
    for (let z = 1020; z < 9000; z += 60) {
      const rowPx = (CH * FL * 60) / (z * z), fog = 1 - clamp((z - 2200) / 6800);
      const alpha = 0.42 * fog * Math.min(1, rowPx / 5);
      if (alpha < 0.01) continue;
      const half = Math.ceil((1000 * z) / FL / 60), r = Math.max(0.7, (2.4 * 1050) / z);
      ctx.globalAlpha = alpha;
      for (let i = -half; i <= half; i++) { const p = project(i * 60, z); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill(); }
    }
  }
  function bulb(b, lit) {
    const { x, y, r } = b;
    const cap = `<rect x="${x - 0.42 * r}" y="${y - 1.12 * r}" width="${0.84 * r}" height="${0.8 * r}" fill="${lit > 0.5 ? '#8f8f8f' : DIM}"/>` +
      `<rect x="${x - 0.2 * r}" y="${y - 0.32 * r}" width="${0.4 * r}" height="${0.22 * r}" fill="${lit > 0.5 ? '#8f8f8f' : DIM}"/>`;
    const g = Math.round(122 + (241 - 122) * lit);
    return cap + `<circle cx="${x}" cy="${y - 2 * r}" r="${r}" fill="rgb(${g},${g},${g})" fill-opacity="${lit}" stroke="rgb(${g},${g},${g})" stroke-width="${Math.max(1, 0.14 * r)}"/>`;
  }
  /** Part 1: the plain. `lit[a]` lights area a; `regions` brings the region labels and lines; `marks` starts the
      arriving marks; `back` steps the plain back for the headline at `headline`; `rings[a]` closes area a's rings. */
  function plain({ t0, t1, lit, regions, lines, marks, back, headline, rings, light }) {
    // The marks: one arrives every 0.24 s on a system picked by a fixed sequence, and stays beside it.
    const MARKS = [];
    for (let i = 0, s = 7; marks + i * 0.24 < t1; i++) { s = (s * 1103515245 + 12345) % 2147483648; MARKS.push({ t: marks + i * 0.24, b: s % BULBS.length }); }
    return { t0, t1, draw: (t) => {
      const o = fadeBoth(t, t0, t1);
      const dim = 1 - 0.6 * io(span(t, back, back + 1.0)) + 0.25 * io(span(t, light, light + 1.0));
      let s = '';
      // The regions at the horizon, and the hairlines from each area to the regions it serves.
      const ro = out3(span(t, regions, regions + 0.6)), lo = 1 - 0.55 * io(span(t, marks, marks + 1));
      REGIONS.forEach(([name, x]) => { s += group(ro, txt(x, HY - 30, name, { size: 24, weight: 600, anchor: 'middle' }) + `<circle cx="${x}" cy="${HY - 8}" r="3.5" fill="${INK}"/>`); });
      SERVES.forEach((rs, a) => { const b = BULBS.find((q) => q.a === a && q.k === 1);
        rs.forEach((ri, j) => { s += draw({ x: b.glass.x, y: b.glass.y - b.r - 4 }, { x: REGIONS[ri][1], y: HY - 8 }, io(span(t, lines[a] + 0.2 * j, lines[a] + 0.2 * j + 1.1)), { stroke: GREY, w: 1, o: 0.7 * lo }); }); });
      // The systems, lit by area, with each area's name above it.
      for (const b of BULBS) s += bulb(b, io(span(t, lit[b.a] + 0.07 * b.k, lit[b.a] + 0.07 * b.k + 0.6)));
      AREAS.forEach(([name], a) => { const bs = BULBS.filter((b) => b.a === a), top = Math.min(...bs.map((b) => b.glass.y - b.r)), cx = bs.reduce((n, b) => n + b.x, 0) / bs.length;
        s += group(out3(span(t, lit[a], lit[a] + 0.6)), txt(cx, top - 22, name, { size: 26, weight: 600, anchor: 'middle' })); });
      // The marks fall 60 px onto their system and stay in a short row beside it.
      const landed = new Map();
      for (const m of MARKS) {
        if (t < m.t) break;
        const b = BULBS[m.b], n = landed.get(m.b) ?? 0, u = io(span(t, m.t, m.t + 0.6));
        landed.set(m.b, n + 1);
        if (n > 5) continue;
        const end = { x: b.x + b.r + 8 + (n % 3) * 9, y: b.glass.y - b.r + 6 + Math.floor(n / 3) * 9 };
        s += `<circle cx="${end.x}" cy="${end.y - 60 * (1 - u)}" r="3.2" fill="${INK}" opacity="${u}"/>`;
      }
      let top = '';
      // The rings, one round each system, area by area; they are not stepped back.
      for (const b of BULBS) top += ringPath(b.glass, b.r * 1.7, io(span(t, rings[b.a] + 0.09 * b.k, rings[b.a] + 0.09 * b.k + 0.8)));
      top += label(150, 170, 'Akka Verify', { o: out3(span(t, headline, headline + 0.9)) }) + rise(t, headline + 0.2, 150, 245, 'One corporate set of controls, applied to every AI system.');
      return group(o, group(dim, s) + top);
    } };
  }
  /** The opacity of the plain's dot grid at t, given the same moments as plain(). */
  const plainAt = ({ t0, t1, back, light }) => (t) => (t < t0 || t > t1 ? 0 : fadeBoth(t, t0, t1) * (1 - 0.6 * io(span(t, back, back + 1.0)) + 0.25 * io(span(t, light, light + 1.0))));

  /* ---------- The people ---------- */
  const COLS = [
    ['First line', [['System owner', 'Answers the facts about each system'], ['Engineering team', 'Runs the controls in the system'], ['Platform team', 'Deploys the gateway configuration'], ['Overseers', 'Decide the cases held for a person']]],
    ['Second line', [['Risk officers', 'Write each control in their own words'], ['Head of compliance', 'Signs at each lock point'], ['Model risk management', 'Owns the evaluations and testing gates'], ['Privacy office', 'Owns the sanitizers'], ['Information security', 'Owns the guardrails and red-team tests'], ['Control implementers', 'Build and test each control in Akka Specify']]],
    ['Third line, and regulators', [['Internal audit', 'Receives the dated evidence packs'], ['Regulators', 'Receive the record, by regulation']]],
  ];
  const CX = [150, 700, 1250], CW = 520, CY = 380, CH2 = 92, GAP = 13, BAND = { x: 150, y: 190, w: 1620, h: 96 };
  const cardAt = (c, i) => ({ x: CX[c], y: CY + i * (CH2 + GAP), w: CW, h: CH2 });
  function card(b, name, line, u, o, rise) {
    const y = b.y + 16 * (1 - rise);
    return group(o * rise, `<rect x="${b.x}" y="${y}" width="${b.w}" height="${b.h}" rx="12" fill="${PANEL}" stroke="${u > 0.02 ? Y : '#2e2e2e'}" stroke-width="${1 + 0.5 * u}"/>` +
      txt(b.x + 26, y + 42, name, { size: 28, weight: 700, fill: u > 0.5 ? Y : INK }) + txt(b.x + 26, y + 74, line, { size: 20, fill: GREY }));
  }
  /** Part 2: the people. `lit` holds the moments each group is lit: col0, col1, impl, col2, band; `up` the cards rising in. */
  function people({ t0, t1, up, lit }) {
    // The groups in turn, each lit until the next; card [c, i] belongs to the group `whose`.
    const groups = [['col0', lit.col0], ['col1', lit.col1], ['impl', lit.impl], ['col2', lit.col2], ['band', lit.band]];
    const whose = (c, i) => (c === 1 && i === 5 ? 'impl' : `col${c}`);
    return { t0, t1, draw: (t) => {
      const cur = groups.findLast(([, at]) => t >= at)?.[0];
      const curAt = groups.find(([g]) => g === cur)?.[1] ?? 0, k = groups.findIndex(([g]) => g === cur);
      const on = (g) => (g === cur ? io(span(t, curAt, curAt + 0.5)) : groups[k - 1]?.[0] === g ? 1 - io(span(t, curAt, curAt + 0.5)) : 0);
      // While a group is lit the others step back; the engineering team stays lit with the control implementers.
      const back = cur ? io(span(t, groups[0][1], groups[0][1] + 0.5)) : 0;
      const shown = (g, extra = 0) => Math.max(on(g), extra);
      let s = ground();
      const bu = shown('band'), ru0 = out3(span(t, up, up + 0.7));
      s += group(ru0 * (1 - 0.6 * back * (1 - bu)), `<rect x="${BAND.x}" y="${BAND.y}" width="${BAND.w}" height="${BAND.h}" rx="12" fill="${PANEL}" stroke="${bu > 0.02 ? Y : '#2e2e2e'}" stroke-width="${1 + 0.5 * bu}"/>` +
        txt(BAND.x + 26, BAND.y + 60, 'AI governance team', { size: 30, weight: 700, fill: bu > 0.5 ? Y : INK }) + txt(BAND.x + 420, BAND.y + 59, 'Publishes the corporate set and sees every program', { size: 22, fill: GREY }));
      COLS.forEach(([head, cards], c) => {
        const ho = Math.max(...cards.map((_, i) => shown(whose(c, i))));
        s += group(ru0 * (1 - 0.6 * back * (1 - ho)), label(CX[c], CY - 24, head));
        cards.forEach(([name, line], i) => {
          const u = whose(c, i) === 'impl' ? shown('impl') : c === 0 && i === 1 ? Math.max(shown('col0'), shown('impl')) : shown(whose(c, i));
          const r = out3(span(t, up + 0.15 + 0.06 * (c * 6 + i), up + 0.15 + 0.06 * (c * 6 + i) + 0.7));
          s += card(cardAt(c, i), name, line, u, 1 - 0.6 * back * (1 - u), r);
        });
      });
      // The control implementers hand each control to the engineering team.
      const a = cardAt(1, 5), b = cardAt(0, 1), hu = shown('impl');
      // The line runs in the gutter between the first two columns, so it passes no card.
      if (hu > 0) { const gx = (b.x + b.w + a.x) / 2, u = io(span(t, lit.impl + 0.4, lit.impl + 1.6)) * 3;
        s += draw({ x: a.x, y: a.y + a.h / 2 }, { x: gx, y: a.y + a.h / 2 }, u, { w: 1.5, o: hu }) + draw({ x: gx, y: a.y + a.h / 2 }, { x: gx, y: b.y + b.h / 2 }, u - 1, { w: 1.5, o: hu }) +
          draw({ x: gx, y: b.y + b.h / 2 }, { x: b.x + b.w, y: b.y + b.h / 2 }, u - 2, { w: 1.5, o: hu }); }
      s += rise(t, lit.band + 0.5, 150, 120, 'Every person has one place to do their part.', { size: 52 });
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** The takeaway over a console screen, in the empty part of the screen below what it shows. */
  function takeaway({ t0, t1, at, text = 'Each program governs its own systems under one corporate set.' }) {
    return { t0, t1, draw: (t) => group(1 - span(t, t1 - 0.6, t1), rise(t, at, 150, 800, text, { size: 56 })) };
  }
  /** The takeaway on its own drawn frame, for a phase whose last screen is full. */
  function takeawayCard({ t0, t1, text }) {
    // Set in lines of at most 40 characters, 84 px apart, centred on the frame's height.
    const lines = text.split(' ').reduce((ls, w) => { const l = ls.at(-1); if (l && (l + ' ' + w).length <= 40) ls[ls.length - 1] = l + ' ' + w; else ls.push(w); return ls; }, []);
    const y0 = 560 - 42 * (lines.length - 1);
    return { t0, t1, draw: (t) => group(fadeBoth(t, t0, t1), ground() + lines.map((l, i) => rise(t, t0 + 0.5 + 0.1 * i, 150, y0 + 84 * i, l, { size: 64 })).join('')) };
  }
  /** The card that names the next phase. */
  function next({ t0, t1, title = 'The first review of a system' }) {
    return { t0, t1, draw: (t) => group(io(span(t, t0, t0 + 0.8)), ground() + label(150, 470, 'Next', { o: out3(span(t, t0 + 0.5, t0 + 1.3)) }) + rise(t, t0 + 0.7, 150, 560, title, { size: 72 })) };
  }
  /** The closing card of the walkthrough. */
  function closing({ t0, t1 }) {
    return { t0, t1, draw: (t) => group(io(span(t, t0, t0 + 0.8)), ground() + label(150, 470, 'Akka Verify', { o: out3(span(t, t0 + 0.5, t0 + 1.3)) }) + rise(t, t0 + 0.7, 150, 560, 'Governing AI with Akka Verify', { size: 72 })) };
  }

  /* ---------- The drawn scenes of phases 2 to 4 ---------- */
  // A card: a hairline panel with a name in large type and up to three short lines under it; `u` lights it yellow.
  function box(b, name, lines, u, o = {}) {
    const sz = o.size ?? 30;
    return `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="12" fill="${PANEL}" stroke="${u > 0.02 ? Y : '#2e2e2e'}" stroke-width="${1 + 0.5 * u}"${o.dash ? ' stroke-dasharray="8 7"' : ''}/>` +
      (o.label ? label(b.x + 26, b.y + 40, o.label) : '') +
      txt(b.x + 26, b.y + (o.label ? 84 : 56), name, { size: sz, weight: 700, fill: u > 0.5 ? Y : INK }) +
      lines.map((l, i) => txt(b.x + 26, b.y + (o.label ? 84 : 56) + 38 + 32 * i, l, { size: 22, fill: GREY })).join('');
  }
  // The lit amount of a part lit at `a` until `b`: up over 0.4 s, down over 0.4 s.
  const lit = (t, a, b = Infinity) => Math.min(io(span(t, a, a + 0.4)), 1 - io(span(t, b, b + 0.4)));
  const shown = (t, a) => out3(span(t, a, a + 0.7));
  // A panel that rises 16 px into place as it comes in.
  const up = (t, a, body) => { const u = shown(t, a); return group(u, `<g transform="translate(0 ${(16 * (1 - u)).toFixed(1)})">${body}</g>`); };
  const head = (t, at, s, size = 52) => rise(t, at, 150, 200, s, { size });

  /** 4.3 to 4.5: a program's members, an agent built elsewhere, the gateway in front of the models, and guardrails added through the SDK. */
  function members({ t0, t1, other, gateway, sdk }) {
    const F = { x: 150, y: 300, w: 760, h: 600 }, G = { x: 1060, y: 300, w: 230, h: 600 }, M = { x: 1440, y: 300, w: 330, h: 600 };
    const cards = [['Loan Applications', 'Built on Akka'], ['Loan Origination Assistant', 'Built on Akka'], ['Loan Servicing Assistant', 'Built on Akka'], ['An agent on another platform', 'Built elsewhere']];
    const at = (i) => ({ x: F.x + 30, y: F.y + 80 + i * 124, w: F.w - 60, h: 104 });
    return { t0, t1, draw: (t) => {
      let s = ground() + head(t, t0 + 0.3, 'AI systems join a program wherever they are built.');
      s += up(t, t0 + 0.2, `<rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" rx="16" fill="none" stroke="#3a3a3a"/>` + label(F.x + 30, F.y + 48, 'Consumer lending AI program'));
      cards.forEach(([n, l], i) => {
        const a = i < 3 ? t0 + 0.4 + 0.12 * i : other;
        const u = i === 3 ? Math.max(lit(t, other, gateway), lit(t, sdk)) : 0;
        const line = i === 3 && t >= sdk ? 'Akka guardrails, added through the Akka SDK' : l;
        s += up(t, a, box(at(i), n, [line], u, { size: 26 }));
        if (i === 3) s += ringPath({ x: at(i).x + at(i).w - 52, y: at(i).y + 52 }, 26, io(span(t, sdk + 0.3, sdk + 1.1)));
      });
      // The gateway, and every member's model calls drawn through it to the models.
      s += up(t, gateway, box(G, 'Akka gateway', ['Applies controls', 'to model calls'], lit(t, gateway, sdk), { size: 28 }));
      s += up(t, gateway, box(M, 'Models', ['From any provider'], 0, { size: 28 }));
      cards.forEach((_, i) => { const c = at(i), y = c.y + c.h / 2, u = io(span(t, gateway + 0.4 + 0.1 * i, gateway + 1.4 + 0.1 * i));
        s += draw({ x: c.x + c.w, y }, { x: G.x, y }, u * 2, { stroke: GREY, w: 1.2 }) + draw({ x: G.x + G.w, y }, { x: M.x, y }, u * 2 - 1, { stroke: GREY, w: 1.2 }); });
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** 6.1 to 6.7: the five kinds of control, as a thin table, then how each is applied. */
  function kinds({ t0, t1, lit: L, split }) {
    const ROWS = [['Guardrail', 'Stops what must not happen, as it happens.'], ['Sanitizer', 'Removes what must not pass, such as personal details.'],
      ['Evaluation', 'Scores what a system produced against a standard.'], ['Testing gate', 'Lets a release go ahead only when its tests pass.'],
      ['Human oversight', 'Puts a decision in front of a qualified person.']];
    return { t0, t1, draw: (t) => {
      let s = ground() + head(t, t0 + 0.3, 'Akka Verify has five kinds of control.');
      const back = io(span(t, L[0], L[0] + 0.4));
      ROWS.forEach(([k, v], i) => {
        const y = 330 + i * 96, u = lit(t, L[i], L[i + 1] ?? split), o = 1 - 0.55 * back * (1 - u) - 0.2 * io(span(t, split, split + 0.5)) * (1 - u);
        s += up(t, t0 + 0.5 + 0.12 * i, group(o, `<line x1="150" y1="${y}" x2="1770" y2="${y}" stroke="#2e2e2e" stroke-width="1"/>` +
          txt(150, y + 60, k.toUpperCase(), { size: 22, weight: 600, ls: '.14em', fill: u > 0.5 ? Y : GREY }) + txt(560, y + 61, v, { size: 32, fill: INK })));
      });
      s += up(t, t0 + 1.1, `<line x1="150" y1="810" x2="1770" y2="810" stroke="#2e2e2e" stroke-width="1"/>`);
      [['Tested before release', 150], ['Enforced while the system runs', 960]].forEach(([w, x], k) => {
        s += up(t, split + 0.3 + 0.5 * k, `<circle cx="${x + 8}" cy="${900}" r="7" fill="${Y}"/>` + txt(x + 32, 911, w, { size: 34, weight: 700 })); });
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** 7.1 to 7.5: Akka Specify takes the signed bundle and creates each control's implementation, which the risk team tests in staging. */
  function specify({ t0, t1, bundle, spec, tests, runtime, staging }) {
    const B = { x: 150, y: 450, w: 440, h: 190 }, S = { x: 730, y: 470, w: 380, h: 150 }, T = { x: 1290, y: 330, w: 480, h: 230 }, R = { x: 1290, y: 600, w: 480, h: 270 };
    return { t0, t1, draw: (t) => {
      let s = ground() + head(t, spec - 0.2, 'Akka Specify creates each control\u2019s implementation.');
      s += up(t, bundle, label(B.x, B.y - 26, 'Risk team, control implementers') + box(B, 'Signed bundle', ['The controls a system must meet'], lit(t, bundle, spec), { size: 30 }));
      s += up(t, spec, box(S, 'Akka Specify', ['Creates the implementations'], lit(t, spec, tests), { size: 32 }));
      s += draw({ x: B.x + B.w, y: B.y + B.h / 2 }, { x: S.x, y: S.y + S.h / 2 }, io(span(t, spec + 0.2, spec + 1.0)), { stroke: GREY, w: 1.4 });
      s += up(t, tests, box(T, 'Evaluations', ['Red-team campaigns', 'Testing gates'], lit(t, tests, runtime), { label: 'For testing', size: 28 }));
      s += up(t, runtime, box(R, 'Guardrails', ['Sanitizers', 'The gateway configuration', 'Human decision points'], lit(t, runtime, staging), { label: 'For runtime enforcement', size: 28 }));
      s += draw({ x: S.x + S.w, y: S.y + S.h / 2 }, { x: T.x, y: T.y + T.h / 2 }, io(span(t, tests, tests + 0.8)), { stroke: GREY, w: 1.4 });
      s += draw({ x: S.x + S.w, y: S.y + S.h / 2 }, { x: R.x, y: R.y + R.h / 2 }, io(span(t, runtime, runtime + 0.8)), { stroke: GREY, w: 1.4 });
      // Staging: a dashed frame that draws round both groups.
      const fu = io(span(t, staging, staging + 1.2)), F = { x: 1260, y: 290, w: 540, h: 610 }, len = 2 * (F.w + F.h);
      if (fu > 0) s += `<rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" rx="18" fill="none" stroke="${Y}" stroke-width="1.6" stroke-dasharray="${len * fu} ${len}"/>` +
        group(out3(span(t, staging + 0.6, staging + 1.2)), label(F.x + 24, F.y + F.h + 40, 'Staging, tested by the risk team', { fill: Y }));
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** 8.4 to 8.6: the implementation signature hands the work to engineering and the platform team. */
  function handoff({ t0, t1, send, eng, plat }) {
    const A = { x: 150, y: 470, w: 460, h: 150 }, E = { x: 1210, y: 300, w: 560, h: 200 }, Pl = { x: 1210, y: 640, w: 560, h: 170 };
    return { t0, t1, draw: (t) => {
      let s = ground() + head(t, t0 + 0.3, 'The implementation signature hands the work to engineering.');
      s += up(t, t0 + 0.4, box(A, 'Risk team', ['Control implementers'], lit(t, t0 + 0.4, send + 1.4), { size: 32 }));
      s += up(t, t0 + 0.6, box(E, 'Engineering team', ['Adds the enforcement to the system', 'Runs the tests in its own pipeline'], lit(t, eng, plat), { size: 32 }));
      s += up(t, t0 + 0.7, box(Pl, 'Platform team', ['Deploys the gateway configuration'], lit(t, plat), { size: 32 }));
      const a = { x: A.x + A.w, y: A.y + A.h / 2 }, mx = 760, u = io(span(t, send, send + 1.6)) * 3;
      for (const [Bx, k, w, dy] of [[E, 0, 'Implementations and their results', -16], [Pl, 1, 'The gateway configuration', 40]]) {
        const b = { x: Bx.x, y: Bx.y + Bx.h / 2 };
        s += draw(a, { x: mx, y: a.y }, u, { stroke: Y, w: 1.5 }) + draw({ x: mx, y: a.y }, { x: mx, y: b.y }, u - 1, { stroke: Y, w: 1.5 }) + draw({ x: mx, y: b.y }, b, u - 2, { stroke: Y, w: 1.5 });
        s += group(out3(span(t, send + 1.2 + 0.3 * k, send + 1.8 + 0.3 * k)), txt(mx + 24, b.y + dy, w, { size: 22, fill: GREY }));
      }
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** 11.3, 11.4: every result of a control kept in one tamper-resistant record, which serves four uses. */
  function record({ t0, t1, fill, seal, uses }) {
    const C = { x: 730, y: 300, w: 460, h: 600 };
    const E = [['Guardrail', 'Upheld'], ['Sanitizer', 'Upheld'], ['Evaluation', 'Upheld'], ['Human', 'Upheld'], ['Testing gate', 'Upheld'], ['Sanitizer', 'Breached'], ['Guardrail', 'Upheld']];
    const U = [['Compliance', 150, 380], ['Internal audit', 150, 680], ['Regulators', 1310, 380], ['Legal holds', 1310, 680]];
    return { t0, t1, draw: (t) => {
      let s = ground() + head(t, t0 + 0.3, 'Every result of a control is kept as evidence.');
      const su = io(span(t, seal, seal + 0.6));
      s += up(t, t0 + 0.4, `<rect x="${C.x}" y="${C.y}" width="${C.w}" height="${C.h}" rx="14" fill="${PANEL}" stroke="${su > 0.02 ? Y : '#2e2e2e'}" stroke-width="${1 + 0.6 * su}"/>` +
        label(C.x + 26, C.y + 44, 'Evidence record') + group(su, label(C.x + C.w / 2, C.y + C.h + 44, 'Tamper-resistant', { anchor: 'middle', fill: Y })));
      E.forEach(([k, v], i) => {
        const a = fill + 0.32 * i, y = C.y + 80 + i * 70, u = out3(span(t, a, a + 0.5));
        s += group(u, `<rect x="${C.x + 26}" y="${y + 14 * (1 - u)}" width="${C.w - 52}" height="52" rx="8" fill="#1d1d1d" stroke="#2e2e2e"/>` +
          txt(C.x + 46, y + 34 + 14 * (1 - u), k, { size: 22 }) + txt(C.x + C.w - 46, y + 34 + 14 * (1 - u), v, { size: 20, weight: 600, anchor: 'end', fill: v === 'Breached' ? '#FF5400' : '#72D35B' }));
        // Each entry is chained to the one before it.
        if (i) s += draw({ x: C.x + 60, y: y - 18 }, { x: C.x + 60, y }, io(span(t, a + 0.2, a + 0.5)), { stroke: GREY, w: 1.2 });
      });
      U.forEach(([n, x, y], i) => { const B = { x, y, w: 460, h: 110 }, u = lit(t, uses[i], uses[i + 1] ?? Infinity);
        s += up(t, uses[i], box(B, n, [], u, { size: 30 }));
        const from = { x: x < C.x ? x + 460 : x, y: y + 55 }, to = { x: x < C.x ? C.x : C.x + C.w, y: y + 55 };
        s += draw(to, from, io(span(t, uses[i], uses[i] + 0.7)), { stroke: GREY, w: 1.2 }); });
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** 12.3: the recap, as a thin table lit line by line. */
  function recap({ t0, t1, lit: L }) {
    const ROWS = [['Written and signed', 'Each program\u2019s controls, signed at every lock point'], ['Tested', 'Before release, by the risk team, in staging'],
      ['Enforced', 'In production, on the traffic each control governs'], ['Traced', 'Every AI interaction, from the user to each tool and model'],
      ['Kept as evidence', 'Every result of a control, in a tamper-resistant record']];
    return { t0, t1, draw: (t) => {
      let s = ground() + head(t, t0 + 0.3, 'Every control is signed, tested, enforced, traced, and kept.');
      ROWS.forEach(([k, v], i) => {
        const y = 330 + i * 104, u = lit(t, L[i], L[i + 1] ?? Infinity);
        s += up(t, t0 + 0.5 + 0.12 * i, `<line x1="150" y1="${y}" x2="1770" y2="${y}" stroke="#2e2e2e" stroke-width="1"/>` +
          txt(150, y + 64, k.toUpperCase(), { size: 22, weight: 600, ls: '.14em', fill: u > 0.5 ? Y : GREY }) + txt(620, y + 65, v, { size: 32, fill: u > 0.02 || t < L[0] ? INK : '#9a9a9a' }));
      });
      s += up(t, t0 + 1.1, `<line x1="150" y1="850" x2="1770" y2="850" stroke="#2e2e2e" stroke-width="1"/>`);
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  window.FX = { paintPlain, plain, plainAt, people, takeaway, takeawayCard, next, closing, members, kinds, specify, handoff, record, recap };
})();
