/* What is left to limit innovation and the reduction of technical debt: the ideas a company's people bring and its token
   budget. The slide sets the stage for the next one on the same plain (website/demo/every-idea/lib/plain.js), seen
   by the same camera: the plain spreads out from the first idea to the horizon and five ideas take a name, every
   idea still unlit. It ends on the frame the ideation slide opens on, so the dissolve between them changes only the
   words. */
registerSlide({
  id: 'limits',
  act: 'close',
  title: 'Token budget and ideas are your only limits to innovation',
  transition: 'cross',
  beats: [
    { t: 5.0, say: "So consider where this goes. If every idea gets its own software factory, and each factory keeps getting faster and cheaper at this rate, then what limits your innovation and the technical debt you retire is the ideas your people bring and your token budget. Every new system and every legacy rebuild starts as an idea. Your token budget decides how many of those ideas become systems at once." },
  ],

  /* the ideation slide's camera, so the plain sits in the same place on both slides */
  CAM: { dist: 1911.3, elev: 0.17, tz: 1271 },

  render(root) {
    const M = Mock;
    root.classList.add('sl-lm');
    M.style('sl-lm', `
      .sl-lm canvas { position: absolute; }
      .sl-lm .st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); }
    `);
    this.plain = Plain.create(root, -this.CAM.dist * Math.cos(this.CAM.elev));
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Token budget and ideas are', '<span class="tk-y">your only limits to innovation.</span>']);
    this.st = M.mount(root, '<p class="st">Every idea gets its own factory, and each factory gets faster and cheaper every year.</p>').root;
  },

  at(t) {
    const M = Mock;
    const span = (a, b) => M.clamp((t - a) / (b - a));
    const out3 = M.ease.outCubic;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.fade(this.st, t, 1.2, 0.6);

    /* the plain spreads out from the first idea and the five ideas take their names; nothing is lit yet */
    this.plain.draw({
      cam: this.CAM,
      reach: Plain.REACH * Math.pow(out3(span(0.6, 2.6)), 1.6),
      names: [0, 1, 2, 3, 4].map((i) => out3(span(1.4 + 0.2 * i, 2.1 + 0.2 * i))),
      white: 0, horizonLine: 0, lines: 0, yellow: 0, heroYellow: 0, shipped: [0, 0, 0, 0, 0],
      stationZ: [700, 2500],
      line: 0,
    });
  },
});
