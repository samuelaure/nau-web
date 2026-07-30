/* ═══════════════════════════════════════════════════════════════════════════
   Formulario de contacto → POST /api/contact
   ───────────────────────────────────────────────────────────────────────────
   Intercepta el envío (el <form> no lleva `action`: sin este script no
   ocurre nada al enviarlo). Si hay un código de referido guardado (ver
   store.js), viaja en el payload para que el aviso a Zazŭ lo incluya.
   ═══════════════════════════════════════════════════════════════════════════ */
import { toast } from './ui.js';
import { readReferral } from './store.js';
import { track } from './analytics.js';

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const successMsg = form.dataset.success;
  const errorMsg = form.dataset.error;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitBtn?.disabled) return;

    const data = Object.fromEntries(new FormData(form).entries());
    const referralCode = readReferral();
    const originalLabel = submitBtn?.textContent;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = submitBtn.dataset.sending || originalLabel;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, referralCode: referralCode || undefined }),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(body.error || 'request_failed');

      track('contact_submit', referralCode ? { referralCode } : undefined);
      toast(successMsg, 'ok');
      form.reset();
    } catch {
      toast(errorMsg, 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
}
