/* What Akka is. The platform draws from the ground up: your cloud, the Akka runtime with the systems running on it,
   the layer the four solutions share, and the four solutions on top. Then each solution lights as it is spoken:
   Akka Specify takes an idea and an existing system in from the left and each becomes a system on the runtime; the
   Akka SDK and the runtime fill the runtime with systems, Akka Verify marks every system as governed, and Akka
   Optimize sends requests out to the models on the right. Last, the band under the platform grows to name the
   environments it runs in: a VPC on four cloud providers, your own Kubernetes, a sovereign cloud and air-gapped.
   Nothing leaves the stage; the final frame is the whole platform inside your environment. The stack and the
   four solutions build in one continuous run on the first beat, each solution easing into yellow as it is spoken;
   the environments come on the second. */
registerSlide({
  id: 'platform',
  act: 'akka',
  title: 'We provide a platform for scaling AI, efficiently',
  transition: 'cross',
  beats: [
    { t: 7.8, say: "Akka is a platform for scaling AI, efficiently. It takes each system from an idea to production, and runs it there. For legacy systems, Akka Specify turns an idea or an existing system into a production-ready system. Every system passes its conformance tests and is built to your risk, identity, security, architecture and privacy policies. Every system it builds is composed from the Akka SDK and runs on the Akka runtime, which keeps it resilient and durable at more than five million transactions a second. For risk, Akka Verify applies any control to any AI system. For cost, Akka Optimize shows the token spend of every factory and every system, and lowers it." },
    { t: 10.2, say: "All of it runs inside your own environment: in your VPC on AWS, Azure, Google Cloud, Alibaba Cloud or T-Systems, or in your own data centre. Where data has to stay in one country, Akka runs as a sovereign cloud. For the most sensitive systems, it runs fully air-gapped, with no connection outside your network." },
  ],

  /* the stack: x from 420 to 1500; solutions on top, the shared layer, the runtime, your cloud */
  X: 420, W: 1080,
  SOL: [
    ['Akka Specify', 'Builds production systems with AI.'],
    ['Akka SDK', '<span class="cp"><i>Agents</i><i>Workflows</i><i>Entities</i><i>Views</i><i>Consumers</i><i>Timed actions</i><i>Endpoints</i></span>'],
    ['Akka Verify', 'Applies any control to any AI system.'],
    ['Akka Optimize', 'Oversees and lowers token spend.'],
  ],
  SHARED: ['One definition of AI', 'One record of evidence', 'One governance model'],
  ENVS: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Alibaba Cloud', 'Your Kubernetes', 'Sovereign cloud', 'Air‑gapped'],
  /* hairline marks for the environments that have no logo, each a system (the yellow square of the runtime band) in
     its boundary: the hub of a helm wheel for Kubernetes; inside a dashed territory border with its network for a
     sovereign cloud; inside a sealed double wall that an outside line stops short of for air-gapped */
  ICONS: {
    'Your Kubernetes': `<circle cx="24" cy="24" r="14"/>${[...Array(7)].map((_, k) => {
      const a = -Math.PI / 2 + k * 2 * Math.PI / 7, c = Math.cos(a), s = Math.sin(a);
      return `<line x1="${24 + 5 * c}" y1="${24 + 5 * s}" x2="${24 + 19 * c}" y2="${24 + 19 * s}"/><circle cx="${24 + 20.5 * c}" cy="${24 + 20.5 * s}" r="1.6"/>`;
    }).join('')}<rect class="sq" x="20.5" y="20.5" width="7" height="7" rx="1"/>`,
    'Sovereign cloud': '<path d="M10 7 L22 4 L31 9 L41 8 L44 20 L39 30 L42 41 L28 44 L19 40 L7 43 L4 30 L8 19 Z" stroke-dasharray="3 3"/><line x1="24" y1="24" x2="14" y2="17"/><line x1="24" y1="24" x2="33" y2="33"/><line x1="24" y1="24" x2="34" y2="15"/><circle cx="14" cy="17" r="2.2"/><circle cx="33" cy="33" r="2.2"/><circle cx="34" cy="15" r="2.2"/><rect class="sq" x="20" y="20" width="8" height="8" rx="1"/>',
    'Air‑gapped': '<line x1="1" y1="24" x2="9" y2="24"/><line x1="9" y1="18" x2="9" y2="30"/><rect x="16" y="8" width="31" height="32" rx="3"/><rect x="20.5" y="12.5" width="22" height="23" rx="1.5"/><rect class="sq" x="27.5" y="20" width="8" height="8" rx="1"/>',
  },
  TILES: 10,

  render(root) {
    const M = Mock, { X, W } = this;
    root.classList.add('sl-pf');
    M.style('sl-pf', `
      .sl-pf .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-pf .ov .bx { fill: #000; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .sl-pf .ov .bx.hot { stroke: var(--yellow); }
      .sl-pf .ov .cl { fill: none; stroke: rgba(241,241,241,.5); stroke-width: 1.5; stroke-dasharray: 6 8; }
      .sl-pf .ov .cn { fill: none; stroke: rgba(241,241,241,.5); stroke-width: 1.5; stroke-dasharray: 5 7; }
      .sl-pf .ov .tl { fill: #000; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .sl-pf .ov .tf { fill: var(--yellow); }
      .sl-pf .ov .gv { fill: var(--cyan); }
      .sl-pf .ov .wk { fill: var(--yellow); }
      .sl-pf .sol { box-sizing: border-box; padding: 22px 24px 0; display: flex; flex-direction: column; gap: 10px; }
      .sl-pf .sol b { font: 700 28px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); transition: color .2s; }
      .sl-pf .sol span { font: 500 21px/1.3 var(--sans); color: var(--ink-2); text-wrap: balance; }
      .sl-pf .sol .cp { display: grid; grid-template-columns: auto auto; justify-content: start; column-gap: 14px; margin-top: -2px; font: 500 17px/1.25 var(--sans); color: var(--ink-2); }
      .sl-pf .sol .cp i { font-style: normal; white-space: nowrap; }
      .sl-pf .sh { display: flex; align-items: center; justify-content: center; text-align: center; font: 500 21px/1.2 var(--sans); color: var(--ink-2); }
      .sl-pf .rt b { display: block; font: 700 28px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .sl-pf .rt span { display: block; margin-top: 10px; font: 500 21px/1.3 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .sl-pf .cloud { font: 600 19px/1 var(--sans); letter-spacing: .16em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-pf .envs { display: flex; align-items: center; justify-content: space-between; }
      .sl-pf .env { display: flex; align-items: center; gap: 12px; font: 600 22px/1.2 var(--sans); color: var(--ink); text-align: center; white-space: nowrap; }
      .sl-pf .env svg { width: 48px; height: 48px; flex: none; fill: none; stroke: var(--ink); stroke-width: 1.6; }
      .sl-pf .env svg .sq { fill: var(--yellow); stroke: none; }
      .sl-pf .side { font: 600 19px/1.2 var(--sans); letter-spacing: .16em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-pf .mdl b { display: block; font: 700 26px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .sl-pf .mdl span { display: block; margin-top: 8px; font: 500 20px/1.3 var(--sans); color: var(--ink-2); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['We provide a platform for', '<span class="tk-y">scaling AI, efficiently.</span>']);

    const ov = M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>');
    root.appendChild(ov);
    const box = (x, y, w, h, cls = 'bx') => M.svg('rect', { class: cls, x: x + 0.75, y: y + 0.75, width: w - 1.5, height: h - 1.5, rx: 10 }, ov);

    /* geometry, top to bottom */
    const G = 20, SW = (W - 3 * G) / 4;
    const L = { sol: [330, 160], sh: [506, 56], rt: [578, 112], cl: [706, 80], clMax: 172 };
    this.L = L; this.SW = SW; this.G = G;

    /* the band spans the stage between the gutters, so the providers' logos are set large enough to read */
    const BX = 150, BW = 1620;
    this.cloud = box(BX, L.cl[0], BW, L.cl[1], 'cl');
    this.cloudLab = M.mount(root, `<div class="cloud" style="left:${BX + 30}px;top:${L.cl[0] + 24}px">Your environment</div>`).root;
    /* the environments it runs in, a row of logos and names inside the band once it grows; Azure's logo is its mark,
       so its name is set beside it */
    const EY = L.cl[0] + 66, EH = 80;
    const row = M.mount(root, `<div class="envs" style="left:${BX + 40}px;top:${EY}px;width:${BW - 80}px;height:${EH}px">${this.ENVS.map((n) =>
      `<div class="env">${this.ICONS[n] ? `<svg viewBox="0 0 48 48" aria-hidden="true">${this.ICONS[n]}</svg><span style="text-align:left">${n.replace(/ (?=\S+$)/, '<br>')}</span>` : !Logos.of(n) ? n.replace(/ (?=\S+$)/, '<br>') : n === 'Microsoft Azure' ? Logos.img(n, 48) + '<span style="text-align:left">Microsoft<br>Azure</span>' : Logos.img(n, 36)}</div>`).join('')}</div>`).root;
    this.envs = [...row.children];

    this.rtBox = box(X, L.rt[0], W, L.rt[1]);
    this.rtTxt = M.mount(root, `<div class="rt" style="left:${X + 24}px;top:${L.rt[0] + 22}px"><b>Akka runtime</b><span>Durable at 5M+ transactions a second.</span></div>`).root;
    /* the systems running on the runtime: a row of squares on the right of the band */
    const TS = 40, TG = 16, tx0 = X + W - 24 - this.TILES * TS - (this.TILES - 1) * TG, ty = L.rt[0] + (L.rt[1] - TS) / 2;
    this.tiles = [...Array(this.TILES)].map((_, i) => {
      const x = tx0 + i * (TS + TG);
      return {
        x, y: ty, s: TS,
        o: M.svg('rect', { class: 'tl', x: x + 0.75, y: ty + 0.75, width: TS - 1.5, height: TS - 1.5, rx: 3 }, ov),
        f: M.svg('rect', { class: 'tf', x, y: ty + TS, width: TS, height: 0, rx: 3 }, ov),
        g: M.svg('circle', { class: 'gv', cx: x + TS - 2, cy: ty + 2, r: 5 }, ov),
      };
    });

    this.shBoxes = this.SHARED.map((s, i) => {
      const w = (W - 2 * G) / 3, x = X + i * (w + G);
      return { el: box(x, L.sh[0], w, L.sh[1]), txt: M.mount(root, `<div class="sh" style="left:${x}px;top:${L.sh[0]}px;width:${w}px;height:${L.sh[1]}px">${s}</div>`).root };
    });

    this.sols = this.SOL.map(([n, s], i) => {
      const x = X + i * (SW + G);
      return { x, el: box(x, L.sol[0], SW, L.sol[1]), card: M.mount(root, `<div class="sol" style="left:${x}px;top:${L.sol[0]}px;width:${SW}px"><b>${n}</b>${s.startsWith('<') ? s : `<span>${s}</span>`}</div>`).root };
    });

    /* Specify's inputs on the left, and the models Optimize routes to on the right */
    const sy = L.sol[0];
    this.inIdea = M.mount(root, `<div class="side" style="left:150px;top:${sy + 18}px;display:flex;align-items:center;gap:12px;color:var(--ink)">${Icons.idea(44)}<span style="color:var(--soft-grey)">Ideas</span></div>`).root;
    this.inSys = M.mount(root, `<div class="side" style="left:150px;top:${sy + 90}px;display:flex;align-items:center;gap:12px;color:var(--ink)">${Icons.system(44)}<span style="color:var(--soft-grey)">Existing<br>systems</span></div>`).root;
    this.cIdea = M.svg('path', { class: 'cn', d: `M300 ${sy + 40}H${X}` }, ov);
    this.cSys = M.svg('path', { class: 'cn', d: `M346 ${sy + 112}H${X}` }, ov);
    const ox = this.sols[3].x + SW, mx = 1560;
    this.mBox = box(mx, sy, 1770 - mx, L.sol[1]);
    this.mdl = M.mount(root, `<div class="mdl" style="left:${mx + 22}px;top:${sy + 22}px;width:${1770 - mx - 44}px"><b>Models</b><span>Frontier models and your own small models.</span></div>`).root;
    this.cMdl = M.svg('path', { class: 'cn', d: `M${ox} ${sy + 80}H${mx}` }, ov);
    this.ox = ox; this.mx = mx;

    this.work = [0, 1, 2, 3].map(() => M.svg('circle', { class: 'wk', r: 6 }, ov));

    /* the picture, centred in the stage height below the headline */
    const pic = M.html('<div class="mk-world"></div>');
    [...root.children].filter((el) => !el.matches('.tk-top, .dk-src, .mk-dotgrid')).forEach((el) => pic.appendChild(el));
    root.appendChild(pic);
    pic.style.transform = 'translateY(60px)';
  },

  at(t) {
    const M = Mock, B = this.beats, { L, SW } = this;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    /* one continuous build on the first beat: the stack, then Akka Specify (S[1]), then the SDK, the runtime, Akka
       Verify and Akka Optimize (S[2]); the environments on the second beat (S[3]) */
    const S = [0, 2.2, 4.2, B[0].t + 0.2];

    /* the platform builds from the ground up */
    M.fade(this.cloud, t, 0.4, 0.8);
    M.march(this.cloud, M.abs(t), 6);
    M.fade(this.cloudLab, t, 0.9, 0.6);
    M.draw(this.rtBox, t, 0.8, 1.0, 'inOutCubic');
    M.rise(this.rtTxt, t, 1.2, { dy: 10 });
    this.tiles.forEach((tl, i) => M.fade(tl.o, t, 1.4 + i * 0.05, 0.4));
    this.shBoxes.forEach((b, i) => { M.draw(b.el, t, 1.4 + i * 0.12, 0.8, 'inOutCubic'); M.fade(b.txt, t, 1.8 + i * 0.12, 0.6); });
    this.sols.forEach((s, i) => { M.draw(s.el, t, 1.9 + i * 0.15, 0.8, 'inOutCubic'); M.rise(s.card, t, 2.2 + i * 0.15, { dy: 10 }); });

    /* the solution being spoken about is drawn in yellow */
    /* the yellow eases in and out over 0.4 s, so the highlight passes from one solution to the next */
    const ramp = (a, b) => M.prog(t, a, 0.4) * (1 - M.prog(t, b, 0.4));
    const heat = [ramp(S[1], S[2]), ramp(S[2], S[3] - 0.2), ramp(S[2] + 0.6, S[3] - 0.2), ramp(S[2] + 1.2, S[3] - 0.2)];
    const col = (k, a0) => `rgba(${Math.round(M.lerp(241, 255, k))},${Math.round(M.lerp(241, 206, k))},${Math.round(M.lerp(241, 74, k))},${M.lerp(a0, 1, k).toFixed(3)})`;
    this.sols.forEach((s, i) => {
      s.el.style.stroke = col(heat[i], 0.55);
      s.card.querySelector('b').style.color = col(heat[i], 1);
    });
    this.rtBox.style.stroke = col(ramp(S[2], S[3] - 0.2), 0.55);

    /* the environments: the band grows under the platform and names each place it runs */
    const grow = M.p(t, S[3] + 0.1, 0.8, 'inOutCubic');
    this.cloud.setAttribute('height', (M.lerp(L.cl[1], L.clMax, grow) - 1.5).toFixed(1));
    this.cloud.style.stroke = col(M.prog(t, S[3], 0.4), 0.5);
    this.envs.forEach((e, i) => M.rise(e, t, S[3] + 0.6 + i * 0.1, { dy: 10, dur: 0.6, fade: 0.5 }));

    /* Akka Specify: an idea and an existing system come in from the left; each becomes a system on the runtime */
    M.rise(this.inIdea, t, S[1] + 0.2, { dy: 8 });
    M.rise(this.inSys, t, S[1] + 0.35, { dy: 8 });
    [this.cIdea, this.cSys].forEach((c, i) => { c.style.opacity = M.ease.css(M.prog(t, S[1] + 0.4 + i * 0.15, 0.5)).toFixed(3); M.march(c, M.abs(t), 14); });
    const sx = this.sols[0].x + SW / 2, sy = L.sol[0] + L.sol[1];
    const path = (t0, a, b, dot, end) => {
      const p1 = M.p(t, t0, 0.8, 'inOutCubic'), p2 = M.p(t, t0 + 0.9, 1.0, 'inOutCubic');
      const [P, Q, p] = p2 > 0 ? [b[0], b[1], p2] : [a[0], a[1], p1];
      dot.setAttribute('cx', M.lerp(P[0], Q[0], p).toFixed(1));
      dot.setAttribute('cy', M.lerp(P[1], Q[1], p).toFixed(1));
      dot.style.opacity = (M.prog(t, t0, 0.15) * (1 - M.prog(t, end, 0.3))).toFixed(3);
    };
    const T0 = this.tiles[0], T1 = this.tiles[1];
    path(S[1] + 0.9, [[245, L.sol[0] + 40], [this.X + 40, L.sol[0] + 40]], [[sx, sy], [T0.x + T0.s / 2, T0.y]], this.work[0], S[1] + 2.75);
    path(S[1] + 1.3, [[290, L.sol[0] + 112], [this.X + 40, L.sol[0] + 112]], [[sx, sy], [T1.x + T1.s / 2, T1.y]], this.work[1], S[1] + 3.15);

    /* the runtime fills: the first two systems from Specify, then the rest as the SDK and the runtime are spoken */
    this.tiles.forEach((tl, i) => {
      const t0 = i === 0 ? S[1] + 2.6 : i === 1 ? S[1] + 3.0 : S[2] + 0.6 + (i - 2) * 0.12;
      const h = tl.s * M.ease.inOutCubic(M.prog(t, t0, 0.5));
      tl.f.setAttribute('y', (tl.y + tl.s - h).toFixed(2));
      tl.f.setAttribute('height', h.toFixed(2));
      /* Akka Verify: every system is marked as governed */
      M.fade(tl.g, t, S[2] + 1.4 + i * 0.05, 0.3);
    });

    /* Akka Optimize: requests go out to the models */
    M.draw(this.mBox, t, S[2] + 1.6, 0.8, 'inOutCubic');
    M.rise(this.mdl, t, S[2] + 1.9, { dy: 8 });
    this.cMdl.style.opacity = M.ease.css(M.prog(t, S[2] + 2.0, 0.5)).toFixed(3);
    M.march(this.cMdl, M.abs(t), 14);
    [this.work[2], this.work[3]].forEach((dot, i) => {
      const t0 = S[2] + 2.2 + i * 0.4, p = M.p(t, t0, 0.8, 'inOutCubic');
      dot.setAttribute('cx', M.lerp(this.ox, this.mx, p).toFixed(1));
      dot.setAttribute('cy', (L.sol[0] + 80).toFixed(1));
      dot.style.opacity = (M.prog(t, t0, 0.15) * (1 - M.prog(t, t0 + 0.8, 0.2))).toFixed(3);
    });
  },
});
