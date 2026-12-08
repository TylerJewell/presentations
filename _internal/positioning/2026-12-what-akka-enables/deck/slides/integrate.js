/* Akka Specify starts building before access is granted. On the left, "Your new system": three services, each an
   outlined box with an API port on top and its own data store beneath, with work travelling between them. On the
   right, the four systems the new one integrates with (core banking, CRM, payments network, data warehouse), each
   the real system behind a dashed boundary marked "Your environment". In front of each real system sits its stub, a
   dashed box with the same interface port. On the first beat the real systems are dim and the boundary reads "Access
   pending"; a connection runs from the new system to each stub's port, requests travel it on the live clock, and a
   green "Tested" mark sets on it. On the second beat access arrives one system at a time: the real system lights, its
   stub steps down off the connection and hangs from it by a dashed line, the connection runs on through the boundary
   to the real system's port, the "Tested" mark empties and refills as the tests rerun, and a green "Real system" mark
   appears beside the system; the boundary then reads "Access granted". Below, a thin table of two rows: resilience and access. */
registerSlide({
  id: 'integrate',
  act: 'specify',
  title: 'Akka Specify starts building before access is granted',
  transition: 'cross',
  beats: [
    { t: 4.2, say: "A new system has to work with the systems around it: core banking, a CRM, a payments network, a data warehouse. Access to them is granted slowly. Akka Specify builds a stub for each one: a stand-in with the same interface that answers as the real system would. The new system is built and tested against the stubs from the first day." },
    { t: 10.8, say: "As access is granted, each connection moves from the stub to the real system through the same interface, and the same tests run against the real system. Akka adds its resilience around every connection, and each connection works within the rights that system grants to the user and the environment." },
  ],

  SYSTEMS: ['Core banking', 'CRM', 'Payments network', 'Data warehouse'],
  /* the picture's band, and one row per system */
  TY: 330, BY: 686, Y0: 408, RP: 74,
  /* the new system's box and the centres of its services */
  NX: 150, NW: 440, SVC: [223, 370, 517], SW: 110, SH: 72, SY: 480,
  /* a stub: its port, its box, and how far it steps down once its system is reachable */
  SPX: 850, SBX: 872, SBW: 130, SBH: 32, STEP: 34,
  /* your environment: the boundary, a real system's port and box, and its mark */
  EX: 1070, EW: 700, RPX: 1120, RBX: 1142, RBW: 308, RBH: 44, MKX: 1486,
  /* where the "Tested" mark sits on a connection */
  TKX: 720,
  ROWS: [
    ['Resilience', 'Akka adds its resilience around every connection.'],
    ['Access', 'Each connection works within the rights of the user and the environment.'],
  ],
  TOP: 742, PITCH: 54,

  render(root) {
    const M = Mock, { TY, BY, Y0, RP, NX, NW, SW, SH, SY, SPX, SBX, SBW, SBH, EX, EW, RPX, RBX, RBW, RBH, MKX, TKX } = this;
    root.classList.add('sl-ig');
    M.style('sl-ig', `
      .sl-ig .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-ig .ov .ln { fill: none; stroke: rgba(241,241,241,.6); stroke-width: 1.5; }
      .sl-ig .ov .ln.d { stroke: rgba(241,241,241,.45); stroke-dasharray: 5 5; }
      .sl-ig .ov .bx { fill: #000; stroke: rgba(241,241,241,.8); stroke-width: 1.5; }
      .sl-ig .ov .pt { fill: #000; stroke: var(--ink); stroke-width: 1.5; }
      .sl-ig .ov .dt { fill: var(--yellow); }
      .sl-ig .nw { left: ${NX}px; top: ${TY}px; width: ${NW}px; height: ${BY - TY}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 8px; }
      .sl-ig .nw h3 { position: absolute; left: 26px; top: 24px; margin: 0; font: 700 28px/1 var(--sans); letter-spacing: -.015em; color: var(--ink); white-space: nowrap; }
      .sl-ig .env { left: ${EX}px; top: ${TY}px; width: ${EW}px; height: ${BY - TY}px; box-sizing: border-box; border: 1.5px dashed rgba(241,241,241,.45); border-radius: 8px; }
      .sl-ig .el { top: ${TY + 20}px; font: 600 20px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; }
      .sl-ig .el.r { left: ${EX + EW - 330}px; width: 300px; text-align: right; }
      .sl-ig .sb { left: ${SBX}px; width: ${SBW}px; height: ${SBH}px; box-sizing: border-box; border: 1.5px dashed rgba(241,241,241,.55); border-radius: 5px; background: #000;
        display: flex; align-items: center; justify-content: center; font: 600 20px/1 var(--sans); letter-spacing: .14em; text-indent: .14em; text-transform: uppercase; color: var(--ink-2); }
      .sl-ig .re { left: ${RBX}px; width: ${RBW}px; height: ${RBH}px; box-sizing: border-box; border: 1.5px solid var(--ink); border-radius: 5px; background: #000;
        display: flex; align-items: center; padding: 0 20px; font: 600 25px/1 var(--sans); letter-spacing: -.01em; color: var(--ink); white-space: nowrap; }
      .sl-ig .ok { display: flex; align-items: center; gap: 10px; font: 600 20px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--green); white-space: nowrap; }
      .sl-ig .ok i { width: 12px; height: 12px; box-sizing: border-box; border: 1.5px solid var(--green); border-radius: 50%; }
      .sl-ig .ok.tk { left: ${TKX}px; transform: translate(-50%, -50%); padding: 6px 14px; background: #000; }
      .sl-ig .ok.rs { left: ${MKX}px; transform: translateY(-50%); }
      .sl-ig .rw { left: 150px; width: 1620px; height: ${this.PITCH}px; }
      .sl-ig .rw .rl2 { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.22); }
      .sl-ig .rw .lb { position: absolute; left: 0; top: 18px; font: 600 20px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-ig .rw .tx { position: absolute; left: 340px; top: 12px; margin: 0; font: 500 27px/1.2 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-ig .end { left: 150px; width: 1620px; height: 1px; background: rgba(241,241,241,.22); }
    `);
    M.dotGrid(root);
    const top = root.appendChild(M.html('<div class="tk-top"></div>'));
    this.head = Talk.lines(top, ['Akka Specify starts building', '<span class="tk-y">before access is granted.</span>']);
    this.sub = top.appendChild(M.html('<p class="tk-m" style="max-width:1620px">Stubs are used as dependencies until access to real systems is available.</p>'));

    /* the svg lies under the labels, so a request passes behind the "Tested" mark on its connection */
    const ov = root.appendChild(M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    const port = (parent, x, y, dx, dy) => {
      M.svg('path', { class: 'ln', d: `M${x} ${y}l${dx} ${dy}` }, parent);
      return M.svg('circle', { class: 'pt', cx: x, cy: y, r: 7 }, parent);
    };

    /* your new system: three services, each with an API port on top and its own data store */
    this.nw = M.mount(root, '<div class="nw"><h3>Your new system</h3></div>').root;
    this.sys = M.svg('g', {}, ov);
    const my = SY + SH / 2;
    M.svg('path', { class: 'ln', d: `M${this.SVC[0]} ${my}H${this.SVC[2]}` }, this.sys);
    this.work = [0, 1, 2].map(() => M.svg('circle', { class: 'dt', r: 4.5, cy: my }, this.sys));
    this.SVC.forEach((x) => {
      port(this.sys, x, SY - 30, 0, 30);
      M.svg('rect', { class: 'bx', x: x - SW / 2, y: SY, width: SW, height: SH, rx: 6 }, this.sys);
      const cy = SY + SH + 28;
      M.svg('path', { class: 'ln', d: `M${x} ${SY + SH}V${cy}` }, this.sys);
      M.svg('path', { class: 'bx', d: `M${x - 24} ${cy}v30a24 7 0 0 0 48 0v-30` }, this.sys);
      M.svg('ellipse', { class: 'bx', cx: x, cy, rx: 24, ry: 7 }, this.sys);
    });

    /* your environment, behind its boundary */
    this.env = M.mount(root, '<div class="env"></div>').root;
    this.envl = M.mount(root, `<div class="el" style="left:${EX + 30}px;color:var(--soft-grey)">Your environment</div>`).root;
    this.pend = M.mount(root, '<div class="el r" style="color:var(--soft-grey)">Access pending</div>').root;
    this.open = M.mount(root, '<div class="el r" style="color:var(--green)">Access granted</div>').root;

    this.items = this.SYSTEMS.map((name, k) => {
      const y = Y0 + k * RP;
      const ln = M.svg('path', { class: 'ln' }, ov);
      const dots = [0, 1].map(() => M.svg('circle', { class: 'dt', r: 4.5, cy: y }, ov));
      const drop = M.svg('path', { class: 'ln d', d: `M${SPX} ${y}v${this.STEP - 7}` }, ov);
      const sg = M.svg('g', {}, ov), rg = M.svg('g', {}, ov);
      return {
        y, ln, dots, drop, sg, rg,
        sp: port(sg, SPX, y, SBX - SPX, 0),
        rp: port(rg, RPX, y, RBX - RPX, 0),
        sb: M.mount(root, `<div class="sb" style="top:${y - SBH / 2}px">Stub</div>`).root,
        re: M.mount(root, `<div class="re" style="top:${y - RBH / 2}px">${name}</div>`).root,
        tk: M.mount(root, `<div class="ok tk" style="top:${y}px"><i></i>Tested</div>`).root,
        rs: M.mount(root, `<div class="ok rs" style="top:${y}px"><i style="background:var(--green)"></i>Real system</div>`).root,
      };
    });

    this.rows = this.ROWS.map(([lb, tx], i) =>
      M.mount(root, `<div class="rw" style="top:${this.TOP + i * this.PITCH}px"><div class="rl2"></div><div class="lb">${lb}</div><p class="tx">${tx}</p></div>`).root);
    this.end = M.mount(root, `<div class="end" style="top:${this.TOP + this.ROWS.length * this.PITCH}px"></div>`).root;

    /* the picture and the table are laid out from y 330 and set lower as one group, centred in the height left under
       the subtitle */
    const pic = M.html('<div class="mk-world"></div>');
    [...root.children].filter((el) => !el.matches('.tk-top, .mk-dotgrid')).forEach((el) => pic.appendChild(el));
    root.appendChild(pic);
    pic.style.transform = 'translateY(72px)';
  },

  at(t) {
    const M = Mock, B = this.beats, live = M.abs(t), e = (s, d) => M.ease.css(M.prog(t, s, d));
    const x0 = this.NX + this.NW, xs = this.SPX - 7, xr = this.RPX - 7;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
    M.rise(this.sub, t, 1.0, { dy: 12 });

    /* the new system, the boundary and the table set in with the headline; the real systems set in dim */
    const set = e(0.9, 0.6);
    [this.nw, this.env, this.envl, ...this.rows, this.end].forEach((el) => { el.style.opacity = set.toFixed(3); });
    this.sys.style.opacity = set.toFixed(3);
    this.work.forEach((d, j) => {
      const f = ((live / 3.6 + j / 3) % 1 + 1) % 1;
      d.setAttribute('cx', M.lerp(this.SVC[0], this.SVC[2], f).toFixed(1));
    });

    this.items.forEach((s, k) => {
      /* beat 1: the stub appears in front of its system, the connection reaches its port, and the tests pass */
      const a = 1.4 + k * 0.2, stub = e(a, 0.5), c1 = M.ease.inOutCubic(M.prog(t, a + 0.6, 0.5)), ok1 = e(a + 1.2, 0.4);
      /* beat 2: access arrives; the system lights, the stub steps down, the connection runs on, the tests rerun */
      const g = B[0].t + 0.4 + k * 1.1;
      const lit = e(g, 0.5), step = M.ease.inOutCubic(M.prog(t, g + 0.3, 0.5)), c2 = M.ease.inOutCubic(M.prog(t, g + 0.8, 0.5));
      const rerun = e(g + 0.3, 0.3) * (1 - e(g + 1.7, 0.3)), ok2 = e(g + 1.8, 0.4);

      const dim = set * M.lerp(0.32, 1, lit);
      s.re.style.opacity = dim.toFixed(3);
      s.rg.style.opacity = dim.toFixed(3);
      s.rp.style.fill = c2 >= 1 ? 'var(--ink)' : '#000';

      const dy = step * this.STEP;
      s.sb.style.opacity = stub.toFixed(3);
      s.sb.style.transform = `translateY(${dy.toFixed(2)}px)`;
      s.sg.style.opacity = stub.toFixed(3);
      s.sg.setAttribute('transform', `translate(0 ${dy.toFixed(2)})`);
      s.sp.style.fill = c1 >= 1 && step <= 0 ? 'var(--ink)' : '#000';
      s.drop.style.opacity = step.toFixed(3);

      const end = M.lerp(M.lerp(x0, xs, c1), xr, c2);
      s.ln.setAttribute('d', `M${x0} ${s.y}H${end.toFixed(1)}`);
      s.ln.style.opacity = c1 > 0 ? 1 : 0;
      s.dots.forEach((c, j) => {
        const f = ((live / 1.6 + j / 2 + k * 0.13) % 1 + 1) % 1;
        c.setAttribute('cx', M.lerp(x0, end, f).toFixed(1));
        c.style.opacity = (M.prog(t, a + 1.1, 0.3) * Math.min(1, f / 0.1, (1 - f) / 0.1)).toFixed(3);
      });

      s.tk.style.opacity = ok1.toFixed(3);
      s.tk.firstElementChild.style.background = `rgba(114,211,91,${(1 - rerun).toFixed(3)})`;
      s.rs.style.opacity = ok2.toFixed(3);
    });

    const last = B[0].t + 0.4 + 3 * 1.1 + 2.2;
    this.pend.style.opacity = (set * (1 - e(last, 0.4))).toFixed(3);
    M.fade(this.open, t, last, 0.4);
  },
});
