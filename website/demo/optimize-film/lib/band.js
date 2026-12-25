/* The pictures inside the gateway band of the Akka Optimize commercial. The band is the gateway seen close. Each
   picture is drawn on a 1600 x 400 field and shown at 1920 x 480, so every mark is a fifth larger than drawn.
   One picture stays through most of the film: requests leave a system on the left, pass the gateway and reach a
   model on the right. The others stand in its place for one or two beats: the week's cost divided four ways, a
   budget and its projection, the spending that was avoidable, the ledger, and accuracy and speed before and
   after. Every figure is a design value of the walkthrough's fixture (storyboard-commercial.md). Each picture is
   a plain function of the state the slide passes in. */
(function () {
  const M = window.Mock;
  const Y = '#FFCE4A', INK = '#F1F1F1', INK2 = '#CFCFCF', INK3 = '#A6A6A6', DIM = '#5c5c5c', GREEN = '#72D35B', RED = '#FF5400';
  const c01 = (x) => Math.min(1, Math.max(0, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const io = (x) => { x = c01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const out3 = (x) => 1 - Math.pow(1 - c01(x), 3);
  // A stroke with pathLength 1 draws from nothing to whole as u goes from 0 to 1.
  const drawn = (el, u) => { el.style.strokeDashoffset = (1 - c01(u)).toFixed(4); };
  const show = (el, a, dy = 0) => { el.style.opacity = c01(a).toFixed(3); if (dy) el.style.transform = `translateY(${((1 - out3(a)) * dy).toFixed(1)}px)`; };
  const all = (el, sel) => [...el.querySelectorAll(sel)];
  const caps = (x, y, t, colour = INK2, size = 16, anchor = 'start') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="600" letter-spacing="${(size * 0.13).toFixed(1)}" fill="${colour}">${t.toUpperCase()}</text>`;
  const txt = (x, y, t, colour = INK, size = 22, weight = 500, anchor = 'start') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${colour}">${t}</text>`;
  const person = (x, y, colour = INK) => `<g transform="translate(${x} ${y})" fill="none" stroke="${colour}" stroke-width="1.75" stroke-linecap="round"><circle cx="0" cy="-5" r="4.5"/><path d="M-9 10c0-5 4-8 9-8s9 3 9 8"/></g>`;
  const tick = (x, y, colour = GREEN) => `<path d="M${x - 6} ${y}l4.5 5 8-10" fill="none" stroke="${colour}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>`;

  M.style('od-band', `
    .od { position: absolute; left: 0; top: 0; width: 1920px; height: 480px; }
    .od svg { position: absolute; left: 0; top: 0; display: block; overflow: visible; transform-origin: 0 44px; }
    .od svg text { font-family: var(--sans); }
    .od [pathLength] { stroke-dasharray: 1; }
    .od .st { fill: none; stroke: ${INK}; stroke-width: 2.5; stroke-linecap: round; }
    .od .hl { fill: none; stroke: ${INK3}; stroke-width: 1.25; }
    .od .big { font-weight: 700; letter-spacing: -.03em; }
    .od rect { transform-box: fill-box; transform-origin: 0 50%; }
    .od .pr, .od .one text { transform-box: fill-box; transform-origin: 0 100%; }
  `);
  const picture = (inner, html) => { const el = M.html(`<div class="od"><svg width="1920" height="480" viewBox="0 0 1600 400">${html}</svg></div>`); inner.appendChild(el); return el; };

  /* ---------- the gateway: a system, its requests, the gateway and the models ---------- */
  function flow(inner) {
    const X0 = 156, GX = 600, SY = 200, EY = 300, FX = 880, MX = 1160, END = 1590, ROW = { a: 80, b: 160, c: 240, y: 330 };
    const fan = (y0, y1) => `H${FX}C${FX + 120} ${y0} ${FX + 170} ${y1} ${MX - 9} ${y1}`;
    const MODELS = [['a', 'Vendor A · large model', 240, '$0.035'], ['b', 'Vendor B · mid model', 82, '$0.012'], ['c', 'Vendor C · small model', 30, '$0.0044']];
    // A stream is a dotted line whose dots move. Fewer dots are a smaller share of the requests.
    const stream = (k, d, gap, colour = INK) => `<path class="st s-${k}" d="${d}" stroke="${colour}" stroke-dasharray="3 ${gap}"/>`;
    const SHARES = [[5, 317], [25, 61], [50, 29], [100, 13]], REST = [[95, 13], [75, 17], [50, 29]];
    const TRAY = 24, bar = (i) => [532 + 30 * (i % 2), 168 - 8 * Math.floor(i / 2)];
    const STACK = (i) => [MX + 24 + 30 * (i % 2), 340 - 4 * Math.floor(i / 2)];
    const NEXT = 10, STEPS = ['5%', '25%', '50%', '100%'], SX = [640, 702, 770, 838];
    const el = picture(inner, `
      <g class="src"><rect x="124" y="209" width="12" height="9" fill="#8f8f8f"/><circle cx="130" cy="196" r="13" fill="${Y}"/>${txt(130, 128, 'Loan origination', INK, 24, 500, 'middle')}</g>
      <g class="gw"><path d="M${GX} 46V362" stroke="${Y}" stroke-width="1.5" fill="none" pathLength="1"/>${caps(GX, 30, 'Akka gateway', Y, 18, 'middle')}</g>
      ${stream('in', `M${X0} ${SY}H${GX}`, 13)}
      ${stream('straight', `M${GX} ${SY}H${END}`, 13)}
      ${REST.map(([s, g]) => stream(`a${s}`, `M${GX} ${SY}${fan(SY, ROW.a)}`, g)).join('')}${stream('a100', `M${GX} ${SY}${fan(SY, ROW.a)}`, 13)}
      ${stream('ghost', `M${GX} ${SY}${fan(SY, ROW.c)}`, 13, INK3)}
      <path class="yl" d="M${FX} ${SY}${fan(SY, ROW.y).slice(String(FX).length + 1)}" fill="none" stroke="${DIM}" stroke-width="1"/><path class="el" d="M${FX} ${EY}${fan(EY, ROW.y).slice(String(FX).length + 1)}" fill="none" stroke="${DIM}" stroke-width="1"/>
      ${SHARES.map(([s, g]) => stream(`y${s}`, `M${GX} ${SY}${fan(SY, ROW.y)}`, g, Y)).join('')}
      ${stream('ein', `M150 208C205 214 225 ${EY} 300 ${EY}H${GX}`, 21)}${stream('ea', `M${GX} ${EY}${fan(EY, ROW.a)}`, 21)}${stream('ey', `M${GX} ${EY}${fan(EY, ROW.y)}`, 317, Y)}
      <g class="hero"><circle r="13" fill="none" stroke="${INK}" stroke-width="1.25"/><circle r="6.5" fill="#fff"/></g>
      <g class="say">${txt(170, 252, '“Which documents do you still need?”', INK2, 23)}</g>
      <g class="wk">${txt(170, 252, '61,900 questions like it, every week', INK2, 23)}</g>
      <g class="tok">
        <g>${caps(250, 78, 'Reads 10,600 tokens', INK2, 16)}<rect x="250" y="90" width="220" height="10" rx="5" fill="${INK}"/>${txt(484, 101, '$0.0254', INK, 22, 600)}</g>
        <g>${caps(250, 134, 'Writes 600 tokens', INK2, 16)}<rect x="250" y="146" width="12.5" height="10" rx="5" fill="${INK}"/>${txt(276, 157, '$0.0096', INK, 22, 600)}</g>
      </g>
      <g class="one"><text class="big" x="624" y="150" font-size="56" fill="${Y}">$0.035</text>${caps(626, 178, 'One question', INK2, 15)}</g>
      <g class="tray">${Array.from({ length: TRAY }, () => `<rect width="24" height="3" fill="${Y}"/>`).join('')}</g>
      <g class="next">${Array.from({ length: NEXT }, () => `<rect width="24" height="3" fill="${Y}"/>`).join('')}</g>
      <g class="lab">${person(633, 237)}${txt(656, 245, 'Applicant questions', INK, 24)}
        <text class="pr big" x="620" y="280" font-size="27" fill="${Y}">$0.035</text>${txt(712, 280, 'a question', INK2, 19)}<text class="wkc" x="818" y="280" font-size="19" font-weight="500" fill="${INK2}">$2,165 a week</text></g>
      <g class="mh">${caps(MX + 22, 34, 'What one question costs', INK3, 15)}</g>
      ${MODELS.map(([k, name, len, price]) => `<g class="md md-${k}"><circle cx="${MX}" cy="${ROW[k]}" r="6" fill="${INK}"/>${txt(MX + 22, ROW[k] - 6, name, INK, 22)}
        <rect x="${MX + 22}" y="${ROW[k] + 6}" width="${len}" height="8" rx="4" fill="${INK3}"/>${txt(MX + 34 + len, ROW[k] + 16, price, INK2, 19)}</g>`).join('')}
      <g class="md-y"><circle cx="${MX}" cy="${ROW.y}" r="6" fill="${Y}"/>${txt(MX + 22, ROW.y - 6, 'Your model', INK, 22)}
        <rect x="${MX + 22}" y="${ROW.y + 6}" width="21" height="8" rx="4" fill="${Y}"/>${txt(MX + 55, ROW.y + 16, '$0.003', Y, 19, 600)}${caps(MX + 22, ROW.y + 40, 'Runs on your GPUs', INK2, 13)}</g>
      <g class="rule"><rect x="636" y="40" width="250" height="148" rx="10" fill="#000" stroke="${INK3}" stroke-width="1.25"/>${caps(652, 66, 'Rule · draft', Y, 15)}
        ${txt(652, 95, 'Applicant questions', INK, 20)}${txt(652, 121, '→ Vendor C · small model', INK, 20)}
        <g class="cnt"><path d="M652 134H870" class="hl"/>${txt(652, 157, '6,190 of 8,840 would move', INK2, 18)}${txt(652, 180, '$217 → $27', Y, 20, 600)}</g></g>
      <g class="teach"><path class="st" d="M1500 ${ROW.a + 10}H1566V${ROW.y + 6}H1380" stroke="${INK3}" stroke-dasharray="3 13"/>${caps(1548, 206, 'Answers from the large model', INK2, 15, 'end')}</g>
      <g class="evals">${[0, 1, 2, 3, 4].map((i) => `<g>${tick(1262 + 24 * i, 332)}</g>`).join('')}${caps(1256, 366, 'Your evaluations', INK2, 15)}</g>
      <g class="bar"><path d="M1412 338H1562" class="hl"/><path d="M1506 318V358" stroke="${INK}" stroke-width="1.5"/>${caps(1506, 304, 'Quality bar', INK2, 15, 'middle')}${person(1428, 300)}
        <g class="v1"><circle cx="1454" cy="338" r="6" fill="${INK3}"/>${txt(1454, 368, 'v1', INK3, 18, 500, 'middle')}</g>
        <g class="v2"><circle cy="338" r="6.5"/><text y="368" font-size="18" font-weight="600" text-anchor="middle">v2</text></g></g>
      <g class="v3">${caps(1434, 336, 'v3', INK2, 16)}</g>
      <g class="exp">${caps(626, 62, 'Share to your model', INK2, 15)}${STEPS.map((s, i) => `<text class="sp" x="${SX[i]}" y="100" font-size="25" font-weight="600">${s}</text>`).join('')}
        <g class="ask">${person(916, 90)}</g><g class="ok">${person(916, 90, GREEN)}</g>
        <g class="lim">${caps(742, 144, 'Cost', INK2, 15, 'end')}<rect x="754" y="134" width="70" height="10" fill="#2e2e2e"/><path d="M754 139H884" class="hl"/><circle class="d1" cx="770" cy="139" r="5.5"/></g>
        <g class="lim">${caps(742, 176, 'Failed share', INK2, 15, 'end')}<rect x="754" y="166" width="82" height="10" fill="#2e2e2e"/><path d="M754 171H884" class="hl"/><circle class="d2" cx="790" cy="171" r="5.5"/></g></g>
      <g class="elig">${txt(620, 336, 'Eligibility assessments', INK, 22)}<circle class="ed" cy="${EY}" r="6"/>
        <g class="over">${caps(620, 364, 'Failed share over its limit', RED, 15)}</g><g class="back">${caps(620, 364, 'Returned to the proven model', INK2, 15)}</g></g>`);
    const q = (s) => el.querySelector(s), S = (k) => q(`.s-${k}`);
    const streams = all(el, '.st'), tray = all(el, '.tray rect'), next = all(el, '.next rect'), steps = all(el, '.sp'), evals = all(el, '.evals > g');
    const hero = q('.hero'), v2 = q('.v2'), price = q('.pr'), week = q('.wkc');
    const place = (r, x, y, a) => { r.setAttribute('x', x.toFixed(1)); r.setAttribute('y', y.toFixed(1)); r.style.opacity = c01(a).toFixed(3); };
    /** Every field is 0..1 unless noted. a: the picture. phase: seconds, which moves every stream.
        hero: the first request's place on its line, 0 at the system and 1 at the right edge (null hides it).
        tray, next: how many records stand at the gateway. lift, lift2: the records travelling to the model they train.
        share: the trained model's share of applicant questions, as an index into 5, 25, 50, 100 (with a fraction while it changes; -1 for none).
        vendor: 0 the stream leaves the frame, 1 it reaches the large model. cheap: the price after the change.
        zoom: how close the picture is seen, 1 for the whole of it. */
    function set(st) {
      el.style.opacity = c01(st.a);
      if (st.a <= 0) return;
      el.firstElementChild.style.transform = `scale(${st.zoom.toFixed(4)})`;
      const off = (-48 * st.phase).toFixed(2);
      streams.forEach((p) => { p.style.strokeDashoffset = off; });
      show(q('.src'), st.src); show(q('.gw'), st.gw * 3); drawn(q('.gw path'), st.gw);
      S('in').style.opacity = c01(st.stream);
      // Applicant questions: off the frame until the models stand, then to the large model, then shared with the trained one.
      const k = st.share;
      S('straight').style.opacity = c01(st.stream) * (1 - c01(st.vendor));
      S('a100').style.opacity = c01(st.stream) * c01(st.vendor) * c01(-k);
      [0, 1, 2].forEach((i) => { S(`a${[95, 75, 50][i]}`).style.opacity = c01(st.stream) * c01(1 - Math.abs(k - i)); });
      [0, 1, 2, 3].forEach((i) => { S(`y${[5, 25, 50, 100][i]}`).style.opacity = c01(st.stream) * (i === 3 ? c01(k - 2) : c01(1 - Math.abs(k - i))); });
      S('ghost').style.opacity = 0.75 * c01(st.replay);
      q('.yl').style.opacity = c01(st.stream) * c01(k + 1) * (1 - c01(k - 2));
      // The first request, alone on its line.
      if (st.hero == null) hero.style.opacity = 0;
      else { hero.style.opacity = c01(st.heroA); hero.style.transform = `translate(${lerp(X0, END, st.hero).toFixed(1)}px, ${SY}px)`; }
      show(q('.say'), st.say, 10); show(q('.wk'), st.weekly, 10);
      all(el, '.tok > g').forEach((g, i) => { const u = st.tokens[i]; show(g, u * 2.5); g.querySelector('rect').style.transform = `scaleX(${out3(u * 1.4 - 0.2).toFixed(3)})`; });
      q('.tok').style.opacity = 1 - c01(st.merge * 2);
      // The price of the one request, as the gateway records it.
      const one = q('.one');
      one.style.opacity = c01(st.merge * 3 - 0.6) * (1 - c01(st.label * 2));
      one.firstElementChild.style.transform = `scale(${(1 + 0.3 * Math.sin(Math.PI * c01(st.merge))).toFixed(3)})`;
      // Records at the gateway, and their travel to the model they train.
      tray.forEach((r, i) => { const [x0, y0] = bar(i), [x1, y1] = STACK(i), u = io(st.lift * 1.5 - (0.5 * i) / TRAY);
        place(r, lerp(x0, x1, u), lerp(y0, y1, u) - 60 * Math.sin(Math.PI * u), c01(st.tray - i) * (1 - c01(st.formed * 2))); });
      next.forEach((r, i) => { const [x0, y0] = bar(i), u = io(st.lift2 * 1.5 - (0.5 * i) / NEXT);
        place(r, lerp(x0, 1470 + 30 * (i % 2), u), lerp(y0, 340 - 4 * Math.floor(i / 2), u) - 60 * Math.sin(Math.PI * u), c01(st.next - i)); });
      show(q('.v3'), st.lift2 * 3 - 2);
      // The use case's name and what it costs.
      show(q('.lab'), st.label, 10);
      const cheap = st.cheap > 0.5;
      if (price._c !== cheap) { price._c = cheap; price.textContent = cheap ? '$0.003' : '$0.035'; week.textContent = cheap ? '$186 a week' : '$2,165 a week'; }
      price.style.transform = `scale(${(1 + 0.45 * Math.sin(Math.PI * c01(st.cheap))).toFixed(3)})`;
      week.style.opacity = c01(st.week);
      // The models, and the rule tried on last week.
      show(q('.mh'), st.models[0] * 2);
      MODELS.forEach(([name], i) => { const g = q(`.md-${name}`), u = st.models[i]; show(g, u * 2, 14); g.querySelector('rect').style.transform = `scaleX(${out3(u * 1.5 - 0.3).toFixed(3)})`; });
      q('.md-a circle').setAttribute('fill', st.vendor > 0.5 && st.share < 2.5 ? Y : INK);
      show(q('.rule'), st.rule, 10); show(q('.cnt'), st.count);
      // A model of the owner's: the teacher, the evaluations, the quality bar, and the model in its row.
      show(q('.teach'), st.teach); evals.forEach((g, i) => show(g, st.evals * 5 - i));
      q('.evals').style.opacity = (1 - c01(st.bar * 3)) * (1 - c01(st.formed * 4)); q('.evals').lastElementChild.style.opacity = c01(st.evals * 5);
      show(q('.bar'), st.bar * 3); show(q('.v1'), st.bar * 3 - 1.2);
      const pass = io(st.v2), vx = lerp(1454, 1546, pass).toFixed(1), vc = pass > 0.62 ? GREEN : INK;
      v2.style.opacity = c01(st.v2 * 6); v2.firstElementChild.setAttribute('cx', vx); v2.lastElementChild.setAttribute('x', vx);
      v2.firstElementChild.setAttribute('fill', vc); v2.lastElementChild.setAttribute('fill', vc);
      show(q('.md-y'), st.formed * 2 - 0.6, 10);
      // The trained model's share, the limits, and the second use case that crosses one.
      show(q('.exp'), st.exp, 10);
      steps.forEach((s, i) => s.setAttribute('fill', k >= i - 0.5 ? Y : DIM));
      q('.ask').style.opacity = c01(st.ask) * (1 - c01(st.approved * 3)); q('.ok').style.opacity = c01(st.approved * 3) * c01(st.ask);
      all(el, '.lim').forEach((g, i) => show(g, st.limits[i] * 2));
      q('.d1').setAttribute('fill', st.limits[0] > 0.8 ? GREEN : INK); q('.d2').setAttribute('fill', st.limits[1] > 0.8 ? GREEN : INK);
      const e = st.elig;
      S('ein').style.opacity = S('ea').style.opacity = c01(e.a); S('ey').style.opacity = q('.el').style.opacity = c01(e.a) * c01(e.branch);
      show(q('.elig'), e.a, 10);
      const ed = q('.ed'); ed.setAttribute('cx', lerp(FX - 40, FX + 14, io(e.cross)).toFixed(1)); ed.setAttribute('fill', e.cross > 0.6 ? RED : INK); ed.style.opacity = c01(e.cross * 4);
      q('.over').style.opacity = c01(e.cross * 3 - 1.6) * (1 - c01(e.back * 3)); q('.back').style.opacity = c01(e.back * 3 - 1);
    }
    return { el, set, gate: (GX - X0) / (END - X0) };
  }

  /* ---------- the week's cost, divided four ways ---------- */
  function split(inner) {
    const X0 = 600, W = 940, TOTAL = 4812;
    const ROWS = [
      ['By team', [['Customer support', 2502], ['Lending operations', 1588], ['Compliance', 722]]],
      ['By AI agent', [['Applicant support', 2165], ['Eligibility assessor', 1203], ['Notice writer', 722], ['', 337], ['', 241], ['', 144]]],
      ['By use case', [['Applicant questions', 2165], ['Eligibility assessments', 1203], ['Notices', 722], ['', 337], ['', 241], ['', 144]]],
      ['By model', [['Vendor A · large model', 3371], ['Vendor B · mid', 982], ['', 459]]],
    ];
    const money = (n) => '$' + n.toLocaleString('en-US');
    const el = picture(inner, `<g class="h">${caps(90, 150, 'Loan origination · one week', INK2, 16)}</g><text class="big" x="86" y="238" font-size="92" fill="${INK}">$4,812</text>
      ${ROWS.map(([name, segs], r) => { const y = 22 + 90 * r; let x = X0;
        return `<g class="rw">${caps(X0 - 26, y + 36, name, INK2, 16, 'end')}${segs.map(([label, n], i) => { const w = (W * n) / TOTAL - 4, x0 = x; x += w + 4;
          return `<g class="sg"><rect x="${x0.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="60" rx="6" fill="#000" stroke="${i ? INK3 : Y}" stroke-width="${i ? 1.25 : 1.75}"/>
            ${label ? txt(x0 + 12, y + 25, label, INK, 19) + txt(x0 + 12, y + 50, money(n), i ? INK2 : Y, 21, 600) : ''}</g>`; }).join('')}</g>`; }).join('')}`);
    const rows = all(el, '.rw');
    /** a: the picture; total: the week's figure; rows: one 0..1 for each of the four divisions. */
    function set(st) {
      el.style.opacity = c01(st.a);
      if (st.a <= 0) return;
      show(el.querySelector('.big'), st.total, 14); el.querySelector('.h').style.opacity = c01(st.total);
      rows.forEach((g, r) => { const u = st.rows[r]; g.firstElementChild.style.opacity = c01(u * 3);
        all(g, '.sg').forEach((s, i, list) => { s.style.opacity = c01(u * (list.length + 1.5) - i); }); });
    }
    return { el, set };
  }

  /* ---------- a budget: its owner, the cost to date and where the month will end ---------- */
  function budget(inner) {
    const x = (d) => 440 + 30 * (d - 1), y = (n) => 334 - (n / 22000) * 290;
    const el = picture(inner, `${caps(90, 132, 'Loan origination · November', INK2, 16)}<text class="big" x="87" y="208" font-size="66" fill="${INK}">$14,960</text>
      ${caps(90, 246, 'Cost to date, day 22', INK3, 15)}<g class="own">${person(101, 292)}${txt(124, 300, 'Owner: lending operations', INK2, 20)}</g>
      <path d="M${x(1)} 334H${x(30)}" class="hl"/>${caps(x(1), 364, '1', INK3, 14, 'middle')}${caps(x(22), 364, 'Day 22', INK3, 14, 'middle')}${caps(x(30), 364, '30', INK3, 14, 'middle')}
      <g class="bl"><path d="M${x(1)} ${y(20000)}H${x(30)}" stroke="${INK2}" stroke-width="1.25" stroke-dasharray="2 7" fill="none"/>${caps(x(1), y(20000) - 14, 'Budget $20,000', INK2, 15)}</g>
      <path class="act" d="M${x(1)} 334L${x(22)} ${y(14960)}" stroke="${INK}" stroke-width="2.25" fill="none" pathLength="1"/><circle class="now" cx="${x(22)}" cy="${y(14960)}" r="5" fill="${INK}"/>
      <path class="prj" fill="none" stroke-width="2.25" stroke-dasharray="7 7"/><circle class="end" r="5.5"/>
      <text class="amt big" x="${x(30) + 22}" font-size="30"></text><text class="chip" x="${x(30) + 22}" font-size="15" font-weight="600" letter-spacing="2"></text>`);
    const q = (s) => el.querySelector(s);
    /** a: the picture; grow: the cost to date drawing; prj: the projection drawing; over: 1 projected over, 0 within budget. */
    function set(st) {
      el.style.opacity = c01(st.a);
      if (st.a <= 0) return;
      drawn(q('.act'), st.grow); q('.now').style.opacity = c01(st.grow * 4 - 3); show(q('.bl'), st.grow * 3); show(q('.own'), st.grow * 3 - 1, 8);
      const amount = lerp(19620, 20930, io(st.over)), over = amount > 20000, colour = over ? RED : GREEN, u = c01(st.prj);
      const ex = lerp(x(22), x(30), u), ey = lerp(y(14960), y(amount), u);
      q('.prj').setAttribute('d', `M${x(22)} ${y(14960)}L${ex.toFixed(1)} ${ey.toFixed(1)}`); q('.prj').setAttribute('stroke', colour); q('.prj').style.opacity = u > 0 ? 1 : 0;
      const end = q('.end'); end.setAttribute('cx', ex.toFixed(1)); end.setAttribute('cy', ey.toFixed(1)); end.setAttribute('fill', colour); end.style.opacity = c01(u * 5 - 4);
      const amt = q('.amt'), chip = q('.chip'), ty = over ? y(amount) + 2 : y(amount) + 40;
      amt.textContent = '$' + Math.round(amount).toLocaleString('en-US'); amt.setAttribute('y', ty.toFixed(1)); amt.setAttribute('fill', colour);
      chip.textContent = over ? 'PROJECTED OVER' : 'WITHIN BUDGET'; chip.setAttribute('y', (ty + 26).toFixed(1)); chip.setAttribute('fill', colour);
      amt.style.opacity = chip.style.opacity = c01(u * 5 - 4);
    }
    return { el, set };
  }

  /* ---------- the spending that was avoidable, by kind ---------- */
  function avoid(inner) {
    const KINDS = [['$612', 'Prompts sent without the cache'], ['$203', 'Requests that were repeated'], ['$148', 'Attempts that failed']], CX = [320, 800, 1280];
    const el = picture(inner, `<g class="h">${caps(800, 52, 'Loan origination · avoidable spending in one week', INK2, 16, 'middle')}</g>
      ${KINDS.map(([n, name], k) => `<g class="kd">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${CX[k] - 56 + 28 * i}" cy="118" r="7.5" fill="none" stroke="${INK}" stroke-width="1.5"/>`).join('')}
        <text class="big" x="${CX[k]}" y="232" font-size="84" text-anchor="middle" fill="${INK}">${n}</text>${caps(CX[k], 286, name, INK2, 16, 'middle')}</g>`).join('')}`);
    const kinds = all(el, '.kd');
    /** a: the picture; kinds: one 0..1 for each kind. */
    function set(st) {
      el.style.opacity = c01(st.a);
      if (st.a <= 0) return;
      kinds.forEach((g, k) => show(g, st.kinds[k] * 1.6, 16));
    }
    return { el, set };
  }

  /* ---------- the ledger: each change's estimate beside what it realized ---------- */
  function ledger(inner) {
    const C = [150, 860, 1090, 1300];
    const row = (y, name, est, real, status, colour) => `<g class="lr">${txt(C[0], y, name, INK, 25)}${txt(C[1], y, est, INK2, 24)}${txt(C[2], y, real, colour === GREEN ? Y : INK3, 26, 600)}${caps(C[3], y - 2, status, colour, 16)}</g>`;
    const el = picture(inner, `${['Change', 'Estimated a day', 'Realized a day', 'Status'].map((h, i) => caps(C[i], 84, h, INK3, 15)).join('')}<path d="M150 104H1500" class="hl"/>
      ${row(166, 'Applicant questions on your model', '$265 to $298', '$283', 'Within estimate', GREEN)}<path d="M150 200H1500" class="hl" style="opacity:.5"/>
      ${row(262, 'Eligibility assessments on your model', '—', '—', 'Rolled back', INK2)}`);
    const rows = all(el, '.lr');
    /** a: the picture; rows: one 0..1 for each change. */
    function set(st) {
      el.style.opacity = c01(st.a);
      if (st.a <= 0) return;
      rows.forEach((g, i) => show(g, st.rows[i] * 1.6, 16));
    }
    return { el, set };
  }

  /* ---------- accuracy and speed, before the change and after ---------- */
  function quality(inner) {
    const MX = 280, N = 20, BAR = MX + 26 * 17.5, TX = 1020;
    const marks = (y, pass) => Array.from({ length: N }, (_, i) => (i < pass ? `<g class="mk">${tick(MX + 26 * i, y)}</g>` : `<circle class="mk" cx="${MX + 26 * i + 2}" cy="${y}" r="5.5" fill="none" stroke="${INK3}" stroke-width="1.5"/>`)).join('');
    const el = picture(inner, `<g class="h1">${caps(140, 74, 'Evaluations passed', INK2, 16)}</g>
      <g class="ev">${txt(140, 162, 'Before', INK2, 22)}${marks(155, 19)}</g><g class="ev">${txt(140, 248, 'After', INK, 22)}${marks(241, 19)}</g>
      <g class="qb"><path d="M${BAR} 120V280" stroke="${INK}" stroke-width="1.5" stroke-dasharray="2 6" fill="none"/>${caps(BAR, 306, 'Quality bar', INK2, 15, 'middle')}</g>
      <g class="h2">${caps(900, 74, 'Time to answer', INK2, 16)}</g>
      <g class="tm">${txt(900, 162, 'Before', INK2, 22)}<rect x="${TX}" y="144" width="360" height="12" rx="6" fill="${INK3}"/>${txt(TX + 376, 162, '1.3 s', INK2, 24, 600)}</g>
      <g class="tm">${txt(900, 248, 'After', INK, 22)}<rect x="${TX}" y="230" width="72" height="12" rx="6" fill="${Y}"/>${txt(TX + 88, 248, '0.26 s', Y, 24, 600)}</g>`);
    const ev = all(el, '.ev'), tm = all(el, '.tm');
    /** a: the picture; evals and times: one 0..1 for before and one for after. */
    function set(st) {
      el.style.opacity = c01(st.a);
      if (st.a <= 0) return;
      el.querySelector('.h1').style.opacity = c01(st.evals[0] * 3); el.querySelector('.h2').style.opacity = c01(st.times[0] * 3);
      ev.forEach((g, k) => { g.firstElementChild.style.opacity = c01(st.evals[k] * 3); all(g, '.mk').forEach((m, i) => { m.style.opacity = c01(st.evals[k] * (N + 4) - i); }); });
      show(el.querySelector('.qb'), st.evals[0] * 3 - 1.5);
      tm.forEach((g, k) => { show(g, st.times[k] * 2.5); g.querySelector('rect').style.transform = `scaleX(${out3(st.times[k] * 1.4 - 0.2).toFixed(3)})`; });
    }
    return { el, set };
  }

  window.Band = { flow, split, budget, avoid, ledger, quality };
})();
