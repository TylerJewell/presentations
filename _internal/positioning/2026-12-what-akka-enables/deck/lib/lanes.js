/* Four lanes, one for each kind of change: its marks travel into its own factory, and a line says what the factory does.
   The factories slide shows this picture, and the two slides after it send the same marks along the stations.
   Lanes.draw(slide, root) mounts it as slide.lanes and slide.dots; Lanes.move(slide, show) places the marks from
   slide.clock, where show(i) is the opacity of lane i's marks. The lines about each factory are drafts. */
(function () {
  const M = window.Mock, Y = '#FFCE4A', INK = '#F1F1F1', SOFT = '#c4c4c4', HAIR = 'rgba(241,241,241,.22)', LINE = 'rgba(241,241,241,.5)';
  const MARK = [
    (x, y) => `<path d="M${x - 8} ${y}h16M${x} ${y - 8}v16" stroke="${Y}" stroke-width="3.6"/>`,
    (x, y) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="${Y}"/>`,
    (x, y) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${Y}"/>`,
    (x, y) => `<path d="M${x} ${y - 9}l7.5 3v6c0 4.5-3 7.5-7.5 9.6c-4.5-2.1-7.5-5.1-7.5-9.6v-6z" fill="${Y}"/>`,
  ];
  const svg = (root, body) => M.mount(root, `<div style="position:absolute;left:0;top:0;width:1920px;height:1080px"><svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">${body}</svg></div>`).root;
  const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.c || INK}" font-family="Instrument Sans" font-weight="${o.w || 700}" font-size="${o.s || 34}" letter-spacing="${o.ls || '-.02em'}" text-anchor="${o.a || 'start'}">${s}</text>`;
  const LANES = [
    ['Patches', 'Applies each patch and tests the system again.'],
    ['Modernization', 'Compares the new system with the original.'],
    ['New ideas', 'Turns an idea into a specification, then a system.'],
    ['Policies', 'Checks every system against the new policy.'],
  ];
  function drawLanes(self, root) {
    self.lanes = LANES.map(([name, does], i) => {
      const y = 412 + i * 152, fx = 760, g = y + 46;
      const plant = `<path d="M${fx} ${g}V${y - 16}L${fx + 44} ${y - 44}V${y - 16}L${fx + 88} ${y - 44}V${y - 16}L${fx + 132} ${y - 44}V${y - 16}H${fx + 150}V${y - 58}H${fx + 172}V${g}Z" stroke="${Y}" stroke-width="2.5" stroke-linejoin="round" fill="#000"/>
        ${[0, 1, 2].map((k) => `<rect x="${fx + 20 + k * 44}" y="${y + 8}" width="20" height="16" stroke="${Y}" stroke-width="2"/>`).join('')}`;
      return svg(root, `${text(150, y + 14, name, { s: 40 })}<path d="M470 ${y + 2}H${fx}" stroke="${LINE}" stroke-width="1.5" stroke-dasharray="4 7"/>
        <path d="M${fx + 172} ${y + 2}H1020" stroke="${Y}" stroke-width="2"/>${plant}
        ${text(1050, y + 12, does, { s: 30, w: 500 })}${i < 3 ? `<path d="M150 ${y + 78}H1770" stroke="${HAIR}" stroke-width="1"/>` : ''}`);
    });
    self.dots = LANES.map((_, i) => [0, 1, 2, 3].map(() => svg(root, MARK[i](20, 20))));
  }
  /* the marks travel into the factories on the live clock, so they keep moving through a dissolve */
  function moveMarks(self, show) {
    const live = self.clock;
    self.dots.forEach((row, i) => row.forEach((el, j) => {
      const f = ((live / 6 + j / 4 + i * 0.09) % 1 + 1) % 1;
      el.style.transform = `translate(${464 + f * 262}px, ${394 + i * 152}px)`;
      el.style.opacity = show(i) * Math.min(1, f / 0.05, (1 - f) / 0.05);
    }));
  }
  /* the four kinds of change as the inputs of a box whose left edge is at x BX and whose middle is at y Y: slide.ins are
     the names with their marks, slide.lin the lines that join them to the box, drawn in the slide's own svg */
  function drawInputs(self, root, lines, { Y: cy, BX }) {
    const ys = [-84, -28, 28, 84].map((d) => cy + d), from = [332, 432, 363, 326];
    self.ins = LANES.map(([name], i) => M.mount(root, `<div class="in" style="top:${ys[i] - 20}px;height:40px"><svg width="24" height="24" viewBox="-12 -12 24 24">${MARK[i](0, 0)}</svg><span>${name}</span></div>`).root);
    self.lin = ys.map((y, i) => M.svg('path', { d: `M${from[i]} ${y} H470 C505 ${y},${BX - 25} ${cy},${BX} ${cy}` }, lines));
  }
  window.Lanes = { MARK, draw: drawLanes, move: moveMarks, inputs: drawInputs };
})();
