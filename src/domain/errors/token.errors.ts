import { TokenErrorMessages } from './token.error-messages';

export class InvalidPkError extends Error {
  constructor() {
    super(TokenErrorMessages.INVALID_PK);
    this.name = 'InvalidPkError';
  }
}

export class InvalidCardNumberError extends Error {
  constructor() {
    super(TokenErrorMessages.INVALID_CARD_NUMBER);
    this.name = 'InvalidCardNumberError';
  }
}

export class InvalidCvvError extends Error {
  constructor() {
    super(TokenErrorMessages.INVALID_CVV);
    this.name = 'InvalidCvvError';
  }
}

export class InvalidMonthError extends Error {
  constructor() {
    super(TokenErrorMessages.INVALID_MONTH);
    this.name = 'InvalidMonthError';
  }
}

export class InvalidYearError extends Error {
  constructor() {
    super(TokenErrorMessages.INVALID_YEAR);
    this.name = 'InvalidYearError';
  }
}

export class InvalidEmailError extends Error {
  constructor() {
    super(TokenErrorMessages.INVALID_EMAIL);
    this.name = 'InvalidEmailError';
  }
}
