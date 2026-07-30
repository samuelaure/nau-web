/* ═══════════════════════════════════════════════════════════════════════════
   Estado del visitante — nicho + objetivo
   ───────────────────────────────────────────────────────────────────────────
   Almacenamiento FUNCIONAL, no analítico: recuerda la elección que el propio
   usuario hizo para poder entregarle el sitio que pidió. Bajo el RGPD entra
   en la excepción de «estrictamente necesario», así que no depende del
   banner de cookies. Va declarado en /legal/cookies.

   La lectura es deliberadamente paranoica: cualquier estado corrupto, caducado
   o de un esquema viejo se trata como «sin responder» y se borra. Nunca lanza.
   ═══════════════════════════════════════════════════════════════════════════ */

import { SCHEMA_VERSION, STATE_TTL_DAYS } from '../data/site.js';

export const KEY = 'nau.sel';
export const TTL_MS = STATE_TTL_DAYS * 24 * 60 * 60 * 1000;

/** @returns {{niche:string, goal:string, ts:number}|null} */
export function readState() {
  let raw;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return null; // modo privado o almacenamiento bloqueado
  }
  if (!raw) return null;

  let s;
  try {
    s = JSON.parse(raw);
  } catch {
    clearState();
    return null;
  }

  const valid =
    s &&
    typeof s === 'object' &&
    s.v === SCHEMA_VERSION &&
    typeof s.n === 'string' &&
    typeof s.g === 'string' &&
    typeof s.ts === 'number' &&
    Date.now() - s.ts < TTL_MS;

  if (!valid) {
    clearState();
    return null;
  }
  return { niche: s.n, goal: s.g, ts: s.ts };
}

export function writeState(niche, goal) {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ v: SCHEMA_VERSION, n: niche, g: goal, ts: Date.now() })
    );
  } catch {
    /* sin almacenamiento: la sesión sigue funcionando, sólo no persiste */
  }
}

export function clearState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
}

/* ═══════════════════════════════════════════════════════════════════════════
   Código de referido — 9naŭ Connect
   ───────────────────────────────────────────────────────────────────────────
   Misma idea que el estado de arriba (funcional, no analítico, 30 días de
   TTL), pero en su propia clave: no es la misma cosa que la selección de
   nicho+objetivo y no debe pisarla. Lo escribe el redirect servidor de
   /CODIGO(/servicio) (ver server.js) y lo lee cualquier conversión que deba
   atribuirse (contacto, analítica) mientras el código siga vigente.
   ═══════════════════════════════════════════════════════════════════════════ */

export const REF_KEY = 'nau.ref';
const REF_TTL_MS = 30 * 24 * 60 * 60 * 1000;

/** @returns {string|null} */
export function readReferral() {
  let raw;
  try {
    raw = localStorage.getItem(REF_KEY);
  } catch {
    return null;
  }
  if (!raw) return null;

  let r;
  try {
    r = JSON.parse(raw);
  } catch {
    return null;
  }

  const valid =
    r && typeof r === 'object' && typeof r.code === 'string' && typeof r.ts === 'number' &&
    Date.now() - r.ts < REF_TTL_MS;

  return valid ? r.code : null;
}
