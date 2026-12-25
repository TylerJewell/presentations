/* Figure 19: two conflicting writes to one account apply in order. Two writes arrive for the same account at the
   same moment. They queue at the account's entity and apply one after the other, and the entity's state is
   replicated to a second region on the runtime. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Two conflicting writes to one account apply in order.');
  const L = fr.layer;
  window.DURATION = 13;

  const W1 = F.block(L, { x: 150, y: 330, w: 380, h: 110, label: 'Write: debit $200' });
  const W2 = F.block(L, { x: 150, y: 530, w: 380, h: 110, label: 'Write: credit $50' });
  const ent = F.akkaSystem(L, { x: 860, y: 340, w: 460, h: 290, label: 'Account 1042', colour: C.Y, nodes: [['entity', 230, 150]], edges: [], size: 64 });
  const bal = F.label(L, { x: 1090, y: 600, text: '', size: 34, weight: 700, colour: C.INK, anchor: 'middle' });
  const r1 = F.rail(L, { d: 'M530 385C700 385 700 470 860 470', dots: 0 }), r2 = F.rail(L, { d: 'M530 585C700 585 700 500 860 500', dots: 0 });
  const d1 = FX.el(L, 'circle', { r: 9, fill: C.INK }), d2 = FX.el(L, 'circle', { r: 9, fill: C.INK });
  const log = ['Debit $200 applied', 'Credit $50 applied'].map((s, i) => F.label(L, { x: 1380, y: 420 + i * 60, text: s, size: 28, weight: 600, colour: C.INK }));

  // The runtime band and the replica in a second region.
  const band = FX.path(L, { d: 'M150 760H1770', stroke: C.Y, 'stroke-width': 2.5, pathLength: 1, 'stroke-dasharray': 1 });
  const bandT = F.label(L, { x: 150, y: 736, text: 'The Akka runtime', caps: true, size: 19, weight: 600, colour: C.Y });
  const reg = [['Region 1', 860], ['Region 2', 1380]].map(([n, x]) => F.label(L, { x, y: 830, text: n, caps: true, size: 19, weight: 600, colour: C.INK2 }));
  const rep = F.label(L, { x: 1380, y: 890, text: '', size: 28, weight: 600, colour: C.INK });
  const repR = F.rail(L, { d: 'M1320 590C1355 590 1355 700 1355 815', dots: 0 });
  const fn = FX.note(fr.el, 'An entity processes one message at a time, in order, so the application code holds no lock.');

  const path1 = r1.path, path2 = r2.path, L1 = path1.getTotalLength(), L2 = path2.getTotalLength();
  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    W1.set(M.prog(t, 0.8, 0.8)); W2.set(M.prog(t, 0.8, 0.8));
    ent.set(M.p(t, 1.2, 1.2));
    r1.set(M.prog(t, 2.0, 0.6), t); r2.set(M.prog(t, 2.0, 0.6), t);
    // Both writes leave at once; the first is applied, the second waits at the entity, then is applied.
    const go = M.p(t, 3.0, 1.4, 'inOutCubic');
    const p1 = path1.getPointAtLength(L1 * go), p2 = path2.getPointAtLength(L2 * Math.min(go, 0.86));
    d1.setAttribute('cx', p1.x); d1.setAttribute('cy', p1.y); d2.setAttribute('cx', p2.x); d2.setAttribute('cy', p2.y);
    const apply1 = t > 4.6, apply2 = t > 6.4;
    F.show(d1, M.prog(t, 3.0, 0.2) * (apply1 ? 0 : 1));
    F.show(d2, M.prog(t, 3.0, 0.2) * (apply2 ? 0 : 1));
    if (t > 5.6 && !apply2) { const p = path2.getPointAtLength(L2 * M.lerp(0.86, 1, M.prog(t, 5.6, 0.8))); d2.setAttribute('cx', p.x); d2.setAttribute('cy', p.y); }
    bal.t.textContent = apply2 ? 'Balance $850' : apply1 ? 'Balance $800' : 'Balance $1,000';
    bal.set(M.prog(t, 2.4, 0.5));
    log[0].set(apply1 ? 1 : 0, 8); log[1].set(apply2 ? 1 : 0, 8);
    F.drawn(band, M.prog(t, 7.4, 1.2));
    bandT.set(M.prog(t, 7.6, 0.5));
    reg.forEach((r, i) => r.set(M.prog(t, 8.0 + 0.3 * i, 0.5)));
    repR.set(M.prog(t, 8.6, 0.8), t);
    rep.t.textContent = 'Replica: balance $850';
    rep.set(M.prog(t, 9.6, 0.6), 8);
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
