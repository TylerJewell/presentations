/* Platform overview draft: the motion of the figures at 760px and narrower.

   A figure, or a part of a tall figure, plays when it scrolls into view: it gets the class "go", and
   overview-v3.css holds every motion under html.v3m. It is reset once it has left the screen, so it plays again
   the next time it scrolls in. A figure marked data-count counts up to the figure printed in the page.

   Nothing here reads prefers-reduced-motion: the figures play on every phone. A browser without
   IntersectionObserver keeps the finished pictures, which is also what a page without scripts shows. */
(function () {
  var main = document.querySelector('main');
  if (!main || !window.matchMedia || !('IntersectionObserver' in window)) return;

  var PLAY = '.tl-row,.sd,.pfm-in,.pfm-sols,.pfm-sh,.pfm-rt,.pfm-mdl,.pfm-env,.fac-in,.fac-box,.fac-out,' +
             '.wp-ai,.wp-rt,.rg,.vf-ctl,.vf-mid,.vf-sys,.sp,.kr>div,.cs,table.thin,.cols3';
  /* A figure that tells its story in one picture plays only when most of it is on the screen. */
  var WHOLE = '.sd,.rg,.cs';
  var root = document.documentElement;
  var phone = window.matchMedia('(max-width:760px)');
  var parts = Array.prototype.slice.call(main.querySelectorAll(PLAY));
  var enter = null, whole = null, leave = null;

  /* Count from data-from, or from zero, to the printed figure. The text around the number and its decimal
     places are kept, and the printed text is put back at the end. */
  function count(el) {
    var text = el.getAttribute('data-final') || el.textContent;
    var m = /^(\D*)([\d,]*\.?\d+)(.*)$/.exec(text);
    if (!m) return;
    el.setAttribute('data-final', text);
    var end = parseFloat(m[2].replace(/,/g, ''));
    var places = (m[2].split('.')[1] || '').length;
    var from = parseFloat(el.getAttribute('data-from')) || 0;
    var run = (el.v3run = (el.v3run || 0) + 1), t0 = null;
    function frame(ts) {
      if (el.v3run !== run) return;
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / 1100), eased = 1 - Math.pow(1 - p, 3);
      if (p === 1) { el.textContent = text; return; }
      el.textContent = m[1] + (from + (end - from) * eased).toLocaleString('en-US', { minimumFractionDigits: places, maximumFractionDigits: places }) + m[3];
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function settle(el) {
    el.v3run = (el.v3run || 0) + 1;
    if (el.hasAttribute('data-final')) el.textContent = el.getAttribute('data-final');
  }

  function counters(part) { return Array.prototype.slice.call(part.querySelectorAll('[data-count]')); }

  function play(part) {
    if (part.classList.contains('go')) return;
    part.classList.add('go');
    counters(part).forEach(count);
  }

  function reset(part) {
    part.classList.remove('go');
    counters(part).forEach(settle);
  }

  function watch() {
    if (enter) { enter.disconnect(); whole.disconnect(); leave.disconnect(); enter = whole = leave = null; }
    root.classList.toggle('v3m', phone.matches);
    if (!phone.matches) { parts.forEach(reset); return; }
    /* A part plays once its top is clear of the lowest fifth of the screen, or, for a figure in WHOLE, once
       three fifths of it is on the screen. It resets only when all of it is well outside the screen. */
    enter = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) play(e.target); });
    }, { rootMargin: '0px 0px -22% 0px' });
    whole = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.intersectionRatio >= 0.6) play(e.target); });
    }, { threshold: 0.6 });
    leave = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (!e.isIntersecting) reset(e.target); });
    }, { rootMargin: '15% 0px 15% 0px' });
    parts.forEach(function (part) { (part.matches(WHOLE) ? whole : enter).observe(part); leave.observe(part); });
  }

  if (phone.addEventListener) phone.addEventListener('change', watch); else phone.addListener(watch);
  watch();
})();
