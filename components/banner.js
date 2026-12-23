(() => {
  const { mount, current, asset } = Site;
  const slot = document.querySelector('template[data-component="banner"]');
  const image = slot.dataset.image;
  const sizes = {
    'banner-board': [1920, '100vw'],
    'banner-office': [1920, '100vw'],
    'about-2': [1600, '(min-width:900px) 50vw, 100vw'],
  };
  const base = asset + 'img/' + image;
  const responsive = sizes[image];
  const srcset = responsive
    ? ` srcset="${base}-sm.webp 960w, ${base}.webp ${responsive[0]}w" sizes="${responsive[1]}"`
    : '';
  const kind = image === 'team-hero' ? ' pb' : image.startsWith('banner-') ? ' strip' : '';
  const position = current === 'team' ? ' style="object-position:50% 45%"' : '';
  mount(
    'banner',
    /* HTML */ `<header class="ban${kind}">
      <img src="${base}.webp" ${srcset} alt="" ${position} />
      <div class="w">${slot.innerHTML}</div>
    </header>`,
  );
})();
