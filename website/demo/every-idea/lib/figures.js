/* Figures for showing a calculation, a method and an architecture in the commercial's look. Each figure is
   drawn once and then set for an instant: every set(...) is a plain function of the values passed in, so a
   figure scrubs, prints and renders frame by frame.

   Evidence is drawn, not only written. A measured value is a solid white mark. A vendor or published estimate is
   a white outline. An assumption is a dashed outline. Yellow is the one accent: the result of a calculation and
   the new system. Green is used only for a match.

   Akka systems are drawn only with the Akka component glyphs inside the runtime's outline. Every other system,
   legacy or external, is a plain outlined block with a small-capitals label. The glyphs are read from the
   commercial's drawings (drawings.js) when that file is loaded. */
(function () {
  const M = window.Mock;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const Y = '#FFCE4A', INK = '#F1F1F1', INK2 = '#CFCFCF', INK3 = '#A6A6A6', GREEN = '#72D35B';
  const DIM = 'rgba(241, 241, 241, .16)';
  const c01 = (x) => Math.min(1, Math.max(0, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const io = (x) => { x = c01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const out = (x) => 1 - Math.pow(1 - c01(x), 3);
  const show = (el, a, dy = 0) => {
    el.style.opacity = c01(a).toFixed(3);
    el.style.transform = dy ? `translateY(${((1 - out(a)) * dy).toFixed(1)}px)` : '';
  };
  // A stroke with pathLength 1 draws from nothing to whole as u goes from 0 to 1.
  const drawn = (el, u) => { el.style.strokeDashoffset = (1 - c01(u)).toFixed(4); };
  const svg = (tag, attrs, parent) => {
    const n = document.createElementNS(SVGNS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');

  M.style('fg', `
    .fg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; font-family: var(--sans); color: var(--ink); }
    .fg svg.lay { position: absolute; left: 0; top: 0; overflow: visible; }
    .fg svg text { font-family: var(--sans); }
    .fg [pathLength] { stroke-dasharray: 1; }
    .fg .hl { position: absolute; left: 150px; top: 84px; width: 1620px; margin: 0; font: 700 64px/1.08 var(--sans); letter-spacing: -.035em; color: var(--ink); text-wrap: balance; }
    .fg .st { position: absolute; left: 150px; display: flex; gap: 44px; font: 600 22px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; }
    .fg .lg { position: absolute; font: 600 21px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--ink-2); white-space: nowrap; }
    .fg .lr { position: absolute; display: grid; grid-template-columns: 40px 1fr auto; align-items: center; column-gap: 18px; height: 64px; border-top: 1px solid var(--line-2); }
    .fg .lr .sw { width: 34px; height: 18px; box-sizing: border-box; }
    .fg .lr .k { font: 500 24px/1.15 var(--sans); color: var(--ink-2); }
    .fg .lr .v { font: 700 28px/1 var(--sans); letter-spacing: -.01em; color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; text-align: right; }
    .fg .lr .v sup { margin-left: 4px; font: 600 16px/1 var(--sans); color: var(--ink-3); }
    .fg .eq { position: absolute; font: 500 30px/1.25 var(--sans); color: var(--ink-2); white-space: nowrap; font-variant-numeric: tabular-nums; }
    .fg .eq b { font-weight: 700; color: var(--yellow); }
    .fg .fn { position: absolute; left: 150px; bottom: 30px; width: 1620px; font: 500 18px/1.35 var(--sans); color: var(--ink-3); }
  `);

  /* ---------- the frame of every figure ---------- */

  /** A figure's root: its headline in the black above, and one SVG layer for its drawing. */
  function frame(root, headline) {
    const el = M.html(`<div class="fg"><h2 class="hl">${headline}</h2><svg class="lay" width="1920" height="1080" viewBox="0 0 1920 1080"></svg></div>`);
    root.appendChild(el);
    return { el, hl: el.querySelector('.hl'), layer: el.querySelector('svg.lay') };
  }

  /** The names of a method's states in a row above its drawing. The current state is yellow; the others grey. */
  function states(root, names, top) {
    const el = M.html(`<div class="st" style="top:${top}px">${names.map((n) => `<span>${n}</span>`).join('')}</div>`);
    root.appendChild(el);
    const spans = [...el.children];
    /** at: the current state's index, fractional while it changes; a: the row's opacity. */
    function set(at, a = 1) {
      show(el, a, 10);
      spans.forEach((s, i) => {
        const k = c01(1 - Math.abs(at - i));
        s.style.color = k > 0.5 ? Y : INK3;
        s.style.opacity = (0.55 + 0.45 * k).toFixed(3);
      });
    }
    return { el, set };
  }

  /* ---------- evidence ---------- */

  /** How a mark is drawn for its evidence: 'measured', 'estimate' or 'assumption'. */
  function evidence(el, kind, colour = INK) {
    el.setAttribute('stroke', colour);
    el.setAttribute('stroke-width', '1.75');
    el.setAttribute('fill', kind === 'measured' ? colour : 'none');
    if (kind === 'assumption') el.setAttribute('stroke-dasharray', '8 6');
    if (kind === 'measured') el.setAttribute('stroke', 'none');
    return el;
  }
  const EVIDENCE_CSS = {
    measured: `background:${INK}`,
    estimate: `border:1.75px solid ${INK}`,
    assumption: `border:1.75px dashed ${INK}`,
  };

  /** Ledger rows: an evidence swatch, a label, and a value with its footnote number. Rows rise one at a time. */
  function ledger(root, { x, y, w, rows }) {
    const els = rows.map((r, i) => {
      const el = M.html(`<div class="lr" style="left:${x}px;top:${y + 64 * i}px;width:${w}px"><i class="sw" style="${EVIDENCE_CSS[r.kind]}"></i><span class="k">${r.label}</span><span class="v">${r.value}<sup>${r.note}</sup></span></div>`);
      root.appendChild(el);
      return el;
    });
    /** p: 0..1 across the whole ledger; row i rises in its own slice of p. */
    function set(p) { els.forEach((el, i) => show(el, p * (rows.length + 1.5) - i * 1.0, 14)); }
    return { set };
  }

  /* ---------- quantities ---------- */

  /** A horizontal bar of named segments on a dollar scale shared by every bar of the figure.
      segments: [{ v, kind, label, colour }]. Labels stand above their segment. */
  function bar(layer, { x, y, h = 44, scale, segments, title }) {
    const g = svg('g', {}, layer);
    const t = svg('text', { x, y: y - 58, 'font-size': 21, 'font-weight': 600, 'letter-spacing': 2.9, fill: INK2 }, g);
    t.textContent = title.toUpperCase();
    let at = x;
    const parts = segments.map((s) => {
      const w = s.v * scale;
      const r = evidence(svg('rect', { x: at, y, width: 0, height: h }, g), s.kind, s.colour || INK);
      const lab = svg('text', { x: at, y: y - 14, 'font-size': 22, 'font-weight': 500, fill: INK2 }, g);
      lab.textContent = s.label;
      const part = { r, lab, x0: at, w };
      at += w + 3;
      return part;
    });
    /** p: 0..1 as the segments grow in turn; labels follow their segment. */
    function set(p, a = 1) {
      g.style.opacity = c01(a).toFixed(3);
      show(t, p * 6);
      parts.forEach((pt, i) => {
        const k = io(p * parts.length - i);
        pt.r.setAttribute('width', Math.max(0, pt.w * k - (pt.r.getAttribute('fill') === 'none' ? 1 : 0)).toFixed(1));
        show(pt.lab, k * 2 - 0.6);
      });
    }
    return { g, set, end: at - 3 };
  }

  /** A range under a bar: a hairline from the low to the high value with end caps, a tick at the midpoint,
      and the three values written below. */
  function range(layer, { x, y, scale, lo, mid, hi, fmt = money }) {
    const g = svg('g', { fill: 'none', stroke: INK2, 'stroke-width': 1.75 }, layer);
    const X = (v) => x + v * scale;
    const line = svg('path', { d: `M${X(lo)} ${y}H${X(hi)}`, pathLength: 1 }, g);
    const caps = [lo, hi].map((v) => svg('path', { d: `M${X(v)} ${y - 9}V${y + 9}` }, g));
    const tick = svg('path', { d: `M${X(mid)} ${y - 15}V${y + 15}`, stroke: INK, 'stroke-width': 2.5 }, g);
    // The low value stands left of its cap so that it never meets the midpoint's value.
    const labels = [[lo, 'end'], [mid, 'middle'], [hi, 'end']].map(([v, anchor]) => {
      const tx = svg('text', { x: X(v), y: y + 42, 'text-anchor': anchor, 'font-size': 21, 'font-weight': 500, fill: INK3, stroke: 'none' }, g);
      tx.textContent = fmt(v);
      return tx;
    });
    function set(p) {
      drawn(line, p * 1.6);
      caps.forEach((c) => show(c, p * 3 - 1.2));
      show(tick, p * 3 - 1.4);
      labels.forEach((l) => show(l, p * 3 - 1.6));
    }
    return { set };
  }

  /** A year drawn as 52 week cells across a bar's length, and a share of it filled in yellow from the left. */
  function weeks(layer, { x, y, w, h = 44, filled }) {
    // Week lines stay inside the outline, so the outline keeps its evidence style. The yellow share is drawn as
    // week cells, so the weeks still read where they are filled.
    const g = svg('g', {}, layer);
    const cw = w / 52;
    const ticks = [];
    for (let i = 1; i < 52; i++) ticks.push(svg('path', { d: `M${x + i * cw} ${y + 9}V${y + h - 9}`, stroke: DIM, 'stroke-width': 1.5 }, g));
    const cells = Array.from({ length: Math.ceil(filled) }, (_, i) => svg('rect', { x: x + i * cw + 1.5, y: y + 1.5, width: 0, height: h - 3, fill: Y }, g));
    /** cut: 0..1 as the week lines appear from left to right; p: 0..1 as the yellow share fills. */
    function set(cut, p) {
      ticks.forEach((t, i) => show(t, cut * 60 - i));
      const f = filled * io(p);
      cells.forEach((c, i) => c.setAttribute('width', Math.max(0, (cw - 3) * c01(f - i)).toFixed(1)));
    }
    return { set };
  }

  /** A written operation whose result counts up in yellow: before, the counted value, after. */
  function result(root, { x, y, before, to, digits = 1, after }) {
    const el = M.html(`<div class="eq" style="left:${x}px;top:${y}px">${before}<b></b>${after}</div>`);
    root.appendChild(el);
    const b = el.querySelector('b');
    function set(a, p) { show(el, a, 12); b.textContent = (to * out(p)).toFixed(digits); }
    return { set };
  }

  /* ---------- systems and connections ---------- */

  /** A legacy or external system: a plain outlined block with a small-capitals label at its top left. */
  function block(layer, { x, y, w, h, label, colour = INK, size = 21 }) {
    const g = svg('g', {}, layer);
    const r = svg('rect', { x, y, width: w, height: h, rx: 10, fill: 'none', stroke: colour, 'stroke-width': 1.75, pathLength: 1 }, g);
    const t = svg('text', { x: x + 22, y: y + 22 + size * 0.75, 'font-size': size, 'font-weight': 600, 'letter-spacing': (size * 0.14).toFixed(1), fill: colour }, g);
    t.textContent = label.toUpperCase();
    /** p: 0..1 as the outline draws; o: a colour and a label that replace the block's own for this instant. */
    function set(p, o = {}) {
      drawn(r, p * 1.3);
      show(t, p * 3 - 1.2);
      r.setAttribute('stroke', o.colour || colour);
      t.setAttribute('fill', o.colour || colour);
      t.textContent = (o.label || label).toUpperCase();
    }
    return { g, r, t, set };
  }

  // The Akka component glyphs, read once from the commercial's own components card.
  let GLYPHS = null;
  function glyphs() {
    if (GLYPHS) return GLYPHS;
    GLYPHS = {};
    if (!window.Drawings) return GLYPHS;
    const tmp = document.createElement('div');
    tmp.style.cssText = 'position:absolute;left:-4000px;top:0';
    document.body.appendChild(tmp);
    window.Drawings.components(tmp);
    const kinds = ['agent', 'workflow', 'entity', 'view', 'consumer', 'timer', 'endpoint'];
    tmp.querySelectorAll('.sh > .gl').forEach((g, i) => (GLYPHS[kinds[i]] = g.innerHTML));
    tmp.remove();
    return GLYPHS;
  }

  /** An Akka system: component glyphs joined by hairlines inside the runtime's outline, labelled.
      nodes: [[kind, x, y]] relative to the outline's top left; edges: [[a, b]]. */
  function akkaSystem(layer, { x, y, w, h, label, nodes, edges, colour = Y, size = 40 }) {
    const G = glyphs();
    const g = svg('g', {}, layer);
    const outline = svg('rect', { x, y, width: w, height: h, rx: 14, fill: 'none', stroke: colour, 'stroke-width': 1.75, pathLength: 1 }, g);
    const t = svg('text', { x: x + 22, y: y + 38, 'font-size': 21, 'font-weight': 600, 'letter-spacing': 2.9, fill: colour }, g);
    t.textContent = label.toUpperCase();
    const ed = edges.map(([a, b]) => {
      const [, x1, y1] = nodes[a], [, x2, y2] = nodes[b];
      const d = Math.hypot(x2 - x1, y2 - y1), k = (size / 2 + 6) / d;
      return svg('path', { d: `M${x + x1 + (x2 - x1) * k} ${y + y1 + (y2 - y1) * k}L${x + x2 - (x2 - x1) * k} ${y + y2 - (y2 - y1) * k}`,
        stroke: INK3, 'stroke-width': 1.5, fill: 'none', pathLength: 1 }, g);
    });
    const gl = nodes.map(([kind, nx, ny]) => {
      const n = svg('g', { transform: `translate(${x + nx - size / 2} ${y + ny - size / 2}) scale(${size / 30})`,
        fill: 'none', stroke: INK, 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      n.innerHTML = G[kind] || '<circle cx="15" cy="15" r="11"/>';
      return n;
    });
    function set(p) {
      drawn(outline, p * 1.4);
      show(t, p * 3 - 1);
      gl.forEach((n, i) => show(n, p * 4 - 1.2 - i * 0.35));
      ed.forEach((e, i) => drawn(e, p * 4 - 1.8 - i * 0.3));
    }
    return { g, set };
  }

  // A dash pattern of 7 on, 7 off that stops after `drawnLen` and then leaves a long gap.
  const dashTo = (drawnLen) => {
    const n = Math.floor(drawnLen / 14), rest = drawnLen - n * 14, parts = [];
    for (let i = 0; i < n; i++) parts.push(7, 7);
    parts.push(Math.min(7, rest), 100000);
    return parts.join(' ');
  };

  /** A connector: a hairline path, solid or dashed, along which dots travel. The dots are a plain function of
      time: n dots spaced evenly, moving at `speed` path lengths a second. */
  function rail(layer, { d, dashed = false, colour = INK2, dots = 3, speed = 0.35, dot = 6, dotColour = INK, phase = 0 }) {
    const g = svg('g', {}, layer);
    const path = svg('path', { d, fill: 'none', stroke: colour, 'stroke-width': 1.75, 'stroke-linecap': 'round' }, g);
    const len = path.getTotalLength();
    const ds = Array.from({ length: dots }, () => svg('circle', { r: dot, fill: dotColour }, g));
    /** p: 0..1 as the line draws; t: seconds, for the dots; a: the dots' opacity. */
    function set(p, t, a = 1) {
      const k = c01(p);
      if (dashed) {
        // A dashed line draws by revealing its dashes up to the drawn length.
        path.style.strokeDasharray = k >= 1 ? '7 7' : dashTo(len * k);
      } else {
        path.setAttribute('stroke-dasharray', `${len}`);
        path.style.strokeDashoffset = (len * (1 - k)).toFixed(1);
      }
      ds.forEach((c, i) => {
        const s = (((t * speed + i / dots + phase) % 1) + 1) % 1;
        const pt = path.getPointAtLength(s * len);
        c.setAttribute('cx', pt.x.toFixed(1));
        c.setAttribute('cy', pt.y.toFixed(1));
        // A dot fades in near the start of the line and out near its end, and only on the drawn part.
        const edgeFade = c01(s * 8) * c01((1 - s) * 8);
        c.style.opacity = (c01(a) * edgeFade * (s <= k ? 1 : 0)).toFixed(3);
      });
    }
    return { g, path, set };
  }

  /** A probe's mark for what it does to the system it reaches: 'passive' hollow, 'read' half, 'change' filled. */
  function probeMark(layer, { x, y, effect, r = 13 }) {
    const g = svg('g', {}, layer);
    svg('circle', { cx: x, cy: y, r, fill: effect === 'change' ? INK : '#000', stroke: INK, 'stroke-width': 1.75 }, g);
    if (effect === 'read') svg('path', { d: `M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}Z`, fill: INK }, g);
    return { g, set: (a) => show(g, a) };
  }

  /** A small text label in the SVG layer. */
  function label(layer, { x, y, text, size = 22, weight = 500, colour = INK2, caps = false, anchor = 'start' }) {
    const t = svg('text', { x, y, 'font-size': size, 'font-weight': weight, fill: colour, 'text-anchor': anchor,
      'letter-spacing': caps ? (size * 0.14).toFixed(1) : 0 }, layer);
    t.textContent = caps ? text.toUpperCase() : text;
    return { t, set: (a, dy = 0) => show(t, a, dy) };
  }

  /** A row of match cells that turn green one by one as answers agree. */
  function matches(layer, { x, y, n, size = 22, gap = 8 }) {
    const cells = Array.from({ length: n }, (_, i) => svg('rect', { x: x + i * (size + gap), y, width: size, height: size, rx: 4, fill: 'none', stroke: INK3, 'stroke-width': 1.5 }, layer));
    /** shown: 0..1 for the empty cells; k: how many cells have matched, fractional. */
    function set(shown, k) {
      cells.forEach((c, i) => {
        show(c, shown * 4 - i * 0.2);
        const on = k >= i + 1;
        c.setAttribute('fill', on ? GREEN : 'none');
        c.setAttribute('stroke', on ? GREEN : INK3);
      });
    }
    return { set, cellX: (i) => x + i * (size + gap) + size / 2 };
  }

  /** The footnotes under a figure. */
  function notes(root, text) {
    const el = M.html(`<div class="fn">${text}</div>`);
    root.appendChild(el);
    return { set: (a) => show(el, a) };
  }

  window.Figures = { frame, states, evidence, ledger, bar, range, weeks, result, block, akkaSystem, rail, probeMark, label, matches, notes,
    show, drawn, io, out, c01, lerp, money, COLOURS: { Y, INK, INK2, INK3, GREEN, DIM } };
})();
