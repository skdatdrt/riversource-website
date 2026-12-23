(() => {
  const { mount, link, current, esc, asset } = Site;
  const pageLink = ([k, t, level]) =>
    `<a href="${link(k)}" data-p="${k}"${level === 2 ? ' class="l2"' : ''}>${esc(t)}</a>`;
  const navigation = Site.navigation
    .filter(([k]) => k !== 'home')
    .map(([k, t, sub]) =>
      sub
        ? `<span class="dd">${pageLink([k, t])}<span class="sub">${sub.map(pageLink).join('')}</span></span>`
        : pageLink([k, t]),
    )
    .join('');
  mount(
    'header',
    /* HTML */ `<header class="hd">
      <div class="in">
        <a class="brand" href="${link('home')}" aria-label="Riversource Capital home"
          ><img src="${asset}img/rs-logo.png" alt="Riversource Capital"
        /></a>
        <nav class="m" aria-label="Main">${navigation}</nav>
        <a class="login" href="${link('login')}"
          ><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <circle cx="7" cy="4.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.3" />
            <path
              d="M1.8 13c.6-2.8 2.6-4.2 5.2-4.2s4.6 1.4 5.2 4.2"
              fill="none"
              stroke="currentColor"
              stroke-width="1.3"
            /></svg
          ><span>Investor Login</span></a
        >

        <button class="mbtn" aria-label="Open menu" aria-expanded="false" aria-controls="menu" data-open>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <circle cx="5" cy="5" r="1.6" fill="currentColor" />
            <circle cx="11" cy="5" r="1.6" fill="currentColor" />
            <circle cx="17" cy="5" r="1.6" fill="currentColor" />
            <circle cx="5" cy="11" r="1.6" fill="currentColor" />
            <circle cx="11" cy="11" r="1.6" fill="currentColor" />
            <circle cx="17" cy="11" r="1.6" fill="currentColor" />
            <circle cx="5" cy="17" r="1.6" fill="currentColor" />
            <circle cx="11" cy="17" r="1.6" fill="currentColor" />
            <circle cx="17" cy="17" r="1.6" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>`,
  );
  Site.$$('#v2 .hd [data-p]').forEach((a) => {
    const key = a.dataset.p;
    const selected =
      key === current ||
      (key === 'team' && Object.hasOwn(Site.people, current)) ||
      (key === 'career' && Object.hasOwn(Site.roles, current)) ||
      (key === 'services' && Site.pages[current].includes('/services/') && !a.closest('.sub')) ||
      (key === 'about' && current === 'team');
    a.classList.toggle('cur', selected);
  });
})();
