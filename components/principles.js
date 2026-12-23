(() => {
  const { mount, current, esc } = Site;
  const icons = {
    'ic-a':
      '<path d="M12 2.8 19.5 5.6v5.6c0 4.7-3.1 8.5-7.5 10-4.4-1.5-7.5-5.3-7.5-10V5.6Z"/><path d="m8.6 12 2.4 2.4 4.4-4.6"/>',
    'ic-b':
      '<path d="m2.5 11.5 4-4 3 1 3-2 4.5 3.5 4.5-1.5"/><path d="m21.5 8.5-4 6.5-3.5 2.5-3-2-3 1.5-5.5-5.5"/><path d="m9.5 13 2.5 2M12 11l3 2.5"/>',
    'ic-c':
      '<path d="M3.5 20.5h17"/><path d="M6 17v-4M10 17V9"/><circle cx="16.5" cy="9" r="2.5"/><path d="M12.5 17.5c.4-2.6 2-4 4-4s3.6 1.4 4 4"/>',
    'ic-d':
      '<path d="M12 20.5v-8"/><path d="M12 12.5c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6Z"/><path d="M12 15c0-2.8-2-4.8-4.8-4.8 0 2.8 2 4.8 4.8 4.8Z"/><path d="M6 20.5h12"/>',
    'ic-e': '<path d="M12 3.5v17M5 20.5h14"/><path d="M5 7.5h14"/><path d="m5 7.5-2.5 6h5Zm14 0-2.5 6h5Z"/>',
    'ic-f':
      '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/><path d="m13 11 6.5-6.5M17 4.5h2.5V7"/>',
  };
  const intro = esc(Site.principlesIntro);
  mount('principles-intro', intro);
  mount(
    'principles',
    `<section class="sec dk"><div class="w">
<h2 data-r style="--d:0s">Riversource Principles</h2>
${current === 'about' ? ' <p>' + intro + '</p>' : ''}
<div class="grid g3">${Site.principles
      .map(
        ([key, title, text], i) => `
<div class="it" data-r style="--d:${i * 0.1}s">
<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${icons[key]}</svg>
<h3>${esc(title)}</h3><p>${esc(text)}</p></div>`,
      )
      .join('')}
</div></div></section>`,
  );
})();
