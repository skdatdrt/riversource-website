// Home statement: the river field from img/stm-field.svg drawn live on a canvas.
// Particles sway and shimmer downstream; the pointer sends out slow ripples.
(() => {
  const sec = document.querySelector('#v2 .stm');
  if (!sec || !window.fetch) return;
  const VW = 1000, VH = 760;

  fetch(Site.asset + 'img/stm-field.svg')
    .then((r) => r.text())
    .then((txt) => {
      const svg = new DOMParser().parseFromString(txt, 'image/svg+xml');
      const pts = [];
      svg.querySelectorAll('g').forEach((g) => {
        const col = g.getAttribute('fill') !== 'none' ? g.getAttribute('fill') : g.getAttribute('stroke');
        const o = +g.getAttribute('opacity');
        g.querySelectorAll('use').forEach((u) => {
          const x = +u.getAttribute('x'), y = +u.getAttribute('y');
          pts.push({ k: u.getAttribute('href').slice(1), col, o, x, y, ph: Math.random() * 6.28 });
        });
      });
      if (pts.length) start(pts);
    })
    .catch(() => {}); // the static SVG background stays if this fails

  function start(pts) {
    const cv = document.createElement('canvas');
    cv.className = 'fld';
    cv.setAttribute('aria-hidden', 'true');
    sec.prepend(cv);
    sec.classList.add('live');
    const ctx = cv.getContext('2d');
    let W, H, s, x0, y0, dpr;
    function layout() {
      const r = sec.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      const vw = innerWidth;
      // same placement as the CSS background it replaces
      if (vw >= 960) { s = H / VH; x0 = W + 0.02 * vw - VW * s; y0 = 0; }
      else { s = (1.1 * vw) / VW; x0 = W + 0.18 * vw - VW * s; y0 = H - VH * s; }
    }
    layout();
    new ResizeObserver(() => { layout(); if (Site.rm) draw(0); }).observe(sec);

    const ripples = [];
    let last = { x: -1e9, y: -1e9, t: 0 };
    sec.addEventListener('pointermove', (e) => {
      const r = sec.getBoundingClientRect();
      const x = (e.clientX - r.left - x0) / s, y = (e.clientY - r.top - y0) / s;
      const now = performance.now();
      // new ring only after the pointer has travelled a little, so they stay calm
      if (Math.hypot(x - last.x, y - last.y) < 70 && now - last.t < 900) return;
      last = { x, y, t: now };
      ripples.push({ x, y, t0: now });
      if (ripples.length > 5) ripples.shift();
    });

    function draw(now) {
      const t = now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.translate(x0, y0);
      ctx.scale(s, s);
      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > 4200) ripples.splice(i, 1);
      for (const p of pts) {
        // slow sway plus a brightness wave travelling down the river
        let x = p.x + 1.4 * Math.sin(t * 0.35 + p.y * 0.025 + p.ph);
        let y = p.y + 1.0 * Math.cos(t * 0.3 + p.x * 0.02 + p.ph);
        let g = 1;
        let a = p.o * (0.72 + 0.28 * Math.sin(t * 0.5 - p.y * 0.018 + p.x * 0.006));
        for (const r of ripples) {
          const age = (now - r.t0) / 1000;
          const dx = p.x - r.x, dy = p.y - r.y, d = Math.hypot(dx, dy) || 1;
          const band = Math.exp(-(((d - age * 110) / 26) ** 2)) * Math.exp(-age * 0.9);
          if (band < 0.01) continue;
          x += (dx / d) * 10 * band;
          y += (dy / d) * 10 * band;
          a = Math.min(1, a + 0.6 * band);
          g += 0.6 * band;
        }
        ctx.globalAlpha = a;
        if (p.k === 'q') { ctx.fillStyle = p.col; ctx.fillRect(x - 2.1 * g, y - 2.1 * g, 4.2 * g, 4.2 * g); }
        else if (p.k === 'd') { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(x, y, 1.1 * g, 0, 6.283); ctx.fill(); }
        else {
          ctx.strokeStyle = p.col; ctx.lineWidth = 1;
          ctx.beginPath(); const k = 2.4 * g;
          ctx.moveTo(x - k, y); ctx.lineTo(x + k, y); ctx.moveTo(x, y - k); ctx.lineTo(x, y + k); ctx.stroke();
        }
      }
    }

    if (Site.rm) { draw(0); return; } // reduced motion: still picture, no ripples
    let on = false, raf = 0;
    const loop = (now) => { draw(now); raf = on ? requestAnimationFrame(loop) : 0; };
    new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(loop);
    }).observe(sec);
  }
})();
