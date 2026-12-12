import { onPage } from './page-lifecycle';
onPage(() => {
  const schedule = document.querySelector<HTMLElement>('#schedule');
  if (schedule) {
    const form = schedule.querySelector<HTMLFormElement>('[data-schedule-filters]')!;
    const toolbar = schedule.querySelector<HTMLElement>('[data-schedule-tools]')!;
    const cards = Array.from(schedule.querySelectorAll<HTMLElement>('.programme-card'));
    const groups = Array.from(schedule.querySelectorAll<HTMLElement>('[data-schedule-day]'));
    const buttons = Array.from(toolbar.querySelectorAll<HTMLButtonElement>('[data-day]'));
    const count = toolbar.querySelector<HTMLElement>('[data-count]')!;
    const empty = schedule.querySelector<HTMLElement>('[data-empty]')!;
    let day = '';
    function update() {
      const values = new FormData(form);
      const query = String(values.get('query') || '').trim().toLocaleLowerCase();
      const format = values.get('format');
      const room = String(values.get('room') || '');
      const track = String(values.get('track') || '');
      for (const card of cards) {
        card.hidden = Boolean((day && card.closest<HTMLElement>('[data-schedule-day]')?.dataset.scheduleDay !== day)
          || (format && card.dataset.format !== format)
          || (room && !card.dataset.rooms?.split('|').includes(room))
          || (track && !card.dataset.tracks?.split('|').includes(track))
          || (query && !card.dataset.search?.toLocaleLowerCase().includes(query)));
      }
      for (const group of groups) group.hidden = !group.querySelector('.programme-card:not([hidden])');
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.day === day));
      const total = cards.filter(card => !card.hidden).length;
      count.textContent = total + (total === 1 ? ' session' : ' sessions');
      empty.hidden = total > 0;
    }
    for (const button of buttons) button.addEventListener('click', () => { day = button.dataset.day || ''; update(); });
    form.addEventListener('input', update);
    form.addEventListener('submit', event => { event.preventDefault(); update(); });
    form.addEventListener('reset', () => { day = ''; queueMicrotask(update); });
    form.hidden = toolbar.hidden = false;
    update();
  }
});
