import { PkValidator } from './pk.validator';
import { CardValidator } from './card.validator';
import { CvvValidator } from './cvv.validator';
import { DateValidator } from './date.validator';
import { EmailValidator } from './email.validator';
export class TokenValidator {
  constructor(
    private readonly pkValidator: PkValidator = new PkValidator(),
    private readonly cardValidator: CardValidator = new CardValidator(),
    private readonly cvvValidator: CvvValidator = new CvvValidator(),
    private readonly dateValidator: DateValidator = new DateValidator(),
    private readonly emailValidator: EmailValidator = new EmailValidator()
  ) {}

  isValidPk(pk: string): boolean {
    return this.pkValidator.isValid(pk);
  }

  isValidCardNumber(card: number): boolean {
    return this.cardValidator.isValid(card);
  }

  isValidCvv(cvv: number): boolean {
    return this.cvvValidator.isValid(cvv);
  }

  isValidMonth(month: string): boolean {
    return this.dateValidator.isValidMonth(month);
  }

  isValidYear(year: string): boolean {
    return this.dateValidator.isValidYear(year);
  }

  isValidEmail(email: string): boolean {
    return this.emailValidator.isValid(email);
  }
}
