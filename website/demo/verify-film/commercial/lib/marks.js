/* The drawn vocabulary of the Akka Verify commercial (storyboard-commercial.md, "What the picture means" and "The
   five kinds of control"). Every function returns an SVG string for a 1920 x 1080 viewBox, or paints on a 2D
   canvas, from the values it is given; nothing here keeps state.

   The five kinds of control each have their own silhouette in a 48 px box centred on (x, y): a bar for a guardrail,
   a funnel for a sanitizer, a gauge for an evaluation, a post with an arm for a testing gate, and a person for
   human oversight. A mark is a white outline until its control is in force, and filled yellow from then on. */
(function () {
  const Y = '#FFCE4A', INK = '#F1F1F1', INK2 = '#CFCFCF', INK3 = '#A6A6A6', DIM = '#5C5C5C';
  const GREEN = '#72D35B', RED = '#FF5400', CYAN = '#00DBDD';
  const KINDS = ['guardrail', 'sanitizer', 'evaluation', 'gate', 'person'];
  const NAMES = { guardrail: 'Guardrail', sanitizer: 'Sanitizer', evaluation: 'Evaluation', gate: 'Testing gate', person: 'Human oversight' };
  const f1 = (v) => (Math.round(v * 10) / 10).toString();

  /** One mark. s is the box size in px (48 on the sheet and the ring), on 0..1 fills it yellow, a is its opacity,
      colour is the outline colour while it is not filled. Gestures: open (0..1) lifts the gate's arm; needle (0..1)
      raises the gauge's needle from flat to past the tick. */
  function mark(kind, x, y, s = 48, o = {}) {
    const k = s / 48, on = o.on || 0, col = on > 0.5 ? Y : (o.colour || INK), a = o.a ?? 1;
    const sw = (o.sw ?? (s > 60 ? 3.2 : 1.75)) / k;
    const fill = on > 0.5 ? Y : (o.back ? '#000' : 'none');
    let body = '';
    if (kind === 'guardrail') body = `<rect x="-5" y="-20" width="10" height="40" rx="2" fill="${fill}"/>`;
    else if (kind === 'sanitizer') body = `<path d="M-15 -20L15 -6V6L-15 20Z" stroke-linejoin="round" fill="${fill}"/>`;
    else if (kind === 'evaluation') {
      const u = o.needle ?? 1, ang = Math.PI * (1 - (0.05 + 0.72 * u));             // settles past the tick at 60 degrees
      const nx = 15 * Math.cos(ang), ny = 8 - 15 * Math.sin(ang);
      const tick = `M${f1(20 * Math.cos(Math.PI / 3))} ${f1(8 - 20 * Math.sin(Math.PI / 3))}L${f1(13 * Math.cos(Math.PI / 3))} ${f1(8 - 13 * Math.sin(Math.PI / 3))}`;
      body = `<path d="M-20 8A20 20 0 0 1 20 8Z" stroke-linejoin="round" fill="${fill}"/>` +
        `<path d="${tick}" stroke="${on > 0.5 ? '#000' : col}"/>` +
        `<path d="M0 8L${f1(nx)} ${f1(ny)}" stroke="${on > 0.5 ? '#000' : col}" stroke-linecap="round"/>`;
    } else if (kind === 'gate') {
      const ang = (o.open || 0) * 55 * Math.PI / 180, ax = -15 + 36 * Math.cos(ang), ay = -12 - 36 * Math.sin(ang);
      body = `<rect x="-18" y="-12" width="6" height="36" fill="${fill}"/><path d="M-15 -12L${f1(ax)} ${f1(ay)}" stroke-linecap="round" stroke-width="${f1(sw * 1.6)}"/>`;
    } else if (kind === 'person') {
      body = `<circle cx="0" cy="-9" r="9" fill="${fill}"/><path d="M-18 21c0-10 8-17 18-17s18 7 18 17Z" stroke-linejoin="round" fill="${fill}"/>`;
    }
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(4)})" opacity="${a.toFixed(3)}" fill="none" stroke="${col}" stroke-width="${f1(sw)}">${body}</g>`;
  }

  const caps = (x, y, t, colour = INK2, size = 18, anchor = 'start', a = 1, weight = 600) =>
    `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" letter-spacing="${(size * 0.14).toFixed(2)}" fill="${colour}" opacity="${a.toFixed(3)}" stroke="#000" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${t.toUpperCase()}</text>`;
  /** Capitals on a black ground, for a label that stands on the plain. The width is estimated from the letter count
      (Instrument Sans 600 capitals with this tracking run about 0.77 of the size per letter). */
  const capsOn = (x, y, t, colour = INK2, size = 18, anchor = 'start', a = 1) => {
    const w = t.length * size * 0.77 + 12, x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w + 6 : x - 6;
    return `<rect x="${f1(x0)}" y="${f1(y - size * 0.95)}" width="${f1(w)}" height="${f1(size * 1.3)}" fill="#000" opacity="${a.toFixed(3)}"/>` + caps(x, y, t, colour, size, anchor, a);
  };
  const txt = (x, y, t, colour = INK, size = 26, weight = 500, anchor = 'start', a = 1) =>
    `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${colour}" opacity="${a.toFixed(3)}" stroke="#000" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  const tick = (x, y, a = 1, s = 1, colour = GREEN) =>
    `<path d="M${f1(x - 7 * s)} ${f1(y)}l${f1(5 * s)} ${f1(5.5 * s)} ${f1(9 * s)} ${f1(-11 * s)}" fill="none" stroke="${colour}" stroke-width="${f1(2.4 * Math.sqrt(s))}" stroke-linecap="round" stroke-linejoin="round" opacity="${a.toFixed(3)}"/>`;
  const dot = (x, y, r, colour, a = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${colour}" opacity="${a.toFixed(3)}"/>`;
  const ring = (x, y, r, colour, a = 1, w = 1.5) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#000" stroke="${colour}" stroke-width="${w}" opacity="${a.toFixed(3)}"/>`;
  const line = (x1, y1, x2, y2, colour = INK3, a = 1, w = 1.25, dash = '') =>
    `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="${colour}" stroke-width="${w}" fill="none" opacity="${a.toFixed(3)}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  /** A hairline that has drawn a share u of its length from (x1, y1). */
  const part = (x1, y1, x2, y2, u, colour = INK3, a = 1, w = 1.25) => (u <= 0 ? '' : line(x1, y1, x1 + (x2 - x1) * Math.min(1, u), y1 + (y2 - y1) * Math.min(1, u), colour, a, w));
  /** An ellipse on the ground; dashed while open, solid once closed. p draws it from the back, both ways at once. */
  function ellipse(cx, cy, rx, ry, o = {}) {
    const p = o.p ?? 1, a = o.a ?? 1, col = o.colour || INK, w = o.w || 1.5;
    if (p <= 0 || a <= 0) return '';
    const pts = [], n = 160, a0 = -Math.PI / 2;
    for (let i = 0; i <= n; i++) { const th = a0 + Math.PI * p * (2 * i / n - 1); pts.push(`${f1(cx + rx * Math.cos(th))} ${f1(cy + ry * Math.sin(th))}`); }
    return `<path d="M${pts.join('L')}" fill="none" stroke="${col}" stroke-width="${w}" opacity="${a.toFixed(3)}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
  }
  /** A light bulb in the plain's proportions, standing on (x, y), with glass radius r. */
  function bulb(x, y, r, o = {}) {
    const col = o.colour || Y, a = o.a ?? 1;
    if (o.outline) {
      return `<g opacity="${a.toFixed(3)}" fill="#000" stroke="${col}" stroke-width="${o.w || 1.5}">` +
        `<rect x="${f1(x - 0.42 * r)}" y="${f1(y - 1.12 * r)}" width="${f1(0.84 * r)}" height="${f1(0.8 * r)}"/>` +
        `<rect x="${f1(x - 0.2 * r)}" y="${f1(y - 0.32 * r)}" width="${f1(0.4 * r)}" height="${f1(0.22 * r)}"/>` +
        `<circle cx="${f1(x)}" cy="${f1(y - 2 * r)}" r="${f1(r)}"/></g>`;
    }
    return `<g opacity="${a.toFixed(3)}">` +
      `<rect x="${f1(x - 0.42 * r)}" y="${f1(y - 1.12 * r)}" width="${f1(0.84 * r)}" height="${f1(0.8 * r)}" fill="#8f8f8f"/>` +
      `<rect x="${f1(x - 0.2 * r)}" y="${f1(y - 0.32 * r)}" width="${f1(0.4 * r)}" height="${f1(0.22 * r)}" fill="#8f8f8f"/>` +
      [0.84, 0.58].map((q) => `<rect x="${f1(x - 0.42 * r)}" y="${f1(y - q * r)}" width="${f1(0.84 * r)}" height="${f1(Math.max(1, 0.07 * r))}" fill="#000"/>`).join('') +
      `<circle cx="${f1(x)}" cy="${f1(y - 2 * r)}" r="${f1(r)}" fill="${col}"/></g>`;
  }
  /** A party the system exchanges with: a hollow circle with a capital label beside it. */
  const node = (x, y, label, side, colour = INK, a = 1, r = 14) => {
    const dx = side === 'left' ? -(r + 14) : side === 'right' ? r + 14 : 0, dy = side === 'below' ? r + 30 : side === 'above' ? -(r + 16) : 7;
    const anchor = side === 'left' ? 'end' : side === 'right' ? 'start' : 'middle';
    return ring(x, y, r, colour, a) + capsOn(x + dx, y + dy, label, colour, 20, anchor, a);
  };
  /** A sheet glyph: one page with text strokes, or a stack of three. */
  const sheet = (x, y, stack, colour = INK2, a = 1) => {
    const page = (dx, dy) => `<path d="M${f1(x + dx)} ${f1(y + dy)}h20l6 6v26h-26Z" fill="#000" stroke="${colour}" stroke-width="1.5" stroke-linejoin="round"/>`;
    const lines = (dx, dy) => `<path d="M${f1(x + dx + 5)} ${f1(y + dy + 13)}h15M${f1(x + dx + 5)} ${f1(y + dy + 20)}h12" stroke="${colour}" stroke-width="1.5"/>`;
    return `<g opacity="${a.toFixed(3)}">${stack ? page(-8, 8) + page(-4, 4) : ''}${page(0, 0)}${lines(0, 0)}</g>`;
  };
  const threats = (x, y, a = 1) => [[0, 0], [16, -9], [14, 11]].map(([dx, dy]) => dot(x + dx, y + dy, 5, RED, a)).join('');

  window.VMarks = { Y, INK, INK2, INK3, DIM, GREEN, RED, CYAN, KINDS, NAMES, mark, caps, capsOn, txt, tick, dot, ring, line, part, ellipse, bulb, node, sheet, threats, f1 };
})();
