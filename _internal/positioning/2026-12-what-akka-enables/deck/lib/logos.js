/* Customer and partner logos, single-colour #F1F1F1 SVGs in logos/. Logos.img(name, h) returns an <img> whose height
   is h scaled by the logo's optical factor, so wordmarks of different shapes read at the same weight. Logos.of(name)
   gives the file for a display name, or null where the name is shown as text. */
(function () {
  const L = (window.Logos = {});
  /* display name → [file, optical factor against a plain capital-height wordmark] */
  L.MAP = {
    'Air Canada': ['aircanada', 1.0], 'Capital One': ['capitalone', 1.3], 'CCS Medical': ['ccsmedical', 0.8],
    'Coupang': ['coupang', 0.85], 'Dojo': ['dojo', 0.68], 'John Hancock': ['johnhancock', 1.45], 'Manulife': ['manulife', 0.8],
    'Swiggy': ['swiggy', 0.95], 'Verizon': ['verizon', 0.7],
    'AWS': ['aws', 1.15], 'Microsoft Azure': ['azure', 0.8], 'Google Cloud': ['googlecloud', 0.92],
    'Alibaba Cloud': ['alibabacloud', 0.68], 'T-Systems': ['tsystems', 0.82],
  };
  L.of = (name) => (L.MAP[name] || [null])[0];
  /* customers shown unnamed: a round mark with a glyph for the industry, then the descriptor, set like a wordmark */
  L.PSEUDO = {
    'Global airline': '<path transform="rotate(45 16 16) translate(4 4)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>',
    'Top-5 North American bank': '<path transform="translate(5.5 4.5) scale(.9)" d="M4 10v7h3v-7H4zm6 0v7h3v-7h-3zM2 22h19v-3H2v3zm14-12v7h3v-7h-3zm-4.5-9L2 6v2h19V6l-9.5-5z"/>',
  };
  L.pseudo = (name, h) => `<span class="psl" style="display:inline-flex;align-items:center;gap:${Math.round(h * 0.3)}px;height:${h}px;color:#F1F1F1;font:700 ${Math.round(h * 0.6)}px/1 var(--sans);letter-spacing:-.015em;white-space:nowrap">`
    + `<svg width="${h}" height="${h}" viewBox="0 0 32 32" aria-hidden="true" style="flex:none;display:block"><circle cx="16" cy="16" r="16" fill="#F1F1F1"/><g fill="#000">${L.PSEUDO[name]}</g></svg>`
    + `<span>${name}</span></span>`;
  L.img = (name, h, cls = '') => {
    const [f, k] = L.MAP[name];
    return `<img class="lg ${cls}" src="logos/${f}.svg" alt="${name}" style="height:${Math.round(h * k)}px;width:auto;display:block">`;
  };
})();
