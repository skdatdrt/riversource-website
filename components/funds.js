(() => {
  const { mount, link, current, esc } = Site;
  const fund = Site.funds[current];
  if (fund) {
    mount('fund-title', esc(fund.name) + (current === 'intl' ? ', through GIFT City.' : ''));
    mount(
      'fund-facts',
      `<section class="sec dk" id="s-active"><div class="w">
<h2 data-r style="--d:0s">${esc(Site.fundFactsHeading)}</h2>
<div class="stats">
${fund.values
  .map(
    (value, i) => `<div class="st" data-r style="--d:${i / 10}s">
<small>${esc(Site.fundLabels[i])}</small>
<b data-count="${esc(value)}">${esc(value)}</b><span>&nbsp;</span>
</div>`,
  )
  .join('')}
</div>
<div class="facts">
<div data-r style="--d:0s"><small>Investment Focus</small>${esc(Site.fundFocus)}</div>
<div data-r style="--d:0.1s"><small>Investment Strategy</small>${esc(Site.strategy)}</div>
<div data-r style="--d:0.2s"><small>Fund Status</small>${esc(fund.status)}</div>
</div></div></section>`,
    );
    mount('strategy', esc(Site.strategy));
    mount('fund-approach', esc(Site.fundApproach));
  }
  mount(
    'fund-links',
    `<section class="sec dk lks"><div class="w">
<div class="brk" aria-hidden="true"><span></span><svg viewBox="0 0 64 24"><path d="M2 12c8-7 14-7 20 0s12 7 20 0 14-7 20 0"/><path d="M14 18c6-4 10-4 14 0s8 4 14 0" opacity=".55"/><circle cx="32" cy="12" r="1.6"/></svg><span></span></div>
<div class="grid">
${Object.entries(Site.funds)
  .map(
    ([key, item], i) => `
<div class="it fl" data-r style="--d:${i * 0.1}s">
<h3><a href="${link(key)}">${esc(item.label)}</a></h3><p>${esc(item.name)}</p>
<div class="flk"><a href="${link(key + '-active')}">Active Fund <span aria-hidden="true">→</span></a>
${key === 'domestic' ? `<a href="${link('domestic-exited')}">${current === 'domestic' ? 'Funds' : 'Exited Funds'} <span aria-hidden="true">→</span></a>` : ''}
</div></div>`,
  )
  .join('')}
</div></div></section>`,
  );
})();
