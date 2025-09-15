import {
  InvalidPkError,
  InvalidCardNumberError,
  InvalidCvvError,
  InvalidMonthError,
  InvalidYearError,
  InvalidEmailError
} from './token.errors';

export class TokenErrorHandler {
  static toHttp(error: Error): { status: number; message: string } {
    if (
      error instanceof InvalidPkError ||
      error instanceof InvalidCardNumberError ||
      error instanceof InvalidCvvError ||
      error instanceof InvalidMonthError ||
      error instanceof InvalidYearError ||
      error instanceof InvalidEmailError
    ) {
      return { status: 400, message: error.message };
    }
    return { status: 500, message: 'Error interno del servidor' };
  }
}
