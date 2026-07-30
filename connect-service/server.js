/* ═══════════════════════════════════════════════════════════════════════════
   9naŭ Connect — API de registro y resolución de códigos de referido
   ───────────────────────────────────────────────────────────────────────────
   Servicio separado de Zazŭ (que sólo es el canal de aviso por Telegram) y de
   nau-web (que corre en Hostinger y no puede tener una base de datos propia
   persistente). Vive en el mismo VPS de Hetzner que el resto de servicios de
   9naŭ, con su propia base Postgres, siguiendo el mismo patrón docker-compose
   que ya usan zazu, api, flownau, etc.

   Sólo nau-web le habla a este servicio (server-to-server, con un secreto
   compartido) — no hay UI aquí ni acceso público sin autenticar más allá de
   /health. Ver docs/TEMP-Instrucciones-Dev-Connect.md en el repo nau-web.
   ═══════════════════════════════════════════════════════════════════════════ */
import express from 'express';
import crypto from 'node:crypto';
import { pool, migrate } from './db.js';

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET = process.env.CONNECT_SERVICE_SECRET || '';

app.use(express.json({ limit: '16kb' }));

/* ── Autenticación por secreto compartido ─────────────────────────────────── */

function timingSafeEqual(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function requireSecret(req, res, next) {
  const got = req.get('x-connect-secret') || '';
  if (!SECRET || !got || !timingSafeEqual(got, SECRET)) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  next();
}

/* ── Validación ────────────────────────────────────────────────────────────
   El slug ya llega sugerido/editado desde nau-web (minúsculas, sin espacios
   ni tildes), pero se revalida aquí como última línea de defensa: nunca
   confiar en que el cliente mandó lo que la UI sugería. */
const CODE_RE = /^[a-z0-9]{3,30}$/;
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const clean = (v, max = 200) => String(v ?? '').trim().slice(0, max);

/* ── Rutas ─────────────────────────────────────────────────────────────────── */

app.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true });
  } catch {
    res.status(503).json({ ok: false });
  }
});

/** Disponibilidad de un código mientras se escribe el formulario. */
app.get('/codes/:code/availability', requireSecret, async (req, res) => {
  const code = clean(req.params.code, 40).toLowerCase();
  if (!CODE_RE.test(code)) return res.json({ available: false, reason: 'invalid_format' });

  const { rowCount } = await pool.query(
    'SELECT 1 FROM referrals WHERE lower(code) = $1',
    [code]
  );
  res.json({ available: rowCount === 0 });
});

/** Resolución de un código para el redirect público /CODIGO(/servicio). */
app.get('/codes/:code', requireSecret, async (req, res) => {
  const code = clean(req.params.code, 40).toLowerCase();
  const { rows } = await pool.query(
    'SELECT code, commission, verified FROM referrals WHERE lower(code) = $1',
    [code]
  );
  if (!rows.length) return res.json({ exists: false });
  res.json({ exists: true, ...rows[0] });
});

/** Alta de un nuevo referidor. */
app.post('/referrals', requireSecret, async (req, res) => {
  const { firstName, lastName, email, whatsapp, code } = req.body || {};

  const first_name = clean(firstName, 80);
  const last_name = clean(lastName, 80);
  const emailClean = clean(email, 160);
  const whatsappClean = clean(whatsapp, 40);
  const codeClean = clean(code, 40).toLowerCase();

  if (!first_name || !last_name || !isEmail(emailClean) || !whatsappClean) {
    return res.status(400).json({ error: 'missing_fields' });
  }
  if (!CODE_RE.test(codeClean)) {
    return res.status(400).json({ error: 'invalid_code' });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO referrals (first_name, last_name, email, whatsapp, code)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, first_name, last_name, email, whatsapp, code, commission, verified, created_at`,
      [first_name, last_name, emailClean, whatsappClean, codeClean]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      // unique_violation — otro registro tomó el código entre el chequeo y el envío.
      return res.status(409).json({ error: 'code_taken' });
    }
    console.error('[connect] error al registrar:', err);
    res.status(500).json({ error: 'internal_error' });
  }
});

migrate()
  .then(() => {
    app.listen(PORT, () => console.log(`\n  9naŭ Connect — puerto ${PORT}\n`));
  })
  .catch((err) => {
    console.error('[connect] fallo al migrar la base de datos:', err);
    process.exit(1);
  });
