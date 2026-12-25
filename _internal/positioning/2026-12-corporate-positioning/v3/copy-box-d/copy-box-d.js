/* Places and shows the copy box of each section marked .cbd. copy-box-d.css holds the layout and the motion.

   Beside the figure. With ROOM, and the deck's slides playing (html.dk-on), html.cbd-side is set and the box is
   moved into the section's .stage-wrap. The section then carries .cbd-on while the track has scrolled the distance
   its story plays over and LAND more, so the finished slide is seen at full width before it moves aside. Scrolling
   BACK px towards the story takes .cbd-on away.

   Under the figure. Without that room, and always below 900px, the box stays where the page has it and the section
   takes .cbd-on the first time the box is on screen or above it, and keeps it.

   .cbd-on is worked out from the scroll position: on every scroll event, when the page loads or is shown again,
   and when the window changes size. A position reached in one move of more than a screen (a reload, a restored
   position, a link to a place further down) sets it at once and without motion. With prefers-reduced-motion a
   section beside its figure always carries it. */
(function () {
  var root = document.documentElement;
  var secs = Array.prototype.slice.call(document.querySelectorAll('.slide.cbd'));
  if (!secs.length || !window.matchMedia) return;
  root.classList.add('cbd-js');

  var ROOM = window.matchMedia('(min-width:1180px) and (min-height:640px)');
  var CALM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var LAND = 11;     /* vh */
  var BACK = 40;     /* px */

  var items = secs.map(function (sec) {
    var box = sec.querySelector('.cbd-box'), track = sec.querySelector('.track');
    return { sec: sec, box: box, home: box.parentNode, track: track, pin: track.firstElementChild,
      wrap: sec.querySelector('.stage-wrap'), stage: sec.querySelector('.stage') };
  });
  var side = false, lastY = window.scrollY;

  /* the scale that leaves the box's column and the gap free beside the figure */
  function measure(it) {
    if (!side) return;
    var free = it.wrap.clientWidth - it.box.offsetWidth - parseFloat(getComputedStyle(root).getPropertyValue('--cbd-gap'));
    it.wrap.style.setProperty('--cbd-k', Math.min(1, free / Math.max(1, it.stage.offsetWidth)).toFixed(4));
  }

  /* true once the track has scrolled the distance its story plays over, measured as overview-stage-d.js measures
     it, and LAND more; once the box shows, the reader scrolls BACK px before it goes */
  function past(it) {
    var vh = window.innerHeight / 100;
    var r = it.track.getBoundingClientRect(), top = parseFloat(getComputedStyle(it.pin).top) || 0;
    var hold = (parseFloat(getComputedStyle(it.track).getPropertyValue('--hold')) || 0) * vh;
    var story = r.height - it.pin.offsetHeight - hold;
    return top - r.top >= story + LAND * vh - (it.sec.classList.contains('cbd-on') ? BACK : 0);
  }

  function still() {
    root.classList.add('cbd-still');
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('cbd-still'); }); });
  }

  function sync(jump) {
    if (jump) still();
    items.forEach(function (it) {
      if (side) it.sec.classList.toggle('cbd-on', CALM.matches || past(it));
      else if (it.box.getBoundingClientRect().top < window.innerHeight * 0.9) it.sec.classList.add('cbd-on');
    });
  }

  function place() {
    side = ROOM.matches && root.classList.contains('dk-on');
    root.classList.toggle('cbd-side', side);
    items.forEach(function (it) {
      var to = side ? it.wrap : it.home;
      if (it.box.parentNode !== to) { to.appendChild(it.box); it.sec.classList.remove('cbd-on'); }
      measure(it);
    });
    sync(true);
  }

  if ('ResizeObserver' in window) {
    items.forEach(function (it) {
      var sized = new ResizeObserver(function () { measure(it); });
      sized.observe(it.wrap); sized.observe(it.stage); sized.observe(it.box);
    });
  }
  window.addEventListener('scroll', function () {
    var y = window.scrollY, jump = Math.abs(y - lastY) > window.innerHeight;
    lastY = y;
    sync(jump);
  }, { passive: true });
  window.addEventListener('resize', place);
  window.addEventListener('pageshow', function () { sync(true); });
  ROOM.addEventListener('change', place);
  CALM.addEventListener('change', place);
  place();
})();
