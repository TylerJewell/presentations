/* The deck's parts and slide order. Part names appear only in the notes panel, the presenter view and the slide
   strip. Each slide file registers one slide; the file name is the slide id. */
window.TALK_ACTS = {
  opening: { name: 'The opening' },
  akka: { name: 'What Akka is' },
  modern: { name: 'What modernization is' },
  specify: { name: 'Akka Specify' },
  platform: { name: 'The agentic platform' },
  risk: { name: 'Risk and cost' },
  close: { name: 'The close' },
};

/* Each slide plays its beats through on entry, twice as fast as the talk track's beat times;
   index.html?clicks=1 advances one beat per click, and ?speed=N sets another speed. */
window.TALK_PLAY = 'slide';
window.TALK_SPEED = 2;

/* No slide strip along the bottom; the contents are in the notes panel, which Ctrl+Enter opens on the right. */
window.TALK_STRIP = false;

/* The Akka mark sits in the top right corner of every slide; the title slide carries its own. A slide that sets
   SHIFT has everything below its headline and subtitle moved down (or up, when negative) by that many pixels as one
   group, so its picture can be spaced from the headline without redrawing it.

   Every slide after the title starts its motion one second of slide time late, half a second at double speed, so its headline rises
   once the slide before has faded. It plays against its own beat times, because a slide may schedule its parts from them. this.clock
   is the live clock without that delay, for motion that has to carry on through a dissolve. */
(function () {
  const register = window.registerSlide;
  window.registerSlide = function (def) {
    const render = def.render;
    def.render = function (root) {
      render.call(this, root);
      if (def.SHIFT) {
        const pic = Mock.html('<div class="mk-world"></div>');
        [...root.children].filter((el) => !el.matches('.tk-top, .mk-dotgrid, .st')).forEach((el) => pic.appendChild(el));
        root.appendChild(pic);
        pic.style.transform = `translateY(${def.SHIFT}px)`;
      }
      if (def.id !== 'title') root.appendChild(Mock.html(`<div class="dk-mark">${Mock.markSVG(22)}</div>`));
    };
    if (def.id !== 'title') {
      const at = def.at, own = def.beats;
      def.beats = own.map((b) => ({ ...b, t: b.t + 1 }));
      def.at = function (t) { const late = this.beats; this.beats = own; this.clock = Mock.abs(t); at.call(this, Math.max(0, t - 1)); this.beats = late; };
    }
    return register(def);
  };
})();

window.TALK_ORDER = [
  /* the opening */ 'title', 'change', 'collapse',
  /* what an AI platform is, then what Akka is */ 'define', 'platform',
  /* Akka Specify: a factory for each kind of change, one factory, inside it phase by phase, modernization as the example, why AI writes less on a known runtime, and conformance testing */ 'factories', 'factory', 'phases', 'modern', 'less', 'correctness',
  /* running the systems: the runtime, risk controls, and the cost of change */ 'runtime', 'verify', 'cost',
  /* the close: the stages of IT solutions delivery held in series, then every stage automated by Akka Specify, so
     a re-platform takes hours and under $10,000 and rebuilding costs less than patching; what is left to limit
     you, every idea, then the offer */ 'answered2', 'exposure', 'shared', 'limits', 'ideation', 'close',
];

(function () {
  const base = document.currentScript.src.replace(/index\.js(\?.*)?$/, '');
  window.TALK_ORDER.forEach((id) => {
    const s = document.createElement('script');
    s.src = base + id + '.js';
    s.async = false;
    s.onerror = () => console.warn(`slide ${id} is not built yet (${s.src})`);
    document.head.appendChild(s);
  });
})();
