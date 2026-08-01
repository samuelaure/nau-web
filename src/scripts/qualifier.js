/* ═══════════════════════════════════════════════════════════════════════════
   Formulario condicional — máquina de estados y transiciones
   ───────────────────────────────────────────────────────────────────────────
   Flujo:
       paso 1 (nicho) → paso 2 (objetivo) → calendario de reserva
   Cada paso sale hacia arriba y el siguiente entra desde abajo, a la vez.
   Al volver atrás, la dirección se invierte.

   Al responder ambas preguntas, el calendario aparece donde estaba el
   formulario (ver BookingInline.astro). No hay navegación real ni cambio de
   URL: cuando existan páginas de industria (ver src/pages/index.astro), este
   es el punto donde se reemplazará por `location.href = comboPath(...)`.

   Puntos donde este patrón se rompe habitualmente, y cómo se evitan aquí:
     · Doble avance: un `locked` bloquea toda entrada mientras hay transición.
     · Salto de altura: el escenario anima su altura entre paso y paso, y el
       panel activo vuelve a flujo normal al terminar para que se autoajuste.
     · transitionend que nunca llega (pestaña en segundo plano): Promise.race
       contra un temporizador de seguridad. Sin esto el formulario se queda
       trabado para siempre.
     · Foco huérfano: el panel saliente recibe `inert`, el entrante recibe el
       foco con preventScroll.
   ═══════════════════════════════════════════════════════════════════════════ */

import { icon } from '../lib/icons.js';
import { writeState, readReferral } from './store.js';
import { track, setContext } from './analytics.js';
import { mountInlineBooking } from './booking.js';

const SETTLE_GUARD = 1300; // ms — red de seguridad si transitionend no dispara
                           // (cubre retardo de entrada + duración con margen)

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const findNiche = (catalog, id) => catalog.find((n) => n.id === id) || null;
const findGoal = (niche, id) => niche?.goals.find((g) => g.id === id) || null;

export function initQualifier() {
  const root = document.querySelector('[data-qualifier]');
  if (!root) return; // páginas ya resueltas: no hay formulario que montar

  const catalogEl = document.getElementById('nau-catalog');
  if (!catalogEl) return;

  let catalog;
  try {
    catalog = JSON.parse(catalogEl.textContent);
  } catch {
    return; // sin datos no montamos nada; el <noscript> sigue siendo navegable
  }

  new Qualifier(root, catalog).mount();
}

class Qualifier {
  constructor(root, catalog) {
    this.root = root;
    this.catalog = catalog;
    this.stage = root.querySelector('[data-stage]');
    this.steps = {
      niche: root.querySelector('[data-step="niche"]'),
      goal: root.querySelector('[data-step="goal"]'),
    };
    this.resolved = document.querySelector('[data-resolved-content]');
    this.locked = false;
    this.current = 'niche';
    this.niche = null;
  }

  /* ── Montaje ───────────────────────────────────────────────────────────── */

  mount() {
    this.stage.setAttribute('data-ready', '');
    this.steps.niche.classList.add('is-active', 'is-settled');
    this.steps.goal.setAttribute('inert', '');

    // Fijar la altura del escenario a la del paso más alto (el 1, con 4
    // opciones). Así el crossfade entre preguntas ocurre en un contenedor de
    // altura estable y el contenido de abajo no se desplaza al pasar de 4 a 3
    // opciones. Se remide en resize por si el texto reflows.
    this.lockStageHeight();
    window.addEventListener('resize', () => this.lockStageHeight(), { passive: true });

    this.root.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-value]');
      if (opt && this.root.contains(opt)) {
        this.choose(opt.dataset.value);
        return;
      }
      if (e.target.closest('[data-back]')) this.back();
    });

    track('qualifier_view');
  }

  /** Fija la altura mínima del escenario a la del paso 1 (el más alto). */
  lockStageHeight() {
    if (this.locked) return; // no medir en mitad de una transición
    const step1 = this.steps.niche;
    if (step1.hidden) return; // sólo medible cuando está en flujo
    this.stage.style.minHeight = '';
    const h = step1.offsetHeight;
    if (h) this.stage.style.minHeight = `${h}px`;
  }

  /* ── Entradas ──────────────────────────────────────────────────────────── */

  choose(value) {
    if (this.locked) return;
    if (this.current === 'niche') this.chooseNiche(value);
    else this.chooseGoal(value);
  }

  chooseNiche(nicheId) {
    const niche = findNiche(this.catalog, nicheId);
    if (!niche) return;

    this.niche = niche;
    this.renderGoals(niche);
    track('niche_selected', { niche: nicheId });

    this.transition(this.steps.niche, this.steps.goal, 'forward').then(() => {
      this.current = 'goal';
    });
  }

  chooseGoal(goalId) {
    if (!this.niche) return;
    const goal = findGoal(this.niche, goalId);
    if (!goal) return;

    track('goal_selected', { niche: this.niche.id, goal: goalId });
    this.finish(this.niche, goal);
  }

  back() {
    if (this.locked || this.current !== 'goal') return;
    track('qualifier_back');
    this.transition(this.steps.goal, this.steps.niche, 'back').then(() => {
      this.current = 'niche';
      this.niche = null;
    });
  }

  /* ── Render del paso 2 ─────────────────────────────────────────────────── */

  renderGoals(niche) {
    const step = this.steps.goal;
    const list = step.querySelector('[data-options]');

    list.innerHTML = niche.goals
      .map(
        (g) => `
      <button type="button" class="opt" data-value="${esc(g.id)}">
        <span class="opt__body">
          <span class="opt__label">${esc(g.label)}</span>
        </span>
        <span class="opt__arrow" aria-hidden="true">${icon('arrow', 18)}</span>
      </button>`
      )
      .join('');
  }

  /* ── Transición entre pasos ────────────────────────────────────────────── */

  /**
   * Anima `from` fuera y `to` dentro, simultáneamente.
   * @param {'forward'|'back'} dir  forward: sube y entra desde abajo.
   */
  async transition(from, to, dir) {
    if (this.locked) return;
    this.locked = true;
    this.stage.classList.add('is-busy');

    // 1. Fijar la altura actual antes de sacar el panel del flujo.
    const startH = from.offsetHeight;
    this.stage.style.height = `${startH}px`;
    from.classList.remove('is-settled');

    // 2. Preparar el entrante fuera de pantalla y medirlo.
    to.hidden = false;
    to.removeAttribute('inert');
    to.classList.remove('is-active', 'is-settled', 'to-above', 'to-below');
    to.classList.add(dir === 'forward' ? 'from-below' : 'from-above');
    const endH = to.offsetHeight;

    // Forzar reflow para que el navegador registre el estado inicial y anime.
    void this.stage.offsetHeight;

    // 3. Los dos paneles se mueven a la vez.
    from.classList.remove('is-active');
    from.classList.add(dir === 'forward' ? 'to-above' : 'to-below');
    to.classList.remove('from-below', 'from-above');
    to.classList.add('is-active');
    this.stage.style.height = `${endH}px`;

    await settle(to);

    // 4. Limpieza: el saliente desaparece, el entrante vuelve al flujo normal
    //    para que la altura se autoajuste si el texto reflows o cambia el zoom.
    from.hidden = true;
    from.setAttribute('inert', '');
    from.classList.remove('to-above', 'to-below', 'is-active');
    to.classList.add('is-settled');
    this.stage.style.height = '';
    this.stage.classList.remove('is-busy');
    this.locked = false;

    const first = to.querySelector('.opt, [data-back]');
    if (first) first.focus({ preventScroll: true });
  }

  /* ── Cierre: el calendario ocupa el sitio del formulario ────────────────── */

  async finish(niche, goal) {
    if (this.locked) return;
    this.locked = true;

    // TODO: cuando existan páginas de industria reales, navegar de verdad
    // aquí (p. ej. location.href = `/${niche.id}/${goal.id}/`) en vez de
    // mostrar el calendario in-place. Por ahora no hay destino real.
    writeState(niche.id, goal.id);
    setContext({ niche: niche.id, goal: goal.id });
    track('qualifier_complete', { niche: niche.id, goal: goal.id });

    mountInlineBooking(this.resolved, readReferral());

    // Ancla visual: dejamos el calendario justo donde estaba el formulario.
    const anchorTop = this.root.getBoundingClientRect().top;

    this.root.classList.add('is-exiting');
    this.stage.classList.add('is-busy');

    await settle(this.root);

    this.root.hidden = true;
    this.root.setAttribute('inert', '');

    this.resolved.hidden = false;
    void this.resolved.offsetHeight;
    this.resolved.classList.add('is-entering');
    requestAnimationFrame(() => {
      this.resolved.classList.add('is-in');
      const delta = this.resolved.getBoundingClientRect().top - anchorTop;
      window.scrollBy({ top: delta, behavior: 'auto' });
    });

    document.dispatchEvent(
      new CustomEvent('nau:resolved', { detail: { niche: niche.id, goal: goal.id } })
    );

    this.locked = false;
  }
}

/**
 * Espera a que termine la transición de `el`.
 * Corre contra un temporizador porque `transitionend` NO dispara si la
 * pestaña pasa a segundo plano — y sin la red de seguridad el formulario
 * se quedaría bloqueado de forma permanente.
 */
function settle(el) {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      el.removeEventListener('transitionend', onEnd);
      clearTimeout(timer);
      resolve();
    };
    const onEnd = (e) => {
      if (e.target === el && (e.propertyName === 'transform' || e.propertyName === 'opacity')) {
        finish();
      }
    };
    el.addEventListener('transitionend', onEnd);
    const timer = setTimeout(finish, SETTLE_GUARD);
  });
}
