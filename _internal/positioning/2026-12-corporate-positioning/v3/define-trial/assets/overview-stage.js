/* Plays the sales deck's slides inside the page. overview-deck.js holds the slides: each has render(root), which
   builds the slide on a 1920 x 1080 stage, and at(t), which sets every style for story time t in seconds.

   A .stage element names its slide and the part of the 1920 x 1080 stage it shows. It stands in a .stage-wrap in the
   .pin of a .track:

     <div class="track" style="--scrub:120px"><div class="pin">
       <h2>...</h2>
       <div class="stage-wrap"><div class="stage" data-slide="define" data-crop="x y w h" data-from="2" data-to="21"></div></div>
     </div></div>

   The .pin stays under the header while its .track scrolls past (overview-stage.css), and the stage takes the largest
   size of its crop that fits the room the pin has under the headline.

   A class on the track says how the story is told. overview-box.js sets it from the scroll position.

     no class   The scroll position sets the story time. The time runs from 0 to data-from over the second half of
                the track's rise to the header, so the picture is not empty when it gets there. It then runs through
                the first GO of the rest of the story over --scrub, the scroll distance from the start of the pin to
                the play point. A stage without data-from, on a track without --scrub, waits at 0.
     .dk-play   The story plays to data-to by itself. At data-to this script sets .dk-done in place of .dk-play and
                window gets a dk-done event.
     .dk-done   The picture is the one at data-to.

   The slides play whatever the reduced-motion setting.

   Two more attributes are for a slide that costs most of a frame to draw. data-every="2" draws it on every second
   frame. data-still says its picture does not change after data-to, so it is not drawn again once it gets there.

   A slide is built when it comes within one screen of the viewport, and drawn only while it is on screen. Below
   WIDE the stages are not shown and the page's narrow figures play. */
(function () {
  const M = window.Mock, SLIDES = window.DeckSlides;
  if (!M || !SLIDES || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;

  const WIDE = matchMedia('(min-width: 900px)');
  const ROOM = 2;        /* story seconds a second when a slide without data-from plays, as in the room */
  const FINISH = 3;      /* story seconds a second when a slide with data-from plays */
  const GO = 0.25;       /* the share of the story after data-from that the scroll plays, over --scrub */
  const CHASE = 7;       /* the most story seconds a second a slide moves toward the time the scroll position asks for */
  const EASE = 6;        /* how sharply it settles on that time */
  const LINGER = 1;      /* seconds the finished picture stays whole before the section is done */
  const root = document.documentElement;

  const stages = [...document.querySelectorAll('.track .stage[data-slide]')].filter((el) => SLIDES[el.dataset.slide]).map((el) => {
    const [x, y, w, h] = el.dataset.crop.split(' ').map(Number);
    const track = el.closest('.track'), from = +el.dataset.from || 0, to = +el.dataset.to;
    const lead = parseFloat(getComputedStyle(track).getPropertyValue('--scrub')) || 0;
    el.parentElement.style.setProperty('--ar', (w / h).toFixed(4));
    return { el, def: SLIDES[el.dataset.slide], x, y, w, h, from, to, lead, go: from + (lead ? GO * (to - from) : 0), rest: 0,
      rate: 'from' in el.dataset ? FINISH : ROOM, every: +el.dataset.every || 1, still: 'still' in el.dataset,
      skipped: 0, drawn: -1, track, pin: track.firstElementChild, wrap: el.parentElement, scene: null, t: 0, on: false };
  });
  if (!stages.length) return;

  /* The canvas slides measure their labels when they are built, so the faces must be loaded first. */
  const fonts = document.fonts && document.fonts.load
    ? Promise.all([500, 600, 700].map((w) => document.fonts.load(`${w} 24px 'Instrument Sans'`))).catch(() => {})
    : Promise.resolve();

  function build(s) {
    if (s.scene) return;
    s.scene = M.html('<div class="dk scene on"></div>');
    s.el.appendChild(s.scene);
    s.def.render(s.scene);
    /* a slide that sets SHIFT has its picture moved as one group, apart from its headline */
    if (s.def.SHIFT) {
      const pic = M.html('<div class="mk-world"></div>');
      [...s.scene.children].filter((el) => !el.matches('.tk-top, .mk-dotgrid, .st')).forEach((el) => pic.appendChild(el));
      s.scene.appendChild(pic);
      pic.style.transform = `translateY(${s.def.SHIFT}px)`;
    }
    fit(s);
    arrive(s);
    draw(s, performance.now() / 1000);
  }

  /* A stage takes the largest size of its crop that fits its .stage-wrap. */
  function fit(s) {
    const room = Math.min(s.wrap.clientWidth / s.w, s.wrap.clientHeight / s.h);
    s.el.style.width = `${Math.floor(s.w * room)}px`;
    s.el.style.height = `${Math.floor(s.h * room)}px`;
    if (!s.scene) return;
    const k = s.el.clientWidth / s.w;
    s.scene.style.transform = `translate(${(-s.x * k).toFixed(2)}px,${(-s.y * k).toFixed(2)}px) scale(${k.toFixed(5)})`;
  }

  /* The story time the scroll position asks for while the track has no class. */
  function wanted(s) {
    const r = s.track.getBoundingClientRect(), top = parseFloat(getComputedStyle(s.pin).top) || 0, vh = window.innerHeight;
    if (r.top > top) return s.from * M.ease.inOutCubic(M.clamp((vh - r.top) / (vh - top) * 2 - 1));
    return s.from + M.clamp((top - r.top) / (s.lead || 1)) * (s.go - s.from);
  }

  /* A stage that is built or comes on screen starts at the story time its track's state gives it. */
  function arrive(s) {
    const cl = s.track.classList;
    if (cl.contains('dk-done')) s.t = s.to;
    else if (!cl.contains('dk-play')) s.t = wanted(s);
  }

  function draw(s, live) {
    /* the slides read the live clock for motion that does not depend on story time */
    M.stageInfo.scene = { id: s.def.id, begin: live - s.t, cardDur: 0, captionZone: 'bottom-left' };
    s.def.at(s.t);
    s.drawn = s.t;
  }

  function step(s, dt, live) {
    const cl = s.track.classList;
    if (cl.contains('dk-done')) s.t = s.to;
    else if (cl.contains('dk-play')) {
      /* a story that starts short of the play point's time catches up with it first */
      s.t = Math.min(s.to, s.t + dt * (s.t < s.go ? CHASE : s.rate));
      /* the finished picture stays whole for LINGER before the section is done and its box moves it aside */
      if (s.t === s.to && (s.rest += dt) >= LINGER) { cl.replace('dk-play', 'dk-done'); window.dispatchEvent(new Event('dk-done')); }
    } else {
      s.rest = 0;
      const want = wanted(s), gap = want - s.t, move = gap * (1 - Math.exp(-dt * EASE));
      s.t = Math.abs(gap) < 0.004 ? want : s.t + Math.sign(move) * Math.min(Math.abs(move), CHASE * dt);
    }
    if (s.still && s.t === s.to && s.drawn === s.t) return;
    if (s.skipped = (s.skipped + 1) % s.every) return;
    draw(s, live);
  }

  let raf = 0, last = 0;
  function frame(now) {
    const live = now / 1000, dt = Math.min(0.1, last ? live - last : 0);
    last = live;
    let any = false;
    stages.forEach((s) => { if (s.on && s.scene) { any = true; step(s, dt, live); } });
    raf = any ? requestAnimationFrame(frame) : 0;
  }
  const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };

  /* builds a slide one screen before it is seen */
  const near = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting || !WIDE.matches) return;
      const s = stages.find((x) => x.el === e.target);
      fonts.then(() => { build(s); wake(); });
    });
  }, { rootMargin: '100% 0px 100% 0px' });

  /* draws a slide while any of it is on screen */
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const s = stages.find((x) => x.el === e.target);
      s.on = e.isIntersecting;
      if (s.on) { arrive(s); wake(); }
    });
  });

  /* the room under a headline changes with the window and when the web font arrives */
  const sized = new ResizeObserver((entries) => {
    entries.forEach((e) => stages.filter((s) => s.wrap === e.target).forEach(fit));
  });

  function mode() {
    root.classList.toggle('dk-on', WIDE.matches);
    if (WIDE.matches) stages.forEach(fit);
  }
  WIDE.addEventListener('change', mode);
  mode();
  stages.forEach((s) => { near.observe(s.el); seen.observe(s.el); sized.observe(s.wrap); });
})();
