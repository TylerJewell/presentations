/* What phase 4 shows, moment by moment, against the voice: verdicts, Human and findings (part 9), a trigger (part 10),
   the trace and the evidence (part 11), and the recap (part 12). */
(function () {
  const { S, E, Wd, D } = window.FILMKIT, FX = window.FX;
  const fx = [], graphics = [], shots = [], spots = [];
  const shot = (rec, t, pins) => shots.push({ rec, t, pins });
  const spot = (rec, box, t0, t1, o = {}) => spots.push({ rec, box, t0, t1, ...o });
  const drawing = (d) => { fx.push(d); graphics.push([d.t0 + 0.6, d.t1 - 0.6]); };
  const FRAMES = (rec) => D.recs[rec].seq.length / 30;

  /* Part 9: in production. */
  shot('verdicts', 0);
  spot('verdicts', 'summary', S('9.1', 0.1), E('9.1', 0.3));
  shot('verdictRows', S('9.2') - 0.8);
  spot('verdictRows', 'rows', S('9.2', 0.2), E('9.2', 0.3));
  shot('verdict', S('9.3') - 0.9);
  spot('verdict', 'outcome', Wd('9.3', 'upheld'), Wd('9.3', 'where', -0.05));
  spot('verdict', 'env', Wd('9.3', 'where'), Wd('9.3', 'why', -0.05));
  spot('verdict', 'reason', Wd('9.3', 'why'), E('9.3', 0.4));
  shot('waiting', S('9.4') - 0.9);
  spot('waiting', 'tiles', Wd('9.4', 'wait'), E('9.4', 0.3));
  shot('event', S('9.5') - 0.9);
  spot('event', 'title', Wd('9.5', 'referred'), Wd('9.5', 'deadline', -0.05));
  spot('event', 'due', Wd('9.5', 'deadline'), E('9.5', 0.3));
  shot('officers', S('9.6') - 0.9);
  spot('officers', 'osei', Wd('9.6', 'flags'), E('9.6', 0.3));
  shot('findings', S('9.7') - 0.9);
  spot('findings', 'table', Wd('9.7', 'finding'), E('9.7', 0.3));
  shot('finding', S('9.8') - 0.9);
  spot('finding', 'owner', S('9.8', 0.1), Wd('9.8', 'closes', -0.05));
  spot('finding', 'close', Wd('9.8', 'closes'), E('9.8', 0.4));

  /* Part 10: when something changes. */
  shot('members', S('10.1') - 1.6);
  spot('members', 'triggers', Wd('10.1', 'review'), E('10.1', 0.2));
  spot('members', 'trCode', Wd('10.2', 'A code change'), Wd('10.2', 'new regulation', -0.05));
  spot('members', 'trCorpus', Wd('10.2', 'new regulation'), Wd('10.2', 'review date', -0.05));
  spot('members', 'trReview', Wd('10.2', 'review date'), E('10.2', 0.3));
  const items = S('10.4', -0.3);
  shot('trigger', S('10.3') - 0.9, { items });
  spot('trigger', 'changed', S('10.3', 0.2), items - 0.35);
  spot('trigger', 'items', items + FRAMES('trigger') + 0.1, E('10.4', 0.3));
  shot('cycle2', S('10.5') - 0.9);
  spot('cycle2', 'strip', S('10.5', 0.2), E('10.5', 0.4));

  /* Part 11: the trace, the evidence, and its uses. */
  const wf = E('11.1', -0.4);
  shot('trace', S('11.1') - 1.6, { waterfall: wf });
  spot('trace', 'facts', Wd('11.1', 'traces'), wf - 0.35);
  const w0 = wf + FRAMES('trace') + 0.1;
  spot('trace', 'waterfall', w0, Wd('11.2', 'the agent', -0.05));
  spot('trace', 'agent', Wd('11.2', 'the agent'), Wd('11.2', 'the model', -0.05));
  spot('trace', 'model', Wd('11.2', 'the model'), Wd('11.2', 'or tool', -0.05));
  spot('trace', 'tool1', Wd('11.2', 'or tool'), Wd('11.2', 'how long', -0.05));
  spot('trace', 'waterfall', Wd('11.2', 'how long'), E('11.2', 0.4));
  drawing(FX.record({ t0: S('11.3') - 1.0, t1: S('11.5') - 0.4, fill: S('11.3', 0.1), seal: Wd('11.3', 'tamper'),
    uses: ['compliance', 'internal audit', 'regulators', 'legal holds'].map((w) => Wd('11.4', w)) }));
  shot('regulation', S('11.5') - 1.0);
  spot('regulation', 'table', Wd('11.5', 'for each regulation'), E('11.5', 0.3));
  shot('pack', S('11.6') - 0.9);
  spot('pack', 'subject', Wd('11.6', 'program or a system'), Wd('11.6', 'chosen period', -0.05));
  spot('pack', 'dates', Wd('11.6', 'chosen period'), E('11.6', 0.3));
  shot('holds', S('11.7') - 0.9);
  spot('holds', 'holds', Wd('11.7', 'legal hold'), E('11.7', 0.4));

  /* Part 12: every program, then the recap and the closing card. */
  shot('programs4', S('12.1') - 1.6);
  const r = S('12.1'), len = E('12.1') - r;
  [0, 1, 2, 3].forEach((i) => spot('programs4', `row${i}`, r + 0.2 + (len * i) / 4, i < 3 ? r + 0.2 + (len * (i + 1)) / 4 - 0.05 : E('12.1', 0.2)));
  spot('programs4', 'list', S('12.2', 0.1), E('12.2', 0.4));
  drawing(FX.recap({ t0: S('12.3') - 1.0, t1: D.end + 4.0, lit: ['written', 'tested', 'enforced', 'traced', 'kept'].map((w) => Wd('12.3', w)) }));
  fx.push(FX.closing({ t0: D.end + 3.5, t1: D.total }));
  graphics.push([D.end + 3.6, D.total + 1]);

  window.SHOTS = { fx, graphics, shots, spots, plainAt: () => 0 };
})();
