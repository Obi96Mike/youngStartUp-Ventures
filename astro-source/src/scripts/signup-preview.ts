/** Browser-only signup design checks. This module has no receiver or persistence. */
export interface SignupPreviewValues {
  firstName: string;
  lastName: string;
  email: string;
  companyStage: string;
  password: string;
  confirmPassword: string;
}

export type SignupPreviewErrors = Partial<Record<keyof SignupPreviewValues, string>>;

export function validateSignupPreview(values: SignupPreviewValues): SignupPreviewErrors {
  const errors: SignupPreviewErrors = {};
  if (!values.firstName.trim()) errors.firstName = 'Enter a first name for the preview.';
  if (!values.lastName.trim()) errors.lastName = 'Enter a last name for the preview.';
  if (!values.email.trim()) errors.email = 'Enter an email address for the preview.';
  else if (!/^[^\s@]+@[^\s@]+$/u.test(values.email.trim())) errors.email = 'Enter an email address in the format name@example.com.';
  if (!values.companyStage.trim()) errors.companyStage = 'Enter a company stage for the preview.';
  if (!values.password) errors.password = 'Enter a sample password for the preview.';
  else if ([...values.password].length < 8 || !/\p{Lu}/u.test(values.password) || !/\p{Ll}/u.test(values.password) || !/\p{Nd}/u.test(values.password) || !/[^\p{L}\p{N}\s]/u.test(values.password)) {
    errors.password = 'Use at least 8 characters, including uppercase and lowercase letters, a number and a special character.';
  }
  if (!values.confirmPassword) errors.confirmPassword = 'Enter the sample password again.';
  else if (values.password !== values.confirmPassword) errors.confirmPassword = 'Enter the same sample password in both password fields.';
  return errors;
}

export function initialiseSignupPreview(): void {
  document.querySelectorAll<HTMLFormElement>('[data-signup-preview]').forEach(form => {
    if (form.dataset.signupEnhanced) return;
    const submit = form.querySelector<HTMLButtonElement>('[data-signup-submit]');
    const summary = form.querySelector<HTMLElement>('[data-signup-error-summary]');
    const status = form.querySelector<HTMLElement>('[data-signup-status]');
    const fields = Object.fromEntries([...form.querySelectorAll<HTMLInputElement>('[data-signup-field]')].map(field => [field.dataset.signupField!, field])) as Record<keyof SignupPreviewValues | 'referral', HTMLInputElement>;
    const fieldOrder: (keyof SignupPreviewValues)[] = ['firstName', 'lastName', 'email', 'companyStage', 'password', 'confirmPassword'];
    if (!submit || !summary || !status || fieldOrder.some(key => !fields[key])) return;

    const toggles = [...form.querySelectorAll<HTMLButtonElement>('[data-password-toggle]')];
    const resetPasswordVisibility = () => {
      fields.password.type = 'password';
      fields.confirmPassword.type = 'password';
      toggles.forEach(button => {
        button.textContent = 'Show';
        button.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-label', button.dataset.passwordToggle === fields.password.id ? 'Show password' : 'Show confirmed password');
      });
    };
    const clearPasswords = () => {
      fields.password.value = '';
      fields.confirmPassword.value = '';
      resetPasswordVisibility();
    };
    const clearErrors = () => {
      summary.replaceChildren();
      summary.hidden = true;
      fieldOrder.forEach(key => fields[key].removeAttribute('aria-invalid'));
      form.querySelectorAll<HTMLElement>('[data-signup-error]').forEach(error => { error.textContent = ''; error.hidden = true; });
    };

    // Install the cancellation handler before enabling submission. Inputs have no
    // names, and the initial disabled submit button also blocks native no-JS submission.
    form.addEventListener('submit', event => {
      event.preventDefault();
      clearErrors();
      status.textContent = '';
      let errors: SignupPreviewErrors;
      try {
        errors = validateSignupPreview({
          firstName: fields.firstName.value,
          lastName: fields.lastName.value,
          email: fields.email.value,
          companyStage: fields.companyStage.value,
          password: fields.password.value,
          confirmPassword: fields.confirmPassword.value,
        });
        if (fields.email.value.trim() && fields.email.validity.typeMismatch) errors.email = 'Enter a valid email address, such as name@example.com.';
      } finally {
        clearPasswords();
      }

      const invalidKeys = fieldOrder.filter(key => errors[key]);
      if (invalidKeys.length) {
        const intro = document.createElement('p');
        intro.textContent = `Review ${invalidKeys.length === 1 ? 'this field' : 'these fields'} to try the preview:`;
        const list = document.createElement('ul');
        invalidKeys.forEach(key => {
          const field = fields[key];
          field.setAttribute('aria-invalid', 'true');
          const error = form.querySelector<HTMLElement>(`[data-signup-error="${key}"]`);
          if (error) { error.textContent = errors[key]!; error.hidden = false; }
          const item = document.createElement('li');
          const link = document.createElement('a');
          link.href = `#${field.id}`;
          link.textContent = errors[key]!;
          link.addEventListener('click', click => { click.preventDefault(); field.focus(); });
          item.append(link);
          list.append(item);
        });
        summary.append(intro, list);
        summary.hidden = false;
        status.textContent = 'Nothing was sent or saved, and no account was created. Both password fields have been cleared; enter a sample password again when you retry.';
        fields[invalidKeys[0]!].focus();
        return;
      }

      status.textContent = 'Preview checked successfully. Nothing was sent or saved, and no account was created. Both password fields have been cleared. You can review the company preparation guide below or explore the presentation process.';
      status.focus();
    });

    toggles.forEach(button => {
      const field = button.dataset.passwordToggle === fields.password.id ? fields.password : fields.confirmPassword;
      button.addEventListener('click', () => {
        const show = field.type === 'password';
        field.type = show ? 'text' : 'password';
        button.textContent = show ? 'Hide' : 'Show';
        button.setAttribute('aria-pressed', String(show));
        button.setAttribute('aria-label', `${show ? 'Hide' : 'Show'} ${field === fields.password ? 'password' : 'confirmed password'}`);
      });
      button.hidden = false;
    });
    form.addEventListener('reset', () => {
      clearErrors();
      clearPasswords();
      status.textContent = '';
    });
    form.dataset.signupEnhanced = 'true';
    submit.disabled = false;
  });
}

if (typeof document !== 'undefined') {
  initialiseSignupPreview();
  document.addEventListener('astro:page-load', initialiseSignupPreview);
}
