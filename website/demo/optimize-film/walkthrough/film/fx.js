/* The film's own graphics, each a function of time that returns SVG for the 1920x1080 stage. A graphic explains the
   sentence being spoken; it never alters what the console shows, and every figure it draws is one the storyboard
   sources. Positions given as console boxes are mapped through the shot's framing (kit.P), so a line starts
   from the part of the screen it belongs to in any framing. */
(function () {
  const { span, io, out3, clamp } = window.FILMKIT;
  const Y = '#FFCE4A', INK = '#F1F1F1', GREY = '#A6A6A6', DIM = '#4E4E4E', PANEL = '#141414', GREEN = '#72D35B';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.fill ?? INK}" font-size="${o.size ?? 24}" font-weight="${o.weight ?? 500}" ` +
    `${o.anchor ? `text-anchor="${o.anchor}" ` : ''}${o.ls ? `letter-spacing="${o.ls}" ` : ''}${o.mono ? 'class="mono" ' : ''}opacity="${o.o ?? 1}">${esc(s)}</text>`;
  const group = (o, body, extra = '') => (o <= 0 ? '' : `<g opacity="${o.toFixed(3)}" ${extra}>${body}</g>`);
  // A graphic's presence: in over 0.45 s from t0, out over 0.35 s before t1.
  const pres = (t, t0, t1) => Math.min(out3(span(t, t0, t0 + 0.45)), 1 - span(t, t1 - 0.35, t1));
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${PANEL}" stroke="#2c2c2c" stroke-width="1"/>`;
  const label = (x, y, s) => txt(x, y, s.toUpperCase(), { size: 15, weight: 600, fill: GREY, ls: '.16em', mono: true });
  // A line that draws itself from a to b as u goes 0 to 1.
  const draw = (a, b, u, o = {}) => { const len = Math.hypot(b.x - a.x, b.y - a.y);
    return u <= 0 ? '' : `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${o.stroke ?? Y}" stroke-width="${o.w ?? 2}" stroke-dasharray="${len}" stroke-dashoffset="${len * (1 - clamp(u))}" opacity="${o.o ?? 0.9}"/>`; };
  const dot = (p, r, fill, o = 1) => `<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${fill}" opacity="${o}"/>`;
  const lerp = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u });
  const rightMid = (b) => ({ x: b.x + b.w, y: b.y + b.h / 2 });

  const STATIONS = ['Record', 'Divide', 'Inspect', 'Find', 'Preview', 'Try', 'Prove'];
  /** The station rail at the foot of the frame. `at(t)` is the lit station, 0 to 8, and may be fractional while a marker travels. */
  function rail({ t0, t1, at, drawFor = 1.2 }) {
    const X0 = 1010, X1 = 1770, YL = 992, step = (X1 - X0) / 8;
    return { t0, t1, top: true, draw: (t) => {
      const u = io(span(t, t0, t0 + drawFor)), cur = at(t), o = pres(t, t0, t1);
      let s = `<line x1="${X0}" y1="${YL}" x2="${X0 + (X1 - X0) * u}" y2="${YL}" stroke="#6a6a6a" stroke-width="1.5"/>`;
      s += `<line x1="${X0}" y1="${YL}" x2="${X0 + step * Math.max(0, Math.min(cur, 8 * u))}" y2="${YL}" stroke="${Y}" stroke-width="2"/>`;
      STATIONS.forEach((name, i) => {
        const x = X0 + i * step, on = u * 8 >= i - 0.01, lit = Math.abs(cur - i) < 0.5, passed = cur > i + 0.49;
        if (!on) return;
        s += dot({ x, y: YL }, lit ? 6.5 : 4, lit || passed ? Y : '#7a7a7a');
        s += txt(x, YL + 30, name.toUpperCase(), { size: 13, weight: lit ? 700 : 500, fill: lit ? INK : passed ? GREY : '#7a7a7a', anchor: 'middle', ls: '.08em' });
      });
      return group(o, s);
    } };
  }

  /** The film's column beside the console's reading column, where the graphics of the discovery scenes are drawn. */
  function column({ t0, t1, x = 1345 }) {
    return { t0, t1, draw: (t) => group(pres(t, t0, t1), `<rect x="${x}" y="0" width="${1920 - x}" height="1080" fill="#0a0a0a"/><line x1="${x}" y1="0" x2="${x}" y2="1080" stroke="#262626" stroke-width="1"/>`) };
  }

  /** A line of text that lifts off one console box and settles on another. */
  function fly({ t0, t1, from, to, text, size = 22 }) {
    return { t0, t1, draw: (t, k) => {
      const a = k.P(from), b = to, u = io(span(t, t0 + 0.1, t1 - 0.15));
      const p = lerp({ x: a.x + 14, y: a.y + a.h / 2 + size * 0.35 }, b, u), o = Math.min(span(t, t0, t0 + 0.15), 1 - span(t, t1 - 0.2, t1));
      return group(o, txt(p.x, p.y, text, { size, weight: 600, fill: Y }));
    } };
  }

  /** The existing system, drawn beside the console: its three faces, each lit when `lit[i]` passes, with a line from a console box. */
  function system({ t0, t1, x = 1398, y = 170, lit, from = [], linesUntil = t1, pulses = [] }) {
    const W = 470, ROW = 92, names = ['Source code', 'Running test copy', 'Database copy'];
    return { t0, t1, draw: (t, k) => {
      const o = pres(t, t0, t1);
      let s = panel(x, y, W, 150 + ROW * 3) + label(x + 32, y + 46, 'The existing system') + txt(x + 32, y + 92, 'Apache Fineract', { size: 36, weight: 700 });
      names.forEach((n, i) => {
        const ry = y + 130 + i * ROW, u = out3(span(t, lit[i], lit[i] + 0.5)), node = { x: x + 32, y: ry + 34 };
        s += `<rect x="${x + 20}" y="${ry}" width="${W - 40}" height="${ROW - 16}" rx="10" fill="#1c1c1c" stroke="${u > 0 ? Y : '#2c2c2c'}" stroke-width="${1 + u}" opacity="${0.55 + 0.45 * u}"/>`;
        s += dot({ x: x + 54, y: ry + 38 }, 7, u > 0 ? Y : DIM) + txt(x + 80, ry + 47, n, { size: 26, weight: 600, fill: u > 0 ? INK : GREY });
        if (from[i]) s += draw(rightMid(k.P(from[i])), { x: x + 20, y: node.y + 4 }, span(t, lit[i] - 0.5, lit[i] + 0.1), { w: 1.5, o: 0.75 * (1 - span(t, linesUntil - 0.3, linesUntil)) });
      });
      // A probe's question travels to the system and its answer comes back.
      for (const p of pulses) {
        const a = rightMid(k.P(p.from)), b = { x: x + 20, y: y + 130 + (p.to ?? 1) * ROW + 38 }, u = span(t, p.t, p.t + 1.5);
        if (u <= 0 || u >= 1) continue;
        const go = u < 0.5 ? io(u * 2) : 1 - io((u - 0.5) * 2);
        s += draw(a, b, 1, { w: 1.2, o: 0.35 }) + dot(lerp(a, b, go), 7, u < 0.5 ? Y : INK);
      }
      return group(o, s);
    } };
  }

  /** Figures that count up beside the console, each starting when its `at` passes. */
  function counts({ t0, t1, x = 1398, y = 190, title, items }) {
    const ROW = 132;
    return { t0, t1, draw: (t) => {
      let s = panel(x, y, 470, 78 + ROW * items.length) + label(x + 32, y + 46, title);
      items.forEach((it, i) => { const u = out3(span(t, it.at, it.at + 0.9)), ry = y + 70 + i * ROW;
        s += txt(x + 32, ry + 74, fmt(it.n * u), { size: 76, weight: 700, fill: u > 0 ? INK : DIM }) + txt(x + 34, ry + 108, it.label, { size: 22, fill: GREY }); });
      return group(pres(t, t0, t1), s);
    } };
  }

  /** Test applications arriving on either side of a rule's limit: `inside` are accepted and the rest are refused. */
  function edge({ t0, t1, x = 1398, y = 190, total, inside, from, to }) {
    const W = 470, H = 470, cx = x + W / 2;
    return { t0, t1, draw: (t) => {
      let s = panel(x, y, W, H) + label(x + 32, y + 46, 'Tested at the edge of each rule');
      s += `<line x1="${cx}" y1="${y + 84}" x2="${cx}" y2="${y + 330}" stroke="${Y}" stroke-width="2" stroke-dasharray="6 6"/>` + txt(cx, y + 78, 'the limit', { size: 16, fill: Y, anchor: 'middle' });
      let acc = 0, ref = 0;
      for (let i = 0; i < total; i++) {
        const accept = (i % 3 !== 2 && acc < inside) || (total - i <= inside - acc);
        const u = out3(span(t, from + ((to - from) * i) / total, from + ((to - from) * i) / total + 0.35));
        const n = accept ? acc++ : ref++, col = n % 6, row = Math.floor(n / 6);
        const px = accept ? cx - 30 - col * 30 : cx + 30 + col * 30, py = y + 104 + row * 30;
        if (u > 0) s += accept ? dot({ x: px + (accept ? -40 : 40) * (1 - u), y: py }, 9, Y, u) : `<circle cx="${px + 40 * (1 - u)}" cy="${py}" r="8" fill="none" stroke="${GREY}" stroke-width="2" opacity="${u}"/>`;
      }
      const done = span(t, from, to);
      s += txt(x + 32, y + 400, fmt(total * done), { size: 64, weight: 700 }) + txt(x + 130, y + 398, 'test applications', { size: 24, fill: GREY });
      s += txt(x + 32, y + 440, `${fmt(inside * done)} accepted  ·  ${fmt((total - inside) * done)} refused`, { size: 22, fill: GREY });
      return group(pres(t, t0, t1), s);
    } };
  }

  /** Two amounts as bars; at `decide` the kept one is marked and the other steps back. */
  function bars({ t0, t1, x = 1378, y = 250, a, b, decide, keep }) {
    const W = 510, MAX = W - 64;
    return { t0, t1, draw: (t) => {
      const d = out3(span(t, decide, decide + 0.6)), max = Math.max(a.n, b.n);
      let s = panel(x, y, W, 392) + label(x + 32, y + 46, 'Largest small business loan');
      [a, b].forEach((it, i) => { const u = out3(span(t, it.at, it.at + 0.8)), ry = y + 80 + i * 132, kept = keep === i, o = kept ? 1 : 1 - 0.65 * d;
        s += group(o, txt(x + 32, ry + 24, it.label, { size: 22, fill: GREY }) +
          `<rect x="${x + 32}" y="${ry + 38}" width="${(MAX * it.n / max) * u}" height="26" rx="4" fill="${kept && d > 0 ? Y : '#6a6a6a'}"/>` +
          txt(x + 32, ry + 104, fmt(it.n * u), { size: 34, weight: 700 })); });
      s += group(d, txt(x + 32, y + 362, `The owner's decision: ${fmt([a, b][keep].n)}`, { size: 24, weight: 600, fill: Y }));
      return group(pres(t, t0, t1), s);
    } };
  }

  /** A marker that travels the console along a list of boxes, lighting each as it arrives. */
  function travel({ t0, t1, stops, from, to }) {
    return { t0, t1, draw: (t, k) => {
      const pts = stops.map((b) => { const p = k.P(b); return { x: p.x + p.w / 2, y: p.y + p.h / 2, b: p }; });
      const u = span(t, from, to) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(u)), f = io(u - i);
      let s = '';
      pts.forEach((p, j) => { if (u >= j - 0.05) s += `<rect x="${p.b.x - 6}" y="${p.b.y - 4}" width="${p.b.w + 12}" height="${p.b.h + 8}" rx="6" fill="none" stroke="${Y}" stroke-width="2" opacity="${0.9 * out3(span(u, j - 0.05, j + 0.3))}"/>`; });
      for (let j = 0; j < pts.length - 1; j++) s += draw(pts[j], pts[j + 1], u - j, { w: 2, o: 0.7 });
      if (t >= from && t <= to + 0.3) s += dot(lerp(pts[i], pts[i + 1], f), 8, Y);
      return group(pres(t, t0, t1), s);
    } };
  }

  const ground = () => `<rect width="1920" height="1080" fill="#000"/><defs><pattern id="dots" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="24" cy="24" r="1.3" fill="${Y}" opacity=".16"/></pattern></defs><rect width="1920" height="1080" fill="url(#dots)"/>`;

  /** Akka's kinds of component, each with what it does. A tile lights when `at[i]` passes; `used` marks the kinds this system is built from. */
  function components({ t0, t1, items }) {
    const COLS = 4, TW = 392, TH = 250, GX = 24, GY = 28, X0 = 150, Y0 = 250;
    return { t0, t1, draw: (t) => {
      const o = Math.min(io(span(t, t0, t0 + 0.5)), 1 - io(span(t, t1 - 0.5, t1)));
      let s = ground() + txt(150, 170, 'The components Akka provides', { size: 52, weight: 700 });
      items.forEach((it, i) => {
        const x = X0 + (i % COLS) * (TW + GX), y = Y0 + Math.floor(i / COLS) * (TH + GY), u = out3(span(t, it.at, it.at + 0.6));
        s += `<rect x="${x}" y="${y}" width="${TW}" height="${TH}" rx="14" fill="${PANEL}" stroke="${u > 0 ? Y : '#2c2c2c'}" stroke-width="${1 + u}" opacity="${0.5 + 0.5 * u}"/>`;
        s += group(0.45 + 0.55 * u, txt(x + 28, y + 62, it.name, { size: 32, weight: 700 }) +
          it.does.map((line, k) => txt(x + 28, y + 112 + 36 * k, line, { size: 24, fill: GREY })).join(''));
      });
      return group(o, s);
    } };
  }

  /** The 65 ported projects: one tile each, filling in turn, and the count. */
  function ports({ t0, t1, from, to }) {
    const names = window.PORTS, COLS = 13, TW = 118, TH = 62, GX = 8, GY = 10, X0 = 150, Y0 = 330;
    return { t0, t1, draw: (t) => {
      const o = Math.min(io(span(t, t0, t0 + 0.5)), 1 - io(span(t, t1 - 0.5, t1)));
      let s = ground(), n = 0;
      names.forEach((name, i) => { const st = from + ((to - from) * i) / names.length, u = out3(span(t, st, st + 0.5)); if (u > 0.5) n++;
        const x = X0 + (i % COLS) * (TW + GX), y = Y0 + Math.floor(i / COLS) * (TH + GY);
        s += `<rect x="${x}" y="${y}" width="${TW}" height="${TH}" rx="8" fill="#141414" stroke="${u > 0 ? Y : '#2c2c2c'}" stroke-width="1" stroke-opacity="${0.25 + 0.5 * u}" opacity="${0.6 + 0.4 * u}"/>` +
          txt(x + TW / 2, y + TH / 2 + 5, name.length > 13 ? name.slice(0, 12) + '…' : name, { size: 14.5, weight: 600, fill: u > 0 ? INK : GREY, anchor: 'middle', mono: true, o: 0.5 + 0.5 * u }); });
      s += txt(150, 250, String(n), { size: 150, weight: 700 }) + txt(n > 9 ? 350 : 260, 205, 'open source projects', { size: 40, weight: 600 }) + txt(n > 9 ? 350 : 260, 252, 'ported with Akka Specify', { size: 30, fill: GREY });
      return group(o, s);
    } };
  }

  /** The insurer's answer key: 2,000 cases turning green as the rebuild matches them, and the values matched. */
  function answerKey({ t0, t1, from, to }) {
    const COLS = 80, ROWS = 25, C = 14, G = 4, X0 = 150 + 0, Y0 = 420;
    return { t0, t1, draw: (t) => {
      const o = Math.min(io(span(t, t0, t0 + 0.5)), 1 - io(span(t, t1 - 0.5, t1))), u = io(span(t, from, to)), lit = Math.round(COLS * u);
      let s = ground() + label(150, 150, 'A global insurer · an underwriting calculator');
      s += txt(150, 290, fmt(2000 * u), { size: 120, weight: 700 }) + txt(150, 350, 'of 2,000 test cases match the original', { size: 34, fill: GREY });
      s += txt(1770, 290, fmt(492000 * u), { size: 120, weight: 700, anchor: 'end' }) + txt(1770, 350, 'values matched', { size: 34, fill: GREY, anchor: 'end' });
      // Cells are drawn a column at a time, so the field costs two rectangles a column.
      for (let c = 0; c < COLS; c++) s += `<rect x="${X0 + c * (C + G) * 1.125}" y="${Y0}" width="${C}" height="${ROWS * (C + G) - G}" fill="${c < lit ? GREEN : '#1f1f1f'}" opacity="${c < lit ? 0.9 : 1}" mask="url(#cells)"/>`;
      s = `<defs><mask id="cells"><rect width="1920" height="1080" fill="#000"/>${Array.from({ length: ROWS }, (_, r) => `<rect x="0" y="${Y0 + r * (C + G)}" width="1920" height="${C}" fill="#fff"/>`).join('')}</mask></defs>` + s;
      return group(o, s);
    } };
  }

  /** The existing system as one card, with the part being rebuilt lit at `part` and the new system drawn at `next`. */
  function legacy({ t0, t1, faces, part, next }) {
    const PARTS = ['Clients', 'Loan applications', 'Disbursement', 'Repayments', 'Accounting'], FACES = ['Source code', 'Running copy', 'Database', 'Lending policy'];
    return { t0, t1, draw: (t) => {
      const o = Math.min(io(span(t, t0, t0 + 0.5)), 1 - io(span(t, t1 - 0.5, t1)));
      let s = ground() + label(150, 150, 'The existing system') + txt(150, 212, 'Apache Fineract, the core banking system', { size: 52, weight: 700 });
      s += `<rect x="150" y="270" width="940" height="560" rx="14" fill="${PANEL}" stroke="#2c2c2c"/>`;
      PARTS.forEach((name, i) => {
        const y = 300 + i * 78, u = name === 'Loan applications' ? out3(span(t, part, part + 0.7)) : 0;
        s += `<rect x="180" y="${y}" width="880" height="62" rx="10" fill="${u > 0 ? '#2a2410' : '#0c0c0c'}" stroke="${u > 0 ? Y : '#2c2c2c'}" stroke-width="${1 + u}"/>`;
        s += txt(208, y + 40, name, { size: 26, weight: 600, fill: u > 0.5 ? Y : INK, o: name === 'Loan applications' ? 1 : 1 - 0.45 * out3(span(t, part, part + 0.7)) });
      });
      FACES.forEach((name, i) => {
        const u = out3(span(t, faces + i * 0.35, faces + i * 0.35 + 0.5)), x = 180 + i * 224;
        s += group(u, `<rect x="${x}" y="712" width="208" height="88" rx="10" fill="none" stroke="#4a4a4a"/>` + txt(x + 104, 764, name, { size: 21, weight: 600, fill: GREY, anchor: 'middle' }));
      });
      const n = out3(span(t, next, next + 0.7));
      s += draw({ x: 1060, y: 409 }, { x: 1250, y: 409 }, span(t, next - 0.5, next + 0.3));
      s += group(n, `<rect x="1250" y="320" width="520" height="180" rx="14" fill="#2a2410" stroke="${Y}" stroke-width="2"/>` + label(1282, 366, 'A new system on Akka') +
        txt(1282, 424, 'Loan Applications', { size: 40, weight: 700, fill: Y }) + txt(1282, 466, 'Entering, checking and approving', { size: 22, fill: GREY }));
      return group(o, s);
    } };
  }

  /** The release arriving on the platform: it travels from the console to its project, and five checks light at `checks[i]`. */
  function platform({ t0, t1, leave, checks, project = 'loan-applications' }) {
    const NAMES = ['Deployed', 'Activated', 'Routes set up', 'Security standards applied', 'Service active'];
    return { t0, t1, draw: (t) => {
      const o = Math.min(io(span(t, t0, t0 + 0.5)), 1 - io(span(t, t1 - 0.5, t1)));
      const lit = (i) => out3(span(t, checks[i], checks[i] + 0.6));
      let s = ground() + label(150, 150, 'Ship') + txt(150, 212, 'The release on the Akka platform', { size: 52, weight: 700 });
      // the console, where the release leaves from
      s += `<rect x="150" y="300" width="420" height="250" rx="14" fill="${PANEL}" stroke="#2c2c2c"/>` + label(182, 346, 'Akka console') +
        txt(182, 404, 'Loan applications', { size: 32, weight: 700 }) + txt(182, 446, 'Release signed by the platform', { size: 21, fill: GREY }) + txt(182, 500, 'Lane: Deploy to Akka', { size: 21, fill: GREY });
      // the rail and the release travelling on it
      const a = { x: 570, y: 425 }, b = { x: 800, y: 425 }, go = io(span(t, leave, leave + 1.3));
      s += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${Y}" stroke-width="2" stroke-dasharray="4 5" opacity=".8"/>`;
      if (go > 0 && go < 1) { const p = lerp(a, b, go); s += `<rect x="${p.x - 12}" y="${p.y - 12}" width="24" height="24" rx="5" fill="${Y}"/>`; }
      // the project on the platform, with the service, its route and its controls
      const dep = lit(0), act = lit(1), route = lit(2), sec = lit(3), live = lit(4);
      s += `<rect x="800" y="270" width="970" height="430" rx="14" fill="${PANEL}" stroke="${dep > 0 ? Y : '#2c2c2c'}" stroke-width="${1 + dep}"/>` + label(832, 316, 'Akka platform, production') +
        txt(832, 366, 'Project ' + project, { size: 30, weight: 700 });
      s += group(dep, `<rect x="1180" y="410" width="400" height="150" rx="12" fill="${act > 0.5 ? '#2a2410' : '#0c0c0c'}" stroke="${act > 0 ? Y : '#4a4a4a'}" stroke-width="${1 + act}"/>` +
        label(1208, 448, 'Service') + txt(1208, 496, project, { size: 28, weight: 700, fill: act > 0.5 ? Y : INK }) +
        [0, 1, 2].map((k) => dot({ x: 1216 + k * 30, y: 530 }, 8, live > 0 ? GREEN : act > 0 ? Y : '#4a4a4a', 0.35 + 0.65 * Math.max(act, live))).join(''));
      s += group(route, `<rect x="832" y="440" width="230" height="90" rx="10" fill="none" stroke="${Y}"/>` + label(856, 476, 'Route') + txt(856, 510, 'Its address', { size: 22, weight: 600 })) +
        draw({ x: 1062, y: 485 }, { x: 1180, y: 485 }, span(t, checks[2] + 0.2, checks[2] + 0.9));
      s += group(sec, `<rect x="1160" y="390" width="440" height="190" rx="16" fill="none" stroke="${GREEN}" stroke-width="2" stroke-dasharray="7 6"/>` + txt(1612, 420, 'Control bundle', { size: 20, weight: 600, fill: GREEN }) + txt(1612, 448, 'in force', { size: 20, fill: GREY }));
      if (live > 0) for (let k = 0; k < 4; k++) { const u = ((t - checks[4]) * 0.7 + k / 4) % 1; s += dot(lerp({ x: 1062, y: 485 }, { x: 1180, y: 485 }, u), 5, Y, live * (1 - Math.abs(u - 0.5))); }
      // the five checks
      NAMES.forEach((name, i) => {
        const x = 150 + i * 330, u = lit(i);
        s += `<rect x="${x}" y="760" width="306" height="84" rx="12" fill="${u > 0.5 ? 'rgba(114,211,91,.10)' : PANEL}" stroke="${u > 0 ? GREEN : '#2c2c2c'}" stroke-width="${1 + u}"/>`;
        s += group(u, `<path d="M${x + 24} ${802} l9 9 l17 -19" fill="none" stroke="${GREEN}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`);
        s += txt(x + 62, 810, name, { size: name.length > 20 ? 19 : 22, weight: 600, fill: u > 0.5 ? INK : GREY });
      });
      return group(o, s);
    } };
  }

  /** The nine stations as a row of tiles across the frame, each lighting in turn between `from` and `to`. */
  function stations({ t0, t1, from, to }) {
    const TW = 168, GAP = 12, X0 = (1920 - 9 * TW - 8 * GAP) / 2, Y0 = 430;
    return { t0, t1, draw: (t) => {
      const o = pres(t, t0, t1);
      let s = `<rect width="1920" height="1080" fill="#000" opacity=".62"/>`;
      STATIONS.forEach((name, i) => {
        const x = X0 + i * (TW + GAP), at = from + ((to - from) * i) / 8, u = out3(span(t, at, at + 0.5));
        s += `<rect x="${x}" y="${Y0}" width="${TW}" height="120" rx="12" fill="${u > 0.5 ? '#2a2410' : PANEL}" stroke="${u > 0 ? Y : '#2c2c2c'}" stroke-width="${1 + u}"/>`;
        s += txt(x + TW / 2, Y0 + 70, name, { size: 25, weight: 700, fill: u > 0.5 ? Y : INK, anchor: 'middle' });
        if (i < 8) s += draw({ x: x + TW, y: Y0 + 60 }, { x: x + TW + GAP, y: Y0 + 60 }, span(t, at + 0.2, at + 0.6));
      });
      return group(o, s);
    } };
  }

  const fadeBoth = (t, t0, t1) => Math.min(io(span(t, t0, t0 + 0.5)), 1 - io(span(t, t1 - 0.5, t1)));
  const card = (x, y, w, h, u, body) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${u > 0.5 ? '#2a2410' : PANEL}" stroke="${u > 0 ? Y : '#2c2c2c'}" stroke-width="${1 + u}"/>` + body;

  /** The platform and its four solutions, each lit at `at[i]`; from `focus` Akka Specify stays lit and the others step back. */
  function intro({ t0, t1, at, focus }) {
    const ITEMS = [['Akka Specify', 'Builds systems', 'from specifications'], ['Akka SDK', 'The component model', 'systems are built from'], ['Akka Verify', 'Governs systems', 'with enforced controls'], ['Akka Optimize', 'Runs each request', 'on the right model']];
    return { t0, t1, draw: (t) => {
      let s = ground() + label(150, 190, 'Akka') + txt(150, 262, 'The Akka Agentic AI Platform', { size: 64, weight: 700 });
      ITEMS.forEach(([name, a, b], i) => {
        const x = 150 + i * 416, u = out3(span(t, at[i], at[i] + 0.6)) * (i === 0 ? 1 : 1 - 0.75 * out3(span(t, focus, focus + 0.6)));
        s += group(0.45 + 0.55 * Math.max(u, i === 0 ? out3(span(t, at[0], at[0] + 0.6)) : 0), card(x, 360, 392, 250, u, txt(x + 28, 432, name, { size: 34, weight: 700, fill: u > 0.5 ? Y : INK }) +
          txt(x + 28, 492, a, { size: 24, fill: GREY }) + txt(x + 28, 528, b, { size: 24, fill: GREY })));
      });
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** The software factory: an idea or an existing system goes in, crosses the nine stations, and a system comes out. */
  function factory({ t0, t1, idea, system, from, to, out }) {
    const X0 = 560, X1 = 1330, YL = 500, stepX = (X1 - X0) / 8;
    return { t0, t1, draw: (t) => {
      const a = out3(span(t, idea, idea + 0.6)), b = out3(span(t, system, system + 0.6)), o = out3(span(t, out, out + 0.7));
      let s = ground() + label(150, 190, 'Akka Specify') + txt(150, 262, 'A software factory for every idea', { size: 64, weight: 700 });
      s += group(0.4 + 0.6 * a, card(150, 400, 320, 86, a, txt(178, 453, 'An idea', { size: 28, weight: 700, fill: a > 0.5 ? Y : INK })));
      s += group(0.4 + 0.6 * b, card(150, 514, 320, 86, b, txt(178, 567, 'An existing system', { size: 28, weight: 700, fill: b > 0.5 ? Y : INK })));
      s += draw({ x: 470, y: 443 }, { x: X0 - 20, y: YL }, span(t, idea + 0.3, idea + 0.9)) + draw({ x: 470, y: 557 }, { x: X0 - 20, y: YL }, span(t, system + 0.3, system + 0.9));
      s += `<line x1="${X0}" y1="${YL}" x2="${X1}" y2="${YL}" stroke="#6a6a6a" stroke-width="1.5"/>`;
      const reach = span(t, from, to) * 8;
      s += `<line x1="${X0}" y1="${YL}" x2="${X0 + stepX * reach}" y2="${YL}" stroke="${Y}" stroke-width="3"/>`;
      STATIONS.forEach((name, i) => {
        const x = X0 + i * stepX, lit = reach >= i - 0.01 && t >= from;
        s += dot({ x, y: YL }, lit ? 9 : 6, lit ? Y : '#7a7a7a') + txt(x, YL + (i % 2 ? 46 : -28), name, { size: 20, weight: 600, fill: lit ? INK : GREY, anchor: 'middle' });
      });
      s += draw({ x: X1 + 20, y: YL }, { x: 1430, y: YL }, span(t, out - 0.3, out + 0.3));
      s += group(0.4 + 0.6 * o, card(1430, 420, 340, 160, o, txt(1458, 482, 'A production-ready', { size: 28, weight: 700, fill: o > 0.5 ? Y : INK }) + txt(1458, 520, 'system', { size: 28, weight: 700, fill: o > 0.5 ? Y : INK }) +
        txt(1458, 556, 'Checked and reviewed', { size: 20, fill: GREY })));
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** What the film shows, as three cards that light at `at[i]`. */
  function agenda({ t0, t1, at }) {
    const ITEMS = [['One idea', 'Rebuild a loan application', 'system on Akka'], ['Every station', 'Shown on its screen', 'in the Akka console'], ['The Akka platform', 'Deployed, routed,', 'secured and active']];
    return { t0, t1, draw: (t) => {
      let s = ground() + label(150, 190, 'In this film') + txt(150, 262, 'One idea, from a sentence to production', { size: 64, weight: 700 });
      ITEMS.forEach(([name, a, b], i) => {
        const x = 150 + i * 556, u = out3(span(t, at[i], at[i] + 0.6));
        s += group(0.45 + 0.55 * u, card(x, 360, 508, 250, u, txt(x + 32, 436, name, { size: 38, weight: 700, fill: u > 0.5 ? Y : INK }) + txt(x + 32, 498, a, { size: 26, fill: GREY }) + txt(x + 32, 536, b, { size: 26, fill: GREY })));
        if (i < 2) s += draw({ x: x + 508, y: 485 }, { x: x + 556, y: 485 }, span(t, at[i] + 0.3, at[i] + 0.8));
      });
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** The nine stations introduced one by one: a row of tiles, each with what it does, lighting at `at[i]`. */
  function stationIntro({ t0, t1, at, hand }) {
    const DOES = [['Study what', 'exists'], ['Write the', 'specification'], ['Settle what', 'is open'], ['Design the', 'system'], ['Break the plan', 'into work'], ['Build the', 'system'], ['Read what', 'was built'], ['Check the', 'conditions'], ['Release', 'the system']];
    const TW = 170, GAP = 11, X0 = (1920 - 9 * TW - 8 * GAP) / 2, Y0 = 400;
    return { t0, t1, draw: (t) => {
      // The heading, and under the row the line that says what a station does with the one before it.
      let s = ground() + label(150, 190, 'The stations') + txt(150, 262, 'An idea moves through nine stations', { size: 64, weight: 700 }) +
        group(out3(span(t, hand, hand + 0.7)), txt(960, 660, 'Each station takes what the one before it produced, and hands on something new.', { size: 30, fill: GREY, anchor: 'middle' }));
      STATIONS.forEach((name, i) => {
        const x = X0 + i * (TW + GAP), u = out3(span(t, at[i], at[i] + 0.5));
        s += group(0.5 + 0.5 * u, card(x, Y0, TW, 170, u, txt(x + TW / 2, Y0 + 58, name, { size: 25, weight: 700, fill: u > 0.5 ? Y : INK, anchor: 'middle' }) +
          txt(x + TW / 2, Y0 + 106, DOES[i][0], { size: 18, fill: GREY, anchor: 'middle' }) + txt(x + TW / 2, Y0 + 132, DOES[i][1], { size: 18, fill: GREY, anchor: 'middle' })));
        if (i < 8) s += draw({ x: x + TW, y: Y0 + 85 }, { x: x + TW + GAP, y: Y0 + 85 }, span(t, at[i] + 0.2, at[i] + 0.6));
      });
      return group(pres(t, t0, t1), s);
    } };
  }

  /** The bar across the top of the frame that marks the station being covered. `at(t)` is the station, 0 to 8, below
      zero before the first, and fractional while the marker travels, including back from Review to Plan. */
  function bar({ t0, t1, at }) {
    const X0 = 60, SW = 1800 / STATIONS.length;
    return { t0, t1, top: true, draw: (t) => {
      const cur = at(t), o = out3(span(t, t0, t0 + 0.6)) * (1 - span(t, t1 - 0.4, t1));
      let s = `<rect x="0" y="0" width="1920" height="60" fill="#000" opacity=".9"/><line x1="0" y1="60" x2="1920" y2="60" stroke="#2c2c2c" stroke-width="1"/>`;
      STATIONS.forEach((name, i) => {
        const lit = Math.abs(cur - i) < 0.5, passed = cur > i + 0.49;
        s += txt(X0 + i * SW + SW / 2, 36, name.toUpperCase(), { size: 15, weight: lit ? 700 : 600, fill: lit ? Y : passed ? INK : '#8a8a8a', anchor: 'middle', ls: '.14em' });
      });
      if (cur > -0.5) s += `<rect x="${X0 + Math.max(0, cur) * SW + 20}" y="53" width="${SW - 40}" height="4" rx="2" fill="${Y}" opacity="${clamp(cur + 0.5).toFixed(3)}"/>`;
      return group(o, s);
    } };
  }

  /** The hand-off in its band at the foot of the frame through one station: what it takes in on the left, and what it
      hands on on the right, which lights at `lit` when the station has finished. */
  function strip({ t0, t1, takes, hands, lit }) {
    return { t0, t1, top: true, draw: (t) => {
      const o = pres(t, t0, t1), on = out3(span(t, lit, lit + 0.6));
      const cell = (x, head, text, u) => txt(x, 1063, head.toUpperCase(), { size: 13, weight: 600, fill: u > 0.5 ? Y : GREY, ls: '.16em', mono: true }) +
        txt(x + 112, 1065, text, { size: 22, weight: 600, fill: INK, o: 0.4 + 0.6 * u });
      return `<rect x="0" y="1034" width="1920" height="46" fill="#000"/><line x1="0" y1="1034" x2="1920" y2="1034" stroke="#2c2c2c" stroke-width="1"/>` +
        group(o, `${cell(60, 'Takes in', takes, 1)}<line x1="960" y1="1044" x2="960" y2="1072" stroke="#2c2c2c" stroke-width="1"/>${cell(990, 'Hands on', hands, on)}`);
    } };
  }

  /** Plan settles the user experience: the bank's brand on the left, and the two screens designed in it. */
  function ux({ t0, t1, brand, at, style }) {
    const GREEN = '#0f4c3a', shot = (x, href, u, cap) => group(u, `<rect x="${x - 1}" y="339" width="582" height="354" rx="10" fill="none" stroke="#3a3a3a"/>
      <image href="../capture/img/ux/${href}" x="${x}" y="340" width="580" height="352" preserveAspectRatio="xMidYMin slice" clip-path="inset(0 round 9px)"/>` + txt(x, 736, cap, { size: 24, fill: GREY }));
    return { t0, t1, draw: (t) => {
      const b = out3(span(t, brand, brand + 0.6)), s = span(t, style, style + 0.9);
      const panelBody = panel(150, 340, 400, 352) + label(182, 388, "The bank's brand") +
        `<rect x="182" y="412" width="336" height="76" rx="10" fill="${GREEN}"/><circle cx="222" cy="450" r="15" fill="none" stroke="#fff" stroke-width="3"/>
         <text x="252" y="460" fill="#fff" font-size="27" font-weight="600" style="font-family:Georgia,'Times New Roman',serif">Northmere Bank</text>` +
        [GREEN, '#17694f', '#e6f2ec', '#fdf3df'].map((c, i) => `<rect x="${182 + i * 62}" y="514" width="50" height="50" rx="8" fill="${c}" stroke="#3a3a3a"/>`).join('') +
        `<text x="182" y="640" fill="${INK}" font-size="58" font-weight="600" style="font-family:Georgia,'Times New Roman',serif">Aa</text>` +
        txt(270, 618, 'Georgia for headings', { size: 20, fill: GREY }) + txt(270, 646, 'Segoe UI for text', { size: 20, fill: GREY });
      return group(pres(t, t0, t1), ground() + label(150, 190, 'Plan') + txt(150, 262, 'The plan also settles the user experience', { size: 64, weight: 700 }) +
        group(b, panelBody) +
        shot(620, 'officer.jpg', out3(span(t, at[0], at[0] + 0.7)), "The loan officer's answer at submission") +
        shot(1230, 'approver.jpg', out3(span(t, at[1], at[1] + 0.7)), "The approver's decision") +
        draw({ x: 550, y: 516 }, { x: 620, y: 516 }, s) + draw({ x: 1200, y: 516 }, { x: 1230, y: 516 }, span(t, style + 0.4, style + 1.2)));
    } };
  }

  /** The recap: what each station handed on, lit one after another. */
  function recap({ t0, t1, at }) {
    const ITEMS = [['Findings', 'Discover'], ['A spec', 'Specify and Clarify'], ['A design', 'Plan'], ['Tasks', 'Tasks'], ['A build', 'Implement and Review'], ['A verdict', 'Conform'], ['A release', 'Ship']];
    const TW = 228, GAP = 14, X0 = (1920 - 7 * TW - 6 * GAP) / 2, Y0 = 400;
    return { t0, t1, draw: (t) => {
      let s = ground() + label(150, 190, 'In this film') + txt(150, 262, 'One idea, from a sentence to production', { size: 64, weight: 700 });
      ITEMS.forEach(([name, from], i) => {
        const x = X0 + i * (TW + GAP), u = out3(span(t, at[i], at[i] + 0.5));
        s += group(0.45 + 0.55 * u, card(x, Y0, TW, 170, u, txt(x + TW / 2, Y0 + 76, name, { size: 30, weight: 700, fill: u > 0.5 ? Y : INK, anchor: 'middle' }) +
          txt(x + TW / 2, Y0 + 122, from, { size: 19, fill: GREY, anchor: 'middle' })));
        if (i < 6) s += draw({ x: x + TW, y: Y0 + 85 }, { x: x + TW + GAP, y: Y0 + 85 }, span(t, at[i] + 0.2, at[i] + 0.6));
      });
      return group(pres(t, t0, t1), s);
    } };
  }

  /** The closing card, over the field of lit ideas: the black above the horizon is cleared of the field's own
      headline, and the wordmark and the product's name rise in it. */
  function endcard({ t0, t1 }) {
    return { t0, t1, top: true, draw: (t) => group(span(t, t0, t0 + 0.5), `<rect width="1920" height="338" fill="#000"/>`) +
      group(out3(span(t, t0 + 0.4, t0 + 1.3)), txt(960, 176, 'AKKA', { size: 112, weight: 700, anchor: 'middle', ls: '.1em' }) +
        txt(960, 240, 'Akka Specify', { size: 38, weight: 600, fill: Y, anchor: 'middle' }) +
        txt(960, 288, 'akka.io', { size: 24, fill: GREY, anchor: 'middle' })) };
  }

  /** A command run from the command line, in a panel beside the console and never as a terminal: the command, a mark
      while it runs from `run`, and from `done` one line saying what it did. */
  function commands({ t0, t1, cmd, run, done, result, x = 1296, y = 150 }) {
    const W = 516, LINE = 30, top = y + 126;
    return { t0, t1, top: true, draw: (t) => {
      const typed = span(t, run - 0.5, run), finished = span(t, done, done + 0.4), pulse = 0.45 + 0.4 * Math.sin((t - run) * 5);
      let s = panel(x, y, W, 210 + LINE * cmd.length) + label(x + 28, y + 46, 'Akka Optimize commands') + txt(x + 28, y + 80, 'Run from the command line', { size: 18, fill: GREY });
      cmd.forEach((line, i) => { s += txt(x + 28, top + LINE * i, line, { size: 19, mono: true, o: typed }); });
      const below = top + LINE * cmd.length + 22;
      if (finished < 1 && t >= run) s += group(1 - finished, dot({ x: x + 36, y: below - 7 }, 6, Y, pulse) + txt(x + 54, below, 'Running', { size: 19, fill: GREY }));
      s += group(finished, dot({ x: x + 36, y: below - 7 }, 6, GREEN) + txt(x + 54, below, result, { size: 19 }));
      return group(pres(t, t0, t1), s);
    } };
  }

  /* ---------- the Optimize film's opening, recap and closing card ---------- */
  const lit = (t, at) => out3(span(t, at, at + 0.6));
  // The heading and what is under it sit in the middle of the frame: DOWN is how far below the kit's usual place.
  const DOWN = 110;
  const heading = (small, large) => ground() + label(150, 190 + DOWN, small) + txt(150, 268 + DOWN, large, { size: 72, weight: 700 });
  /** A card with a name and up to two lines under it, lit by `u`. */
  const tile = (x, y, w, h, u, name, lines, size = 40) => group(0.45 + 0.55 * u, card(x, y, w, h, u, txt(x + 30, y + 34 + size * 1.25, name, { size, weight: 700, fill: u > 0.5 ? Y : INK }) +
    lines.map((line, i) => txt(x + 30, y + 34 + size * 1.25 + 64 + i * 40, line, { size: 28, fill: GREY })).join('')));

  /** The platform and its four solutions, each lit at `at[i]`; from `focus` Akka Optimize stays lit and the others step back. */
  function solutions({ t0, t1, at, focus }) {
    const ITEMS = [['Akka Specify', ['Builds systems']], ['Akka SDK', ['Runs them']], ['Akka Verify', ['Governs them']], ['Akka Optimize', ['Runs them on', 'the right models']]];
    return { t0, t1, draw: (t) => group(fadeBoth(t, t0, t1), heading('Akka', 'The Akka Agentic AI Platform') +
      ITEMS.map(([name, lines], i) => tile(150 + i * 416, 370 + DOWN, 392, 290, lit(t, at[i]) * (i === 3 ? 1 : 1 - 0.75 * lit(t, focus)), name, lines)).join('')) };
  }

  /** What the film follows: four cards joined in a line, each lit at `at[i]`. */
  function follows({ t0, t1, at }) {
    const ITEMS = [['The total', ["One week of one system's", 'AI spend']], ['The requests', ['Each request behind', 'the total']], ['A change', ['One change that', 'lowers the total']], ['The record', ['What the change', 'saved']]];
    return { t0, t1, draw: (t) => group(fadeBoth(t, t0, t1), heading('In this film', "One week of one system's AI spend") +
      ITEMS.map(([name, lines], i) => tile(150 + i * 416, 370 + DOWN, 372, 290, lit(t, at[i]), name, lines) +
        (i < 3 ? draw({ x: 150 + i * 416 + 372, y: 515 + DOWN }, { x: 150 + (i + 1) * 416, y: 515 + DOWN }, span(t, at[i + 1] - 0.5, at[i + 1])) : '')).join('')) };
  }

  /** The system the film follows: its five agents, the gateway every request passes through, and three models. */
  function lending({ t0, t1, agents, requests, gateway }) {
    const AGENTS = ['applicant-support', 'eligibility-assessor', 'notice-writer', 'deadline-extension-judge', 'support-answer-judge'], MODELS = ['frontier-large', 'frontier-mini', 'reasoner-pro'];
    const row = (x, y, w, u, name) => group(0.45 + 0.55 * u, card(x, y, w, 70, u * 0.4, txt(x + 26, y + 46, name, { size: 27, weight: 600, mono: true })));
    return { t0, t1, draw: (t) => {
      const a = lit(t, agents), g = lit(t, gateway), r = span(t, requests, requests + 1.2), on = span(t, gateway + 0.2, gateway + 1.2);
      let s = heading('The system', 'A lending assistant with five agents');
      const mid = 560 + DOWN;
      AGENTS.forEach((name, i) => { const y = mid - 215 + i * 90; s += row(150, y, 500, a, name) + draw({ x: 650, y: y + 35 }, { x: 800, y: mid }, r); });
      s += group(0.45 + 0.55 * g, card(800, mid - 90, 380, 180, g, txt(830, mid - 8, 'The Akka gateway', { size: 38, weight: 700, fill: g > 0.5 ? Y : INK }) + txt(830, mid + 44, 'Every request passes through', { size: 24, fill: GREY })));
      MODELS.forEach((name, i) => { const y = mid - 125 + i * 90; s += draw({ x: 1180, y: mid }, { x: 1330, y: y + 35 }, on) + row(1330, y, 440, g, name); });
      return group(fadeBoth(t, t0, t1), s);
    } };
  }

  /** The seven steps as a row of tiles, each lit at `at[i]` with two lines under its name; `small` and `large` head the frame. */
  function seven({ t0, t1, at, small, large, lines }) {
    const TW = 236, GAP = 14, X0 = (1920 - 7 * TW - 6 * GAP) / 2, Y0 = 390 + DOWN;
    return { t0, t1, draw: (t) => group(fadeBoth(t, t0, t1), heading(small, large) + STATIONS.map((name, i) => { const x = X0 + i * (TW + GAP), u = out3(span(t, at[i], at[i] + 0.5));
      return group(0.5 + 0.5 * u, card(x, Y0, TW, 230, u, txt(x + TW / 2, Y0 + 74, name, { size: 36, weight: 700, fill: u > 0.5 ? Y : INK, anchor: 'middle' }) +
        lines[i].map((line, k) => txt(x + TW / 2, Y0 + 136 + k * 34, line, { size: 22, fill: GREY, anchor: 'middle' })).join(''))) +
        (i < 6 ? draw({ x: x + TW, y: Y0 + 115 }, { x: x + TW + GAP, y: Y0 + 115 }, span(t, at[i] + 0.2, at[i] + 0.6)) : ''); }).join('')) };
  }

  /** The closing card. */
  function closing({ t0, t1 }) {
    return { t0, t1, draw: (t) => group(Math.min(io(span(t, t0, t0 + 0.8)), 1), ground() + txt(960, 470, 'AKKA', { size: 150, weight: 700, anchor: 'middle', ls: '.04em' }) +
      txt(960, 590, 'Akka Optimize', { size: 54, weight: 700, fill: Y, anchor: 'middle' }) + txt(960, 664, 'akka.io', { size: 30, fill: GREY, anchor: 'middle' })) };
  }

  window.FX = { ux, recap, endcard, strip, rail, column, fly, system, counts, edge, bars, travel, components, ports, answerKey, legacy, platform, stations, intro, factory, agenda, stationIntro, bar, commands,
    solutions, follows, lending, seven, closing };
})();
