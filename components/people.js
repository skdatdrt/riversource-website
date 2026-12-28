(() => {
  const { mount, link, current, esc, asset } = Site;
  const people = Site.people;
  function portrait(person) {
    const path = asset + 'img/' + person.photo;
    const srcset =
      person.photo === 'p-ambreesh' || person.photo === 'p-mahendar'
        ? ` srcset="${path}-sm.webp 960w, ${path}.webp 1600w" sizes="(min-width:900px) 50vw, 100vw"`
        : '';
    return `<div class="ph"><img src="${path}.webp"${srcset} loading="lazy" decoding="async" alt="${esc(person.name)}"></div>`;
  }
  if (current === 'team') {
    const founder = people.pvishnu;
    mount(
      'founder',
      /* HTML */ `<section class="sec wh" id="s-founder">
        <div class="w"><h2 class="fnd-h" data-r style="--d:0s">About the Founder</h2></div>
        <div class="w fnd">
          <a class="pp" href="${link('pvishnu')}" data-r style="--d:0s">${portrait(founder)}</a>
          <div data-r style="--d:0s">
            <h3>${esc(founder.name)}</h3>
            <div class="r">${esc(founder.role)}</div>
            <p class="fnd-p">${esc(founder.intro)}</p>
            <a class="pgo" href="${link('pvishnu')}">Know More <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>`,
    );
    for (const group of ['board', 'advisory']) {
      mount(
        group,
        Object.entries(people)
          .filter(([, p]) => p.group === group)
          .map(
            ([key, p], i) => `
<a class="pp" href="${link(key === 'pvishnu' ? 'pvishnubd' : key)}" data-r style="--d:${i * 0.1}s">${portrait(p)}
<h3>${esc(p.name)}</h3><div class="r">${esc(p.role)}</div><span class="pgo">Know More <span aria-hidden="true">→</span></span></a>`,
          )
          .join(''),
      );
    }
  } else {
    const person = people[current === 'pvishnubd' ? 'pvishnu' : current];
    mount(
      'portrait',
      `<div class="pcol">${portrait(person)}<h1 class="pnm">${esc(person.name)}</h1><p class="prl">${esc(person.role)}</p></div>`,
    );
    document.title = person.name + ' | Riversource Capital';
  }
})();
