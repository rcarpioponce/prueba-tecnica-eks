import { PkValidator } from '../src/domain/validators/pk.validator';
describe('PkValidator', () => {
  const validator = new PkValidator();
  it('valida PK permitido', () => {
    expect(validator.isValid('pk_test_123')).toBe(true);
    expect(validator.isValid('pk_test_456')).toBe(true);
  });
  it('rechaza PK no permitido', () => {
    expect(validator.isValid('pk_test')).toBe(false);
    expect(validator.isValid('otro_pk')).toBe(false);
  });
  it('rechaza si no es string', () => {
    // @ts-expect-error
    expect(validator.isValid(123)).toBe(false);
  });
  it('rechaza valores nulos o undefined', () => {
    // @ts-expect-error
    expect(validator.isValid(null)).toBe(false);
    // @ts-expect-error
    expect(validator.isValid(undefined)).toBe(false);
  });
});
