/* Akka Specify can start a modernization without full access to the legacy system. On the left, the Akka Specify box: its
   nine stations along a rail, and under them the stand-ins it works from, a dashed chip for each of the original
   system, its code base, its dependencies and its integrations. On the right, behind a dashed boundary marked "Your
   environment" and "No access yet", the real four, dimmed. The work moves along the rail at one steady speed from the
   start, while nothing on the right is reachable. On the second beat access arrives one item at a time: the item
   lights, a line joins it to its chip, the chip turns solid, points travel the line, and a green "Tested" mark says its
   conformance tests have run; the boundary then reads "Access granted". Below, a thin table of four rows. */
registerSlide({
  id: 'integrate',
  act: 'specify',
  title: 'Akka Specify can start a modernization without full access to the legacy system',
  transition: 'cross',
  beats: [
    { t: 3.6, say: "A modernization usually waits for access: to the system itself, its code base, its dependencies and its integrations. Akka Specify starts without it. It mocks every system the new one depends on, so the work begins on the first day." },
    { t: 7.4, say: "As access is granted, Akka Specify connects to the real systems and runs the conformance tests against them. Akka adds its resilience around every connection, and each connection works within the rights that system grants to the user and the environment." },
  ],

  STATIONS: ['Discover', 'Specify', 'Clarify', 'Plan', 'Tasks', 'Implement', 'Review', 'Conform', 'Ship'],
  /* [chip name, chip tag before access, name in your environment] */
  ITEMS: [['Original system', 'Mock', 'The original system'], ['Code base', 'Pending', 'Its code base'],
    ['Dependencies', 'Mock', 'Its dependencies'], ['Integrations', 'Mock', 'Its integrations']],
  BX: 150, BY: 372, BW: 920, BH: 330, CX: 742, CW: 300, CH: 36, RY0: 548, RP: 42, EX: 1140, EW: 630,
  ROWS: [
    ['Mocks', 'Any data or integration dependencies generate mocked interfaces used during development.'],
    ['Conformance', 'Conformance tests run against the real systems once access is granted.'],
    ['Resilience', 'Akka adds its resilience around every connection to an existing system.'],
    ['Access', 'Each connection works within the rights of the user and the environment.'],
  ],
  TOP: 732, PITCH: 60,

  render(root) {
    const M = Mock, { BX, BY, BW, BH, CX, CW, CH, EX, EW } = this;
    root.classList.add('sl-ig');
    M.style('sl-ig', `
      .sl-ig .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-ig .ov .ln { fill: none; stroke: rgba(241,241,241,.55); stroke-width: 1.5; }
      .sl-ig .ov .dt { fill: var(--yellow); }
      .sl-ig .bx { left: ${BX}px; top: ${BY}px; width: ${BW}px; height: ${BH}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 8px; }
      .sl-ig .bx h3 { position: absolute; left: 28px; top: 22px; margin: 0; font: 700 32px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); }
      .sl-ig .rail { left: ${BX + 60}px; width: ${BW - 120}px; height: 1.5px; background: rgba(241,241,241,.35); }
      .sl-ig .fill { left: ${BX + 60}px; height: 2.5px; margin-top: -0.5px; background: var(--yellow); transform-origin: left; }
      .sl-ig .st { width: 0; height: 0; }
      .sl-ig .st i { position: absolute; left: -6px; top: -6px; width: 12px; height: 12px; border-radius: 50%; background: var(--ink-3); }
      .sl-ig .st.on i { background: var(--yellow); }
      .sl-ig .st span { position: absolute; left: 0; top: 20px; transform: translateX(-50%); font: 500 18px/1 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .sl-ig .id { width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: var(--yellow); }
      .sl-ig .ch { left: ${CX}px; width: ${CW}px; height: ${CH}px; box-sizing: border-box; border-radius: 5px; display: flex; align-items: center; justify-content: space-between;
        padding: 0 16px; font: 600 20px/1 var(--sans); white-space: nowrap; background: #000; }
      .sl-ig .ch em { font: 600 13px/1 var(--sans); font-style: normal; letter-spacing: .14em; text-transform: uppercase; }
      .sl-ig .ch.mk { border: 1.5px dashed rgba(241,241,241,.45); color: var(--ink-2); }
      .sl-ig .ch.mk em { color: var(--ink-3); }
      .sl-ig .ch.rl { border: 1.5px solid var(--ink); color: var(--ink); }
      .sl-ig .ch.rl em { color: var(--green); }
      .sl-ig .chl { left: ${CX - 224}px; width: 200px; text-align: right; font: 600 17px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-ig .env { left: ${EX}px; top: ${BY}px; width: ${EW}px; height: ${BH}px; box-sizing: border-box; border: 1.5px dashed rgba(241,241,241,.4); border-radius: 8px; }
      .sl-ig .el { top: ${BY + 24}px; font: 600 17px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; }
      .sl-ig .it { left: ${EX + 34}px; height: 0; }
      .sl-ig .it > div { position: absolute; left: 0; top: 0; transform: translateY(-50%); font: 700 24px/1 var(--sans); letter-spacing: -.01em; white-space: nowrap; }
      .sl-ig .ok { left: ${EX + EW - 150}px; display: flex; align-items: center; gap: 10px; font: 600 16px/1 var(--sans); letter-spacing: .12em; text-transform: uppercase; color: var(--green); }
      .sl-ig .ok i { width: 12px; height: 12px; border-radius: 50%; background: var(--green); }
      .sl-ig .rw { left: 150px; width: 1620px; height: ${this.PITCH}px; }
      .sl-ig .rw .rl2 { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.22); }
      .sl-ig .rw .lb { position: absolute; left: 0; top: 20px; font: 600 19px/1.2 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-ig .rw .tx { position: absolute; left: 340px; top: 14px; margin: 0; font: 500 27px/1.2 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-ig .end { left: 150px; width: 1620px; height: 1px; background: rgba(241,241,241,.22); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka Specify can start a modernization', '<span class="tk-y">without full access to the legacy system.</span>']);

    /* Akka Specify: the stations, and the stand-ins it works from */
    this.ry = BY + 96;
    this.bx = M.mount(root, `<div class="bx"><h3>Akka Specify</h3></div>`).root;
    this.rail = M.mount(root, `<div class="rail" style="top:${this.ry}px"></div>`).root;
    this.span = BW - 120;
    this.fill = M.mount(root, `<div class="fill" style="top:${this.ry}px;width:${this.span}px"></div>`).root;
    this.sx = this.STATIONS.map((_, i) => BX + 60 + (i * this.span) / (this.STATIONS.length - 1));
    this.sts = this.STATIONS.map((n, i) => M.mount(root, `<div class="st" style="left:${this.sx[i]}px;top:${this.ry}px"><i></i><span>${n}</span></div>`).root);
    this.idea = M.mount(root, `<div class="id" style="top:${this.ry}px"></div>`).root;
    this.chl = M.mount(root, `<div class="chl" style="top:${this.RY0 - 8}px">Working from</div>`).root;

    /* your environment, out of reach until access is granted */
    this.env = M.mount(root, `<div class="env"></div>`).root;
    this.envl = M.mount(root, `<div class="el" style="left:${EX + 34}px;color:var(--soft-grey)">Your environment</div>`).root;
    this.lock = M.mount(root, `<div class="el" style="left:${EX + EW - 230}px;width:200px;text-align:right;color:var(--ink-3)">No access yet</div>`).root;
    this.open = M.mount(root, `<div class="el" style="left:${EX + EW - 230}px;width:200px;text-align:right;color:var(--green)">Access granted</div>`).root;

    const ov = root.appendChild(M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    this.items = this.ITEMS.map(([chip, tag, name], k) => {
      const y = this.RY0 + k * this.RP;
      const ln = M.svg('path', { class: 'ln', d: `M${CX + CW} ${y}H${EX + 22}` }, ov);
      return {
        y, ln, len: EX + 22 - (CX + CW),
        dots: [0, 1].map(() => M.svg('circle', { class: 'dt', r: 4.5 }, ov)),
        mk: M.mount(root, `<div class="ch mk" style="top:${y - CH / 2}px">${chip}<em>${tag}</em></div>`).root,
        rl: M.mount(root, `<div class="ch rl" style="top:${y - CH / 2}px">${chip}<em>Connected</em></div>`).root,
        nm: M.mount(root, `<div class="it" style="top:${y}px"><div>${name}</div></div>`).root.firstElementChild,
        ok: M.mount(root, `<div class="ok" style="top:${y - 8}px"><i></i>Tested</div>`).root,
      };
    });

    this.rows = this.ROWS.map(([lb, tx], i) =>
      M.mount(root, `<div class="rw" style="top:${this.TOP + i * this.PITCH}px"><div class="rl2"></div><div class="lb">${lb}</div><p class="tx">${tx}</p></div>`).root);
    this.end = M.mount(root, `<div class="end" style="top:${this.TOP + this.ROWS.length * this.PITCH}px"></div>`).root;
  },

  at(t) {
    const M = Mock, B = this.beats;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* the picture and the table set in with the headline */
    [this.bx, this.rail, ...this.sts, this.chl, this.env, this.envl, this.lock, ...this.rows, this.end].forEach((el) => M.fade(el, t, 0.9, 0.6));
    this.items.forEach((s) => { M.fade(s.mk, t, 0.9, 0.6); M.fade(s.nm.parentElement, t, 0.9, 0.6); });

    /* the work moves along the rail at one steady speed from the start to the end of the second beat, while the
       environment is still out of reach */
    const p = M.prog(t, 1.2, B[1].t - 0.8);
    this.fill.style.transform = `scaleX(${p.toFixed(4)})`;
    this.fill.style.opacity = M.prog(t, 1.2, 0.3).toFixed(3);
    this.idea.style.left = `${this.sx[0] + p * this.span}px`;
    this.idea.style.opacity = (M.prog(t, 1.2, 0.3) * (1 - M.prog(t, B[1].t + 0.4, 0.4))).toFixed(3);
    this.sts.forEach((el, i) => el.classList.toggle('on', p * (this.sx.length - 1) >= i - 0.001 && t >= 1.2));

    /* access arrives one item at a time on the second beat */
    const live = M.abs(t);
    this.items.forEach((s, k) => {
      const g = B[0].t + 0.3 + k * 0.6, r = M.ease.css(M.prog(t, g, 0.5));
      s.nm.style.color = r > 0 ? `rgba(241,241,241,${(0.35 + 0.65 * r).toFixed(3)})` : 'rgba(241,241,241,.35)';
      M.draw(s.ln, t, g, 0.5, 'inOutCubic');
      s.mk.style.opacity = (M.ease.css(M.prog(t, 0.9, 0.6)) * (1 - r)).toFixed(3);
      s.rl.style.opacity = r.toFixed(3);
      M.fade(s.ok, t, g + 0.5, 0.4);
      s.dots.forEach((c, j) => {
        const f = ((live / 1.6 + j / 2 + k * 0.13) % 1 + 1) % 1;
        c.setAttribute('cx', (this.CX + this.CW + f * s.len).toFixed(1));
        c.setAttribute('cy', s.y);
        c.style.opacity = (M.prog(t, g + 0.5, 0.4) * Math.min(1, f / 0.1, (1 - f) / 0.1)).toFixed(3);
      });
    });
    const last = B[0].t + 0.3 + 3 * 0.6 + 0.5;
    this.lock.style.opacity = (M.ease.css(M.prog(t, 0.9, 0.6)) * (1 - M.prog(t, last, 0.4))).toFixed(3);
    M.fade(this.open, t, last, 0.4);
  },
});
