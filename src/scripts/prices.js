/* ═══════════════════════════════════════════════════════════════════════════
   Candado de precios
   ───────────────────────────────────────────────────────────────────────────
   Los precios NO están en el HTML. Ni difuminados, ni ocultos por CSS, ni en
   el bundle de JavaScript: sencillamente no se envían. Llegan desde
   /api/prices sólo cuando el servidor reconoce la cookie firmada que se emite
   al enviar el formulario. Abrir el inspector no revela nada porque no hay
   nada que revelar.

   El desbloqueo es global: un formulario y quedan visibles todos los precios
   del sitio. Pedirlo dos veces sólo hace que la gente se vaya.
   ═══════════════════════════════════════════════════════════════════════════ */

import { track } from './analytics.js';
import { toast, lockScroll, unlockScroll } from './ui.js';

let dialog = null;
let form = null;
let cache = null;      // mapa "niche:offer" → precio, una vez desbloqueado
let inflight = false;

export function initPrices() {
  dialog = document.getElementById('price-dialog');
  form = document.getElementById('price-form');

  if (dialog) {
    dialog.addEventListener('click', (e) => {
      // Clic en el fondo (fuera del panel) cierra el diálogo.
      if (e.target === dialog) dialog.close();
    });
    dialog.querySelectorAll('[data-dialog-close]').forEach((b) =>
      b.addEventListener('click', () => dialog.close())
    );
    dialog.addEventListener('close', unlockScroll);
  }

  if (form) form.addEventListener('submit', onSubmit);

  mountPrices(document);
  hydrate();
}

/** Conecta los botones de desbloqueo dentro de un ámbito del DOM. */
export function mountPrices(scope = document) {
  scope.querySelectorAll('[data-price-unlock]').forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => open(btn));
  });

  // Si ya teníamos precios (p. ej. tarjetas pintadas tras responder), aplicarlos.
  if (cache) fill(cache, scope);
}

function open(btn) {
  if (!dialog) return;
  const key = btn.closest('[data-price-key]')?.dataset.priceKey || '';
  track('price_gate_open', { offer: key });
  lockScroll();
  dialog.showModal();
  dialog.querySelector('input[name="name"]')?.focus();
}

/** ¿El visitante ya desbloqueó en una visita anterior? */
async function hydrate() {
  if (!document.querySelector('[data-price]')) return;
  try {
    const res = await fetch('/api/prices', { credentials: 'same-origin' });
    if (!res.ok) return; // 401 = todavía bloqueado, es el caso normal
    const data = await res.json();
    if (data?.prices) {
      cache = data.prices;
      fill(cache, document);
    }
  } catch {
    /* sin red: los precios siguen bloqueados, el sitio funciona igual */
  }
}

async function onSubmit(e) {
  e.preventDefault();
  if (inflight) return;

  const fd = new FormData(form);

  // Trampa para bots: campo invisible que un humano nunca rellena.
  if (fd.get('company_website')) return;

  const payload = {
    name: String(fd.get('name') || '').trim(),
    email: String(fd.get('email') || '').trim(),
    business: String(fd.get('business') || '').trim(),
    note: String(fd.get('note') || '').trim(),
    marketing: fd.get('marketing') === 'on',
    niche: document.documentElement.dataset.niche || '',
    goal: document.documentElement.dataset.goal || '',
  };

  if (!payload.name || !payload.email) {
    toast('Necesitamos tu nombre y tu email.', 'error');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) {
    toast('Revisa la dirección de correo.', 'error');
    return;
  }

  const btn = form.querySelector('[type="submit"]');
  const label = btn.textContent;
  inflight = true;
  btn.disabled = true;
  btn.textContent = btn.dataset.sending || 'Enviando…';

  try {
    const res = await fetch('/api/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    cache = data.prices || {};
    fill(cache, document);

    track('price_gate_submit', {
      niche: payload.niche,
      goal: payload.goal,
      marketing_opt_in: payload.marketing,
    });

    dialog.close();
    toast(form.dataset.success || 'Precios desbloqueados.', 'ok');
    form.reset();
  } catch (err) {
    console.warn('[prices] desbloqueo fallido:', err);
    toast(form.dataset.error || 'No pudimos completar la solicitud.', 'error');
  } finally {
    inflight = false;
    btn.disabled = false;
    btn.textContent = label;
  }
}

/** Escribe los precios en todas las tarjetas visibles. */
function fill(prices, scope) {
  scope.querySelectorAll('[data-price-key]').forEach((slot) => {
    const price = prices[slot.dataset.priceKey];
    if (!price) return;

    const value = slot.querySelector('[data-price-value]');
    const lock = slot.querySelector('[data-price-unlock]');
    if (!value) return;

    const amount = formatAmount(price.amount, price.currency);
    value.innerHTML = `
      <span class="price__amount">${amount}</span>
      ${price.note ? `<span class="price__note">${escapeHtml(price.note)}</span>` : ''}
      ${price.draft ? '<span class="price__draft">Precio provisional</span>' : ''}`;

    value.hidden = false;
    if (lock) lock.hidden = true;
    slot.setAttribute('data-unlocked', '');
  });
}

function formatAmount(amount, currency = 'USD') {
  try {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

function escapeHtml(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
