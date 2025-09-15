import { TokenGenerator } from '../src/domain/validators/token.generator';
describe('TokenGenerator', () => {
  const generator = new TokenGenerator();
  it('genera token de longitud por defecto', () => {
    const token = generator.generate();
    expect(typeof token).toBe('string');
    expect(token.length).toBe(16);
  });
  it('genera token de longitud específica', () => {
    const token = generator.generate(8);
    expect(token.length).toBe(8);
  });
  it('solo contiene caracteres alfanuméricos', () => {
    const token = generator.generate(32);
    expect(/^[A-Za-z0-9]+$/.test(token)).toBe(true);
  });
  it('genera tokens diferentes en llamadas sucesivas', () => {
    const token1 = generator.generate();
    const token2 = generator.generate();
    expect(token1).not.toBe(token2);
  });
});
