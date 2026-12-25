/* Shared by every art-*.html in this folder. Each art file draws one SVG at 3584 x 1184, the size of
   ../blog-band-economics-of-modernization.jpg, and shot.mjs photographs it.

   The blog index and the home band lay the picture under a title on the left, so the drawing stays right of
   x = 1900. A 1440 px window shows x = 153 to 3431. A phone shows about x = 1290 to 2294, behind the title.
   A window wider than 1574 px cuts the top and bottom: a 2560 px window shows y = 228 to 956, and every drawing
   stays inside that.

   The ground is black. ?ground=071223 draws on the ground of the economics banner, which is the colour of the
   wash the band lays over the picture. */
const W = 3584, H = 1184;
const GROUND = "#" + (new URLSearchParams(location.search).get("ground") || "000000");
const WHITE = "#F1F1F1", YELLOW = "#FFCE4A", GREY = "#A6A6A6", DIM = "#6E6E6E";
const STAGES = ["Plan", "Budget", "Allocate", "Build", "Test", "Review", "Release"], N = STAGES.length;

const f = (v) => +v.toFixed(2);
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const line = (a, b, stroke, w, extra = "") =>
  `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${stroke}" stroke-width="${f(w)}"${extra}/>`;
const dot = (p, r, fill, extra = "") => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(r)}" fill="${fill}"${extra}/>`;
const poly = (pts, fill, stroke, w, extra = "") =>
  `<polygon points="${pts.map((p) => f(p[0]) + "," + f(p[1])).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${f(w)}" stroke-linejoin="round"${extra}/>`;
const text = (x, y, s, size, fill, anchor = "start") =>
  `<text x="${f(x)}" y="${f(y)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;

/* A group that fades from nothing at x = a to full at x = b. */
let fades = 0;
const fadeIn = (a, b, body) => {
  const id = "fade" + fades++;
  return `<defs><linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="${a}" y1="0" x2="${b}" y2="0">` +
    `<stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>` +
    `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#${id}g)"/></mask></defs>` +
    `<g mask="url(#${id})">${body}</g>`;
};

const mount = (body) => {
  document.getElementById("s").innerHTML =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" ` +
    `font-family="'Instrument Sans', sans-serif" font-weight="600" letter-spacing="-0.01em">` +
    `<rect width="${W}" height="${H}" fill="${GROUND}"/>${body}</svg>`;
};

/* The road of the post's Figure 1 in one-point perspective. Seven lanes lie on a dotted plain and run away from the
   viewer, one lane a stage, and distance along a lane is calendar time. The lengths are those of the figure
   (blog/build.py): a point x across the road from the vanishing point, z away (z = 1 at the near edge) and h above
   the ground is drawn at P(x, z, h). */
const ZF = 1.5;                    // z of the far end of the last stage in series
const GZ = 0.024;                  // the gap in z between the end of one stage in series and the start of the next
const SLABS = 4, GAP = 0.004;      // a stage in series is four slabs of work
const LA = 0.009, TAIL = 0.025;    // run together: the length in z of each stage before Release, and of Release
const ZL = ZF + 0.02, ZP = 1.027;  // the production line in series, and run together: 5% of the way to ZF

/* c: VX the vanishing point's x, Y0 the y of the near edge, HC the camera height, LANE0 the road's left edge from
   VX, LANEW a lane's width, PAD a slab's inset in its lane, HB and HA a slab's height in series and run together,
   dot the plain's dot radius at the near edge. */
function road(c) {
  const { VX, Y0, HC, LANE0: L0, LANEW: LW, PAD } = c;
  const VY = Y0 - HC, RIGHT = L0 + N * LW, sc = LW / 83, hair = 1.05 * sc;
  const P = (x, z, h = 0) => [VX + x / z, VY + (HC - h) / z];
  const zs = (k) => 1 + (k * (ZF - 1)) / N;
  const span = (k) => [L0 + k * LW + PAD, L0 + (k + 1) * LW - PAD, zs(k), zs(k + 1) - GZ];

  /* A slab of work: ground-coloured faces with hairline edges and a filled top. The side drawn is the one that
     faces the vanishing point. */
  const slab = (xa, xb, a, b, h, col) => {
    const xs = xa > 0 ? xa : xb < 0 ? xb : null;
    return (xs === null ? "" : poly([P(xs, a), P(xs, b), P(xs, b, h), P(xs, a, h)], GROUND, col, hair)) +
      poly([P(xa, a), P(xb, a), P(xb, a, h), P(xa, a, h)], GROUND, col, hair) +
      poly([P(xa, a, h), P(xb, a, h), P(xb, b, h), P(xa, b, h)], col, col, hair);
  };

  return {
    P, zs, span, sc,

    /* The plain: a square grid of dots on the ground, four columns to a lane. Each row is one dotted line from
       x = x0 to x1, and the rows fade to nothing between z = fog[0] and fog[1]. */
    plain({ z0 = 1, fog = [1.33, 1.63], x0 = 0, x1 = W } = {}) {
      const step = LW / 4, dz = step / (2.55 * HC);
      let rows = "";
      for (let i = Math.ceil((z0 - 1) / dz); 1 + i * dz < fog[1]; i++) {
        const z = 1 + i * dz, alpha = 1 - sm((z - fog[0]) / (fog[1] - fog[0]));
        if (alpha <= 0.03) continue;
        const s = step / z, y = VY + HC / z;
        let xs = VX + (L0 + step / 2) / z;
        xs -= Math.ceil((xs - x0 + s) / s) * s;
        rows += `<line x1="${f(xs)}" y1="${f(y)}" x2="${f(x1 + s)}" y2="${f(y)}" stroke-width="${f((2 * c.dot) / z)}" ` +
          `stroke-dasharray="0.01 ${f(s - 0.01)}" opacity="${f(alpha)}"/>`;
      }
      return `<g stroke="${DIM}" stroke-linecap="round">${rows}</g>`;
    },

    /* The lane lines and the near edge. */
    lanes() {
      let g = "";
      for (let i = 0; i <= N; i++) g += line(P(L0 + i * LW, 1), P(L0 + i * LW, ZF + 0.03), "rgba(241,241,241,.3)", hair);
      return g + line(P(L0, 1), P(RIGHT, 1), "rgba(241,241,241,.44)", hair);
    },

    /* The production line at z, a little wider than the road. Returns [svg, its right end]. */
    production(z, color, w, extra = "") {
      const a = P(L0 - 12 * sc, z), b = P(RIGHT + 12 * sc, z);
      return [line(a, b, color, w, extra), b];
    },

    /* The stages in series: four white slabs to a stage, one stage after another into the distance. */
    series() {
      let g = "";
      for (let k = N - 1; k >= 0; k--) {
        const [xa, xb, za, zb] = span(k), ln = (zb - za - (SLABS - 1) * GAP) / SLABS;
        for (let i = SLABS - 1; i >= 0; i--) g += slab(xa, xb, za + i * (ln + GAP), za + i * (ln + GAP) + ln, c.HB, WHITE);
      }
      return g + this.production(ZL, YELLOW, 1.6 * sc)[0];
    },

    /* A dashed outline where each stage stood in series, and where production was. */
    ghosts() {
      const dashed = ` stroke-dasharray="${f(4 * sc)} ${f(3.5 * sc)}" opacity=".85"`;
      let g = "";
      for (let k = 0; k < N; k++) {
        const [xa, xb, za, zb] = span(k);
        g += poly([P(xa, za), P(xb, za), P(xb, zb), P(xa, zb)], "none", GREY, 1.3 * sc, dashed);
      }
      return g + this.production(ZL, GREY, 1.3 * sc, dashed)[0];
    },

    /* The stages run together: a yellow slab in every lane at the near edge, and the production line behind them. */
    together() {
      let g = "";
      for (let k = 0; k < N; k++) {
        const [xa, xb] = span(k);
        g += slab(xa, xb, 1, 1 + (k === N - 1 ? TAIL : LA), c.HA, YELLOW);
      }
      return g + this.production(ZP, YELLOW, 2.1 * sc)[0];
    },

    /* The stages on their way from series to run together. e[k] is how far stage k has come, from 0 in series to
       1 at the near edge, and was[k] is how far it had come a moment before. A stage slides forward, shortens and
       turns yellow when it arrives, and three lines behind it show where it has just been. The production line
       has come forward by `come`. */
    moving(e, was, come) {
      const lerp = (a, b, t) => a + (b - a) * t;
      let g = "";
      for (let k = N - 1; k >= 0; k--) {
        const [xa, xb, za0, zb0] = span(k), end = 1 + (k === N - 1 ? TAIL : LA);
        const za = lerp(za0, 1, e[k]), zb = lerp(zb0, end, e[k]), h = lerp(c.HB, c.HA, e[k]);
        const gap = GAP * (1 - sm(e[k] / 0.7)), ln = (zb - za - (SLABS - 1) * gap) / SLABS;
        const col = e[k] > 0.8 ? YELLOW : WHITE, zWas = lerp(zb0, end, was[k]);
        if (zWas - zb > 0.002) for (const t of [0.2, 0.5, 0.8]) g += line(P(lerp(xa, xb, t), zb), P(lerp(xa, xb, t), zWas), col, hair);
        for (let i = SLABS - 1; i >= 0; i--) g += slab(xa, xb, za + i * (ln + gap), za + i * (ln + gap) + ln, h, col);
      }
      return g + this.production(lerp(ZL, ZP, come), YELLOW, lerp(1.6, 2.1, come) * sc)[0];
    },

    /* The constraints that hold the stages in series. Each is { at: [x, y], stages: [...], links: [...] }: a cable
       runs from the anchor to the near right corner of each stage it holds, and to the hand-off after each link. */
    cables(forces) {
      let g = "";
      for (const fc of forces) {
        for (const k of fc.stages || []) {
          const to = P(L0 + (k + 1) * LW - PAD, zs(k), c.HB);
          g += line(fc.at, to, WHITE, 1.25 * sc) + dot(to, 2.4 * sc, WHITE);
        }
        for (const k of fc.links || []) {
          const x = L0 + (k + 1) * LW, to = P(x, zs(k + 1) - GZ / 2, c.HB);
          g += line(P(x - PAD, zs(k + 1) - GZ, c.HB), P(x + PAD, zs(k + 1), c.HB), WHITE, 2 * sc) +
            line(fc.at, to, WHITE, 1.25 * sc) + dot(to, 2.4 * sc, WHITE);
        }
        g += dot(fc.at, 3.6 * sc, WHITE);
      }
      return g;
    },
  };
}
