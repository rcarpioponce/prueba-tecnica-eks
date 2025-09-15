import { DynamoDBTokenRepository } from '../../infrastructure/dynamodb.token.repository';
import { UniqueTokenGenerator } from '../../domain/generators/unique-token.generator';
import { CreateTokenUseCase } from '../../application/createToken.usecase';
import { TokensController } from '../tokens.controller';
import { GetTokenUseCase } from '../../application/getToken.usecase';

export function buildTokensController(): TokensController {
  const tokenRepository = new DynamoDBTokenRepository();
  const uniqueTokenGenerator = new UniqueTokenGenerator(tokenRepository);
  const createTokenUseCase = new CreateTokenUseCase(tokenRepository, uniqueTokenGenerator);
  const getTokenUseCase = new GetTokenUseCase(tokenRepository);
  return new TokensController(createTokenUseCase, getTokenUseCase);
}
