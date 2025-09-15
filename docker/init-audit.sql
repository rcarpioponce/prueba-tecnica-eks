CREATE TABLE IF NOT EXISTS token_audit (
  id BIGSERIAL PRIMARY KEY,
  event_type VARCHAR(16) NOT NULL,       -- 'created' | 'read'
  token CHAR(16) NOT NULL,
  pk VARCHAR(64) NOT NULL,
  ip INET NULL,
  at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS ix_token_audit_token ON token_audit(token);
CREATE INDEX IF NOT EXISTS ix_token_audit_pk ON token_audit(pk);
CREATE INDEX IF NOT EXISTS ix_token_audit_at ON token_audit(at);