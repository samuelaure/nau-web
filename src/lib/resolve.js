/* ═══════════════════════════════════════════════════════════════════════════
   Resolución en tiempo de build (Astro)
   ───────────────────────────────────────────────────────────────────────────
   Envuelve el algoritmo puro de order.js con el catálogo real. Este módulo SÍ
   conoce los precios, así que sólo debe importarse desde componentes .astro
   y desde server.js — nunca desde un script del navegador.
   ═══════════════════════════════════════════════════════════════════════════ */

import { niches, SYNTHETIC_GOAL } from '../data/catalog.js';
import { findNiche, findGoal, resolveOffers as order, comboPath } from './order.js';

export { SYNTHETIC_GOAL, comboPath };

export function getNiche(nicheId) {
  return findNiche(niches, nicheId);
}

export function getGoal(niche, goalId) {
  if (goalId === SYNTHETIC_GOAL.id) return SYNTHETIC_GOAL;
  return findGoal(niche, goalId);
}

export function resolveOffers(niche, goalId) {
  return order(niche, goalId);
}

/** ¿La pareja nicho+objetivo existe en el catálogo? */
export function isValidCombo(nicheId, goalId) {
  const niche = getNiche(nicheId);
  if (!niche) return false;
  if (goalId === SYNTHETIC_GOAL.id) return nicheId === 'general';
  return niche.goals.some((g) => g.id === goalId);
}

/** Las 12 combinaciones reales, para getStaticPaths(). */
export function allCombos() {
  const out = [];
  for (const niche of niches) {
    for (const goal of niche.goals) out.push({ niche, goal });
  }
  return out;
}

/**
 * Catálogo sin precios, para inyectar en el HTML.
 * Los precios sólo salen del servidor tras desbloquear, así que no pueden
 * leerse desde el inspector del navegador.
 */
export function publicCatalog() {
  return niches.map((niche) => ({
    id: niche.id,
    label: niche.label,
    option: niche.option,
    hint: niche.hint,
    icon: niche.icon,
    goals: niche.goals,
    order: niche.order,
    menu: niche.menu,
    offers: niche.offers.map(({ price, ...rest }) => rest),
  }));
}

/** Mapa "niche:offerId" → precio. Sólo para el servidor. */
export function priceMap() {
  const map = {};
  for (const niche of niches) {
    for (const offer of niche.offers) {
      map[`${niche.id}:${offer.id}`] = { name: offer.name, ...offer.price };
    }
  }
  return map;
}
