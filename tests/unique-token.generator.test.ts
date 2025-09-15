import { UniqueTokenGenerator } from '../src/domain/generators/unique-token.generator';
describe('UniqueTokenGenerator', () => {
  it('genera un token único', async () => {
    const repoMock = { findByToken: async () => null };
    const generator = new UniqueTokenGenerator(repoMock as any);
    const token = await generator.generateUniqueToken(8);
    expect(typeof token).toBe('string');
    expect(token.length).toBe(8);
  });

  it('lanza error si no puede generar único', async () => {
    const repoMock = { findByToken: async () => ({ token: 'duplicado' }) };
    const generator = new UniqueTokenGenerator(repoMock as any);
    await expect(generator.generateUniqueToken(8, 2)).rejects.toThrow();
  });

  it('genera token único tras colisión inicial', async () => {
    let callCount = 0;
    const repoMock = {
      findByToken: async (token: string) => {
        callCount++;
        return callCount === 1 ? { token } : null;
      }
    };
    const generator = new UniqueTokenGenerator(repoMock as any);
    const token = await generator.generateUniqueToken(8, 3);
    expect(typeof token).toBe('string');
    expect(token.length).toBe(8);
    expect(callCount).toBeGreaterThan(1);
  });

  it('llama al repositorio el número correcto de veces', async () => {
    let calls = 0;
    const repoMock = {
      findByToken: async () => { calls++; return null; }
    };
    const generator = new UniqueTokenGenerator(repoMock as any);
    await generator.generateUniqueToken(8, 5);
    expect(calls).toBeGreaterThanOrEqual(1);
  });
});
