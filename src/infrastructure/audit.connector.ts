import { PostgresAuditRepository } from '../infrastructure/postgres.audit.repository';
import { AuditEvent } from '../domain/entities/audit-event.entity';
import { getPostgresConfig } from '../domain/config/postgres.config';

export const auditRepository = new PostgresAuditRepository(getPostgresConfig());

export async function registerAuditEvent(event: AuditEvent) {
  try {
    await auditRepository.registerEvent(event);
  } catch (err) {
    console.error('Audit log error:', err);
  }
}
