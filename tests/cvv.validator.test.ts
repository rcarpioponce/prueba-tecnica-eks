import { CvvValidator } from '../src/domain/validators/cvv.validator';
describe('CvvValidator', () => {
  const validator = new CvvValidator();
  it('valida CVV de 3 dígitos', () => {
    expect(validator.isValid(123)).toBe(true);
  });
  it('valida CVV de 4 dígitos', () => {
    expect(validator.isValid(1234)).toBe(true);
  });
  it('rechaza CVV menor a 3 dígitos', () => {
    expect(validator.isValid(12)).toBe(false);
  });
  it('rechaza CVV mayor a 4 dígitos', () => {
    expect(validator.isValid(12345)).toBe(false);
  });
  it('rechaza si no es number', () => {
    // @ts-expect-error
    expect(validator.isValid('123')).toBe(false);
  });
  it('rechaza valores nulos o undefined', () => {
    // @ts-expect-error
    expect(validator.isValid(null)).toBe(false);
    // @ts-expect-error
    expect(validator.isValid(undefined)).toBe(false);
  });
});
