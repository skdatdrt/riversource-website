(() => {
  const form = document.getElementById('enquiry');
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.msg');
  const contactEmail = Site.offices[0].email;

  function show(message, error = false) {
    status.style.color = error ? 'var(--navy)' : '';
    status.textContent = message;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    if (location.protocol === 'file:') {
      show(`This local preview cannot send enquiries. Please email ${contactEmail}.`, true);
      return;
    }

    const data = new FormData(form);
    button.disabled = true;
    show('Sending…');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new URLSearchParams(data),
        signal: controller.signal,
        mode: 'same-origin',
        redirect: 'error',
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        form.reset();
        show('Thank you. Your enquiry has been submitted.');
      } else if ((response.status === 422 || response.status === 429) && result.message) {
        show(result.message, true);
      } else {
        show(`We could not send your enquiry. Please try again or email ${contactEmail}.`, true);
      }
    } catch {
      show(`We could not confirm submission. Please email ${contactEmail} if needed.`, true);
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
    }
  });
})();
