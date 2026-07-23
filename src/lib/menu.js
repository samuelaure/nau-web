/* ═══════════════════════════════════════════════════════════════════════════
   Menú del header — plantilla ÚNICA (servidor y navegador)
   ───────────────────────────────────────────────────────────────────────────
   El menú es propio de cada nicho. La primera entrada es un desplegable
   «Servicios» que lista las ofertas del nicho; el resto son enlaces simples
   definidos en `niche.menu` (Cómo trabajamos, Preguntas…).

   Igual que cards.js, este módulo genera el markup tanto en build (Header.astro
   vía set:html) como en el navegador (qualifier.js al resolver). Una sola
   plantilla ⇒ el menú servido y el pintado tras responder son idénticos.

   Sin dependencias del catálogo con precios: en el navegador opera sobre el
   catálogo público inyectado en la página.
   ═══════════════════════════════════════════════════════════════════════════ */

import { icon } from './icons.js';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Devuelve los <li> del menú para un nicho.
 * @param {object} niche  objeto de catálogo (con `offers` y `menu`)
 */
export function headerMenuHTML(niche) {
  if (!niche) return '';

  const offers = niche.offers || [];

  const offerLinks = offers
    .map(
      (o) => `
        <a class="hdr__drop-link" href="#oferta-${esc(o.id)}" role="menuitem">
          <span class="hdr__drop-icon">${icon(o.icon, 16)}</span>
          <span>${esc(o.name)}</span>
        </a>`
    )
    .join('');

  const dropdown = `
    <li class="hdr__item hdr__item--drop" data-dropdown>
      <button
        type="button"
        class="hdr__link hdr__droptoggle"
        data-dropdown-toggle
        aria-expanded="false"
        aria-haspopup="true"
      >
        Servicios
        <span class="hdr__caret" aria-hidden="true">${icon('chevron', 14)}</span>
      </button>
      <div class="hdr__drop" data-dropdown-panel role="menu">
        <a class="hdr__drop-link hdr__drop-link--all" href="#ofertas" role="menuitem">
          Todas las ofertas
        </a>
        ${offerLinks}
      </div>
    </li>`;

  const simple = (niche.menu || [])
    .map(
      (i) =>
        `<li class="hdr__item"><a class="hdr__link" href="${esc(i.href)}">${esc(i.label)}</a></li>`
    )
    .join('');

  return dropdown + simple;
}
