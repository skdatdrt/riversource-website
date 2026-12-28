// Paths are relative to the site root, including when opened via file://.
const Site = (() => {
  const root = new URL('../', document.currentScript.src);
  const asset = root.href;
  const pages = {
    home: 'index.html',
    about: 'pages/about.html',
    team: 'pages/management.html',
    services: 'pages/services.html',
    alt: 'pages/services/alternative-investment.html',
    domestic: 'pages/services/domestic-fund.html',
    intl: 'pages/services/international-fund.html',
    gpc: 'pages/services/global-private-client.html',
    bpa: 'pages/services/business-promoter-advisory.html',
    philosophy: 'pages/philosophy.html',
    principles: 'pages/principles.html',
    contact: 'pages/contact.html',
    career: 'pages/careers.html',
    news: 'pages/news.html',
    login: 'pages/investor-login.html',
    jlegal: 'pages/careers/legal.html',
    jinvest: 'pages/careers/investments.html',
    jaccounts: 'pages/careers/accounts.html',
    pvishnu: 'pages/management/vishnu-prakash-rathore.html',
    pvishnubd: 'pages/management/vishnu-prakash-rathore-director.html',
    psanghmitra: 'pages/management/sanghmitra-chouhan.html',
    pkanishk: 'pages/management/kanishk-chauhan.html',
    pambreesh: 'pages/management/ambreesh-baliga.html',
    pmahendar: 'pages/management/mahendar-parekh.html',
  };
  const current = document.body.dataset.page;
  const link = (key) => {
    const [page, section] = key.split('-');
    if (!Object.hasOwn(pages, page)) throw new Error('Unknown page ' + page);
    return new URL(pages[page], root).href + (section ? '#s-' + section : '');
  };
  function legacyLink() {
    const match = location.hash.match(/^#v[123]-([a-z]+)(?:-([a-z]+))?$/);
    if (match && Object.hasOwn(pages, match[1]))
      location.replace(link(match[1] + (match[2] ? '-' + match[2] : '')));
  }
  legacyLink();
  addEventListener('hashchange', legacyLink);
  function mount(name, html) {
    document.querySelectorAll('template[data-component="' + name + '"]').forEach((el) => {
      el.outerHTML = html;
    });
  }
  const esc = (t) =>
    String(t)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  return { pages, current, asset, link, mount, esc, $, $$, rm };
})();
