(() => {
  const { mount, esc } = Site;
  mount(
    'offices',
    Site.offices
      .map(
        ({ city, company, address, phone, email }, i) => `
<div data-r style="--d:${(i + 1) * 0.1}s">
<div class="tag">${esc(city)}</div><b>${esc(company)}</b>
<p>${esc(address)}</p><p>${esc(phone)}</p><p>${esc(email)}</p>
</div>`,
      )
      .join(''),
  );
})();
