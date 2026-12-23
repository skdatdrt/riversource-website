(() => {
  const { mount, link, current, esc, asset } = Site;
  const { $, $$, rm } = Site;
  const office = Site.offices[0];
  mount(
    'menu',
    /* HTML */ `<div
      class="menu"
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Main navigation"
      hidden
    >
      <div class="mtop">
        <span class="mgrid" aria-hidden="true"
          ><svg width="22" height="22" viewBox="0 0 22 22">
            <circle cx="5" cy="5" r="1.6" fill="currentColor" />
            <circle cx="11" cy="5" r="1.6" fill="currentColor" />
            <circle cx="17" cy="5" r="1.6" fill="currentColor" />
            <circle cx="5" cy="11" r="1.6" fill="currentColor" />
            <circle cx="11" cy="11" r="1.6" fill="currentColor" />
            <circle cx="17" cy="11" r="1.6" fill="currentColor" />
            <circle cx="5" cy="17" r="1.6" fill="currentColor" />
            <circle cx="11" cy="17" r="1.6" fill="currentColor" />
            <circle cx="17" cy="17" r="1.6" fill="currentColor" /></svg></span
        ><a class="mlogo" href="${link('home')}"
          ><img src="${asset}img/rs-logo.png" alt="Riversource Capital" /></a
        ><button class="mclose" data-close>
          Close
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.3" />
            <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" stroke-width="1.3" />
          </svg>
        </button>
      </div>
      <div class="mmid">
        <div class="mtree"></div>
        <nav class="mcol mutil" aria-label="Firm">
          <a href="${link('home')}" data-p="home">Home</a
          ><a href="${link('login')}" data-p="login">Investor Login</a>
        </nav>
      </div>
      <div class="mbot">
        <div class="msearch">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.4" />
            <path d="M11 11l4 4" stroke="currentColor" stroke-width="1.4" /></svg
          ><input
            type="search"
            placeholder="Search the site…"
            aria-label="Search the site"
            autocomplete="off"
          />
          <div class="mres" role="list"></div>
        </div>
        <div class="msoc"></div>
      </div>
    </div>`,
  );
  $('#menu .msoc').innerHTML =
    `<a href="mailto:${office.email}"><svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 7 8.5-7"/></svg>${office.email}</a><a href="tel:${office.phone.replaceAll(' ', '')}"><svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/></svg>${office.phone}</a><a href="${link('contact')}"><svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>Mumbai</a><a href="${link('contact')}"><svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>GIFT City</a>`;
  $('#menu .mtree').innerHTML = Site.navigation
    .filter(([k]) => k !== 'home')
    .map(
      ([k, t, sub]) =>
        `<div class="mg"><a class="m1" href="${link(k)}" data-p="${k}">${esc(t)}</a>${sub ? `<div class="msub">${sub.map(([sk, st, l]) => `<a href="${link(sk)}" data-p="${sk}"${l ? ' class="m2"' : ''}>${esc(st)}</a>`).join('')}</div>` : ''}</div>`,
    )
    .join('');
  $$('#menu [data-p]').forEach((a) => a.classList.toggle('cur', a.dataset.p === current));
  const menu = (() => {
    const m = $('#menu'),
      q = $('.msearch input', m),
      res = $('.mres', m);
    let last = null;
    $$('.mtop,.mg,.mcol,.mbot', m).forEach((e, i) => {
      e.classList.add('st');
      e.style.setProperty('--i', i);
    });
    const open = () => {
      last = document.activeElement;
      m.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('open')));
      $$('.mbtn').forEach((b) => b.setAttribute('aria-expanded', 'true'));
      document.documentElement.style.overflow = 'hidden';
      setTimeout(() => $('.mclose', m).focus(), rm ? 0 : 350);
    };
    const close = (quiet) => {
      if (m.hidden) return;
      m.classList.remove('open');
      $$('.mbtn').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      document.documentElement.style.overflow = '';
      q.value = '';
      res.classList.remove('on');
      setTimeout(
        () => {
          if (!m.classList.contains('open')) m.hidden = true;
        },
        quiet || rm ? 0 : 900,
      );
      if (!quiet && last) last.focus();
    };
    $$('.mbtn').forEach((b) => b.addEventListener('click', open));
    $('.mclose', m).addEventListener('click', () => close());
    m.addEventListener('click', (e) => {
      if (e.target.closest('a')) close(true);
    });
    addEventListener('keydown', (e) => {
      if (m.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const f = $$('a,button,input', m).filter((x) => x.offsetParent);
        const a = f[0],
          z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    });
    // Use the same search order and six-result limit as the original menu.
    const IDX = Object.keys(Site.pages)
      .filter((k) => Site.searchText[k])
      .map((k) => {
        const [title, text] = Site.searchText[k];
        const person = Site.people[k],
          role = Site.roles[k];
        const category = Site.pages[k].includes('/services/') ? 'Services' : k === 'team' ? 'About Us' : '';
        const extra = [];
        if (k === 'team') extra.push(Site.people, 'About the Founder');
        if (k === 'principles' || k === 'about')
          extra.push(Site.principles, Site.principlesIntro, 'Riversource Principles');
        if (k === 'philosophy' || k === 'gpc') extra.push(Site.philosophy);
        if (['alt', 'intl', 'domestic'].includes(k))
          extra.push(Object.values(Site.funds).map(({ name, label }) => [name, label]));
        if (['intl', 'domestic'].includes(k))
          extra.push(
            Site.funds[k],
            Site.strategy,
            Site.fundApproach,
            Site.fundFactsHeading,
            Site.fundFocus,
            Site.fundLabels,
            'Investment Focus Investment Strategy Fund Status',
          );
        if (person) extra.push(person.role);
        return [
          k,
          person?.name || role?.title || title,
          category,
          text + ' ' + JSON.stringify(extra).toLowerCase(),
        ];
      });
    IDX.push(['home', 'Home', '', 'riversource capital home ethos forward momentum what we do']);
    q.addEventListener('input', () => {
      const t = q.value.trim().toLowerCase();
      if (!t) {
        res.classList.remove('on');
        return;
      }
      const hits = IDX.filter((x) => x[1].toLowerCase().includes(t) || x[3].includes(t))
        .sort((a, b) => b[1].toLowerCase().includes(t) - a[1].toLowerCase().includes(t))
        .slice(0, 6);
      res.innerHTML = hits.length
        ? hits.map((x) => `<a href="${link(x[0])}">${esc(x[1])}<small>${x[2]}</small></a>`).join('')
        : '<p>No pages match that search.</p>';
      res.classList.add('on');
    });
    q.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const a = $('a', res);
        if (a) {
          close(true);
          location.assign(a.href);
        }
      }
    });
    return { close };
  })();
})();
