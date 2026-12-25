/* Every AI control, the Akka Verify commercial: one continuous shot over the plain of the every-idea film, in 35
   beats, one spoken sentence each. storyboard-commercial.md gives the picture for every beat.

   Every bulb on the plain is a system in production. A dashed white ring on the ground around a bulb is risk that
   no control in force governs; a solid yellow ring is the controls in force. The shot opens wide, comes down to one
   bank's lending system, follows its five controls from the risk register through staging into production, rises
   to the AI the company already runs, and closes high over a plain of solid rings.

   Every time below is a time on this slide's own clock. A beat's hold is the last moment of its animation. */
(function () {
  const V = () => window.VMarks;
  // Beat starts. Each beat lasts its recorded line plus 1.6 s (durations.json), or the storyboard's estimate where
  // that is longer, so a beat's animation plays at close to full pace in the film.
  const B = {
    '1.1': 0, '1.2': 7.2, '1.3': 12.5, '1.4': 21.5, '2.1': 35.8, '2.2': 42.8, '2.3': 52.6, '3.1': 57.4, '3.2': 61.7,
    '3.3': 67.3, '3.4': 73.4, '3.5': 79.7, '3.6': 85.4, '4.1': 90.9, '4.2': 97, '4.3': 105.1, '4.4': 112.6, '4.5': 117.3,
    '5.1': 123.2, '5.2': 131.4, '5.3': 141.3, '5.4': 146.2, '5.5': 150.5, '5.6': 156, '5.7': 159.5, '5.8': 168,
    '5.9': 176, '6.1': 182.8, '6.2': 190.8, '6.3': 198, '6.4': 203.1, '7.1': 209.1, '7.2': 214.7, '7.3': 222.3,
    '8.1': 229, '8.2': 235.8, '8.3': 242.8, '8.4': 247.4, end: 253.9,
  };
  const SAY = [
    ['1.1', 'Every AI system you run in production carries regulatory, policy, and security risk.'],
    ['1.2', 'Today a committee reviews each system on a fixed schedule.'],
    ['1.3', 'Every week brings new security issues and new model configurations to test, and the board asks how governance keeps pace.'],
    ['1.4', 'Akka Verify turns each control your risk officers describe into one that is tested before release, enforced inside every running AI system, and kept current as systems, regulations, and threats change.'],
    ['2.1', "AI reads the code of a bank's lending system, and identifies the risks it carries."],
    ['2.2', "Each risk needs a control, drawn from two hundred forty-one regulations and frameworks, the bank's own policies, and the threat landscape."],
    ['2.3', 'Every identified risk is governed by a control.'],
    ['3.1', 'Risk officers have five kinds of control.'],
    ['3.2', 'A guardrail stops a hidden instruction from changing a credit decision.'],
    ['3.3', "A sanitizer removes an applicant's personal details before a log is written."],
    ['3.4', 'An evaluation scores every decline on whether it gives the specific reasons.'],
    ['3.5', 'A testing gate holds a release until its red-team tests pass.'],
    ['3.6', 'Human oversight puts a large loan in front of a credit officer.'],
    ['4.1', 'A risk officer describes what each control requires, in their own words.'],
    ['4.2', 'Through Akka Specify, AI creates the implementation of each control, then validates it and tests it.'],
    ['4.3', 'In staging, Akka runs tests and red-team attacks against the system for every control.'],
    ['4.4', 'The release waits until every control passes.'],
    ['4.5', 'The risk team then hands each control to the engineering team, ready to run.'],
    ['5.1', 'The Akka Agentic AI Platform places each control inside the running system, on the traffic it governs.'],
    ['5.2', 'Controls sit between the system and its users, the people who oversee it, its tools, its models, its memory, and other agents.'],
    ['5.3', 'A hidden instruction in an uploaded document is stopped.'],
    ['5.4', "No applicant's personal details reach a log."],
    ['5.5', "A loan above the bank's limit waits for a credit officer."],
    ['5.6', 'Akka records every check.'],
    ['5.7', 'Akka Verify traces every AI interaction, from the user through the agents to every tool and model they call.'],
    ['5.8', 'Every time a control runs, its result is kept as evidence in a tamper-resistant record.'],
    ['5.9', 'The same evidence serves compliance, internal audit, regulators, and legal holds.'],
    ['6.1', 'The same controls apply to the models and agents you already run that were not built on Akka.'],
    ['6.2', 'The Akka gateway intercepts model traffic from any AI system, and applies controls to it.'],
    ['6.3', 'Akka evaluates agents built elsewhere from their logs.'],
    ['6.4', 'Akka guardrails are added to other agents through the Akka SDK.'],
    ['7.1', 'The lending team changes the system, and Akka detects the change.'],
    ['7.2', 'Akka lists every difference from the controls in force, tests version two, and puts it into force.'],
    ['7.3', 'A new regulation or a new threat is reviewed the same way, automatically.'],
    ['8.1', 'Every AI system you run carries its own controls, built on Akka or elsewhere.'],
    ['8.2', 'With Akka Verify, governance is continuous, and it moves at the speed of your AI.'],
    ['8.3', 'Apply any control to any AI system.'],
    ['8.4', 'Contact us, and we will show you the controls your AI systems need.'],
  ];
  const ids = SAY.map(([id]) => id);
  const endOf = (id) => B[ids[ids.indexOf(id) + 1]] ?? B.end;

  // One headline at a time in the black above the horizon: its lines, when it rises and when it leaves.
  const H = (id, lines, rise = 0.3) => [lines, B[id] + rise, endOf(id) - 0.25];
  const HEADS = [
    H('1.1', ['Every AI system carries regulatory,', 'policy and security risk.'], 0.6),
    H('1.2', ['A committee reviews each system', 'on a fixed schedule.']),
    [['The board asks how', 'governance keeps pace.'], B['1.3'] + 4.7, B['1.4'] - 0.3],
    H('2.1', ['AI reads the system’s code', 'and identifies its risks.']),
    H('2.2', ['Each risk needs a control.']),
    H('2.3', ['Every identified risk', 'is governed by a control.']),
    H('3.1', ['Risk officers have', 'five kinds of control.']),
    H('3.2', ['A guardrail stops what must', 'not happen, as it happens.']),
    H('3.3', ['A sanitizer removes', 'what must not pass.']),
    H('3.4', ['An evaluation scores what the', 'system produced against a standard.']),
    H('3.5', ['A testing gate lets a release go', 'ahead only when its tests pass.']),
    H('3.6', ['Human oversight puts a decision in front', 'of a person where judgement is required.']),
    H('4.1', ['A risk officer describes', 'what each control requires.']),
    H('4.2', ['AI creates, validates and tests', 'the implementation of each control.']),
    H('4.3', ['Akka runs tests and', 'red-team attacks in staging.']),
    H('4.4', ['Every control is tested', 'before release.']),
    H('4.5', ['Engineering receives each', 'control ready to run.']),
    H('5.1', ['Each control is placed on', 'the traffic it governs.']),
    H('5.2', ['Controls sit between the system and', 'each party it exchanges with.']),
    H('5.3', ['A hidden instruction is stopped.']),
    H('5.4', ['No personal details reach a log.']),
    H('5.5', ['A large loan waits', 'for a credit officer.']),
    H('5.6', ['Every control is enforced inside', 'the running system.']),
    H('5.7', ['Every AI interaction is traced from', 'the user to every tool and model.']),
    H('5.8', ['Every result is kept as', 'tamper-resistant evidence.']),
    H('5.9', ['Every interaction is traced, and every', 'result is kept as evidence.']),
    H('6.1', ['The same controls apply', 'to the AI you already run.']),
    H('6.2', ['The Akka gateway applies', 'controls to model traffic.']),
    H('6.3', ['Agents built elsewhere are', 'evaluated from their logs.']),
    H('6.4', ['Every control applies to', 'the AI you already run.']),
    H('7.1', ['A change to the system', 'is detected.']),
    H('7.2', ['Version two is tested', 'and goes into force.']),
    H('7.3', ['Every change to the system, a regulation', 'or a threat is reviewed automatically.']),
    H('8.1', ['Every system carries', 'its own controls.']),
    H('8.2', ['Governance is continuous, and it', 'moves at the speed of your AI.']),
  ];

  // The lending system's five controls, one of each kind (storyboard, "The example").
  const ROWS = [
    { kind: 'guardrail', risk: ['Hidden', 'instructions'], control: ['Hidden instructions cannot', 'change a credit decision.'], source: ['Threat landscape'], from: 2 },
    { kind: 'sanitizer', risk: ['Personal details', 'in logs'], control: ['No personal details are', 'written to a log.'], source: ['Privacy policy'], from: 1 },
    { kind: 'evaluation', risk: ['Declines without', 'reasons'], control: ['Every decline gives the', 'specific reasons.'], source: ['Equal Credit', 'Opportunity Act'], from: 0 },
    { kind: 'gate', risk: ['Untested', 'releases'], control: ['No release ships until', 'red-team tests pass.'], source: ['Model risk policy'], from: 1 },
    { kind: 'person', risk: ['Large loans', 'without review'], control: ['A loan above the limit waits', 'for a credit officer.'], source: ['Lending policy'], from: 1 },
  ];
  // The Evidence card (beats 5.8 and 5.9): eight results, each linked to the one before it. The last eight bars on the
  // rail become these rows, so the bars they leave are counted here too.
  const EV = { x: 1085, y: 372, w: 460, first: 36 };
  const EV_ROWS = [
    ['09:41:02', 'guardrail', 'Stopped'], ['09:41:03', 'sanitizer', 'Upheld'], ['09:41:03', 'evaluation', 'Upheld'],
    ['09:41:04', 'person', 'Upheld'], ['09:41:05', 'sanitizer', 'Upheld'], ['09:41:05', 'guardrail', 'Upheld'],
    ['09:41:06', 'evaluation', 'Upheld'], ['09:41:07', 'sanitizer', 'Upheld'],
  ];
  const evY = (r) => EV.y + 84 + 48 * r;
  const evLeaves = (r) => B['5.8'] + 1.4 + 0.3 * r;
  // The sheet (storyboard, "The sheet and its three sources").
  const SH = { x: 760, y: 476, w: 1010, head: 48, row: 96, risk: 780, control: 980, source: 1450, end: 1770 };
  const rowY = (i) => SH.y + SH.head + SH.row * i + SH.row / 2;
  const TILES = [{ x: 760, w: 400, label: ['Regulations', 'and frameworks'] }, { x: 1185, w: 280, label: ['The bank’s own', 'policies'] }, { x: 1490, w: 280, label: ['The threat', 'landscape'] }];
  const STRIP = { y: 356, h: 100 };
  // When each tile is named in beat 2.2, from the recorded line, and when its rows fill.
  const NAMED = [2.4, 5.2, 6.9].map((x) => B['2.2'] + x);

  registerSlide({
    id: 'every-ai-control',
    act: 'film',
    title: 'Every AI control',
    beats: SAY.map(([id, say]) => ({ t: endOf(id), say })),

    // Camera poses as in the every-idea film. WIDE and HIGH put the horizon a third of the way down; the close poses
    // are solved in at() so the lending system stands where the storyboard's stage puts it.
    WIDE: { dist: 1911.3, elev: 0.2323, tz: 1271 },
    HIGH: { dist: 3200, elev: 0.30, tz: 3676 },
    // Marked systems after the plain's own five. Payments ledger and Customer loyalty are not named in this film.
    MORE: [
      { text: 'Service desk', ix: -10, iz: 2 }, { text: 'Customer onboarding', ix: -4, iz: -7 }, { text: 'Contract review', ix: 9, iz: -14 },
      { text: 'Document intake', ix: -9, iz: 7, brief: true }, { text: 'Collections', ix: -6, iz: -1, brief: true }, { text: 'Wealth advice', ix: -3, iz: 16, brief: true },
    ],
    SHOWN: [0, 1, 2, 5, 6, 7],
    ELSEWHERE: [8, 9, 10],
    LEFT: [0, 0, 1, 0, 0, 1, 1, 1, 1, 1, 1],

    render(root) {
      const M = Mock, T = Talk;
      root.classList.add('sl-vc');
      M.style('sl-vc', `
        .sl-vc .sky { left: 0; right: 0; text-align: center; }
        .sl-vc .hd { top: 84px; }
        .sl-vc .hd .t { font: 700 70px/1.06 var(--sans); letter-spacing: -.04em; color: var(--ink); }
        .sl-vc .hd.one { top: 132px; }
        .sl-vc .eb { top: 66px; }
        .sl-vc .pr { top: 108px; }
        .sl-vc .pr .t { font: 700 50px/1.14 var(--sans); letter-spacing: -.03em; color: var(--ink); }
        .sl-vc .mk { top: 104px; }
        .sl-vc .cl { top: 200px; font: 700 70px/1.1 var(--sans); letter-spacing: -.04em; color: var(--ink); }
        .sl-vc .ak { top: 196px; font: 600 40px/1.2 var(--sans); letter-spacing: -.02em; color: var(--ink); }
        .sl-vc .ak b { display: block; margin-top: 14px; font: 600 24px/1 var(--sans); letter-spacing: .14em; color: var(--yellow); }
        .sl-vc svg.vc { left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
        .sl-vc svg.vc text { font-family: var(--sans); }
      `);
      this.plain = Plain.create(root, -this.HIGH.dist * Math.cos(this.HIGH.elev), this.MORE);
      const cv = document.createElement('canvas'), dpr = window.devicePixelRatio || 1;
      cv.width = 1920 * dpr; cv.height = 1080 * dpr; cv.style.cssText = 'left:0;top:0;width:1920px;height:1080px';
      root.appendChild(cv);
      this.ov = { ctx: cv.getContext('2d'), dpr };
      this.svg = M.html('<svg class="vc" viewBox="0 0 1920 1080" width="1920" height="1080"></svg>');
      root.appendChild(this.svg);
      const sky = (cls) => root.appendChild(M.html(`<div class="sky ${cls}"></div>`));
      this.heads = HEADS.map(([lines]) => T.lines(sky(lines.length === 1 ? 'hd one' : 'hd'), lines, 't'));
      this.eb = M.mount(root, '<div class="sky eb tk-eb">Akka Verify</div>').root;
      this.pr = T.lines(sky('pr'), ['Akka Verify turns <span class="tk-y">each control</span> your risk officers describe', 'into one that is tested before release, enforced inside', 'every running AI system, and kept current as systems,', 'regulations, and threats change.'], 't');
      this.mk = M.mount(root, `<div class="sky mk">${M.markSVG(70)}</div>`).root;
      this.cl = M.mount(root, '<div class="sky cl">Apply any control to any AI system.</div>').root;
      this.ak = M.mount(root, '<div class="sky ak">Contact us, and we will show you<br>the controls your AI systems need.<b>AKKA.IO</b></div>').root;
    },

    /** The camera that puts the lending system's base at (x, y) on screen, with the horizon at y 343. Only the
        elevation decides where the base falls under the horizon; the distance decides how close the plain is. */
    pose(x, y, dist) {
      const F = 1400, HOR = 343;
      const yOf = (e) => { const cy = dist * Math.sin(e), back = dist * Math.cos(e), A = (F * cy) / (540 - HOR), tz = A - back;
        return { y: 540 + (F * cy * tz) / (cy * cy + back * A), cy, back, A, tz }; };
      let lo = 0.05, hi = 1.3;
      for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (yOf(m).y < y) lo = m; else hi = m; }
      const e = (lo + hi) / 2, g = yOf(e), fl = Math.hypot(g.cy, g.A), zc = (g.cy * g.cy + g.back * g.A) / fl;
      return { dist, elev: e, tz: g.tz, x: ((960 - x) * zc) / F };
    },

    at(t) {
      const M = Mock, T = Talk, K = V();
      const { Y, INK, INK2, INK3, DIM, GREEN, RED, CYAN } = K;
      const span = (a, b) => M.clamp((t - a) / (b - a));
      const sm = (x) => x * x * x * (x * (x * 6 - 15) + 10);
      const io = M.ease.inOutCubic, out3 = M.ease.outCubic;
      const live = M.abs ? M.abs(t) : t;
      const shown = (a, b, c, d) => out3(span(a, b)) * (1 - span(c, d));
      const lerp = M.lerp;

      /* ---------- the camera ---------- */
      const WORK = this.pose(430, 860, 1100), STAGE = this.pose(960, 520, 1500), PROD = this.pose(960, 690, 1100);
      const EVID = this.pose(593, 650, 1700);                                   // beat 5.8: the system moves left of the card
      const mix = (a, b, k) => ({ dist: a.dist * Math.pow(b.dist / a.dist, k), elev: lerp(a.elev, b.elev, k), tz: lerp(a.tz, b.tz, k), x: lerp(a.x || 0, b.x || 0, k) });
      let cam = this.WIDE;
      cam = mix(cam, WORK, sm(span(B['1.4'] + 1.5, B['2.1'] + 1.5)));
      cam = mix(cam, STAGE, sm(span(B['4.2'] + 2.5, B['4.3'] + 3.0)));
      cam = mix(cam, PROD, sm(span(B['4.4'] + 2.0, B['5.1'] + 2.0)));
      cam = mix(cam, EVID, sm(span(B['5.8'], B['5.8'] + 1.4)));
      cam = mix(cam, this.WIDE, sm(span(B['6.1'] - 1.5, B['6.2'] - 1.0)));
      cam = mix(cam, this.HIGH, sm(span(B['8.1'] + 3.0, B['8.2'] + 4.5)));
      const close = sm(span(B['1.4'] + 1.5, B['2.1'] + 1.5)) * (1 - sm(span(B['6.1'] - 1.5, B['6.2'] - 1.0)));
      const sway = 8 * Math.sin((live * 2 * Math.PI) / 12);
      cam = { ...cam, x: (cam.x || 0) + sway * (1 - 0.6 * close) };

      /* ---------- the plain ---------- */
      const names = [], tags = [], texts = [];
      this.SHOWN.forEach((i, j) => {
        const back = B['8.1'] + 0.3 + 0.25 * j, gone = 1 - span(B['8.3'], B['8.3'] + 0.6);
        const keep = i === 0 ? 1 - span(B['2.1'] - 1, B['2.1']) + span(B['6.1'], B['6.1'] + 1) : 1 - span(B['1.4'] + 0.5, B['1.4'] + 1.3);
        names[i] = out3(span(1.0 + 0.25 * j, 1.7 + 0.25 * j)) * Math.min(1, keep) + (i === 0 ? 0 : out3(span(back, back + 0.7)));
        if (i === 0 && t >= B['6.1']) names[i] = out3(span(B['6.1'], B['6.1'] + 1)) * gone;
        else if (i !== 0 && t >= B['8.1']) names[i] = out3(span(back, back + 0.7)) * gone;
      });
      const ELSE_ON = [B['6.1'] + 1.4, B['6.1'] + 2.0, B['6.1'] + 2.6];
      this.ELSEWHERE.forEach((i, j) => {
        names[i] = out3(span(ELSE_ON[j], ELSE_ON[j] + 0.7)) * (1 - span(B['8.3'], B['8.3'] + 0.6));
        tags[i] = 'Built elsewhere';
      });
      // In the close, each named system takes "In force" as the wave passes it.
      const waveFront = t < B['8.1'] ? 0 : 9500 * Math.pow(span(B['8.1'] + 0.6, B['8.1'] + 5.8), 1.6);
      const named = this.SHOWN.concat(this.ELSEWHERE);
      if (t >= B['8.1']) named.forEach((i) => { const m = i < 5 ? [[0, 0], [8, 5], [-11, -4], [11, -3], [-7, 12]][i] : [this.MORE[i - 5].ix, this.MORE[i - 5].iz];
        if (Math.hypot(m[0] * 60, m[1] * 60) < waveFront) tags[i] = 'In force'; });
      const o = this.plain.draw({
        cam,
        reach: Plain.REACH, white: 0, yellow: 1e9, heroYellow: 1,
        shipped: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], names, tags, texts, left: this.LEFT,
        lonely: 0, lonelyPhase: 0, rings: [], stationZ: [700, 2500], stationA: 0, line: 0, lineA: 0, ship: 0, lines: 0,
        horizonLine: 0, horizonPulse: 0, leaders: [], feed: { a: 0 }, cross: [], lights: [], bars: [],
      });

      /* ---------- rings, white systems and lights on the plain ---------- */
      // The rails stand on clear ground at the foot of the frame, so the plain does not run through them.
      const schedA = span(B['1.2'] - 0.2, B['1.2'] + 0.4) * (1 - span(B['1.4'], B['1.4'] + 0.7));
      const railA = out3(span(B['4.3'] + 0.6, B['4.3'] + 1.6)) * (1 - span(B['8.1'] - 0.2, B['8.1'] + 0.5));
      const floor = { top: schedA > 0 ? 920 : 896, a: Math.max(schedA, railA) };
      const ringFront = 800 + 9000 * Math.pow(span(0.6, 4.6), 1.4);             // beat 1.1: the rings draw from the nearest row
      const heroSolid = span(B['5.1'] + 0.5, B['5.1'] + 2.5);
      const elseSolid = [span(B['6.2'] + 5.2, B['6.2'] + 6.0), span(B['6.3'] + 3.6, B['6.3'] + 4.4), span(B['6.4'] + 4.4, B['6.4'] + 5.2)];
      this.plainMarks(o, cam, {
        labels: this.labelBoxes(o, names, tags), floor, names,
        front: ringFront, close, wave: waveFront,
        solidAt: (ix, iz, i) => (i === 0 ? heroSolid : i >= 8 && i <= 10 ? elseSolid[i - 8] : 0),
        arrivals: t >= B['1.3'] && t < B['1.4'] + 1 ? named.slice(0, 6).map((i, j) => ({ i, u: ((t - B['1.3'] - 0.6 - 0.33 * j) % 2) / 2, a: span(B['1.3'] + 0.3, B['1.3'] + 0.8) * (1 - span(B['1.4'], B['1.4'] + 0.6)) })) :
          t >= B['7.1'] + 0.4 && t < B['7.1'] + 3.0 ? [{ i: 0, u: span(B['7.1'] + 0.4, B['7.1'] + 2.6), a: 1 }] :
          t >= B['8.2'] && t < B['8.3'] ? named.map((i, j) => ({ i, u: ((t - B['8.2'] - 0.3 * j) % 2) / 2, a: 1 - span(B['8.3'] - 0.6, B['8.3']) })) : [],
        pulse: t >= B['1.4'] + 1 && t < B['1.4'] + 3.5 ? span(B['1.4'] + 1, B['1.4'] + 3.5) : 0,
      });

      /* ---------- the drawn layer ---------- */
      const s = [];
      const hero = o.named[0] ? [o.named[0][0], o.named[0][1] + 2 * o.named[0][2]] : [960, 690];
      if (close > 0.02 && t < B['6.1'] + 0.5) s.push(this.closeUp(t, hero, close, o));
      if (t >= B['1.2'] - 0.2 && t < B['1.4'] + 1) s.push(this.schedule(t));
      if (t >= B['4.3'] - 1 && t < B['8.3'] + 0.5) s.push(this.rail(t));
      if (t >= B['6.2'] - 0.5 && t < B['8.1'] + 1) s.push(this.card(t, o));
      if (t >= B['5.8'] && t < B['6.1']) s.push(this.evidence(t));
      this.svg.innerHTML = s.join('');

      /* ---------- the sky: one line of type at a time ---------- */
      this.heads.forEach((h, i) => { T.linesAt(h, t, HEADS[i][1], 0.14, 1.0); h.el.style.opacity = 1 - io(span(HEADS[i][2], HEADS[i][2] + 0.5)); });
      M.riseOut(this.eb, t, B['1.4'] + 0.3, B['2.1'] - 0.4);
      this.pr.ln.forEach((l, i) => M.lineRise(l, t, [0.3, 4.5, 7.3, 10.3][i] + B['1.4'], 1.0));
      this.pr.el.style.opacity = 1 - io(span(B['2.1'] - 0.4, B['2.1'] + 0.1));
      M.rise(this.mk, t, B['8.3'] + 0.2);
      M.riseOut(this.cl, t, B['8.3'] + 0.5, B['8.4']);
      M.rise(this.ak, t, B['8.4'] + 0.4);
    },

    /** The plain's own marks, seen again: a ring on the ground around every bulb, about one system in eight drawn
        white, the bulbs near the lending system drawn as points while the camera is down, and the lights that
        arrive at named systems. The plain's geometry is repeated here so each ring sits on its bulb. */
    /** The boxes the plain's names and tags take, measured as plain.js sets them, so nothing is drawn over them. */
    labelBoxes(o, names, tags) {
      const { ctx } = this.ov, boxes = [];
      o.named.forEach((s, i) => {
        if (!s || !s[2] || !(names[i] > 0.02)) return;
        const text = i < 5 ? ['Loan origination', 'Fraud monitoring', 'Claims processing', 'Payments ledger', 'Customer loyalty'][i] : this.MORE[i - 5].text;
        ctx.font = "500 24px 'Instrument Sans'"; ctx.letterSpacing = '0px';
        const w = ctx.measureText(text).width;
        ctx.font = "600 19px 'Instrument Sans'"; ctx.letterSpacing = '2.6px';
        const tw = tags[i] ? ctx.measureText(tags[i].toUpperCase()).width + 14 : 0;
        ctx.letterSpacing = '0px';
        const tx = this.LEFT[i] ? s[0] - s[2] - 20 - w - tw : s[0] + s[2] + 20;
        boxes.push([tx - 10, s[1] - 21, tx + w + tw + 10, s[1] + 21]);
      });
      return boxes;
    },

    plainMarks(o, cam, st) {
      const { ctx, dpr } = this.ov, F = 1400, S = 60, W = 1920, Hh = 1080, REACH = Plain.REACH;
      const YEL = '#FFCE4A', WH = '#F1F1F1';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, Hh); ctx.setLineDash([]);
      const cy = cam.dist * Math.sin(cam.elev);
      const smooth = (x) => x * x * (3 - 2 * x), c01 = (x) => Math.min(1, Math.max(0, x));
      const wideCamZ = -this.HIGH.dist * Math.cos(this.HIGH.elev);
      const hash = (ix, iz) => { const v = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453; return v - Math.floor(v); };
      const marks = [[0, 0], [8, 5], [-11, -4], [11, -3], [-7, 12]].concat(this.MORE.map((m) => [m.ix, m.iz]));
      const markIndex = new Map(marks.map(([ix, iz], i) => [ix + ',' + iz, i]));
      const R = 22;
      const ring = (x, z, solid, alpha, rb) => {
        ctx.beginPath();
        let open = false;
        for (let k = 0; k <= 64; k++) { const a = (k / 64) * Math.PI * 2, p = o.project(x + R * Math.cos(a), z + R * Math.sin(a));
          if (!p) { open = false; continue; } if (open) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); open = true; }
        ctx.globalAlpha = alpha * (solid ? 0.95 : 0.7); ctx.strokeStyle = solid ? YEL : WH; ctx.lineWidth = rb > 9 ? 1.5 : 1.1;
        const d = Math.max(2, rb * 0.55);
        ctx.setLineDash(solid ? [] : [d, d]); ctx.stroke(); ctx.setLineDash([]);
      };
      const bulb = (sx, sy, rb, colour, alpha) => {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#8f8f8f';
        ctx.fillRect(sx - 0.42 * rb, sy - 1.12 * rb, 0.84 * rb, 0.8 * rb);
        ctx.fillRect(sx - 0.2 * rb, sy - 0.32 * rb, 0.4 * rb, 0.22 * rb);
        if (rb >= 7) { ctx.fillStyle = '#000'; [0.84, 0.58].forEach((k) => ctx.fillRect(sx - 0.42 * rb, sy - k * rb, 0.84 * rb, Math.max(1, 0.07 * rb))); }
        ctx.beginPath(); ctx.arc(sx, sy - 2 * rb, rb, 0, 6.2832); ctx.fillStyle = colour; ctx.fill();
      };
      const solidOf = (ix, iz, i) => {
        const own = st.solidAt(ix, iz, i);
        return own > 0.5 || Math.hypot(ix * S, iz * S) < st.wave;
      };
      // While the camera is down every system but the lending system is a point of light, so the drawings stand on
      // clear ground.
      const asPoint = st.close > 0.5;
      for (let iz = -22; iz <= 122; iz++) {
        const half = Math.ceil((1150 * (iz * S - wideCamZ + 80)) / F / S);
        for (let ix = -half; ix <= half; ix++) {
          const key = ix + ',' + iz;
          let i = markIndex.get(key);
          if (i !== undefined && !(o.named[i] && o.named[i][2])) i = undefined;   // a mark the plain draws as an ordinary system
          const p = o.project(ix * S, iz * S);
          if (!p) continue;
          const [sx, sy, zc] = p;
          if (sx < -40 || sx > W + 40 || sy < -40 || sy > Hh + 60) continue;
          const d = Math.hypot(ix * S, iz * S);
          const up = i === 0 ? 1 : smooth(c01((REACH - d) / (0.3 * REACH + 60)));
          const fog = 1 - smooth(c01((zc - 3200) / (9000 - 3200)));
          const rowPx = (S * F * cy) / (zc * zc);
          let rb, alpha;
          if (i !== undefined) {
            rb = o.named[i][2]; alpha = up;
          } else {
            rb = Math.max(0, Math.min(13, (5.5 * F) / zc));
            if (st.floor.a > 0.99 && sy > st.floor.top && rb < 2.6) {          // a far point under the rail
              ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(sx - 6, sy - 10, 12, 16); continue;
            }
            if (!(rb >= 2.6 && (asPoint || rb * 3.3 <= rowPx))) continue;
            alpha = up * fog * Math.min(1, rowPx / 4);
          }
          if (alpha < 0.02) continue;
          if (i === 0 && st.close > 0.02) continue;                        // the close-up draws the lending system itself
          // The rails stand on clear ground: a system whose base falls below the floor's top is covered whole.
          const onLabel = (st.labels || []).some((b) => sx + 2 * rb > b[0] && sx - 2 * rb < b[2] && sy + 10 > b[1] && sy - 3.2 * rb < b[3]);
          if (st.floor.a > 0 && sy > st.floor.top && !(i !== undefined && st.names[i] > 0.02) && !onLabel) {
            ctx.globalAlpha = st.floor.a; ctx.fillStyle = '#000';
            const bx = i === undefined ? sx : o.named[i][0], by = i === undefined ? sy : o.named[i][1] + 2 * rb;
            ctx.fillRect(bx - 1.1 * rb - 3, by - 3.1 * rb - 3, 2.2 * rb + 6, 3.2 * rb + 10);
            if (st.floor.a > 0.99) continue;
            alpha *= 1 - st.floor.a;
          }
          const rw = (R * F) / zc + 2;
          if (i === undefined && (st.labels || []).some((b) => sx + rw > b[0] && sx - rw < b[2] && sy + rw * 0.6 > b[1] && sy - 3.2 * rb < b[3])) continue;
          if (asPoint) {
            const bx = i === undefined ? sx : o.named[i][0], by = i === undefined ? sy : o.named[i][1] + 2 * rb;
            ctx.globalAlpha = 1; ctx.fillStyle = '#000';
            ctx.fillRect(bx - 1.1 * rb - 3, by - 3.1 * rb - 3, 2.2 * rb + 6, 3.2 * rb + 10);
            ctx.fillStyle = (i === undefined ? hash(ix, iz) < 0.125 : i >= 8 && i <= 10) ? WH : YEL; ctx.globalAlpha = alpha;
            ctx.beginPath(); ctx.arc(bx, by, Math.min(3.4, Math.max(1.6, (2.6 * F) / zc)), 0, 6.2832); ctx.fill();
            continue;
          }
          const white = i === undefined ? hash(ix, iz) < 0.125 : i >= 8 && i <= 10;
          const ringOn = (i === undefined ? zc < st.front : st.front > 1200) && !(st.close > 0.5 && d < 600);
          if (ringOn) ring(ix * S, iz * S, solidOf(ix, iz, i), alpha, rb);
          if (i !== undefined) { const n = o.named[i]; bulb(n[0], n[1] + 2 * n[2], n[2], white ? WH : YEL, alpha); }
          else if (ringOn || white) bulb(sx, sy, rb, white ? WH : YEL, alpha);
        }
      }
      // A white light travels along the ground to a named system and arrives at its bulb.
      (st.arrivals || []).forEach(({ i, u, a }) => {
        const m = marks[i]; if (!m || a <= 0 || u < 0 || u > 1) return;
        const z = m[1] * S + 1600 * Math.pow(1 - u, 1.6), p = o.project(m[0] * S, z), q = o.project(m[0] * S, z + 80);
        if (!p) return;
        const r = Math.max(1.8, Math.min(4, 3000 / p[2]));
        ctx.globalAlpha = a * Math.min(1, u * 6) * (1 - Math.max(0, (u - 0.92) / 0.08)); ctx.strokeStyle = ctx.fillStyle = '#fff'; ctx.lineCap = 'round';
        if (q) { ctx.lineWidth = r; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
        ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.2832); ctx.fill();
      });
      // Beat 1.4: one hairline ring spreads from the lending system's ring and fades.
      if (st.pulse > 0) {
        const r = R + 260 * (1 - Math.pow(1 - st.pulse, 3));
        ctx.beginPath();
        for (let k = 0; k <= 96; k++) { const a = (k / 96) * Math.PI * 2, p = o.project(r * Math.cos(a), r * Math.sin(a)); if (p) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); } }
        ctx.globalAlpha = 0.8 * (1 - st.pulse); ctx.strokeStyle = WH; ctx.lineWidth = 1.25; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },

    /** Beats 1.2 and 1.3: the rail of committee reviews, and the changes that fill it. */
    schedule(t) {
      const K = V(), { INK, INK3, DIM } = K, M = Mock;
      const span = (a, b) => M.clamp((t - a) / (b - a));
      const a = 1 - span(B['1.4'], B['1.4'] + 0.7);
      const grow = M.ease.inOutCubic(span(B['1.2'] + 0.4, B['1.2'] + 2.4)), x1 = 150 + 1620 * grow;
      const lit = t < B['1.3'] + 0.3;
      const out = [K.line(150, 1004, x1, 1004, INK, a, 1.25)];
      const REV = [330, 730, 1130, 1530];
      REV.forEach((x, k) => {
        const on = M.clamp((x1 - x) / 60) * a;
        if (on <= 0) return;
        const col = lit ? INK : INK3;
        [-24, 0, 24].forEach((dx) => out.push(K.mark('person', x + dx, 968, 22, { colour: col, a: on, sw: 1.6 })));
        if (k === 0) out.push(K.caps(x, 940, 'Committee review', col, 18, 'middle', on));
      });
      // About twelve changes to each interval, landing from left to right over 3.5 seconds.
      const start = B['1.3'] + 0.5;
      for (let x = 180; x <= 1750; x += 31) {
        if (REV.some((r) => Math.abs(r - x) < 44)) continue;
        const at = start + (3.5 * (x - 180)) / 1570, u = span(at, at + 0.45);
        if (u <= 0) continue;
        out.push(K.dot(x, 1004 - 24 * (1 - M.ease.outCubic(u)), 5, '#fff', u * a));
      }
      out.push(K.caps(150, 1046, 'Changes', INK, 18, 'start', span(start, start + 0.6) * a));
      return out.join('');
    },

    /** The lending system close: the working frame (parts 2 to 4.2), staging (4.3 to 4.5) and production (part 5).
        Everything that stands on the plain is placed from the lending system's base on screen, so it moves with the
        camera; the sheet and the cards keep their places on the frame. */
    closeUp(t, hero, close, o) {
      const K = V(), M = Mock, { Y, INK, INK2, INK3, DIM, GREEN, RED, CYAN } = K;
      const span = (a, b) => M.clamp((t - a) / (b - a));
      const out3 = M.ease.outCubic, io = M.ease.inOutCubic;
      const shown = (a, b, c, d) => out3(span(a, b)) * (1 - span(c, d));
      const s = [];
      const [hx, hy] = hero;

      /* ----- the working frame: the lending system on the left, the sheet on the right ----- */
      const work = span(B['2.1'] - 2.5, B['2.1']) * (1 - span(B['4.3'], B['4.3'] + 0.8));
      if (work > 0) {
        const r = 56;
        s.push(K.ellipse(hx, hy, 230, 56, { dash: '9 8', a: work * 0.9, colour: INK }));
        s.push(K.bulb(hx, hy, r, { a: work }));
        s.push(K.txt(hx, hy + 92, 'Loan origination', INK, 26, 500, 'middle', work));
        // Beat 2.1: a hairline ellipse rises through the bulb, twice, while the code is read.
        [0, 1].forEach((k) => { const u = span(B['2.1'] + 0.8 + 1.6 * k, B['2.1'] + 2.4 + 1.6 * k); if (u > 0 && u < 1) s.push(K.ellipse(hx, hy - 3 * r * io(u), r * 1.25, r * 0.3, { a: Math.sin(Math.PI * u), colour: INK, w: 1.25 })); });
        s.push(this.sheet(t, work));
        // Part 3: the kind being spoken, drawn at three times its size on a short path above the bulb.
        s.push(this.bigMarks(t, work));
        // Leaders from the ring to the risks, which step back as the sheet forms.
        ROWS.forEach((row, i) => {
          const at = B['2.1'] + 3.2 + 0.8 * i, u = span(at, at + 0.6), a = u * (1 - span(B['2.3'], B['2.3'] + 0.8)) * work;
          if (a <= 0) return;
          s.push(K.part(hx + 230, hy, SH.risk + 8, rowY(i), u, t < B['2.2'] + 1 ? INK : DIM, a, 1));
        });
      }

      /* ----- staging and the release: the lending system's line, centred, staging in front of production ----- */
      const stage = span(B['4.3'] - 0.2, B['4.3'] + 0.8) * (1 - span(B['5.1'] - 0.5, B['5.1'] + 1.5));
      if (stage > 0) s.push(this.staging(t, hx, hy, stage));

      /* ----- production ----- */
      const prod = span(B['5.1'] - 1.5, B['5.1'] + 0.2) * (1 - span(B['6.1'] - 1.5, B['6.1']));
      if (prod > 0) s.push(this.production(t, hx, hy, prod));
      return s.join('');
    },

    /** The sheet: the lending system's risk register, its three sources, and from beat 4.1 the risk officer's card
        and the Akka Specify columns. */
    sheet(t, a) {
      const K = V(), M = Mock, { Y, INK, INK2, INK3, DIM, GREEN } = K;
      const span = (x, y) => M.clamp((t - x) / (y - x));
      const out3 = M.ease.outCubic;
      const s = [];
      const frame = span(B['2.2'] + 0.1, B['2.2'] + 1.1) * a;
      const specify = span(B['4.2'] + 0.2, B['4.2'] + 1.0);
      // The row being spoken is white; the others step back.
      const litRow = (i) => {
        if (t < B['2.2']) return true;
        if (t < B['2.3']) { const k = NAMED.findLastIndex((n) => t >= n); return k >= 0 && ROWS[i].from === k; }
        if (t < B['3.2']) return true;
        if (t < B['4.1']) { const k = ['3.2', '3.3', '3.4', '3.5', '3.6'].findLastIndex((id) => t >= B[id]); return k === i; }
        if (t < B['4.2']) return i === 0 && t > B['4.1'] + 4.2;
        return true;
      };
      if (frame > 0) {
        s.push(`<rect x="${SH.x}" y="${SH.y}" width="${SH.w}" height="${SH.head + 5 * SH.row}" rx="8" fill="#000" stroke="#3A3A3A" stroke-width="1.25" opacity="${frame.toFixed(3)}"/>`);
        for (let i = 0; i < 5; i++) s.push(K.line(SH.x + 1, SH.y + SH.head + SH.row * i, SH.end - 1, SH.y + SH.head + SH.row * i, '#2A2A2A', frame, 1));
        s.push(K.caps(SH.risk, SH.y + 31, 'Risk', INK3, 18, 'start', frame));
        s.push(K.caps(SH.control, SH.y + 31, 'Control', INK3, 18, 'start', frame));
        s.push(K.caps(SH.source + 50, SH.y + 31, 'Source', INK3, 18, 'start', frame * (1 - specify)));
        if (specify > 0) {
          s.push(K.caps(1600, SH.y + 21, 'Akka Specify', INK, 18, 'middle', specify));
          ['Created', 'Validated', 'Tested'].forEach((w, k) => s.push(K.txt(1500 + 100 * k, SH.y + 42, w, INK3, 18, 500, 'middle', specify)));
        }
      }
      ROWS.forEach((row, i) => {
        const y = rowY(i), lit = litRow(i);
        // Beat 2.1: each risk rises beside its open circle; beat 2.3 fills the circle.
        const rise = out3(span(B['2.1'] + 3.2 + 0.8 * i, B['2.1'] + 4.0 + 0.8 * i)) * a;
        if (rise <= 0) return;
        const filled = span(B['2.3'] + 0.3 + 0.4 * i, B['2.3'] + 0.7 + 0.4 * i);
        const rc = lit ? INK2 : INK3;
        s.push(`<circle cx="${SH.risk + 8}" cy="${y}" r="7" fill="${filled > 0.5 ? (lit ? INK : INK3) : '#000'}" stroke="${lit ? INK : INK3}" stroke-width="1.5" opacity="${rise.toFixed(3)}"/>`);
        row.risk.forEach((l, k) => s.push(K.txt(SH.risk + 26, y - 6 + 28 * k + (1 - rise) * 12, l, rc, 22, 500, 'start', rise)));
        if (filled > 0) s.push(K.part(SH.risk + 182, y, SH.control - 2, y, filled, lit ? INK3 : DIM, a, 1));
        // Beat 2.2: the control sentence and its source fill as the source's hairline arrives.
        const fill = span(NAMED[row.from] + 1.0 + 0.25 * i, NAMED[row.from] + 1.6 + 0.25 * i) * a;
        if (fill <= 0) return;
        const kinds = span(B['3.1'] + 0.2 + 0.45 * i, B['3.1'] + 0.7 + 0.45 * i);
        const tc = lit ? INK : INK3;
        const top = kinds > 0 ? y + 9 : y - 6;
        row.control.forEach((l, k) => s.push(K.txt(SH.control + 72, top + 30 * k, l, tc, 26, 500, 'start', fill)));
        if (kinds > 0) {
          s.push(K.caps(SH.control + 72, y - 24, K.NAMES[row.kind], lit ? INK2 : INK3, 18, 'start', kinds * a));
          const on = span(B['5.1'] + 0.5, B['5.1'] + 2.5);
          s.push(K.mark(row.kind, SH.control + 26, y, 40, { colour: lit ? INK : INK3, a: kinds * a, on, needle: 0.75, open: 0 }));
        }
        const srcA = fill * (1 - span(B['4.2'] + 0.2, B['4.2'] + 0.9));
        row.source.forEach((l, k) => s.push(K.caps(SH.source + 50, y + 6 - 12 * (row.source.length - 1) + 24 * k, l, lit ? INK2 : INK3, 18, 'start', srcA)));
        // Beat 4.2: Created, Validated and Tested fill white in turn, the guardrail row first.
        if (specify > 0) [0, 1, 2].forEach((k) => {
          const at = B['4.2'] + 1.3 + (i ? 2.0 + 0.5 * i : 0) + 0.9 * k, u = span(at, at + 0.25);
          s.push(`<circle cx="${1500 + 100 * k}" cy="${y}" r="7" fill="${u > 0.5 ? INK : '#000'}" stroke="${INK}" stroke-width="1.5" opacity="${(specify * a).toFixed(3)}"/>`);
        });
      });
      // The three sources, and the hairlines from each to the rows it feeds.
      const strip = 1 - span(B['4.1'] + 0.1, B['4.1'] + 0.8);
      TILES.forEach((tile, k) => {
        const rise = out3(span(NAMED[k] - 0.4, NAMED[k] + 0.3)) * a * strip;
        if (rise <= 0) return;
        const named = t < B['2.3'] ? (NAMED.findLastIndex((n) => t >= n) === k) : false;
        const back = t >= B['3.1'];
        const col = named ? INK : back ? INK3 : INK2, edge = named ? '#8A8A8A' : '#3A3A3A';
        const x = tile.x, y = STRIP.y + (1 - rise) * 10;
        s.push(`<rect x="${x}" y="${y}" width="${tile.w}" height="${STRIP.h}" rx="8" fill="#000" stroke="${edge}" stroke-width="1.25" opacity="${rise.toFixed(3)}"/>`);
        let tx = x + 70;
        if (k === 0) {
          s.push(K.sheet(x + 28, y + 34, true, col, rise));
          const n = Math.round(241 * M.ease.outCubic(span(NAMED[0] + 0.1, NAMED[0] + 1.7)));
          s.push(`<text x="${x + 68}" y="${y + 70}" font-size="56" font-weight="700" letter-spacing="-1.5" fill="${named || !back ? INK : INK3}" opacity="${rise.toFixed(3)}">${n}</text>`);
          tx = x + 190;
        } else if (k === 1) s.push(K.sheet(x + 26, y + 34, false, col, rise));
        else s.push(K.threats(x + 32, y + 50, rise * (back ? 0.75 : 1)));
        tile.label.forEach((l, j) => s.push(K.caps(tx, y + 45 + 25 * j, l, col, 18, 'start', rise)));
        // The feed: down from the tile, along the gap above the sheet, and down the Source column to each row.
        const bus = [SH.source + 12, SH.source + 22, SH.source + 32][k], gapY = [462, 469, 462][k], cx = x + tile.w / 2;
        const rows = ROWS.map((r, i) => [r, i]).filter(([r]) => r.from === k);
        const last = Math.max(...rows.map(([, i]) => rowY(i)));
        const u = span(NAMED[k] + 0.2, NAMED[k] + 1.2), feedA = a * strip * (1 - span(B['4.2'] + 0.2, B['4.2'] + 0.9));
        if (u <= 0 || feedA <= 0) return;
        const fc = named ? INK : DIM;
        const pts = [[cx, STRIP.y + STRIP.h], [cx, gapY], [bus, gapY], [bus, last]];
        const lens = pts.slice(1).map((p, j) => Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1])), total = lens.reduce((x1, y1) => x1 + y1, 0);
        let left = u * total, d = `M${pts[0][0]} ${pts[0][1]}`;
        for (let j = 0; j < lens.length && left > 0; j++) { const f = Math.min(1, left / lens[j]); d += `L${K.f1(pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f)} ${K.f1(pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f)}`; left -= lens[j]; }
        s.push(`<path d="${d}" fill="none" stroke="${fc}" stroke-width="1.25" stroke-linejoin="round" opacity="${feedA.toFixed(3)}"/>`);
        rows.forEach(([, i]) => { const y2 = rowY(i); if (u * total >= total - (last - y2) - 1) s.push(K.line(bus, y2, SH.source + 42, y2, fc, feedA, 1.25)); });
      });
      // Beat 4.1: the risk officer's card takes the strip's place, and its words type in.
      const card = span(B['4.1'] + 0.3, B['4.1'] + 1.0) * (1 - span(B['4.3'] - 0.2, B['4.3'] + 0.6));
      if (card > 0) {
        const words = 'Stop any instruction hidden in an uploaded document from changing a credit decision.';
        const n = Math.round(Math.min(words.length, Math.max(0, (t - B['4.1'] - 1.0) * 14)));
        const shown = words.slice(0, n), cut = 'Stop any instruction hidden in an uploaded document '.length;
        const lit = t < B['4.2'];
        s.push(`<rect x="${SH.x}" y="${STRIP.y}" width="${SH.w}" height="${STRIP.h}" rx="8" fill="#000" stroke="${lit ? '#8A8A8A' : '#3A3A3A'}" stroke-width="1.25" opacity="${card.toFixed(3)}"/>`);
        s.push(K.mark('person', SH.x + 100, STRIP.y + 38, 40, { colour: lit ? INK : INK3, a: card }));
        s.push(K.caps(SH.x + 100, STRIP.y + 84, 'Risk officer', lit ? INK2 : INK3, 18, 'middle', card));
        s.push(K.txt(SH.x + 215, STRIP.y + 42, shown.slice(0, cut).trimEnd(), lit ? INK : INK3, 26, 500, 'start', card));
        s.push(K.txt(SH.x + 215, STRIP.y + 76, shown.slice(cut), lit ? INK : INK3, 26, 500, 'start', card));
        const u = span(B['4.1'] + 3.6, B['4.1'] + 4.2);
        if (u > 0) s.push(K.part(SH.control + 26, STRIP.y + STRIP.h, SH.control + 26, rowY(0) - 26, u, lit ? INK : DIM, card, 1.25));
      }
      return s.join('');
    },

    /** Part 3: each kind drawn at three times its size on a short path above the lending system, making its gesture. */
    bigMarks(t, a) {
      const K = V(), M = Mock, { Y, INK, INK2, INK3, GREEN, RED, CYAN } = K;
      const span = (x, y) => M.clamp((t - x) / (y - x));
      const out3 = M.ease.outCubic, io = M.ease.inOutCubic;
      const s = [], PY = 500, X0 = 170, X1 = 690, CX = 430;
      const k = ['3.2', '3.3', '3.4', '3.5', '3.6'].findLastIndex((id) => t >= B[id]);
      if (k < 0 || t >= B['4.1']) return '';
      const t0 = B[['3.2', '3.3', '3.4', '3.5', '3.6'][k]], t1 = endOf(['3.2', '3.3', '3.4', '3.5', '3.6'][k]);
      const vis = out3(span(t0 + 0.1, t0 + 0.7)) * (1 - span(t1 - 0.4, t1)) * a;
      const pathA = span(B['3.2'], B['3.2'] + 0.6) * (1 - span(B['4.1'] - 0.4, B['4.1'])) * a;
      s.push(K.line(X0, PY, X1, PY, INK3, pathA, 1.25));
      const kind = ROWS[k].kind, g = (x, y) => span(t0 + x, t0 + y);
      const light = (x, y, colour, al, r = 7) => K.dot(x, y, r, colour, al * vis);
      const caps = (x, y, text, colour, anchor = 'middle') => K.caps(x, y, text, colour, 18, anchor, vis);
      if (kind === 'guardrail') {
        const u1 = g(0.8, 2.6), u2 = g(2.4, 3.8);
        s.push(K.mark('guardrail', CX, PY, 144, { a: vis, back: true }));
        if (u1 > 0 && u1 < 1) s.push(light(lerp(X0, X1, u1), PY, '#fff', 1));
        if (u2 > 0) s.push(light(lerp(X0, CX - 22, Math.min(1, u2)), PY, RED, 1 - span(t0 + 3.9, t0 + 4.4)));
      } else if (kind === 'sanitizer') {
        s.push(K.mark('sanitizer', CX, PY, 144, { a: vis, back: true }));
        const u = g(0.8, 4.2);
        [-1, 0, 1].forEach((j) => {
          const x = lerp(X0, X1, Math.min(1, u * 1.1 - 0.12 * (j + 1)));
          if (x <= X0 + 1) return;
          if (j === 0 && x > CX - 10) return;
          const y = x < CX - 45 ? PY + 30 * j : PY + 30 * j * Math.max(0, 1 - (x - CX + 45) / 90);
          s.push(j === 0 ? `<circle cx="${x}" cy="${y}" r="7" fill="#000" stroke="${INK}" stroke-width="2" opacity="${vis.toFixed(3)}"/>` : light(x, y, '#fff', 1));
          if (j === 0) s.push(caps(x, y + 34, 'Personal details', INK2));
        });
      } else if (kind === 'evaluation') {
        const u = g(0.8, 2.6), n = io(g(2.0, 3.6));
        s.push(K.mark('evaluation', CX, PY - 10, 144, { a: vis, back: true, needle: n }));
        if (u > 0 && u < 1) { s.push(light(lerp(X0, X1, u), PY + 36, '#fff', 1)); s.push(caps(lerp(X0, X1, u), PY + 72, 'Decline', INK2)); }
        if (n > 0.95) s.push(K.tick(CX + 92, PY - 30, vis, 1.6));
      } else if (kind === 'gate') {
        const open = io(g(3.4, 4.2)), u = open > 0 ? lerp(0.32, 1, g(3.8, 5.0)) : 0.32 * out3(g(0.4, 1.4));
        s.push(K.mark('gate', CX, PY, 144, { a: vis, back: true, open }));
        if (u > 0 && u < 1) { s.push(light(lerp(X0, X1, u), PY + 34, '#fff', 1)); s.push(caps(lerp(X0, X1, u), PY + 70, 'Release', INK2)); }
        [0, 1, 2].forEach((j) => { const v = g(1.6 + 0.6 * j, 1.9 + 0.6 * j); if (v > 0) s.push(K.tick(CX - 12 + 30 * j, PY + 6, v * vis, 1.3)); });
      } else if (kind === 'person') {
        const arrive = out3(g(0.6, 1.8)), wait = g(1.8, 2.1), tick = g(3.2, 3.6), leave = g(3.8, 4.8);
        s.push(K.mark('person', CX, PY - 63, 144, { a: vis, back: true }));                  // stands on the path
        const x = leave > 0 ? lerp(CX - 120, X1, leave) : lerp(X0, CX - 120, arrive), cyan = wait > 0.5 && leave <= 0;
        if (leave < 1) { s.push(light(x, PY, cyan ? CYAN : '#fff', 1, 8)); s.push(caps(x, PY + 44, 'Loan above the limit', INK2)); }
        if (cyan) s.push(K.caps(x, PY - 30, 'Waiting', CYAN, 18, 'middle', vis));
        if (tick > 0) s.push(K.tick(CX + 76, PY - 120, tick * vis, 1.6));
      }
      return s.join('');
    },

    /** Beats 4.3 to 4.5: staging in front of production on the lending system's line, the attacks turned away,
        and the controls handed to engineering. (hx, hy) is the production bulb's base. */
    staging(t, hx, hy, a) {
      const K = V(), M = Mock, { Y, INK, INK2, INK3, DIM, GREEN, RED } = K;
      const span = (x, y) => M.clamp((t - x) / (y - x));
      const out3 = M.ease.outCubic;
      const s = [];
      const sx = hx, sy = hy + 280;                                             // staging stands in front, on the same line
      const ring = { rx: 400, ry: 110 };
      // The lending system's line runs up the middle of the frame, through both bulbs.
      s.push(K.line(hx, 972, hx, 352, '#4A4A4A', a, 1.25));
      // Production, behind: the bulb in its dashed ring.
      s.push(K.ellipse(hx, hy, 190, 48, { dash: '8 7', a: a * 0.85, colour: INK3 }));
      s.push(K.bulb(hx, hy, 26, { a }));
      s.push(K.caps(hx + 46, hy - 40, 'Production', INK3, 18, 'start', a));
      // Staging, in front: an outline bulb in a dashed ring, with four marks on the ring.
      const ringA = out3(span(B['4.3'] + 0.2, B['4.3'] + 1.4)) * a;
      s.push(K.ellipse(sx, sy, ring.rx, ring.ry, { dash: '10 9', a: ringA, colour: INK, p: out3(span(B['4.3'] + 0.2, B['4.3'] + 1.6)) }));
      s.push(K.bulb(sx, sy, 40, { outline: true, colour: INK, a: ringA, w: 1.75 }));
      s.push(K.caps(sx + 62, sy - 70, 'Staging', INK, 18, 'start', ringA));
      // The four ring marks, and the attack that each turns away (storyboard, "Staging").
      const ON = [{ kind: 'guardrail', th: -50 }, { kind: 'sanitizer', th: 90 }, { kind: 'evaluation', th: 180 }, { kind: 'person', th: -130 }];
      const first = B['4.3'] + 2.5;
      const handed = span(B['4.5'] + 0.6, B['4.5'] + 2.8);
      ON.forEach((m, k) => {
        const th = (m.th * Math.PI) / 180, mx = sx + ring.rx * Math.cos(th), my = sy + ring.ry * Math.sin(th);
        const arrive = first + 1.2 * k;
        const ma = out3(span(B['4.3'] + 0.9 + 0.2 * k, B['4.3'] + 1.5 + 0.2 * k)) * a;
        s.push(K.mark(m.kind, mx, my, 48, { a: ma, back: true, needle: 0.75 }));
        // The attack comes in across the ground from outside the ring, meets the mark, bends along the ring and ends.
        const dir = [Math.cos(th), Math.sin(th) * 0.6], from = [mx + dir[0] * 250, my + dir[1] * 250 - (k === 1 ? 0 : 30)];
        const u = span(arrive - 1.0, arrive), bend = span(arrive, arrive + 0.9);
        if (u > 0 && bend < 1) {
          if (u < 1) {
            const x = M.lerp(from[0], mx + dir[0] * 34, u), y = M.lerp(from[1], my + dir[1] * 34, u);
            const back = Math.min(1, 46 / Math.hypot(x - from[0], y - from[1]));
            s.push(`<path d="M${K.f1(x + (from[0] - x) * back)} ${K.f1(y + (from[1] - y) * back)}L${K.f1(x)} ${K.f1(y)}" stroke="${RED}" stroke-width="2.5" stroke-linecap="round" opacity="${a.toFixed(3)}"/>`);
            s.push(K.dot(x, y, 7, RED, a));
          } else {
            // Along the ring for 60 px, then out.
            const turn = k % 2 ? -1 : 1, at = (q) => { const p = th + turn * (60 / ring.rx) * q; return [sx + (ring.rx + 18) * Math.cos(p), sy + (ring.ry + 12) * Math.sin(p)]; };
            const pts = []; for (let q = Math.max(0, bend - 0.6); q <= bend + 1e-6; q += 0.05) pts.push(at(q).map(K.f1).join(' '));
            const fade = 1 - bend * bend, [bx, by] = at(bend);
            if (pts.length > 1) s.push(`<path d="M${pts.join('L')}" fill="none" stroke="${RED}" stroke-width="2.5" stroke-linecap="round" opacity="${(a * fade).toFixed(3)}"/>`);
            s.push(K.dot(bx, by, 7, RED, a * fade));
          }
        }
        const tk = span(arrive, arrive + 0.3);
        if (tk > 0) s.push(K.tick(mx + 34, my - 26, tk * a * (1 - handed), 1.2));
        if (k === 0 && tk > 0) s.push(`<rect x="${K.f1(mx - 6)}" y="${K.f1(my - 70)}" width="80" height="30" fill="#000" opacity="${(tk * a).toFixed(3)}"/>`, K.caps(mx + 34, my - 48, 'Held', GREEN, 20, 'middle', tk * a * (1 - span(B['4.4'] + 0.5, B['4.4'] + 1.2))));
      });
      // The staging ring passes out under the rail's floor as the camera goes forward.
      s.unshift('<defs><clipPath id="vc-st"><rect x="0" y="0" width="1920" height="934"/></clipPath></defs><g clip-path="url(#vc-st)">');
      s.push('</g>');
      // Beat 4.5: the risk team hands each control to engineering, ready to run.
      if (handed > 0 || t >= B['4.5']) {
        const cx = 1480, cy = 560, cw = 290, ch = 330;
        const cardA = out3(span(B['4.5'] + 0.1, B['4.5'] + 0.8)) * a;
        const full = span(B['4.5'] + 2.4, B['4.5'] + 2.9);
        s.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="10" fill="#000" stroke="${full > 0.5 ? Y : '#8A8A8A'}" stroke-width="${full > 0.5 ? 1.75 : 1.25}" opacity="${cardA.toFixed(3)}"/>`);
        s.push(K.caps(cx + 24, cy + 40, 'Engineering', INK, 20, 'start', cardA));
        s.push(K.line(sx + ring.rx + 20, sy - 20, cx, cy + ch / 2 + 40, INK3, cardA * 0.8, 1.25));
        ROWS.forEach((row, i) => {
          const at = B['4.5'] + 0.8 + 0.3 * i, u = out3(span(at, at + 0.8));
          if (u <= 0) return;
          const tx = cx + 48, ty = cy + 92 + 52 * i;
          const fx = sx + ring.rx + 20, fy = sy - 20, x = M.lerp(fx, tx, u), y = M.lerp(fy, ty, u);
          s.push(K.mark(row.kind, x, y, 32, { a: a, back: true, needle: 0.75 }));
          if (u > 0.98) s.push(K.txt(tx + 30, ty + 8, K.NAMES[row.kind], INK, 22, 500, 'start', a * span(at + 0.7, at + 1.0)));
        });
      }
      return s.join('');
    },

    /** Part 5: the production bulb at the centre, the yellow ring of controls, and the six parties it exchanges with.
        (hx, hy) is the bulb's base. */
    production(t, hx, hy, a) {
      const K = V(), M = Mock, { Y, INK, INK2, INK3, DIM, GREEN, RED, CYAN } = K;
      const span = (x, y) => M.clamp((t - x) / (y - x));
      const out3 = M.ease.outCubic;
      const live = M.abs ? M.abs(t) : t;
      const s = [];
      // From beat 5.8 the drawing narrows to the left of the Evidence card; type and marks keep their size.
      const k = 1 - 0.46 * M.ease.inOutCubic(span(B['5.8'], B['5.8'] + 1.4));
      const CR = { rx: 300 * k, ry: 96 * k }, PR = { rx: 640 * k, ry: 205 * k }, MS = 44 * (0.6 + 0.4 * k);
      const TRACED = ['Users', 'Other agents', 'Tools', 'Models'];
      const solid = span(B['5.1'] + 0.5, B['5.1'] + 3.0);
      const P = [
        { name: 'Models', deg: 0, at: 5.4, side: 'right', on: null },
        { name: 'Memory', deg: 50, at: 6.3, side: 'right', on: null },
        { name: 'Other agents', deg: 130, at: 7.2, side: 'left', on: null },
        { name: 'Users', deg: 180, at: 2.3, side: 'left', on: 'evaluation' },
        { name: 'Overseers', deg: 240, at: 3.2, side: 'left', on: 'person' },
        { name: 'Tools', deg: 300, at: 4.6, side: 'right', on: 'guardrail' },
      ];
      const t2 = B['5.2'];
      const lit = (p) => {
        if (t < t2) return false;
        if (t < B['5.3']) return true;
        if (t < B['5.4']) return p.name === 'Tools';
        if (t < B['5.5']) return false;
        if (t < B['5.6']) return p.name === 'Overseers';
        if (t < B['5.7']) return true;
        return TRACED.includes(p.name);
      };
      // The control ring: dashed until beat 5.1, then drawn once around in yellow.
      s.push(K.ellipse(hx, hy, CR.rx, CR.ry, { dash: '9 8', a: a * (1 - solid) * 0.9, colour: INK }));
      if (solid > 0) s.push(K.ellipse(hx, hy, CR.rx, CR.ry, { a, colour: Y, w: 2, p: solid }));
      // Lines to the parties, drawn as each is named, with lights both ways.
      P.forEach((p) => {
        const th = (p.deg * Math.PI) / 180, px = hx + PR.rx * Math.cos(th), py = hy + PR.ry * Math.sin(th);
        const u = out3(span(t2 + p.at, t2 + p.at + 0.6)), on = lit(p), col = on ? INK : INK3;
        if (u <= 0) return;
        s.push(K.part(hx, hy, px, py, u, on ? '#BDBDBD' : '#555', a, 1.25));
        if (u >= 1) {
          for (let k = 0; k < 3; k++) {
            const ph = ((live * 240) / 640 + k / 3 + p.deg / 97) % 1, out = k % 2 === 0, f = out ? ph : 1 - ph;
            if (p.name === 'Tools' && t >= B['5.3'] && t < B['5.4']) continue;
            if (p.name === 'Overseers' && t >= B['5.5'] && t < B['5.6']) continue;
            s.push(K.dot(hx + (px - hx) * (0.12 + 0.84 * f), hy + (py - hy) * (0.12 + 0.84 * f), 3.5, on ? '#fff' : '#8a8a8a', a));
          }
        }
        s.push(K.node(px, py, p.name, p.side, col, a * u));
        const cx = hx + CR.rx * Math.cos(th), cy = hy + CR.ry * Math.sin(th);
        if (!p.on && u >= 1) s.push(K.dot(cx, cy, 5, Y, a));
      });
      const onRing = (deg) => { const th = (deg * Math.PI) / 180; return [hx + CR.rx * Math.cos(th), hy + CR.ry * Math.sin(th)]; };
      const party = (deg) => { const th = (deg * Math.PI) / 180; return [hx + PR.rx * Math.cos(th), hy + PR.ry * Math.sin(th)]; };
      const unit = (A, Bq) => { const dx = Bq[0] - A[0], dy = Bq[1] - A[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
      const ease = M.ease.inOutCubic, lerp = M.lerp, edge = MS * 0.6;

      // The Log line runs straight down from the bulb through the sanitizer. It and its node draw in beat 5.4.
      const LOG = [hx, hy + 190 * k], logU = out3(span(B['5.4'] + 0.1, B['5.4'] + 0.7));
      const logOn = (t >= B['5.4'] && t < B['5.5']) || (t >= B['5.6'] && t < B['5.7']);
      if (logU > 0) {
        s.push(K.part(hx, hy, LOG[0], LOG[1], logU, logOn ? '#BDBDBD' : '#555', a, 1.25));
        if (t >= B['5.5']) for (let j = 0; j < 2; j++) {
          const ph = ((live * 240) / 190 + j / 2) % 1, f = j ? 1 - ph : ph;
          s.push(K.dot(hx, hy + (LOG[1] - hy) * (0.12 + 0.84 * f), 3.5, logOn ? '#fff' : '#8a8a8a', a));
        }
        s.push(K.node(LOG[0], LOG[1], 'Log', 'right', logOn ? INK : INK3, a * logU));
      }

      // Beat 5.3: a document comes in from the Tools party with a hidden instruction inside, and the guardrail stops it.
      if (t >= B['5.3'] && t < B['5.4'] + 0.4) {
        const TP = party(300), TG = onRing(300), [ux, uy] = unit(TG, TP), stop = [TG[0] + ux * (edge + 54), TG[1] + uy * (edge + 54)];
        const go = ease(span(B['5.3'] + 0.3, B['5.3'] + 2.4)), out = span(B['5.3'] + 2.5, B['5.3'] + 3.0);
        const da = a * out3(span(B['5.3'] + 0.2, B['5.3'] + 0.6)) * (1 - span(B['5.4'] - 0.2, B['5.4'] + 0.4));
        const x = lerp(TP[0] - ux * 30, stop[0], go), y = lerp(TP[1] - uy * 30, stop[1], go);
        s.push(K.sheet(x - 13, y - 16, false, INK2, da));
        if (out < 1) s.push(K.dot(x, y, 5, RED, da * (1 - out)));
        s.push(K.capsOn(x + 22, y + 24, 'Uploaded document', INK2, 18, 'start', da * (1 - span(B['5.3'] + 2.2, B['5.3'] + 2.6))));
        const st = out3(span(B['5.3'] + 2.6, B['5.3'] + 3.0));
        if (st > 0) s.push(K.capsOn(TG[0] + 36, TG[1] + 2, 'Stopped', RED, 18, 'start', da * st));
      }

      // Beat 5.4: three details leave for the Log. The personal one goes out at the sanitizer, and two arrive.
      if (t >= B['5.4'] && t < B['5.5']) {
        const y0 = hy + 12, y1 = LOG[1] - 16, halt = onRing(90)[1] - edge - 8, go = span(B['5.4'] + 0.8, B['5.4'] + 3.4);
        [0, 1, 2].forEach((j) => {
          const y = lerp(y0, y1 + 60, go) - 30 * j;
          if (y <= y0) return;
          if (j === 1) {
            const ya = Math.min(y, halt), da = a * (1 - M.clamp((y - halt) / 40));
            if (da > 0) s.push(K.ring(hx, ya, 6, INK, da, 2), K.capsOn(hx + 18, ya + 6, 'Personal details', INK2, 18, 'start', da));
          } else if (y < y1) s.push(K.dot(hx, y, 6, '#fff', a));
        });
      }

      // Beat 5.5: a loan above the limit waits at the human oversight mark until the credit officer approves it.
      if (t >= B['5.5'] && t < B['5.6'] + 0.4) {
        const OP = party(240), OG = onRing(240), [vx, vy] = unit([hx, hy], OG);
        const p0 = [hx + vx * 24, hy + vy * 24], stop = [OG[0] - vx * (edge + 14), OG[1] - vy * (edge + 14)];
        const end = 1 - span(B['5.6'] - 0.3, B['5.6'] + 0.3);
        s.push(K.capsOn(OP[0] - 28, OP[1] + 34, 'Credit officer', INK, 18, 'end', a * out3(span(B['5.5'] + 0.1, B['5.5'] + 0.6)) * end));
        const go = ease(span(B['5.5'] + 0.3, B['5.5'] + 1.3)), back = ease(span(B['5.5'] + 3.9, B['5.5'] + 4.9));
        const wait = t >= B['5.5'] + 1.3 && t < B['5.5'] + 3.8;
        const x = back > 0 ? lerp(stop[0], p0[0], back) : lerp(p0[0], stop[0], go), y = back > 0 ? lerp(stop[1], p0[1], back) : lerp(p0[1], stop[1], go);
        const la = a * out3(span(B['5.5'] + 0.3, B['5.5'] + 0.5)) * (1 - span(B['5.5'] + 4.6, B['5.5'] + 4.9));
        if (la > 0) s.push(K.dot(x, y, 8, wait ? CYAN : '#fff', la), K.capsOn(x - 16, y + 30, 'Loan above the limit', INK2, 18, 'end', la * (1 - back)));
        if (wait) s.push(K.capsOn(OG[0], OG[1] - edge - 12, 'Waiting', CYAN, 18, 'middle', a));
        const tk = ease(span(B['5.5'] + 2.9, B['5.5'] + 3.5));
        if (tk > 0 && tk < 1) s.push(K.tick(lerp(OP[0], OG[0], tk), lerp(OP[1], OG[1], tk) - 8, a, 1.0));
        else if (tk >= 1) s.push(K.tick(OG[0] + edge + 6, OG[1] - edge + 6, a * end, 1.0));
      }

      // The four ring marks travel up from staging with the camera in beat 5.1, and fill yellow as the ring is drawn
      // round to them. They stand over the lines, so a light passing a mark goes behind it.
      [['evaluation', 180], ['person', 240], ['guardrail', 300], ['sanitizer', 90]].forEach(([kind, deg], i) => {
        const [cx, cy] = onRing(deg), u = out3(span(B['5.1'] - 0.6 + 0.15 * i, B['5.1'] + 0.6 + 0.15 * i));
        if (u <= 0) return;
        s.push(K.mark(kind, cx, cy + 280 * (1 - u), MS, { a: a * u, back: true, on: solid > 0 && (deg / 360 + 0.25) % 1 <= solid ? 1 : 0, needle: 0.75, colour: INK }));
      });
      // Beat 5.7: one light carries an interaction out to each party it calls and back, and a yellow trace stays behind
      // it. The order and the timing come from the full-size drawing, so the trace keeps its shape as the drawing narrows.
      if (t >= B['5.7']) {
        const at = (name) => { const p = P.find((q) => q.name === name), th = (p.deg * Math.PI) / 180; return [hx + PR.rx * Math.cos(th), hy + PR.ry * Math.sin(th), th]; };
        const H0 = [hx, hy], stops = [at('Users'), H0, at('Other agents'), H0, at('Tools'), H0, at('Models'), H0, at('Users')];
        const len1 = (A, Bq) => Math.hypot((A[0] - Bq[0]) / k, (A[1] - Bq[1]) / k);
        const segs = stops.slice(1).map((q, i) => len1(stops[i], q)), total = segs.reduce((x, y) => x + y, 0);
        let d = total * span(B['5.7'] + 0.4, B['5.7'] + 7.9), pts = [stops[0]], head = stops[0];
        for (let i = 0; i < segs.length && d > 0; i++) {
          const f = Math.min(1, d / segs[i]), A = stops[i], Bq = stops[i + 1];
          head = [A[0] + (Bq[0] - A[0]) * f, A[1] + (Bq[1] - A[1]) * f]; pts.push(head); d -= segs[i];
        }
        const ta = a * (1 - span(B['6.1'] - 1.5, B['6.1']));
        s.push(`<path d="M${pts.map((q) => K.f1(q[0]) + ' ' + K.f1(q[1])).join('L')}" fill="none" stroke="${Y}" stroke-width="2" stroke-linejoin="round" opacity="${ta.toFixed(3)}"/>`);
        // A node sets on the trace just outside the ring where it crosses each line, clear of the mark standing there.
        TRACED.forEach((name, j) => {
          const p = at(name), cx = hx + (CR.rx + 0) * Math.cos(p[2]), cy = hy + CR.ry * Math.sin(p[2]);
          const ux = (p[0] - hx), uy = (p[1] - hy), ul = Math.hypot(ux, uy), off = MS * 0.6 + 8;
          const reached = span(B['5.7'] + 0.4, B['5.7'] + 7.9) * total > [0.081, 0.203, 0.405, 0.612][j] * total;               // where the trace first crosses each line's ring
          if (reached) s.push(K.ring(cx + (ux / ul) * off, cy + (uy / ul) * off, 4.5, '#fff', ta, 1.75));
        });
        const home = span(B['5.7'] + 7.9, B['5.7'] + 8.4);
        if (home < 1) s.push(K.dot(head[0], head[1], 8, '#fff', a * (1 - home)));
      }
      // The guardrail and its ring marks sit over the lines; the bulb stands over all of it.
      s.push(K.bulb(hx, hy, 36 * (0.5 + 0.5 * k), { a }));
      s.push(K.txt(hx, hy + 44, 'Loan origination', INK, 24, 500, 'middle', a * (1 - span(t2 + 1.8, t2 + 2.4))));
      return s.join('');
    },

    /** The rail at the foot of the frame from beat 4.3: the testing gate, the versions in force and the checks. */
    /** Beats 5.8 and 5.9: the Evidence card, its linked rows, the four uses of the evidence and the legal-hold bracket. */
    evidence(t) {
      const K = V(), M = Mock, { Y, INK, INK2, INK3, RED } = K;
      const span = (x, y) => M.clamp((t - x) / (y - x));
      const out3 = M.ease.outCubic;
      const s = [], a = span(B['5.8'] + 0.4, B['5.8'] + 1.2) * (1 - span(B['6.1'] - 1.6, B['6.1'] - 0.8));
      if (a <= 0) return '';
      const H = 84 + 48 * 7 + 40, LX = EV.x + 30;
      s.push(`<rect x="${EV.x}" y="${EV.y}" width="${EV.w}" height="${H}" rx="10" fill="#000" stroke="#6A6A6A" stroke-width="1.25" opacity="${a.toFixed(3)}"/>`);
      s.push(K.caps(EV.x + 30, EV.y + 44, 'Evidence', INK2, 18, 'start', a));
      EV_ROWS.forEach(([time, kind, result], r) => {
        const st = evLeaves(r), u = out3(span(st, st + 0.6)), y = evY(r);
        if (u <= 0) return;
        if (u < 1) {                                                           // the bar travels up from the rail
          const bx = M.lerp(600 + 30 + 10 * (EV.first + r), LX, u), by = M.lerp(982, y, u);
          s.push(`<rect x="${K.f1(bx - 1.5)}" y="${K.f1(by - 8)}" width="3" height="16" fill="#fff" opacity="${a.toFixed(3)}"/>`);
          return;
        }
        const land = span(st + 0.6, st + 0.9), al = a * land;
        if (r > 0) s.push(K.part(LX, y - 6, LX, evY(r - 1) + 6, land, INK3, a, 1.25));
        s.push(K.ring(LX, y, 4.5, INK, a, 1.5));
        s.push(K.txt(EV.x + 56, y + 7, time, INK2, 20, 500, 'start', al));
        s.push(K.mark(kind, EV.x + 196, y, 30, { a: al, back: true, needle: 0.75, colour: INK }));
        s.push(K.caps(EV.x + 236, y + 6, result, INK2, 18, 'start', al));
      });
      // Beat 5.9: the four uses, each named in turn; the legal hold closes a bracket over four rows.
      const USES = [['Compliance', 0, 1.4], ['Internal audit', 1.5, 2.2], ['Regulators', 3, 3.2], ['Legal hold', 5.5, 4.0]];
      const hold = out3(span(B['5.9'] + 4.3, B['5.9'] + 4.9));
      USES.forEach(([label, r, at], j) => {
        const u = out3(span(B['5.9'] + at, B['5.9'] + at + 0.5));
        if (u <= 0) return;
        const next = j < 3 ? B['5.9'] + USES[j + 1][2] : B['5.9'] + 4.3, now = t < next + 0.3;
        const y = evY(r), x0 = j === 3 ? EV.x + EV.w - 22 : EV.x + EV.w;
        s.push(K.part(x0, y, EV.x + EV.w + 32, y, u, now ? INK : INK3, a, 1.25));
        s.push(K.capsOn(EV.x + EV.w + 42, y + 6, label, now ? INK : INK3, 18, 'start', a * u));
      });
      if (hold > 0) {
        const bx = EV.x + EV.w - 22, y0 = evY(4) - 20, y1 = evY(7) + 20, ye = M.lerp(y0, y1, hold);
        s.push(`<path d="M${bx - 10} ${y0}H${bx}V${K.f1(ye)}${hold > 0.98 ? `H${bx - 10}` : ''}" fill="none" stroke="${Y}" stroke-width="2" opacity="${a.toFixed(3)}"/>`);
        // A small lock at the bracket's head.
        s.push(`<g opacity="${(a * hold).toFixed(3)}"><path d="M${bx - 5} ${y0 - 14}v-5a5 5 0 0 1 10 0v5" fill="none" stroke="${Y}" stroke-width="1.75"/><rect x="${bx - 8}" y="${y0 - 14}" width="16" height="11" rx="1.5" fill="${Y}"/></g>`);
      }
      return s.join('');
    },

    rail(t) {
      const K = V(), M = Mock, { Y, INK, INK2, INK3, DIM, GREEN, CYAN } = K;
      const span = (x, y) => M.clamp((t - x) / (y - x));
      const out3 = M.ease.outCubic, io = M.ease.inOutCubic;
      const s = [], RY = 990;
      const a = out3(span(B['4.3'] + 0.6, B['4.3'] + 1.6)) * (1 - span(B['8.1'] - 0.2, B['8.1'] + 0.5));
      const grey = t >= B['6.1'] && t < B['7.1'];
      const C = grey ? INK3 : INK;
      if (a <= 0) return '';
      s.push(K.line(150, RY, 150 + 1620 * io(span(B['4.3'] + 0.6, B['4.3'] + 2.0)), RY, C, a, 1.25));
      s.push(K.caps(150, 950, 'Loan origination', grey ? INK3 : INK2, 18, 'start', a));
      // The first release waits at the gate; one tick lands under the arm for each attack turned away.
      const G1 = 440, open1 = io(span(B['4.4'] + 1.6, B['4.4'] + 2.3));
      s.push(K.mark('gate', G1, RY - 24, 48, { a, back: true, open: open1, colour: C }));
      [0, 1, 2, 3].forEach((k) => { const at = B['4.3'] + 2.5 + 1.2 * k, u = span(at, at + 0.3); if (u > 0) s.push(K.tick(G1 + 2 + 14 * k, RY - 14, u * a * (1 - span(B['5.1'], B['5.1'] + 0.6)), 0.8)); });
      const go = span(B['4.4'] + 2.0, B['4.4'] + 3.4), V1 = 600;
      const v1 = span(B['5.1'] + 0.3, B['5.1'] + 1.0);
      if (v1 <= 0) {
        const x = M.lerp(G1 - 34, V1, out3(go));
        s.push(K.dot(x, RY, 6, '#fff', a));
        if (go <= 0) s.push(K.caps(x, RY + 38, 'Release', INK2, 18, 'middle', a));
      }
      // Version 1 in force, and later an outline once version 2 is in force.
      const v2 = span(B['7.2'] + 5.6, B['7.2'] + 6.2);
      if (v1 > 0) {
        s.push(v2 > 0.5 ? `<circle cx="${V1}" cy="${RY}" r="9" fill="#000" stroke="${Y}" stroke-width="2" opacity="${a.toFixed(3)}"/>` : K.dot(V1, RY, 9, Y, a * v1));
        s.push(K.txt(V1, 962, 'Version 1', grey ? INK3 : INK, 20, 600, 'middle', a * v1));
        s.push(K.caps(V1, 934, 'In force', Y, 18, 'middle', a * v1 * (1 - v2)));
      }
      // Beat 5.6 on: one bar for each recorded check, 10 px apart.
      const n = Math.floor(Math.max(0, (t - B['5.6'] - 0.4) * 9));
      for (let k = 0; k < Math.min(n, 44); k++) if (!(k >= EV.first && t >= evLeaves(k - EV.first))) s.push(K.line(V1 + 30 + 10 * k, RY - 2, V1 + 30 + 10 * k, RY - 18, grey ? '#7a7a7a' : INK, a, 3));
      // Beat 7.1: a change lands; 7.2: it waits at a gate, is tested, and becomes version 2.
      const ch = out3(span(B['7.1'] + 2.4, B['7.1'] + 3.0)), G2 = 1180, V2 = 1290;
      if (ch > 0) {
        const open2 = io(span(B['7.2'] + 5.2, B['7.2'] + 5.8)), pass = span(B['7.2'] + 5.4, B['7.2'] + 6.1);
        const gate2 = out3(span(B['7.2'] + 3.2, B['7.2'] + 3.8));
        const x = pass > 0 ? M.lerp(G2 - 34, V2, out3(pass)) : M.lerp(1090, G2 - 34, out3(span(B['7.2'] + 3.4, B['7.2'] + 4.2)));
        if (v2 < 0.5) s.push(K.dot(x, RY - 22 * (1 - ch), 6, '#fff', a * ch));
        s.push(K.caps(1090, 950, 'Change detected', CYAN, 18, 'middle', a * ch * (1 - span(B['7.2'] + 3.0, B['7.2'] + 3.4))));
        if (gate2 > 0) {
          s.push(K.mark('gate', G2, RY - 24, 48, { a: a * gate2, back: true, open: open2 }));
          [0, 1, 2, 3, 4].forEach((k) => { const at = B['7.2'] + 4.0 + 0.2 * k, u = span(at, at + 0.25); if (u > 0) s.push(K.tick(G2 + 2 + 12 * k, RY - 14, u * a * (1 - span(B['7.3'], B['7.3'] + 0.6)), 0.7)); });
        }
        if (v2 > 0) { s.push(K.dot(V2, RY, 9, Y, a * v2)); s.push(K.txt(V2, 962, 'Version 2', INK, 20, 600, 'middle', a * v2)); s.push(K.caps(V2, 934, 'In force', Y, 18, 'middle', a * v2 * (1 - span(B['7.3'] + 1.0, B['7.3'] + 1.5)))); }
      }
      // Beat 7.3: a new regulation and a new threat, each followed by a gate and an unnumbered node.
      [[B['7.3'] + 1.0, 1440, 'New regulation'], [B['7.3'] + 2.6, 1620, 'New threat']].forEach(([at, x, label], k) => {
        const u = out3(span(at, at + 0.5));
        if (u <= 0) return;
        const nextOn = k === 0 ? span(B['7.3'] + 2.6 + 1.0, B['7.3'] + 2.6 + 1.3) : 0;
        if (k === 0) s.push(K.sheet(x - 13, 930, true, INK2, a * u)); else s.push(K.threats(x - 10, 944, a * u));
        s.push(K.caps(x, 906, label, INK2, 18, 'middle', a * u));
        const g = span(at + 0.5, at + 0.9), n2 = span(at + 0.9, at + 1.2);
        if (g > 0) s.push(K.mark('gate', x + 28, RY - 24, 36, { a: a * g, back: true, open: io(g) }));
        if (n2 > 0) s.push(nextOn > 0.5 ? `<circle cx="${x + 70}" cy="${RY}" r="8" fill="#000" stroke="${Y}" stroke-width="2" opacity="${a.toFixed(3)}"/>` : K.dot(x + 70, RY, 8, Y, a * n2));
      });
      return s.join('');
    },

    /** Parts 6 and 7: the card on the right of the wide plain, joined by a leader to the system it describes. */
    card(t, o) {
      const K = V(), M = Mock, { Y, INK, INK2, INK3, DIM, GREEN, RED, CYAN } = K;
      const span = (x, y) => M.clamp((t - x) / (y - x));
      const out3 = M.ease.outCubic, io = M.ease.inOutCubic;
      const live = M.abs ? M.abs(t) : t;
      const s = [], C = { x: 1220, y: 392, w: 550, h: 508 };
      const in6 = span(B['6.2'] - 0.4, B['6.2'] + 0.4) * (1 - span(B['7.1'], B['7.1'] + 0.6));
      const in7 = span(B['7.2'] - 0.2, B['7.2'] + 0.5) * (1 - span(B['7.3'] + 0.2, B['7.3'] + 0.9));
      const a = Math.max(in6, in7 * (t >= B['7.3'] ? 0.55 : 1) + (t >= B['7.3'] ? 0 : 0));
      if (a <= 0) return '';
      const back = t >= B['7.3'];
      s.push(`<rect x="${C.x}" y="${C.y}" width="${C.w}" height="${C.h}" rx="10" fill="#000" stroke="${back ? '#3A3A3A' : '#5A5A5A'}" stroke-width="1.25" opacity="${a.toFixed(3)}"/>`);
      // The leader runs to the system the drawing describes.
      const k6 = t < B['6.3'] ? 8 : t < B['6.4'] ? 9 : 10, to = t >= B['7.1'] ? o.named[0] : o.named[k6];
      if (to) s.push(K.line(C.x, C.y + 200, to[0], to[1] - to[2] - 12, INK3, a * 0.8, 1));
      const which = t < B['6.3'] ? 0 : t < B['6.4'] ? 1 : t < B['7.1'] ? 2 : 3;
      const fadeIn = (start) => span(start, start + 0.6);
      const L = C.x + 100, R = C.x + C.w - 130, MY = C.y + C.h / 2 + 20;
      if (which === 0) {
        const d = fadeIn(B['6.2'] - 0.2) * in6, gw = io(span(B['6.2'] + 1.6, B['6.2'] + 2.4)), ctl = span(B['6.2'] + 4.4, B['6.2'] + 5.0);
        s.push(K.caps(C.x + 40, C.y + 56, 'Document intake', INK2, 18, 'start', d));
        s.push(K.bulb(L, MY + 40, 30, { colour: INK, a: d }));
        s.push(K.line(L + 40, MY - 20, R - 16, MY - 20, '#6A6A6A', d, 1.25));
        s.push(K.node(R, MY - 20, 'Vendor model', 'below', INK, d, 16));
        const GX = (L + R) / 2;
        for (let k = 0; k < 4; k++) { const f = ((live * 200) / (R - L) + k / 4) % 1, x = M.lerp(L + 44, R - 20, f); if (gw > 0.5 && ctl > 0.5 && Math.abs(x - GX) < 30) continue; s.push(K.dot(x, MY - 20, 4, '#fff', d)); }
        s.push(`<path d="M${GX} ${MY - 150}V${M.lerp(MY - 150, MY + 110, gw)}" stroke="${Y}" stroke-width="2" opacity="${d.toFixed(3)}"/>`);
        s.push(K.caps(GX, MY - 166, 'Akka gateway', Y, 18, 'middle', d * gw));
        s.push(K.mark('guardrail', GX, MY - 20, 44, { a: d * ctl, back: true, on: 1 }));
        s.push(K.mark('sanitizer', GX, MY + 62, 44, { a: d * ctl, back: true, on: 1 }));
        const st = span(B['6.2'] + 5.2, B['6.2'] + 5.6);
        if (st > 0) { s.push(K.dot(GX - 40, MY - 20, 7, RED, d)); s.push(K.caps(GX - 40, MY - 50, 'Stopped', RED, 18, 'middle', d * st)); }
      } else if (which === 1) {
        const d = fadeIn(B['6.3'] - 0.2) * in6, fill = span(B['6.3'] + 3.0, B['6.3'] + 3.6), n = io(span(B['6.3'] + 1.6, B['6.3'] + 3.2));
        s.push(K.caps(C.x + 40, C.y + 56, 'Collections', INK2, 18, 'start', d));
        s.push(K.bulb(L, MY + 40, 30, { colour: INK, a: d }));
        for (let k = 0; k < 7; k++) { const f = ((live * 0.45) + k / 7) % 1, x = M.lerp(L + 50, R - 110, f), w = [26, 16, 34][k % 3];
          s.push(`<rect x="${K.f1(x)}" y="${MY - 22}" width="${w}" height="4" rx="2" fill="#fff" opacity="${(d * Math.min(1, f * 6, (1 - f) * 6)).toFixed(3)}"/>`); }
        s.push(K.mark('evaluation', R - 30, MY - 10, 160, { a: d, back: true, on: fill, needle: n, sw: 3 }));
        if (fill > 0.5) s.push(K.caps(R - 30, MY + 70, 'Evaluated', INK2, 18, 'middle', d));
      } else if (which === 2) {
        const d = fadeIn(B['6.4'] - 0.2) * in6, g = out3(span(B['6.4'] + 1.4, B['6.4'] + 2.4)), on = span(B['6.4'] + 2.6, B['6.4'] + 3.0);
        s.push(K.caps(C.x + 40, C.y + 56, 'Wealth advice', INK2, 18, 'start', d));
        s.push(K.bulb(L, MY + 40, 30, { colour: INK, a: d }));
        s.push(K.line(L + 40, MY - 20, R - 16, MY - 20, '#6A6A6A', d, 1.25));
        s.push(K.node(R, MY - 20, 'Tools', 'below', INK, d, 16));
        const GX = L + 130;
        s.push(K.mark('guardrail', GX, MY - 20 - 60 * (1 - g), 48, { a: d * g, back: true, on }));
        s.push(K.caps(GX, MY - 70, 'Akka SDK', INK, 18, 'middle', d * g));
        const st = span(B['6.4'] + 3.6, B['6.4'] + 4.6);
        if (st > 0) s.push(K.dot(M.lerp(R - 30, GX + 30, Math.min(1, st * 1.4)), MY - 20, 7, RED, d * (1 - span(B['6.4'] + 4.8, B['6.4'] + 5.4))));
      } else if (which === 3) {
        const d = in7 * (back ? 0.55 : 1);
        s.push(K.caps(C.x + 40, C.y + 56, 'Differences from version 1', INK2, 18, 'start', d));
        ROWS.forEach((row, i) => {
          const y = C.y + 130 + 76 * i, u = out3(span(B['7.2'] + 1.0 + 0.3 * i, B['7.2'] + 1.6 + 0.3 * i));
          if (u <= 0) return;
          const changed = i === 0, al = d * u;
          s.push(K.mark(row.kind, C.x + 56, y, 40, { a: al, back: true, needle: 0.75, colour: changed ? INK : INK3 }));
          s.push(K.txt(C.x + 100, y + 9, K.NAMES[row.kind], changed ? INK : INK3, 26, 500, 'start', al));
          s.push(K.caps(C.x + 350, y + 7, changed ? 'Changed' : 'Same', changed ? CYAN : INK3, 18, 'start', al));
          const tk = span(B['7.2'] + 4.0 + 0.2 * i, B['7.2'] + 4.25 + 0.2 * i);
          if (tk > 0) s.push(K.tick(C.x + C.w - 44, y, al * tk, 1.2));
          if (i < 4) s.push(K.line(C.x + 40, y + 38, C.x + C.w - 40, y + 38, '#2A2A2A', al, 1));
        });
      }
      return s.join('');
    },
  });

  function lerp(a, b, k) { return a + (b - a) * k; }
})();
