/* Figure 4: agent traffic raises the legacy system's run cost unless capabilities move off it. Agents connect to a
   legacy system one at a time: its run cost grows with the peak load, and each agent is one more client to migrate
   when the system is replaced. An access point in the platform then stands between the agents and the system, and
   as capabilities move to the new system the access point's route moves with them, so the clients keep the same
   address while the legacy run cost shortens. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Agent traffic raises the legacy system’s run cost unless capabilities move off it.');
  const L = fr.layer;
  window.DURATION = 14;

  // Agents on the left, drawn as plain marks: they are the company's agents and clients, not Akka components.
  const AG = [360, 450, 540, 630];
  const agents = AG.map((y) => FX.el(L, 'circle', { cx: 190, cy: y, r: 16, fill: 'none', stroke: C.INK, 'stroke-width': 1.75 }));
  const agT = F.label(L, { x: 160, y: 310, text: 'AI agents', caps: true, size: 19, weight: 600, colour: C.INK2 });

  const LG = { x: 1000, y: 300, w: 400, h: 220 }, NW = { x: 1000, y: 600, w: 400, h: 220 }, AP = { x: 520, y: 435, w: 250, h: 120 };
  const sys = F.block(L, { ...LG, label: 'Legacy system' });
  const CAPS = ['Policy questions', 'Commission calculations', 'Payments'];
  const capEls = CAPS.map((c, i) => F.label(L, { x: LG.x + 26, y: LG.y + 92 + i * 44, text: c, size: 24, colour: C.INK }));
  const nw = F.akkaSystem(L, { ...NW, label: 'New system on Akka', colour: C.Y, nodes: [['endpoint', 320, 180], ['entity', 370, 180]], edges: [[0, 1]], size: 28 });
  const moved = CAPS.map((c, i) => F.label(L, { x: NW.x + 26, y: NW.y + 92 + i * 44, text: c, size: 24, colour: C.Y }));
  const plan = F.rail(L, { d: `M${LG.x + 200} ${LG.y + LG.h}V${NW.y}`, dashed: true, dots: 0 });
  const planT = F.label(L, { x: LG.x + 216, y: (LG.y + LG.h + NW.y) / 2 + 8, text: 'Modernization plan', size: 21, weight: 600, colour: C.INK2 });

  // Beat 1: each agent connects straight to the legacy system, and the count of clients to migrate rises.
  const direct = AG.map((y, i) => F.rail(L, { d: `M206 ${y}C600 ${y} 700 410 ${LG.x} 410`, dots: 2, speed: 0.5, dot: 5, phase: i * 0.25 }));
  const cnt1 = F.label(L, { x: LG.x + LG.w + 40, y: LG.y + 70, text: 'Clients to migrate', size: 26, weight: 600, colour: C.INK });
  const cnt2 = F.label(L, { x: LG.x + LG.w + 40, y: LG.y + 106, text: '', size: 26, weight: 600, colour: C.INK });

  // Beat 2: an access point in the platform; the agents' lines end there, and one route runs on to the system.
  const ap = F.block(L, { ...AP, label: 'Access point', colour: C.INK });
  const apT = F.label(L, { x: AP.x + 22, y: AP.y + 88, text: 'in the platform', size: 22, colour: C.INK2 });
  const toAp = AG.map((y, i) => F.rail(L, { d: `M206 ${y}C380 ${y} 380 495 ${AP.x} 495`, dots: 2, speed: 0.5, dot: 5, phase: i * 0.25 }));
  const routeOld = F.rail(L, { d: `M${AP.x + AP.w} 495C880 495 880 410 ${LG.x} 410`, dots: 2, speed: 0.5, dot: 5 });
  // Beat 3: the route moves to the new system with the capabilities.
  const routeNew = F.rail(L, { d: `M${AP.x + AP.w} 495C880 495 880 710 ${NW.x} 710`, dots: 2, speed: 0.5, dot: 5, dotColour: C.Y, colour: C.Y });
  const same = F.label(L, { x: AP.x, y: AP.y - 26, text: 'Clients keep the same address', size: 26, weight: 600, colour: C.Y });

  // The legacy system's yearly run cost: capacity and licenses grow with the peak load, and people stay.
  const RX = 150, RY = 930;
  const capT = F.label(L, { x: RX, y: RY - 28, text: 'Run cost of the legacy system a year', caps: true, size: 19, weight: 600, colour: C.INK2 });
  const segPeople = F.evidence(FX.rect(L, { x: RX, y: RY, width: 0, height: 36 }), 'estimate');
  const segCap = F.evidence(FX.rect(L, { x: RX, y: RY, width: 0, height: 36 }), 'estimate');
  const pT = F.label(L, { x: RX, y: RY + 66, text: '', size: 21, colour: C.INK3 });
  const fn = FX.note(fr.el, 'IBM’s monthly license charge follows the peak four-hour average of the capacity a system uses.');

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    sys.set(M.prog(t, 0.8, 0.9));
    capEls.forEach((c, i) => c.set(M.prog(t, 1.2 + 0.2 * i, 0.5) * (1 - M.prog(t, 8.8 + 1.0 * i, 0.4))));
    capT.set(M.prog(t, 1.6, 0.6));

    // Beat 1.
    const nAg = Math.min(4, Math.max(0, (t - 2.4) / 0.7));
    const swap = M.p(t, 5.8, 1.0, 'inOutCubic');
    agT.set(M.prog(t, 2.2, 0.5));
    agents.forEach((a, i) => F.show(a, F.c01(nAg - i)));
    direct.forEach((r, i) => { r.set(F.c01((nAg - i) * 1.5), t, F.c01(nAg - i) * (1 - swap)); r.path.style.opacity = (1 - swap).toFixed(3); });
    const clients = Math.floor(nAg + 0.001);
    cnt2.t.textContent = `when it is replaced: ${clients}`;
    cnt1.set(M.prog(t, 2.6, 0.5) * (1 - swap)); cnt2.set(M.prog(t, 2.6, 0.5) * (1 - swap));

    // Beat 2.
    ap.set(M.prog(t, 5.6, 0.8));
    apT.set(M.prog(t, 6.0, 0.5));
    toAp.forEach((r) => { r.set(swap, t, swap); r.path.style.opacity = swap.toFixed(3); });

    // Beat 3: capabilities move one at a time; the route follows the first and the old route ends with the last.
    nw.set(M.prog(t, 7.4, 1.0));
    plan.set(M.prog(t, 8.0, 0.6), t);
    planT.set(M.prog(t, 8.1, 0.5));
    moved.forEach((m, i) => m.set(M.prog(t, 9.0 + 1.0 * i, 0.6), 10));
    const reroute = M.p(t, 9.0, 1.0, 'inOutCubic'), oldEnd = M.prog(t, 11.2, 0.6);
    routeOld.set(swap, t, swap * (1 - oldEnd));
    routeOld.path.style.opacity = (swap * (1 - oldEnd)).toFixed(3);
    routeNew.set(reroute, t, reroute);
    same.set(M.prog(t, 9.6, 0.6), 10);

    // The run cost grows with each agent and shortens as capabilities leave.
    const people = 420, cap = 300 + 240 * F.io(nAg / 4);
    const shrink = M.p(t, 9.0, 3.6, 'inOutCubic');
    const capNow = cap * (1 - 0.72 * shrink), peopleNow = people * (1 - 0.6 * shrink);
    segPeople.setAttribute('width', (peopleNow * M.p(t, 1.8, 0.8)).toFixed(1));
    segCap.setAttribute('x', (RX + peopleNow + 4).toFixed(1));
    segCap.setAttribute('width', (capNow * M.p(t, 2.0, 0.8)).toFixed(1));
    pT.t.textContent = 'People, then capacity and licenses set by the peak load';
    pT.set(M.prog(t, 2.0, 0.5));
    fn.set(M.prog(t, 1.0, 0.8));
  };
})();
