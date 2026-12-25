/* Shared by the impact drafts p1..p3 and by answered2: the wording, the headline block, a full-stage canvas, small
   numeric helpers, and two pictures. road() is the picture p1 and p3 are drawn on, and registers the slide itself.
   cables() is the picture p2 and answered2 are drawn on, and leaves the timeline to the slide. The headline and the
   subtitle of the impact drafts are settled. The stage names in STAGES, the constraint names as labels and the
   word Production are drafts. */
(function () {
  const M = window.Mock;
  /* The canvas draws text in these weights, so they are requested up front, ahead of the deck's font check. */
  if (document.fonts && document.fonts.load) [500, 600, 700].forEach((w) => document.fonts.load(`${w} 24px 'Instrument Sans'`));

  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  window.IX = {
    /* The headline, in two lines, and the subtitle. */
    H1: 'AI with Akka transforms', H2: 'IT solutions delivery.',
    SUB: 'IT can be freed from funding cycles, scarce experts, hand-offs and gated reviews.',
    /* Draft: the seven stages of IT solutions delivery, in order. */
    STAGES: ['Plan', 'Budget', 'Allocate', 'Execute', 'Test', 'Review', 'Migrate'],
    /* The four constraints the subtitle names, in its order, and the stage each one holds back. A constraint holds
       its stage and every stage after it. Draft: which stage each constraint holds. */
    FORCES: ['Funding cycles', 'Scarce experts', 'Hand-offs', 'Gated reviews'],
    HOLDS: [2, 3, 4, 6],

    WHITE: [241, 241, 241], YELLOW: [255, 206, 74], GREY: [166, 166, 166],
    clamp01,
    lerp: (a, b, k) => a + (b - a) * k,
    /* 0 before a, 1 after b, linear between */
    span: (v, a, b) => clamp01((v - a) / (b - a)),
    /* smootherstep: no velocity and no acceleration at either end, so a move starts and settles without a jolt */
    sm: (x) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); },
    rgb(a, b, k) { return `rgb(${[0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * clamp01(k))).join(',')})`; },

    /* Seeded, so every render of an instant is identical. */
    rng(a) {
      return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    },

    /* A canvas over the whole stage. begin() readies it for one frame and returns the context. */
    canvas(root) {
      const cv = document.createElement('canvas'), dpr = window.devicePixelRatio || 1;
      cv.width = 1920 * dpr; cv.height = 1080 * dpr;
      cv.style.cssText = 'left:0;top:0;width:1920px;height:1080px';
      root.appendChild(cv);
      const ctx = cv.getContext('2d');
      return {
        ctx,
        begin() {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.globalAlpha = 1; ctx.setLineDash([]); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter';
          ctx.clearRect(0, 0, 1920, 1080);
          return ctx;
        },
      };
    },

    /* The headline in two lines, the second yellow, and the subtitle under it, no wider than subW. `text` holds
       H1, H2 and SUB; the impact drafts share the wording above. */
    head(slide, root, id, subW, text = this) {
      root.classList.add(id);
      M.style('ix-common', `
        .ix-st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); text-wrap: balance; }
        .ix-a { position: absolute; white-space: nowrap; }
      `);
      slide.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), [text.H1, `<span class="tk-y">${text.H2}</span>`]);
      slide.st = M.mount(root, `<p class="ix-st" style="max-width:${subW}px">${text.SUB}</p>`).root;
    },
    headAt(slide, t) {
      Talk.linesAt(slide.head, t, 0.7, 0.14, 1.1);
      M.fade(slide.st, t, 1.3, 0.6);
    },

    /* The road. Seven lanes lie on the plain and run away from the viewer, one lane for each stage, and distance
       along a lane is calendar time; no scale is drawn. A stage is four slabs of work on its own lane. Built in
       series, each stage starts at the depth where the stage before it ended, so the seven step away into the
       distance, and production is a yellow line at the far end. The four constraints are drawn by cfg.force:
       'fence' stands each one across the road in front of the stage it holds, and 'cable' ties that stage to a
       named anchor beside the road. cfg.geo changes the camera, the lanes and where the stages come to rest. When the constraints let go, every stage slides down its lane toward the
       viewer and turns yellow. Six of them shorten to one low slab and come to rest side by side at the front.
       Migrate keeps its length and runs back to the production line, which has come forward with it. A dashed
       outline stays where each stage was. While the slide holds, one line of light crosses the lanes together,
       again and again, on the live clock. The camera holds still. */
    road(cfg) {
      const X = this, { span, sm, lerp } = X;
      const G = Object.assign({
        /* one-point perspective: the vanishing point, the camera's height, and the distance of the lanes' near
           edge, all in stage px at the near edge (z = 1) */
        VX: 780, VY: 236, HC: 564, D0: 1400,
        N: 7, LANE0: -630, LANEW: 170, PAD: 21,
        ZF: 2.6,                 /* z of the far end of the last stage, built in series */
        GZ: 0.026,               /* the gap in z where one stage ends and the next starts */
        LA: 0.07, STEP: 0.012,   /* once they run together: a stage's length in z, and how much later each starts */
        TAIL: [1.075, 1.29],     /* Migrate once they run together: it keeps its length */
        HB: 34, HA: 12,          /* a slab's height built in series, and once the stages run together */
        FH: 52,                  /* a fence's height */
        F0: 2.0,                 /* the constraints appear */
        S0: 3.4, SD: 7.0,        /* the stages are built in series from S0 over SD seconds */
        T2: 12.6,                /* the constraints start to let go */
        PR: [0, 0],              /* the word Production, above or below its line: built in series, and after */
        SIDE: 'left',            /* the end of a fence its name stands at */
        PART: false,             /* true: a fence crosses only the lanes of the stages it holds */
        PRSIDE: 'right',         /* the end of the production line the word Production stands at */
      }, cfg.geo);
      const { VX, VY, HC, N, LANE0, LANEW, PAD, ZF, GZ } = G, RIGHT = LANE0 + N * LANEW;
      const P = (x, z, h = 0) => [VX + x / z, VY + (HC - h) / z];
      /* the start of stage k, built in series */
      const zs = (k) => 1 + (k * (ZF - 1)) / N;
      /* where stage k lies once the stages run together */
      const after = (k) => (k === N - 1 ? G.TAIL : [1 + G.STEP * k, 1 + G.STEP * k + G.LA]);
      /* how far stage k has slid forward at time t; the last constraint has let go before the first stage moves */
      const slid = (k, t) => { const s = G.T2 + 1.0 + 0.2 * k; return sm(span(t, s, s + 3.8 + 0.2 * k)); };
      const END = G.T2 + 1.0 + 0.4 * (N - 1) + 3.8;      /* the last stage comes to rest */
      const cable = cfg.force === 'cable';

      registerSlide({
        id: cfg.id, act: 'impact', title: cfg.title, transition: 'cross', beats: cfg.beats,

        render(root) {
          this.cv = X.canvas(root);
          X.head(this, root, 'sl-road', 1340);
          M.style('road-css', `
            .sl-road canvas { position: absolute; }
            .sl-road .lane { top: 818px; text-align: center; font: 600 28px/1 var(--sans); letter-spacing: -.01em; }
            .sl-road .pr { font: 600 38px/1 var(--sans); letter-spacing: -.02em; color: var(--yellow); }
            .sl-road .fc { font: 600 28px/1 var(--sans); letter-spacing: -.01em; }
            .sl-road .fc.big { font-size: 34px; letter-spacing: -.015em; }
            .sl-road .fc.end, .sl-road .pr.end { transform: translateX(-100%); }
          `);
          this.ln = X.STAGES.map((s, k) => M.mount(root, `<div class="ix-a lane" style="left:${VX + LANE0 + k * LANEW}px;width:${LANEW}px">${s}</div>`).root);
          this.pr = M.mount(root, `<div class="ix-a pr${G.PRSIDE === 'left' ? ' end' : ''}">Production</div>`).root;
          this.fc = X.FORCES.map((f) => M.mount(root, `<div class="ix-a fc${cable ? ' big' : G.SIDE === 'left' ? ' end' : ''}">${f}</div>`).root);

          /* the plain's dots: a square grid on the ground, four columns to a lane */
          const rnd = X.rng(11), step = LANEW / 4;
          this.dots = [];
          for (let iz = 0; iz <= 100; iz++) for (let ix = -76; ix <= 76; ix++) this.dots.push({ X: (ix + 0.5) * step, z: 1 + (iz * step) / G.D0, u: rnd() });
          this.rowZ = step / G.D0;
        },

        at(t) {
          X.headAt(this, t);
          const c = this.cv.begin();
          c.fillStyle = '#000'; c.fillRect(0, 0, 1920, 1080);
          const quad = (pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
          const line = (a, b) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };

          /* ---- the plain: dots spread away from the viewer, and fade to black with distance ---- */
          const reach = lerp(1, 4.4, M.ease.outCubic(span(t, 0.4, 2.6)));
          c.fillStyle = '#6e6e6e';
          for (const d of this.dots) {
            if (d.z > reach) continue;
            const [sx, sy] = P(d.X, d.z);
            if (sx < -10 || sx > 1930) continue;
            const fog = 1 - sm(span(d.z, 1.9, 3.8)), rowPx = (HC * this.rowZ) / (d.z * d.z);
            const a = fog * Math.min(1, rowPx / 5) * span(reach - d.z, 0, 0.5);
            if (a < 0.02) continue;
            c.globalAlpha = a;
            c.beginPath(); c.arc(sx, sy, Math.max(0.9, (2.5 + 0.5 * d.u) / d.z), 0, 6.2832); c.fill();
          }
          c.globalAlpha = 1;

          /* ---- the lane lines, drawn from the near edge to the far end ---- */
          const zEnd = ZF + 0.1, lineP = M.ease.inOutCubic(span(t, 1.2, 2.9));
          if (lineP > 0) {
            const zl = lerp(1, zEnd, lineP);
            for (let i = 0; i <= N; i++) {
              const a = P(LANE0 + i * LANEW, 1), b = P(LANE0 + i * LANEW, zl);
              const g = c.createLinearGradient(0, a[1], 0, P(0, zEnd)[1]);
              g.addColorStop(0, 'rgba(241,241,241,.44)'); g.addColorStop(1, 'rgba(241,241,241,.2)');
              c.strokeStyle = g; c.lineWidth = 1.25;
              line(a, b);
            }
            /* the near edge, where every lane starts */
            c.strokeStyle = 'rgba(241,241,241,.44)';
            const a = P(LANE0, 1), b = P(RIGHT, 1);
            line(a, [lerp(a[0], b[0], lineP), a[1]]);
          }

          const head = N * span(t, G.S0, G.S0 + G.SD);         /* how many stages are built, in series */
          const E = Array.from({ length: N }, (_, k) => slid(k, t));
          const moved = Math.max(...E);
          /* each constraint: how far it has appeared, and how far it has let go; the nearest lets go first */
          const up = X.FORCES.map((_, j) => M.ease.outCubic(span(t, G.F0 + 0.3 * j, G.F0 + 0.3 * j + 0.9)));
          const rel = X.FORCES.map((_, j) => sm(span(t, G.T2 + 0.25 * j, G.T2 + 0.25 * j + 0.9)));

          /* a stage's name is grey until its stage starts */
          this.ln.forEach((el, k) => {
            M.rise(el, t, 1.9 + 0.1 * k, { dy: 12, dur: 0.7, fade: 0.5 });
            el.style.color = X.rgb(X.GREY, X.WHITE, span(head, k, k + 0.25));
          });

          /* ---- on the ground: the outline each stage leaves behind, and the line where one stage ends and the
             next lane starts ---- */
          for (let k = 0; k < N; k++) {
            const xa = LANE0 + k * LANEW + PAD, xb = xa + LANEW - 2 * PAD, za = zs(k), zb = zs(k + 1) - GZ;
            const g = Math.min(1, E[k] * 6);
            if (g > 0) {
              c.globalAlpha = 0.85 * g; c.strokeStyle = '#A6A6A6'; c.lineWidth = 1.5; c.setLineDash([7, 6]);
              quad([P(xa, za), P(xb, za), P(xb, zb), P(xa, zb)]); c.stroke();
              c.setLineDash([]); c.globalAlpha = 1;
            }
            if (k < N - 1) {
              const on = span(head, k + 0.94, k + 1.06);
              if (on > 0) {
                const z = zs(k + 1) - GZ / 2, a = P(xa, z), b = P(xb + LANEW, z);
                c.globalAlpha = lerp(0.95, 0.6, Math.min(1, moved * 5)); c.strokeStyle = '#F1F1F1'; c.lineWidth = 1.5;
                line(a, [lerp(a[0], b[0], on), a[1]]);
                c.globalAlpha = 1;
              }
            }
          }

          /* the line of light that crosses the lanes once the stages run together: one depth for all seven */
          const zNear = G.TAIL[1] + 0.03, pulse = (M.abs(t) / 3) % 1, pulseOn = span(t, END, END + 0.7);
          const zPulse = lerp(1, zNear, pulse);

          /* a stage is four slabs; far slabs are drawn first. Migrate stays four slabs, the others close into one */
          const stage = (k) => {
            const built = X.clamp01(head - k), e = E[k], to = after(k);
            const xa = LANE0 + k * LANEW + PAD, xb = xa + LANEW - 2 * PAD;
            const za = lerp(zs(k), to[0], e), zb = lerp(zs(k + 1) - GZ, to[1], e);
            const h = lerp(G.HB, G.HA, e), gap = 0.013 * (k === N - 1 ? 1 : 1 - sm(span(e, 0, 0.7))), len = (zb - za - 3 * gap) / 4;
            const col = X.rgb(X.WHITE, X.YELLOW, sm(span(e, 0.45, 0.95)));
            /* while a stage slides, three hairlines trail from its far edge back over the ground it has just left */
            if (e > 0 && e < 1) {
              const zWas = lerp(zs(k + 1) - GZ, to[1], slid(k, t - 0.7));
              c.strokeStyle = col; c.lineWidth = 1.25; c.globalAlpha = Math.min(1, (zWas - zb) * 9);
              [0.2, 0.5, 0.8].forEach((f) => { const x = lerp(xa, xb, f); line(P(x, zb), P(x, zWas)); });
              c.globalAlpha = 1;
            }
            const one = gap < 0.0005;
            for (let i = 3; i >= 0; i--) {
              /* a slab grows away from the viewer and rises as its work is done */
              const q = X.clamp01(built * 4 - i);
              if (q <= 0) continue;
              const a = za + i * (len + gap), b = a + len * q + (one && i < 3 ? 0.0006 : 0), hh = h * (0.3 + 0.7 * sm(q));
              /* the side that faces the vanishing point, then the front, as black faces with hairline edges */
              const xs = xa > 0 ? xa : xb < 0 ? xb : null;
              c.fillStyle = '#000'; c.strokeStyle = col; c.lineWidth = 1.25; c.lineJoin = 'round';
              if (xs !== null) { quad([P(xs, a), P(xs, b), P(xs, b, hh), P(xs, a, hh)]); c.fill(); c.stroke(); }
              if (i === 0 || !one) { quad([P(xa, a), P(xb, a), P(xb, a, hh), P(xa, a, hh)]); c.fill(); c.stroke(); }
              c.fillStyle = col;
              quad([P(xa, a, hh), P(xb, a, hh), P(xb, b, hh), P(xa, b, hh)]); c.fill(); c.stroke();
            }
            if (pulseOn > 0 && e >= 1 && zPulse > za && zPulse < zb) {
              c.globalAlpha = pulseOn * Math.min(1, pulse / 0.06, (1 - pulse) / 0.06); c.strokeStyle = '#fff'; c.lineWidth = 4;
              line(P(xa, zPulse, h), P(xb, zPulse, h));
              c.globalAlpha = 1;
            }
          };

          /* a fence across the road in front of the stage it holds: a top rail, a ground rail and a picket at
             every half lane. Letting go, it folds down flat and stays on the ground as a dashed line */
          const fence = (j) => {
            const z = zs(X.HOLDS[j]) - GZ / 2, h = G.FH * sm(span(up[j], 0.3, 1)) * (1 - rel[j]);
            const xl = G.PART ? LANE0 + X.HOLDS[j] * LANEW - 14 : LANE0 - 34, xr = lerp(xl, RIGHT + 34, up[j]), flat = sm(span(rel[j], 0.8, 1));
            const col = X.rgb(X.WHITE, X.GREY, rel[j]);
            c.strokeStyle = col;
            if (flat < 1) {
              c.globalAlpha = (1 - flat) * 0.6; c.lineWidth = 1.25;
              for (let x = LANE0; x <= xr; x += LANEW / 2) if (x > xl) line(P(x, z), P(x, z, h));
              line(P(xl, z), P(xr, z));
              c.globalAlpha = 1 - flat; c.lineWidth = 2.5;
              line(P(xl, z, h), P(xr, z, h));
            }
            if (flat > 0) {
              c.globalAlpha = 0.85 * flat; c.lineWidth = 1.5; c.setLineDash([7, 6]);
              line(P(xl, z), P(xr, z));
              c.setLineDash([]);
            }
            c.globalAlpha = 1;
            const left = G.SIDE === 'left', end = P(left ? xl : RIGHT + 34, z, h / 2), el = this.fc[j];
            el.style.left = `${end[0] + (left ? -22 : 22)}px`; el.style.top = `${end[1] - 14}px`;
          };

          /* everything that stands on the road, far things first. A fence lying flat cannot hide a slab, so it is
             drawn before all of them */
          const items = [];
          for (let k = 0; k < N; k++) if (head > k) items.push({ z: lerp(zs(k), after(k)[0], E[k]), draw: () => stage(k) });
          if (!cable) X.FORCES.forEach((_, j) => { if (up[j] > 0) items.push({ z: rel[j] >= 1 ? 99 : zs(X.HOLDS[j]) - GZ / 2, draw: () => fence(j) }); });
          items.sort((a, b) => b.z - a.z).forEach((i) => i.draw());

          /* a cable from a named anchor beside the road to the near corner of the stage it holds. It reaches the
             stage as the stage starts, stays taut while the stages are in series, and draws back to its anchor
             when it lets go */
          if (cable) X.FORCES.forEach((_, j) => {
            if (up[j] <= 0) return;
            const k = X.HOLDS[j], A = [cfg.anchor.x, cfg.anchor.ys[j]], B = P(LANE0 + (k + 1) * LANEW - PAD, zs(k), G.HB);
            const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
            const stub = 46 / len, f = lerp(lerp(stub, 1, M.ease.inOutCubic(span(head, k - 0.55, k + 0.05))), stub, rel[j]);
            const tip = [lerp(A[0], B[0], f), lerp(A[1], B[1], f)], col = X.rgb(X.WHITE, X.GREY, rel[j]);
            c.globalAlpha = up[j]; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2;
            line(A, tip);
            c.beginPath(); c.arc(A[0], A[1], 7, 0, 6.2832); c.fill();
            c.beginPath(); c.arc(tip[0], tip[1], 4.5, 0, 6.2832); c.fill();
            c.globalAlpha = 1;
            const el = this.fc[j];
            el.style.left = `${A[0] + 24}px`; el.style.top = `${A[1] - 17}px`;
          });
          this.fc.forEach((el, j) => { el.style.opacity = up[j]; el.style.color = X.rgb(X.WHITE, X.GREY, rel[j]); });

          /* ---- production: a yellow line across the lanes, at the depth where the last stage ends ---- */
          const zFar = ZF + 0.06;
          const drawn = M.ease.outCubic(span(t, G.S0 + G.SD, G.S0 + G.SD + 0.8)), come = sm(span(t, G.T2 + 2.0, END + 0.2));
          const prod = (z, p, color, w, dash) => {
            const a = P(LANE0 - 34, z), b = P(RIGHT + 34, z), m = (a[0] + b[0]) / 2;
            c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash || []);
            line([lerp(m, a[0], p), a[1]], [lerp(m, b[0], p), b[1]]);
            c.setLineDash([]);
            return G.PRSIDE === 'left' ? a : b;
          };
          if (come > 0) { c.globalAlpha = 0.85 * Math.min(1, come * 8); prod(zFar, 1, '#A6A6A6', 1.5, [7, 6]); c.globalAlpha = 1; }
          if (drawn > 0) {
            /* the line thickens each time the line of light reaches it */
            const hit = pulseOn * Math.max(0, 1 - Math.min(1 - pulse, pulse) / 0.07);
            const end = prod(lerp(zFar, zNear, come), drawn, '#FFCE4A', lerp(2, 3, come) + 2.5 * hit);
            this.pr.style.left = `${end[0] + (G.PRSIDE === 'left' ? -22 : 22)}px`; this.pr.style.top = `${end[1] - 19 + lerp(G.PR[0], G.PR[1], come)}px`;
          }
          M.fade(this.pr, t, G.S0 + G.SD + 0.4, 0.6);
        },
      });
    },

    /* The road with its stages held by cables: the picture p2 and answered2 are drawn on. Seven lanes lie on the
       plain and run away from the viewer, one lane for each stage, and distance along a lane is calendar time; no
       scale is drawn. The view is a long one from high up, so the far stages stay near the size of the near ones.
       Built in series, each stage starts where the stage before it ended, so the seven step away to the yellow
       production line at the far end.

       Each constraint in FORCES is an anchor beside the road, at `at`, with a cable to each thing it holds:
       `stages` are stage numbers from 0, each held at the near right corner of its top, and `joins` are the links
       after those stages, each held at its middle. A link is a short tie from the far corner of one stage to the
       near corner of the next. An anchor with `left` stands after its name, which starts at the gutter. NEAR is
       the y of the road's near edge; the far end of the last stage is at y = 440 whatever NEAR is.

       The slide owns the timeline. It calls mount() once and draw() for every frame, with the state of that
       instant in s:
         reach   how far the plain's dots have spread, from 1 to 1.9
         line    how far the lane lines are drawn, 0 to 1
         head    how many stages are built, in series
         E[k]    how far stage k has slid forward, and was[k] the same 0.7 s earlier
         up[j]   how far constraint j has appeared
         drawn   how far the production line is drawn, and come how far it has come forward
       and on each cable in CABLES: `on`, how far it has reached its place, and `rel`, how far it has let go. `from`
       on a cable is the part of the build, in stages, at which it starts to reach.

       Sliding forward, a stage closes into one slab and turns yellow. The six stages before Release come to rest
       side by side at the near edge, and Release keeps a short tail that ends on the production line once that has
       come forward. The collapsed cycle is about 5% of the length of the cycle in series (ZP). A dashed outline
       stays where each stage was. The camera holds still. */
    cables(FORCES, NEAR = 806) {
      const X = this, { span, sm, lerp, clamp01 } = X;
      const STAGES = ['Plan', 'Budget', 'Allocate', 'Build', 'Test', 'Review', 'Release'];
      const ZF = 1.5;              /* z of the far end of the last stage, built in series */
      /* One-point perspective in stage px at the near edge (z = 1): the vanishing point (VX, VY) and the camera's
         height HC. The near edge is at y = VY + HC = NEAR and the far end of the last stage at y = VY + HC / ZF = 440. */
      const HC = ((NEAR - 440) * ZF) / (ZF - 1), VX = 800, VY = NEAR - HC, D0 = 2800;
      const N = 7, LANE0 = -650, LANEW = 166, PAD = 14, RIGHT = LANE0 + N * LANEW;
      const ZL = ZF + 0.02;        /* the production line while the stages are in series, clear of the last slab's top */
      const GZ = 0.024;            /* the gap in z between the end of one stage and the start of the next */
      const SLABS = 4, GAP = 0.004;
      const LA = 0.006;            /* once they run together: the length in z of each stage before Release */
      const STEP = 0.002;          /* once they run together, each stage starts a little after the one before it */
      const TAIL = 0.012;          /* and of Release, which keeps a tail */
      const ZP = 1.025;            /* the production line once it has come forward: 5% of the way to ZF */
      const HB = 14, HA = 4;       /* a slab's height built in series, and once the stages run together */

      const P = (x, z, h = 0) => [VX + x / z, VY + (HC - h) / z];
      const zs = (k) => 1 + (k * (ZF - 1)) / N;
      const after = (k) => [1 + k * STEP, 1 + k * STEP + (k === N - 1 ? TAIL : LA)];

      /* Every cable: its constraint, the point it holds, and the part of the build (in stages) over which it
         reaches that point. */
      const CABLES = [];
      FORCES.forEach((f, j) => {
        (f.stages || []).forEach((k) => CABLES.push({ j, stage: k, z: zs(k), to: P(LANE0 + (k + 1) * LANEW - PAD, zs(k), HB), from: k - 0.55 }));
        (f.joins || []).forEach((k) => CABLES.push({ j, join: k, z: zs(k + 1), to: P(LANE0 + (k + 1) * LANEW, zs(k + 1) - GZ / 2, HB), from: k + 0.45 }));
      });
      /* the right end of the production line when it has come forward by `come` */
      const prodEnd = (come) => P(RIGHT + 12, lerp(ZL, ZP, come));

      return {
        N, CABLES,

        /* The stage names, the word Production, the constraints' names and the plain's dots. The slide has made
           its canvas, slide.cv, and called head() before this. */
        mount(slide, root) {
          root.classList.add('sl-cab');
          M.style('cab-css', `
            .sl-cab canvas { position: absolute; }
            .sl-cab .lane { text-align: center; font: 600 30px/1 var(--sans); letter-spacing: -.01em; }
            .sl-cab .pr { font: 600 38px/1 var(--sans); letter-spacing: -.02em; color: var(--yellow); }
            .sl-cab .an { font: 600 34px/1 var(--sans); letter-spacing: -.015em; }
          `);
          slide.ln = STAGES.map((s, k) => M.mount(root, `<div class="ix-a lane" style="left:${VX + LANE0 + k * LANEW}px;top:${NEAR + 20}px;width:${LANEW}px">${s}</div>`).root);
          slide.pr = M.mount(root, '<div class="ix-a pr">Production</div>').root;
          slide.an = FORCES.map((f) => M.mount(root, `<div class="ix-a an">${f.name}</div>`).root);

          /* An anchor at the left stands after its name, which starts at the gutter; the name is measured on the
             canvas because a slide has no layout until it is shown. */
          const c = slide.cv.ctx;
          c.font = "600 34px 'Instrument Sans'";
          FORCES.forEach((f, j) => {
            const el = slide.an[j];
            if (f.left) {
              f.at[0] = Math.round(150 + c.measureText(f.name).width - 0.015 * 34 * f.name.length + 20);
              el.style.left = '150px';
            } else el.style.left = `${f.at[0] + 24}px`;
            el.style.top = `${f.at[1] - 17}px`;
          });

          /* the plain's dots: a square grid on the ground, four columns to a lane */
          const rnd = X.rng(11), step = LANEW / 4;
          slide.dots = [];
          for (let iz = 0; iz <= 46; iz++) for (let ix = -22; ix <= 62; ix++) slide.dots.push({ X: LANE0 + (ix + 0.5) * step, z: 1 + (iz * step) / D0, u: rnd() });
        },

        /* The word Production beside the right end of its line: above the line at the far end, clear of the
           farthest cable, and level with it at the near edge. `come` is where the word is on that way. */
        label(slide, come) {
          const end = prodEnd(come);
          slide.pr.style.left = `${end[0] + 20}px`; slide.pr.style.top = `${end[1] - 19 + lerp(-32, 0, come)}px`;
        },

        draw(slide, s) {
          const c = slide.cv.begin(), { head, E } = s;
          c.fillStyle = '#000'; c.fillRect(0, 0, 1920, 1080);
          const quad = (pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
          const line = (a, b) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
          const dot = (p, r) => { c.beginPath(); c.arc(p[0], p[1], r, 0, 6.2832); c.fill(); };

          /* ---- the plain: dots spread away from the viewer, and fade to black before they reach the subtitle ---- */
          c.fillStyle = '#6e6e6e';
          for (const d of slide.dots) {
            if (d.z > s.reach) continue;
            const [sx, sy] = P(d.X, d.z);
            if (sx < -10 || sx > 1930) continue;
            const a = (1 - sm(span(d.z, 1.33, 1.63))) * span(s.reach - d.z, 0, 0.2);
            if (a < 0.02) continue;
            c.globalAlpha = a;
            dot([sx, sy], Math.max(0.9, (2.5 + 0.5 * d.u) / d.z));
          }
          c.globalAlpha = 1;

          /* ---- the lane lines, drawn from the near edge to the far end ---- */
          const zEnd = ZF + 0.03, lineP = s.line;
          if (lineP > 0) {
            const zl = lerp(1, zEnd, lineP);
            for (let i = 0; i <= N; i++) {
              const a = P(LANE0 + i * LANEW, 1), b = P(LANE0 + i * LANEW, zl);
              const g = c.createLinearGradient(0, a[1], 0, P(0, zEnd)[1]);
              g.addColorStop(0, 'rgba(241,241,241,.44)'); g.addColorStop(1, 'rgba(241,241,241,.2)');
              c.strokeStyle = g; c.lineWidth = 1.25;
              line(a, b);
            }
            /* the near edge, where every lane starts */
            c.strokeStyle = 'rgba(241,241,241,.44)';
            const a = P(LANE0, 1), b = P(RIGHT, 1);
            line(a, [lerp(a[0], b[0], lineP), a[1]]);
          }

          /* a stage's name is grey until its stage starts */
          slide.ln.forEach((el, k) => { el.style.color = X.rgb(X.GREY, X.WHITE, span(head, k, k + 0.25)); });

          /* ---- on the ground: the outline each stage leaves behind ---- */
          for (let k = 0; k < N; k++) {
            const g = Math.min(1, E[k] * 6);
            if (g <= 0) continue;
            const xa = LANE0 + k * LANEW + PAD, xb = xa + LANEW - 2 * PAD, za = zs(k), zb = zs(k + 1) - GZ;
            c.globalAlpha = g; c.strokeStyle = '#A6A6A6'; c.lineWidth = 2; c.setLineDash([9, 7]);
            quad([P(xa, za), P(xb, za), P(xb, zb), P(xa, zb)]); c.stroke();
            c.setLineDash([]); c.globalAlpha = 1;
          }

          /* a stage is four slabs, far slabs drawn first; sliding forward they close into one */
          const stage = (k) => {
            const built = clamp01(head - k), e = E[k], to = after(k);
            const xa = LANE0 + k * LANEW + PAD, xb = xa + LANEW - 2 * PAD;
            const za = lerp(zs(k), to[0], e), zb = lerp(zs(k + 1) - GZ, to[1], e);
            const h = lerp(HB, HA, e), gap = GAP * (1 - sm(span(e, 0, 0.7))), len = (zb - za - (SLABS - 1) * gap) / SLABS;
            const col = X.rgb(X.WHITE, X.YELLOW, sm(span(e, 0.45, 0.95)));
            /* while a stage slides, three hairlines trail from its far edge back over the ground it has just left */
            if (e > 0 && e < 1) {
              const zWas = lerp(zs(k + 1) - GZ, to[1], s.was[k]);
              c.strokeStyle = col; c.lineWidth = 1.25; c.globalAlpha = Math.min(1, (zWas - zb) * 30);
              [0.2, 0.5, 0.8].forEach((f) => { const x = lerp(xa, xb, f); line(P(x, zb), P(x, zWas)); });
              c.globalAlpha = 1;
            }
            const one = gap < 0.0002;
            for (let i = SLABS - 1; i >= 0; i--) {
              /* a slab grows away from the viewer and rises as its work is done */
              const q = clamp01(built * SLABS - i);
              if (q <= 0) continue;
              const a = za + i * (len + gap), b = a + len * q + (one && i < SLABS - 1 ? 0.0003 : 0), hh = h * (0.3 + 0.7 * sm(q));
              /* the side that faces the vanishing point, then the front, as black faces with hairline edges */
              const xs = xa > 0 ? xa : xb < 0 ? xb : null;
              c.fillStyle = '#000'; c.strokeStyle = col; c.lineWidth = 1.25; c.lineJoin = 'round';
              if (xs !== null) { quad([P(xs, a), P(xs, b), P(xs, b, hh), P(xs, a, hh)]); c.fill(); c.stroke(); }
              if (i === 0 || !one) { quad([P(xa, a), P(xb, a), P(xb, a, hh), P(xa, a, hh)]); c.fill(); c.stroke(); }
              c.fillStyle = col;
              quad([P(xa, a, hh), P(xb, a, hh), P(xb, b, hh), P(xa, b, hh)]); c.fill(); c.stroke();
            }
          };
          for (let k = N - 1; k >= 0; k--) if (head > k) stage(k);

          /* ---- the cables. Each runs from its anchor to the point it holds, reaches it as that stage starts,
             stays taut while the stages are in series, and draws back into its anchor when it lets go. A link's
             cable holds the middle of its tie. ---- */
          CABLES.forEach((cb) => {
            const f = FORCES[cb.j];
            if (s.up[cb.j] <= 0) return;
            const A = f.at, B = cb.to, col = X.rgb(X.WHITE, X.GREY, cb.rel);
            const at = cb.on * (1 - cb.rel);
            const tip = [lerp(A[0], B[0], at), lerp(A[1], B[1], at)];
            c.strokeStyle = col; c.fillStyle = col;
            if (cb.join != null) {
              const k = cb.join, tie = span(cb.on, 0.9, 1) * (1 - span(cb.rel, 0, 0.25));
              if (tie > 0) {
                c.globalAlpha = tie; c.lineWidth = 3;
                line(P(LANE0 + (k + 1) * LANEW - PAD, zs(k + 1) - GZ, HB), P(LANE0 + (k + 1) * LANEW + PAD, zs(k + 1), HB));
              }
            }
            c.globalAlpha = s.up[cb.j]; c.lineWidth = 2;
            line(A, tip);
            if (at > 0) dot(tip, 4.5);
            c.globalAlpha = 1;
          });
          FORCES.forEach((f, j) => {
            const rel = Math.min(...CABLES.filter((cb) => cb.j === j).map((cb) => cb.rel)), col = X.rgb(X.WHITE, X.GREY, rel);
            c.globalAlpha = s.up[j]; c.fillStyle = col;
            dot(f.at, 7);
            c.globalAlpha = 1;
            slide.an[j].style.opacity = s.up[j]; slide.an[j].style.color = col;
          });

          /* ---- production: a yellow line across the lanes, at the depth where the last stage ends ---- */
          const prod = (z, p, color, w, dash) => {
            const a = P(LANE0 - 12, z), b = P(RIGHT + 12, z), m = (a[0] + b[0]) / 2;
            c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash || []);
            line([lerp(m, a[0], p), a[1]], [lerp(m, b[0], p), b[1]]);
            c.setLineDash([]);
          };
          if (s.come > 0) { c.globalAlpha = Math.min(1, s.come * 8); prod(ZL, 1, '#A6A6A6', 2, [9, 7]); c.globalAlpha = 1; }
          if (s.drawn > 0) prod(lerp(ZL, ZP, s.come), s.drawn, '#FFCE4A', lerp(2, 3, s.come));
        },
      };
    },
  };
})();
