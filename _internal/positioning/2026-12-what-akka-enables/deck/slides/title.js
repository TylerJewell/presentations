/* Title. The Akka mark and the presenter's name, the title, and under it one customer result at a time, turning over
   quietly while the presenter greets the room. The turnover runs on the live clock, so it continues while the slide
   holds. The greeting is written for each meeting. */
const TITLE_PROOFS = [
  ['John Hancock', 'A mainframe system in pre-production in 96 hours'],
  ['Coupang', 'Over a million transactions a second'],
  ['Manulife', 'An underwriting calculator rebuilt in four days'],
  ['Capital One', 'A two-day batch became a 200-millisecond decision'],
  ['Dojo', 'Merchant onboarding in production in a few weeks'],
  ['Verizon', 'From 1,600 to 12,000 orders a minute'],
  ['The eighth-largest global bank', 'A payments prototype in one working day'],
  ['CCS Medical', 'Models and model training moved in two months'],
  ['Global airline', 'A RAG chat application rewritten in 36 hours'],
  ['Swiggy', 'P99 latency halved'],
  ['Manulife', 'Agents 30 to 50% faster after moving from Python'],
];
const PROOF_EVERY = 4.4, PROOF_FADE = 0.9;
registerSlide({
  id: 'title',
  act: 'opening',
  title: 'Your roadmap, accelerated',
  transition: 'cross',
  beats: [
    {
      t: 4.2,
      say: "[A greeting to the executives by name, written for each meeting.] Thank you for the time today. I want to talk about how your company can adopt AI faster.",
    },
  ],

  render(root) {
    const M = Mock;
    root.classList.add('sl-ti');
    M.style('sl-ti', `
      .sl-ti .mark { left: var(--gut); top: 104px; }
      .sl-ti .who { right: var(--gut); top: 106px; display: flex; gap: 18px; align-items: baseline; }
      .sl-ti .who b { font: 700 28px/1 var(--sans); letter-spacing: -.01em; color: var(--ink); }
      .sl-ti .who span { font: 500 26px/1 var(--sans); color: var(--ink-2); }
      .sl-ti .hero { left: var(--gut); top: 360px; }
      .sl-ti .hero .tk-hero { font-size: 136px; }
      .sl-ti .pf { left: var(--gut); top: 760px; width: 1400px; }
      .sl-ti .pf b { display: block; font: 700 30px/1.3 var(--sans); letter-spacing: -.01em; color: var(--ink); }
      .sl-ti .pf .lw { height: 76px; display: flex; align-items: flex-end; margin-bottom: 16px; }
      .sl-ti .pf .lw b { line-height: 1; }
      .sl-ti .pf span { display: block; font: 500 30px/1.3 var(--sans); color: var(--ink-3); }
    `);
    M.dotGrid(root);
    this.mark = M.mount(root, `<div class="mark">${M.markSVG(30)}</div>`).root;
    this.who = M.mount(root, `<div class="who"><b>Tyler Jewell</b><span>CEO, Akka</span></div>`).root;
    /* each customer is shown by its logo; the bank, which is never shown by logo, by its description */
    this.pf = TITLE_PROOFS.map(([who, what]) => M.mount(root, `<div class="pf"><div class="lw">${Logos.of(who) ? Logos.img(who, 52) : Logos.PSEUDO[who] ? Logos.pseudo(who, 46) : `<b>${who}</b>`}</div><span>${what}</span></div>`).root);
    this.hero = Talk.lines(root.appendChild(M.html('<div class="hero"></div>')), ['Your roadmap,', '<span class="tk-y">accelerated.</span>'], 'tk-hero');
  },

  at(t) {
    const M = Mock;
    M.fade(this.mark, t, 0.1, 0.8);
    M.fade(this.who, t, 0.3, 0.8);
    Talk.linesAt(this.hero, t, 0.2, 0.16, 1.1);
    /* one result at a time: it fades in, holds, and fades out as the next fades in */
    const on = M.prog(t, 1.8, 1.0), u = M.abs(t) / PROOF_EVERY, k = Math.floor(u) % TITLE_PROOFS.length, f = (u % 1) * PROOF_EVERY;
    const a = Math.min(M.clamp(f / PROOF_FADE), M.clamp((PROOF_EVERY - f) / PROOF_FADE));
    this.pf.forEach((el, i) => { el.style.opacity = i === k ? (on * M.ease.css(a)).toFixed(3) : '0'; });
  },
});
