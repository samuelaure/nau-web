/* ═══════════════════════════════════════════════════════════════════════════
   Reserva de cita — popup con iframe cargado bajo demanda
   ───────────────────────────────────────────────────────────────────────────
   Cualquier CTA con [data-booking] abre el modal en vez de navegar. El iframe
   de Google se inserta la PRIMERA vez que se abre y se conserva después, así
   que a Google sólo se le contacta cuando el visitante decide reservar.

   Sin JavaScript, esos mismos CTA son enlaces normales al calendario público
   (target _blank), así que la reserva sigue siendo posible.
   ═══════════════════════════════════════════════════════════════════════════ */

import { track } from './analytics.js';
import { lockScroll, unlockScroll } from './ui.js';

let dialog = null;
let frameHost = null;
let injected = false;

export function initBooking() {
  dialog = document.getElementById('booking-dialog');
  if (!dialog) return;

  frameHost = dialog.querySelector('[data-booking-frame]');

  // Interceptar cualquier disparador de reserva (incluye los inyectados luego).
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-booking]');
    if (!trigger) return;
    // Respetar la apertura en pestaña nueva (Ctrl/Cmd/click central).
    if (e.metaKey || e.ctrlKey || e.button === 1) return;
    e.preventDefault();
    open(trigger.getAttribute('data-cta') || 'booking');
  });

  dialog.addEventListener('click', (e) => {
    // Clic en el fondo (fuera del panel) cierra.
    if (e.target === dialog) dialog.close();
  });
  dialog.querySelectorAll('[data-booking-close]').forEach((b) =>
    b.addEventListener('click', () => dialog.close())
  );

  // Al cerrar (Esc, fondo o botón), devolver el scroll a la página.
  dialog.addEventListener('close', unlockScroll);
}

function open(source) {
  if (!dialog) return;
  ensureFrame();
  track('booking_open', { source });
  lockScroll();
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', ''); // navegadores muy viejos
}

/** Inserta el iframe la primera vez; después lo reutiliza. */
function ensureFrame() {
  if (injected || !frameHost) return;
  const src = dialog.getAttribute('data-embed');
  if (!src) return;

  const iframe = document.createElement('iframe');
  iframe.src = src;
  iframe.title = 'Calendario de reservas';
  iframe.loading = 'lazy';
  iframe.setAttribute('frameborder', '0');
  // El iframe puede navegar dentro de sí mismo y abrir la confirmación.
  iframe.allow = 'clipboard-write';

  const loading = frameHost.querySelector('[data-booking-loading]');
  iframe.addEventListener('load', () => {
    if (loading) loading.remove();
  });

  frameHost.appendChild(iframe);
  injected = true;
}
