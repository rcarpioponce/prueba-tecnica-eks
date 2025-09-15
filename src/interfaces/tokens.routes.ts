import { Router } from 'express';
import { validatePkMiddleware } from './middleware/validate-pk.middleware';
import { TokensController } from './tokens.controller';

export function buildTokensRouter(tokensController: TokensController): Router {
  const router = Router();
  router.post('/tokens', validatePkMiddleware, (req, res) => tokensController.createToken(req, res));
  router.get('/tokens/:token', validatePkMiddleware, (req, res) => tokensController.getToken(req, res));
  return router;
}
