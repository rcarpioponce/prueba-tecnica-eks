export class DateValidator {
  isValidMonth(month: string): boolean {
    if (typeof month !== 'string') return false;
    const num = Number(month);
    return Number.isInteger(num) && num >= 1 && num <= 12;
  }
  isValidYear(year: string): boolean {
    if (typeof year !== 'string') return false;
    const current = new Date().getFullYear();
    const num = Number(year);
    return Number.isInteger(num) && num >= current && num <= current + 5;
  }
}
