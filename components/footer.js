(() => {
  const { mount, link, esc } = Site;
  mount(
    'footer',
    /* HTML */ `<footer class="ft">
      <div class="w">
        <div class="two">
          <div data-r>
            <h3>Looking to optimise your investments?</h3>
            <p>
              We provide a clear overview of our services, market approach and performance insights, along
              with a tailored plan for your financial objectives.
            </p>
            <a class="cta" href="${link('contact')}">Speak to an expert <span aria-hidden="true">→</span></a>
          </div>
          <div data-r style="--d:.15s">
            <h3>Partner with us</h3>
            <p>
              Learn how Riversource Capital is creating long-term value through responsible investment
              strategies.
            </p>
            <a class="cta o" href="${link('contact')}"
              >Connect with our team <span aria-hidden="true">→</span></a
            >
          </div>
        </div>
        <div class="bot">
          <span>© 2025 Riversource Capital Management Private Limited</span
          ><span class="fl"
            ><a href="${link('about')}">${esc(Site.navigation.find(([key]) => key === 'about')[1])}</a> ·
            <a href="${link('team')}">${esc(Site.navigation.find(([key]) => key === 'team')[1])}</a> ·
            <a href="${link('services')}">${esc(Site.navigation.find(([key]) => key === 'services')[1])}</a> ·
            <a href="${link('career')}">${esc(Site.navigation.find(([key]) => key === 'career')[1])}</a
            ><a
              class="li"
              href="https://www.linkedin.com/company/riversource-capital"
              aria-label="Riversource Capital on LinkedIn"
              ><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21h-4z"
                /></svg></a
          ></span>
        </div>
      </div>
    </footer>`,
  );
})();
