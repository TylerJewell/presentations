/* T1. One path from the start to Production, grey work segments separated by hatched waits. Beat 2 shortens each work segment
   in place and the path stays long because the waits keep their length. Beat 3 closes each wait in turn, the segments slide
   together, a dashed outline keeps the old length with the wait names dimmed, and a short grey stepped tail marks migration. */
registerSlide({
  id: 't1', act: 'legacy', title: 'Work and waiting on one path', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. On the path to production, short stretches of work are separated by long waits for experts, capacity, integration, reviews and readiness." },
    { t: 9.0, say: "Draft. AI coding tools alone shorten the work. The waits keep their length, so the path stays long." },
    { t: 13.0, say: "Draft. With Akka each wait closes, the work runs together, and an existing system adds a migration tail." },
  ],
  render(root) {
    TP.render(this, root, { id: 'sl-t1', l1: 'AI with Akka removes the waiting', l2: 'before production.',
      sub: 'AI shortens the work of every phase, and Akka removes the waits for experts, capacity, integration, reviews and production readiness.',
      wb: 230, wa: 100, wt: 125, alx: 1743 });
    const X = CX, Y = TP.Y, SH = TP.SH;
    this.tail = X.add(root, '', `top:${Y + 22}px;height:${SH - 44}px;width:480px;border:2px solid rgba(241,241,241,.34);background-color:rgba(241,241,241,.10);background-image:repeating-linear-gradient(90deg,transparent 0 58px,rgba(241,241,241,.34) 58px 60px);border-radius:6px`);
    this.tl = X.add(root, 'tp-sm', `top:${Y - 44}px`, 'Migration, for an existing system');
  },
  at(t) {
    const M = Mock, X = CX, Y = TP.Y, SH = TP.SH;
    const fl = TP.at(this, t);
    const tx = fl.end + 60, a = M.p(t, X.B2 + 2.6, 1.0, 'inOutCubic');
    X.place(this.tail, tx, Y + 22, 480 * a);
    this.tail.style.opacity = a > 0 ? 1 : 0;
    X.place(this.tl, tx, Y - 44);
    this.tl.style.opacity = M.prog(t, X.B2 + 3.0, 0.4);
  },
});
