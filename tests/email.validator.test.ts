import { EmailValidator } from '../src/domain/validators/email.validator';
describe('EmailValidator', () => {
  const validator = new EmailValidator();
  it('valida email permitido', () => {
    expect(validator.isValid('test@gmail.com')).toBe(true);
    expect(validator.isValid('usuario@hotmail.com')).toBe(true);
    expect(validator.isValid('persona@yahoo.es')).toBe(true);
  });
  it('rechaza dominio no permitido', () => {
    expect(validator.isValid('test@outlook.com')).toBe(false);
    expect(validator.isValid('test@empresa.com')).toBe(false);
  });
  it('rechaza si no es string', () => {
    // @ts-expect-error
    expect(validator.isValid(12345)).toBe(false);
  });
  it('rechaza email menor a 5 caracteres', () => {
    expect(validator.isValid('a@b.c')).toBe(false);
  });
  it('rechaza email mayor a 100 caracteres', () => {
    const largo = 'a'.repeat(91) + '@gmail.com'; // 91+10=101
    expect(validator.isValid(largo)).toBe(false);
  });
  it('rechaza email sin arroba', () => {
    expect(validator.isValid('usuario.gmail.com')).toBe(false);
  });
  it('rechaza email sin dominio', () => {
    expect(validator.isValid('usuario@')).toBe(false);
  });
  it('rechaza valores nulos o undefined', () => {
    // @ts-expect-error
    expect(validator.isValid(null)).toBe(false);
    // @ts-expect-error
    expect(validator.isValid(undefined)).toBe(false);
  });
});
