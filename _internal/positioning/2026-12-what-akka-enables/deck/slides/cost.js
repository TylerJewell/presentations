/* The cost of change, in one picture: what the tokens are spent on with its cost to date, then Akka Optimize, then the
   models it routes the work to. The costs are sample figures. The headline and the two group names are Tyler's words. */
(function () {
  const M = window.Mock, Y = '#FFCE4A', INK = '#F1F1F1', SOFT = '#c4c4c4', HAIR = 'rgba(241,241,241,.22)', LINE = 'rgba(241,241,241,.5)';
  const svg = (root, body) => M.mount(root, `<div style="position:absolute;left:0;top:0;width:1920px;height:1080px"><svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">${body}</svg></div>`).root;
  const head = (root, a, b) => { M.dotGrid(root); return Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), [a, `<span class="tk-y">${b}</span>`]); };
  const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.c || INK}" font-family="Instrument Sans" font-weight="${o.w || 700}" font-size="${o.s || 34}" letter-spacing="${o.ls || '-.02em'}" text-anchor="${o.a || 'start'}">${s}</text>`;
  const label = (x, y, s, a) => text(x, y, s.toUpperCase(), { s: 20, w: 600, c: '#a8a8a8', ls: '.14em', a });

  const GROUPS = [
    ['Creating new code', 412, [['Notices modernization', '$311.91'], ['Claims intake', '$42.80'], ['Fraud review', '$11.30']]],
    ['Changing what you use AI for', 692, [['Loan decisions', '$1,940'], ['Customer service agent', '$2,710']]],
  ];
  const MODELS = [['Large model', 21], ['Mid-size model', 17], ['Small model', 13], ['Your model, trained on your data', 10]];
  registerSlide({
    id: 'cost', act: 'risk', title: 'Akka Optimize manages the cost of change', transition: 'cross',
    beats: [{ t: 4.5, say: "Draft." }],
    render(root) {
      this.head = head(root, 'Akka Optimize manages', 'the cost of change.');
      const X1 = 760, NX = 900, NW = 270, NY = 640;
      this.left = GROUPS.map(([name, y, rows]) => svg(root, `${text(150, y, name, { s: 34 })}<path d="M150 ${y + 22}H${X1}" stroke="${LINE}" stroke-width="1.5"/>
        ${rows.map(([n, c], i) => text(150, y + 64 + i * 52, n, { s: 28, w: 500, c: SOFT }) + text(X1, y + 64 + i * 52, c, { s: 28, c: Y, a: 'end' })).join('')}`));
      const yc = GROUPS.map(([, y, r]) => y + 22 + r.length * 26);
      this.mid = svg(root, `${yc.map((y) => `<path d="M${X1 + 24} ${y}C${X1 + 90} ${y} ${NX - 70} ${NY} ${NX} ${NY}" stroke="${Y}" stroke-width="2"/>`).join('')}
        <rect x="${NX}" y="${NY - 52}" width="${NW}" height="104" rx="10" stroke="${Y}" stroke-width="2.5" fill="#000"/>${text(NX + NW / 2, NY + 11, 'Akka Optimize', { s: 32, a: 'middle' })}
        ${label(NX + NW / 2, NY + 92, 'Routes and trains', 'middle')}`);
      this.right = svg(root, MODELS.map(([n, r], i) => {
        const y = 430 + i * 140, own = i === 3, c = own ? Y : LINE;
        return `<path d="M${NX + NW} ${NY}C${NX + NW + 90} ${NY} 1250 ${y} 1330 ${y}" stroke="${c}" stroke-width="${own ? 2.5 : 1.5}"/><rect x="${1354 - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="3" stroke="${own ? Y : INK}" stroke-width="2" fill="#000"/>
          ${own ? text(1396, y + 2, 'Your model', { s: 30 }) + text(1396, y + 38, 'Trained on your data', { s: 26, w: 500, c: SOFT }) : text(1396, y + 11, n, { s: 30 })}`;
      }).join(''));
    },
    at(t) {
      Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
      [...this.left, this.mid, this.right].forEach((el, i) => M.rise(el, t, 1.4 + i * 0.45, { dy: 10, dur: 0.6, fade: 0.5 }));
    },
  });
})();
