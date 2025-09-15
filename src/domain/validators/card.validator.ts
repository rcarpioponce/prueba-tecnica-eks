export class CardValidator {
  isValid(card: number): boolean {
    if (typeof card !== 'number') return false;
    const cardStr = card.toString();
    if (!/^[0-9]{13,16}$/.test(cardStr)) return false;
    return this.luhnCheck(cardStr);
  }
  private luhnCheck(card: string): boolean {
    let sum = 0;
    let shouldDouble = false;
    for (let i = card.length - 1; i >= 0; i--) {
      let digit = parseInt(card[i]);
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  }
}
