import request from 'supertest';
import express from 'express';
import { TokensController } from '../src/interfaces/tokens.controller';
import { validatePkMiddleware } from '../src/interfaces/middleware/validate-pk.middleware';

jest.mock('../src/infrastructure/audit.connector', () => ({
  registerAuditEvent: jest.fn()
}));
describe('TokensController (GET /v1/tokens/:token)', () => {
  let app: express.Express;
  let getTokenUseCaseMock: any;
  let controller: TokensController;

  beforeEach(() => {
    getTokenUseCaseMock = { execute: jest.fn() };
    controller = new TokensController({} as any, getTokenUseCaseMock);
    app = express();
    app.use(express.json());
    app.get('/v1/tokens/:token', validatePkMiddleware, (req, res) => controller.getToken(req, res));
  });

  it('devuelve 404 si el token no existe', async () => {
    getTokenUseCaseMock.execute.mockResolvedValue(null);
    const res = await request(app)
      .get('/v1/tokens/abc123')
      .set('x-pk', 'pk_test_123')
      .expect(404);
    expect(res.body.error).toMatch(/Token no encontrado/);
  });

  it('devuelve datos enmascarados si el token existe', async () => {
    getTokenUseCaseMock.execute.mockResolvedValue({
      card_number: '4111111111111111',
      expiration_month: 12,
      expiration_year: 2026,
      email: 'usuario@gmail.com'
    });
    const res = await request(app)
      .get('/v1/tokens/abc123')
      .set('x-pk', 'pk_test_123')
      .expect(200);
    expect(res.body.card_number).toMatch(/^411111\*{6}1111$/);
    expect(res.body.expiration_month).toBe(12);
    expect(res.body.expiration_year).toBe(2026);
    expect(res.body.email).toBe('usuario@gmail.com');
  });

  it('devuelve error 400 si falta x-pk', async () => {
    getTokenUseCaseMock.execute.mockResolvedValue({
      card_number: '4111111111111111',
      expiration_month: 12,
      expiration_year: 2026,
      email: 'usuario@gmail.com'
    });
    const res = await request(app)
      .get('/v1/tokens/abc123')
      .expect(400);
    expect(res.body.error).toMatch(/x-pk inválido/);
  });

  it('devuelve 500 si ocurre un error interno en getToken', async () => {
    getTokenUseCaseMock.execute.mockImplementation(() => { throw new Error('DB error'); });
    const res = await request(app)
      .get('/v1/tokens/abc123')
      .set('x-pk', 'pk_test_123')
      .expect(500);
    expect(res.body.error).toMatch(/Error interno/);
  });
});

describe('TokensController (POST /v1/tokens)', () => {
  let app: express.Express;
  let useCaseMock: any;
  let getUseCaseMock: any;
  let controller: TokensController;
  beforeEach(() => {
    useCaseMock = { execute: jest.fn() };
    getUseCaseMock = { execute: jest.fn() };
    controller = new TokensController(useCaseMock, getUseCaseMock);
    app = express();
    app.use(express.json());
    app.post('/v1/tokens', (req, res) => controller.createToken(req, res));
  });
  it('devuelve 400 si el usecase retorna errores', async () => {
    useCaseMock.execute.mockResolvedValue({ errors: [{ message: 'card_number inválido' }] });
    const res = await request(app)
      .post('/v1/tokens')
      .send({ card_number: '123', cvv: '123', expiration_month: 12, expiration_year: 2026, email: 'usuario@gmail.com' })
      .expect(400);
    expect(res.body.errors[0]).toBe('card_number inválido');
  });
  it('devuelve 201 y token si el usecase es exitoso', async () => {
    useCaseMock.execute.mockResolvedValue({ token: 'tok_abc123' });
    const res = await request(app)
      .post('/v1/tokens')
      .send({ card_number: '4111111111111111', cvv: '123', expiration_month: 12, expiration_year: 2026, email: 'usuario@gmail.com' })
      .expect(201);
    expect(res.body.token).toBe('tok_abc123');
  });
  it('devuelve error 500 si ocurre excepción en createToken', async () => {
    useCaseMock.execute.mockImplementation(() => { throw new Error('DB error'); });
    const res = await request(app)
      .post('/v1/tokens')
      .send({ card_number: '4111111111111111', cvv: '123', expiration_month: 12, expiration_year: 2026, email: 'usuario@gmail.com' })
      .expect(500);
    expect(res.body.error).toMatch(/Error interno/);
  });
});
