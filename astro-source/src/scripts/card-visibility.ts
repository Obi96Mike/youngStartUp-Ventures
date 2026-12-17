// Pick the row crossing the reading line, so a tall card can't crowd out a
// shorter one. Share the 1px divider rather than blinking between rows.
export function dominantCardIndex(
  cards: readonly Pick<DOMRect, 'top' | 'bottom' | 'left' | 'right'>[],
  top: number, bottom: number, column: number,
) {
  const middle = (top + bottom) / 2;
  let selected = -1;
  let closest = Infinity;
  cards.forEach((card, index) => {
    if (card.top - .5 > middle || card.bottom + .5 < middle) return;
    const distance = Math.abs((card.left + card.right) / 2 - column);
    if (distance < closest) {
      closest = distance;
      selected = index;
    }
  });
  return selected;
}
