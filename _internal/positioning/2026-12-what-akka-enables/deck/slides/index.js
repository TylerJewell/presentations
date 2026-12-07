/* The deck's parts and slide order. Part names appear only in the notes panel, the presenter view and the slide
   strip. Each slide file registers one slide; the file name is the slide id. */
window.TALK_ACTS = {
  opening: { name: 'The opening' },
  legacy: { name: 'Legacy systems' },
  akka: { name: 'What Akka is' },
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

/* The Akka mark sits in the top right corner of every slide; the title slide carries its own. */
(function () {
  const register = window.registerSlide;
  window.registerSlide = function (def) {
    if (def.id !== 'title') {
      const render = def.render;
      def.render = function (root) {
        render.call(this, root);
        root.appendChild(Mock.html(`<div class="dk-mark">${Mock.markSVG(22)}</div>`));
      };
    }
    return register(def);
  };
})();

window.TALK_ORDER = [
  /* the opening */ 'title', 'collapse',
  /* what slows every rollout */ 'challenges',
  /* what Akka is */ 'platform',
  /* Akka Specify: the factory, inside it phase by phase, integration before access, why AI writes less on a known runtime, and conformance testing */ 'factory', 'phases', 'integrate', 'less', 'correctness',
  /* running the systems: the runtime, risk controls, what every idea and system costs, and lowering it */ 'runtime', 'verify', 'spend', 'optimize',
  /* the close: every challenge answered, so a re-platform takes hours and under $10,000 and rebuilding costs
     less than patching; what is left to limit you, every idea, then the offer */ 'answered', 'exposure', 'limits', 'ideation', 'close',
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
