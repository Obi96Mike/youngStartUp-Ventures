const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

function initialisePersonProfiles(): void {
  document.querySelectorAll<HTMLElement>('[data-person-profile]').forEach(card => {
    if (card.dataset.personReady === 'true') return;
    const trigger = card.querySelector<HTMLButtonElement>('[data-person-open]');
    const inline = card.querySelector<HTMLDetailsElement>('[data-person-inline]');
    const dialog = card.querySelector<HTMLDialogElement>('[data-person-dialog]');
    const close = dialog?.querySelector<HTMLButtonElement>('[data-person-close]');
    // A usable native details disclosure remains when modal dialogs are unavailable.
    if (!trigger || !inline || !dialog || !close || typeof dialog.showModal !== 'function') return;

    trigger.addEventListener('click', () => {
      if (dialog.open) return;
      dialog.showModal();
      close.focus({ preventScroll: true });
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      if (trigger.isConnected && !trigger.closest('[hidden]')) trigger.focus({ preventScroll: true });
    });
    // Escape uses the native dialog cancel/close behaviour and the return-focus handler above.
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector)).filter(element => element.getClientRects().length > 0 && !element.closest('[hidden]'));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) { event.preventDefault(); close.focus(); return; }
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault(); first.focus();
      }
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });

    inline.hidden = true;
    trigger.hidden = false;
    card.dataset.personReady = 'true';
  });

  document.querySelectorAll<HTMLElement>('[data-person-directory]').forEach(directory => {
    if (directory.dataset.personSearchReady === 'true') return;
    const form = directory.querySelector<HTMLFormElement>('[data-person-controls]');
    const search = directory.querySelector<HTMLInputElement>('[data-directory-search]');
    if (!form || !search) return;
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('reset', event => {
      event.preventDefault();
      search.value = '';
      search.dispatchEvent(new Event('input', { bubbles: true }));
    });
    // Filtering itself uses the site's existing data-directory behavior.
    form.hidden = false;
    directory.dataset.personSearchReady = 'true';
  });
}

initialisePersonProfiles();
document.addEventListener('astro:page-load', initialisePersonProfiles);
