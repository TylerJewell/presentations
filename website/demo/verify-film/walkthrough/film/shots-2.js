/* What phase 2 shows, moment by moment, against the voice: the program's bundles and the gateway (part 4), the six
   phases of cycle 1 (part 5), and the five kinds of control (part 6). S(id, dt) is dt seconds into sentence id,
   E(id, dt) dt seconds after it ends, Wd(id, word) the moment the voice reaches the word. */
(function () {
  const { S, E, Wd, D } = window.FILMKIT, FX = window.FX;
  const fx = [], graphics = [], shots = [], spots = [];
  const shot = (rec, t, pins) => shots.push({ rec, t, pins });
  const spot = (rec, box, t0, t1, o = {}) => spots.push({ rec, box, t0, t1, ...o });
  // A drawing from t0 to t1: the screen under it is hidden while it is up.
  const drawing = (d) => { fx.push(d); graphics.push([d.t0 + 0.6, d.t1 - 0.6]); };

  /* Part 4: bringing the systems in. */
  shot('members', 0);
  spot('members', 'bundles', Wd('4.1', 'bundle'), E('4.1', 0.2));
  spot('members', 'rowLA', Wd('4.2', 'Loan Applications'), Wd('4.2', 'Origination', -0.3));
  spot('members', 'rowLOA', Wd('4.2', 'Origination', -0.3), Wd('4.2', 'Servicing', -0.3));
  spot('members', 'rowLSA', Wd('4.2', 'Servicing', -0.3), E('4.2', 0.3));
  drawing(FX.members({ t0: S('4.3') - 1.0, t1: S('4.6') - 0.4, other: S('4.3', 0.3), gateway: Wd('4.4', 'gateway', -0.2), sdk: Wd('4.5', 'guardrails', -0.2) }));
  shot('gateway', S('4.6') - 1.0);
  spot('gateway', 'agents', Wd('4.6', 'how many agents'), Wd('4.6', 'and how many', -0.05));
  spot('gateway', 'direct', Wd('4.6', 'and how many'), E('4.6', 0.4));

  /* Part 5: cycle 1, phase by phase. */
  shot('cycle1', S('5.1') - 1.6);
  spot('cycle1', 'strip', Wd('5.1', 'six phases'), E('5.1', 0.2));
  spot('cycle1', 'facts', S('5.2', 0.2), E('5.2', 0.3));
  shot('assess', S('5.3') - 0.9);
  spot('assess', 'table', Wd('5.3', 'suggests'), E('5.3', 0.3));
  shot('find', S('5.4') - 0.9);
  spot('find', 'table', Wd('5.4', 'lists'), E('5.4', 0.3));
  const form = Wd('5.5', 'Akka Specify', -1.2);
  shot('author', S('5.5') - 0.9, { form });
  spot('author', 'risk', Wd('5.5', 'writes'), form - 0.35);
  spot('author', 'form', form + 2.5, E('5.5', 0.4));
  shot('assemble', S('5.6') - 0.9);
  spot('assemble', 'table', Wd('5.6', 'drafted'), E('5.6', 0.3));
  shot('review', S('5.7') - 0.9);
  spot('review', 'table', Wd('5.7', 'destination'), E('5.7', 0.2));
  spot('review', 'exc', S('5.8', 0.1), E('5.8', 0.3));
  shot('sign', S('5.9') - 0.9);
  spot('sign', 'table', Wd('5.9', 'signs'), E('5.9', 0.3));
  shot('phases', S('5.10') - 0.9);
  spot('phases', 'locked', Wd('5.10', 'locked'), E('5.10', 0.3));
  shot('cycle2', S('5.11') - 0.9);
  spot('cycle2', 'strip', Wd('5.11', 'next cycle'), E('5.11', 0.2));
  spot('cycle2', 'trigger', S('5.12', 0.2), E('5.12', 0.4));

  /* Part 6: five kinds of control, then the Controls board. */
  drawing(FX.kinds({ t0: S('6.1') - 1.6, t1: S('6.8') - 0.4, lit: ['6.2', '6.3', '6.4', '6.5', '6.6'].map((id) => S(id, 0.1)), split: S('6.7', 0.2) }));
  shot('controls', S('6.8') - 1.0);
  spot('controls', 'count', Wd('6.8', 'bundle'), Wd('6.8', 'of these', -0.05));
  spot('controls', 'type', Wd('6.8', 'of these'), E('6.8', 0.6));

  /* The takeaway, then the card that names phase 3. */
  drawing(FX.takeawayCard({ t0: D.end + 0.4, t1: D.end + 4.0, text: 'Each system’s controls are reviewed, signed, and kept current.' }));
  fx.push(FX.next({ t0: D.end + 3.5, t1: D.total, title: 'From controls to running code' }));
  graphics.push([D.end + 3.6, D.total + 1]);

  window.SHOTS = { fx, graphics, shots, spots, plainAt: () => 0 };
})();
