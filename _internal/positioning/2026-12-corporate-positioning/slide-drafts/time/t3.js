/* T3. The path of T1 with a unit label and customer results at its end. The unit rolls from Years to Hours and the two
   results roll to the new pair when the waits have closed. A dashed outline keeps the old length and the word Years. */
registerSlide({
  id: 't3', act: 'legacy', title: 'Time to production, before and now', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. The path to production is measured in years. Verizon took two years and Swiggy a year and a half." },
    { t: 9.0, say: "Draft. AI coding tools alone shorten the work, and the waits keep the path long." },
    { t: 13.0, say: "Draft. With Akka the waits close and the unit becomes hours. John Hancock took twelve hours and a major airline thirty-six." },
  ],
  OLD: ['Verizon 2 yrs', 'Swiggy 1.5 yrs'], NEW: ['John Hancock 12 hrs', 'A major airline 36 hrs'],
  render(root) {
    const X = CX, Y = TP.Y, SH = TP.SH;
    TP.render(this, root, { id: 'sl-t3', l1: 'AI (with Akka) is accelerating', l2: 'time to production',
      sub: 'AI shortens the work and Akka removes the waits.', wb: 175, wa: 100, wt: 112, alx: 1458 });
    Mock.style('t3-css', `.t3-u { font: 700 64px/1 var(--sans); } .t3-r { font: 500 27px/1.2 var(--sans); }`);
    const roll = (cls, st, a, b, h) => {
      const box = X.add(root, 'tp-rb ' + cls, st + `;height:${h}px`, `<div class="o" style="height:${h}px;line-height:${h}px;color:var(--soft-grey)">${a}</div><div class="n" style="height:${h}px;line-height:${h}px;color:var(--yellow)">${b}</div>`);
      return box;
    };
    this.u = roll('t3-u', `top:${Y - 110}px;width:260px`, 'Years', 'Hours', 70);
    this.ug = X.add(root, 't3-u', `left:${this.G0.end - 14}px;top:${Y + 10}px;height:70px;line-height:70px;color:var(--soft-grey);transform:translateX(-100%)`, 'Years');
    this.r = [0, 1].map((i) => roll('t3-r', `top:${Y + 8 + i * 44}px;width:330px`, this.OLD[i], this.NEW[i], 40));
  },
  at(t) {
    const M = Mock, X = CX, Y = TP.Y;
    const fl = TP.at(this, t);
    const x = fl.end + 30, roll = M.p(t, X.B2 + 2.8, 1.0, 'inOutCubic');
    const set = (box, h, v) => {
      box.querySelector('.o').style.transform = `translateY(${-v * h}px)`; box.querySelector('.n').style.transform = `translateY(${-v * h}px)`;
      box.querySelector('.o').style.opacity = 1 - v;
    };
    X.place(this.u, x, Y - 110); set(this.u, 70, roll);
    this.u.style.opacity = M.prog(t, 4.2, 0.5);
    this.ug.style.opacity = 0.35 * M.prog(t, X.B2 + 3.4, 0.6);
    this.r.forEach((box, i) => {
      X.place(box, x, Y + 8 + i * 44); set(box, 40, M.p(t, X.B2 + 2.8 + i * 0.25, 1.0, 'inOutCubic'));
      box.style.opacity = M.prog(t, 4.3 + i * 0.2, 0.5);
    });
  },
});
