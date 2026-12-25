/* Places and shows the copy box of each section. <body data-cb> names the placement.

   below   the box stays where the page has it, under the figure, and shows when it scrolls into view.
   side    the box sits beside the figure in the pinned frame.
   card    the box sits over the figure in the pinned frame.
   split   the box sits in the room the figure leaves when it scales down in the pinned frame.

   The last three need room: PIN holds the window each one asks for. While the window matches, html.cb-pin is set
   and each box is moved into its section's .pin (side) or .stage-wrap (card, split), where copy-box.css shows it
   while the section carries .settled. Otherwise, and always below 900px, the box stays under the figure.

   A box under the figure shows once and stays. Where the deck's slides play (html.dk-on) it waits for .settled
   as well, so a slide that plays by itself finishes before its box shows. The wait ends after WAIT ms on screen:
   a slide that has left the screen is not drawn, so it may never reach .settled. */
(function () {
  var root = document.documentElement, mode = document.body.getAttribute('data-cb') || 'below';
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.cb'));
  if (!boxes.length || !('IntersectionObserver' in window)) return;
  root.classList.add('cbjs');

  var WIDE = '(min-width:1180px) and (min-height:700px)';
  var PIN = { side: WIDE, split: WIDE, card: '(min-width:900px) and (min-height:600px)' };
  var room = PIN[mode] ? window.matchMedia(PIN[mode]) : null;
  var WAIT = 1500;

  var items = boxes.map(function (cb) {
    var sec = cb.closest('.slide');
    return { cb: cb, sec: sec, home: cb.parentNode, pin: sec.querySelector('.pin'), wrap: sec.querySelector('.stage-wrap'),
      stage: sec.querySelector('.stage'), seen: false };
  });

  /* card and split: the figure's frame is told the height of the box, so it is never the shorter of the two.
     split: the scale that leaves the box's column and the gap free beside the figure. */
  function measure(it) {
    if (mode === 'side' || !root.classList.contains('cb-pin')) return;
    it.wrap.style.setProperty('--cb-h', it.cb.offsetHeight + 'px');
    if (mode !== 'split') return;
    var cs = getComputedStyle(root);
    var free = it.wrap.clientWidth - parseFloat(cs.getPropertyValue('--cb-col')) - parseFloat(cs.getPropertyValue('--cb-gap'));
    it.wrap.style.setProperty('--cb-k', Math.min(1, free / Math.max(1, it.stage.offsetWidth)).toFixed(4));
  }

  function place() {
    var inPin = !!(room && room.matches && root.classList.contains('dk-on'));
    root.classList.toggle('cb-pin', inPin);
    items.forEach(function (it) {
      var to = !inPin ? it.home : mode === 'side' ? it.pin : it.wrap;
      if (it.cb.parentNode !== to) to.appendChild(it.cb);
      measure(it);
    });
  }

  function show(it, now) {
    if (it.seen && (now || !root.classList.contains('dk-on') || it.sec.classList.contains('settled'))) it.cb.classList.add('on');
  }

  var inView = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var it = items.filter(function (x) { return x.cb === e.target; })[0];
      it.seen = e.isIntersecting;
      show(it);
      if (it.seen) setTimeout(function () { show(it, true); }, WAIT);
    });
  }, { rootMargin: '0px 0px -12% 0px' });

  items.forEach(function (it) {
    inView.observe(it.cb);
    new MutationObserver(function () { show(it); }).observe(it.sec, { attributes: true, attributeFilter: ['class'] });
    if ('ResizeObserver' in window) {
      var sized = new ResizeObserver(function () { measure(it); });
      sized.observe(it.stage); sized.observe(it.cb);
    }
  });
  if (room) room.addEventListener('change', place);
  place();

  /* a link to another option keeps the section the reader is on */
  Array.prototype.forEach.call(document.querySelectorAll('.cb-switch a'), function (a) {
    a.addEventListener('click', function () {
      var at = items.filter(function (it) { return it.sec.getBoundingClientRect().top < window.innerHeight / 2; }).pop();
      if (at && a.getAttribute('href').indexOf('index') < 0) a.href = a.getAttribute('href').split('#')[0] + '#' + at.sec.id;
    });
  });
})();
