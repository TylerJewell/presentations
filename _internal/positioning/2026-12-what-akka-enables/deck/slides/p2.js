/* P2. Stages held by cables. The road is IX.cables in ix.js, the one file this slide needs beside it, so it can be
   placed in a deck without p1 and p3. This file holds what the four constraints hold, and the timeline.

   The four constraints the subtitle names are anchors beside the road, each with a cable to what it holds:
   Funding cycles to Budget, Scarce experts to Allocate and Build, Gated reviews to Review and Release, all three
   from the right. Hand-offs stands at the left and sends one cable to the link between each pair of consecutive
   stages. The junctions can be reached from the far left and the stages' near corners from the right, so no two
   cables cross.

   On the first beat the stages are built in series and each cable reaches its place as its stage starts. On the
   second beat the cables let go and draw back to their anchors, nearest first, and the stages slide forward,
   shorten and turn yellow, and the production line comes forward with them. The talk track is a draft. */
(function () {
  const M = window.Mock, X = window.IX, { span, sm, lerp } = X;

  /* Each constraint, its anchor on the stage, and what its cables hold: `stages` are stage numbers from 0, and
     `joins` are the links after those stages. */
  const FORCES = [
    { name: 'Funding cycles', at: [1510, 690], stages: [1] },
    { name: 'Scarce experts', at: [1510, 598], stages: [2, 3] },
    { name: 'Hand-offs', left: true, at: [0, 464], joins: [0, 1, 2, 3, 4, 5] },
    { name: 'Gated reviews', at: [1510, 506], stages: [5, 6] },
  ];
  const R = X.cables(FORCES), N = R.N;
  const F0 = 2.0;              /* the constraints appear */
  const S0 = 3.4, SD = 7.0;    /* the stages are built in series from S0 over SD seconds */
  const T2 = 12.6;             /* the cables start to let go */

  /* how far stage k has slid forward at time t; every cable has let go before the stage it holds moves */
  const slid = (k, t) => { const s = T2 + 1.0 + 0.2 * k; return sm(span(t, s, s + 3.8 + 0.2 * k)); };
  const END = T2 + 1.0 + 0.4 * (N - 1) + 3.8;      /* the last stage comes to rest */
  /* the cables let go nearest first */
  [...R.CABLES].sort((a, b) => a.z - b.z).forEach((c, i) => { c.go = T2 + 0.1 * i; });

  registerSlide({
    id: 'p2', act: 'impact', title: 'AI with Akka transforms IT solutions delivery', transition: 'cross',
    beats: [
      { t: 12.0, say: "Draft. Time to production covers every stage of IT solutions delivery: plan, budget, allocate, build, test, review, and release. Each stage starts when the stage before it ends. Funding cycles set when the budget is approved. Scarce experts set when people are allocated, and how fast the build goes. A hand-off moves the work to a new owner at the end of every stage. Gated reviews set when a system passes review, and when it is released." },
      { t: 20.8, say: "Draft. AI with Akka frees IT solutions delivery from those constraints. Every stage shortens, and the stages run at the same time. Release still takes the longest, because data migration and cutover keep calendar time. Your people see and control every decision AI makes." },
    ],

    render(root) {
      this.cv = X.canvas(root);
      X.head(this, root, 'sl-cab', 1340);
      R.mount(this, root);
    },

    at(t) {
      X.headAt(this, t);
      const head = N * span(t, S0, S0 + SD);                /* how many stages are built, in series */
      /* each cable: how far it has reached, and how far it has let go */
      R.CABLES.forEach((cb) => { cb.on = M.ease.inOutCubic(span(head, cb.from, cb.from + 0.6)); cb.rel = sm(span(t, cb.go, cb.go + 0.9)); });
      const drawn = M.ease.outCubic(span(t, S0 + SD, S0 + SD + 0.8)), come = sm(span(t, T2 + 2.0, END + 0.2));
      this.ln.forEach((el, k) => M.rise(el, t, 1.9 + 0.1 * k, { dy: 12, dur: 0.7, fade: 0.5 }));
      R.draw(this, {
        reach: lerp(1, 1.9, M.ease.outCubic(span(t, 0.4, 2.6))),
        line: M.ease.inOutCubic(span(t, 1.2, 2.9)),
        head,
        E: Array.from({ length: N }, (_, k) => slid(k, t)),
        was: Array.from({ length: N }, (_, k) => slid(k, t - 0.7)),
        up: FORCES.map((_, j) => M.ease.outCubic(span(t, F0 + 0.3 * j, F0 + 0.3 * j + 0.9))),
        drawn, come,
      });
      /* the word glides with the right end of its line */
      if (drawn > 0) R.label(this, come);
      M.fade(this.pr, t, S0 + SD + 0.4, 0.6);
    },
  });
})();
