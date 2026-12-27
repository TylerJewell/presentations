/* The change AI makes cheap to produce. The timeline slide's year line stands on the left, and beside each year there is
   one mark for each change, in four columns: patches, modernization, new ideas and policies. The years before 2026
   hold a few grey marks, and 2026 fills with yellow ones. The number of marks is illustrative. The line draws down
   from 2018 to the end of 2026 and each year's marks appear as it reaches them. 2027 arrives on the timeline slide.

   The line, its years and its month ticks use the timeline slide's classes and positions (collapse.js), so the
   dissolve between the two slides leaves them still. The headline is Tyler's. */
(function () {
  const M = window.Mock, Y = '#FFCE4A', INK = '#F1F1F1', GREY = '#8f8f8f';
  /* the year ticks of the timeline slide */
  const T = { 2018: 345, 2019: 361, 2020: 379, 2021: 399, 2022: 421, 2023: 445, 2024: 472, 2025: 510, 2026: 553, 2027: 918 };
  const KINDS = ['Patches', 'Modernization', 'New ideas', 'Policies'];
  /* one sharp mark for each kind, drawn about (x, y) */
  const MARK = [
    (x, y, c) => `<path d="M${x - 5} ${y}h10M${x} ${y - 5}v10" stroke="${c}" stroke-width="2.4"/>`,
    (x, y, c) => `<rect x="${x - 4.5}" y="${y - 4.5}" width="9" height="9" fill="${c}"/>`,
    (x, y, c) => `<circle cx="${x}" cy="${y}" r="4.8" fill="${c}"/>`,
    (x, y, c) => `<path d="M${x} ${y - 6}l5 2v4c0 3-2 5-5 6.4c-3-1.4-5-3.4-5-6.4v-4z" fill="${c}"/>`,
  ];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const svg = (root, body) => M.mount(root, `<div style="position:absolute;left:0;top:0;width:1920px;height:1080px"><svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">${body}</svg></div>`).root;
  const head = (root, a, b) => { M.dotGrid(root); return Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), [a, `<span class="tk-y">${b}</span>`]); };
  const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.c || INK}" font-family="Instrument Sans" font-weight="${o.w || 700}" font-size="${o.s || 34}" letter-spacing="-.02em" text-anchor="${o.a || 'start'}">${s}</text>`;

  registerSlide({
    id: 'change', act: 'opening', title: 'AI makes change cheap to produce', transition: 'cross',
    beats: [{ t: 12.2, say: "Draft. The talk track for this slide is not written." }],
    render(root) {
      this.head = head(root, 'AI makes change', 'cheap to produce.');
      const G = [1]; for (let k = 1; k < 12; k++) G.push(G[k - 1] * 1.15);
      const sum = G.reduce((a, b) => a + b, 0);
      let y = T[2026];
      const months = G.slice(0, 11).map((g) => (y += (g / sum) * 365));
      /* the timeline slide's own classes, so both slides draw the line identically */
      root.classList.add('sl-col');
      const box = (cls, top, extra = '', inner = '') => M.mount(root, `<div class="${cls}" style="top:${top}px;${extra}">${inner}</div>`).root;
      this.line = [
        { y: 345, h: 208, el: box('yl', 345, 'height:208px') },
        { y: 553, h: 365, el: box('yl y', 553, 'height:365px') },
      ];
      this.months = months.map((m) => ({ y: m, el: box('mo', m) }));
      this.yrs = Object.keys(T).map(Number).filter((yr) => yr < 2027).map((yr) => ({ y: T[yr],
        el: box(`yr${yr === 2026 ? ' on' : ''}`, T[yr], '', `<div><span>${yr}</span><i></i></div>`) }));
      const COL = (k) => 330 + k * 366, N = 13, DX = 25;
      this.rows = [];
      const put = (yy, share, c) => {
        let b = '';
        for (let k = 0; k < 4; k++) {
          const order = [...Array(N).keys()].sort(() => rnd() - 0.5).slice(0, Math.max(1, Math.round(N * share)));
          order.forEach((i) => { b += MARK[k](COL(k) + 6 + i * DX, yy, c); });
        }
        this.rows.push({ y: yy, el: svg(root, b) });
      };
      [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025].forEach((yr, i) => put(T[yr], [.06, .06, .08, .1, .13, .18, .26, .38][i], GREY));
      for (let i = 0; i < 15; i++) put(566 + i * 24, Math.min(1, .42 + i * .045), Y);
      this.names = KINDS.map((k, i) => svg(root, text(COL(i), 975, k, { s: 38 })));
    },
    at(t) {
      Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
      /* the line reaches each y when the timeline slide's rows reach it (KEY in collapse.js), so both slides build at one
         pace: slowly through the early years, then faster and faster through 2026 */
      const KEY = [[1.0, 330], [5.8, 451], [8.4, 558], [10.0, 663], [10.9, 770], [11.5, 918]];
      const k = Math.max(1, KEY.findIndex(([s]) => t <= s)), end = t >= 11.5;
      const [[t0, y0], [t1, y1]] = end ? [[0, 918], [1, 918]] : [KEY[k - 1], KEY[k]];
      const tip = y0 + (y1 - y0) * M.clamp((t - t0) / (t1 - t0));
      this.line.forEach((l) => { l.el.style.transform = `scaleY(${M.clamp((tip - l.y) / l.h).toFixed(4)})`; });
      this.months.forEach((m) => { m.el.style.opacity = M.prog(tip, m.y - 6, 6); });
      this.yrs.forEach((r) => { r.el.style.opacity = M.prog(tip, r.y - 8, 8); });
      this.rows.forEach((r) => { r.el.style.opacity = M.prog(tip, r.y - 10, 10); });
      this.names.forEach((el, i) => M.rise(el, t, 1.2 + i * 0.12, { dy: 10, dur: 0.5, fade: 0.4 }));
    },
  });
})();
