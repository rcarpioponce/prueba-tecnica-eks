export interface AuditEvent {
  event_type: string;
  token: string;
  pk: string;
  ip: string;
  at?: Date;
}
