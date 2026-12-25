/* The film as a pure function of time. A recording is a run of photographs of the console (../capture/img), and
   data.js says when each photograph comes on. The camera is still: the whole console screen is on screen, and at the
   end of some scenes the picture dissolves into one part of it and dissolves back. Under the screen is the station's
   hand-off strip.

   frameAt(t) sets everything for the instant t and resolves when the images on screen are decoded. */
(function () {
  const W = 1920, H = 1080;
  const D = window.FILMDATA;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const out3 = (x) => 1 - Math.pow(1 - x, 3);
  const S = (id, dt = 0, d2 = 0) => {
    const s = D.sentences.find((x) => x.id === id);
    if (!s) throw new Error(`no sentence ${id}`);
    if (d2 === 'frac') return s.from + (s.to - s.from) * dt;
    return dt === 'end' ? s.to + d2 : dt === 'mid' ? (s.from + s.to) / 2 + d2 : s.from + dt;
  };
  const scene = (id) => D.scenes.find((s) => s.id === String(id));
  window.FILMKIT = { S, scene, span, io, out3, clamp, W, H, D };

  const WIDE = { x0: 0, y0: 0, z: 1 };
  // The framing that holds a box: its centre, as close as fits with a margin, kept on the screen.
  function into(b) {
    const z = Math.min(1.8, W / (b.w + 80), H / (b.h + 80)), w = W / z, h = H / z;
    return { x0: clamp(b.x + b.w / 2 - w / 2, 0, W - w), y0: clamp(b.y + b.h / 2 - h / 2, 0, H - h), z };
  }
  // The shots in order: each recording whole, then (where it has one) the part gone into, then whole again.
  const SHOTS = [];
  for (const r of D.recs) {
    SHOTS.push({ r, t: r.start, fade: 0.45, view: WIDE });
    if (r.zoom) {
      SHOTS.push({ r, t: r.zoom.in, fade: 0.6, view: into(r.zoom.box), part: true });
      SHOTS.push({ r, t: r.zoom.out, fade: 0.6, view: WIDE });
    }
  }
  SHOTS.sort((a, b) => a.t - b.t);

  function frameOf(r, t) {
    let n = 0;
    for (let i = r.frames.length - 1; i >= 0; i--) if (t >= r.frames[i][1]) { n = i; break; }
    const startOf = (k) => r.frames[k][1];
    let under = null, mix = 1, k = n;
    while (k > 0 && !r.seq[k].soft && n - k < 30) k--;
    if (k > 0 && r.seq[k].soft) { mix = io(span(t, startOf(k), startOf(k) + 0.6)); if (mix < 1) under = r.seq[k - 1].img; }
    const f = r.seq[n], shown = f.cursor && t - startOf(n) < 2.2;
    return { img: f.img, under, mix, cursor: shown ? f.cursor : null, click: f.click ? startOf(n) : null };
  }
  function shotsAt(t) {
    const i = SHOTS.findLastIndex((s) => t >= s.t);
    if (i < 0) return [];
    const cur = SHOTS[i], u = io(span(t, cur.t, cur.t + cur.fade));
    return i > 0 && u < 1 ? [{ s: SHOTS[i - 1], o: 1 }, { s: cur, o: u }] : [{ s: cur, o: i === 0 ? u : 1 }];
  }

  let shots, screen, layers, ring, cursor, fx, fx2, curtain;
  function build() {
    shots = window.SHOTS;
    document.getElementById('stage').innerHTML = `<div id="screen"><div class="layer" id="l0"><img><img class="over"></div><div class="layer" id="l1"><img><img class="over"></div>
      <div id="ring"></div><svg id="cursor" width="34" height="44" viewBox="0 0 17 22"><path d="M1 1 L1 17 L5 13.2 L8 20 L10.8 18.8 L7.9 12.2 L13.5 12.2 Z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg></div>
      <svg id="fx" viewBox="0 0 1920 1080"></svg><svg id="fx2" viewBox="0 0 1920 1080"></svg><div id="curtain"></div>`;
    const $ = (id) => document.getElementById(id);
    screen = $('screen'); layers = [$('l0'), $('l1')]; ring = $('ring'); cursor = $('cursor'); fx = $('fx'); fx2 = $('fx2'); curtain = $('curtain');
  }
  const put = (img, src) => { if (img.dataset.src !== src) { img.dataset.src = src; img.src = '../capture/' + src; } return img.decode(); };
  // A station shot's screen is 1732 px wide. Its native photographs are that size, and the part gone into has its own.
  const SC = 1732 / W;
  const nat = (r, f, part) => (part ? `native/${r.name}/zoom.png` : 'native/' + f.replace(/\.jpg$/, '.png'));

  window.viewsAt = (times) => times.map((t) => { const i = SHOTS.findLastIndex((s) => t >= s.t + s.fade / 2); const v = i < 0 ? WIDE : SHOTS[i].view; return [v.x0, v.y0, v.z]; });
  window.frameAt = async function (t) {
    if (!shots) build();
    const ls = shotsAt(t), lead = ls.length ? (ls.length > 1 && ls[1].o >= 0.5 ? ls[1] : ls[0]) : null, waits = [];
    let cur = null, clickT = null;
    layers.forEach((el, k) => {
      const it = ls[k];
      if (!it) { el.style.opacity = '0'; return; }
      const r = it.s.r, f = frameOf(r, t), img = el.firstChild, over = el.lastChild, v = it.s.view;
      const n = r.native && !r.full, src = (x) => (n ? nat(r, x, it.s.part) : 'img/' + x);
      waits.push(put(img, src(f.under ?? f.img)));
      if (f.under) waits.push(put(over, src(f.img)));
      over.style.opacity = f.under ? String(f.mix) : '0';
      img.style.width = over.style.width = n ? '' : W + 'px'; img.style.height = over.style.height = n ? '' : H + 'px';
      const fit = r.full ? 1 : SC;
      el.style.transform = n ? 'none' : `scale(${fit * v.z}) translate(${-v.x0}px, ${-v.y0}px)`;
      el.style.opacity = String(it.o);
      if (it === lead && !it.s.part) { cur = f.cursor; clickT = f.click; }
    });
    const whole = !!(lead && lead.s.r.full);
    const sc = whole ? 1 : SC;
    screen.style.left = whole ? '0' : ''; screen.style.top = whole ? '0' : '';
    screen.style.width = W * sc + 'px'; screen.style.height = whole ? H + 'px' : '';
    screen.style.opacity = String(1 - Math.max(0, ...shots.graphics.map(([a, b]) => Math.min(io(span(t, a - 0.5, a)), 1 - io(span(t, b, b + 0.5))))));

    if (cur) {
      Object.assign(cursor.style, { left: sc * (cur[0] - 3) + 'px', top: sc * (cur[1] - 2) + 'px', transform: `scale(${sc})`, opacity: '1' });
      if (clickT !== null && t < clickT + 0.5) { const u = span(t, clickT, clickT + 0.5);
        Object.assign(ring.style, { left: sc * (cur[0] - 6 - 30 * out3(u)) + 'px', top: sc * (cur[1] - 6 - 30 * out3(u)) + 'px', width: sc * (12 + 60 * out3(u)) + 'px', height: sc * (12 + 60 * out3(u)) + 'px', opacity: String(1 - u) });
      } else ring.style.opacity = '0';
    } else { cursor.style.opacity = '0'; ring.style.opacity = '0'; }

    const kit = { t }, live = shots.fx.filter((f) => t >= f.t0 && t <= f.t1);
    fx.innerHTML = live.filter((f) => !f.top).map((f) => f.draw(t, kit)).join('');
    fx2.innerHTML = live.filter((f) => f.top).map((f) => f.draw(t, kit)).join('');
    curtain.style.opacity = String(1 - Math.min(span(t, 0, 0.5), 1 - span(t, D.total - 0.6, D.total - 0.05)));
    await Promise.all(waits);
  };
})();
