export class PkValidator {
  private allowedPk = ['pk_test_123', 'pk_test_456'];
  isValid(pk: string): boolean {
    return typeof pk === 'string' && this.allowedPk.includes(pk);
  }
}
