/* Punto de entrada del cliente. Orden deliberado. */

import { initAnalytics, setContext } from './analytics.js';
import { initConsent } from './consent.js';
import { initQualifier } from './qualifier.js';
import { initPrices } from './prices.js';
import { initBooking } from './booking.js';
import { initUI } from './ui.js';
import { writeState } from './store.js';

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

// 4. Interacción.
initQualifier();
initPrices();
initBooking();
initUI();
