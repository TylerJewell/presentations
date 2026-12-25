/* Stage fit and playback for the slide 16 concepts.
   Every concept is a pure function draw(t) of the time in seconds, so any moment can be rendered on its own:
   ?t=3.2 renders that moment and stops, ?t=end renders the settled frame. Without ?t the slide plays once and
   a click plays it again. */
const fit = () => document.documentElement.style.setProperty('--k', Math.min(innerWidth / 1920, innerHeight / 1080));
addEventListener('resize', fit); fit();

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const clamp = (x) => Math.min(1, Math.max(0, x));
const out = (p) => 1 - Math.pow(1 - p, 3);
const inout = (p) => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
/* progress 0..1 of a step that starts at `start` seconds and lasts `dur` */
const at = (t, start, dur) => clamp((t - start) / dur);
const money = (n) => '$' + Math.round(n).toLocaleString('en-US');

/* an element fades in while it rises `dy` pixels into place */
function rise(el, p, dy = 18) {
  const e = out(p);
  el.style.opacity = e;
  el.style.transform = `translateY(${(1 - e) * dy}px)`;
}
/* a cost cell counts from $0 to its data-v */
function tick(el, p) { el.textContent = money(+el.dataset.v * out(p)); }

function play(length, draw) {
  const q = new URLSearchParams(location.search);
  if (q.has('t')) {
    draw(q.get('t') === 'end' ? length : +q.get('t'));
    if (q.has('measure')) document.fonts.ready.then(measure);
    return;
  }
  let start, raf;
  const frame = (now) => {
    start ??= now;
    const t = (now - start) / 1000;
    draw(Math.min(t, length));
    if (t < length) raf = requestAnimationFrame(frame);
  };
  draw(0);
  raf = requestAnimationFrame(frame);
  addEventListener('click', () => { cancelAnimationFrame(raf); start = undefined; draw(0); raf = requestAnimationFrame(frame); });
}

/* ?measure writes every text box of the settled frame, in stage pixels, into the document for the render script. */
function measure() {
  const stage = $('.stage'), s = stage.getBoundingClientRect(), k = s.width / 1920;
  const boxes = $$('.stage [data-m]').map((el) => {
    const r = el.getBoundingClientRect();
    return { m: el.dataset.m, x: Math.round((r.left - s.left) / k), y: Math.round((r.top - s.top) / k),
      r: Math.round((r.right - s.left) / k), b: Math.round((r.bottom - s.top) / k), size: getComputedStyle(el).fontSize };
  });
  const pre = document.createElement('pre');
  pre.id = 'measure';
  pre.textContent = JSON.stringify({ inner: [innerWidth, innerHeight], boxes });
  document.body.append(pre);
}
