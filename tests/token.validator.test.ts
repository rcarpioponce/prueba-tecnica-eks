import { TokenValidator } from '../src/domain/validators/token.validator';
describe('TokenValidator', () => {
  let validator: TokenValidator;
  beforeEach(() => {
    validator = new TokenValidator();
  });
  it('valida PK correctamente', () => {
    expect(validator.isValidPk('pk_test_123')).toBe(true);
    expect(validator.isValidPk('')).toBe(false);
  });
  it('valida número de tarjeta correctamente', () => {
    expect(validator.isValidCardNumber(4111111111111111)).toBe(true);
    expect(validator.isValidCardNumber(123)).toBe(false);
  });
  it('valida CVV correctamente', () => {
    expect(validator.isValidCvv(123)).toBe(true);
    expect(validator.isValidCvv(12)).toBe(false);
  });
  it('valida mes correctamente', () => {
    expect(validator.isValidMonth('12')).toBe(true);
    expect(validator.isValidMonth('0')).toBe(false);
  });
  it('valida año correctamente', () => {
    expect(validator.isValidYear('2026')).toBe(true);
    expect(validator.isValidYear('1999')).toBe(false);
  });
  it('valida email correctamente', () => {
    expect(validator.isValidEmail('usuario@gmail.com')).toBe(true);
    expect(validator.isValidEmail('bad@domain')).toBe(false);
  });
});
