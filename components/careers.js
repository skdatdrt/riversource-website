(() => {
  const { mount, link, current, esc } = Site;
  const { roles, applicationEmail } = Site;
  const applyUrl = (role) =>
    'mailto:' + applicationEmail + '?subject=' + encodeURIComponent('Application: ' + role.title);
  if (current === 'career') {
    mount(
      'jobs',
      Object.entries(roles)
        .map(
          ([key, job], i) => `
<div class="jcard jc" data-r style="--d:${i * 0.08}s">
<span class="jf">${esc(job.meta.at(-1)[1])}</span>
<h3><a href="${link(key)}">${esc(job.title)}</a></h3>
<span class="jm1">${job.meta
            .slice(0, 3)
            .map((m) => esc(m[1]))
            .join(' · ')}</span>
<div class="jact">
<a class="jgo" href="${link(key)}">View role <span aria-hidden="true">→</span></a>
<a class="japp" href="${applyUrl(job)}">Apply now</a></div></div>`,
        )
        .join(''),
    );
  } else {
    const job = roles[current];
    document.title = job.title + ' | Riversource Capital';
    mount('job-title', esc(job.title));
    mount(
      'job-meta',
      job.meta.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join(''),
    );
    mount('company-intro', esc(Site.companyIntro));
    mount(
      'apply',
      /* HTML */ `<section class="sec dk japply">
        <div class="w cols">
          <div>
            <h2>Ready to build with us?</h2>
            <p>${esc(job.apply)}</p>
          </div>
          <div>
            <a class="cta" href="${applyUrl(job)}">Apply for this role <span aria-hidden="true">→</span></a>
            <p class="jmail">Or email your CV to ${esc(applicationEmail)}</p>
            <p class="jeo">
              Riversource Capital is an equal opportunity employer. All applications are treated in strict
              confidence.
            </p>
          </div>
        </div>
      </section>`,
    );
  }
})();
