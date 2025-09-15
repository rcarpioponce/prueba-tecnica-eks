import { DateValidator } from '../src/domain/validators/date.validator';
describe('DateValidator', () => {
  const validator = new DateValidator();
  it('valida mes válido (1)', () => {
    expect(validator.isValidMonth('1')).toBe(true);
  });
  it('valida mes válido (12)', () => {
    expect(validator.isValidMonth('12')).toBe(true);
  });
  it('rechaza mes menor a 1', () => {
    expect(validator.isValidMonth('0')).toBe(false);
  });
  it('rechaza mes mayor a 12', () => {
    expect(validator.isValidMonth('13')).toBe(false);
  });
  it('rechaza si no es string', () => {
    // @ts-expect-error
    expect(validator.isValidMonth(5)).toBe(false);
  });
  it('valida año actual', () => {
    const year = new Date().getFullYear().toString();
    expect(validator.isValidYear(year)).toBe(true);
  });
  it('valida año actual +5', () => {
    const year = (new Date().getFullYear() + 5).toString();
    expect(validator.isValidYear(year)).toBe(true);
  });
  it('rechaza año menor al actual', () => {
    const year = (new Date().getFullYear() - 1).toString();
    expect(validator.isValidYear(year)).toBe(false);
  });
  it('rechaza año mayor al actual +5', () => {
    const year = (new Date().getFullYear() + 6).toString();
    expect(validator.isValidYear(year)).toBe(false);
  });
  it('rechaza si no es string (año)', () => {
    // @ts-expect-error
    expect(validator.isValidYear(2025)).toBe(false);
  });
});
