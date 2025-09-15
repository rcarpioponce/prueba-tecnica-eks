export function maskCardNumber(card: string): string {
  if (card.length >= 10) {
    return card.substring(0, 6) + '*'.repeat(card.length - 10) + card.substring(card.length - 4);
  }
  return card;
}
