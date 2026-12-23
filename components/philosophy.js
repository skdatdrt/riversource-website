(() => {
  const { mount, esc } = Site;
  const { h, sub, p } = Site.philosophy;
  mount('philosophy-intro', esc(sub));
  mount(
    'philosophy',
    `<section class="sec"><div class="w cols">
<div><h2 data-r style="--d:0s">${esc(h)}</h2><p class="sub">${esc(sub)}</p></div>
<div>${p.map((text, i) => `<p${i === 0 ? ' class="lead"' : ''} data-r style="--d:${(i + 1) * 0.1}s">${esc(text)}</p>`).join('')}</div>
</div></section>`,
  );
})();
