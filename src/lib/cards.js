/* ═══════════════════════════════════════════════════════════════════════════
   Plantilla de tarjetas de oferta — FUENTE ÚNICA
   ───────────────────────────────────────────────────────────────────────────
   El mismo módulo genera el HTML en dos momentos:
     · En build, desde el componente Astro de las 12 páginas pre-generadas.
     · En el navegador, cuando el visitante responde el formulario en «/».
   Una sola plantilla ⇒ el contenido servido a Google y el que ve el usuario
   tras responder son idénticos byte a byte. Nunca se desincronizan.

   Ninguna variante imprime el precio: el hueco queda con un botón de
   desbloqueo que sólo se rellena tras la respuesta de /api/prices.
   ═══════════════════════════════════════════════════════════════════════════ */

import { icon } from './icons.js';

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Hueco del precio: candado hasta que el visitante deja sus datos. */
function priceSlot(nicheId, offer, variant) {
  const key = `${nicheId}:${offer.id}`;
  return `
    <div class="price price--${variant}" data-price data-price-key="${esc(key)}">
      <button type="button" class="price__lock" data-price-unlock
              aria-label="Ver el precio de ${esc(offer.name)}">
        <span class="price__lock-icon">${icon('lock', 15)}</span>
        <span class="price__lock-label">Ver precio</span>
      </button>
      <div class="price__value" data-price-value hidden></div>
    </div>`;
}

/** Tarjeta destacada — la oferta principal del objetivo elegido. */
export function primaryCardHTML(nicheId, offer, labels = {}) {
  const badge = labels.primaryBadge || 'Empieza por aquí';
  const includes = (offer.includes || [])
    .map(
      (item) =>
        `<li class="offer-primary__item">${icon('check', 15)}<span>${esc(item)}</span></li>`
    )
    .join('');

  return `
<article class="offer-primary" id="oferta-${esc(offer.id)}" data-offer="${esc(offer.id)}" data-role="primary">
  <div class="offer-primary__aside">
    <span class="offer-primary__badge">${esc(badge)}</span>
    <span class="offer-primary__icon">${icon(offer.icon, 26)}</span>
    <h3 class="offer-primary__name">${esc(offer.name)}</h3>
    <p class="offer-primary__tagline">${esc(offer.tagline)}</p>
    ${priceSlot(nicheId, offer, 'primary')}
  </div>

  <div class="offer-primary__main">
    <h4 class="offer-primary__headline">${esc(offer.primary?.headline || '')}</h4>
    <p class="offer-primary__body">${esc(offer.primary?.body || '')}</p>
    ${includes ? `<ul class="offer-primary__list">${includes}</ul>` : ''}
    <a class="offer-primary__cta btn" href="${esc(labels.bookingLink || '/contacto')}"
       data-booking data-cta="oferta-principal:${esc(offer.id)}">
      ${esc(labels.primaryCta || 'Reservar una llamada')} ${icon('arrow', 16)}
    </a>
  </div>
</article>`;
}

/** Tarjeta compacta — la misma oferta cuando va en posición secundaria. */
export function secondaryCardHTML(nicheId, offer, labels = {}) {
  return `
<article class="offer-card" id="oferta-${esc(offer.id)}" data-offer="${esc(offer.id)}" data-role="secondary">
  <header class="offer-card__head">
    <span class="offer-card__icon">${icon(offer.icon, 20)}</span>
    <span class="offer-card__rank">${String(offer.rank).padStart(2, '0')}</span>
  </header>
  <h3 class="offer-card__name">${esc(offer.name)}</h3>
  <p class="offer-card__body">${esc(offer.secondary?.body || offer.tagline || '')}</p>
  <footer class="offer-card__foot">
    ${priceSlot(nicheId, offer, 'secondary')}
    <a class="offer-card__link" href="${esc(labels.bookingLink || '/contacto')}"
       data-booking data-cta="oferta-secundaria:${esc(offer.id)}">
      ${esc(labels.secondaryCta || 'Reservar')} ${icon('arrow', 14)}
    </a>
  </footer>
</article>`;
}

/**
 * Bloque completo de ofertas: la principal arriba, las secundarias en rejilla.
 * @param {string} nicheId
 * @param {Array}  offers   salida de resolveOffers()
 * @param {object} labels   textos de src/data/site.js → offersSection
 */
export function offerGridHTML(nicheId, offers, labels = {}) {
  if (!offers.length) return '';

  const [primary, ...secondary] = offers;
  const secondaryTitle = labels.secondaryTitle || 'Y después, según cómo avance';

  return `
${primaryCardHTML(nicheId, primary, labels)}
${
  secondary.length
    ? `<div class="offer-rest">
         <h3 class="offer-rest__title">
           <span>${esc(secondaryTitle)}</span>
           <span class="offer-rest__rule" aria-hidden="true"></span>
         </h3>
         <div class="offer-rest__grid">
           ${secondary.map((o) => secondaryCardHTML(nicheId, o, labels)).join('')}
         </div>
       </div>`
    : ''
}`;
}
