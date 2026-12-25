/* Figure B: the parallel run and the canary (storyboard scene 19). Production requests are mirrored to the
   existing system and to the new system. Users see the existing system's answers while the two systems' answers
   are matched. Then the share of users served by the new system grows, and the existing system becomes a
   recovery copy. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'The replacement serves users only after it gives the same answers as the original.');
  const L = fr.layer;
  window.DURATION = 14;

  const st = F.states(fr.el, ['Parallel run', 'Canary', 'Recovery copy'], 268);

  const src = F.block(L, { x: 150, y: 560, w: 250, h: 120, label: 'Requests' });
  const old = F.block(L, { x: 760, y: 360, w: 380, h: 170, label: 'Existing system' });
  const nw = F.akkaSystem(L, { x: 760, y: 720, w: 380, h: 200, label: 'New system on Akka', colour: C.Y,
    nodes: [['endpoint', 70, 130], ['workflow', 170, 130], ['entity', 270, 100], ['view', 320, 160]],
    edges: [[0, 1], [1, 2], [2, 3]] });
  const users = F.block(L, { x: 1560, y: 560, w: 210, h: 120, label: 'Users' });

  // Requests are mirrored: the same dots leave for both systems at the same instant.
  const inOld = F.rail(L, { d: 'M400 600C580 600 580 445 760 445', dashed: true, dots: 4, speed: 0.45 });
  const inNew = F.rail(L, { d: 'M400 640C580 640 580 820 760 820', dashed: true, dots: 4, speed: 0.45 });
  const outOld = F.rail(L, { d: 'M1140 445C1350 445 1350 600 1560 600', dots: 4, speed: 0.45 });
  const outNew = F.rail(L, { d: 'M1140 820C1350 820 1350 640 1560 640', dots: 4, speed: 0.45, dotColour: C.Y, colour: C.Y });

  // Answers from both systems meet in the match cells between them.
  const mx = F.matches(L, { x: 800, y: 612, n: 10, size: 22, gap: 8 });
  const mLabel = F.label(L, { x: 1110, y: 631, text: 'Answers matched', caps: true, size: 19, weight: 600 });
  const mCount = F.label(L, { x: 1360, y: 632, text: '', size: 24, weight: 700, colour: C.INK });
  const drops = Array.from({ length: 2 }, (_, i) => document.createElementNS('http://www.w3.org/2000/svg', 'circle'));
  drops.forEach((d, i) => { d.setAttribute('r', 5); d.setAttribute('fill', i ? C.Y : C.INK); L.appendChild(d); });

  // The share of users served by the new system.
  const shT = F.label(L, { x: 150, y: 990, text: 'Share of users served by the new system', caps: true, size: 19, weight: 600 });
  const shBox = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  Object.entries({ x: 760, y: 966, width: 1010, height: 30, fill: 'none', stroke: C.INK3, 'stroke-width': 1.5 }).forEach(([k, v]) => shBox.setAttribute(k, v));
  const shFill = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  Object.entries({ x: 762, y: 968, width: 0, height: 26, fill: C.Y }).forEach(([k, v]) => shFill.setAttribute(k, v));
  L.appendChild(shBox); L.appendChild(shFill);
  const shV = F.label(L, { x: 1770, y: 950, text: '0%', size: 24, weight: 700, colour: C.INK, anchor: 'end' });

  const PAR = [3.6, 7.6], CAN = [7.8, 11.0], REC = 11.2;

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    const state = t < CAN[0] ? 0 : t < REC ? M.lerp(0, 1, M.prog(t, CAN[0] - 0.3, 0.6)) + (t >= REC - 0.3 ? M.prog(t, REC - 0.3, 0.6) : 0) : 2;
    st.set(state, M.prog(t, 0.9, 0.6));

    src.set(M.prog(t, 1.4, 0.8));
    old.set(M.prog(t, 1.7, 0.8), t >= REC ? { colour: C.INK3, label: 'Recovery copy' } : {});
    nw.set(M.prog(t, 2.0, 1.2));
    users.set(M.prog(t, 2.3, 0.8));

    const share = M.p(t, CAN[0] + 0.4, CAN[1] - CAN[0] - 0.4, 'inOutCubic');
    inOld.set(M.prog(t, 2.6, 0.8), t, t > 2.8 ? 1 : 0);
    inNew.set(M.prog(t, 2.6, 0.8), t, t > 2.8 ? 1 : 0);
    outOld.set(M.prog(t, 3.0, 0.8), t, (t > 3.2 ? 1 : 0) * (1 - share));
    outOld.path.style.opacity = (1 - 0.75 * share).toFixed(3);
    outNew.set(M.prog(t, CAN[0], 0.8), t, share > 0.02 ? Math.min(1, share * 3) : 0);

    // Matching: a pair of answers drops into the next cell every 0.4 s during the parallel run.
    mx.set(M.prog(t, 3.2, 0.6), Math.min(10, Math.max(0, (t - PAR[0]) / 0.4)));
    mLabel.set(M.prog(t, 3.3, 0.5));
    const done = Math.min(10, Math.max(0, Math.floor((t - PAR[0]) / 0.4)));
    mCount.t.textContent = `${done} of 10`;
    mCount.set(M.prog(t, 3.5, 0.4));
    const k = (t - PAR[0]) / 0.4, i = Math.floor(k), u = k - i;
    const live = t >= PAR[0] && i < 10;
    drops.forEach((d, j) => {
      const cx = mx.cellX(Math.max(0, Math.min(9, i)));
      const y0 = j ? 720 : 530, y1 = 623;
      d.setAttribute('cx', cx.toFixed(1));
      d.setAttribute('cy', M.lerp(y0, y1, F.io(u)).toFixed(1));
      d.style.opacity = live ? (1 - F.c01((u - 0.85) * 7)).toFixed(3) : '0';
    });

    F.show(shT.t, M.prog(t, CAN[0] - 0.2, 0.6));
    F.show(shBox, M.prog(t, CAN[0] - 0.2, 0.6));
    shFill.setAttribute('width', (1006 * share).toFixed(1));
    shV.t.textContent = `${Math.round(100 * share)}%`;
    shV.set(M.prog(t, CAN[0] - 0.2, 0.6));
  };
})();
