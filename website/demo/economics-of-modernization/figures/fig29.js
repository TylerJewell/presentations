/* Figure 21: the share of modernized systems rises as each one reaches parity. The camera rises over the plain.
   The legacy estate lights white, then most of it turns yellow as systems are modernized, and the measures a
   company tracks settle in the black above. */
(function () {
  const F = window.Figures, M = window.Mock, C = F.COLOURS;
  const stage = document.getElementById('stage');
  const pl = FX.plain(stage, -3200 * Math.cos(0.3));
  const fr = F.frame(stage, 'The share of modernized systems rises as each one reaches parity.');
  window.DURATION = 13;

  const FROM = { dist: 1911.3, elev: 0.2323, tz: 1271 }, TO = { dist: 3200, elev: 0.30, tz: 3676 };
  const mix = (a, b, k) => ({ dist: a.dist * Math.pow(b.dist / a.dist, k), elev: M.lerp(a.elev, b.elev, k), tz: M.lerp(a.tz, b.tz, k) });

  const MEAS = [['Reach', 'Capabilities agents can reach'], ['Parity', 'Answers that match the original'],
    ['Legacy load', 'Mainframe capacity in use'], ['Time to parity', 'From the start to matching answers']];
  const row = M.html(`<div style="position:absolute;left:150px;top:250px;width:1620px;display:grid;grid-template-columns:repeat(4,1fr);column-gap:36px">${
    MEAS.map(([k, v]) => `<div><div style="font:600 21px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--yellow)">${k}</div><div style="margin-top:12px;font:500 26px/1.25 var(--sans);color:var(--ink-2)">${v}</div></div>`).join('')}</div>`);
  fr.el.appendChild(row);
  const items = [...row.children];

  window.at = function (t) {
    const cam = mix(FROM, TO, M.p(t, 0.4, 7.5, 'inOutCubic'));
    pl.draw({
      cam,
      white: t >= 4 ? 1e9 : window.Plain.REACH * Math.pow(M.prog(t, 0.6, 3.2), 2.2),
      yellow: window.Plain.REACH * 0.82 * Math.pow(M.prog(t, 4.2, 5.4), 1.6),
      heroYellow: M.prog(t, 4.2, 0.4),
    });
    F.show(fr.hl, M.prog(t, 0.1, 0.8), 16);
    items.forEach((it, i) => F.show(it, M.prog(t, 8.6 + 0.45 * i, 0.7), 12));
  };
})();
