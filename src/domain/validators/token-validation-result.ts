import { CreateTokenDTO } from '../dto/create-token.dto';
import { TokenValidator } from './token.validator';
import {
  InvalidCardNumberError,
  InvalidCvvError,
  InvalidMonthError,
  InvalidYearError,
  InvalidEmailError
} from '../errors/token.errors';

export class TokenValidationResult {
  public errors: Error[] = [];

  constructor(private readonly validator: TokenValidator = new TokenValidator()) {}

  validate(data: CreateTokenDTO): void {
    this.errors = [];
    const { card_number, cvv, expiration_month, expiration_year, email } = data;
    const rules = [
      { valid: this.validator.isValidCardNumber(card_number), error: new InvalidCardNumberError() },
      { valid: this.validator.isValidCvv(cvv), error: new InvalidCvvError() },
      { valid: this.validator.isValidMonth(expiration_month), error: new InvalidMonthError() },
      { valid: this.validator.isValidYear(expiration_year), error: new InvalidYearError() },
      { valid: this.validator.isValidEmail(email), error: new InvalidEmailError() },
    ];
    this.errors = rules.filter(r => !r.valid).map(r => r.error);
  }

  hasErrors(): boolean {
    return this.errors.length > 0;
  }
}
