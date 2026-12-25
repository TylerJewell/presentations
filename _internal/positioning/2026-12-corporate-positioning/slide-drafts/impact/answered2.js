/* Answered2. The road of p2 again, with Akka Specify under every stage and what it does about each constraint. The
   road is IX.cables in ix.js, the one file this slide needs beside it.

   On the first beat the slide sets in as the picture p2 builds: seven stages in series, held by the four
   constraints, with the production line at the far end. On the second beat a bracket draws under the seven stage
   names and the words Akka Specify rise under it. Every cable then lets go at once and draws back to its anchor,
   the constraints' names turn grey, one short line rises under each name, and the stages slide forward, shorten
   and turn yellow, as on p2.

   The road's near edge is higher than on p2, so the stage names, the bracket and its label end at y = 860. The
   three anchors at the right stand closer to the road than on p2, so each line fits on one row inside the gutter.
   The word Production cannot glide down beside the road past those lines, so it fades at the far end as its line
   leaves and returns beside the line at the near edge.

   The headline is settled. The subtitle, the four lines and both talk tracks are drafts. */
(function () {
  const M = window.Mock, X = window.IX, { span, sm } = X;

  /* (draft) */
  const TEXT = { H1: 'Akka automates every stage', H2: 'of IT solutions delivery.', SUB: '' };

  const NEAR = 760;            /* the y of the road's near edge */
  const COLX = 1307;           /* the anchors at the right; their text then starts under the P of Production in the final frame */

  /* Each constraint, its anchor and what its cables hold, as on p2, and `how`, the line under its name (draft). */
  const FORCES = [
    { name: 'Funding cycles', at: [COLX, 639], stages: [1], how: 'A token budget per idea' },
    { name: 'Scarce experts', at: [COLX, 545], stages: [2, 3], how: 'AI captures how systems work' },
    { name: 'Hand-offs', left: true, at: [0, 464], joins: [0, 1, 2, 3, 4, 5], how: 'One pass through every stage' },
    { name: 'Gated reviews', at: [COLX, 451], stages: [5, 6], how: 'Built to your policies' },
  ];
  const R = X.cables(FORCES, NEAR), N = R.N;
  const T1 = 3.2;              /* the bracket starts to draw */
  const T2 = 4.6;              /* every cable lets go */

  /* how far stage k has slid forward at time t; the cables have let go before the first stage moves */
  const slid = (k, t) => { const s = T2 + 1.0 + 0.2 * k; return sm(span(t, s, s + 3.8 + 0.2 * k)); };
  const END = T2 + 1.0 + 0.4 * (N - 1) + 3.8;      /* the last stage comes to rest */

  /* A black edge 4 px wide around every letter that stands on the plain, so no dot or line of the plain touches a
     letter. */
  const HALO = [[4, 0], [-4, 0], [0, 4], [0, -4], [3, 3], [-3, 3], [3, -3], [-3, -3]].map(([x, y]) => `${x}px ${y}px 0 #000`).join(', ');

  registerSlide({
    id: 'answered2', act: 'close', title: 'Akka automates every stage of IT solutions delivery', transition: 'cross',
    beats: [
      { t: 2.6, say: "Draft. Earlier I showed IT solutions delivery as seven stages in series, held by funding cycles, scarce experts, hand-offs and gated reviews." },
      { t: END + 0.8, say: "Draft. Akka Specify automates every stage of IT solutions delivery, from plan to release. A system makes one pass through every stage, which removes the hand-offs between stages. Akka Optimize gives each idea a token budget, so an idea can start between funding cycles. AI captures how your systems work, so the build no longer depends on a few experts. Every system is built to your policies, and Akka Verify applies AI controls to any system. Every stage shortens, and the stages run at the same time. Release still takes the longest, because data migration and cutover keep calendar time." },
    ],

    render(root) {
      this.cv = X.canvas(root);
      X.head(this, root, 'sl-an2', 1340, TEXT);
      R.mount(this, root);

      /* A constraint's line starts under the first letter of its name and is set in the names' type, smaller.
         The bracket runs under the stage names from the left edge of the first lane to the right edge of the
         last, and its label is set like a stage name. */
      M.style('an2-css', `
        .sl-an2 .how { font: 600 26px/1 var(--sans); letter-spacing: -.015em; color: var(--yellow); }
        .sl-an2 .an, .sl-an2 .how, .sl-an2 .pr { text-shadow: ${HALO}; }
        .sl-an2 .sp { height: 7px; border: 2px solid var(--yellow); border-top: 0; }
        .sl-an2 .by { text-align: center; font: 600 30px/1 var(--sans); letter-spacing: -.01em; color: var(--yellow); }
      `);
      this.how = FORCES.map((f, j) => M.mount(root, `<div class="ix-a how" style="left:${this.an[j].style.left};top:${f.at[1] + 21}px">${f.how}</div>`).root);
      const x0 = parseFloat(this.ln[0].style.left), x1 = parseFloat(this.ln[N - 1].style.left) + parseFloat(this.ln[N - 1].style.width);
      this.sp = M.mount(root, `<div class="ix-a sp" style="left:${x0}px;top:${NEAR + 54}px;width:${x1 - x0}px"></div>`).root;
      this.by = M.mount(root, `<div class="ix-a by" style="left:${x0}px;top:${NEAR + 67}px;width:${x1 - x0}px">Akka Specify</div>`).root;
    },

    at(t) {
      X.headAt(this, t);
      /* the picture sets in whole with the headline */
      const show = M.fade(this.cv.ctx.canvas, t, 0.9, 0.6);
      R.CABLES.forEach((cb) => { cb.on = 1; cb.rel = sm(span(t, T2, T2 + 0.9)); });
      const come = sm(span(t, T2 + 2.0, END + 0.2));
      R.draw(this, {
        reach: 1.9, line: 1, head: N,
        E: Array.from({ length: N }, (_, k) => slid(k, t)),
        was: Array.from({ length: N }, (_, k) => slid(k, t - 0.7)),
        up: FORCES.map(() => 1),
        drawn: 1, come,
      });
      [...this.ln, ...this.an].forEach((el) => { el.style.opacity = show; });
      /* the word Production stands at the far end until its line leaves, and at the near edge once the line is
         there */
      R.label(this, come < 0.5 ? 0 : 1);
      this.pr.style.opacity = show * (come < 0.5 ? 1 - span(come, 0, 0.06) : span(come, 0.94, 1));

      /* the bracket draws outward from its middle */
      const cut = 50 * (1 - M.ease.inOutCubic(span(t, T1, T1 + 0.9)));
      this.sp.style.clipPath = `inset(0 ${cut}% 0 ${cut}%)`;
      M.rise(this.by, t, T1 + 0.4, { dy: 10 });
      this.how.forEach((el) => M.rise(el, t, T2 + 0.3, { dy: 8 }));
    },
  });
})();
