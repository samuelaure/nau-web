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
