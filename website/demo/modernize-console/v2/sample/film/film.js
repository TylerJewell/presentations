/* The film as a pure function of time. Each shot is a captured console screen (capture/img) under a camera in the
   screen's own px. A shot's camera holds still, or travels once, slowly and at one even pace from the shot's first
   instant to its last: it never stops or changes pace on a beat, and it never pulls back within a shot. A wider
   framing arrives only on the dissolve to the next shot. Over the screen the film draws
   the spotlight, the pointer where the real pointer was, its own explanatory graphics (fx.js) and the scene's headline.
   frameAt(t) sets everything for the instant t and resolves when the images on screen are decoded; nothing is carried
   between frames, so any instant can be drawn on its own.

   shots.js describes the film: the shots with their framing, the spotlight on the part being spoken about, the
   recorded interactions and the graphics, each placed at a time measured from a spoken sentence. */
(function () {
  const W = 1920, H = 1080;
  const D = window.FILMDATA, ST = D.states;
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
  /** A box of a captured screen, by key and optional index, in screen px. */
  const B = (state, key, i) => {
    const b = ST[state]?.boxes?.[key];
    const v = i === undefined ? b : b?.[i];
    if (!v) throw new Error(`no box ${state}.${key}${i === undefined ? '' : '[' + i + ']'}`);
    return v;
  };
  /** The camera that frames a box: its centre, and a zoom that fits the box with a margin, at most zmax. */
  const fit = (b, zmax = 2, pad = 60, dx = 0, dy = 0) => ({ cx: b.x + b.w / 2 + dx, cy: b.y + b.h / 2 + dy,
    z: Math.min(zmax, W / (b.w + 2 * pad), H / (b.h + 2 * pad)) });
  /** The number of a recorded frame, given as a number, a mark, or -1 for the last. */
  const frameNo = (seq, n) => { const fr = ST[seq].seq; if (n === -1) return fr.length - 1; if (typeof n !== 'string') return n;
    const k = fr.findIndex((f) => f.mark === n); if (k < 0) throw new Error(`no mark ${n} in ${seq}`); return k; };
  window.FILMKIT = { N: frameNo, S, B, fit, scene, span, io, out3, clamp, W, H, D };

  let shots, stage, layers, spot, cursor, ring, fx, fx2, headline, scrim, curtain;
  // The view rectangle of a camera on a screen, kept on the screen.
  function view(c) {
    const w = W / c.z, h = H / c.z;
    return { x0: clamp(c.cx - w / 2, 0, W - w), y0: clamp(c.cy - h / 2, 0, H - h), z: c.z };
  }

  // A shot's camera at t: `cam`, or on the way to `cam2` at one even pace over the whole shot. Zoom moves by ratio.
  function camAt(L, t) {
    if (!L.cam2) return L.cam;
    // `move` gives the two instants of the one move from the full screen into a part of it; before and after, the camera holds.
    // `back` gives the two instants of the move out again to the full screen.
    const u = (L.move ? io(span(t, L.move[0], L.move[1])) : span(t, L.t, L.end)) * (L.back ? 1 - io(span(t, L.back[0], L.back[1])) : 1), a = L.cam, b = L.cam2;
    return { cx: a.cx + (b.cx - a.cx) * u, cy: a.cy + (b.cy - a.cy) * u, z: a.z * Math.pow(b.z / a.z, u) };
  }

  // The image of a layer at t: a still, or the frame of a recorded interaction that t falls on.
  function frameOf(L, t) {
    if (!L.seq) return { img: ST[L.state].img, under: null, mix: 1, cursor: null, clicks: [] };
    const fr = ST[L.seq].seq;
    // pins put chosen frames (by number, mark, or -1 for the last) at times; frames between two pins are spread evenly.
    const pins = L.pins.map(([n, at]) => [frameNo(L.seq, n), at]);
    const timeOf = (k) => { const j = Math.max(0, pins.findLastIndex((p) => p[0] <= k)), [na, ta] = pins[j], nx = pins[Math.min(pins.length - 1, j + 1)];
      return nx[0] === na ? ta : ta + ((k - na) / (nx[0] - na)) * (nx[1] - ta); };
    // The instant frame k comes on screen.
    const startOf = (k) => { const j = Math.min(pins.length - 2, Math.max(0, pins.findLastIndex((p) => p[0] <= k))), [na, ta] = pins[j], [nb, tb] = pins[j + 1];
      return k > nb ? tb : ta + ((k - na) / (nb - na + 1)) * (tb - ta); };
    let n = 0;
    if (t <= pins[0][1]) n = pins[0][0];
    else if (t >= pins[pins.length - 1][1]) n = pins[pins.length - 1][0];
    else { const j = pins.findLastIndex((p) => t >= p[1]), [na, ta] = pins[j], [nb, tb] = pins[j + 1];
      n = Math.min(nb, na + Math.floor(((t - ta) / (tb - ta)) * (nb - na + 1))); }
    // A change on the screen arrives softly. With `blend`, every frame dissolves in over the one before it. A frame
    // recorded as `soft` (the first after the console was given new data) dissolves in over the frame before it
    // while the frames that follow keep playing.
    let under = null, mix = 1;
    if (L.blend) { if (n > pins[0][0]) { mix = io(span(t, startOf(n), startOf(n) + L.blend)); if (mix < 1) under = fr[n - 1].img; } }
    else { let k = n; while (k > pins[0][0] && !fr[k].soft && n - k < 45) k--;
      if (k > pins[0][0] && fr[k].soft) { mix = io(span(t, startOf(k), startOf(k) + (L.softFade ?? 0.6))); if (mix < 1) under = fr[k - 1].img; } }
    // The pointer glides between the positions it was recorded at.
    let cur = null;
    const known = fr.map((f, k) => [k, f.cursor]).filter(([, c]) => c);
    if (known.length && (L.cursorWin ?? []).some(([a, b]) => t >= a && t <= b)) {
      const pts = known.map(([k, c]) => [timeOf(k), c]);
      if (t <= pts[0][0]) cur = pts[0][1];
      else if (t >= pts[pts.length - 1][0]) cur = pts[pts.length - 1][1];
      else { const j = pts.findLastIndex((p) => t >= p[0]), [ta, ca] = pts[j], [tb, cb] = pts[j + 1], u = io(span(t, ta, tb));
        cur = [ca[0] + (cb[0] - ca[0]) * u, ca[1] + (cb[1] - ca[1]) * u]; }
    }
    return { img: fr[n].img, under: mix < 1 ? under : null, mix, cursor: cur, clicks: fr.map((f, k) => (f.click ? timeOf(k) : null)).filter((x) => x !== null) };
  }

  function build() {
    shots = window.SHOTS;
    // A shot ends when the next has finished dissolving in over it.
    shots.layers.forEach((L, i, all) => { const n = all[i + 1]; L.end = n ? n.t + (n.fade ?? 0.5) : D.total; });
    stage = document.getElementById('stage');
    stage.innerHTML = `<div id="screen"><div class="layer" id="l0"><img><img class="over"></div><div class="layer" id="l1"><img><img class="over"></div>
      <div id="spot"></div><div id="ring"></div>
      <svg id="cursor" width="34" height="44" viewBox="0 0 17 22"><path d="M1 1 L1 17 L5 13.2 L8 20 L10.8 18.8 L7.9 12.2 L13.5 12.2 Z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg></div>
      <svg id="fx" viewBox="0 0 1920 1080"></svg>
      <div id="scrim"></div><svg id="fx2" viewBox="0 0 1920 1080"></svg><div id="headline"></div><div id="curtain"></div>`;
    layers = [0, 1].map((i) => document.getElementById('l' + i));
    spot = document.getElementById('spot'); ring = document.getElementById('ring'); cursor = document.getElementById('cursor');
    fx = document.getElementById('fx'); fx2 = document.getElementById('fx2'); headline = document.getElementById('headline'); scrim = document.getElementById('scrim'); curtain = document.getElementById('curtain');
  }

  // The shots in force at t: the latest to have started, and the one it is dissolving from.
  function layersAt(t) {
    const L = shots.layers;
    const i = L.findLastIndex((l) => t >= l.t);
    if (i < 0) return [{ L: L[0], o: 1 }];
    const cur = L[i], fade = cur.fade ?? 0.5, u = io(span(t, cur.t, cur.t + fade));
    return i > 0 && u < 1 ? [{ L: L[i - 1], o: 1 }, { L: cur, o: u }] : [{ L: cur, o: 1 }];
  }

  // The spotlight: a sharp hairline on the subject and the rest stepped back. Between two subjects it travels.
  function spotAt(t) {
    let best = null;
    for (const s of shots.spots) {
      const a = s.t0, b = s.t1, fin = s.fin ?? 0.35, fout = s.fout ?? 0.35;
      if (t < a - 0.001 || t > b + fout) continue;
      const o = Math.min(out3(span(t, a, a + fin)), 1 - span(t, b, b + fout));
      if (o <= 0) continue;
      if (!best || o > best.o || (o === best.o && a > best.s.t0)) best = { s, o };
    }
    if (!best) return null;
    const s = best.s;
    let box = s.box;
    if (s.path) { // a moving subject: boxes at times, gliding between them
      const p = s.path, j = Math.max(0, p.findLastIndex((q) => t >= q[0])), g = s.glide ?? 0.28;
      const [, ba] = p[j], nb = p[Math.min(p.length - 1, j + 1)], bb = nb[1], u = io(span(t, nb[0] - g, nb[0]));
      box = j + 1 < p.length && t >= nb[0] - g ? { x: ba.x + (bb.x - ba.x) * u, y: ba.y + (bb.y - ba.y) * u, w: ba.w + (bb.w - ba.w) * u, h: ba.h + (bb.h - ba.h) * u } : ba;
    }
    return { box, o: best.o, pad: s.pad ?? 8, dim: s.dim ?? 0.5 };
  }

  function setImg(el, src) {
    const img = el.firstChild;
    if (img.dataset.src !== src) { img.dataset.src = src; img.src = '../capture/img/' + src; }
    return img;
  }

  // The shot whose framing the spotlight, the pointer and the graphics follow: the incoming one once it is half in.
  const leading = (ls) => (ls.length > 1 && ls[1].o >= 0.5 ? ls[1] : ls[0]);
  /** The view of every frame time given, for measuring the camera's pace from outside the page. */
  window.viewsAt = function (times) { if (!shots) build(); return times.map((t) => { const c = camAt(leading(layersAt(t)).L, t); return [c.cx, c.cy, c.z]; }); };

  window.frameAt = async function (t) {
    if (!shots) build();
    const ls = layersAt(t), v = view(camAt(leading(ls).L, t)), waits = [];
    let cur = null, clickT = [];
    layers.forEach((el, k) => {
      const it = ls[k];
      if (!it) { el.style.opacity = '0'; return; }
      const f = frameOf(it.L, t), img = setImg(el, f.under ?? f.img), over = el.lastChild;
      waits.push(img.decode().catch(() => {}));
      img.style.width = over.style.width = W + 'px'; img.style.height = over.style.height = H + 'px';
      if (f.under) {
        if (over.dataset.src !== f.img) { over.dataset.src = f.img; over.src = '../capture/img/' + f.img; }
        waits.push(over.decode().catch(() => {}));
      }
      over.style.opacity = f.under ? String(f.mix) : '0';
      const lv = view(camAt(it.L, t));
      el.style.transform = `scale(${lv.z}) translate(${-lv.x0}px, ${-lv.y0}px)`;
      el.style.opacity = String(it.o);
      if (it === leading(ls)) { cur = f.cursor; clickT = f.clicks; }
    });
    const toStage = (x, y) => [(x - v.x0) * v.z, (y - v.y0) * v.z];

    const sp = spotAt(t);
    if (sp) {
      const [x, y] = toStage(sp.box.x - sp.pad, sp.box.y - sp.pad);
      Object.assign(spot.style, { left: x + 'px', top: y + 'px', width: (sp.box.w + 2 * sp.pad) * v.z + 'px', height: (sp.box.h + 2 * sp.pad) * v.z + 'px',
        opacity: String(sp.o), boxShadow: `0 0 0 4000px rgba(0,0,0,${(sp.dim * sp.o).toFixed(3)})` });
    } else spot.style.opacity = '0';

    if (cur) {
      const [x, y] = toStage(cur[0], cur[1]);
      Object.assign(cursor.style, { left: x - 3 + 'px', top: y - 2 + 'px', opacity: '1' });
      const c = clickT.filter((ct) => t >= ct && t < ct + 0.5).pop();
      if (c !== undefined) { const u = span(t, c, c + 0.5);
        Object.assign(ring.style, { left: x - 6 - 30 * out3(u) + 'px', top: y - 6 - 30 * out3(u) + 'px', width: 12 + 60 * out3(u) + 'px', height: 12 + 60 * out3(u) + 'px', opacity: String(1 - u) });
      } else ring.style.opacity = '0';
    } else { cursor.style.opacity = '0'; ring.style.opacity = '0'; }

    // The film's own graphics, drawn for this instant from the list in shots.js.
    const kit = { t, v, toStage, P: (b) => { const [x, y] = toStage(b.x, b.y); return { x, y, w: b.w * v.z, h: b.h * v.z }; } };
    const live = shots.fx.filter((f) => t >= f.t0 && t <= f.t1);
    fx.innerHTML = live.filter((f) => !f.top).map((f) => f.draw(t, kit)).join('');
    // Graphics marked `top` sit over the scrim at the foot of the frame, beside the headline.
    fx2.innerHTML = live.filter((f) => f.top).map((f) => f.draw(t, kit)).join('');

    // The headline of the scene on screen, changing through each dissolve.
    const sc = D.scenes.findLast((s) => t >= s.start) ?? D.scenes[0], end = sc.start + sc.len, lastScene = sc.k === D.scenes.length - 1;
    headline.textContent = sc.headline;
    headline.style.opacity = String(Math.min(out3(span(t, sc.start + 0.3, sc.start + 0.85)), lastScene ? 1 : 1 - span(t, end - 0.35, end - 0.02)));
    headline.style.transform = `translateY(${(1 - out3(span(t, sc.start + 0.3, sc.start + 0.85))) * 12}px)`;
    scrim.style.opacity = '1';
    curtain.style.opacity = String(1 - Math.min(span(t, 0, 0.5), 1 - span(t, D.total - 0.6, D.total - 0.05)));
    await Promise.all(waits);
  };
})();
