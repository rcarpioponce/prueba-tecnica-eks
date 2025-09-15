import express from 'express';

export function createServer(): express.Express {
  const app = express();
  app.use(express.json());
  return app;
}

export function startServer(app: express.Express, port: number): void {
  app.listen(port, () => {
    console.log(`API Gateway POS escuchando en puerto ${port}`);
  });
}
