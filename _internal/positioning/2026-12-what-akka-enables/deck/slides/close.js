/* The close. The offer is the headline, and under it the eight research tiles from the akka.io home page, in two
   columns of four, each a picture with its kind and title beside it, every title on one line. The headline arrives on the first beat and the tiles rise in after it. */
registerSlide({
  id: 'close',
  act: 'close',
  title: 'We can help you modernize any legacy system in under a week',
  transition: 'cross',
  beats: [
    { t: 3.0, say: "We can help you modernize any legacy system in under a week." },
    { t: 6.0, say: "The research behind what I have shown you is published on akka.io. Thank you." },
  ],

  RESEARCH: [
    ['roi', 'Film', 'Akka ROI'],
    ['human-in-the-loop', 'Blog', '14 human-in-the-loop patterns for AI agents'],
    ['cost-of-ai', 'Blog', '15 techniques to lower the cost of AI'],
    ['ported-65', 'Blog', 'We ported 65 OSS projects with AI'],
    ['guides', 'Guides', 'What it takes to run agents in production'],
    ['go-slow', 'Video', 'Go slow to go fast'],
    ['agent-decisions', 'Blog', 'Fast, cheap agent decisions'],
    ['modernize', 'Film', 'Modernizing with Akka Specify'],
  ],

  render(root) {
    const M = Mock;
    root.classList.add('sl-close');
    M.style('sl-close', `
      .sl-close .rl { left: var(--gut); top: 336px; font: 600 20px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-close .tl { display: flex; align-items: center; gap: 28px; }
      .sl-close .tl img { flex: none; width: 216px; height: 108px; object-fit: cover; border-radius: 6px; border: 1px solid rgba(241,241,241,.18); }
      .sl-close .tl div { display: flex; flex-direction: column; gap: 12px; }
      .sl-close .tl i { font: 600 18px/1 var(--sans); font-style: normal; letter-spacing: .12em; text-transform: uppercase; color: var(--yellow); }
      .sl-close .tl b { font: 600 26px/1.15 var(--sans); color: var(--ink); white-space: nowrap; }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['We can help you modernize', '<span class="tk-y">any legacy system in under a week.</span>']);

    /* the research Akka publishes, as on the akka.io home page: eight tiles in two columns of four, a picture with
       its kind and title beside it */
    const TW = 780;
    this.rl = M.mount(root, `<div class="rl">Our research, on akka.io</div>`).root;
    this.tiles = this.RESEARCH.map(([img, kind, title], i) => M.mount(root, `<div class="tl" style="left:${150 + Math.floor(i / 4) * (TW + 60)}px;top:${384 + (i % 4) * 138}px;width:${TW}px">
      <img src="research/${img}.jpg" alt=""><div><i>${kind}</i><b>${title}</b></div></div>`).root);
  },

  at(t) {
    const M = Mock, B = this.beats;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.fade(this.rl, t, B[0].t + 0.3, 0.6);
    this.tiles.forEach((el, i) => M.rise(el, t, B[0].t + 0.5 + i * 0.15, { dy: 10 }));
  },
});
