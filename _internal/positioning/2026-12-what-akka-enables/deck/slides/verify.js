/* Apply AI controls to any system. One picture that sets in whole with the headline and settles: on the left, the
   kinds of control a risk team applies (guardrails, human in the loop, sanitizers, testing gates and evaluations); in
   the middle, Akka Verify; on the right, the AI systems the company runs, one from a vendor and one built with Akka,
   each with one mark per kind of control. Lines run from every control into Akka Verify and from Akka Verify out to
   every system. Under it all, a wide band holds what is captured, in three cells, each with its own picture: the
   conversation as an exchange of messages with the next one being typed, the trace as a waterfall of spans with a
   playhead crossing it, and the evidence as a record whose controls are checked green. A line runs down into the
   band from the controls, from Akka Verify and from the systems. The motion is the flow: points travel every line on
   the live clock, controls into the systems and records down into the band; the playhead and the typing keep moving;
   the marks fill green once, quickly. */
registerSlide({
  id: 'verify',
  act: 'risk',
  title: 'Apply AI controls to any system',
  transition: 'cross',
  /* the picture is set 24 px lower, for even space under the headline and inside the frame */
  SHIFT: 24,
  beats: [
    { t: 5.0, say: "An AI system reaches production only when your risk team can observe, understand and control every decision it makes. Your risk team chooses its controls: guardrails, human-in-the-loop reviews, sanitizers, testing gates and evaluations. Akka Verify injects every control into every system you run, agentic or not, the ones built with Akka and the ones you bought or built elsewhere, and checks each system again whenever it changes. Every conversation is kept in full, every run is traced step by step, and every control that fires records its verdict. That record is the evidence your auditors and regulators ask for. When your risk team adds a control, it reaches every system at once, without a software release, so a new system does not wait for its controls to be built." },
  ],

  CONTROLS: ['Guardrails', 'Human in the loop', 'Sanitizers', 'Testing gates', 'Evaluations'],
  /* [system, tag] */
  SYSTEMS: [['Claims assistant', ''], ['Lending agent', ''], ['Customer service agent', ''], ['Fraud model', 'From a vendor'], ['Policy administration', 'Built with Akka']],
  Y0: 440, P: 58, CX: 150, CW: 330, CH: 46, VX: 770, VW: 240, VH: 96, SX: 1250, MX: 1640, MS: 18, MG: 8, DB: 744, DH: 156,
  /* the band's three cells: [name, line] */
  CAPTURE: [['Conversations', 'Every prompt and every answer.'], ['Traces', 'Every step, model call and tool call of every run.'], ['Evidence', 'Every control that fired, with its verdict.']],

  render(root) {
    const M = Mock, { Y0, P, CX, CW, CH, VX, VW, VH, SX, MX, MS, MG, DB, DH } = this;
    const vy = Y0 + 2 * P;
    root.classList.add('sl-vf');
    M.style('sl-vf', `
      .sl-vf .ov { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
      .sl-vf .ov .ln { fill: none; stroke: rgba(241,241,241,.38); stroke-width: 1.5; }
      .sl-vf .ov .fd { fill: var(--yellow); }
      .sl-vf .ov .fd.w { fill: var(--ink); }
      .sl-vf .lab { font: 600 19px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-vf .ct { left: ${CX}px; width: ${CW}px; height: ${CH}px; box-sizing: border-box; border: 1.5px solid rgba(241,241,241,.7); border-radius: ${CH / 2}px;
        display: flex; align-items: center; padding: 0 24px; font: 600 25px/1 var(--sans); color: var(--ink); white-space: nowrap; background: #000; }
      .sl-vf .vb { left: ${VX}px; top: ${vy - VH / 2}px; width: ${VW}px; height: ${VH}px; box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 10px;
        display: flex; align-items: center; justify-content: center; font: 700 32px/1 var(--sans); letter-spacing: -.02em; color: var(--ink); background: #000; white-space: nowrap; }
      .sl-vf .sy { left: ${SX}px; height: 0; }
      .sl-vf .sy > div { position: absolute; left: 0; top: 0; transform: translateY(-50%); display: flex; flex-direction: column; gap: 5px; white-space: nowrap; }
      .sl-vf .sy b { font: 600 26px/1.05 var(--sans); letter-spacing: -.01em; color: var(--ink); }
      .sl-vf .sy span { font: 500 18px/1 var(--sans); color: var(--soft-grey); }
      .sl-vf .mk { width: ${MS}px; height: ${MS}px; box-sizing: border-box; border: 1.5px solid var(--green); border-radius: 3px; }
      .sl-vf > .st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); }
      .sl-vf .db { left: ${CX}px; top: ${DB}px; width: 1620px; height: ${DH}px; box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 10px; background: #000; }
      .sl-vf .db .dv { position: absolute; top: 26px; bottom: 26px; width: 1px; background: rgba(241,241,241,.22); }
      .sl-vf .db .cl { position: absolute; top: 0; height: 100%; width: 540px; }
      .sl-vf .db .cl svg { position: absolute; left: 34px; top: ${(DH - 4 - 108) / 2}px; overflow: visible; }
      .sl-vf .db .cl div { position: absolute; left: 206px; top: 50%; transform: translateY(-50%); width: 300px; }
      .sl-vf .db .cl b { display: block; font: 700 28px/1 var(--sans); letter-spacing: -.015em; color: var(--ink); margin-bottom: 10px; }
      .sl-vf .db .cl span { display: block; font: 500 21px/1.3 var(--sans); color: var(--ink-2); }
      .sl-vf .db .ol { fill: none; stroke: rgba(241,241,241,.7); stroke-width: 1.5; }
      .sl-vf .db .tx { stroke: rgba(241,241,241,.45); stroke-width: 3; stroke-linecap: round; }
      .sl-vf .db .ym { fill: var(--yellow); }
      .sl-vf .db .tx.k { stroke: rgba(0,0,0,.55); }
      .sl-vf .db .ph { stroke: var(--ink); stroke-width: 1.5; }
      .sl-vf .db .gk { stroke: var(--green); stroke-width: 1.5; }
      .sl-vf .db .ck { fill: none; stroke: #000; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Apply AI controls', '<span class="tk-y">to any system.</span>']);
    this.st = M.mount(root, '<p class="st">Your system reaches production only when every decision can be observed, understood and controlled.</p>').root;

    const ov = root.appendChild(M.html('<svg class="ov" viewBox="0 0 1920 1080" aria-hidden="true"></svg>'));
    const ys = this.CONTROLS.map((_, i) => Y0 + i * P);
    const curve = (x0, y0, x1, y1) => `M${x0} ${y0}C${(x0 + x1) / 2} ${y0},${(x0 + x1) / 2} ${y1},${x1} ${y1}`;
    /* lines in: every control to Akka Verify; lines out: Akka Verify to every system; lines down to the evidence band */
    const mk = (d, white) => {
      const el = M.svg('path', { class: 'ln', d }, ov);
      return { el, len: el.getTotalLength(), white };
    };
    this.paths = [
      ...ys.map((y) => mk(curve(CX + CW, y, VX, vy), false)),
      ...ys.map((y) => mk(curve(VX + VW, vy, SX - 24, y), false)),
      mk(`M${CX + CW / 2} ${ys[4] + CH / 2}V${DB}`, true),
      mk(`M${VX + VW / 2} ${vy + VH / 2}V${DB}`, true),
      mk(`M${SX + 160} ${ys[4] + 30}V${DB}`, true),
    ];
    this.dots = this.paths.map((p) => [0, 1].map(() => M.svg('circle', { class: `fd${p.white ? ' w' : ''}`, r: 4.5 }, ov)));

    this.labs = [
      M.mount(root, `<div class="lab" style="left:${CX}px;top:${Y0 - 62}px">Your controls</div>`).root,
      M.mount(root, `<div class="lab" style="left:${SX}px;top:${Y0 - 62}px">Your systems</div>`).root,
    ];
    this.cts = this.CONTROLS.map((c, i) => M.mount(root, `<div class="ct" style="top:${ys[i] - CH / 2}px">${c}</div>`).root);
    this.vb = M.mount(root, `<div class="vb">Akka Verify</div>`).root;
    this.sys = this.SYSTEMS.map(([n, tag], i) => M.mount(root, `<div class="sy" style="top:${ys[i]}px"><div><b>${n}</b>${tag ? `<span>${tag}</span>` : ''}</div></div>`).root);
    this.marks = this.SYSTEMS.map((_, i) => this.CONTROLS.map((__, k) =>
      M.mount(root, `<div class="mk" style="left:${MX + k * (MS + MG)}px;top:${ys[i] - MS / 2}px"></div>`).root));
    /* the band: a picture for each thing captured */
    const conv = `<svg width="140" height="108" viewBox="0 0 140 108" aria-hidden="true">
      <rect class="ol" x="0" y="2" width="96" height="28" rx="12"/><line class="tx" x1="14" y1="16" x2="74" y2="16"/>
      <rect class="ym" x="40" y="40" width="100" height="28" rx="12"/><line class="tx k" x1="54" y1="54" x2="122" y2="54"/>
      <rect class="ol" x="0" y="78" width="68" height="28" rx="12"/>
      <circle class="ym ty" cx="20" cy="92" r="3.5"/><circle class="ym ty" cx="34" cy="92" r="3.5"/><circle class="ym ty" cx="48" cy="92" r="3.5"/></svg>`;
    const spans = [[0, 140], [6, 52], [16, 30], [60, 72], [70, 44]];
    const trace = `<svg width="140" height="108" viewBox="0 0 140 108" aria-hidden="true">
      ${spans.map(([x, w], k) => `<rect class="ym" x="${x}" y="${2 + k * 21}" width="${w}" height="11" rx="2"/>`).join('')}
      <line class="ph" x1="0" y1="-4" x2="0" y2="104"/></svg>`;
    const evid = `<svg width="140" height="108" viewBox="0 0 140 108" aria-hidden="true">
      <path class="ol" d="M14 1h88l24 24v82H14z"/><path class="ol" d="M102 1v24h24"/>
      ${[30, 56, 82].map((y) => `<rect class="gk" x="28" y="${y - 8}" width="16" height="16" rx="3"/><path class="ck" d="M31.5 ${y}l3.5 3.5 6-7"/><line class="tx" x1="56" y1="${y}" x2="${y === 56 ? 94 : 108}" y2="${y}"/>`).join('')}</svg>`;
    const pics = [conv, trace, evid];
    this.db = M.mount(root, `<div class="db">${this.CAPTURE.map(([n, l], k) =>
      `<div class="cl" style="left:${k * 540}px">${pics[k]}<div><b>${n}</b><span>${l}</span></div></div>`).join('')}
      <div class="dv" style="left:540px"></div><div class="dv" style="left:1080px"></div></div>`).root;
    this.typing = [...this.db.querySelectorAll('.ty')];
    this.ph = this.db.querySelector('.ph');
    this.gk = [...this.db.querySelectorAll('.gk')];
    this.ck = [...this.db.querySelectorAll('.ck')];
  },

  at(t) {
    const M = Mock, live = M.abs(t);
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* the whole picture sets in with the headline */
    [this.st, ...this.labs, ...this.cts, this.vb, ...this.sys, ...this.marks.flat(), this.db].forEach((el) => M.fade(el, t, 0.9, 0.6));
    this.paths.forEach((p) => { p.el.style.opacity = M.ease.css(M.prog(t, 0.9, 0.6)).toFixed(3); });

    /* the flow: points travel every line on the live clock, from the controls through Akka Verify into the systems,
       and down into the evidence band */
    const on = M.prog(t, 1.3, 0.5);
    this.paths.forEach((p, i) => this.dots[i].forEach((c, j) => {
      const f = ((live / 2.2 + j / 2 + i * 0.07) % 1 + 1) % 1;
      const pt = p.el.getPointAtLength(f * p.len);
      c.setAttribute('cx', pt.x.toFixed(1));
      c.setAttribute('cy', pt.y.toFixed(1));
      c.style.opacity = (on * Math.min(1, f / 0.08, (1 - f) / 0.08)).toFixed(3);
    }));

    /* every system's marks fill green once, quickly, as the first controls reach it */
    this.marks.forEach((row, i) => row.forEach((el, k) => {
      el.style.background = `rgba(114,211,91,${M.prog(t, 1.8 + i * 0.08 + k * 0.05, 0.3).toFixed(3)})`;
    }));

    /* the band: the evidence checks fill once; the next message is being typed and the trace playhead keeps crossing */
    this.gk.forEach((el, k) => {
      const f = M.prog(t, 2.0 + k * 0.15, 0.3);
      el.style.fill = `rgba(114,211,91,${f.toFixed(3)})`;
      this.ck[k].style.opacity = f.toFixed(3);
    });
    this.typing.forEach((el, k) => { el.style.opacity = (0.35 + 0.65 * Math.max(0, Math.sin((live * 1.6 - k * 0.22) * Math.PI))).toFixed(3); });
    const x = ((live / 3.2) % 1 + 1) % 1 * 140;
    this.ph.setAttribute('x1', x.toFixed(1)); this.ph.setAttribute('x2', x.toFixed(1));
    this.ph.style.opacity = on.toFixed(3);
  },
});
