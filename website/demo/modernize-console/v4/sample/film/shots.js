// Each scene opens on the whole console screen and plays its recording with the camera still. At the end the picture
// dissolves into the part the headline is about, and dissolves back to the whole screen.
(function () {
  'use strict';
  const { fit, D } = window.FILMKIT, FX = window.FX;
  const WIDE = { cx: 960, cy: 540, z: 1 };
  const layers = [], spots = [];
  D.layers.forEach((L, i) => {
    const shot = { seq: L.seq, pins: L.pins, cursorWin: [[L.pins[0][1], L.pins[L.pins.length - 1][1]]] };
    layers.push({ ...shot, t: i ? L.from : 0, fade: i ? 0.5 : 0, cam: WIDE });
    layers.push({ ...shot, t: L.into, fade: 0.6, cam: fit(L.part, 1.8, 40), cursorWin: [] });
    layers.push({ ...shot, t: L.out, fade: 0.6, cam: WIDE, cursorWin: [] });
  });
  // The station bar: Discover for probes and mocks, Conform for the exit condition.
  const third = D.scenes[2].start;
  const fx = [FX.bar({ t0: 0.3, t1: D.total - 0.1, at: (t) => (t < third - 0.3 ? 0 : Math.min(7, 7 * Math.min(1, (t - (third - 0.3)) / 1.6))) })];
  window.SHOTS = { layers, spots, fx };
})();
