
  /* ------------------------------------------------------------------------------------------------------------
     The Akka Verify page's own figures. Each is drawn in the page as plain HTML, finished, in the element marked
     data-vx: the same picture as the section's slide, laid out for a narrow screen. A phone figure is built from
     that markup, and plays it from attributes on its parts:

       data-p="key"   a part of the figure with its own clock, which starts when the part comes on screen
       data-a="1.2"   the element rises into place at that time on its part's clock, or on the figure's
       data-on="2.0"  the element takes the class "on" at that time; verify.css holds what each kind of element
                      looks like before then, under .vx-go
       data-n="241"   the element counts up to that figure from the time in its data-a

     `more(root)` adds motion that keeps going and returns its own at(t, live). */
  const vx = (name, more) => ({
    to: 12, live: true,
    build(root) {
      const src = document.querySelector(`.vx[data-vx="${name}"]`);
      root.classList.add(...[...src.classList].filter((c) => c.indexOf('vx') === 0), 'vx-go');
      root.innerHTML = src.innerHTML;
      const items = [...root.querySelectorAll('[data-a],[data-on]')].map((el) => ({ el, a: el.dataset.a, on: el.dataset.on, n: +el.dataset.n || 0, p: el.closest('[data-p]') }));
      const extra = more ? more(root) : null;
      return (t, live, part) => {
        items.forEach((it) => {
          const tt = it.p ? part(it.p.dataset.p, it.p) : t;
          if (it.a != null) rise(it.el, tt, +it.a);
          if (it.on != null) it.el.classList.toggle('on', tt >= +it.on);
          if (it.n) it.el.textContent = Math.round(it.n * out3(prog(tt, +it.a, 1.6)));
        });
        if (extra) extra(t, live);
      };
    },
  });
  ['risk', 'kinds', 'build', 'programs', 'tests', 'human', 'patterns', 'trace', 'evidence', 'elsewhere', 'review'].forEach((name) => { FIG[name] = vx(name); });

  /* The ring of parties: white points travel out and back on every line, on the live clock. */
  FIG.ring = vx('ring', (root) => {
    const g = root.querySelector('svg'), C = [160, 200];
    const ends = [[40, 70], [280, 70], [40, 200], [280, 200], [40, 330], [280, 330]];
    const dots = ends.map(() => [0, 1].map(() => svg('circle', { class: 'tf', r: 2.4 }, g)));
    return (t, live) => {
      const on = prog(t, 0.8, 0.5);
      ends.forEach((e, i) => dots[i].forEach((c, j) => {
        const f = ((live / (2.8 + j * 0.5) + i * 0.37 + j * 0.5) % 1 + 1) % 1, k = 0.24 + 0.72 * (j ? 1 - f : f);
        c.setAttribute('cx', lerp(C[0], e[0], k).toFixed(1)); c.setAttribute('cy', lerp(C[1], e[1], k).toFixed(1));
        c.style.opacity = (on * Math.min(1, f / 0.1, (1 - f) / 0.1)).toFixed(3);
      }));
    };
  });
