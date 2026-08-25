/* ═══════════════════════════════════════════════════════════════════════════
   naŭ — servidor
   ───────────────────────────────────────────────────────────────────────────
   Sirve el sitio estático que genera Astro en dist/ y expone la pequeña API
   que el HTML estático no puede resolver por sí solo:

     POST /api/contact          → reenvía la consulta a Zazŭ (Telegram al admin)
     GET  /api/connect/check    → disponibilidad de un código de referido
     POST /api/connect/register → alta de un referidor (naŭ Connect)
     GET  /:code, /:code/:svc   → resuelve un enlace de referido y redirige

   naŭ Connect vive en un servicio aparte, con su propia base de datos, en
   el VPS de Hetzner (ver connect-service/ y
   docs/TEMP-Instrucciones-Dev-Connect.md) — este servidor sólo le habla por
   HTTP con un secreto compartido, igual que ya hace con Zazŭ.

   El candado de precios (POST /api/unlock, GET /api/prices) se retiró el 25
   de julio de 2026 junto con el catálogo de ofertas — no queda nada que
   proteger. Si el catálogo vuelve, esa lógica está en el historial de git.
   ═══════════════════════════════════════════════════════════════════════════ */

import express from 'express';
import compression from 'compression';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { services, brand } from './src/data/site.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const DIST = path.join(__dirname, 'dist');
const brandDomain = brand.domain;

app.set('trust proxy', 1);

// www.DOMINIO nunca es el host canónico: redirige a DOMINIO conservando la
// ruta y la query string (ej. www.9nau.com/profesional → 9nau.com/profesional).
app.use((req, res, next) => {
  if (req.hostname === `www.${brandDomain}`) {
    return res.redirect(301, `https://${brandDomain}${req.originalUrl}`);
  }
  next();
});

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

async function forwardToZazu({ message, meta }) {
  const zazuUrl = process.env.ZAZU_URL;
  const clientId = process.env.ZAZU_CLIENT_ID;
  const clientSecret = process.env.ZAZU_CLIENT_SECRET;

  if (!zazuUrl || !clientId || !clientSecret) {
    console.warn('[zazu] ZAZU_URL, ZAZU_CLIENT_ID o ZAZU_CLIENT_SECRET sin configurar; no se reenvía.');
    return { ok: false, skipped: true };
  }

  const res = await fetch(`${zazuUrl}/api/public/notify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-client-id': clientId,
      'x-client-secret': clientSecret,
    },
    body: JSON.stringify({ message, meta }),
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
  const { name, email, message, service, company_website, referralCode } = req.body || {};

  if (company_website) return res.status(200).json({ ok: true }); // bot

  if (!clean(name) || !isEmail(email) || !clean(message)) {
    return res.status(400).json({ error: 'Faltan campos obligatorios.' });
  }

  try {
    const result = await forwardToZazu({
      message: clean(message, 2000),
      meta: {
        Nombre: clean(name, 120),
        Email: clean(email, 160),
        Servicio: clean(service, 120) || 'contacto',
        // Atribución de naŭ Connect, si el visitante llegó por un enlace de
        // referido vigente (ver /:code más abajo y store.js en el cliente).
        ...(clean(referralCode, 40) ? { Referido: clean(referralCode, 40) } : {}),
      },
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

/* ── naŭ Connect ────────────────────────────────────────────────────────── */

// Nunca disponibles como código de referido: coinciden con rutas reales del
// sitio. Mantener en sincronía con las páginas de src/pages/ (ver
// docs/TEMP-Instrucciones-Dev-Connect.md, sección 1, punto 4).
const RESERVED_CODES = new Set([
  'legal', 'contacto', 'connect', 'consulta', 'web', 'automatizacion',
  'seo-local', 'migracion-de-plataforma', 'redes', 'mantenimiento',
  'consultas', 'whitelabel', 'profesional', 'local',
]);

// Slugs de servicio válidos como segundo nivel de un enlace de referido
// (9nau.com/CODIGO/servicio) — mismo listado que alimenta el menú de
// Servicios (ver src/data/site.js → services), sin el slash inicial.
const REFERRAL_SERVICE_SLUGS = new Set([
  'consulta', 'automatizacion', 'web', 'seo-local', 'migracion-de-plataforma',
  'redes', 'mantenimiento', 'consultas', 'whitelabel',
]);

const CODE_RE = /^[a-z0-9]{3,30}$/;

async function callConnectService(path, { method = 'GET', body } = {}) {
  const base = process.env.CONNECT_SERVICE_URL;
  const secret = process.env.CONNECT_SERVICE_SECRET;
  if (!base || !secret) {
    console.warn('[connect] CONNECT_SERVICE_URL o CONNECT_SERVICE_SECRET sin configurar.');
    return { ok: false, skipped: true, status: 503, data: null };
  }

  const res = await fetch(`${base}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', 'x-connect-secret': secret },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, skipped: false, status: res.status, data };
}

async function sendReferralEmail({ to, firstName, code, links }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('[connect] RESEND_API_KEY sin configurar; no se envía el email.');
    return false;
  }

  const linksHtml = links
    .map((l) => `<li><a href="${l.href}">${l.href}</a>${
      l.moreInfoHref ? ` (<a href="${l.moreInfoHref}">Más información</a>)` : ''
    }</li>`)
    .join('');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || 'naŭ <connect@9nau.com>',
      to,
      subject: 'Tus enlaces de referido de naŭ Connect',
      html: `
        <p>Hola ${firstName},</p>
        <p>Tu código es <strong>${code}</strong>. Ganas comisión por cada proyecto
        que cierres a través de tus enlaces:</p>
        <ul>${linksHtml}</ul>
        <p>Un saludo, naŭ</p>
      `,
    }),
  });

  if (!res.ok) {
    console.error('[connect] Resend respondió', res.status, await res.text().catch(() => ''));
    return false;
  }
  return true;
}

// Servicios con página propia para referidores (src/pages/connect/*.astro,
// ver docs/TEMP-Instrucciones-Dev-Connect-Expansion.md). No incluye
// Consultoría IA ni White-label — quedan fuera del portafolio de Connect.
const CONNECT_INFO_SLUGS = new Set([
  'automatizacion', 'web', 'seo-local', 'migracion-de-plataforma',
  'redes', 'mantenimiento', 'consultas',
]);

function referralLinks(code) {
  const base = `https://${brandDomain}/${code}`;
  return [
    { label: 'Enlace general', href: base },
    ...services.map((s) => {
      const slug = s.href.slice(1);
      return {
        label: s.label,
        href: `${base}${s.href}`,
        moreInfoHref: CONNECT_INFO_SLUGS.has(slug) ? `https://${brandDomain}/connect/${slug}` : null,
      };
    }),
  ];
}

/** Disponibilidad de un código mientras se escribe el formulario de /connect. */
app.get('/api/connect/check', rateLimit({ windowMs: 60_000, max: 30 }), async (req, res) => {
  const code = clean(req.query.code, 40).toLowerCase();

  if (!CODE_RE.test(code)) return res.json({ available: false, reason: 'invalid_format' });
  if (RESERVED_CODES.has(code)) return res.json({ available: false, reason: 'reserved' });

  const result = await callConnectService(`/codes/${encodeURIComponent(code)}/availability`);
  if (result.skipped) return res.status(503).json({ available: false, reason: 'unavailable' });
  return res.status(result.status).json(result.data || { available: false });
});

/** Alta de un nuevo referidor. */
app.post('/api/connect/register', rateLimit({ windowMs: 60_000, max: 5 }), async (req, res) => {
  const { firstName, lastName, email, whatsapp, code, company_website } = req.body || {};

  if (company_website) return res.status(200).json({ ok: true }); // bot

  const codeClean = clean(code, 40).toLowerCase();

  if (!clean(firstName) || !clean(lastName) || !isEmail(email) || !clean(whatsapp)) {
    return res.status(400).json({ error: 'Faltan campos obligatorios.' });
  }
  if (!CODE_RE.test(codeClean)) {
    return res.status(400).json({ error: 'Código inválido.' });
  }
  if (RESERVED_CODES.has(codeClean)) {
    return res.status(409).json({ error: 'code_taken' });
  }

  try {
    const result = await callConnectService('/referrals', {
      method: 'POST',
      body: {
        firstName: clean(firstName, 80),
        lastName: clean(lastName, 80),
        email: clean(email, 160),
        whatsapp: clean(whatsapp, 40),
        code: codeClean,
      },
    });

    if (result.skipped) return res.status(503).json({ error: 'No pudimos completar el registro.' });
    if (!result.ok) return res.status(result.status).json(result.data || { error: 'register_failed' });

    const links = referralLinks(codeClean);

    const [emailSent] = await Promise.all([
      sendReferralEmail({ to: clean(email, 160), firstName: clean(firstName, 80), code: codeClean, links }),
      forwardToZazu({
        name: `${clean(firstName, 80)} ${clean(lastName, 80)}`,
        email: clean(email, 160),
        service: 'connect',
        message: `[Connect] Nuevo registro — código: ${codeClean} · WhatsApp: ${clean(whatsapp, 40)}`,
      }).catch((err) => console.error('[connect] fallo al avisar a Zazŭ:', err)),
    ]);

    return res.status(201).json({ ok: true, code: codeClean, links, emailSent });
  } catch (err) {
    console.error('[connect] fallo al registrar:', err);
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

/* ── Enlaces de referido ─────────────────────────────────────────────────
   Sólo llegan aquí las rutas de 1 o 2 segmentos que no coinciden con
   ningún archivo/página real (el middleware estático de arriba ya las
   habría servido). Si el código no existe, sigue como cualquier URL
   desconocida — sin atribución, sin error visible. */

function referralRedirectPage(code, target) {
  return `<!doctype html><html><head><meta charset="utf-8"><title>naŭ</title></head><body><script>
    try { localStorage.setItem('nau.ref', JSON.stringify({ code: ${JSON.stringify(code)}, ts: Date.now() })); } catch (e) {}
    location.replace(${JSON.stringify(target)});
  </script></body></html>`;
}

/* ── Rutas de campaña ────────────────────────────────────────────────────
   Excepciones para material de marketing con un enlace propio: sirven el
   HTML de una página real ya existente (una sola fuente de contenido, la
   de esa página) bajo otra URL, sin redirigir, con la atribución de un
   referido ya inyectada. Para agregar otra: un objeto más en este arreglo. */
const CAMPAIGN_ROUTES = [
  { path: '/profesional', code: 'elprofe', page: 'consultas' },
];

for (const { path: routePath, code, page } of CAMPAIGN_ROUTES) {
  let cachedHtml = null;
  app.get(routePath, async (_req, res) => {
    if (cachedHtml === null) {
      cachedHtml = readFileSync(path.join(DIST, page, 'index.html'), 'utf8');
    }

    const result = await callConnectService(`/codes/${encodeURIComponent(code)}`).catch(() => null);
    if (!result?.ok || !result.data?.exists) return res.type('html').send(cachedHtml);

    const inject = `<script>try{localStorage.setItem('nau.ref',JSON.stringify({code:${JSON.stringify(code)},ts:Date.now()}));}catch(e){}</script>`;
    res.type('html').send(cachedHtml.replace('</head>', `${inject}</head>`));
  });
}

app.get('/:code([a-z0-9]{3,30})', async (req, res, next) => {
  const code = req.params.code.toLowerCase();
  if (RESERVED_CODES.has(code)) return next();

  const result = await callConnectService(`/codes/${encodeURIComponent(code)}`).catch(() => null);
  if (!result?.ok || !result.data?.exists) return next();

  res.type('html').send(referralRedirectPage(code, '/'));
});

app.get('/:code([a-z0-9]{3,30})/:service([a-z-]{2,40})', async (req, res, next) => {
  const code = req.params.code.toLowerCase();
  const service = req.params.service.toLowerCase();
  if (RESERVED_CODES.has(code)) return next();

  const result = await callConnectService(`/codes/${encodeURIComponent(code)}`).catch(() => null);
  if (!result?.ok || !result.data?.exists) return next();

  const target = REFERRAL_SERVICE_SLUGS.has(service) ? `/${service}` : '/';
  res.type('html').send(referralRedirectPage(code, target));
});

// 404: el sitio es estático, cualquier ruta desconocida vuelve a la portada.
app.use((_req, res) => {
  res.status(404).sendFile(path.join(DIST, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  naŭ — http://localhost:${PORT}\n`);
});
