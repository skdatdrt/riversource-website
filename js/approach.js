(() => {
  /* Global Private Client, Our Approach: hovering a ring segment or a point draws a gold connector between them */
  const box = document.querySelector('.apr');
  if (!box) return;
  const ring = box.querySelector('.apr-ring');
  const segs = [...ring.querySelectorAll('path')];
  const items = [1, 2, 3, 4].map((n) => box.querySelector('.apr-it.a' + n));
  const NS = 'http://www.w3.org/2000/svg';
  const layer = document.createElementNS(NS, 'svg');
  layer.setAttribute('class', 'apr-link');
  layer.setAttribute('aria-hidden', 'true');
  const line = document.createElementNS(NS, 'path');
  const dot = document.createElementNS(NS, 'circle');
  dot.setAttribute('r', '3');
  layer.append(line, dot);
  box.append(layer);
  // mid-angle of each quadrant segment in the ring's 400x400 drawing (1 top-left, 2 top-right, 3 bottom-left, 4 bottom-right)
  const angle = [225, 315, 135, 45];
  const stacked = () => matchMedia('(max-width: 960px)').matches;
  function show(i) {
    if (stacked()) return;
    const b = box.getBoundingClientRect();
    const r = ring.getBoundingClientRect();
    const k = r.width / 400;
    const a = (angle[i] * Math.PI) / 180;
    const x1 = r.left - b.left + (200 + 196 * Math.cos(a)) * k;
    const y1 = r.top - b.top + (200 + 196 * Math.sin(a)) * k;
    const n = items[i].querySelector('.apr-n').getBoundingClientRect();
    const left = i % 2 === 0; // points 1 and 3 sit left of the ring
    const x2 = (left ? n.right + 10 : n.left - 10) - b.left;
    const y2 = n.top + n.height / 2 - b.top;
    const mx = (x1 + x2) / 2;
    layer.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    line.setAttribute('d', `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`);
    dot.setAttribute('cx', x2);
    dot.setAttribute('cy', y2);
    const len = line.getTotalLength();
    line.style.strokeDasharray = len;
    line.style.strokeDashoffset = len;
    line.getBoundingClientRect(); // start the draw from zero each time
    box.classList.add('lk');
    box.dataset.on = i + 1;
    line.style.strokeDashoffset = 0;
  }
  function hide() {
    box.classList.remove('lk');
    delete box.dataset.on;
  }
  segs.forEach((s, i) => {
    s.addEventListener('pointerenter', () => show(i));
    s.addEventListener('pointerleave', hide);
  });
  items.forEach((it, i) => {
    it.addEventListener('pointerenter', () => show(i));
    it.addEventListener('pointerleave', hide);
  });
})();
