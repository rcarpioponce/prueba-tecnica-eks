import { CardValidator } from '../src/domain/validators/card.validator';
describe('CardValidator', () => {
  const validator = new CardValidator();
  it('valida correctamente un número válido', () => {
    expect(validator.isValid(4111111111111111)).toBe(true);
  });
  it('rechaza un número de 13 dígitos que no pasa Luhn', () => {
    expect(validator.isValid(4111111111111)).toBe(false);
  });
  it('valida correctamente un número de 16 dígitos', () => {
    expect(validator.isValid(4111111111111111)).toBe(true);
  });
  it('rechaza un número de menos de 13 dígitos', () => {
    expect(validator.isValid(123456789012)).toBe(false);
  });
  it('rechaza un número de más de 16 dígitos', () => {
    expect(validator.isValid(12345678901234567)).toBe(false);
  });
  it('rechaza un número inválido', () => {
    expect(validator.isValid(1234567890123)).toBe(false);
  });
  it('rechaza si no es number', () => {
    // @ts-expect-error
    expect(validator.isValid('4111111111111111')).toBe(false);
  });
  it('rechaza valores nulos o undefined', () => {
    // @ts-expect-error
    expect(validator.isValid(null)).toBe(false);
    // @ts-expect-error
    expect(validator.isValid(undefined)).toBe(false);
  });
});
