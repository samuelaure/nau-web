/* ═══════════════════════════════════════════════════════════════════════════
   Interfaz — avisos, aparición al scroll, acordeón, header, reinicio, contacto
   ═══════════════════════════════════════════════════════════════════════════ */

import { clearState } from './store.js';
import { track } from './analytics.js';

/* ── Avisos ──────────────────────────────────────────────────────────────── */

let toastTimer;

export function toast(message, kind = 'ok') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.className = `toast toast--${kind} is-in`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-in'), 5200);
}

/* ── Bloqueo de scroll de la página ──────────────────────────────────────────
   Mientras hay un diálogo abierto, la página no debe hacer scroll detrás: así
   no coexiste la barra del sitio con la del contenido del diálogo. Se compensa
   el ancho de la barra que desaparece para que el contenido no salte. */

export function lockScroll() {
  const gap = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = 'hidden';
  if (gap > 0) document.body.style.paddingRight = `${gap}px`;
}

export function unlockScroll() {
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
}

/* ── Montaje ─────────────────────────────────────────────────────────────── */

export function initUI() {
  reveal();
  accordion();
  header();
  headerMenu();
  reset();
  contactForm();
  ctaTracking();
}

/* Desplegable «Servicios» del header. Delegación en document para que
   funcione igual si el menú viene del servidor (páginas resueltas) o lo
   inyecta qualifier.js al responder. */
function headerMenu() {
  const closeAll = (except) => {
    document.querySelectorAll('[data-dropdown-toggle][aria-expanded="true"]').forEach((t) => {
      if (t !== except) t.setAttribute('aria-expanded', 'false');
    });
  };

  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-dropdown-toggle]');
    if (toggle) {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      closeAll(toggle);
      toggle.setAttribute('aria-expanded', String(!open));
      return;
    }
    // Clic en una opción del panel: cerrar y dejar que el ancla haga su scroll.
    if (e.target.closest('[data-dropdown-panel] a')) {
      closeAll(null);
      return;
    }
    // Clic fuera de cualquier desplegable: cerrar.
    if (!e.target.closest('[data-dropdown]')) closeAll(null);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = document.querySelector('[data-dropdown-toggle][aria-expanded="true"]');
    if (open) {
      closeAll(null);
      open.focus();
    }
  });
}

/* Aparición progresiva al entrar en pantalla. */
function reveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
  );

  items.forEach((el) => io.observe(el));

  // El contenido que aparece tras responder también debe animarse.
  document.addEventListener('nau:resolved', () => {
    document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => io.observe(el));
  });
}

/* Acordeón de preguntas frecuentes. */
function accordion() {
  document.querySelectorAll('[data-faq]').forEach((item) => {
    const trigger = item.querySelector('[data-faq-trigger]');
    const panel = item.querySelector('[data-faq-panel]');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!open));
      panel.style.height = open ? '0px' : `${panel.scrollHeight}px`;
      item.classList.toggle('is-open', !open);
      if (!open) track('faq_open', { question: trigger.textContent.trim().slice(0, 80) });
    });
  });
}

/* Header: sombra al hacer scroll + menú móvil. */
function header() {
  const hdr = document.querySelector('[data-header]');
  if (!hdr) return;

  const onScroll = () => hdr.classList.toggle('is-stuck', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = hdr.querySelector('[data-burger]');
  const nav = hdr.querySelector('[data-header-nav]');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        burger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }
}

/* Reinicio manual desde el pie: borra la elección y vuelve a las preguntas. */
function reset() {
  document.querySelectorAll('[data-reset]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      track('qualifier_reset', { source: 'footer' });
      clearState();
      // Navegación completa a «/»: con el estado ya borrado, el script de
      // arranque no redirige y el visitante ve las preguntas de nuevo.
      window.location.href = '/';
    });
  });
}

/* Formulario de contacto → /api/contact (integración Zazŭ existente). */
function contactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fd = new FormData(form);
    if (fd.get('company_website')) return; // honeypot

    const payload = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      message: String(fd.get('message') || '').trim(),
      service: [
        document.documentElement.dataset.niche || 'sin-nicho',
        document.documentElement.dataset.goal || 'sin-objetivo',
      ].join(' · '),
    };

    if (!payload.name || !payload.email || !payload.message) {
      toast('Completa nombre, email y mensaje.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) {
      toast('Revisa la dirección de correo.', 'error');
      return;
    }

    const btn = form.querySelector('[type="submit"]');
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = btn.dataset.sending || 'Enviando…';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      track('contact_submit', payload.service ? { context: payload.service } : {});
      toast(form.dataset.success || 'Mensaje enviado.', 'ok');
      form.reset();
    } catch (err) {
      console.warn('[contact] envío fallido:', err);
      toast(form.dataset.error || 'No pudimos enviar el mensaje.', 'error');
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
}

/* Clics en llamadas a la acción. */
function ctaTracking() {
  document.addEventListener('click', (e) => {
    const cta = e.target.closest('[data-cta]');
    if (cta) track('cta_click', { label: cta.dataset.cta });
  });
}
