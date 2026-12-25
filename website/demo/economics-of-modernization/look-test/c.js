/* Figure C: the mainframe access overview (storyboard scene 20). The mainframe is one outlined block holding
   its interfaces. Six connectors reach the probe band in order of preference, each probe marked with what it does
   to the system. The cost per interaction rises toward screen interpretation. The probes write the discovery
   record, the record becomes the specification of the new system on the Akka runtime, and the probes then compare
   the two systems. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const fr = F.frame(document.getElementById('stage'), 'Probes reach a mainframe through its existing interfaces, cheapest first.');
  const L = fr.layer;
  window.DURATION = 14;

  const ROWS = [400, 500, 600, 700, 800, 900];
  const PATHS = [
    ['Services', 'Services and middleware', 'passive', 40],
    ['MQ', 'MQ request and reply', 'change', 58],
    ['CICS and IMS', 'CICS and IMS gateways', 'change', 76],
    ['Db2', 'Database reads and change capture', 'read', 92],
    ['JCL jobs', 'Files and batch jobs', 'change', 110],
    ['3270 screens', 'Screen interpretation', 'change', 250],
  ];

  const mf = F.block(L, { x: 150, y: 300, w: 300, h: 670, label: 'Mainframe' });
  const inner = PATHS.map(([name], i) => F.label(L, { x: 176, y: ROWS[i] + 7, text: name, caps: true, size: 19, weight: 600, colour: C.INK2 }));

  const bandT = F.label(L, { x: 880, y: 314, text: 'Probes', caps: true, size: 19, weight: 600 });
  const band = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  Object.entries({ x: 880, y: 340, width: 70, height: 620, rx: 35, fill: 'none', stroke: C.INK3, 'stroke-width': 1.5, pathLength: 1 }).forEach(([k, v]) => band.setAttribute(k, v));
  L.appendChild(band);

  const conns = PATHS.map(([, name], i) => F.rail(L, { d: `M450 ${ROWS[i]}H880`, dots: 2, speed: 0.5, dot: 5, phase: i * 0.37 }));
  const names = PATHS.map(([, name], i) => F.label(L, { x: 476, y: ROWS[i] - 16, text: name, size: 22, weight: 500, colour: C.INK }));
  const marks = PATHS.map(([, , effect], i) => F.probeMark(L, { x: 915, y: ROWS[i], effect }));

  // Cost per interaction: a relative order, drawn as an assumption until each path is measured.
  const screenNote = F.label(L, { x: 476, y: 932, text: 'A model call for each new screen', size: 19, colour: C.INK3 });
  const bars = PATHS.map(([, , , w], i) => {
    const r = F.evidence(document.createElementNS('http://www.w3.org/2000/svg', 'rect'), 'assumption');
    Object.entries({ x: 990, y: ROWS[i] - 9, width: 0, height: 18 }).forEach(([k, v]) => r.setAttribute(k, v));
    L.appendChild(r);
    return { r, w };
  });

  const rec = F.block(L, { x: 1360, y: 300, w: 410, h: 150, label: 'Discovery record' });
  const recT = F.label(L, { x: 1382, y: 412, text: 'Findings, decisions, specification', size: 22 });
  const toRec = F.rail(L, { d: 'M950 352H1360', dots: 3, speed: 0.4, dot: 5 });
  const spec = F.rail(L, { d: 'M1565 450V640', dots: 2, speed: 0.5, dot: 5, dotColour: C.Y, colour: C.Y });
  const specT = F.label(L, { x: 1582, y: 552, text: 'Specification', caps: true, size: 19, weight: 600, colour: C.Y });
  const nw = F.akkaSystem(L, { x: 1360, y: 640, w: 410, h: 320, label: 'New system on Akka', colour: C.Y,
    nodes: [['endpoint', 80, 160], ['workflow', 190, 160], ['entity', 310, 120], ['view', 330, 240], ['consumer', 150, 250]],
    edges: [[0, 1], [1, 2], [2, 3], [4, 1]] });
  const cmp = F.rail(L, { d: 'M950 930H1360', dashed: true, dots: 3, speed: 0.4, dot: 5 });
  const cmpT = F.label(L, { x: 1004, y: 962, text: 'Compare', caps: true, size: 19, weight: 600 });

  // The legend for the probe marks and the cost bars.
  const lg = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  L.appendChild(lg);
  [['passive', 'Passive'], ['read', 'Reads'], ['change', 'Changes a test copy']].reduce((x, [effect, word]) => {
    F.probeMark(lg, { x: x + 9, y: 1032, effect, r: 9 });
    const t = F.label(lg, { x: x + 28, y: 1039, text: word, size: 20 });
    t.t.style.opacity = 1;
    return x + 48 + word.length * 10.5;
  }, 150);
  const lgBar = F.evidence(document.createElementNS('http://www.w3.org/2000/svg', 'rect'), 'assumption');
  Object.entries({ x: 760, y: 1024, width: 40, height: 16 }).forEach(([k, v]) => lgBar.setAttribute(k, v));
  lg.appendChild(lgBar);
  const lgT = F.label(lg, { x: 814, y: 1039, text: 'Cost per interaction, in relative order and not measured', size: 20 });
  lgT.t.style.opacity = 1;

  window.at = function (t) {
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    mf.set(M.prog(t, 0.8, 0.9));
    inner.forEach((l, i) => l.set(M.prog(t, 1.3 + i * 0.15, 0.4)));
    bandT.set(M.prog(t, 2.0, 0.5));
    F.drawn(band, M.prog(t, 2.0, 0.8));
    PATHS.forEach((_, i) => {
      const s = 2.6 + i * 0.7;
      conns[i].set(M.prog(t, s, 0.6), t, t > s + 0.5 ? 1 : 0);
      names[i].set(M.prog(t, s + 0.1, 0.5), 8);
      marks[i].set(M.prog(t, s + 0.45, 0.3));
    });
    screenNote.set(M.prog(t, 6.3, 0.5));
    bars.forEach(({ r, w }, i) => r.setAttribute('width', (w * F.io(M.prog(t, 7.0 + i * 0.25, 0.5))).toFixed(1)));
    rec.set(M.prog(t, 9.0, 0.8));
    recT.set(M.prog(t, 9.4, 0.5));
    toRec.set(M.prog(t, 9.2, 0.6), t, t > 9.6 ? 1 : 0);
    spec.set(M.prog(t, 10.0, 0.5), t, t > 10.4 ? 1 : 0);
    specT.set(M.prog(t, 10.1, 0.5));
    nw.set(M.prog(t, 10.3, 1.2));
    cmp.set(M.prog(t, 11.6, 0.6), t, t > 12.0 ? 1 : 0);
    cmpT.set(M.prog(t, 11.8, 0.5));
    F.show(lg, M.prog(t, 12.0, 0.7));
  };
})();
