/* The film as a pure function of time. A recording is a run of photographs of the console (capture/img), taken one
   for each frame of film while something on the screen moves. Marks in a recording start its segments; cues.json
   says when each segment starts, as a moment of the narration, and a segment then plays one photograph a frame.
   Between segments the screen holds. The whole console screen is on screen unless a cue sends the camera into one
   part of it, and the camera comes back out before the film moves on.

   frameAt(t) sets everything for the instant t and resolves when the images on screen are decoded; nothing is
   carried between frames, so any instant can be drawn on its own. Over the screen the film draws the spotlight,
   the pointer where the real pointer was, and its own graphics (fx.js, listed in shots.js). */
(function () {
  const W = 1920, H = 1080, FPS = 30;
  const D = window.FILMDATA, ST = D.states, CUES = D.cues;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const out3 = (x) => 1 - Math.pow(1 - x, 3);

  /** The film time of a moment given as a sentence and an offset: S('3.2', 1.5), S('3.2', 'end', -0.4), S('3.2', 0.5, 'frac'). */
  const S = (id, dt = 0, d2 = 0) => {
    const s = D.sentences.find((x) => x.id === id);
    if (!s) throw new Error(`no sentence ${id}`);
    if (d2 === 'frac') return s.from + (s.to - s.from) * dt;
    return dt === 'end' ? s.to + d2 : dt === 'mid' ? (s.from + s.to) / 2 + d2 : s.from + dt;
  };
  const scene = (id) => D.scenes.find((s) => s.id === String(id));
  /** The camera that frames a box: its centre, and a zoom that fits the box with a margin, at most zmax. */
  const fit = (b, zmax = 2, pad = 60) => ({ cx: b.x + b.w / 2, cy: b.y + b.h / 2, z: Math.min(zmax, W / (b.w + 2 * pad), H / (b.h + 2 * pad)) });
  const WIDE = { cx: W / 2, cy: H / 2, z: 1 };

  /* The recordings, in the order they come on, each with the times of its segments, camera moves and spotlights. */
  const RECS = [];
  for (const [name, cue] of Object.entries(CUES)) {
    const rec = ST[name];
    if (!rec) throw new Error(`no recording ${name}`);
    const fr = rec.seq, segs = [];
    // A moment of this recording: a sentence moment, or the start ('at') or end ('after') of a marked segment.
    const when = (a) => {
      if (typeof a === 'number') return a;
      if (a[0] === 'at' || a[0] === 'after') { const g = segs.find((x) => x.mark === a[1]); if (!g) throw new Error(`${name}: no segment ${a[1]} before this cue`);
        return (a[0] === 'at' ? g.t0 : g.t0 + (g.k1 - g.k0 + 1) / FPS) + (a[2] ?? 0); }
      return S(...a);
    };
    fr.forEach((f, k) => { if (f.mark || k === 0) segs.push({ mark: f.mark ?? 'first', k0: k }); });
    segs.forEach((g, i) => {
      g.k1 = (segs[i + 1]?.k0 ?? fr.length) - 1;
      const prev = segs[i - 1], a = cue.at?.[g.mark];
      g.t0 = a ? when(a) : prev ? prev.t0 + (prev.k1 - prev.k0 + 1) / FPS : 0;
      if (prev && g.t0 < prev.t0 + (prev.k1 - prev.k0 + 1) / FPS - 0.05) console.warn(`${name}: segment ${g.mark} starts ${(prev.t0 + (prev.k1 - prev.k0 + 1) / FPS - g.t0).toFixed(2)} s before ${prev.mark} has finished`);
    });
    const box = (b) => { const v = typeof b === 'string' ? rec.boxes?.[b] : b; if (!v) throw new Error(`${name}: no box ${b}`); return v; };
    RECS.push({ name, fr, segs, start: segs[0].t0 - (cue.lead ?? 0.3), fade: cue.fade ?? 0.5, full: !!cue.full,
      cams: (cue.cams ?? []).map((c) => ({ to: fit(box(c.box), c.zmax ?? 1.75, c.pad ?? 40), in0: when(c.in), in1: when(c.in) + (c.inFor ?? 2), out0: when(c.out), out1: when(c.out) + (c.outFor ?? 1.6) })),
      spots: (cue.spots ?? []).map((s) => ({ box: box(s.box), t0: when(s.from), t1: when(s.to), pad: s.pad ?? 8, dim: s.dim ?? 0.3 })),
      // A lens: parts of the screen, enlarged and set side by side under the part they are taken from. A part is a
      // box, or a heading's box and a figure's box, one above the other.
      lenses: (cue.lenses ?? []).map((l) => ({ parts: l.parts.map((q) => (Array.isArray(q) ? q : [q]).map(box)), anchor: box(l.anchor), t0: when(l.from), t1: when(l.to), z: l.z ?? 2 })) });
  }
  RECS.sort((a, b) => a.start - b.start);

  window.FILMKIT = { S, fit, scene, span, io, out3, clamp, W, H, D, RECS };

  // The photograph of a recording at t, the one it is dissolving from, and the pointer.
  function frameOf(R, t) {
    const g = R.segs.findLast((x) => t >= x.t0) ?? R.segs[0];
    const n = Math.min(g.k1, g.k0 + Math.max(0, Math.floor((t - g.t0) * FPS + 1e-6)));
    const startOf = (k) => { const s = R.segs.findLast((x) => x.k0 <= k); return s.t0 + (k - s.k0) / FPS; };
    // A photograph marked `soft` (the first after the console was given new data) dissolves in over the one before
    // it while the photographs after it keep playing.
    let under = null, mix = 1, k = n;
    while (k > 0 && !R.fr[k].soft && n - k < 30) k--;
    if (k > 0 && R.fr[k].soft) { mix = io(span(t, startOf(k), startOf(k) + 0.6)); if (mix < 1) under = R.fr[k - 1].img; }
    const f = R.fr[n], shown = f.cursor && t - startOf(n) < 2.2;
    return { img: f.img, under, mix, cursor: shown ? f.cursor : null, click: f.click ? startOf(n) : null };
  }
  // The camera on a recording at t: the full screen, or on its way into a part of it and back.
  function camOf(R, t) {
    let best = null, u = 0;
    for (const c of R.cams) { const v = io(span(t, c.in0, c.in1)) * (1 - io(span(t, c.out0, c.out1))); if (v > u) { u = v; best = c; } }
    if (!best) return WIDE;
    const a = WIDE, b = best.to;
    return { cx: a.cx + (b.cx - a.cx) * u, cy: a.cy + (b.cy - a.cy) * u, z: Math.pow(b.z, u) };
  }
  const view = (c) => { const w = W / c.z, h = H / c.z; return { x0: clamp(c.cx - w / 2, 0, W - w), y0: clamp(c.cy - h / 2, 0, H - h), z: c.z }; };
  // The recordings on screen at t: the latest to have started, and the one it is dissolving from.
  function layersAt(t) {
    const i = RECS.findLastIndex((r) => t >= r.start);
    if (i < 0) return [];
    const cur = RECS[i], u = cur.fade ? io(span(t, cur.start, cur.start + cur.fade)) : 1;
    return i > 0 && u < 1 ? [{ R: RECS[i - 1], o: 1 }, { R: cur, o: u }] : [{ R: cur, o: i === 0 ? u : 1 }];
  }
  const leading = (ls) => (ls.length > 1 && ls[1].o >= 0.5 ? ls[1] : ls[0]);

  let shots, stage, screen, layers, spot, lens, ring, cursor, fx, fx2, curtain;
  function build() {
    shots = window.SHOTS;
    stage = document.getElementById('stage');
    stage.innerHTML = `<div id="screen"><div class="layer" id="l0"><img><img class="over"></div><div class="layer" id="l1"><img><img class="over"></div>
      <div id="spot"></div><div id="lens"></div><div id="ring"></div>
      <svg id="cursor" width="34" height="44" viewBox="0 0 17 22"><path d="M1 1 L1 17 L5 13.2 L8 20 L10.8 18.8 L7.9 12.2 L13.5 12.2 Z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg></div>
      <svg id="fx" viewBox="0 0 1920 1080"></svg><svg id="fx2" viewBox="0 0 1920 1080"></svg><div id="curtain"></div>`;
    screen = document.getElementById('screen');
    layers = [0, 1].map((i) => document.getElementById('l' + i));
    spot = document.getElementById('spot'); lens = document.getElementById('lens'); ring = document.getElementById('ring'); cursor = document.getElementById('cursor');
    fx = document.getElementById('fx'); fx2 = document.getElementById('fx2'); curtain = document.getElementById('curtain');
  }
  const put = (img, src) => { if (img.dataset.src !== src) { img.dataset.src = src; img.src = '../capture/img/' + src; } return img.decode().catch(() => {}); };

  /** The view of every frame time given, for measuring the camera from outside the page. */
  window.viewsAt = function (times) { if (!shots) build(); return times.map((t) => { const ls = layersAt(t); if (!ls.length) return [960, 540, 1]; const c = camOf(leading(ls).R, t); return [c.cx, c.cy, c.z]; }); };

  window.frameAt = async function (t) {
    if (!shots) build();
    const ls = layersAt(t), lead = ls.length ? leading(ls) : null, v = lead ? view(camOf(lead.R, t)) : view(WIDE), waits = [];
    let cur = null, clickT = null, shown = null;
    layers.forEach((el, k) => {
      const it = ls[k];
      if (!it) { el.style.opacity = '0'; return; }
      const f = frameOf(it.R, t), img = el.firstChild, over = el.lastChild;
      waits.push(put(img, f.under ?? f.img));
      if (f.under) waits.push(put(over, f.img));
      over.style.opacity = f.under ? String(f.mix) : '0';
      img.style.width = over.style.width = W + 'px'; img.style.height = over.style.height = H + 'px';
      const lv = view(camOf(it.R, t));
      el.style.transform = `scale(${lv.z}) translate(${-lv.x0}px, ${-lv.y0}px)`;
      el.style.opacity = String(it.o);
      if (it === lead) { cur = f.cursor; clickT = f.click; shown = f.img; }
    });
    // A recording marked `full` is not a console screen: it fills the frame, with no band above or below it.
    const whole = !!(lead && lead.R.full);
    screen.style.left = whole ? '0' : ''; screen.style.top = whole ? '0' : ''; screen.style.transform = whole ? 'none' : '';
    // The console steps back while a full-frame graphic is on (shots.js lists those times).
    screen.style.opacity = String(1 - Math.max(0, ...shots.graphics.map(([a, b]) => Math.min(io(span(t, a - 0.5, a)), 1 - io(span(t, b, b + 0.5))))));
    const toScreen = (x, y) => [(x - v.x0) * v.z, (y - v.y0) * v.z];

    const sp = lead ? lead.R.spots.map((s) => ({ s, o: Math.min(out3(span(t, s.t0, s.t0 + 0.35)), 1 - span(t, s.t1, s.t1 + 0.35)) })).filter((x) => x.o > 0 && t >= x.s.t0).sort((a, b) => b.o - a.o)[0] : null;
    if (sp) {
      const [x, y] = toScreen(sp.s.box.x - sp.s.pad, sp.s.box.y - sp.s.pad);
      Object.assign(spot.style, { left: x + 'px', top: y + 'px', width: (sp.s.box.w + 2 * sp.s.pad) * v.z + 'px', height: (sp.s.box.h + 2 * sp.s.pad) * v.z + 'px',
        opacity: String(sp.o), boxShadow: `0 0 0 4000px rgba(0,0,0,${(sp.s.dim * sp.o).toFixed(3)})` });
    } else spot.style.opacity = '0';

    // The lens shows the photograph's own pixels: each part is cut from the frame on screen and enlarged.
    const ln = lead ? lead.R.lenses.map((l) => ({ l, o: Math.min(out3(span(t, l.t0, l.t0 + 0.45)), 1 - span(t, l.t1, l.t1 + 0.35)) })).filter((x) => x.o > 0 && t >= x.l.t0).sort((a, b) => b.o - a.o)[0] : null;
    if (ln && shown) {
      const GAP = 40, PADX = 34, PADY = 24, parts = ln.l.parts, wide = (col) => Math.max(...col.map((b) => b.w)), tall = (col) => col.reduce((n, b) => n + b.h, 0);
      const z = Math.min(ln.l.z, (1700 - 2 * PADX - GAP * (parts.length - 1)) / parts.reduce((n, col) => n + wide(col), 0));
      const width = parts.reduce((n, col) => n + wide(col) * z, 0) + GAP * (parts.length - 1) + 2 * PADX, height = Math.max(...parts.map(tall)) * z + 2 * PADY;
      const [ax, ay] = toScreen(ln.l.anchor.x, ln.l.anchor.y), below = ay + ln.l.anchor.h * v.z + 30;
      const left = clamp(ax + ln.l.anchor.w * v.z / 2 - width / 2, 60, W - 60 - width), top = below + height > H - 50 ? ay - 30 - height : below;
      lens.innerHTML = parts.map((col, i) => `<div style="display:flex;flex-direction:column;justify-content:flex-end;align-items:${i ? 'flex-end' : 'flex-start'}">` +
        col.map((b) => `<div style="width:${b.w * z}px;height:${b.h * z}px;background:url('../capture/img/${shown}') ${-b.x * z}px ${-b.y * z}px / ${W * z}px ${H * z}px no-repeat"></div>`).join('') + '</div>').join('');
      Object.assign(lens.style, { left: left + 'px', top: top + 'px', width: width + 'px', height: height + 'px', gap: GAP + 'px', padding: `${PADY}px ${PADX}px`,
        opacity: String(ln.o), transform: `scale(${0.95 + 0.05 * ln.o})` });
    } else lens.style.opacity = '0';

    if (cur) {
      const [x, y] = toScreen(cur[0], cur[1]);
      Object.assign(cursor.style, { left: x - 3 + 'px', top: y - 2 + 'px', opacity: '1' });
      if (clickT !== null && t < clickT + 0.5) { const u = span(t, clickT, clickT + 0.5);
        Object.assign(ring.style, { left: x - 6 - 30 * out3(u) + 'px', top: y - 6 - 30 * out3(u) + 'px', width: 12 + 60 * out3(u) + 'px', height: 12 + 60 * out3(u) + 'px', opacity: String(1 - u) });
      } else ring.style.opacity = '0';
    } else { cursor.style.opacity = '0'; ring.style.opacity = '0'; }

    // The film's own graphics, drawn for this instant from the list in shots.js.
    const kit = { t, v }, live = shots.fx.filter((f) => t >= f.t0 && t <= f.t1);
    fx.innerHTML = live.filter((f) => !f.top).map((f) => f.draw(t, kit)).join('');
    fx2.innerHTML = live.filter((f) => f.top).map((f) => f.draw(t, kit)).join('');
    curtain.style.opacity = String(1 - Math.min(span(t, 0, 0.5), 1 - span(t, D.total - 0.6, D.total - 0.05)));
    await Promise.all(waits);
  };
})();
