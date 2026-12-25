/* What phase 1 shows, moment by moment, against the voice: the drawings of parts 1 and 2, then the console screens
   of part 3, each pinned to the sentence that speaks about it, with the spotlight on the part being spoken about.
   S(id, dt) is dt seconds into sentence id, E(id, dt) dt seconds after it ends, Wd(id, word) the moment the voice
   reaches the word. */
(function () {
  const { S, E, Wd, D } = window.FILMKIT, FX = window.FX;
  const fx = [], graphics = [], shots = [], spots = [];
  const shot = (rec, t, pins) => shots.push({ rec, t, pins });
  const spot = (rec, box, t0, t1, o = {}) => spots.push({ rec, box, t0, t1, ...o });

  /* Part 1: the plain. */
  const p2 = S('2.1') - 1.6;
  const P1 = { t0: 0, t1: p2 + 0.4, lit: [Wd('1.1', 'lending'), Wd('1.1', 'hiring'), Wd('1.1', 'customer'), Wd('1.1', 'assistants')],
    regions: Wd('1.2', 'regulations', -0.2), lines: [Wd('1.2', 'every place'), Wd('1.2', 'every place', 0.3), Wd('1.2', 'it serves'), Wd('1.2', 'it serves', 0.3)],
    marks: S('1.3', 0.3), back: S('1.4', -0.3), headline: S('1.4', 0.4), light: S('1.5', 0.2),
    rings: [Wd('1.5', 'applies'), Wd('1.5', 'every system'), Wd('1.5', 'tests'), Wd('1.5', 'enforces')] };
  fx.push(FX.plain(P1));
  graphics.push([0, P1.t1]);

  /* Part 2: the people. */
  const p3 = S('3.1') - 1.6;
  // The people cross-fade with the plain before them and with the Programs screen after them.
  fx.push(FX.people({ t0: p2 - 0.2, t1: p3 + 1.0, up: p2 + 0.2,
    lit: { col0: Wd('2.2', 'owns'), col1: Wd('2.3', 'sets'), impl: S('2.4', 0.2), col2: S('2.5', 0.1), band: S('2.6', 0.1) } }));
  graphics.push([p2, p3 + 0.4]);

  /* Part 3: the programs. */
  shot('programs', p3);
  spot('programs', 'colSystems', Wd('3.2', 'AI systems'), Wd('3.2', 'share an owner') - 0.05);
  spot('programs', 'colOwner', Wd('3.2', 'share an owner'), E('3.2', 0.3));
  spot('programs', 'rowLending', Wd('3.3', 'consumer lending'), Wd('3.3', 'hiring') - 0.05);
  spot('programs', 'rowHiring', Wd('3.3', 'hiring'), Wd('3.3', 'internal') - 0.05);
  spot('programs', 'rowInternal', Wd('3.3', 'internal'), Wd('3.3', 'workplace') - 0.05);
  spot('programs', 'rowWorkplace', Wd('3.3', 'workplace'), E('3.3', 0.3));

  shot('lending', S('3.4') - 0.9);
  const facts = [['owner', 'its owner'], ['compliance', 'head of compliance'], ['offered', 'where'], ['sectors', 'sectors'], ['corporate', 'corporate set']];
  facts.forEach(([box, word], i) => spot('lending', box, Wd('3.4', word), i + 1 < facts.length ? Wd('3.4', facts[i + 1][1]) - 0.05 : Wd('3.5', 'published') - 0.05));
  spot('lending', 'corporate', Wd('3.5', 'published'), E('3.5', 0.3));

  shot('step1', S('3.6') - 0.9);
  spot('step1', 'namePurpose', S('3.7', 0.2), E('3.7', 0.3));

  const scroll2 = Wd('3.8', 'and each', -0.9);
  shot('step2', S('3.8') - 0.8, { note: scroll2 });
  spot('step2', 'inProgram', Wd('3.8', 'systems'), scroll2 - 0.35);
  spot('step2', 'note', scroll2 + 0.95, E('3.8', 0.4));

  const scroll3 = S('3.9', 0.1);
  shot('step3', S('3.9') - 1.1, { groups: scroll3 });
  spot('step3', 'offered', Wd('3.9', 'where'), Wd('3.9', 'sectors') - 0.05);
  spot('step3', 'sectors', Wd('3.9', 'sectors'), Wd('3.9', "company's") - 0.05);
  spot('step3', 'role', Wd('3.9', "company's"), E('3.9', 0.4));
  spot('step3', 'regulatory', S('3.10', 0.1), E('3.10', 0.4));

  const scroll4 = Wd('3.11', 'program owner', 0.7);
  shot('step4', S('3.11') - 0.9, { compliance: scroll4 });
  spot('step4', 'owner', Wd('3.11', 'program owner'), scroll4 - 0.1);
  spot('step4', 'compliance', scroll4 + 1.9, E('3.11', 0.3));

  shot('signers', S('3.12') - 0.7);
  spot('signers', 'rule', S('3.12', 0.1), E('3.12', 0.6));

  shot('step5', S('3.13') - 0.8);
  spot('step5', 'program', Wd('3.13', 'whole setup'), Wd('3.13', 'program owner') - 0.4);
  shot('lock', Wd('3.13', 'program owner', -0.3));
  spot('lock', 'lock', Wd('3.13', 'activates', -0.1), E('3.13', 0.5));

  shot('programs', S('3.14') - 1.0);
  fx.push(FX.takeaway({ t0: S('3.14', 0.2), t1: D.end + 3.6, at: S('3.14', 0.4) }));
  // The card comes in as the Programs screen goes, so the picture never empties.
  fx.push(FX.next({ t0: D.end + 3.1, t1: D.total }));
  graphics.push([D.end + 3.6, D.total + 1]);

  window.SHOTS = { fx, graphics, shots, spots, plainAt: FX.plainAt(P1) };
})();
