(() => {
  /* Domestic Fund: a gold line runs down the left margin from the Active Fund pill to the Exited Fund pill,
     drawing as you scroll, with the same travelling dot as the section breaker */
  const a = document.querySelector('#s-active .tag');
  const b = document.querySelector('#s-exited > .w > .tag');
  if (!a || !b) return;
  const fx = document.createElement('div');
  fx.className = 'fx';
  fx.setAttribute('aria-hidden', 'true');
  fx.innerHTML =
    '<svg><path class="fx-t"/><path class="fx-f" pathLength="1"/></svg><i></i>';
  const track = fx.querySelector('.fx-t'),
    fill = fx.querySelector('.fx-f'),
    dot = fx.querySelector('i');
  document.body.append(fx);
  const pos = (el) => {
    let x = 0,
      y = 0;
    for (let e = el; e; e = e.offsetParent) {
      x += e.offsetLeft;
      y += e.offsetTop;
    }
    return [x, y + el.offsetHeight / 2];
  };
  let y1 = 0,
    h = 1;
  function progress() {
    const p = Math.min(1, Math.max(0, (scrollY + innerHeight * 0.55 - y1) / h));
    // the line draws along the curved path and the dot rides its tip
    fill.style.strokeDashoffset = 1 - p;
    const pt = fill.getPointAtLength(p * fill.getTotalLength());
    dot.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
    fx.classList.toggle('done', p >= 1);
  }
  function place() {
    const [x, top] = pos(a);
    const [, bottom] = pos(b);
    const gap = Math.min(24, Math.max(10, x * 0.5));
    y1 = top;
    h = Math.max(1, bottom - top);
    Object.assign(fx.style, { left: x - gap + 'px', top: y1 + 'px', width: gap + 'px', height: h + 'px' });
    // pill → left margin → down → pill, with rounded corners
    const r = Math.min(gap, h / 2) - 0.5,
      w = gap;
    const d = `M${w} 0.5H${r + 0.5}A${r} ${r} 0 0 0 0.5 ${r + 0.5}V${h - r - 0.5}A${r} ${r} 0 0 0 ${r + 0.5} ${h - 0.5}H${w}`;
    track.setAttribute('d', d);
    fill.setAttribute('d', d);
    progress();
  }
  let tick = false;
  addEventListener(
    'scroll',
    () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        tick = false;
        progress();
      });
    },
    { passive: true },
  );
  addEventListener('resize', place);
  addEventListener('load', place);
  new ResizeObserver(place).observe(document.body);
  place();
})();
