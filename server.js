/* ═══════════════════════════════════════════════════════════════════════════
   9naŭ — servidor
   ───────────────────────────────────────────────────────────────────────────
   Sirve el sitio estático que genera Astro en dist/ y expone la pequeña API
   que el HTML estático no puede resolver por sí solo:

     POST /api/contact  → reenvía la consulta a Zazŭ (Telegram al admin)

   El candado de precios (POST /api/unlock, GET /api/prices) se retiró el 25
   de julio de 2026 junto con el catálogo de ofertas — no queda nada que
   proteger. Si el catálogo vuelve, esa lógica está en el historial de git.
   ═══════════════════════════════════════════════════════════════════════════ */

import express from 'express';
import compression from 'compression';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const DIST = path.join(__dirname, 'dist');

app.set('trust proxy', 1);
app.use(compression());
app.use(express.json({ limit: '32kb' }));

/* ── Limitador sencillo por IP ───────────────────────────────────────────── */

const buckets = new Map();

function rateLimit({ windowMs, max }) {
  return (req, res, next) => {
    const key = `${req.path}:${req.ip}`;
    const now = Date.now();
    const hit = buckets.get(key);

    if (!hit || now > hit.reset) {
      buckets.set(key, { count: 1, reset: now + windowMs });
      return next();
    }
    if (hit.count >= max) {
      return res.status(429).json({ error: 'Demasiadas solicitudes. Inténtalo en un rato.' });
    }
    hit.count += 1;
    next();
  };
}

// Purga periódica para que el mapa no crezca sin límite.
setInterval(() => {
  const now = Date.now();
  for (const [key, hit] of buckets) if (now > hit.reset) buckets.delete(key);
}, 10 * 60 * 1000).unref();

/* ── Reenvío a Zazŭ ──────────────────────────────────────────────────────── */

async function forwardToZazu(payload) {
  const zazuUrl = process.env.ZAZU_URL;
  const secret = process.env.NAU_WEB_WEBHOOK_SECRET;

  if (!zazuUrl || !secret) {
    console.warn('[zazu] ZAZU_URL o NAU_WEB_WEBHOOK_SECRET sin configurar; no se reenvía.');
    return { ok: false, skipped: true };
  }

  const res = await fetch(`${zazuUrl}/api/public/nau-web/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-nau-web-secret': secret },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error(`[zazu] respondió ${res.status}: ${text}`);
    return { ok: false, skipped: false };
  }
  return { ok: true };
}

const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const clean = (v, max = 500) => String(v ?? '').trim().slice(0, max);

/* ── API ─────────────────────────────────────────────────────────────────── */

/** Consulta general — mantiene la integración que ya existía. */
app.post('/api/contact', rateLimit({ windowMs: 60_000, max: 5 }), async (req, res) => {
  const { name, email, message, service, company_website } = req.body || {};

  if (company_website) return res.status(200).json({ ok: true }); // bot

  if (!clean(name) || !isEmail(email) || !clean(message)) {
    return res.status(400).json({ error: 'Faltan campos obligatorios.' });
  }

  try {
    const result = await forwardToZazu({
      name: clean(name, 120),
      email: clean(email, 160),
      service: clean(service, 120) || 'contacto',
      message: clean(message, 2000),
    });
    if (!result.ok && !result.skipped) {
      return res.status(502).json({ error: 'No pudimos entregar el mensaje.' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[contact] fallo:', err);
    return res.status(500).json({ error: 'Error interno.' });
  }
});

/* ── Estáticos ───────────────────────────────────────────────────────────── */

// Los assets con hash en el nombre pueden cachearse para siempre.
app.use(
  '/_astro',
  express.static(path.join(DIST, '_astro'), {
    immutable: true,
    maxAge: '1y',
  })
);

app.use(
  express.static(DIST, {
    extensions: ['html'],
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    },
  })
);

// 404: el sitio es estático, cualquier ruta desconocida vuelve a la portada.
app.use((_req, res) => {
  res.status(404).sendFile(path.join(DIST, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  9naŭ — http://localhost:${PORT}\n`);
});
