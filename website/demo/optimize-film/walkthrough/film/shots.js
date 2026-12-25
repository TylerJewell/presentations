// What the film draws itself: the bar that marks the step, and the hand-off strip at the foot of the frame. The
// console recordings and their timing are in ../cues.json. The opening, the recap and the closing card are added
// when the whole film is assembled; the sample of the first two steps has none.
(function () {
  'use strict';
  const { S, scene, span, io } = window.FILMKIT, FX = window.FX;
  const fx = [], graphics = [];
  const has = (id) => !!scene(id);
  const st = (id) => scene(id).start, en = (id) => scene(id).start + scene(id).len;

  /* The bar marks the step being covered: Record, Divide, Inspect, Find, Preview, Try, Prove. */
  const FIRST = ['5', '11', '19', '24', '28', '33', '42'];
  const STEPS = FIRST.filter(has).map((id) => [st(id) - 0.3, FIRST.indexOf(id)]);
  const place = (t) => { let cur = -1; for (const [at, pos, dur = 0.7] of STEPS) if (t >= at) cur += (pos - cur) * io(span(t, at, at + dur)); return cur; };
  // The bar is on from the first step to the end of the last one: the opening, the recap and the closing card have none.
  const lastStep = ['45', '41', '32', '27', '23', '18', '10'].find(has);
  fx.push(FX.bar({ t0: Math.max(0, st(FIRST.find(has)) - 0.6), t1: en(lastStep) - 0.1, at: place }));

  /* The hand-off through each step: what it takes in, and what it hands on, lit when the step has finished. */
  const HANDS = [
    ['5', '10', 'Every request an agent sends to a model', 'One record for each request', ['10.2', 0.6]],
    ['11', '18', 'The records and the price catalog', "The week's cost, divided, and its costliest row", ['18.1', 'end', -0.6]],
    ['19', '23', 'The costliest row', 'The conversations and traces behind it', ['23.1', 0.6]],
    ['24', '27', "The week's records", 'A proposed change, with a range and a quality reading', ['27.3', 'end', -0.4]],
    ['28', '32', 'The proposed change', 'A draft rule, and the requests it would move', ['32.2', 0.6]],
    ['33', '41', 'The previewed rule', 'A candidate measured within limits, and promoted', ['41.3', 0.2]],
    ['42', '45', 'The promoted rule', 'The saving realized, and the budget back on plan', ['45.2', 0.6]],
  ];
  for (const [a, b, takes, hands, lit] of HANDS) if (has(a) && has(b)) fx.push(FX.strip({ t0: st(a) + 0.1, t1: en(b) - 0.1, takes, hands, lit: S(...lit) }));

  /* The commands panel, for the two things the film does from the command line: creating the experiment, and
     locking routing. The picture changes when the command has finished (../cues.json). */
  if (has('33')) fx.push(FX.commands({ t0: S('33.2', 0.1), t1: S('33.3', 0.1), cmd: ['akka-optimize routing-experiments apply', 'applicant-questions-mini'],
    run: S('33.2', 1.0), done: S('33.2', 2.2), result: 'The experiment is created as a draft.' }));
  if (has('39')) fx.push(FX.commands({ t0: S('39.1', 0.2), t1: S('39.2', 0.2), cmd: ['akka-optimize routing-lock set'], run: S('39.1', 1.4), done: S('39.1', 3.0), result: 'Routing is locked.' }));

  /* The opening, the recap and the closing card: graphics, because no screen of the console shows them. The console
     steps back while one is on. */
  const whole = (id, graphic) => { if (!has(id)) return; graphics.push([st(id), en(id)]); fx.push(graphic(st(id) + 0.1, en(id) - 0.1)); };
  // A moment inside a sentence, as the share of it spoken by then: a tile lights as the word that names it is said.
  const part = (id, share) => S(id, 0) + (S(id, 'end', 0) - S(id, 0)) * share;
  whole('1', (t0, t1) => FX.solutions({ t0, t1, at: [0.17, 0.33, 0.52, 0.67].map((u) => part('1.2', u)), focus: part('1.2', 0.82) }));
  whole('2', (t0, t1) => FX.follows({ t0, t1, at: [0.44, 0.52, 0.66, 0.82].map((u) => part('2.1', u)) }));
  whole('3', (t0, t1) => FX.lending({ t0, t1, agents: S('3.2', 0.2), requests: part('3.3', 0.12), gateway: part('3.3', 0.55) }));
  whole('4', (t0, t1) => FX.seven({ t0, t1, small: 'The steps', large: 'The film takes seven steps', at: ['4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8'].map((id) => S(id, 0.1)),
    lines: [['Keeps every', 'request'], ['Shows where the', 'money went'], ['Opens the requests', 'behind one figure'], ['Lists what could', 'cost less'], ['Tests a change on', "last week's traffic"],
      ['Runs it on real traffic', 'within limits'], ['Records what', 'it saved']] }));
  whole('46', (t0, t1) => FX.seven({ t0, t1, small: 'The week', large: "One week's spend went through seven steps", at: [S('46.2', 0.1), S('46.3', 0.1), S('46.4', 0.1), part('46.5', 0.0), part('46.5', 0.2), part('46.5', 0.5), part('46.5', 0.75)],
    lines: [['Kept every', 'request'], ['Found the', 'costliest row'], ['Opened the requests', 'behind it'], ['Proposed', 'a change'], ['Counted what it', 'would move'], ['Ran it', 'within limits'], ['Recorded what', 'it saved']] }));
  whole('48', (t0, t1) => FX.closing({ t0, t1: t1 + 0.2 }));

  window.SHOTS = { fx, graphics };
})();
