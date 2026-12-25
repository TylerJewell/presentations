/* Pieces the article's figures share beyond every-idea/lib/figures.js: a console capture with a lens on the part
   being described, the Akka Specify commands panel, the plain of the commercial as a background, a roadmap of years,
   and a grid of cells. Every piece is a plain function of the values passed to its set(...). */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const NS = 'http://www.w3.org/2000/svg';
  const CAP = '../../modernize-console/capture/img/';
  const CAP_W = 3840, CAP_H = 2160;

  M.style('fx', `
    .fx-screen { position: absolute; overflow: hidden; border: 1px solid rgba(241,241,241,.22); border-radius: 10px; background: #000; }
    .fx-screen img { position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block; }
    .fx-spot { position: absolute; border: 2px solid var(--yellow); border-radius: 6px; box-shadow: 0 0 0 4000px rgba(0,0,0,.62); }
    .fx-lens { position: absolute; overflow: hidden; border: 2px solid var(--yellow); border-radius: 10px; background: #000; }
    .fx-lens img { position: absolute; display: block; }
    .fx-cmd { position: absolute; padding: 26px 28px; box-sizing: border-box; border: 1px solid rgba(241,241,241,.22); border-radius: 12px; background: #0b0b0b; }
    .fx-cmd h3 { margin: 0; font: 600 24px/1.2 var(--sans); color: var(--ink); }
    .fx-cmd .sub { margin-top: 6px; font: 500 19px/1.3 var(--sans); color: var(--ink-3); }
    .fx-cmd .en { margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--line-2); }
    .fx-cmd code { font: 500 21px/1.2 var(--mono); color: var(--ink); }
    .fx-cmd .run { margin-left: 12px; font: 600 15px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--yellow); }
    .fx-cmd .sum { margin-top: 8px; font: 500 20px/1.3 var(--sans); color: var(--ink-2); }
    .fx-big { position: absolute; font: 700 88px/1 var(--sans); letter-spacing: -.035em; color: var(--yellow); white-space: nowrap; }
    .fx-txt { position: absolute; font: 500 30px/1.3 var(--sans); color: var(--ink-2); }
    .fx-txt b { color: var(--ink); font-weight: 700; }
    .fx-fn { position: absolute; left: 0; width: 1920px; bottom: 0; padding: 14px 150px 28px; box-sizing: border-box; background: #000; font: 500 18px/1.35 var(--sans); color: var(--ink-3); }
    .fg svg text.halo { paint-order: stroke; stroke: #000; stroke-width: 12px; stroke-linejoin: round; }
  `);

  const el = (layer, tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    layer.appendChild(n);
    return n;
  };

  /** A console capture shown whole at width w, with a spotlight that can move between regions of it.
      Regions are given in the capture's own pixels (3840 x 2160). */
  function screen(root, { src, x, y, w }) {
    const h = (w * CAP_H) / CAP_W, k = w / CAP_W;
    const box = M.html(`<div class="fx-screen" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><img src="${CAP + src}"><div class="fx-spot"></div></div>`);
    root.appendChild(box);
    const spot = box.querySelector('.fx-spot');
    /** a: the screen's opacity; s: the spotlit region [x, y, w, h] in capture pixels, or null; sa: its opacity. */
    function set(a, s = null, sa = 0) {
      F.show(box, a);
      if (!s || sa <= 0) { spot.style.opacity = '0'; return; }
      spot.style.opacity = F.c01(sa).toFixed(3);
      Object.assign(spot.style, { left: `${s[0] * k - 6}px`, top: `${s[1] * k - 6}px`, width: `${s[2] * k + 12}px`, height: `${s[3] * k + 12}px` });
    }
    return { box, set, w, h };
  }

  /** A lens: one region of a capture, magnified into a frame at (x, y) of width w. */
  function lens(root, { src, region, x, y, w }) {
    const [sx, sy, sw, sh] = region, k = w / sw, h = sh * k;
    const box = M.html(`<div class="fx-lens" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><img src="${CAP + src}" style="left:${-sx * k}px;top:${-sy * k}px;width:${CAP_W * k}px;height:${CAP_H * k}px"></div>`);
    root.appendChild(box);
    return { box, h, set: (a) => F.show(box, a, 14) };
  }

  /** The Akka Specify commands panel: each command stays as an entry, with a running mark and then its summary. */
  function commands(root, { x, y, w, entries }) {
    const box = M.html(`<div class="fx-cmd" style="left:${x}px;top:${y}px;width:${w}px"><h3>Akka Specify commands</h3><div class="sub">Run in your IDE or agent harness</div>${
      entries.map((e) => `<div class="en"><code>${e.cmd}</code><span class="run">Running</span><div class="sum">${e.sum}</div></div>`).join('')}</div>`);
    root.appendChild(box);
    const ens = [...box.querySelectorAll('.en')];
    /** a: the panel's opacity; k: entries reached, fractional; an entry runs during its first half and shows its
        summary in its second. */
    function set(a, k) {
      F.show(box, a);
      ens.forEach((en, i) => {
        const u = k - i;
        F.show(en, u * 4, 10);
        en.querySelector('.run').style.opacity = u > 0 && u < 0.6 ? '1' : '0';
        F.show(en.querySelector('.sum'), (u - 0.5) * 4, 6);
      });
    }
    return { set };
  }

  /** The plain of the commercial as a background. Unset fields of the plain's state take values that leave the
      named ideas unnamed and the factory line undrawn. */
  function plain(root, wideZ = -2000) {
    const p = window.Plain.create(root, wideZ, []);
    const draw = (st) => p.draw(Object.assign({ names: [0, 0, 0, 0, 0], stationZ: [900, 1800], white: 0, yellow: 0, reach: window.Plain.REACH,
      heroYellow: 0, line: 0, stationA: 0, lineA: 0.95, lines: 0, horizonLine: 0 }, st));
    return { draw };
  }

  /** A roadmap: one column for each year, with the years written along its top. */
  function roadmap(layer, { x, y, w, h, years = [2026, 2027, 2028, 2029] }) {
    const cw = w / years.length;
    const g = el(layer, 'g', {});
    const lines = years.map((_, i) => el(g, 'path', { d: `M${x + i * cw} ${y}V${y + h}`, stroke: 'rgba(241,241,241,.16)', 'stroke-width': 1.5 }));
    lines.push(el(g, 'path', { d: `M${x + w} ${y}V${y + h}`, stroke: 'rgba(241,241,241,.16)', 'stroke-width': 1.5 }));
    const labels = years.map((yr, i) => {
      const t = el(g, 'text', { x: x + i * cw + 14, y: y - 16, 'font-size': 24, 'font-weight': 600, fill: C.INK2 });
      t.textContent = yr;
      return t;
    });
    /** The x of a point in time, in years from the start of the first year. */
    const X = (years_) => x + years_ * cw;
    return { g, X, cw, set: (a) => F.show(g, a) };
  }

  /** A grid of square cells, filled in order. colour(i) gives the fill of a filled cell. */
  function cells(layer, { x, y, cols, n, size, gap, colour = () => C.GREEN, outline = C.INK3 }) {
    const rs = Array.from({ length: n }, (_, i) => el(layer, 'rect', { x: x + (i % cols) * (size + gap), y: y + Math.floor(i / cols) * (size + gap),
      width: size, height: size, rx: Math.min(4, size / 5), fill: 'none', stroke: outline, 'stroke-width': size > 12 ? 1.5 : 1 }));
    /** shown: 0..1 as the empty cells appear; k: cells filled, fractional. */
    function set(shown, k) {
      rs.forEach((r, i) => {
        r.style.opacity = F.c01(shown * 3 - (i / n) * 2).toFixed(3);
        const on = k >= i + 1;
        const c = on ? colour(i) : 'none';
        r.setAttribute('fill', c);
        r.setAttribute('stroke', on ? colour(i) : outline);
      });
    }
    return { set, rs };
  }

  /** A large yellow figure or result line written in HTML over the stage. */
  function big(root, { x, y, size = 88 }) {
    const n = M.html(`<div class="fx-big" style="left:${x}px;top:${y}px;font-size:${size}px"></div>`);
    root.appendChild(n);
    return { n, set: (a, text) => { F.show(n, a, 12); if (text !== undefined) n.textContent = text; } };
  }

  /** A line of body text in HTML; <b> marks the figure in it. */
  function txt(root, { x, y, w = 900, html, size = 30 }) {
    const n = M.html(`<div class="fx-txt" style="left:${x}px;top:${y}px;width:${w}px;font-size:${size}px">${html}</div>`);
    root.appendChild(n);
    return { n, set: (a, h) => { F.show(n, a, 10); if (h !== undefined) n.innerHTML = h; } };
  }

  /** A person mark: a head and shoulders, for a decision a person signs. */
  function person(layer, { x, y, r = 11, colour = C.INK }) {
    const g = el(layer, 'g', { fill: 'none', stroke: colour, 'stroke-width': 1.75 });
    el(g, 'circle', { cx: x, cy: y - r * 0.55, r: r * 0.5 });
    el(g, 'path', { d: `M${x - r} ${y + r}C${x - r} ${y + r * 0.1} ${x + r} ${y + r * 0.1} ${x + r} ${y + r}` });
    return { g, set: (a) => F.show(g, a) };
  }

  /** The footnote line under a figure, on a black strip so that it reads over the plain. */
  function note(root, text) {
    const n = M.html(`<div class="fx-fn">${text}</div>`);
    root.appendChild(n);
    return { set: (a) => F.show(n, a) };
  }

  /** A black plate in the SVG layer, so that a drawing reads over the plain. */
  const plate = (layer, { x, y, w, h }) => el(layer, 'rect', { x, y, width: w, height: h, rx: 14, fill: '#000', stroke: 'rgba(241,241,241,.18)', 'stroke-width': 1.5 });

  /** A plain rect in the SVG layer. */
  const rect = (layer, attrs) => el(layer, 'rect', attrs);
  const path = (layer, attrs) => el(layer, 'path', attrs);

  window.FX = { screen, lens, commands, plain, roadmap, cells, big, txt, person, note, plate, rect, path, el };
})();
