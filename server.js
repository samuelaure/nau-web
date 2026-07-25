/* ═══════════════════════════════════════════════════════════════════════════
   9naŭ — servidor
   ───────────────────────────────────────────────────────────────────────────
   Sirve el sitio estático que genera Astro en dist/ y expone la pequeña API
   que el HTML estático no puede resolver por sí solo:

     POST /api/contact  → reenvía la consulta a Zazŭ (Telegram al admin)
     POST /api/unlock   → registra el lead, emite la cookie firmada y devuelve
                          TODOS los precios
     GET  /api/prices   → devuelve los precios si la cookie es válida

   Los precios viven aquí y sólo aquí. No se compilan al HTML ni al bundle del
   navegador, así que no hay nada que encontrar en el inspector.
   ═══════════════════════════════════════════════════════════════════════════ */

import express from 'express';
import compression from 'compression';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { priceMap } from './src/lib/resolve.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

/*
 * DIAGNÓSTICO TEMPORAL — quitar en cuanto se confirme la causa del 503.
 * ───────────────────────────────────────────────────────────────────────────
 * El hosting no expone logs de ejecución (sólo los de `npm install`), así que
 * si el arranque falla no hay forma de ver por qué. En vez de dejar que el
 * proceso muera en silencio, se atrapa cualquier error de arranque y se
 * levanta un servidor mínimo que responde con el error real — visible
 * simplemente visitando el sitio en el navegador.
 */
function startDiagnosticServer(err) {
  const details = [
    `mensaje: ${err?.message}`,
    err?.code ? `code: ${err.code}` : null,
    err?.signal ? `signal: ${err.signal}  ← si dice SIGKILL, el proceso lo mató el sistema (memoria)` : null,
    err?.status !== undefined ? `exit status: ${err.status}` : null,
    err?.stderr ? `stderr:\n${err.stderr.toString().slice(0, 4000)}` : null,
    err?.stdout ? `stdout:\n${err.stdout.toString().slice(0, 2000)}` : null,
    `stack:\n${err?.stack}`,
  ].filter(Boolean).join('\n\n');

  console.error('[startup] fatal — sirviendo diagnóstico en su lugar:\n' + details);

  http
    .createServer((_req, res) => {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('EL SERVIDOR NO PUDO ARRANCAR — diagnóstico temporal\n\n' + details);
    })
    .on('error', (listenErr) => {
      console.error('[startup] ni siquiera el servidor de diagnóstico pudo escuchar:', listenErr);
      process.exit(1);
    })
    .listen(PORT, () => {
      console.log(`[startup] servidor de diagnóstico escuchando en :${PORT}`);
    });
}

try {

const app = express();
const DIST = path.join(__dirname, 'dist');

/*
 * Auto-build si falta dist/.
 * ───────────────────────────────────────────────────────────────────────────
 * Algunos hostings (Hostinger incluido, vía Phusion Passenger) ejecutan este
 * archivo directamente y NUNCA pasan por los scripts de package.json — así
 * que no basta con que `npm start` incluya `astro build`. Este chequeo hace
 * que el propio servidor se construya a sí mismo la primera vez que arranca
 * en un entorno donde nadie corrió el build, sin importar cómo lo invoquen.
 */
if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.log('[build] dist/index.html no existe — construyendo el sitio antes de arrancar…');
  try {
    // Se invoca el .mjs real de Astro con el propio ejecutable de Node
    // (process.execPath), sin pasar por npx ni por un shell: así funciona
    // igual en Linux (Hostinger) que en Windows, sin depender de que exista
    // un `npx` o un `.cmd` resoluble en el PATH del proceso.
    const astroBin = path.join(__dirname, 'node_modules', 'astro', 'bin', 'astro.mjs');
    execFileSync(process.execPath, [astroBin, 'build'], { cwd: __dirname, stdio: 'inherit' });
    console.log('[build] listo.');
  } catch (err) {
    console.error('[build] fatal: no se pudo construir el sitio.', err.message);
    throw err;
  }
}

const PRICES = priceMap();

/* ── Configuración ───────────────────────────────────────────────────────── */

const UNLOCK_COOKIE = 'nau_pu';
const UNLOCK_DAYS = 90;

const SECRET = process.env.PRICE_UNLOCK_SECRET;
if (!SECRET && process.env.NODE_ENV === 'production') {
  console.error(
    '[fatal] PRICE_UNLOCK_SECRET no está configurado. El candado de precios sería falsificable.'
  );
  throw new Error('PRICE_UNLOCK_SECRET no configurado en producción');
}
const signingKey = SECRET || 'desarrollo-local-no-usar-en-produccion';
if (!SECRET) {
  console.warn('[aviso] PRICE_UNLOCK_SECRET sin configurar: usando clave de desarrollo.');
}

app.set('trust proxy', 1);
app.use(compression());
app.use(express.json({ limit: '32kb' }));

/* Sólo leemos una cookie propia, así que no hace falta una dependencia. */
app.use((req, _res, next) => {
  req.cookies = Object.create(null);
  const header = req.headers.cookie;
  if (header) {
    for (const part of header.split(';')) {
      const eq = part.indexOf('=');
      if (eq < 1) continue;
      const key = part.slice(0, eq).trim();
      if (!req.cookies[key]) {
        try {
          req.cookies[key] = decodeURIComponent(part.slice(eq + 1).trim());
        } catch {
          req.cookies[key] = part.slice(eq + 1).trim();
        }
      }
    }
  }
  next();
});

/* ── Cookie de desbloqueo ────────────────────────────────────────────────── */

function signToken(expMs) {
  const payload = String(expMs);
  const sig = crypto.createHmac('sha256', signingKey).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return false;

  const idx = token.lastIndexOf('.');
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);

  const expected = crypto.createHmac('sha256', signingKey).update(payload).digest('base64url');

  // Comparación en tiempo constante: sin esto, la firma es adivinable byte a byte.
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  const exp = Number(payload);
  return Number.isFinite(exp) && Date.now() < exp;
}

function issueUnlock(res) {
  const exp = Date.now() + UNLOCK_DAYS * 24 * 60 * 60 * 1000;
  res.cookie(UNLOCK_COOKIE, signToken(exp), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: UNLOCK_DAYS * 24 * 60 * 60 * 1000,
    path: '/',
  });
}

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

/**
 * Desbloqueo de precios.
 * El lead se registra y se emite la cookie. El desbloqueo es GLOBAL: se pide
 * una sola vez y quedan visibles todos los precios del sitio.
 */
app.post('/api/unlock', rateLimit({ windowMs: 60_000, max: 5 }), async (req, res) => {
  const { name, email, business, note, marketing, niche, goal, company_website } = req.body || {};

  if (company_website) return res.status(200).json({ ok: true, prices: {} }); // bot

  if (!clean(name) || !isEmail(email)) {
    return res.status(400).json({ error: 'Necesitamos tu nombre y un email válido.' });
  }

  const lead = {
    name: clean(name, 120),
    email: clean(email, 160),
    service: `Precios · ${clean(niche, 40) || 'sin-nicho'} / ${clean(goal, 40) || 'sin-objetivo'}`,
    message: [
      `Solicitud de precios desde el sitio.`,
      clean(business, 160) ? `Negocio: ${clean(business, 160)}` : null,
      clean(note, 800) ? `Busca: ${clean(note, 800)}` : null,
      `Marketing opt-in: ${marketing === true ? 'sí' : 'no'}`,
    ]
      .filter(Boolean)
      .join('\n'),
  };

  try {
    // Si el aviso falla no bloqueamos al visitante: ya cumplió su parte y
    // dejó sus datos. El lead queda en el log del servidor para recuperarlo.
    const result = await forwardToZazu(lead);
    if (!result.ok) console.warn('[unlock] lead sin entregar por Telegram:', lead);
  } catch (err) {
    console.error('[unlock] fallo al reenviar, lead conservado en log:', lead, err);
  }

  issueUnlock(res);
  return res.status(200).json({ ok: true, prices: PRICES });
});

/** Precios para quien ya desbloqueó. 401 es la respuesta normal, no un error. */
app.get('/api/prices', (req, res) => {
  if (!verifyToken(req.cookies?.[UNLOCK_COOKIE])) {
    return res.status(401).json({ error: 'locked' });
  }
  res.set('Cache-Control', 'private, no-store');
  return res.status(200).json({ prices: PRICES });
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

} catch (err) {
  startDiagnosticServer(err);
}
