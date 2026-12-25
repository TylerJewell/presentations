/* Concept 13. After cutover. Ten rebuilt systems stand in a row, each linked to its own specification above it. On the first
   beat they build in grey. On the second beat one security patch appears at the top and a line from it reaches every
   specification in turn, and each specification turns yellow as the line arrives. On the third beat the change runs down
   each link and every system turns yellow and takes a check mark, in a ripple from the centre outward. */
registerSlide({
  id: 'c13', act: 'legacy', title: 'One security patch reaches every system', transition: 'cross',
  beats: [
    { t: 5.0, say: "Draft. After cutover, each rebuilt system keeps its specification." },
    { t: 9.0, say: "Draft. One security patch is applied to the specifications, and the line reaches every one." },
    { t: 13.0, say: "Draft. Every system is patched from its specification." },
  ],
  N: 10, CX0: 520, PX: 134, YP: 410, YS: 590, YY: 730,

  render(root) {
    const X = CX, M = Mock, { N, CX0, PX, YP, YS, YY } = this;
    X.head(this, root, 'One security patch', 'reaches every system.', 'Each rebuilt system keeps its specification, so one change applies everywhere.', 'sl-c13');
    this.mid = CX0 + (N - 1) * PX / 2;
    this.pt = X.add(root, 'cx-tx', `left:${this.mid - 150}px;top:${YP}px;width:300px;height:56px;border:2px solid var(--yellow);border-radius:28px;display:flex;align-items:center;justify-content:center;color:var(--yellow);background:rgba(255,206,74,.12)`, 'Security patch');
    this.l1 = X.add(root, 'cx-lb', `left:150px;top:${YS + 18}px`, 'Specification');
    this.l2 = X.add(root, 'cx-lb', `left:150px;top:${YY + 22}px`, 'Systems');
    const svg = M.svg('svg', { width: 1920, height: 1080, viewBox: '0 0 1920 1080', style: 'position:absolute;left:0;top:0;pointer-events:none' }, root);
    this.fan = Array.from({ length: N }, (_, i) => {
      const x = CX0 + i * PX;
      return M.svg('path', { d: `M${this.mid},${YP + 58} C${this.mid},${YP + 130} ${x},${YP + 110} ${x},${YS - 6}`, fill: 'none', stroke: '#FFCE4A', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    });
    this.dc = Array.from({ length: N }, (_, i) => X.add(root, '', `left:${CX0 + i * PX - 24}px;top:${YS}px;width:48px;height:62px;border:2px solid;border-radius:5px`,
      '<div class="cx-a" style="left:9px;top:12px;width:26px;height:0;border-top:2px solid currentColor"></div><div class="cx-a" style="left:9px;top:24px;width:26px;height:0;border-top:2px solid currentColor"></div><div class="cx-a" style="left:9px;top:36px;width:16px;height:0;border-top:2px solid currentColor"></div>'));
    this.lk = Array.from({ length: N }, (_, i) => X.add(root, '', `left:${CX0 + i * PX}px;top:${YS + 62}px;width:0;height:${YY - YS - 62}px;border-left:2px solid`));
    this.sy = Array.from({ length: N }, (_, i) => X.add(root, '', `left:${CX0 + i * PX - 50}px;top:${YY}px;width:100px;height:70px;border:2px solid;border-radius:8px`,
      '<svg class="cx-a" style="left:34px;top:19px" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#FFCE4A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17l8 8 14-17"/></svg>'));
    this.ck = this.sy.map((e) => e.firstChild);
  },

  at(t) {
    const M = Mock, X = CX, { N } = this;
    X.headAt(this, t);
    M.fade(this.l1, t, 1.6, 0.5); M.fade(this.l2, t, 1.6, 0.5);
    M.rise(this.pt, t, X.B1 + 0.4, { dy: 10 });
    for (let i = 0; i < N; i++) {
      const s = 1.9 + i * 0.25, c = Math.abs(i - (N - 1) / 2);
      const fan = M.draw(this.fan[i], t, X.B1 + 1.2 + i * 0.2, 0.9, 'inOutCubic');
      const sp = M.prog(t, X.B1 + 1.9 + i * 0.2, 0.4);
      const rip = M.prog(t, X.B2 + 0.4 + c * 0.35, 0.5);
      const dc = this.dc[i], lk = this.lk[i], sy = this.sy[i];
      dc.style.opacity = M.prog(t, s, 0.4); lk.style.opacity = M.prog(t, s + 0.2, 0.4); sy.style.opacity = M.prog(t, s + 0.3, 0.4);
      dc.style.background = X.mix(X.GF, X.YF, sp); dc.style.borderColor = X.mix(X.GB, X.YB, sp);
      dc.style.color = X.mix(X.GB, X.YB, sp);
      lk.style.borderColor = X.mix(X.GB, X.YB, rip);
      sy.style.background = X.mix(X.GF, X.YF, rip); sy.style.borderColor = X.mix(X.GB, X.YB, rip);
      this.ck[i].style.opacity = rip;
      if (this.fan[i].style.opacity === '') this.fan[i].style.opacity = 1;
    }
  },
});
