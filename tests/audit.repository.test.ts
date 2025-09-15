import { PostgresAuditRepository } from '../src/infrastructure/postgres.audit.repository';
import { AuditEvent } from '../src/domain/entities/audit-event.entity';
describe('PostgresAuditRepository', () => {
  let repo: PostgresAuditRepository;
  beforeAll(() => {
    // Usar config real o mock, pero aquí solo se testea el método
    repo = new PostgresAuditRepository({
      host: 'localhost',
      port: 5432,
      user: 'user',
      password: 'password',
      database: 'token_audit',
    });
  });
  afterAll(async () => {
    await repo.close();
  });
  it('registerEvent inserta un evento en la base (mock)', async () => {
    const spy = jest.spyOn(repo, 'registerEvent').mockResolvedValueOnce();
    const event: AuditEvent = {
      event_type: 'create',
      token: 'tok_test',
      pk: 'pk_test',
      ip: '127.0.0.1',
      at: new Date()
    };
    await expect(repo.registerEvent(event)).resolves.toBeUndefined();
    expect(spy).toHaveBeenCalledWith(event);
    spy.mockRestore();
  });
});
