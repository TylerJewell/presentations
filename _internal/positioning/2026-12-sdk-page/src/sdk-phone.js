
  /* ------------------------------------------------------------------------------------------------------------
     The Akka SDK page's own figures. Each is drawn in the page as plain HTML, finished, in the element marked
     data-vx: the same picture as the section's slide, laid out for a narrow screen. A phone figure is built from
     that markup, and plays it from attributes on its parts:

       data-p="key"   a part of the figure with its own clock, which starts when the part comes on screen
       data-a="1.2"   the element rises into place at that time on its part's clock, or on the figure's
       data-on="2.0"  the element takes the class "on" at that time; sdk.css holds what each kind of element
                      looks like before then, under .vx-go

     `more(root)` adds what the attributes cannot say and returns its own at(t, live). */
  const vx = (name, more) => ({
    to: 12, live: true,
    build(root) {
      const src = document.querySelector(`.vx[data-vx="${name}"]`);
      root.classList.add(...[...src.classList].filter((c) => c.indexOf('vx') === 0), 'vx-go');
      root.innerHTML = src.innerHTML;
      const items = [...root.querySelectorAll('[data-a],[data-on]')].map((el) => ({ el, a: el.dataset.a, on: el.dataset.on, p: el.closest('[data-p]') }));
      const extra = more ? more(root) : null;
      return (t, live, part) => {
        items.forEach((it) => {
          const tt = it.p ? part(it.p.dataset.p, it.p) : t;
          if (it.a != null) rise(it.el, tt, +it.a);
          if (it.on != null) it.el.classList.toggle('on', tt >= +it.on);
        });
        if (extra) extra(t, live);
      };
    },
  });
  ['model', 'agent', 'team', 'workflow', 'flow', 'endpoints', 'controls', 'test', 'updates'].forEach((name) => { FIG[name] = vx(name); });

  /* The entity's state in memory after each of its three events. */
  FIG.entity = vx('entity', (root) => {
    const v = root.querySelector('.vx-en-v');
    return (t) => { v.textContent = t < 2.2 ? 'New' : t < 3.0 ? '1 item' : 'Paid'; };
  });

  /* The sessions each replica owns: twelve on each of three, nine on each of four once the fourth has joined, and
     twelve on each of the three that are left once the second has failed. */
  FIG.cluster = vx('cluster', (root) => {
    const reps = [...root.querySelectorAll('.vx-box p')].map((p) => [...p.children]);
    return (t) => {
      const own = t < 3.0 ? [12, 12, 12, 0] : t < 5.4 ? [9, 9, 9, 9] : [12, 0, 12, 12];
      reps.forEach((dots, r) => dots.forEach((d, k) => { d.style.opacity = k < own[r] ? 1 : 0; }));
    };
  });
