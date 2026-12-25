/* Shared helpers for the concept drafts c01..c15. Each slide keeps its own geometry and motion; this file only holds
   the headline block, the common styles and small drawing utilities. */
window.CX = {
  /* beat times: before settled at 5, transformation settled at 9, consequence settled at 13 */
  B1: 5.0, B2: 9.0, B3: 13.0,
  GF: [241, 241, 241, 0.10], GB: [241, 241, 241, 0.34], GT: [166, 166, 166, 1],
  YF: [255, 206, 74, 0.20], YB: [255, 206, 74, 1], BF: [0, 219, 221, 0.20], BB: [0, 219, 221, 1],

  mix(a, b, p) { return `rgba(${[0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * p)).join(',')},${(a[3] + (b[3] - a[3]) * p).toFixed(3)})`; },
  lerp(a, b, p) { return a + (b - a) * p; },

  person(h, cls = '') {
    return `<svg class="cx-p ${cls}" viewBox="0 0 24 28" width="${(h * 24 / 28).toFixed(1)}" height="${h}" aria-hidden="true">`
      + '<circle cx="12" cy="7" r="5.5"/><path d="M2 27c0-6.6 4.5-11 10-11s10 4.4 10 11z"/></svg>';
  },

  /* a positioned element; style is the inline style, html its content */
  add(root, cls, style, html = '') { return Mock.mount(root, `<div class="cx-a ${cls}" style="${style}">${html}</div>`).root; },
  place(el, x, y, w, h) { el.style.left = x + 'px'; el.style.top = y + 'px'; if (w != null) el.style.width = w + 'px'; if (h != null) el.style.height = h + 'px'; },

  /* headline in two lines (second line yellow) and a one-line subtitle; stores slide.head and slide.st */
  head(slide, root, l1, l2, sub, id) {
    const M = Mock;
    root.classList.add(id);
    M.style('cx-common', `
      .cx-a { position: absolute; box-sizing: border-box; }
      .cx-p { display: block; flex: none; fill: var(--soft-grey); }
      .cx-p.y { fill: var(--yellow); }
      .cx-st { left: var(--gut); top: 302px; margin: 0; font: 500 32px/1.2 var(--sans); color: var(--ink-2); white-space: nowrap; }
      .cx-lb { font: 600 22px/1 var(--sans); letter-spacing: .14em; text-transform: uppercase; color: var(--soft-grey); white-space: nowrap; }
      .cx-tx { font: 500 28px/1.15 var(--sans); color: var(--ink); white-space: nowrap; }
      .cx-tx.y { color: var(--yellow); }
      .cx-hl { height: 0; border-top: 1px solid rgba(241,241,241,.26); }
    `);
    M.dotGrid(root);
    slide.head = Talk.lines(root.appendChild(M.html('<div class="tk-top"></div>')), l2 ? [l1, `<span class="tk-y">${l2}</span>`] : [`<span>${l1}</span>`]);
    slide.st = M.mount(root, `<p class="cx-st cx-a">${sub}</p>`).root;
  },
  headAt(slide, t) {
    Talk.linesAt(slide.head, t, 0.7, 0.14, 1.1);
    Mock.fade(slide.st, t, 1.3, 0.6);
  },
};
