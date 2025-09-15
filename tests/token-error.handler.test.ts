import { TokenErrorHandler } from '../src/domain/errors/token-error.handler';
import {
  InvalidPkError,
  InvalidCardNumberError,
  InvalidCvvError,
  InvalidMonthError,
  InvalidYearError,
  InvalidEmailError
} from '../src/domain/errors/token.errors';
describe('TokenErrorHandler', () => {
  it('devuelve 400 para errores de validación', () => {
    expect(TokenErrorHandler.toHttp(new InvalidPkError())).toEqual({ status: 400, message: 'x-pk inválido' });
    expect(TokenErrorHandler.toHttp(new InvalidCardNumberError())).toEqual({ status: 400, message: 'card_number inválido' });
    expect(TokenErrorHandler.toHttp(new InvalidCvvError())).toEqual({ status: 400, message: 'cvv inválido' });
    expect(TokenErrorHandler.toHttp(new InvalidMonthError())).toEqual({ status: 400, message: 'expiration_month inválido' });
    expect(TokenErrorHandler.toHttp(new InvalidYearError())).toEqual({ status: 400, message: 'expiration_year inválido' });
    expect(TokenErrorHandler.toHttp(new InvalidEmailError())).toEqual({ status: 400, message: 'email inválido' });
  });
  it('devuelve 500 para otros errores', () => {
    expect(TokenErrorHandler.toHttp(new Error('otro error'))).toEqual({ status: 500, message: 'Error interno del servidor' });
  });
});
