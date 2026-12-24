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
  const kind = !image ? ' plain' : image.startsWith('banner-') ? ' strip' : '';
  const cue = !!slot.content.querySelector('h1.vh') && current !== 'about';
  const position = image === 'team-hero' ? ' style="object-position:50% 35%"' : '';
  mount(
    'banner',
    /* HTML */ `<header class="ban${kind}">
      ${image ? `<img src="${base}.webp" ${srcset} alt="" ${position} />` : ''}
      <div class="w">${slot.innerHTML}</div>
      ${cue ? '<button class="scue" type="button" aria-label="Scroll to content"><span>Scroll</span><i></i></button>' : ''}
    </header>`,
  );
  // banners without a visible title get a small cue that there is more below
  const button = document.querySelector('.ban .scue');
  if (button)
    button.addEventListener('click', () => {
      const next = button.closest('.ban').nextElementSibling;
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    });
})();
