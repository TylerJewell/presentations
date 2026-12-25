/* Phase 1 as a pure function of time. A console shot is a recording (../capture/img) shown full frame, its photographs
   pinned to moments of the voice; one shot dissolves into the next and the camera never moves. The spotlight outlines
   the part being spoken about and steps the rest back. The drawn parts (the plain, the people, the headlines, the
   closing card) are SVG from fx.js; while a drawing is up, the screen beneath it is hidden.

   frameAt(t) sets everything for the instant t and resolves when the images on screen are decoded. */
(function () {
  const W = 1920, H = 1080, FPS = 30;
  const D = window.FILMDATA;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const out3 = (x) => 1 - Math.pow(1 - x, 3);
  const sentence = (id) => { const s = D.sentences.find((x) => x.id === id); if (!s) throw new Error(`no sentence ${id}`); return s; };
  /** The moment `dt` seconds after sentence `id` starts. */
  const S = (id, dt = 0) => sentence(id).from + dt;
  /** The moment `dt` seconds after sentence `id` ends. */
  const E = (id, dt = 0) => sentence(id).to + dt;
  /** The moment the voice reaches `word` in sentence `id`, estimated from where the word falls in the text. */
  const Wd = (id, word, dt = 0) => { const s = sentence(id), k = s.text.indexOf(word); if (k < 0) throw new Error(`no "${word}" in ${id}`);
    return s.from + (s.to - s.from) * (k / s.text.length) + dt; };
  window.FILMKIT = { S, E, Wd, span, io, out3, clamp, W, H, D };

  let shots, screen, layers, spot, fx, plain, curtain;
  function build() {
    shots = window.SHOTS;
    document.getElementById('stage').innerHTML = `<div id="screen"><div class="layer" id="l0"><img></div><div class="layer" id="l1"><img></div><div id="spot"></div></div>
      <canvas id="plain" width="3840" height="2160"></canvas><svg id="fx" viewBox="0 0 1920 1080"></svg><div id="curtain"></div>`;
    const $ = (id) => document.getElementById(id);
    screen = $('screen'); layers = [$('l0'), $('l1')]; spot = $('spot'); fx = $('fx'); plain = $('plain'); curtain = $('curtain');
    window.FX.paintPlain(plain);
  }
  const put = (img, src) => { if (img.dataset.src !== src) { img.dataset.src = src; img.src = '../capture/img/' + src; } return img.decode(); };

  // A shot's photographs: each mark pinned to a moment, the photographs after it one a frame, the last one held.
  function photoOf(sh, t) {
    const seq = D.recs[sh.rec].seq;
    let n = 0, from = sh.t, k0 = 0;
    seq.forEach((f, k) => { if (f.mark && sh.pins?.[f.mark] !== undefined && t >= sh.pins[f.mark]) { from = sh.pins[f.mark]; k0 = k; } });
    n = Math.min(seq.length - 1, k0 + Math.floor((t - from) * FPS));
    // Before a mark's moment, the shot holds the photograph before the mark.
    const next = seq.findIndex((f, k) => k > k0 && f.mark && sh.pins?.[f.mark] !== undefined);
    if (next > 0) n = Math.min(n, next - 1);
    return seq[n].img;
  }
  function shotsAt(t) {
    const i = shots.shots.findLastIndex((s) => t >= s.t);
    if (i < 0) return [];
    const cur = shots.shots[i], u = io(span(t, cur.t, cur.t + (cur.fade ?? 0.6)));
    return i > 0 && u < 1 ? [{ s: shots.shots[i - 1], o: 1 }, { s: cur, o: u }] : [{ s: cur, o: 1 }];
  }
  const prevOf = (s) => shots.spots.find((p) => p !== s && Math.abs(p.t1 - s.t0) < 0.06 && p.rec === s.rec);
  // The spotlight on the subject: in over 0.35 s, out over 0.35 s, and between two subjects that meet it travels.
  function spotAt(t) {
    let best = null;
    for (const s of shots.spots) {
      if (t < s.t0 || t > s.t1 + 0.35) continue;
      // A spot that takes over from one ending as it starts is on at once: the light travels rather than fading.
      const o = Math.min(prevOf(s) ? 1 : out3(span(t, s.t0, s.t0 + 0.35)), 1 - span(t, s.t1, s.t1 + 0.35));
      if (o > 0 && (!best || o > best.o || (o === best.o && s.t0 > best.s.t0))) best = { s, o };
    }
    if (!best) return null;
    const s = best.s, prev = prevOf(s);
    let box = D.recs[s.rec].boxes[s.box];
    if (prev) { const a = D.recs[prev.rec].boxes[prev.box], u = io(span(t, s.t0, s.t0 + 0.45));
      box = { x: a.x + (box.x - a.x) * u, y: a.y + (box.y - a.y) * u, w: a.w + (box.w - a.w) * u, h: a.h + (box.h - a.h) * u };
      return { box, o: 1, dim: s.dim ?? 0.55 }; }
    return { box, o: best.o, dim: s.dim ?? 0.55 };
  }

  window.frameAt = async function (t) {
    if (!shots) build();
    const ls = shotsAt(t), waits = [];
    layers.forEach((el, k) => {
      const it = ls[k];
      if (!it) { el.style.opacity = '0'; return; }
      waits.push(put(el.firstChild, photoOf(it.s, t)));
      el.style.opacity = String(it.o);
    });
    const sp = spotAt(t);
    if (sp) Object.assign(spot.style, { left: sp.box.x + 'px', top: sp.box.y + 'px', width: sp.box.w + 'px', height: sp.box.h + 'px', opacity: String(sp.o),
      boxShadow: `0 0 0 4000px rgba(0,0,0,${(sp.dim * sp.o).toFixed(3)})` });
    else spot.style.opacity = '0';
    // Over a drawing the screen is hidden; it comes back over 0.5 s as the drawing leaves.
    screen.style.opacity = String(1 - Math.max(0, ...shots.graphics.map(([a, b]) => Math.min(io(span(t, a - 0.5, a)), 1 - io(span(t, b, b + 0.5))))));
    plain.style.opacity = String(shots.plainAt(t));
    fx.innerHTML = shots.fx.filter((f) => t >= f.t0 && t <= f.t1).map((f) => f.draw(t)).join('');
    curtain.style.opacity = String(1 - Math.min(span(t, 0, 0.6), 1 - span(t, D.total - 0.8, D.total - 0.05)));
    await Promise.all(waits);
  };
})();
