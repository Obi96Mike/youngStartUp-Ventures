import { rankTracks } from '../speaker-invitation/rank-tracks.js';
import { steps } from './steps';

const form = document.querySelector<HTMLFormElement>('#f')!;
const panels = Array.from(form.querySelectorAll<HTMLElement>('.judge-step'));
const nav = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-speaker-step]'));
const names = nav.map(button => button.getAttribute('aria-label'));
const title = document.getElementById('stepTitle')!;
const back = form.querySelector<HTMLButtonElement>('#back')!;
const next = form.querySelector<HTMLButtonElement>('#next')!;
const bio = form.querySelector<HTMLTextAreaElement>('#bio')!;
const limit = Number(bio.dataset.wordLimit);
let current = 0;

rankTracks(document.getElementById('judge')!);

const regions = form.querySelectorAll<HTMLInputElement>('#vc_investment_location_s_ input');
const none = 'Specific Region Only'; // Stored value of “None of the Above”.
document.getElementById('vc_investment_location_s_')!.addEventListener('change', event => {
  const selected = event.target;
  if (!(selected instanceof HTMLInputElement) || !selected.checked) return;
  for (const option of regions) {
    if (option !== selected && (selected.value === none || option.value === none)) option.checked = false;
  }
});

function words() {
  return bio.value.match(/\S+/gu)?.length ?? 0;
}

function countBio() {
  document.getElementById('wordCount')!.textContent = words() + ' / ' + limit + ' words';
}

bio.addEventListener('input', countBio);
countBio();

type Control = HTMLInputElement | HTMLTextAreaElement;

function problem(field: HTMLElement, input: Control) {
  if (field instanceof HTMLFieldSetElement) {
    if (field.querySelector(':checked')) return '';
    if (field.id === 'judge') return 'Select at least one judging track.';
    if (input.type === 'radio') return 'Select Yes, No or Maybe for the reception.';
    return 'Select at least one option.';
  }
  if (input.validity.badInput) return 'Enter a number.';
  if (input.validity.valueMissing || (input.required && !input.value.trim())) {
    if (input.type === 'checkbox') return 'Please confirm the pledge to continue.';
    if (input.type === 'file') return 'Choose a file to continue.';
    return 'Please complete this field.';
  }
  if (input.validity.typeMismatch) return 'Enter a valid email address.';
  if (input.type === 'tel' && input.value.replace(/\D/g, '').length < 7) return 'Enter a phone number with at least seven digits.';
  if (input.validity.rangeUnderflow) return 'Enter zero or a positive number.';
  if (input.validity.stepMismatch) return 'Enter a whole number.';
  if (input === bio && words() > limit) return 'Shorten your bio to ' + limit + ' words or fewer.';
  return '';
}

function validate(field: HTMLElement, show: boolean) {
  const input = field.querySelector<Control>('input:not([type=hidden]), textarea')!;
  const error = field.querySelector<HTMLElement>('.inline-error')!;
  const message = problem(field, input);
  if (show || error.textContent) {
    error.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-errormessage', error.id);
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-errormessage');
    }
  }
  return message ? input : null;
}

function checkStep(show: boolean) {
  let first: Control | null = null;
  for (const field of panels[current].querySelectorAll<HTMLElement>('.field, .choices')) {
    const error = validate(field, show);
    if (!first) first = error;
  }
  nav[current].classList.toggle('complete', !first);
  nav[current].setAttribute('aria-label', names[current] + (first ? '' : ', completed'));
  if (first && show) {
    first.focus({ preventScroll: true });
    const legend = first.closest('fieldset')?.querySelector('legend');
    (legend ?? first).scrollIntoView({ block: legend ? 'start' : 'center' });
  }
  return !first;
}

function showStep(index: number) {
  current = index;
  panels.forEach((panel, i) => {
    panel.hidden = i !== index;
    if (i === index) nav[i].setAttribute('aria-current', 'step');
    else nav[i].removeAttribute('aria-current');
  });
  title.textContent = steps[index].heading;
  document.getElementById('stepDesc')!.textContent = steps[index].description;
  document.getElementById('progress')!.textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
  back.hidden = index === 0;
  next.textContent = index === steps.length - 1 ? 'Finish preview' : 'Continue';
  title.focus({ preventScroll: true });
  document.getElementById('main')!.scrollIntoView({ block: 'start' });
}

nav.forEach((button, index) => button.addEventListener('click', () => {
  if (index !== current) checkStep(false);
  showStep(index);
}));

back.addEventListener('click', () => {
  checkStep(false);
  showStep(current - 1);
});

next.addEventListener('click', () => {
  if (!checkStep(true)) return;
  if (current < steps.length - 1) return showStep(current + 1);
  // The rail also allows browsing directly to the last step.
  const skipped = nav.findIndex(button => !button.classList.contains('complete'));
  if (skipped !== -1) {
    showStep(skipped);
    checkStep(true);
    return;
  }
  document.body.classList.add('sent');
  document.querySelector<HTMLElement>('#sent h2')!.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

document.querySelector('#sent button')!.addEventListener('click', () => {
  document.body.classList.remove('sent');
  showStep(current);
});

form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('keydown', event => {
  if (event.isComposing || event.key !== 'Enter' || !(event.target instanceof HTMLInputElement)) return;
  if (['file', 'checkbox', 'radio'].includes(event.target.type)) return;
  event.preventDefault();
  next.click();
});
for (const type of ['input', 'change']) {
  form.addEventListener(type, event => {
    if (!(event.target instanceof Element)) return;
    const field = event.target.closest<HTMLElement>('.field, .choices');
    if (field?.querySelector('.inline-error')?.textContent) validate(field, true);
  });
}
