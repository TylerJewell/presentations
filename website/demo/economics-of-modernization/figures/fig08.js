/* Figure 7: a capability locked in a legacy system becomes a service any application or agent can call. The legacy
   system is a closed block with its capabilities inside. The capabilities lift out into services on the Akka
   runtime, each with its endpoints and an events output, and callers connect from the right; one capability serves
   three callers at once. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'A capability locked in a legacy system becomes a service any application or agent can call.');
  const L = fr.layer;
  window.DURATION = 14;

  const CAPS = ['Commission calculation', 'Eligibility rules', 'Policy history', 'Payments'];
  const LG = { x: 150, y: 330, w: 400, h: 480 };
  const legacy = F.block(L, { ...LG, label: 'Legacy system' });
  const SV = { x: 700, w: 470, h: 112 }, SY = [320, 455, 590, 725];
  const fromY = (i) => LG.y + 120 + i * 90;

  // Each capability: its label moves from inside the legacy block to the top of its service box.
  const caps = CAPS.map((c, i) => {
    const t = F.label(L, { x: 0, y: 0, text: c, size: 25, weight: 600, colour: C.INK3 });
    const box = FX.rect(L, { x: SV.x, y: SY[i], width: SV.w, height: SV.h, rx: 10, fill: 'none', stroke: C.Y, 'stroke-width': 1.75, pathLength: 1, 'stroke-dasharray': 1 });
    const chips = ['HTTP', 'gRPC', 'MCP'].map((p, j) => {
      const g = FX.el(L, 'g', {});
      FX.el(g, 'rect', { x: SV.x + 22 + j * 92, y: SY[i] + 62, width: 80, height: 32, rx: 6, fill: 'none', stroke: C.INK2, 'stroke-width': 1.5 });
      const tx = FX.el(g, 'text', { x: SV.x + 62 + j * 92, y: SY[i] + 84, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: C.INK });
      tx.textContent = p;
      return g;
    });
    const ev = FX.el(L, 'g', {});
    FX.el(ev, 'rect', { x: SV.x + 320, y: SY[i] + 62, width: 96, height: 32, rx: 6, fill: 'none', stroke: C.INK2, 'stroke-width': 1.5, 'stroke-dasharray': '6 5' });
    const evT = FX.el(ev, 'text', { x: SV.x + 368, y: SY[i] + 84, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: C.INK2 });
    evT.textContent = 'Events';
    return { t, box, chips, ev, i };
  });

  // The runtime the services stand on.
  const band = FX.path(L, { d: `M${SV.x} 880H${SV.x + SV.w}`, stroke: C.Y, 'stroke-width': 2.5, pathLength: 1, 'stroke-dasharray': 1 });
  const bandT = F.label(L, { x: SV.x, y: 920, text: 'The Akka runtime', caps: true, size: 19, weight: 600, colour: C.Y });

  // Callers on the right and what each calls.
  const CALLERS = [['New application', [0, 1]], ['AI agent', [0, 2]], ['Analytics', [2]], ['Partner system', [0, 3]]];
  const CX = 1450, CW = 320, CY = [330, 470, 610, 750];
  const callers = CALLERS.map(([n, to], k) => ({
    b: F.block(L, { x: CX, y: CY[k], w: CW, h: 80, label: n, size: 19 }),
    links: to.map((s, j) => F.rail(L, { d: `M${CX} ${CY[k] + 40}C${CX - 140} ${CY[k] + 40} ${SV.x + SV.w + 140} ${SY[s] + 40} ${SV.x + SV.w} ${SY[s] + 40}`,
      dots: 1, speed: 0.45, dot: 5, phase: (k + j) * 0.21 })),
  }));
  const one = F.label(L, { x: SV.x + SV.w + 26, y: SY[0] - 18, text: 'One rule, every caller', size: 26, weight: 700, colour: C.Y });
  one.t.classList.add('halo');
  const fn = FX.note(fr.el, 'Capabilities and callers are drawn as examples.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    const lift = (i) => M.p(t, 3.2 + 0.5 * i, 1.4, 'inOutCubic');
    legacy.set(M.prog(t, 0.8, 1.0));
    legacy.g.style.opacity = (1 - 0.65 * M.prog(t, 5.2, 0.8)).toFixed(3);
    caps.forEach((c) => {
      const k = lift(c.i);
      c.t.t.setAttribute('x', M.lerp(LG.x + 26, SV.x + 22, k).toFixed(1));
      c.t.t.setAttribute('y', M.lerp(fromY(c.i), SY[c.i] + 40, k).toFixed(1));
      c.t.t.setAttribute('fill', k > 0.5 ? C.Y : C.INK3);
      c.t.set(M.prog(t, 1.4 + 0.2 * c.i, 0.5));
      F.drawn(c.box, M.prog(t, 3.6 + 0.5 * c.i, 1.0));
      c.chips.forEach((g, j) => F.show(g, M.prog(t, 4.4 + 0.5 * c.i + 0.12 * j, 0.4)));
      F.show(c.ev, M.prog(t, 4.8 + 0.5 * c.i, 0.4));
    });
    F.drawn(band, M.prog(t, 5.6, 1.2));
    bandT.set(M.prog(t, 5.8, 0.5));
    callers.forEach((c, k) => {
      c.b.set(M.prog(t, 7.4 + 0.4 * k, 0.8));
      c.links.forEach((r) => r.set(M.prog(t, 8.0 + 0.4 * k, 0.9), t));
    });
    one.set(M.prog(t, 10.4, 0.6));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
