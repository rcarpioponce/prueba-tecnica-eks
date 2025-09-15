import { TokenRepository } from '../domain/repositories/token.repository';
import { Token } from '../domain/entities/token.entity';
import { TokenFactory } from '../domain/entities/token.factory';
import { CreateTokenDTO } from '../domain/dto/create-token.dto';
import { TokenValidationResult } from '../domain/validators/token-validation-result';
import { UniqueTokenGenerator } from '../domain/generators/unique-token.generator';


export class CreateTokenUseCase {
  constructor(
    private readonly tokenRepository: TokenRepository,
    private readonly uniqueTokenGenerator: UniqueTokenGenerator
  ) {}

  async execute(data: CreateTokenDTO): Promise<Token | { errors: Error[] }> {
    const validation = new TokenValidationResult();
    validation.validate(data);
    if (validation.hasErrors()) {
      return { errors: validation.errors };
    }
    const token = await this.uniqueTokenGenerator.generateUniqueToken(16);
    const tokenData: Token = TokenFactory.create(data, token);
    await this.tokenRepository.save(tokenData);
    return tokenData;
  }
}
