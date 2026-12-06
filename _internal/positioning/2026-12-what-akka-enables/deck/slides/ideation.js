/* Every idea gets its own software factory: the closing picture of the IdeAItion commercial, drawn by the film's own
   plain (website/demo/every-idea/lib/plain.js). Each light bulb on the plain is one idea; the horizon is the Akka
   runtime. On the first beat the plain spreads out from the first idea to the horizon and five ideas take a name;
   a white circle then spreads over the ground and every idea lights white, its code written by AI. On the second
   the runtime draws along the horizon and a yellow line runs from every column of ideas to it, one factory each.
   On the third a yellow circle spreads and every idea turns yellow, in production, and the ideAItion line sets in
   under the headline. The camera holds still. */
registerSlide({
  id: 'ideation',
  act: 'close',
  title: 'Anyone, anywhere can start an idea, and every idea gets its own software factory',
  transition: 'cross',
  beats: [
    { t: 5.0, say: "Put all of this together, and anyone in your company, anywhere, can start an idea, and AI writes its code." },
    { t: 8.6, say: "Every idea gets its own software factory, and every system those factories build runs on the Akka runtime." },
    { t: 12.0, say: "Every idea becomes a system in production. Akka is the platform for enterprise ideAItion." },
  ],

  /* the commercial's wide camera, a little flatter, so the horizon sits under the headline and its subtitle */
  CAM: { dist: 1911.3, elev: 0.17, tz: 1271 },

  render(root) {
    const M = Mock;
    root.classList.add('sl-ia');
    M.style('sl-ia', `
      .sl-ia canvas { position: absolute; }
      .sl-ia .st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); }
      .sl-ia .st .ai { color: var(--yellow); }
      .sl-ia .rt { right: var(--gut); display: flex; gap: 18px; align-items: baseline; font: 600 20px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; }
      .sl-ia .rt b { font-weight: 600; color: var(--yellow); }
      .sl-ia .rt span { color: var(--ink-3); }
    `);
    this.plain = Plain.create(root, -this.CAM.dist * Math.cos(this.CAM.elev));
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Anyone, anywhere can start an idea.', '<span class="tk-y">Every idea gets its own software factory.</span>']);
    this.st = M.mount(root, '<p class="st">Akka is the platform for enterprise ide<span class="ai">AI</span>tion.</p>').root;
    this.rt = M.mount(root, '<div class="rt"><b>Akka runtime</b><span>Since 2009</span></div>').root;
  },

  at(t) {
    const M = Mock, B = this.beats;
    const span = (a, b) => M.clamp((t - a) / (b - a));
    const out3 = M.ease.outCubic;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* the white and yellow circles spread from the first idea; a finished circle leaves every idea it passed lit */
    const wave = (a, b) => (t >= b ? 1e9 : Plain.REACH * Math.pow(span(a, b), 2.6));
    const W1 = B[0].t + 0.3, W2 = B[1].t + 0.3;
    const o = this.plain.draw({
      cam: this.CAM,
      reach: Plain.REACH * Math.pow(out3(span(0.6, 2.6)), 1.6),
      names: [0, 1, 2, 3, 4].map((i) => out3(span(1.4 + 0.2 * i, 2.1 + 0.2 * i))),
      white: wave(2.4, 4.4),
      horizonLine: out3(span(W1, W1 + 1.2)),
      lines: span(W1 + 0.6, W1 + 2.8),
      yellow: wave(W2, W2 + 2.4),
      heroYellow: span(W2, W2 + 0.4),
      shipped: [0, 1, 2, 3, 4].map((i) => span(W2 + 0.6 + 0.2 * i, W2 + 0.9 + 0.2 * i)),
      stationZ: [700, 2500],
      line: 0,
    });
    this.rt.style.top = `${(o.horizon + 16).toFixed(1)}px`;
    M.fade(this.rt, t, W1 + 0.6, 0.6);
    M.rise(this.st, t, W2 + 1.6, { dy: 10 });
  },
});
