/* ═══════════════════════════════════════════════════════════════════════════
   Reserva de cita — formulario de Fillout (popup + versión inline)
   ───────────────────────────────────────────────────────────────────────────
   Cada CTA de reserva es un <a href={booking.link}> real (funciona sin JS),
   con los atributos data-fillout-* de Fillout puestos directamente encima
   (ver Hero.astro, Manifesto.astro, Footer.astro, Header.astro, etc.). El
   script de Fillout (server.fillout.com/embed/v1) hace, para cada elemento
   con data-fillout-embed-type="popup" que NO sea un <div> vacío, esto:
   `element.onclick = onclick` — sin preventDefault(). Como nuestros CTA
   son <a href> (para el respaldo sin JS), un click dispararía A LA VEZ el
   popup de Fillout Y la navegación al href. Por eso interceptamos el click
   nosotros en fase de CAPTURA (antes de que corra el onclick del objetivo,
   que va en fase de burbuja) y llamamos preventDefault() ahí — el popup de
   Fillout sigue abriéndose con normalidad, solo se cancela la navegación.

   El código de referido se pasa como el parámetro de URL `code` que espera
   el formulario. Fillout arma el src del iframe UNA SOLA VEZ, de forma
   síncrona, al ejecutarse su script (no relee los atributos después), así
   que hay que escribir `data-code` en cada disparador ANTES de inyectar
   ese script — ver initBooking().
   ═══════════════════════════════════════════════════════════════════════════ */

import { booking } from '../data/site.js';
import { track } from './analytics.js';

const FILLOUT_SCRIPT_SRC = 'https://server.fillout.com/embed/v1/';

function loadFilloutScript() {
  const script = document.createElement('script');
  script.src = FILLOUT_SCRIPT_SRC;
  document.body.appendChild(script);
}

export function initBooking(referralCode) {
  const popupTriggers = document.querySelectorAll('[data-fillout-embed-type="popup"]');

  // Tiene que pasar ANTES de inyectar el script de Fillout: arma el iframe
  // (con su src ya resuelto) al ejecutarse, no al hacer click.
  if (referralCode) {
    popupTriggers.forEach((el) => {
      el.dataset.code = referralCode;
    });
  }

  document.addEventListener(
    'click',
    (e) => {
      const trigger = e.target.closest('[data-fillout-embed-type="popup"]');
      if (!trigger) return;
      // Respetar la apertura en pestaña nueva (Ctrl/Cmd/click central).
      if (e.metaKey || e.ctrlKey || e.button === 1) return;
      e.preventDefault();
      track('booking_open', { source: trigger.getAttribute('data-cta') || 'booking' });
    },
    true // fase de captura: corre antes que el onclick que asigna Fillout
  );

  if (popupTriggers.length > 0) loadFilloutScript();
}

/**
 * Monta el formulario embebido EN LÍNEA (no en el popup) — lo que aparece
 * donde estaba el formulario al terminar el cuestionario. El div empieza sin
 * atributos data-fillout-*; se los añadimos aquí, en el momento exacto en
 * que el visitante llega a este punto, y se inyecta una instancia nueva del
 * script de Fillout para que lo recoja (su escaneo del DOM es síncrono y una
 * sola vez, no vuelve a mirar solo). Así a Fillout no se le contacta hasta
 * este punto. Se puede llamar varias veces sin duplicar el formulario (queda
 * marcado en el propio elemento).
 */
export function mountInlineBooking(scope = document, referralCode) {
  const host = scope.querySelector('[data-booking-inline]');
  if (!host || host.dataset.mounted) return;
  host.dataset.mounted = '1';

  host.dataset.filloutId = booking.filloutId;
  host.dataset.filloutEmbedType = 'standard';
  host.dataset.filloutDynamicResize = '';
  host.dataset.filloutInheritParameters = '';
  if (referralCode) host.dataset.code = referralCode;

  const loadingEl = host.querySelector('[data-booking-inline-loading]');
  if (loadingEl) {
    const observer = new MutationObserver(() => {
      const iframe = host.querySelector('iframe');
      if (!iframe) return;
      observer.disconnect();
      iframe.addEventListener('load', () => loadingEl.remove());
    });
    observer.observe(host, { childList: true, subtree: true });
  }

  loadFilloutScript();
}
