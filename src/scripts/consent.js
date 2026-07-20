/* ═══════════════════════════════════════════════════════════════════════════
   Consentimiento de cookies — RGPD
   ───────────────────────────────────────────────────────────────────────────
   Reglas que se cumplen aquí de verdad, no de boquilla:
     · Nada opcional se carga antes de una acción afirmativa. Si el visitante
       rechaza, el script de Clarity ni siquiera se descarga.
     · «Aceptar» y «Rechazar» tienen el mismo peso visual y el mismo número de
       clics. Ningún patrón oscuro.
     · Cerrar o ignorar el banner NO equivale a aceptar. Se sigue midiendo sólo
       con la capa base, que es anónima y sin cookies.
     · La decisión es revocable desde /legal/cookies en cualquier momento.
     · El propio registro del consentimiento es almacenamiento necesario
       (prueba de cumplimiento) y está exento de consentimiento.
   ═══════════════════════════════════════════════════════════════════════════ */

const KEY = 'nau.consent';
const VERSION = 1;
const TTL_MS = 180 * 24 * 60 * 60 * 1000; // se vuelve a preguntar a los 6 meses

export function initConsent() {
  const banner = document.getElementById('cookie-banner');
  const decision = read();

  // Publicar la decisión vigente antes de nada, para que analytics.js actúe.
  emit(decision ? decision.analytics : false);

  if (banner) {
    if (!decision) {
      // Aparece con un respiro tras el primer pintado: como no cargamos nada
      // opcional hasta que haya decisión, retrasarlo no incumple nada y evita
      // que el banner tape la primera pregunta nada más entrar.
      setTimeout(() => {
        banner.removeAttribute('hidden');
        // Reserva de espacio al final del documento para que ningún contenido
        // quede permanentemente debajo del panel.
        document.documentElement.classList.add('has-consent-banner');
      }, 900);
    }
    banner.querySelector('[data-consent="accept"]')?.addEventListener('click', () => {
      save(true);
      hide(banner);
    });
    banner.querySelector('[data-consent="reject"]')?.addEventListener('click', () => {
      save(false);
      hide(banner);
    });
  }

  // Controles de la página de cookies, para cambiar de opinión.
  document.querySelectorAll('[data-consent-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      save(btn.dataset.consentSet === 'accept');
      renderStatus();
    });
  });

  renderStatus();
}

function hide(banner) {
  banner.classList.add('is-out');
  document.documentElement.classList.remove('has-consent-banner');
  setTimeout(() => banner.setAttribute('hidden', ''), 260);
}

function read() {
  let raw;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return null;
  }
  if (!raw) return null;

  let d;
  try {
    d = JSON.parse(raw);
  } catch {
    return null;
  }

  const valid =
    d && d.v === VERSION && typeof d.analytics === 'boolean' && typeof d.ts === 'number' &&
    Date.now() - d.ts < TTL_MS;

  return valid ? d : null;
}

function save(analytics) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, analytics, ts: Date.now() }));
  } catch {
    /* noop */
  }
  emit(analytics);
}

function emit(analytics) {
  document.dispatchEvent(new CustomEvent('nau:consent', { detail: { analytics } }));
}

/** Refleja el estado actual en /legal/cookies. */
function renderStatus() {
  const el = document.querySelector('[data-consent-status]');
  if (!el) return;
  const d = read();
  el.textContent = !d
    ? 'Todavía no has elegido. Ahora mismo sólo medimos de forma anónima y sin cookies.'
    : d.analytics
      ? 'Has aceptado las cookies opcionales. Mapas de calor y grabaciones anónimas están activos.'
      : 'Has rechazado las cookies opcionales. Sólo medimos de forma anónima y sin cookies.';
  el.dataset.state = !d ? 'none' : d.analytics ? 'granted' : 'denied';
}

export function currentConsent() {
  return read();
}
