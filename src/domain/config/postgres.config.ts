export interface PostgresConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

export function getPostgresConfig(): PostgresConfig {
  return {
    host: process.env.PG_HOST || 'localhost',
    port: +(process.env.PG_PORT || 5432),
    user: process.env.PG_USER || 'token_user',
    password: process.env.PG_PASSWORD || '',
    database: process.env.PG_DB || 'token_audit',
  };
}
