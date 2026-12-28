(() => {
  const { $, $$, rm } = Site;
  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
          count(e.target);
        }
      }),
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  const watch = (r) => $$('[data-r], .i2 .ban, .i2 .im', r).forEach((el) => io.observe(el));
  function count(el) {
    $$('[data-count]', el.matches('[data-count]') ? el.parentElement : el).forEach((b) => {
      const m = b.dataset.count.match(/^([^\d]*)([\d,]+)(.*)$/);
      if (!m || rm || b._c) return;
      b._c = 1;
      const n = +m[2].replace(/,/g, ''),
        t0 = performance.now();
      (function f(t) {
        const k = Math.min(1, (t - t0) / 1600),
          e = 1 - Math.pow(1 - k, 3);
        b.textContent = m[1] + Math.round(n * e).toLocaleString('en-IN') + m[3];
        if (k < 1) requestAnimationFrame(f);
      })(t0);
    });
  }
  watch(document);
  const header = $('#v2 .hd');
  function onScroll() {
    // pages without a photo banner keep the white header from the start
    header.classList.toggle('s', scrollY > 40 || !!$('.i2 .ban.plain'));
    if (Site.words) Site.words();
  }
  let tick = false;
  addEventListener(
    'scroll',
    () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(() => {
          tick = false;
          onScroll();
        });
      }
    },
    { passive: true },
  );
  onScroll();
  $$('form[data-form]').forEach((f) =>
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      $('.msg', f).textContent = f.dataset.form;
    }),
  );
  // Arriving from another page with a section hash: land on it once the page and its images have settled.
  if (location.hash.startsWith('#s-')) {
    const land = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'instant' });
    };
    land();
    addEventListener('load', () => requestAnimationFrame(land));
    // lazy portraits above the target load late and push it down: keep landing until they settle or the reader scrolls
    let settling = true;
    const stop = () => {
      settling = false;
      ro.disconnect();
    };
    const ro = new ResizeObserver(() => settling && requestAnimationFrame(land));
    ro.observe(document.body);
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) =>
      addEventListener(t, stop, { once: true, passive: true }),
    );
    setTimeout(stop, 4000);
  }
  // Smooth scrolling for local section links. Cross-page anchors use native navigation.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey)
      return;
    if (a.pathname !== location.pathname || !a.hash.startsWith('#s-')) return;
    const target = document.getElementById(a.hash.slice(1));
    if (target) {
      e.preventDefault();
      if (location.hash !== a.hash) history.pushState(null, '', a.hash);
      target.scrollIntoView({ behavior: rm ? 'instant' : 'smooth' });
    }
  });
  // Copy never ends on a short line: the last four words of each paragraph are kept together,
  // so the final line always carries at least four words.
  document.querySelectorAll('main p').forEach((p) => {
    const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    let last = null,
      n;
    while ((n = w.nextNode())) if (n.data.trim()) last = n;
    if (!last || p.textContent.trim().split(/\s+/).length < 8) return;
    const m = last.data.match(/^([\s\S]*?)(\S+\s+\S+\s+\S+\s+\S+\s*)$/);
    if (!m) return;
    // a no-wrap span also stops hyphenation and hyphenated words from splitting the group
    const tail = document.createElement('span');
    tail.className = 'nw4';
    tail.style.whiteSpace = 'nowrap';
    tail._pre = m[1];
    tail._words = m[2].trim().split(/\s+/);
    tail._text = last;
    last.data = m[1];
    last.after(tail);
  });
  // keep as many of the last four words together as fit the column (4, then 3, then 2)
  const fit4 = () =>
    document.querySelectorAll('.nw4').forEach((t) => {
      const w = t._words,
        max = t.parentElement.clientWidth;
      for (let k = 4; k >= 2; k--) {
        t._text.data = t._pre + (k < 4 ? w.slice(0, 4 - k).join(' ') + ' ' : '');
        t.textContent = w.slice(4 - k).join(' ');
        if (t.getBoundingClientRect().width <= max) return;
      }
      t.style.whiteSpace = 'normal';
    });
  fit4();
  // columns settle after fonts and images load, so measure again then
  document.fonts.ready.then(fit4);
  addEventListener('load', fit4);
  addEventListener('resize', fit4, { passive: true });
})();
