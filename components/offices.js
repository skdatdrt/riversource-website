(() => {
  const { mount, esc } = Site;
  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ico = {
    pin: svg('<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/>'),
    building: svg('<path d="M4.5 20.5h15M6.5 20.5V4.5h8v16M14.5 9.5h3v11"/><path d="M9 8h1.5M9 11.5h1.5M9 15h1.5"/>'),
    phone: svg(
      '<path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/>',
    ),
    mail: svg('<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="m4 6.5 8 6 8-6"/>'),
  };
  mount(
    'offices',
    Site.offices
      .map(
        ({ city, company, address, map, phone, email }, i) => `
<div data-r style="--d:${(i + 1) * 0.1}s">
<div class="tag oc">${ico.pin}${esc(city)}</div><b>${esc(company)}</b>
<p class="oi">${ico.building}<span>${esc(address)}</span></p>
<a class="odir" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(map || address)}" target="_blank" rel="noopener" aria-label="Get directions to our ${esc(city)} office in Google Maps">Get directions <span aria-hidden="true">→</span></a>
<p class="oi">${ico.phone}<span>${esc(phone)}</span></p>
<p class="oi">${ico.mail}<span>${esc(email)}</span></p>
</div>`,
      )
      .join(''),
  );
})();
