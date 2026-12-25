/* Advances each section marked .cbd and shows its copy box. overview-box.css holds the layout and the motion.

   The state of a section. At 900px and wider (html.dk-on) the section's .track holds its .pin under the header
   (overview-stage.css), and a class on the track is the state. Every section follows the same rule.

     no class   Idle. The scroll position sets the story time of the section's slide (overview-stage.js).
     .dk-play   Playing. It starts once the top of the track has risen to START of the screen below the header, and
                the slide plays to its end by itself and overview-stage.js sets .dk-done.
                A section without a slide is done at the play point.
     .dk-done   Done. The section stays done until all of its track is below the foot of the screen, which makes it
                idle, so it plays again only when it is entered from above.

   A move that takes the page past a track's pin in one step, from a position where none of the track was on screen,
   makes the section done without playing: a reload, a link to a place further down, End pressed at the top.

   Beside the figure. With ROOM, and the deck's slides playing, html.cbd-side is set and each box is moved into its
   section's .pin. A section carries .cbd-on while it is done: the figure moves aside and the box shows. The page
   stops at the play point of a section until SHOWN after its box began to show. The stop is made on every scroll
   event, so it applies to the wheel, a trackpad, the keys, touch, the scrollbar and a scripted scroll alike; at the
   play point the wheel and a touch drag are cancelled as well, so the page does not move and come back.

   Under the figure. Without that room the box stays where the page has it and the page scrolls freely. The section
   takes .cbd-on the first time the box is on screen or above it, and keeps it.

   A state set by a move of more than a screen, a reload or a resize is set at once and without motion. */
(function () {
  var root = document.documentElement, main = document.querySelector('main');
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.cbd .cbd-box'));
  if (!boxes.length || !window.matchMedia) return;
  root.classList.add('cbd-js');

  var WIDE = window.matchMedia('(min-width:900px)');
  var ROOM = window.matchMedia('(min-width:1180px) and (min-height:640px)');
  var START = 0.35; /* a section starts playing once its top has risen to this share of the screen below the header */
  var SHOWN = 900;   /* ms from .cbd-on until the lines of the box are in place, as overview-box.css times them */

  var items = boxes.map(function (box) {
    var sec = box.closest('.cbd'), track = sec.querySelector('.track'), stage = sec.querySelector('.stage');
    return { sec: sec, box: box, home: box.parentNode, next: box.nextSibling, track: track, pin: track.firstElementChild,
      stage: stage, fig: stage || sec.querySelector('.fig'), ph: sec.querySelector('.ph-fig'),
      lead: parseFloat(getComputedStyle(track).getPropertyValue('--scrub')) || 0, free: 0 };
  });
  var side = false, lastY = window.scrollY, touchY = 0;

  /* Beside the figure: the scale that leaves the box's column and the gap free, and the figure's middle at that
     scale; only a slide is scaled. Under a pinned figure: the room the pin leaves below it. */
  function measure(it) {
    var css = it.sec.style, f = it.fig, up = 0;
    if (side) {
      var free = it.pin.clientWidth - it.box.offsetWidth - parseFloat(getComputedStyle(root).getPropertyValue('--cbd-gap')) - f.offsetLeft;
      var k = it.stage ? Math.min(1, free / Math.max(1, f.offsetWidth)) : 1;
      css.setProperty('--cbd-k', k.toFixed(4));
      css.setProperty('--cbd-y', (f.offsetTop + f.offsetHeight * (it.stage ? 0.3 + 0.2 * k : 0.5)).toFixed(1) + 'px');
    } else {
      f = root.classList.contains('dk-on') ? it.fig : it.ph;
      if (f && getComputedStyle(it.pin).position === 'sticky') up = it.pin.getBoundingClientRect().bottom - f.getBoundingClientRect().bottom;
    }
    css.setProperty('--cbd-up', Math.max(0, Math.round(up)) + 'px');
  }

  function set(it, state) {
    if (state === 'dk-play' && !it.stage) state = 'dk-done';
    it.track.classList.toggle('dk-play', state === 'dk-play');
    it.track.classList.toggle('dk-done', state === 'dk-done');
  }

  /* Sets .cbd-on. A box that shows while its section is pinned keeps the page there until the time in it.free. */
  function show(it) {
    var cl = it.sec.classList, was = cl.contains('cbd-on');
    if (!side) { if (!was && it.box.getBoundingClientRect().top < window.innerHeight * 0.9) cl.add('cbd-on'); return; }
    var on = it.track.classList.contains('dk-done');
    if (on === was) return;
    cl.toggle('cbd-on', on);
    it.free = on && it.track.getBoundingClientRect().bottom >= window.innerHeight ? performance.now() + SHOWN : 0;
  }

  function holds(it) { return !it.track.classList.contains('dk-done') || performance.now() < it.free; }

  function still() {
    root.classList.add('cbd-still');
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('cbd-still'); }); });
  }

  /* Sets every section's state for the scroll position, in page order, and stops the page at the first section
     that holds it. `jump` says the position was not reached by scrolling: a load, a resize, a restored page. */
  function follow(jump) {
    var y = window.scrollY, vh = window.innerHeight, moved = jump ? Infinity : y - lastY;
    var live = WIDE.matches && root.classList.contains('dk-on'), head = live ? parseFloat(getComputedStyle(items[0].pin).top) || 0 : 0;
    if (Math.abs(moved) > vh) still();
    for (var i = 0; i < items.length; i++) {
      var it = items[i], cl = it.track.classList, r = it.track.getBoundingClientRect(), into = head - r.top;
      if (live) {
        var idle = !cl.contains('dk-play') && !cl.contains('dk-done');
        /* passed whole: the pin has let go, and before the move none of the track was on screen */
        var whole = r.bottom < vh && r.top + moved >= vh;
        if (r.top >= vh) set(it, '');
        else if (into >= it.lead - 1 && whole && (jump || idle)) set(it, 'dk-done');
        else if (into >= -START * vh && idle) set(it, 'dk-play');
      }
      show(it);
      if (side && into > it.lead + 1 && holds(it)) {
        window.scrollTo({ top: Math.round(y - into + it.lead), behavior: 'instant' });
        break;
      }
    }
    lastY = window.scrollY;
  }

  /* The scroll position the page stops at: the play point of the first section that holds it. */
  function limit() {
    if (!side) return Infinity;
    var head = parseFloat(getComputedStyle(items[0].pin).top) || 0;
    for (var i = 0; i < items.length; i++) {
      if (holds(items[i])) return window.scrollY + items[i].track.getBoundingClientRect().top - head + items[i].lead;
    }
    return Infinity;
  }

  function wheel(e) {
    if (e.deltaY > 0 && !e.ctrlKey && main.contains(e.target) && window.scrollY >= limit() - 1) e.preventDefault();
  }
  function touch(e) { touchY = e.touches[0].clientY; }
  function drag(e) {
    var y = e.touches[0].clientY, down = y < touchY;
    touchY = y;
    if (down && e.cancelable && e.touches.length === 1 && main.contains(e.target) && window.scrollY >= limit() - 1) e.preventDefault();
  }

  function place() {
    var was = side;
    side = ROOM.matches && root.classList.contains('dk-on');
    root.classList.toggle('cbd-side', side);
    /* a listener that can cancel a wheel or a touch slows scrolling, so the page has them only while it can stop */
    if (side !== was) {
      [['wheel', wheel], ['touchstart', touch], ['touchmove', drag]].forEach(function (l) {
        window[side ? 'addEventListener' : 'removeEventListener'](l[0], l[1], { passive: false });
      });
    }
    items.forEach(function (it) {
      var to = side ? it.pin : it.home;
      if (it.box.parentNode !== to) { to.insertBefore(it.box, side ? null : it.next); it.sec.classList.remove('cbd-on'); }
      measure(it);
    });
    follow(true);
  }

  if ('ResizeObserver' in window) {
    items.forEach(function (it) {
      var sized = new ResizeObserver(function () { measure(it); });
      /* the headline is watched because its height sets where the figure under it stands */
      [it.pin, it.fig, it.ph, it.box, it.sec.querySelector('.h2')].forEach(function (el) { if (el) sized.observe(el); });
    });
  }
  window.addEventListener('scroll', function () { follow(); }, { passive: true });
  window.addEventListener('dk-done', function () { items.forEach(show); });
  window.addEventListener('resize', place);
  window.addEventListener('pageshow', function () { follow(true); });
  /* overview-stage.js sets html.dk-on from the same query, in a listener added before this one */
  WIDE.addEventListener('change', place);
  ROOM.addEventListener('change', place);
  place();
})();
