/** Local interaction for the owner's design-only newsletter preview. */
function initialiseNewsletterDesign(): void {
  document.querySelectorAll<HTMLFormElement>('[data-newsletter-design]').forEach(form => {
    if (form.dataset.enhanced) return;
    form.dataset.enhanced = 'true';
    const status = form.querySelector<HTMLElement>('[data-form-status]');
    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (!status || !submit) return;

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      status.textContent = 'You’ve reached the end of the signup preview. No details have been saved or sent, and no subscription has been created.';
      status.focus();
    });

    form.addEventListener('input', () => {
      status.textContent = '';
    });
    // Enable only after the local handler exists; the design never falls back
    // to posting personal details when JavaScript is unavailable.
    submit.disabled = false;
  });
}

initialiseNewsletterDesign();
document.addEventListener('astro:page-load', initialiseNewsletterDesign);
