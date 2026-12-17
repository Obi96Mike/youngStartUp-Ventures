// Compare visible pixels, not percentages. A short card shouldn't take over
// while its taller neighbor still occupies most of the reading area.
export function dominantCardIndex(
  cards: readonly Pick<DOMRect, 'top' | 'bottom'>[],
  top: number, bottom: number, current = -1,
) {
  let selected = -1;
  let mostVisible = 0;
  let closest = Infinity;
  cards.forEach((card, index) => {
    const visible = Math.min(card.bottom, bottom) - Math.max(card.top, top);
    if (visible <= 0) return;
    const distance = Math.abs(card.top + card.bottom - top - bottom);
    if (visible > mostVisible || (visible === mostVisible &&
      (distance < closest || (distance === closest && index === current)))) {
      mostVisible = visible;
      closest = distance;
      selected = index;
    }
  });
  return selected;
}
