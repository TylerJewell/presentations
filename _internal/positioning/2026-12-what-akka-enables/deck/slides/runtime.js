/* Every system Akka builds is durable, resilient and kept current. One picture that settles: Region A on one cloud
   and, beside it, Region B on another cloud, drawn dashed as the option it is. Each region holds the same field of
   about 180 grey entities (circles, squares, triangles, hexagons, diamonds) in the same places, so each is a mirror
   of the other. The field itself is still. A thin double helix joins the two regions and is at rest between changes.

   On the live clock one entity changes at a time, every EVERY seconds, starting in Region A and Region B in turn: it
   turns yellow and grows, is deleted, turns white, or is added where there was none. A ring pulses outward from it
   and a yellow point leaves it along a faintly drawn route. As the point reaches the helix, the helix turns so that
   its strands move towards the other region at SPIN of the point's pace, and the point rides one strand across,
   up and down its curve and in front of and behind the other strand, lighting it. The helix eases to rest as the point reaches the same entity in the other region, LAG seconds
   after the start, where the same change happens under the same ring. The change and its ring stay on both sides
   for HOLD seconds, so a few matching changes are always in view, and then both sides return to grey together.

   The field and the helix are drawn on one canvas, entirely inside at(t), from the live clock and a hash of each
   entity's index: no state is carried between frames. Below, a thin table of five rows names what the
   infrastructure provides. Everything sets in with the headline. */
registerSlide({
  id: 'runtime',
  act: 'platform',
  title: 'Every system Akka builds is durable, resilient and kept current',
  transition: 'cross',
  /* the picture is set 2 px lower, so the table ends inside the frame */
  SHIFT: 2,
  beats: [
    { t: 4.0, say: "Every system Akka builds runs on the Akka runtime, in your environment. The runtime keeps each system's state through failures and scales with load, and it runs systems at more than five million transactions a second. Many systems run in one region. When a system needs more, you can run it in several regions, across clouds, active-active, for six nines of availability. If a region fails, its systems recover in under a minute and no data is lost." },
    { t: 8.4, say: "The infrastructure also keeps every system current. Many systems share one operated infrastructure. New versions roll out with no downtime, and a security patch reaches every system at once. A rebuilt system stays current for as long as it runs." },
  ],

  /* the two regions, and the field of entities each one holds */
  RG: [[150, 'Region A, one cloud'], [1110, 'Region B, another cloud']], RW: 660, RY: 336, RH: 284,
  COLS: 26, ROWS_N: 8, PADX: 20, PADT: 56, PADB: 18,
  /* the still field's greys, then the two colours a change can set: the deck's yellow and its white */
  GREY: [[140, 140, 140], [98, 98, 98], [64, 64, 64]], YEL: [255, 206, 74], WHT: [241, 241, 241],
  /* seconds: one change starts every EVERY and takes D; it reaches the other region after LAG; both regions keep
     it for HOLD and then return together */
  EVERY: 2, D: 0.45, LAG: 1.2, HOLD: 9,
  /* seconds within one change: its point leaves the entity at DEP and spends RIDE crossing the helix, with the rest
     of LAG split evenly between the two regions; the helix takes UP to reach its pace, SPIN of the point's, and DOWN
     to come to rest */
  DEP: 0.2, RIDE: 0.6, UP: 0.25, DOWN: 0.4, SPIN: 0.4,
  /* the helix: amplitude and wavelength */
  AMP: 38, WAVE: 120,
  ROWS: [
    ['Resilience', 'The runtime keeps every system durable through failures, at over 5M transactions a second.'],
    ['Active-active', 'Run a system across regions and clouds, for six nines of availability.'],
    ['Rolling updates', 'New versions roll out across the systems with no downtime.'],
    ['Multi-tenant', 'Many systems run on the same shared infrastructure, lowering the cost to operate any single service.'],
    ['Instant patching', 'A security patch reaches every system at once.'],
  ],
  TOP: 656, PITCH: 56,

  /* a number in 0..1 from two integers */
  hash(a, b) {
    let x = Math.imul(a + 0x9E3779B9, 0x85EBCA6B) ^ Math.imul(b + 0x7F4A7C15, 0xC2B2AE35);
    x ^= x >>> 15; x = Math.imul(x, 0x2C1B3C6D); x ^= x >>> 12; x = Math.imul(x, 0x297A2D39); x ^= x >>> 15;
    return (x >>> 0) / 4294967296;
  },

  render(root) {
    const M = Mock, { RW, RY, RH, COLS, ROWS_N, PADX, PADT, PADB, AMP } = this;
    const gapL = this.RG[0][0] + RW, gapW = this.RG[1][0] - gapL, cy = RY + RH / 2;
    root.classList.add('sl-rt');
    M.style('sl-rt', `
      .sl-rt .rg { width: ${RW}px; height: ${RH}px; top: ${RY}px; box-sizing: border-box; border: 2px solid var(--yellow); border-radius: 8px; }
      .sl-rt .rg b { position: absolute; left: 22px; top: 20px; font: 600 20px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--yellow); }
      .sl-rt .rg.op { border-style: dashed; }
      .sl-rt .cv { position: absolute; left: 0; top: ${RY - 30}px; width: 1920px; height: ${RH + 60}px; pointer-events: none; }
      .sl-rt .aa { top: ${cy + AMP + 24}px; line-height: 1.4 !important; left: ${gapL}px; width: ${gapW}px; text-align: center; font: 600 20px/1 var(--sans); letter-spacing: .12em;
        text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .sl-rt .rw { left: 150px; width: 1620px; height: ${this.PITCH}px; }
      .sl-rt .rw .rl { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(241,241,241,.22); }
      .sl-rt .rw .lb { position: absolute; left: 0; top: 18px; font: 600 20px/1.2 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); }
      .sl-rt .rw .tx { position: absolute; left: 340px; top: 12px; margin: 0; font: 500 27px/1.2 var(--sans); color: var(--ink); white-space: nowrap; }
      .sl-rt .end { left: 150px; width: 1620px; height: 1px; background: rgba(241,241,241,.22); }
    `);
    M.dotGrid(root);
    this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Every system Akka builds is durable,', '<span class="tk-y">resilient and kept current.</span>']);

    this.rgs = this.RG.map(([x, n]) => M.mount(root, `<div class="rg" style="left:${x}px"><b>${n}</b></div>`).root);
    this.rgs[1].classList.add('op');
    this.aa = M.mount(root, `<div class="aa">Active-active</div>`).root;

    /* the canvas spans both regions and the helix; it is drawn in stage coordinates at twice the stage's pixels */
    this.cv = root.appendChild(M.html(`<canvas class="cv" width="3840" height="${(RH + 60) * 2}"></canvas>`));
    this.g = this.cv.getContext('2d');

    /* the entities, placed once, relative to a region's corner: a jittered grid, so both regions hold the same
       entity at the same place. About one place in seven is empty, which is where an entity can be added. */
    const fw = RW - 2 * PADX, fh = RH - PADT - PADB, px = fw / COLS, py = fh / ROWS_N, h = this.hash;
    this.ents = []; this.full = []; this.empty = [];
    for (let c = 0; c < COLS; c++) for (let k = 0; k < ROWS_N; k++) {
      const i = this.ents.length, on = h(i, 8) < 0.86;
      this.ents.push({
        x: PADX + (c + 0.5) * px + (h(i, 1) - 0.5) * px * 0.3,
        y: PADT + (k + 0.5) * py + (h(i, 2) - 0.5) * py * 0.3,
        r: 5 + 4.5 * Math.pow(h(i, 3), 1.5),
        kind: Math.floor(h(i, 4) * 5),
        flip: h(i, 5) < 0.5 ? 1 : -1,
        grey: this.GREY[Math.floor(h(i, 6) * 3)],
        on,
      });
      /* a change is picked away from the field's edge, so its ring stays inside the region */
      if (c > 0 && c < COLS - 1 && k > 0 && k < ROWS_N - 1) (on ? this.full : this.empty).push(i);
    }
    /* what each region shows of each entity at one instant: red, green, blue, scale; rewritten in full every frame */
    this.buf = [new Float32Array(this.ents.length * 4), new Float32Array(this.ents.length * 4)];

    this.rows = this.ROWS.map(([lb, tx], i) =>
      M.mount(root, `<div class="rw" style="top:${this.TOP + i * this.PITCH}px"><div class="rl"></div><div class="lb">${lb}</div><p class="tx">${tx}</p></div>`).root);
    this.end = M.mount(root, `<div class="end" style="top:${this.TOP + this.ROWS.length * this.PITCH}px"></div>`).root;
  },

  /* How far the helix's pattern has moved towards Region B at the live instant, in px. The helix moves only during a
     change, in the direction the change travels: it speeds up over UP to SPIN of the point's pace, holds that while
     the point is on it, and slows to rest over DOWN. Change j moves it by `all` towards Region B when j is even and
     back by `all` when j is odd, so the changes before j sum to 0 or `all`, and the distance moved within j is the
     integral of that speed. */
  shift(live) {
    const { EVERY, UP, DOWN, RIDE } = this, V = this.SPIN * (this.RG[1][0] - this.RG[0][0] - this.RW) / RIDE;
    const a1 = this.DEP + (this.LAG - this.DEP - RIDE) / 2, a0 = a1 - UP, a2 = a1 + RIDE;
    const up = V * UP / 2, mid = V * RIDE, all = up + mid + V * DOWN / 2;
    const j = Math.floor(live / EVERY), q = live - j * EVERY;
    const d = q < a0 ? 0 : q < a1 ? V * (q - a0) * (q - a0) / (2 * UP) : q < a2 ? up + V * (q - a1)
      : q < a2 + DOWN ? up + mid + V * (q - a2) - V * (q - a2) * (q - a2) / (2 * DOWN) : all;
    return ((j % 2) + 2) % 2 ? all - d : d;
  },

  /* height of strand s of the helix at stage x when its pattern has moved sh px, and how near the viewer it is
     there (-1 behind .. 1 in front) */
  strand(s, x, sh) {
    const a = ((x - (this.RG[0][0] + this.RW) - sh) / this.WAVE + s / 2) * Math.PI * 2;
    return [this.RY + this.RH / 2 + this.AMP * Math.sin(a), Math.cos(a)];
  },

  /* draws the field in both regions and the helix for the live instant; `rep` fades the crossings in */
  paint(live, rep) {
    const M = Mock, g = this.g, { RW, RY, RH, EVERY, D, LAG, HOLD, DEP, RIDE, ents } = this;
    const N = ents.length, X = [this.RG[0][0], this.RG[1][0]], x0 = X[0] + RW, x1 = X[1];
    const ease = M.ease.inOutCubic, sm = (v) => { const p = M.clamp(v); return p * p * (3 - 2 * p); };
    g.setTransform(2, 0, 0, 2, 0, -2 * (RY - 30));
    g.clearRect(0, RY - 30, 1920, RH + 60);

    /* the still field */
    for (let r = 0; r < 2; r++) for (let i = 0; i < N; i++) {
      const e = ents[i], b = this.buf[r], o = i * 4;
      b[o] = e.grey[0]; b[o + 1] = e.grey[1]; b[o + 2] = e.grey[2]; b[o + 3] = e.on ? 1 : 0;
    }

    /* the changes: change j starts at j * EVERY, in Region A when j is even and Region B when odd; the other region
       makes it LAG later; both return HOLD after the start. `what` is 0 yellow and larger, 1 deleted, 2 white,
       3 added. The entity is taken in a fixed stride through the list, so one is not picked again while it is held. */
    const back = 1.2, marks = [];
    for (let j = Math.floor((live - HOLD - back) / EVERY); j <= Math.floor(live / EVERY); j++) {
      const T = j * EVERY, from = ((j % 2) + 2) % 2, what = ((j % 4) + 4) % 4, n = Math.floor(j / 4);
      const list = what === 3 ? this.empty : this.full, pick = list[(((n * 4 + what) * 47) % list.length + list.length) % list.length];
      const e = ents[pick], out = 1 - ease(M.clamp((live - T - HOLD) / back)), w = [0, 0];
      for (let r = 0; r < 2; r++) {
        const b = this.buf[r], o = pick * 4, to = what === 2 ? this.WHT : this.YEL;
        w[r] = ease(M.clamp((live - T - (r === from ? 0 : LAG)) / D)) * out;
        if (what !== 1) for (let c = 0; c < 3; c++) b[o + c] += (to[c] - b[o + c]) * w[r];
        b[o + 3] += ((what === 0 ? 1.5 : what === 1 ? 0 : what === 2 ? 1.25 : 1.2) - b[o + 3]) * w[r];
      }
      marks.push({ T, from, e, w });
    }

    /* the entities */
    for (let r = 0; r < 2; r++) {
      const b = this.buf[r];
      for (let i = 0; i < N; i++) {
        const e = ents[i], o = i * 4, s = e.r * b[o + 3];
        if (s < 0.3) continue;
        const x = X[r] + e.x, y = RY + e.y;
        g.fillStyle = `rgb(${b[o] | 0},${b[o + 1] | 0},${b[o + 2] | 0})`;
        g.beginPath();
        if (e.kind === 0) g.arc(x, y, s, 0, 6.2832);
        else if (e.kind === 1) g.rect(x - s * 0.88, y - s * 0.88, s * 1.76, s * 1.76);
        else if (e.kind === 2) { const f = e.flip * s * 1.25; g.moveTo(x, y - f); g.lineTo(x + s * 1.2, y + f * 0.72); g.lineTo(x - s * 1.2, y + f * 0.72); }
        else if (e.kind === 3) { for (let v = 0; v < 6; v++) g.lineTo(x + s * 1.1 * Math.cos(v * 1.0472), y + s * 1.1 * Math.sin(v * 1.0472)); }
        else { g.moveTo(x, y - s * 1.3); g.lineTo(x + s * 1.3, y); g.lineTo(x, y + s * 1.3); g.lineTo(x - s * 1.3, y); }
        g.fill();
      }
    }

    /* the newest change's point: where it is at second q of the change, with how near the viewer its strand is
       there. It runs from the entity to its strand's end at the region's edge, along the strand across the helix,
       and from the far edge to the same entity in the other region. `pt` is null before it leaves and after it
       arrives. */
    const sh = this.shift(live), cur = marks[marks.length - 1], leg = (LAG - DEP - RIDE) / 2;
    const ma = cur.from ? x1 : x0, mb = cur.from ? x0 : x1, xa = X[cur.from] + cur.e.x, xb = X[1 - cur.from] + cur.e.x, ey = RY + cur.e.y;
    const pos = (q) => {
      const f = (q - DEP) / leg, c = (q - DEP - leg) / RIDE, k = (q - DEP - leg - RIDE) / leg;
      if (f < 1) return [xa + (ma - xa) * f, ey + (this.strand(cur.from, ma, sh)[0] - ey) * sm(f), 1];
      if (c < 1) { const x = ma + (mb - ma) * c, a = this.strand(cur.from, x, sh); return [x, a[0], a[1]]; }
      return [mb + (xb - mb) * k, ey + (this.strand(cur.from, mb, sh)[0] - ey) * sm(1 - k), 1];
    };
    const q = live - cur.T, pt = q > DEP && q < LAG ? pos(q) : null;

    /* the helix: the halves of each strand that are behind, then the rungs, then the halves in front. The strand
       the point rides is lit around the point. */
    g.lineCap = 'round';
    for (let pass = 0; pass < 2; pass++) {
      for (let s = 0; s < 2; s++) for (let x = x0; x < x1; x += 5) {
        const a = this.strand(s, x, sh), c = this.strand(s, Math.min(x1, x + 5), sh);
        if ((a[1] >= 0) !== !!pass) continue;
        const lit = pt && s === cur.from ? rep * M.clamp(1 - Math.abs(x - pt[0]) / 90) : 0;
        g.strokeStyle = `rgba(255,206,74,${Math.min(1, 0.22 + 0.24 * (a[1] + 1) + 0.7 * lit).toFixed(3)})`;
        g.lineWidth = 1 + 0.3 * (a[1] + 1) + 2 * lit;
        g.beginPath(); g.moveTo(x, a[0]); g.lineTo(Math.min(x1, x + 5), c[0]); g.stroke();
      }
      if (!pass) {
        g.strokeStyle = 'rgba(241,241,241,.1)'; g.lineWidth = 1;
        for (let x = x0 + 15; x < x1; x += 15) { g.beginPath(); g.moveTo(x, this.strand(0, x, sh)[0]); g.lineTo(x, this.strand(1, x, sh)[0]); g.stroke(); }
      }
    }

    /* each change's ring: it stays on the entity while the change is held, and as the change is made two rings
       pulse outward from it once, in the region it starts in and LAG later in the other */
    marks.forEach(({ T, from, e, w }) => {
      const rr = e.r * 1.5 + 9;
      for (let r = 0; r < 2; r++) {
        if (w[r] <= 0) continue;
        const x = X[r] + e.x, y = RY + e.y;
        g.strokeStyle = `rgba(255,206,74,${(rep * w[r] * 0.85).toFixed(3)})`; g.lineWidth = 2;
        g.beginPath(); g.arc(x, y, rr, 0, 6.2832); g.stroke();
        for (let n = 0; n < 2; n++) {
          const a = (live - T - (r === from ? 0 : LAG) - n * 0.22) / 0.9;
          if (a <= 0 || a >= 1) continue;
          g.strokeStyle = `rgba(255,206,74,${(rep * (1 - a)).toFixed(3)})`; g.lineWidth = 3 - 1.5 * a;
          g.beginPath(); g.arc(x, y, rr + 44 * M.ease.outCubic(a), 0, 6.2832); g.stroke();
        }
      }
    });

    /* the newest change's route through the two regions, faintly, and its point with a short trail */
    const line = rep * M.clamp(q / 0.15) * (1 - M.clamp((q - LAG - 0.2) / 0.6));
    if (line > 0) {
      g.strokeStyle = `rgba(255,206,74,${(0.4 * line).toFixed(3)})`; g.lineWidth = 1.2;
      g.beginPath();
      for (let n = 0; n <= 120; n++) { const p = pos(DEP + (LAG - DEP) * n / 120); n ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }
      g.stroke();
    }
    if (pt) {
      g.lineWidth = 6;
      for (let n = 0; n < 14; n++) {
        const p = pos(Math.max(DEP, q - 0.12 * (1 - n / 14))), p2 = pos(Math.max(DEP, q - 0.12 * (1 - (n + 1) / 14)));
        g.strokeStyle = `rgba(255,206,74,${(rep * 0.85 * (n + 1) / 14).toFixed(3)})`;
        g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p2[0], p2[1]); g.stroke();
      }
      /* smaller and dimmer where its strand passes behind the other */
      const near = M.clamp(pt[2] + 1);
      g.fillStyle = `rgba(255,206,74,${(0.22 * rep * near).toFixed(3)})`;
      g.beginPath(); g.arc(pt[0], pt[1], 18, 0, 6.2832); g.fill();
      g.fillStyle = `rgba(255,206,74,${(rep * (0.6 + 0.4 * near)).toFixed(3)})`;
      g.beginPath(); g.arc(pt[0], pt[1], 6.5 + 2.5 * near, 0, 6.2832); g.fill();
    }
  },

  at(t) {
    const M = Mock;
    Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);

    /* everything sets in with the headline */
    [...this.rgs, this.aa, this.cv, ...this.rows, this.end].forEach((el) => M.fade(el, t, 0.9, 0.6));

    /* the crossings start once the regions are in */
    this.paint(M.abs(t), M.prog(t, 1.6, 0.5));
  },
});
