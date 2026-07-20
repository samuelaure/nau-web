/* ═══════════════════════════════════════════════════════════════════════════
   Analítica en dos capas
   ───────────────────────────────────────────────────────────────────────────
   CAPA 1 — sin cookies, sin consentimiento, cobertura 100 %
     PostHog en modo memoria (`persistence: 'memory'`): no escribe cookies ni
     localStorage, no crea identificador persistente. Mide visitas, origen del
     tráfico, selecciones del formulario, clics y conversiones. Es legal sin
     banner porque no identifica ni sigue a nadie entre visitas.
     Contrapartida honesta: «visitantes únicos» es aproximado.

   CAPA 2 — sólo con consentimiento explícito
     · Se sube la persistencia de PostHog a localStorage+cookie → identidad
       entre visitas, embudos multi-sesión, grabaciones.
     · Se inyecta Microsoft Clarity para mapas de calor y grabaciones.
     Si el visitante rechaza, nada de esto se carga. De verdad: el script de
     Clarity ni siquiera se descarga.

   Sin claves configuradas (desarrollo local) todo queda en cola y se vuelca a
   la consola, así que los eventos se pueden verificar sin enviar nada.
   ═══════════════════════════════════════════════════════════════════════════ */

const cfg = (typeof window !== 'undefined' && window.NAU_CONFIG) || {};
const DEBUG = cfg.debug === true;

let posthogReady = false;
let clarityLoaded = false;
const queue = [];

/* ── Capa 1 ──────────────────────────────────────────────────────────────── */

function loadPostHog() {
  if (!cfg.posthogKey || posthogReady) return;

  // Snippet oficial, recortado a lo que usamos.
  /* eslint-disable */
  !(function (t, e) {
    var o, n, p, r;
    e.__SV ||
      ((window.posthog = e),
      (e._i = []),
      (e.init = function (i, s, a) {
        function g(t, e) {
          var o = e.split('.');
          2 == o.length && ((t = t[o[0]]), (e = o[1]));
          t[e] = function () {
            t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
          };
        }
        ((p = t.createElement('script')).type = 'text/javascript'),
          (p.async = !0),
          (p.src = s.api_host + '/static/array.js'),
          (r = t.getElementsByTagName('script')[0]).parentNode.insertBefore(p, r);
        var u = e;
        for (
          void 0 !== a ? (u = e[a] = []) : (a = 'posthog'),
            u.people = u.people || [],
            u.toString = function (t) {
              var e = 'posthog';
              return 'posthog' !== a && (e += '.' + a), t || (e += ' (stub)'), e;
            },
            u.people.toString = function () {
              return u.toString(1) + '.people (stub)';
            },
            o =
              'init capture identify alias people set set_once register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset group set_config'.split(
                ' '
              ),
            n = 0;
          n < o.length;
          n++
        )
          g(u, o[n]);
        e._i.push([i, s, a]);
      }),
      (e.__SV = 1));
  })(document, window.posthog || []);
  /* eslint-enable */

  window.posthog.init(cfg.posthogKey, {
    // Alojamiento en la UE: los datos no salen del espacio europeo.
    api_host: cfg.posthogHost || 'https://eu.i.posthog.com',
    persistence: 'memory',        // ← sin cookies mientras no haya consentimiento
    disable_session_recording: true,
    autocapture: false,           // sólo eventos que declaramos explícitamente
    capture_pageview: true,
    capture_pageleave: true,
    mask_all_text: false,
    property_denylist: ['$ip'],   // no almacenamos IP
  });

  posthogReady = true;
  flush();
}

/* ── Capa 2 ──────────────────────────────────────────────────────────────── */

function upgradePostHog() {
  if (!posthogReady || !window.posthog) return;
  window.posthog.set_config({
    persistence: 'localStorage+cookie',
    disable_session_recording: false,
  });
}

function loadClarity() {
  if (!cfg.clarityId || clarityLoaded) return;
  clarityLoaded = true;

  /* eslint-disable */
  (function (c, l, a, r, i, t, y) {
    c[a] =
      c[a] ||
      function () {
        (c[a].q = c[a].q || []).push(arguments);
      };
    t = l.createElement(r);
    t.async = 1;
    t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', cfg.clarityId);
  /* eslint-enable */

  // Los formularios llevan nombre y email: nunca deben quedar en una grabación.
  if (window.clarity) window.clarity('consent');
}

function unloadClarity() {
  if (window.clarity) {
    try {
      window.clarity('consent', false);
    } catch {
      /* noop */
    }
  }
}

/* ── API pública ─────────────────────────────────────────────────────────── */

function flush() {
  while (queue.length) {
    const [name, props] = queue.shift();
    send(name, props);
  }
}

function send(name, props) {
  if (posthogReady && window.posthog) {
    window.posthog.capture(name, props);
  }
  if (DEBUG || !cfg.posthogKey) {
    // eslint-disable-next-line no-console
    console.info('[analytics]', name, props || {});
  }
}

/** Registra un evento. Seguro de llamar en cualquier momento. */
export function track(name, props) {
  if (posthogReady || DEBUG || !cfg.posthogKey) send(name, props);
  else queue.push([name, props]);
}

/** Propiedades que acompañan a todos los eventos posteriores. */
export function setContext(props) {
  if (posthogReady && window.posthog) window.posthog.register(props);
}

/** Cambio de URL sin recarga (pushState del formulario). */
export function trackPageview(path) {
  if (posthogReady && window.posthog) {
    window.posthog.capture('$pageview', { $current_url: location.origin + path });
  } else if (DEBUG || !cfg.posthogKey) {
    // eslint-disable-next-line no-console
    console.info('[analytics] $pageview', path);
  }
}

/** Llamado por consent.js cuando cambia la decisión del visitante. */
export function applyConsent(granted) {
  if (granted) {
    upgradePostHog();
    loadClarity();
  } else {
    unloadClarity();
  }
}

export function initAnalytics() {
  loadPostHog();
  // La capa base arranca siempre; la 2 espera al veredicto de consent.js.
  document.addEventListener('nau:consent', (e) => applyConsent(e.detail?.analytics === true));
}
