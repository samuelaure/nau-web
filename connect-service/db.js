/* Conexión a Postgres + migración mínima al arrancar. Un solo pool, una sola
   tabla — este servicio no necesita más que eso en su alcance actual (ver
   docs/TEMP-Instrucciones-Dev-Connect.md en nau-web, sección 6). */
import pg from 'pg';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS referrals (
      id BIGSERIAL PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      code TEXT NOT NULL UNIQUE,
      commission NUMERIC(6,4) NOT NULL DEFAULT 0.1667,
      verified BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);
  // Unicidad case-insensitive: "AlexRivera" y "alexrivera" son el mismo código.
  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS referrals_code_lower_idx
      ON referrals (lower(code));
  `);
}
