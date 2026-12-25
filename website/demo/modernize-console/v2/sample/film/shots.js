// The style sample's two scenes. Each opens on the whole console screen, unscrolled. A scroll is the console's own,
// played one recorded frame for each frame of film. The camera moves only to go from the full screen into one
// drawing, and it comes back out to the full screen afterwards.
(function () {
  'use strict';
  const { N, S, B, fit, scene } = window.FILMKIT, FX = window.FX;
  const layers = [], spots = [], fx = [];
  const st = (id) => scene(id).start, en = (id) => scene(id).start + scene(id).len;
  const WIDE = { cx: 960, cy: 540, z: 1 };
  const FPS = 30;

  /* 1. The Ideas page, whole; then down to the Discover station, where the transcript streams and the findings
     arrive; then back up to the whole page. Every recorded frame plays for one frame of film. */
  const live0 = 3.5, liveN = N('live', -1);
  layers.push({ t: 0, fade: 0, cam: WIDE, cam2: null, seq: 'live', softFade: 0.6, pins: [[0, 0], [1, live0], [liveN, live0 + liveN / FPS]] });

  /* 2a. The Design page scrolls down to the architecture map, an entity opens, and its panel scrolls to the lifecycle.
     The camera goes into the lifecycle and comes back out. */
  const scroll0 = st(2) + 0.8, scrolled = N('arch', 'scrolled'), tray0 = S('2.5', -2.0), tray1 = tray0 + (N('arch', 'lifecycle') - N('arch', 'tray0') + 1) / FPS;
  layers.push({ t: st(2) - 0.25, fade: 0.5, cam: WIDE, cam2: fit(B('arch', 'lifecycle'), 1.75, 40), move: [tray1 + 0.4, tray1 + 2.4], back: [S('2.5', 'end', -0.7), S('2.5', 'end', 0.9)],
    seq: 'arch', cursorWin: [[S('2.4', -1.0), S('2.4', 1.4)]],
    pins: [[1, scroll0], [scrolled, scroll0 + scrolled / FPS], ['aim', S('2.4', -0.6)], ['entity', S('2.4', 0)], ['tray0', tray0], ['lifecycle', tray1]] });
  spots.push({ t0: S('2.4', 1.3), t1: tray0 - 0.5, box: B('arch', 'callers'), pad: 8, dim: 0.3 });

  /* 2b. The panel closes on the full screen, where the map shows what the entity is connected to; a workflow opens,
     and the camera goes into its steps and comes back out. */
  const steps = B('arch', 'steps'), shown = { x: steps.x, y: steps.y, w: steps.w, h: Math.min(steps.h, 1060 - steps.y) };
  layers.push({ t: S('2.6', -0.2), fade: 0, cam: WIDE, cam2: fit(shown, 1.6, 40), move: [S('2.7', 2.4), S('2.7', 4.4)], back: [en(2) - 3.4, en(2) - 1.8],
    seq: 'arch', cursorWin: [[S('2.7', -1.2), S('2.7', 1.4)]],
    pins: [['closed', S('2.6', -0.2)], ['aim2', S('2.7', -0.7)], ['workflow', S('2.7', 0)], [-1, en(2)]] });

  // The bar across the top marks the station being covered: Discover, then Plan.
  fx.push(FX.bar({ t0: 0.3, t1: en(2) - 0.1, at: (t) => (t < st(2) - 0.3 ? 0 : Math.min(3, 3 * Math.min(1, (t - (st(2) - 0.3)) / 1.6))) }));

  window.SHOTS = { layers, spots, fx };
})();
