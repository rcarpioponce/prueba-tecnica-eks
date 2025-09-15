import { Token } from '../entities/token.entity';

export interface TokenRepository {
  save(token: Token): Promise<void>;
  findByToken(token: string): Promise<Token | null>;
}
