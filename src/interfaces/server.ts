import dotenv from 'dotenv';
dotenv.config();
import { validatePkMiddleware } from './middleware/validate-pk.middleware';
import { buildTokensController } from './factories/tokens-controller.factory';
import { createServer, startServer } from './factories/server.factory';
import { buildTokensRouter } from './tokens.routes';

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const tokensController = buildTokensController();
const app = createServer();

app.use('/v1', buildTokensRouter(tokensController));

startServer(app, PORT);
