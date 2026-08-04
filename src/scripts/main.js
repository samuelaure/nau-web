/* Punto de entrada del cliente. Orden deliberado. */

import { initAnalytics, setContext } from './analytics.js';
import { initConsent } from './consent.js';
import { initQualifier } from './qualifier.js';
import { initBooking, mountInlineBooking } from './booking.js';
import { initUI } from './ui.js';
import { initContactForm } from './contact.js';
import { initConnect } from './connect.js';
import { writeState, readReferral } from './store.js';

// 1. Capa base de analítica (sin cookies) — debe estar viva antes que nada
//    para no perder el primer pageview.
initAnalytics();

// 2. Consentimiento: publica la decisión guardada y decide si sube a la capa 2.
initConsent();

// 3. Si llegamos ya resueltos (enlace compartido, resultado de Google o visita
//    repetida), persistimos la selección para las próximas visitas.
const { niche, goal } = document.documentElement.dataset;
if (niche && goal) {
  writeState(niche, goal);
  setContext({ niche, goal });
}

// 3b. Código de referido (naŭ Connect) vigente: se adjunta a partir de aquí
//     a todo evento de analítica — así cualquier conversión posterior queda
//     atribuida sin tener que repetirlo en cada punto de llamada.
const referralCode = readReferral();
if (referralCode) setContext({ referralCode });

// 4. Interacción.
initQualifier();
initBooking(referralCode);
initUI();
initContactForm();
initConnect();

// 4b. Páginas que muestran el calendario directo, sin cuestionario de por
//     medio (ver BookingInline.astro): si el bloque no arrancó oculto, se
//     monta ya — a diferencia del flujo de /consulta y home clásico, donde
//     qualifier.js decide cuándo llamarlo.
const directInlineBooking = document.querySelector('[data-booking-inline]');
if (directInlineBooking && !directInlineBooking.closest('[hidden]')) {
  mountInlineBooking(document, referralCode);
}
