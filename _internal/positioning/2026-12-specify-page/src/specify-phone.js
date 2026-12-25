
  /* ------------------------------------------------------------------------------------------------------------
     The Akka Specify page's own figures. Each is drawn in the page as plain HTML, finished, in the element marked
     data-vx: the same picture as the section's slide, laid out for a narrow screen. A phone figure is built from
     that markup, and plays it from attributes on its parts:

       data-p="key"    a part of the figure with its own clock, which starts when the part comes on screen
       data-a="1.2"    the element rises into place at that time on its part's clock, or on the figure's
       data-on="2.0"   the element takes the class "on" at that time; specify.css holds what each kind of element
                       looks like before then, under .vx-go
       data-off="3.0"  the element takes the class "off" at that time, for a state that ends
       data-n="1210"   the element counts up to that figure from the time in its data-a */
  const vx = (name) => ({
    to: 12, live: true,
    build(root) {
      const src = document.querySelector(`.vx[data-vx="${name}"]`);
      root.classList.add(...[...src.classList].filter((c) => c.indexOf('vx') === 0), 'vx-go');
      root.innerHTML = src.innerHTML;
      const items = [...root.querySelectorAll('[data-a],[data-on]')].map((el) => ({ el, a: el.dataset.a, on: el.dataset.on, off: el.dataset.off, n: +el.dataset.n || 0, p: el.closest('[data-p]') }));
      return (t, live, part) => {
        items.forEach((it) => {
          const tt = it.p ? part(it.p.dataset.p, it.p) : t;
          if (it.a != null) rise(it.el, tt, +it.a);
          if (it.on != null) it.el.classList.toggle('on', tt >= +it.on);
          if (it.off != null) it.el.classList.toggle('off', tt >= +it.off);
          if (it.n) it.el.textContent = Math.round(it.n * out3(prog(tt, +it.a, 1.6))).toLocaleString('en-US');
        });
      };
    },
  });
  ['discover', 'stubs', 'spec', 'build', 'parity', 'exit', 'migrate', 'toolchain', 'rebuild'].forEach((name) => { FIG[name] = vx(name); });
