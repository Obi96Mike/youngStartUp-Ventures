// A single set of choices fills the three judging fields in selection order.
export function rankTracks(tracks) {
  const options = Array.from(tracks.querySelectorAll('.track-option'));
  const slots = Array.from(tracks.querySelectorAll('input[type=hidden]'));
  const count = tracks.querySelector('#track-count');
  const hint = tracks.querySelector('#track-hint');
  const ranked = new Set();
  const instructions = hint.textContent;

  function updateTracks() {
    const picks = Array.from(ranked);
    const full = picks.length === slots.length;
    slots.forEach((slot, i) => {
      slot.value = picks[i]?.value ?? '';
    });
    for (const option of options) {
      const rank = picks.indexOf(option) + 1;
      option.disabled = full && !rank;
      option.checked = rank > 0;
      if (rank) {
        option.dataset.rank = String(rank);
        const label = option.labels[0].textContent.trim();
        option.setAttribute('aria-label', label + ', choice ' + rank);
      } else {
        delete option.dataset.rank;
        option.removeAttribute('aria-label');
      }
    }
    hint.textContent = full ? 'Deselect a track to choose another.' : instructions;
    count.textContent = picks.length + ' of ' + slots.length + ' selected';
  }

  tracks.addEventListener('change', (event) => {
    const option = event.target;
    if (!options.includes(option)) return;
    if (option.checked && ranked.size < slots.length) ranked.add(option);
    if (!option.checked) ranked.delete(option);
    updateTracks();
  });
  updateTracks();
}
