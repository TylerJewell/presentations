/* The Ideas film as a pure function of time. The captured console states (capture/img) are drawn under one camera in
   page coordinates, which every state shares, so the camera keeps moving while one state dissolves into the next.
   frameAt(t) sets everything for the instant t and resolves when the images on screen are decoded; nothing is carried
   between frames, so any instant can be drawn on its own.

   shots.js describes the film: camera keys, the states shown, the spotlight on the part being spoken about, and the
   recorded interactions, each placed at a time measured from a spoken sentence. */
(function () {
  const W = 1920, H = 1080;
  const D = window.IDEAS, ST = D.states;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const out3 = (x) => 1 - Math.pow(1 - x, 3);

  /** The film time of a moment given as a sentence and an offset: S('3.2', 1.5), or S('3.2', 'end', -0.4). */
  const S = (id, dt = 0, d2 = 0) => {
    const s = D.sentences.find((x) => x.id === id);
    if (!s) throw new Error(`no sentence ${id}`);
    return dt === 'end' ? s.to + d2 : dt === 'mid' ? (s.from + s.to) / 2 + d2 : s.from + dt;
  };
  const sceneAt = (id) => D.scenes.find((s) => s.id === id);
  /** A box of a captured state, by key and optional index, in page px. */
  const B = (state, key, i) => {
    const b = ST[state]?.boxes?.[key];
    const v = i === undefined ? b : b?.[i];
    if (!v) throw new Error(`no box ${state}.${key}${i === undefined ? '' : '[' + i + ']'}`);
    return v;
  };
  /** The camera that frames a box: its centre, and a zoom that fits the box with a margin, at most zmax. */
  const fit = (b, zmax = 2, pad = 60, dx = 0, dy = 0) => ({ cx: b.x + b.w / 2 + dx, cy: b.y + b.h / 2 + dy,
    z: Math.min(zmax, W / (b.w + 2 * pad), H / (b.h + 2 * pad)) });
  window.FILMKIT = { S, B, fit, sceneAt, span, io, out3, clamp, W, H, D };

  let shots, stage, layers, spot, cursor, ring, title, end, curtain, kfs;
  // A cubic through the camera keys in time, with each key's velocity the mean of the slopes on either side, so the
  // camera's speed changes gradually through every key and never in a step. Zoom is interpolated on its logarithm.
  function camAt(t) {
    const K = kfs;
    if (t <= K[0].t) return K[0];
    if (t >= K[K.length - 1].t) return K[K.length - 1];
    const i = K.findLastIndex((k) => t >= k.t), a = K[i], b = K[i + 1], h = b.t - a.t, u = (t - a.t) / h;
    const slope = (p, q, f) => (f(q) - f(p)) / (q.t - p.t);
    const tan = (j, f) => (j === 0 || j === K.length - 1 ? 0 : (slope(K[j - 1], K[j], f) + slope(K[j], K[j + 1], f)) / 2);
    const herm = (f) => { const u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * f(a) + (u3 - 2 * u2 + u) * h * tan(i, f) + (3 * u2 - 2 * u3) * f(b) + (u3 - u2) * h * tan(i + 1, f); };
    return { cx: herm((k) => k.cx), cy: herm((k) => k.cy), z: Math.exp(herm((k) => Math.log(k.z))) };
  }
  // The view rectangle of a camera on an image of height ih, kept on the image.
  function view(c, ih) {
    const w = W / c.z, h = H / c.z;
    return { x0: clamp(c.cx - w / 2, 0, W - w), y0: clamp(c.cy - h / 2, 0, Math.max(0, ih - h)), z: c.z };
  }

  // The image of a layer at t: a still, or the frame of a recorded interaction that t falls on.
  function frameOf(L, t) {
    if (!L.seq) return { img: ST[L.state].img, h: ST[L.state].h, cursor: null, click: false };
    const fr = ST[L.seq].seq;
    // marks pin chosen frames to times; frames between two pins are spread evenly.
    const pins = L.pins.map(([n, at]) => [n === -1 ? fr.length - 1 : n, at]);
    let n = 0;
    if (t <= pins[0][1]) n = pins[0][0];
    else if (t >= pins[pins.length - 1][1]) n = pins[pins.length - 1][0];
    else { const j = pins.findLastIndex((p) => t >= p[1]), [na, ta] = pins[j], [nb, tb] = pins[j + 1];
      n = Math.min(nb, na + Math.floor(((t - ta) / (tb - ta)) * (nb - na + 1))); }
    // The pointer glides between the positions it was recorded at.
    let cur = null;
    const known = fr.map((f, k) => [k, f.cursor]).filter(([, c]) => c);
    if (known.length && (L.cursorWin ?? []).some(([a, b]) => t >= a && t <= b)) {
      const timeOf = (k) => { const j = pins.findLastIndex((p) => p[0] <= k); const [na, ta] = pins[Math.max(0, j)], nx = pins[Math.min(pins.length - 1, j + 1)];
        return nx[0] === na ? ta : ta + ((k - na) / (nx[0] - na)) * (nx[1] - ta); };
      const pts = known.map(([k, c]) => [timeOf(k), c]);
      if (t <= pts[0][0]) cur = pts[0][1];
      else if (t >= pts[pts.length - 1][0]) cur = pts[pts.length - 1][1];
      else { const j = pts.findLastIndex((p) => t >= p[0]), [ta, ca] = pts[j], [tb, cb] = pts[j + 1], u = io(span(t, ta, tb));
        cur = [ca[0] + (cb[0] - ca[0]) * u, ca[1] + (cb[1] - ca[1]) * u]; }
    }
    const clicks = fr.map((f, k) => (f.click ? timeOf2(k) : null)).filter((x) => x !== null);
    function timeOf2(k) { const j = pins.findLastIndex((p) => p[0] <= k); const [na, ta] = pins[Math.max(0, j)], nx = pins[Math.min(pins.length - 1, j + 1)];
      return nx[0] === na ? ta : ta + ((k - na) / (nx[0] - na)) * (nx[1] - ta); }
    return { img: fr[n].img, h: ST[L.seq].h, cursor: cur, clicks };
  }

  function build() {
    shots = window.SHOTS;
    kfs = shots.camera.map((k) => ({ t: k.t, ...k.cam })).sort((a, b) => a.t - b.t);
    stage = document.getElementById('stage');
    stage.innerHTML = `<div class="layer" id="l0"><img></div><div class="layer" id="l1"><img></div>
      <div id="spot"></div><div id="ring"></div>
      <svg id="cursor" width="34" height="44" viewBox="0 0 17 22"><path d="M1 1 L1 17 L5 13.2 L8 20 L10.8 18.8 L7.9 12.2 L13.5 12.2 Z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>
      <div id="title" class="card"><div class="mark">AKKA</div><div class="inner"><div class="eb">${shots.title.eyebrow}</div><h1>${shots.title.line}</h1></div></div>
      <div id="end" class="card"><div class="mark">AKKA</div><div class="inner"><div class="eb">${shots.end.eyebrow}</div><h1>${shots.end.line}</h1><p>${shots.end.sub}</p></div></div>
      <div id="curtain"></div>`;
    layers = [0, 1].map((i) => document.getElementById('l' + i));
    spot = document.getElementById('spot'); ring = document.getElementById('ring'); cursor = document.getElementById('cursor');
    title = document.getElementById('title'); end = document.getElementById('end'); curtain = document.getElementById('curtain');
  }

  // The layers in force at t: the latest to have started, and the one it is dissolving from.
  function layersAt(t) {
    const L = shots.layers;
    const i = L.findLastIndex((l) => t >= l.t);
    if (i < 0) return [{ L: L[0], o: 1 }];
    const cur = L[i], fade = cur.fade ?? 0.6, u = io(span(t, cur.t, cur.t + fade));
    return i > 0 && u < 1 ? [{ L: L[i - 1], o: 1 }, { L: cur, o: u }] : [{ L: cur, o: 1 }];
  }

  // The spotlight: a sharp hairline on the subject and the rest stepped back. Between two subjects it travels.
  function spotAt(t) {
    const list = shots.spots;
    let best = null;
    for (const s of list) {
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
      const p = s.path, j = Math.max(0, p.findLastIndex((q) => t >= q[0]));
      const [ta, ba] = p[j], nb = p[Math.min(p.length - 1, j + 1)], u = nb === p[j] ? 1 : io(span(t, nb[0] - (s.glide ?? 0.28), nb[0]));
      const bb = nb[1];
      box = j + 1 < p.length && t >= nb[0] - (s.glide ?? 0.28) ? { x: ba.x + (bb.x - ba.x) * u, y: ba.y + (bb.y - ba.y) * u, w: ba.w + (bb.w - ba.w) * u, h: ba.h + (bb.h - ba.h) * u } : ba;
    }
    return { box, o: best.o, pad: s.pad ?? 8, dim: s.dim ?? 0.5 };
  }

  const loaded = new Map();
  function setImg(el, src) {
    const img = el.firstChild;
    if (img.dataset.src !== src) { img.dataset.src = src; img.src = '../capture/img/' + src; }
    return img;
  }

  /** The view of every frame time given, for measuring the camera’s pace from outside the page. */
  window.viewsAt = function (times) { if (!shots) build(); return times.map((t) => { const c = camAt(t); return [c.cx, c.cy, c.z]; }); };

  window.frameAt = async function (t) {
    if (!shots) build();
    const cam = camAt(t);
    const ls = layersAt(t);
    const waits = [];
    let cur = null, clickT = [];
    layers.forEach((el, k) => {
      const it = ls[k];
      if (!it) { el.style.opacity = '0'; return; }
      const f = frameOf(it.L, t);
      const img = setImg(el, f.img);
      waits.push(img.decode().catch(() => {}));
      const v = view(cam, f.h);
      img.style.width = W + 'px'; img.style.height = f.h + 'px';
      el.style.transform = `scale(${v.z}) translate(${-v.x0}px, ${-v.y0}px)`;
      el.style.opacity = String(it.o);
      el.style.filter = it.L.dim ? `brightness(${1 - it.L.dim * (it.L.dimAt ? span(t, it.L.dimAt[0], it.L.dimAt[1]) : 1)})` : 'none';
      if (it.o > 0.5 || ls.length === 1) { cur = f.cursor; clickT = f.clicks ?? []; }
      el._v = v;
    });
    const v = (ls.length > 1 ? layers[1] : layers[0])._v;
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

    // The title card leaves as the console arrives; the end card rises over the dimmed console.
    const ti = shots.title, en = shots.end;
    title.style.opacity = String(1 - io(span(t, ti.out, ti.out + 0.7)));
    const tr = out3(span(t, 0.25, 1.0));
    title.querySelector('.inner').style.transform = `translateY(${(1 - tr) * 18}px)`;
    const eo = out3(span(t, en.in, en.in + 0.8));
    end.style.opacity = String(eo);
    end.querySelector('.inner').style.transform = `translateY(${(1 - eo) * 18}px)`;
    curtain.style.opacity = String(1 - Math.min(span(t, 0, 0.35), 1 - span(t, D.total - 0.35, D.total)));
    await Promise.all(waits);
  };
})();
