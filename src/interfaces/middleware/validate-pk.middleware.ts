import { Request, Response, NextFunction } from 'express';
import { InvalidPkError } from '../../domain/errors/token.errors';
import { HttpStatusCode } from '../../domain/constants/http-status-code.enum';
import { TokenValidator } from '../../domain/validators/token.validator';

const validator = new TokenValidator();

export function validatePkMiddleware(req: Request, res: Response, next: NextFunction) {
  const pk = req.header('x-pk');
  if (!pk || !validator.isValidPk(pk)) {
    return res.status(HttpStatusCode.BAD_REQUEST).json({ error: new InvalidPkError().message });
  }
  next();
}
