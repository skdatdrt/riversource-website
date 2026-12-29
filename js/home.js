(() => {
  const { $, $$, rm } = Site;
  /* ---------- v2 home statement: words light up on scroll ---------- */
  const wps = $$('#v2 .words');
  wps.forEach((wp) => {
    const parts = wp.textContent
      .trim()
      .split(/\s+/)
      .map((w) => '<span>' + w.replace(/&/g, '&amp;') + '</span>');
    // the last four words stay together so the final line is never a lone word
    wp.innerHTML = parts.slice(0, -4).concat(parts.slice(-4).join('\u00a0')).join(' ');
  });
  // keep 4 words together on the last line, but drop to 3 or 2 when the group
  // would leave a badly stretched justified line above it
  function fitTail() {
    wps.forEach((wp) => {
      const sp = [...wp.children];
      const joins = sp.slice(-3).map((s) => s.previousSibling);
      const W = wp.clientWidth;
      for (let keep = 3; keep >= 1; keep--) {
        joins.forEach((j, i) => (j.data = i >= 3 - keep ? '\u00a0' : ' '));
        const lines = {};
        sp.forEach((s) => {
          const r = s.getBoundingClientRect();
          lines[Math.round(r.top)] = (lines[Math.round(r.top)] || 0) + r.width;
        });
        const fills = Object.keys(lines)
          .sort((a, b) => a - b)
          .slice(0, -1)
          .map((k) => lines[k] / W);
        if (!fills.length || Math.min(...fills) >= 0.78) break;
      }
    });
  }
  fitTail();
  document.fonts && document.fonts.ready.then(fitTail);
  addEventListener('resize', fitTail);
  const ws = $$('#v2 .words span');
  function words() {
    // the statement can span several paragraphs: light them as one block,
    // fully lit once the last line is on screen (bottom at 80% of the viewport)
    const top = wps[0].getBoundingClientRect().top;
    const height = wps[wps.length - 1].getBoundingClientRect().bottom - top;
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - top) / (height + innerHeight * 0.05)));
    const n = Math.round(p * ws.length);
    ws.forEach((s, i) => s.classList.toggle('lit', rm || i < n));
  }
  Site.words = words;
  /* ---------- hero sliders: always move right to left ---------- */
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function Slider(root) {
    const tr = $('.slides', root),
      sl = $$('.slide', tr),
      bars = $$('.bars button', root),
      N = sl.length - 1,
      DUR = 6500;
    let i = 0,
      timer = 0,
      busy = false;
    const mark = () => {
      sl.forEach((s, k) => s.classList.toggle('cur', k === i || (i === 0 && k === N)));
      bars.forEach((b, k) => {
        b.classList.remove('cur');
        void b.offsetWidth;
        b.classList.toggle('cur', k === i % N);
      });
      const c = $('.cnt', root);
      if (c) c.textContent = (i % N) + 1 + ' / ' + N;
    };
    function go(to) {
      if (busy) return;
      busy = true;
      const from = tr.scrollLeft,
        target = to * tr.clientWidth,
        t0 = performance.now(),
        D = rm ? 1 : 1800;
      tr.classList.add('anim');
      (function f(t) {
        const k = Math.min(1, (t - t0) / D);
        tr.scrollLeft = from + (target - from) * ease(k);
        if (k < 1) return requestAnimationFrame(f);
        if (to === N) {
          to = 0;
          tr.scrollLeft = 0;
        }
        i = to;
        busy = false;
        tr.classList.remove('anim');
        mark();
      })(t0);
      i = to === N ? 0 : to;
      mark();
    }
    const next = () => go(i + 1),
      prev = () => {
        if (i === 0) {
          tr.scrollLeft = N * tr.clientWidth;
          i = N;
        }
        go(i - 1);
      };
    const start = () => {
        stop();
        mark();
        if (!rm) timer = setInterval(next, DUR);
      },
      stop = () => clearInterval(timer);
    $('[data-next]', root).addEventListener('click', () => {
      next();
      start();
    });
    $('[data-prev]', root).addEventListener('click', () => {
      prev();
      start();
    });
    bars.forEach((b, k) =>
      b.addEventListener('click', () => {
        go(k);
        start();
      }),
    );
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
        start();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
        start();
      }
    });
    let st = 0;
    tr.addEventListener(
      'scroll',
      () => {
        if (busy) return;
        clearTimeout(st);
        st = setTimeout(() => {
          const k = Math.round(tr.scrollLeft / tr.clientWidth);
          if (k === N) {
            tr.scrollLeft = 0;
            i = 0;
          } else i = k;
          mark();
          start();
        }, 140);
      },
      { passive: true },
    );
    addEventListener('resize', () => {
      tr.scrollLeft = i * tr.clientWidth;
    });
    return { start, stop };
  }
  Slider($('#v2 .hero')).start();
})();
