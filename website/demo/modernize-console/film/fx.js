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

  const STATIONS = ['Discover', 'Specify', 'Clarify', 'Plan', 'Tasks', 'Implement', 'Review', 'Conform', 'Ship'];
  /** The station rail at the foot of the frame. `at(t)` is the lit station, 0 to 8, and may be fractional while a marker travels. */
  function rail({ t0, t1, at, drawFor = 1.2 }) {
    const X0 = 1010, X1 = 1770, YL = 992, step = (X1 - X0) / 8;
    return { t0, t1, top: true, draw: (t) => {
      const u = io(span(t, t0, t0 + drawFor)), cur = at(t), o = pres(t, t0, t1);
      let s = `<line x1="${X0}" y1="${YL}" x2="${X0 + (X1 - X0) * u}" y2="${YL}" stroke="#6a6a6a" stroke-width="1.5"/>`;
      s += `<line x1="${X0}" y1="${YL}" x2="${X0 + step * Math.min(cur, 8 * u)}" y2="${YL}" stroke="${Y}" stroke-width="2"/>`;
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

  window.FX = { rail, column, fly, system, counts, edge, bars, travel, components, ports, answerKey };
})();
