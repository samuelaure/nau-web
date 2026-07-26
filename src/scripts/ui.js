/* ═══════════════════════════════════════════════════════════════════════════
   Interfaz — avisos, aparición al scroll, header, reinicio, CTA tracking
   ═══════════════════════════════════════════════════════════════════════════ */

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
  header();
  headerMenu();
  ctaTracking();
}

/* Desplegable «Servicios» del header. Delegación en document porque el
   header sólo se revela (display) después de resolver el cuestionario. */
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
    // Clic en una opción del panel: cerrar (puede abrir el popup de reserva).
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
      // El toggle del desplegable es un <button>, no un <a>: closest('a')
      // ya lo excluye y sólo cierra el menú al navegar de verdad.
      if (e.target.closest('a')) {
        burger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }
}

/* Clics en llamadas a la acción. */
function ctaTracking() {
  document.addEventListener('click', (e) => {
    const cta = e.target.closest('[data-cta]');
    if (cta) track('cta_click', { label: cta.dataset.cta });
  });
}
