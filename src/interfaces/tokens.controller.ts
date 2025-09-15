import { Request, Response } from 'express';
import { CreateTokenUseCase } from '../application/createToken.usecase';
import { GetTokenUseCase } from '../application/getToken.usecase';
import { TokenErrorHandler } from '../domain/errors/token-error.handler';
import { registerAuditEvent } from '../infrastructure/audit.connector';
import { AuditEventType } from '../domain/constants/audit-event-type.enum';
import { HttpStatusCode } from '../domain/constants/http-status-code.enum';
import { getClientIp } from './helpers/get-client-ip.helper';
import { maskCardNumber } from './helpers/mask-card-number.helper';

export class TokensController {
  constructor(
    private readonly createTokenUseCase: CreateTokenUseCase,
    private readonly getTokenUseCase: GetTokenUseCase
  ) {}

  async createToken(req: Request, res: Response) {
    try {
      const { card_number, cvv, expiration_month, expiration_year, email } = req.body;
      const result = await this.createTokenUseCase.execute({
        card_number,
        cvv,
        expiration_month,
        expiration_year,
        email
      });
      if ('errors' in result) {
        res.status(HttpStatusCode.BAD_REQUEST).json({ errors: result.errors.map(e => e.message) });
        return;
      }
      const clientIp = getClientIp(req);
      registerAuditEvent({
        event_type: AuditEventType.CREATE,
        token: result.token,
        pk: req.headers['x-pk'] as string,
        ip: clientIp,
        at: new Date()
      });
      res.status(HttpStatusCode.CREATED).json({ token: result.token });
    } catch (error) {
      const { status, message } = TokenErrorHandler.toHttp(error as Error);
      res.status(status).json({ error: message });
    }
  }

  async getToken(req: Request, res: Response) {
    try {
  const tokenId = req.params.token;
  const tokenData = await this.getTokenUseCase.execute(tokenId);
      if (!tokenData) {
        return res.status(HttpStatusCode.NOT_FOUND).json({ error: 'Token no encontrado o expirado' });
      }
      const masked = maskCardNumber(tokenData.card_number);
      const clientIp = getClientIp(req);
      registerAuditEvent({
        event_type: AuditEventType.READ,
        token: tokenId,
        pk: req.headers['x-pk'] as string,
        ip: clientIp,
        at: new Date()
      });
      
      res.status(HttpStatusCode.OK).json({
        card_number: masked,
        expiration_month: tokenData.expiration_month,
        expiration_year: tokenData.expiration_year,
        email: tokenData.email
      });

    } catch (error) {
        console.log(error);
       res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ error: 'Error interno al consultar el token' });
    }
  }
}
