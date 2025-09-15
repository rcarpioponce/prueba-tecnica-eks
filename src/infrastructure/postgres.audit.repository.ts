import { Pool } from 'pg';
import { AuditEvent } from '../domain/entities/audit-event.entity';
import { getPostgresConfig, PostgresConfig } from '../domain/config/postgres.config';

export class PostgresAuditRepository {
  private pool: Pool;

  constructor(config?: PostgresConfig) {
    const cfg = config || getPostgresConfig();
    try {
      this.pool = new Pool({
        host: cfg.host,
        port: cfg.port,
        user: cfg.user,
        password: cfg.password,
        database: cfg.database,
        ssl: { rejectUnauthorized: false }
      });
      console.log('Conexión a PostgreSQL establecida:', cfg.host, cfg.database);
    } catch (err) {
      console.error('Error al conectar a PostgreSQL:', err);
      throw err;
    }
  }

  async registerEvent(event: AuditEvent): Promise<void> {
    console.log('Intentando registrar evento audit en PostgreSQL:', event);
    try {
      const result = await this.pool.query(
        `INSERT INTO token_audit (event_type, token, pk, ip, at) VALUES ($1, $2, $3, $4, $5)`,
        [event.event_type, event.token, event.pk, event.ip, event.at || new Date()]
      );
      console.log('Resultado del insert audit:', result);
      console.log('Evento audit registrado en PostgreSQL:', event);
    } catch (err) {
      console.error('Error al registrar evento audit en PostgreSQL:', err);
      throw err;
    }
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}
