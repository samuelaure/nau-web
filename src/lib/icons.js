/* Iconos de línea, inline. Sin peticiones externas, sin librería. */

const P = {
  person:
    '<circle cx="12" cy="7.5" r="3.6"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  storefront:
    '<path d="M4 9.5V20h16V9.5"/><path d="M2.8 9.5 4.4 4h15.2l1.6 5.5a3 3 0 0 1-5.9.9 3 3 0 0 1-5.9 0 3 3 0 0 1-5.9-.9Z"/><path d="M10 20v-5h4v5"/>',
  tools:
    '<path d="M14.5 6.5a3.5 3.5 0 0 0 4.6 4.6L21 13l-8 8-2-2 1.9-1.9a3.5 3.5 0 0 0-4.6-4.6L6.4 10.4l8-8Z"/><path d="m5 19 3-3"/>',
  grid:
    '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
  video:
    '<rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="m15.5 12 6-3.5v11l-6-3.5"/>',
  compass:
    '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5.2-5.2 2 2-5.2Z"/>',
  flow:
    '<rect x="2.5" y="3.5" width="7" height="5" rx="1"/><rect x="14.5" y="15.5" width="7" height="5" rx="1"/><path d="M6 8.5v5a4 4 0 0 0 4 4h4.5"/><path d="M12.5 15.5 15 18l-2.5 2.5"/>',
  shield:
    '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  window:
    '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M2.5 9h19"/><circle cx="6" cy="6.5" r=".6" fill="currentColor" stroke="none"/><circle cx="8.4" cy="6.5" r=".6" fill="currentColor" stroke="none"/>',
  pin:
    '<path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
  broadcast:
    '<circle cx="12" cy="12" r="2.4"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 16.2a6 6 0 0 0 0-8.4"/><path d="M4.9 4.9a10 10 0 0 0 0 14.2M19.1 19.1a10 10 0 0 0 0-14.2"/>',
  server:
    '<rect x="3" y="4" width="18" height="6.5" rx="1.5"/><rect x="3" y="13.5" width="18" height="6.5" rx="1.5"/><path d="M7 7.25h.01M7 16.75h.01"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="m4.5 12.5 4.5 4.5 10.5-11"/>',
  lock:
    '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
};

/**
 * Devuelve el markup SVG de un icono.
 * @param {string} name  clave de P
 * @param {number} size  lado en px
 */
export function icon(name, size = 22) {
  const d = P[name] || P.grid;
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
}

export const iconNames = Object.keys(P);
