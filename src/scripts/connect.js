/* ═══════════════════════════════════════════════════════════════════════════
   9naŭ Connect — registro + sugerencia de código + confirmación in-place
   ───────────────────────────────────────────────────────────────────────────
   Sin cuenta ni sesión: se envía el formulario y la misma página muestra los
   enlaces de referido, sin redirección (ver
   docs/TEMP-Instrucciones-Dev-Connect.md, secciones 1 y 2).
   ═══════════════════════════════════════════════════════════════════════════ */
import { track } from './analytics.js';

const CODE_RE = /^[a-z0-9]{3,30}$/;
const CHECK_DEBOUNCE = 400;

const slugify = (s) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // quita tildes (marcas combinantes tras NFD)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 30);

export function initConnect() {
  const form = document.getElementById('connect-form');
  if (!form) return;

  const firstName = form.querySelector('[name="firstName"]');
  const lastName = form.querySelector('[name="lastName"]');
  const codeInput = form.querySelector('[name="code"]');
  const codeStatus = form.querySelector('[data-code-status]');
  const submitBtn = form.querySelector('button[type="submit"]');
  const confirmation = document.querySelector('[data-connect-confirmation]');

  const copy = {
    checking: form.dataset.codeChecking,
    available: form.dataset.codeAvailable,
    taken: form.dataset.codeTaken,
    invalid: form.dataset.codeInvalid,
    error: form.dataset.codeError,
  };

  let codeTouched = false;
  let checkTimer;
  let lastCheckedValue = '';

  function suggestCode() {
    if (codeTouched) return;
    codeInput.value = slugify(`${firstName.value} ${lastName.value}`);
    scheduleCheck();
  }

  firstName.addEventListener('input', suggestCode);
  lastName.addEventListener('input', suggestCode);

  codeInput.addEventListener('input', () => {
    codeTouched = true;
    // Normaliza en vivo: nada de espacios ni mayúsculas, aunque el usuario
    // pegue o escriba algo distinto a lo sugerido.
    const clean = slugify(codeInput.value);
    if (clean !== codeInput.value) codeInput.value = clean;
    scheduleCheck();
  });

  function scheduleCheck() {
    clearTimeout(checkTimer);
    const value = codeInput.value;
    if (!value) {
      setStatus('');
      return;
    }
    if (!CODE_RE.test(value)) {
      setStatus(copy.invalid, 'invalid');
      return;
    }
    setStatus(copy.checking, 'checking');
    checkTimer = setTimeout(() => checkAvailability(value), CHECK_DEBOUNCE);
  }

  async function checkAvailability(value) {
    lastCheckedValue = value;
    try {
      const res = await fetch(`/api/connect/check?code=${encodeURIComponent(value)}`);
      const data = await res.json();
      if (codeInput.value !== value || lastCheckedValue !== value) return; // ya cambió

      if (data.available) return setStatus(copy.available, 'available');
      // "unavailable" es el servicio caído/sin responder, no un código
      // tomado — mostrar "ya está en uso" ahí sería un falso negativo.
      if (data.reason === 'unavailable') return setStatus(copy.error, 'error');
      if (data.reason === 'invalid_format') return setStatus(copy.invalid, 'invalid');
      setStatus(copy.taken, 'taken');
    } catch {
      setStatus(copy.error, 'error');
    }
  }

  function setStatus(text, state) {
    codeStatus.textContent = text || '';
    codeStatus.dataset.state = state || '';
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitBtn?.disabled) return;

    const data = Object.fromEntries(new FormData(form).entries());
    const originalLabel = submitBtn?.textContent;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = submitBtn.dataset.sending || originalLabel;
    }

    try {
      const res = await fetch('/api/connect/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));

      if (res.status === 409 || body.error === 'code_taken') {
        setStatus(copy.taken, 'taken');
        throw new Error('code_taken');
      }
      if (!res.ok) throw new Error(body.error || 'request_failed');

      track('connect_register', { code: body.code });
      renderConfirmation(body);
    } catch {
      form.querySelector('[data-connect-error]').hidden = false;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });

  function renderConfirmation({ links }) {
    form.hidden = true;
    confirmation.hidden = false;

    const list = confirmation.querySelector('[data-links-list]');
    list.innerHTML = '';

    links.forEach((link) => {
      const li = document.createElement('li');
      li.className = 'connect-links__item';

      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.href.replace(/^https?:\/\//, '');
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'connect-links__url';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn--ghost connect-links__copy';
      btn.textContent = confirmation.dataset.copyLabel;
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(link.href).then(() => {
          btn.textContent = confirmation.dataset.copiedLabel;
          setTimeout(() => { btn.textContent = confirmation.dataset.copyLabel; }, 1800);
        });
      });

      li.append(a, btn);

      // Sólo los servicios con página propia para referidores llevan este
      // enlace (el general no aplica — ver server.js referralLinks()).
      if (link.moreInfoHref) {
        const more = document.createElement('a');
        more.href = link.moreInfoHref;
        more.textContent = confirmation.dataset.moreInfoLabel;
        more.className = 'connect-links__more';
        li.append(more);
      }

      list.appendChild(li);
    });
  }
}
