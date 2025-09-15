export class CvvValidator {
  isValid(cvv: number): boolean {
    if (typeof cvv !== 'number') return false;
    return /^[0-9]{3,4}$/.test(cvv.toString());
  }
}
