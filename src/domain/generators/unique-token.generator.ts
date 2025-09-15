import { TokenRepository } from '../repositories/token.repository';
import { TokenGenerator } from '../validators/token.generator';

export class UniqueTokenGenerator {
  constructor(
    private readonly tokenRepository: TokenRepository,
    private readonly generator: TokenGenerator = new TokenGenerator()
  ) {}

  async generateUniqueToken(length = 16, maxAttempts = 5): Promise<string> {
    let token: string;
    let exists = true;
    let attempts = 0;
    do {
      token = this.generator.generate(length);
      const found = await this.tokenRepository.findByToken(token);
      exists = !!found;
      attempts++;
    } while (exists && attempts < maxAttempts);
    if (exists) {
      throw new Error('No se pudo generar un token único, intente de nuevo');
    }
    return token;
  }
}
