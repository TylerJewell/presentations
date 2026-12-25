/* Places and shows the copy box of each section marked .cbd. overview-box.css holds the layout and the motion.

   Beside the figure. With ROOM, and the deck's slides playing (html.dk-on), html.cbd-side is set and each box is
   moved into its section's .pin. The section carries .cbd-on while the scroll position is past the point past()
   names and, for a slide that plays by itself, once it has played (.dk-done). The figures play whatever the reduced-motion setting.

   Under the figure. Without that room the box stays where the page has it, and the section takes .cbd-on the
   first time the box is on screen or above it, and keeps it.

   .cbd-on follows the scroll position. A position reached in one move of more than a screen (a reload, a link
   further down) sets it at once and without motion. */
(function () {
  var root = document.documentElement;
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.cbd .cbd-box'));
  if (!boxes.length || !window.matchMedia) return;
  root.classList.add('cbd-js');

  var ROOM = window.matchMedia('(min-width:1180px) and (min-height:640px)');
  var CALM = { matches: false, addEventListener() {} };
  var GO = 0.25;     /* the share of a scrubbed story after which it finishes by itself, as in overview-stage.js */
  var BACK = 40;     /* px */
  var LINE = 0.5;    /* the share of the screen's height a figure without a pin rises above */

  var items = boxes.map(function (box) {
    var sec = box.closest('.cbd'), track = sec.querySelector('.track'), stage = sec.querySelector('.stage');
    var pin = track && track.firstElementChild;
    return { sec: sec, box: box, home: box.parentNode, next: box.nextSibling, track: track, pin: pin,
      row: pin || box.parentNode, stage: stage, fig: stage || sec.querySelector('.fig'), ph: sec.querySelector('.ph-fig'),
      auto: !!stage && !('from' in stage.dataset) };
  });
  var side = false, lastY = window.scrollY;

  /* Beside the figure: the scale that leaves the box's column and the gap free, and the figure's middle at that
     scale; only a slide is scaled. Under a pinned figure: the room the pin leaves below it. */
  function measure(it) {
    var css = it.sec.style, f = it.fig, up = 0;
    if (side) {
      var free = it.row.clientWidth - it.box.offsetWidth - parseFloat(getComputedStyle(root).getPropertyValue('--cbd-gap')) - f.offsetLeft;
      var k = it.stage ? Math.min(1, free / Math.max(1, f.offsetWidth)) : 1;
      css.setProperty('--cbd-k', k.toFixed(4));
      css.setProperty('--cbd-y', (f.offsetTop + f.offsetHeight * (it.stage ? 0.3 + 0.2 * k : 0.5)).toFixed(1) + 'px');
    } else {
      f = root.classList.contains('dk-on') ? it.stage : it.ph;
      if (it.pin && f && getComputedStyle(it.pin).position === 'sticky') up = it.pin.getBoundingClientRect().bottom - f.getBoundingClientRect().bottom;
    }
    css.setProperty('--cbd-up', Math.max(0, Math.round(up)) + 'px');
  }

  /* A scrubbed section is past once its track has scrolled GO of the distance its story plays over. The
     section of a slide that plays by itself is past once its track's top is above LINE, and a section without a pin once the top of
     its figure is above LINE. Once the box shows, the reader scrolls BACK px before it goes. */
  function past(it) {
    var vh = window.innerHeight / 100, back = it.sec.classList.contains('cbd-on') ? BACK : 0;
    if (!it.track) return it.row.getBoundingClientRect().top + it.fig.offsetTop <= LINE * 100 * vh + back;
    var r = it.track.getBoundingClientRect(), top = parseFloat(getComputedStyle(it.pin).top) || 0;
    var hold = (parseFloat(getComputedStyle(it.track).getPropertyValue('--hold')) || 0) * vh;
    var story = r.height - it.pin.offsetHeight - hold;
    if (it.auto) return r.top <= window.innerHeight * LINE + back;
    return top - r.top >= Math.min(story, GO * story) - back;
  }

  function still() {
    root.classList.add('cbd-still');
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('cbd-still'); }); });
  }

  function sync(jump) {
    if (jump) still();
    items.forEach(function (it) {
      if (side) it.sec.classList.toggle('cbd-on', CALM.matches || ((!it.stage || it.stage.classList.contains('dk-done')) && past(it)));
      else if (it.box.getBoundingClientRect().top < window.innerHeight * 0.9) it.sec.classList.add('cbd-on');
    });
  }

  function place() {
    side = ROOM.matches && root.classList.contains('dk-on');
    root.classList.toggle('cbd-side', side);
    items.forEach(function (it) {
      var to = side ? it.row : it.home;
      if (it.box.parentNode !== to) { to.insertBefore(it.box, side ? null : it.next); it.sec.classList.remove('cbd-on'); }
      measure(it);
    });
    sync(true);
  }

  if ('ResizeObserver' in window) {
    items.forEach(function (it) {
      var sized = new ResizeObserver(function () { measure(it); });
      /* the headline is watched because its height sets where the figure under it stands */
      [it.row, it.fig, it.ph, it.box, it.sec.querySelector('.h2')].forEach(function (el) { if (el) sized.observe(el); });
    });
  }
  window.addEventListener('scroll', function () {
    var y = window.scrollY, jump = Math.abs(y - lastY) > window.innerHeight;
    lastY = y;
    sync(jump);
  }, { passive: true });
  /* While a pinned section's box has not shown, the page does not scroll past the end of its pin. */
  function release(it) {
    var top = parseFloat(getComputedStyle(it.pin).top) || 0;
    return it.track.getBoundingClientRect().top + window.scrollY + it.track.offsetHeight - it.pin.offsetHeight - top;
  }
  function limit() {
    if (!side) return Infinity;
    var y = window.scrollY, m = Infinity;
    items.forEach(function (it) {
      if (!it.track || it.sec.classList.contains('cbd-on')) return;
      var end = release(it), start = end - it.track.offsetHeight + it.pin.offsetHeight;
      if (y >= start - 2 && y <= end + 2) m = Math.min(m, end);
    });
    return m;
  }
  window.addEventListener('wheel', function (e) {
    if (e.deltaY <= 0) return;
    var m = limit();
    if (window.scrollY + e.deltaY > m) { e.preventDefault(); if (window.scrollY < m) window.scrollTo(0, m); }
  }, { passive: false });
  window.addEventListener('keydown', function (e) {
    if (['ArrowDown', 'PageDown', ' ', 'End'].indexOf(e.key) < 0) return;
    var m = limit();
    if (m < Infinity && window.scrollY >= m - 2) e.preventDefault();
  });
  window.addEventListener('dk-done', function () { sync(); });
  window.addEventListener('resize', place);
  window.addEventListener('pageshow', function () { sync(true); });
  ROOM.addEventListener('change', place);
  CALM.addEventListener('change', place);
  place();
})();
