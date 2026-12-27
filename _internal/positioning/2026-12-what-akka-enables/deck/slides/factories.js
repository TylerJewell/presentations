/* A factory for each kind of change. Four lanes set in one after another, one for each kind of change named on the change
   slide, with the same marks. The marks keep travelling into the factories on the live clock. The picture is
   lib/lanes.js. */
(function () {
  const M = window.Mock;
  registerSlide({
    id: 'factories', act: 'specify', title: 'Akka Specify creates factories for managing change', transition: 'cross',
    beats: [{ t: 4.5, say: "Draft." }],
    render(root) { 
      M.dotGrid(root);
      this.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), ['Akka Specify creates factories', '<span class="tk-y">for managing change.</span>']);
      Lanes.draw(this, root);
    },
    at(t) {
      Talk.linesAt(this.head, t, 0.7, 0.14, 1.1);
      this.lanes.forEach((el, i) => M.rise(el, t, 1.4 + i * 0.35, { dy: 10, dur: 0.6, fade: 0.5 }));
      Lanes.move(this, (i) => M.prog(t, 2 + i * 0.35, 0.5));
    },
  });
})();
