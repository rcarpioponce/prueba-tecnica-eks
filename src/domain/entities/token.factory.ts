import { CreateTokenDTO } from '../dto/create-token.dto';
import { Token } from '../entities/token.entity';

export class TokenFactory {
  static create(dto: CreateTokenDTO, token: string): Token {
    return {
      card_number: String(dto.card_number),
      expiration_month: Number(dto.expiration_month),
      expiration_year: Number(dto.expiration_year),
      email: dto.email,
      token,
      created_at: Date.now(),
    };
  }
}
