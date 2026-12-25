/* Figure 18: the original system is the answer key for every build. The Akka Specify commands panel gathers the
   commands of the recorded rebuild. The console shows the findings, each with its evidence; the decisions the
   owner signed; and the readiness check against the exit conditions, each under a lens. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'The original system is the answer key for every build.');
  window.DURATION = 14;

  const SHOTS = [
    { src: 'findings.jpg', region: [600, 260, 2000, 600], note: 'Each finding records its source and its status', at: 1.2 },
    { src: 'decisions.jpg', region: [600, 690, 1980, 540], note: 'Each conflict is a decision the owner signed', at: 5.4 },
    { src: 'conform1.jpg', region: [560, 440, 2100, 260], note: 'The readiness check against 31 exit conditions', at: 9.6 },
  ].map((s) => ({ ...s,
    sc: FX.screen(fr.el, { src: s.src, x: 150, y: 300, w: 1180 }),
    ln: FX.lens(fr.el, { src: s.src, region: s.region, x: 150, y: 300 + 664 - (1180 * s.region[3]) / s.region[2] - 20, w: 1180 }),
    tx: FX.txt(fr.el, { x: 150, y: 300 - 0, w: 1180, size: 0, html: '' }),
  }));
  const cap = FX.txt(fr.el, { x: 150, y: 990, w: 1180, size: 26, html: '' });

  const cmd = FX.commands(fr.el, { x: 1390, y: 300, w: 380, entries: [
    { cmd: '/akka:specify', sum: '113 findings, each with its evidence' },
    { cmd: '/akka:plan', sum: '7 conflicts, 6 decided by the owner' },
    { cmd: '/akka:tasks', sum: '62 tasks in 10 phases' },
    { cmd: '/akka:inspect', sum: '23 cases sent to both systems' },
    { cmd: '/akka:conform', sum: '31 conditions: 18 met, 4 failed' },
  ] });

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    cmd.set(M.prog(t, 0.8, 0.6), 5 * M.prog(t, 1.4, 11.0));
    let note = '';
    SHOTS.forEach((s, i) => {
      const next = SHOTS[i + 1];
      const a = M.prog(t, s.at - 0.4, 0.7) * (next ? 1 - M.prog(t, next.at - 0.5, 0.6) : 1);
      s.sc.set(a, s.region, M.prog(t, s.at + 0.4, 0.5) * a);
      s.ln.set(M.prog(t, s.at + 1.0, 0.6) * a);
      if (a > 0.5) note = s.note;
    });
    cap.set(M.prog(t, 2.2, 0.5), note);
  };
})();
