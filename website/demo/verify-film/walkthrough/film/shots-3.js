/* What phase 3 shows, moment by moment, against the voice: Akka Specify creating the implementations and the risk
   team's tests (part 7), then the two signatures and the handoff to engineering (part 8). */
(function () {
  const { S, E, Wd, D } = window.FILMKIT, FX = window.FX;
  const fx = [], graphics = [], shots = [], spots = [];
  const shot = (rec, t, pins) => shots.push({ rec, t, pins });
  const spot = (rec, box, t0, t1, o = {}) => spots.push({ rec, box, t0, t1, ...o });
  const drawing = (d) => { fx.push(d); graphics.push([d.t0 + 0.6, d.t1 - 0.6]); };

  /* Part 7: the implementations, and the risk team's tests. */
  drawing(FX.specify({ t0: 0, t1: S('7.6') - 0.4, bundle: S('7.1', 0.2), spec: S('7.2', 0.1), tests: Wd('7.3', 'evaluations', -0.3),
    runtime: Wd('7.4', 'guardrails', -0.3), staging: Wd('7.5', 'in staging', -0.3) }));
  shot('redteam', S('7.6') - 1.0);
  spot('redteam', 'table', Wd('7.6', 'attacks'), E('7.6', 0.2));
  spot('redteam', 'rt1', S('7.7', 0.1), Wd('7.7', 'and none', -0.05));
  spot('redteam', 'rt2', Wd('7.7', 'and none'), E('7.7', 0.3));
  shot('evals', S('7.8') - 0.8);
  spot('evals', 'table', Wd('7.8', 'scores'), E('7.8', 0.2));
  spot('evals', 'plain', S('7.9', 0.1), E('7.9', 0.3));
  shot('impl', S('7.10') - 0.9);
  spot('impl', 'evidence', Wd('7.10', 'recorded'), E('7.10', 0.2));
  spot('impl', 'none', S('7.11', 0.1), E('7.11', 0.4));

  /* Part 8: the two signatures, and the handoff. */
  shot('bundleLA', S('8.1') - 1.6);
  spot('bundleLA', 'sigs', Wd('8.1', 'two signatures'), E('8.1', 0.2));
  spot('bundleLA', 'bundleSig', S('8.2', 0.1), E('8.2', 0.3));
  shot('impl', S('8.3') - 0.9);
  spot('impl', 'evidence', Wd('8.3', 'pre-production evidence'), Wd('8.3', 'or an exception', -0.05));
  spot('impl', 'exc', Wd('8.3', 'or an exception'), E('8.3', 0.3));
  drawing(FX.handoff({ t0: S('8.4') - 1.0, t1: S('8.7') - 0.4, send: S('8.4', 0.2), eng: S('8.5', 0.1), plat: S('8.6', 0.1) }));
  shot('exception', S('8.7') - 1.0);
  spot('exception', 'form', Wd('8.7', 'proposes'), Wd('8.7', 'second person', -0.05));
  spot('exception', 'second', Wd('8.7', 'second person'), E('8.7', 0.3));
  shot('bundleLOA', S('8.8') - 0.9);
  spot('bundleLOA', 'head', S('8.8', 0.1), E('8.8', 0.6));

  drawing(FX.takeawayCard({ t0: D.end + 0.4, t1: D.end + 4.0, text: 'Every control is implemented and tested before engineering receives it.' }));
  fx.push(FX.next({ t0: D.end + 3.5, t1: D.total, title: 'In production, and after' }));
  graphics.push([D.end + 3.6, D.total + 1]);

  window.SHOTS = { fx, graphics, shots, spots, plainAt: () => 0 };
})();
