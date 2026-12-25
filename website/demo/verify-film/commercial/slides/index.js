/* Every AI control: the Akka Verify commercial as a deck. Loaded with plain script tags (no modules), so the deck
   runs from file://. */
window.TALK_ACTS = { film: { name: 'Every AI control' } };
window.TALK_ORDER = ['every-ai-control'];

(function () {
  const base = document.currentScript.src.replace(/index\.js(\?.*)?$/, '');
  window.TALK_ORDER.forEach((id) => {
    const s = document.createElement('script');
    s.src = base + id + '.js';
    s.async = false;
    s.onerror = () => console.error(`slide file slides/${id}.js failed to load`);
    document.head.appendChild(s);
  });
})();
