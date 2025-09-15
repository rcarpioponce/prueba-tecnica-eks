import { TokenRepository } from '../domain/repositories/token.repository';
import { Token } from '../domain/entities/token.entity';

export class GetTokenUseCase {
  constructor(private readonly tokenRepository: TokenRepository) {}

  async execute(tokenId: string): Promise<Token | null> {
    return await this.tokenRepository.findByToken(tokenId);
  }
}
