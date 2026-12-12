export function setupStartupPricing(root: HTMLElement) {
  const picker = root.querySelector<HTMLFieldSetElement>('[data-pricing-picker]');
  const attend = root.querySelector<HTMLElement>('#startup-attend-content');
  const present = root.querySelector<HTMLElement>('#startup-present-content');
  if (!picker || !attend || !present) return;
  const radios = [...picker.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const passOnly = root.querySelectorAll<HTMLElement>('[data-pass-only]');

  const select = (showPresentation: boolean) => {
    attend.hidden = showPresentation;
    present.hidden = !showPresentation;
    passOnly.forEach(element => { element.hidden = showPresentation; });
    radios.forEach(radio => { radio.checked = (radio.value === 'present') === showPresentation; });
  };

  for (const radio of radios) {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      select(radio.value === 'present');
      if (location.hash !== radio.dataset.choiceHash) history.pushState(null, '', radio.dataset.choiceHash);
    });
  }
  const fromHash = () => radios.find(radio => radio.dataset.choiceHash === location.hash);
  select(fromHash()?.value === 'present');
  picker.hidden = false;
  return { select, fromHash };
}
