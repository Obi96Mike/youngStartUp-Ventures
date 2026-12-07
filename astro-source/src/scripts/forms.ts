interface FormResponse {
  ok: boolean;
  message: string;
  receipt?: string;
  duplicate?: boolean;
  fieldErrors?: Record<string, string>;
}

function newRequestId(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function initialiseForms(): void {
  document.querySelectorAll<HTMLFormElement>('[data-lead-form]').forEach(form => {
    if (form.dataset.enhanced) return;
    form.dataset.enhanced = 'true';
    const status = form.querySelector<HTMLElement>('[data-form-status]');
    const summary = form.querySelector<HTMLElement>('[data-error-summary]');
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const again = form.querySelector<HTMLButtonElement>('[data-form-again]');
    const fieldset = form.querySelector<HTMLFieldSetElement>('fieldset');
    const reference = form.elements.namedItem('requestId') as HTMLInputElement | null;
    if (!status || !summary || !button || !again || !fieldset || !reference) return;
    const label = button.dataset.submitLabel ?? 'Send enquiry';
    let lastPayload = '';
    let pending = false;
    let completed = false;

    const clearErrors = () => {
      summary.replaceChildren();
      summary.hidden = true;
      form.querySelectorAll('[aria-invalid]').forEach(field => field.removeAttribute('aria-invalid'));
      form.querySelectorAll('[data-field-error]').forEach(field => { field.textContent = ''; });
    };

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (pending || completed || !form.reportValidity()) return;
      clearErrors();
      const data = new FormData(form);
      const payload: Record<string, string | boolean> = {};
      for (const [key, value] of data.entries()) if (typeof value === 'string') payload[key] = value;
      payload.marketingPermission = data.get('marketingPermission') === 'true';
      payload.subscriptionPermission = data.get('subscriptionPermission') === 'true';
      const { requestId: _requestId, ...compare } = payload;
      const content = JSON.stringify(compare);
      if (lastPayload && lastPayload !== content) reference.value = newRequestId();
      payload.requestId = reference.value;
      lastPayload = content;
      pending = true;
      button.disabled = true;
      button.textContent = 'Submitting…';
      form.setAttribute('aria-busy', 'true');
      status.textContent = 'Submitting your request. Please keep this page open.';
      try {
        const response = await fetch(form.action, {
          method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'Idempotency-Key': reference.value }, body: JSON.stringify(payload), signal: AbortSignal.timeout(15_000),
        });
        const result = await response.json() as FormResponse;
        if (!response.ok || !result.ok) {
          status.textContent = '';
          const intro = document.createElement('p');
          intro.textContent = result.message || 'We could not accept this request. Your entries remain below.';
          summary.append(intro);
          if (result.fieldErrors) {
            const list = document.createElement('ul');
            Object.entries(result.fieldErrors).forEach(([key, message]) => {
              const field = form.elements.namedItem(key);
              const error = Array.from(form.querySelectorAll<HTMLElement>('[data-field-error]')).find(item => item.dataset.fieldError === key);
              const item = document.createElement('li');
              if (field instanceof HTMLElement && field.id && !(field instanceof HTMLInputElement && field.type === 'hidden')) {
                field.setAttribute('aria-invalid', 'true');
                if (error) error.textContent = message;
                const link = document.createElement('a');
                link.href = `#${field.id}`;
                link.textContent = message;
                link.addEventListener('click', click => { click.preventDefault(); field.focus(); });
                item.append(link);
              } else item.textContent = message;
              list.append(item);
            });
            summary.append(list);
          }
          summary.hidden = false;
          summary.focus();
          return;
        }
        completed = true;
        form.dataset.status = 'success';
        fieldset.disabled = true;
        status.replaceChildren();
        const message = document.createElement('p');
        message.textContent = result.message;
        status.append(message);
        if (result.receipt) {
          const receipt = document.createElement('p');
          receipt.textContent = `Reference: ${result.receipt}`;
          status.append(receipt);
        }
        if (result.duplicate) {
          const duplicate = document.createElement('p');
          duplicate.textContent = 'This request was already recorded. No second request was created.';
          status.append(duplicate);
        }
        again.hidden = false;
        status.focus();
      } catch {
        status.textContent = 'We could not confirm a response. Your entries are still here. Check your connection and try again; an unchanged retry keeps the same submission reference.';
        status.focus();
      } finally {
        pending = false;
        form.removeAttribute('aria-busy');
        button.disabled = completed;
        button.textContent = completed ? 'Request recorded' : label;
      }
    });

    again.addEventListener('click', () => {
      completed = false;
      lastPayload = '';
      form.reset();
      reference.value = newRequestId();
      fieldset.disabled = false;
      button.disabled = false;
      button.textContent = label;
      again.hidden = true;
      status.replaceChildren();
      clearErrors();
      delete form.dataset.status;
      fieldset.querySelector<HTMLElement>('input:not([type="hidden"]), select, textarea')?.focus();
    });
  });
}

initialiseForms();
document.addEventListener('astro:page-load', initialiseForms);
