/* ═══════════════════════════════════════════════════════════════════════════
   Algoritmo de ordenamiento — SIN dependencias
   ───────────────────────────────────────────────────────────────────────────
   Deliberadamente no importa catalog.js. El navegador usa este módulo sobre
   el catálogo público (sin precios) que se inyecta en la página; si importara
   el catálogo real, el bundle del cliente acabaría conteniendo los precios y
   el candado del servidor no serviría de nada.
   ═══════════════════════════════════════════════════════════════════════════ */

export const SYNTHETIC_GOAL_ID = 'catalogo';

export function findNiche(catalog, nicheId) {
  return (catalog || []).find((n) => n.id === nicheId) || null;
}

export function findGoal(niche, goalId) {
  if (!niche) return null;
  return (niche.goals || []).find((g) => g.id === goalId) || null;
}

/**
 * Ordena las ofertas de un nicho según el objetivo elegido.
 *
 * `order` sólo declara prioridad. Las ofertas del nicho que el objetivo no
 * mencione se añaden al final en el orden del catálogo — así una tabla de
 * ordenamientos incompleta nunca hace desaparecer una oferta.
 */
export function resolveOffers(niche, goalId) {
  if (!niche) return [];

  const byId = new Map(niche.offers.map((o) => [o.id, o]));
  const explicit = (niche.order && niche.order[goalId]) || [];
  const ordered = [];
  const seen = new Set();

  for (const id of explicit) {
    const offer = byId.get(id);
    if (offer && !seen.has(id)) {
      ordered.push(offer);
      seen.add(id);
    }
  }
  for (const offer of niche.offers) {
    if (!seen.has(offer.id)) ordered.push(offer);
  }

  return ordered.map((offer, i) => ({
    ...offer,
    role: i === 0 ? 'primary' : 'secondary',
    rank: i + 1,
  }));
}

export function comboPath(nicheId, goalId) {
  if (goalId === SYNTHETIC_GOAL_ID) return '/ofertas/';
  return `/${nicheId}/${goalId}/`;
}
