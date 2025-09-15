import { maskCardNumber } from '../src/interfaces/helpers/mask-card-number.helper';
describe('maskCardNumber', () => {
  it('enmascara correctamente un número de 16 dígitos', () => {
    expect(maskCardNumber('4111111111111111')).toBe('411111******1111');
  });
  it('devuelve el número original si es menor a 10 dígitos', () => {
    expect(maskCardNumber('123456789')).toBe('123456789');
  });
  it('enmascara correctamente un número de 13 dígitos', () => {
    expect(maskCardNumber('1234567890123')).toBe('123456***0123');
  });
});
