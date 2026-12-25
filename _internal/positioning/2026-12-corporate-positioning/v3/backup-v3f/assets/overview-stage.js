/* Plays the sales deck's slides inside the page. overview-deck.js holds the slides: each has render(root), which
   builds the slide on a 1920 x 1080 stage, and at(t), which sets every style for story time t in seconds.

   A .stage element names its slide and the part of the 1920 x 1080 stage it shows:

     <div class="stage" data-slide="p2" data-crop="x y w h" data-from="2" data-to="21">

   A stage with data-from is scrubbed. Its .track is taller than the screen and its .pin stays under the header
   while the track scrolls past, and the scroll position sets the story time between data-from and data-to. The
   story up to data-from plays as the section scrolls up to the header, so the picture is not empty when it gets
   there. A stage without data-from plays through once each time it scrolls into view, at the pace the deck plays
   in the room. A stage inside a .pin, scrubbed or not, is sized to the room the pin has under its headline.

   Two more attributes are for a slide that costs most of a frame to draw. data-every="2" draws it on every second
   frame. data-still says its picture does not change after data-to, so it is not drawn again once it gets there.

   A .track may set --hold, in vh: a scroll distance at its end over which the pin stays and the story time rests at
   data-to. A scrubbed stage is built, and comes on screen, at the story time of its scroll position, so a page
   opened part-way down a track shows that part of the story at once. A track with no scroll distance for the story
   shows the picture at data-to.

   A slide that plays by itself carries .dk-done from the end of its story until it leaves the screen, and window
   gets a dk-done event at each change. It plays whatever the reduced-motion setting.

   A slide is built when it comes within one screen of the viewport, and drawn only while it is on screen. Below
   WIDE the stages are not shown and the page's narrow figures play. */
(function () {
  const M = window.Mock, SLIDES = window.DeckSlides;
  if (!M || !SLIDES || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;

  const WIDE = matchMedia('(min-width: 900px)'), CALM = { matches: false, addEventListener() {} };
  const ROOM = 2;        /* story seconds a second when a slide plays by itself, as in the room */
  const CHASE = 7;       /* the most story seconds a second a scrubbed slide moves toward the scroll position */
  const FINISH = 3;     /* story seconds a second when a scrubbed slide finishes by itself */
  const GO = 0.25;       /* the share of a scrubbed story after which it plays to its end by itself */
  const EASE = 6;        /* how sharply a scrubbed slide settles on the scroll position */
  const root = document.documentElement;

  const stages = [...document.querySelectorAll('.stage[data-slide]')].filter((el) => SLIDES[el.dataset.slide]).map((el) => {
    const [x, y, w, h] = el.dataset.crop.split(' ').map(Number);
    const pin = el.closest('.pin'), track = 'from' in el.dataset ? el.closest('.track') : null;
    (pin ? el.parentElement : el).style.setProperty('--ar', (w / h).toFixed(4));
    return { el, def: SLIDES[el.dataset.slide], x, y, w, h, from: +el.dataset.from || 0, to: +el.dataset.to,
      every: +el.dataset.every || 1, still: 'still' in el.dataset, skipped: 0, drawn: -1,
      pin, track, wrap: el.parentElement, scene: null, t: 0, on: false, played: false };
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
    if (s.track) s.t = wanted(s);
    draw(s, performance.now() / 1000);
  }

  /* A stage in a pin takes the largest size of its crop that fits the room the pin leaves under the headline. */
  function fit(s) {
    if (s.pin) {
      const k = Math.min(s.wrap.clientWidth / s.w, s.wrap.clientHeight / s.h);
      s.el.style.width = `${Math.floor(s.w * k)}px`;
      s.el.style.height = `${Math.floor(s.h * k)}px`;
    }
    if (!s.scene) return;
    const k = s.el.clientWidth / s.w;
    s.scene.style.transform = `translate(${(-s.x * k).toFixed(2)}px,${(-s.y * k).toFixed(2)}px) scale(${k.toFixed(5)})`;
  }

  /* The scroll distance a track's story plays over: the track less the pin and the hold at its end. */
  function reach(s) {
    const hold = (parseFloat(getComputedStyle(s.track).getPropertyValue('--hold')) || 0) * window.innerHeight / 100;
    return s.track.getBoundingClientRect().height - s.track.firstElementChild.offsetHeight - hold;
  }

  /* The story time the scroll position asks for. While the track rises to the header the time runs from 0 to
     data-from over the second half of the rise; while the pin holds it runs from data-from to data-to over `far`.
     A track with no distance for the story asks for data-to wherever it is. */
  function wanted(s, far = reach(s)) {
    if (far < 1) return s.to;
    const pin = s.track.firstElementChild, r = s.track.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    if (r.top > top) {
      const rise = M.clamp((window.innerHeight - r.top) / (window.innerHeight - top));
      return s.from * M.ease.inOutCubic(M.clamp(rise * 2 - 1));
    }
    return s.from + M.clamp((top - r.top) / far) * (s.to - s.from);
  }

  function draw(s, live) {
    /* the slides read the live clock for motion that does not depend on story time */
    M.stageInfo.scene = { id: s.def.id, begin: live - s.t, cardDur: 0, captionZone: 'bottom-left' };
    s.def.at(s.t);
    s.drawn = s.t;
  }

  function ended(s) {
    const done = s.played && s.t >= s.to;
    if (done === !!s.done) return;
    s.done = done;
    s.el.classList.toggle('dk-done', done);
    window.dispatchEvent(new Event('dk-done'));
  }

  function step(s, dt, live) {
    if (s.track) {
      const far = reach(s), want = wanted(s, far);
      /* A few notches into the track the story finishes by itself; above the track it waits again. */
      if (want >= s.from + GO * (s.to - s.from)) s.played = true;
      else if (want < s.from) s.played = false;
      if (s.played) s.t = Math.min(s.to, Math.max(want, s.t + dt * FINISH));
      else {
        const gap = want - s.t, move = gap * (1 - Math.exp(-dt * EASE));
        s.t = far < 1 || Math.abs(gap) < 0.004 ? want : s.t + Math.sign(move) * Math.min(Math.abs(move), CHASE * dt);
      }
      ended(s);
    } else if (s.played) {
      s.t = CALM.matches ? s.to : Math.min(s.to, s.t + dt * ROOM);
      ended(s);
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

  /* draws a slide while any of it is on screen; a slide that plays by itself starts again when it comes back, and
     a scrubbed slide comes on screen at the story time of its scroll position */
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const s = stages.find((x) => x.el === e.target);
      s.on = e.isIntersecting;
      if (!s.on) {
        if (!s.track) { s.played = false; s.t = 0; ended(s); } else if (e.boundingClientRect.top > 0) s.t = 0;
        return;
      }
      if (s.track) s.t = wanted(s);
      wake();
    });
  });

  /* a slide that plays by itself starts once half of it is on screen */
  const half = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const s = stages.find((x) => x.el === e.target);
      if (e.isIntersecting && !s.track) { s.played = true; wake(); }
    });
  }, { threshold: 0.5 });

  /* the room under a headline changes with the window and when the web font arrives */
  const sized = new ResizeObserver((entries) => {
    entries.forEach((e) => stages.filter((s) => s.wrap === e.target || s.el === e.target).forEach(fit));
  });

  function mode() {
    root.classList.toggle('dk-on', WIDE.matches);
    if (WIDE.matches) stages.forEach(fit);
  }
  WIDE.addEventListener('change', mode);
  mode();
  stages.forEach((s) => {
    near.observe(s.el); seen.observe(s.el); half.observe(s.el);
    sized.observe(s.pin ? s.wrap : s.el);
  });
})();
