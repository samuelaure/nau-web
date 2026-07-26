# Actualizaciones desde `traspaso.md`

> Cronología de lo hecho desde que se escribió `docs/traspaso.md`
> (commit `045b043`, 22 de julio de 2026) hasta hoy. Termina con el
> **estado actual del sitio**, que ya no coincide en varios puntos con lo
> descrito en `traspaso.md` — ese documento quedó desactualizado por el
> giro de producto explicado más abajo.
>
> Última actualización: 26 de julio de 2026.

---

## 1. Cronología

### 23 de julio — navegación y .env
- **`chore`**: se empieza a ignorar todos los `.env` salvo `.env.example`.
- **`feat(nav)`**: el header gana un desplegable «Servicios» por nicho.

### 24 de julio — reserva de cita
- **`feat(booking)`**: primer popup de reserva de cita, con el iframe de
  Google Calendar cargado bajo demanda (lazy) al abrirlo.

### 25 de julio (madrugada) — contacto, diálogos, cuestionario
- **`feat(contact)`**: el formulario deja el flujo "resuelto" y pasa a su
  propia página `/contacto`, con dos vías lado a lado (reservar / escribir).
  Datos legales del responsable fijados a Samuel Aure / contacto@9nau.com.
- **`fix(dialog)`**: los popups (reserva y precios) se centran de verdad —
  el reset global `* { margin: 0 }` pisaba el `margin:auto` del `<dialog>`
  nativo. El iframe del calendario pasa a fondo blanco.
- **`fix(qualifier)`**: las dos preguntas se simplifican (sin cabecera
  introductoria, sin texto de ayuda); el escenario fija su altura al paso
  más alto para que la transición no desplace el contenido de abajo.
  Cambia el copy y orden de las opciones de nicho.

### 25 de julio (madrugada, cont.) — interruptor de lanzamiento
- **`feat(launch)`**: se introduce `LAUNCH_MINIMAL` en `site.js`. Con esto
  en `true`, todo el catálogo de ofertas (copy y precios, aún sin terminar)
  se apaga en todo el sitio para no retrasar el lanzamiento: portada, las
  12 combinaciones nicho×objetivo y `/ofertas` dejan de mostrar
  cuestionario, tarjetas de oferta y header/footer completos. Sólo queda
  visible Hero + Manifiesto + barra legal. Este interruptor **es la
  bisagra de todo lo que sigue**: el resto de la cronología ocurre con
  `LAUNCH_MINIMAL = true`.
- **`fix(qualifier)`**: se restauran los iconos de las opciones; la
  transición entre preguntas se escalona para que no se superpongan dos
  textos en pantalla.
- **`feat(home)`**: el hero y el manifiesto se rediseñan en tres bloques
  con CTA de diagnóstico; todos los CTA pasan a hablar de «diagnóstico».
- **`fix(dialogs)`**: el popup de reserva ocupa casi todo el alto de la
  ventana; se bloquea el scroll de fondo mientras hay un diálogo abierto.
- **`fix(qualifier)`**: se amplía el margen de seguridad del temporizador
  de transición (900 → 1300 ms) tras alargar la animación.

### 25 de julio (tarde) — incidente de despliegue en Hostinger
Una serie de commits encadenados para diagnosticar y resolver un 503 en
producción:
- Se intenta construir `dist/` como parte del arranque (`npm start`).
- Se detecta que Hostinger no corre un paso de build separado, así que se
  hace `server.js` auto-construir `dist/` si no existe, invocando el
  binario de Astro directamente con Node (sin `npx`, sin shell).
- Se añade temporalmente un servidor de diagnóstico que muestra el error
  real en el navegador si el arranque falla (para ver la causa sin acceso
  a logs de ejecución en el hosting).
- **Causa real identificada**: el preset de app "Other" de Hostinger
  (directorio de salida `dist`, archivo de entrada `server.js`) ya corre
  el build de forma nativa. Se retira todo el diagnóstico temporal y el
  auto-build; `server.js` vuelve a quedar idéntico a como estaba antes del
  incidente.

### 25 de julio (tarde) — separar home de /consulta
- **`feat(home)`**: home (`/`) pasa a tener su propia landing de
  "Tecnología" (velocidad de respuesta como diferencial), con su propio
  Hero y una cita de refuerzo. El cuestionario de nicho+objetivo y el
  contenido original ("Consultoría IA") se mueven intactos a `/consulta`.
  `Hero.astro` y `Manifesto.astro` dejan de tener contenido fijo importado
  y lo reciben por props, compartidos entre ambas landings.
- **`fix(seo)`**: se corrige el título/descripción por defecto, que se
  habían quedado con el copy de la landing anterior.

### 25–26 de julio — ronda de correcciones puntuales (esta conversación, antes del resumen)
- El servicio del desplegable pasa de "diagnóstico" a **"Consultoría IA"**.
- El calendario in-place (tras responder el cuestionario) se despoja de
  todo texto — queda el iframe solo.
- El calendario in-place pasa a ancho completo y alto fijo (980px / 90vh en
  móvil) para eliminar el scroll interno del iframe.

### 26 de julio — simplificación grande: header/footer siempre visibles y limpieza de copy
Ronda de correcciones más amplia, pedida explícitamente para **quitar toda
la complejidad condicional** que quedaba del planteamiento original de
`traspaso.md` (el de las 12 páginas por nicho+objetivo con header/footer
que sólo aparecían al resolver el cuestionario):

- **Header y Footer visibles desde el principio** en todas las páginas, no
  condicionados a responder el cuestionario. Se elimina el atributo
  `data-resolved`/`data-niche`/`data-goal` en `<html>` y todo el CSS que
  dependía de él (`Header.astro`, `Footer.astro`, `Base.astro`).
- `LegalBar` pasa de una variante por atributo runtime a una prop `bare`
  fijada en build, más simple y ya conocida por página.
- Se elimina la sección de reinicio del footer («Estás viendo el sitio
  para… · Reiniciar mi selección») y su lógica asociada en `ui.js`
  (handler `reset()`, import de `clearState`).
- `qualifier.js` se simplifica: al responder, monta directamente el
  calendario in-place (`mountInlineBooking`) sin pasar por el ya
  innecesario `showCalendar()` con etiquetas de nicho/objetivo.
- **Footer**: se quita la tagline («Lean systems. Elite quality. No
  excess.») y los enlaces de email/Telegram de la columna «Agencia»
  (queda sólo «Contacto»).
- **Hero (home)**: el eyebrow cambia de "Tecnología" a "Servimos a
  profesionales, contratistas y comercios...".
- **Popup de reserva**: se quita el título «Reserva el diagnóstico»; el
  iframe del calendario pasa a ocupar el panel desde arriba, con el botón
  de cerrar flotando sobre él.
- **Formulario de contacto**: se restauran (reescritos) los estilos de
  campo (`.field`, `.field__label`, `.field__input`, etc.), que se habían
  perdido en una limpieza anterior dejando el formulario sin diseño
  (bordes y tamaños por defecto del navegador).
- **Página /contacto**: nuevo copy en el bloque «La vía rápida»; Telegram
  y email se separan en una sección nueva «Otras vías», debajo, con su
  propia línea divisoria.
- **Cuestionario (home)**: se añade un eyebrow superior («Te llevamos
  directo a lo que te interesa») y la segunda pregunta cambia de
  «¿Qué es lo que más te importa ahora mismo?» a «¿Cuál es tu objetivo
  actual?».
- Verificado de punta a punta con Chrome real tras `astro build`: header/
  footer visibles desde la primera carga, footer sin email/Telegram/
  tagline/reinicio, popup sin título con calendario a pantalla completa,
  formulario de contacto con estilo consistente, página de contacto con
  las dos secciones separadas, cuestionario con el nuevo título y
  pregunta 2 — sin errores de consola.

Estos cambios de esta última ronda **están hechos en el árbol de trabajo,
sin commit todavía** (pendientes de confirmación explícita para subirlos).

---

## 2. Estado actual del sitio

El giro de fondo respecto a `traspaso.md` es que **el sitio se lanzó en
modo mínimo** (`LAUNCH_MINIMAL = true` en `src/data/site.js`) y ya no
existen ni las 12 páginas por nicho+objetivo, ni el catálogo de ofertas con
precios bloqueados, ni el candado de precios, ni la analítica de dos capas
descrita en la sección 3 de `traspaso.md` como pilar del proyecto. Todo
eso sigue en el código como piezas ya construidas pero apagadas/objetivo
futuro, no como lo que el visitante ve hoy.

**Lo que hay hoy, en producción y verificado:**

- **Dos landings independientes**, ambas con Header + Footer visibles
  desde la primera carga:
  - `/` (home): hero "Servimos a profesionales, contratistas y
    comercios...", manifiesto en tres bloques, y el cuestionario de dos
    preguntas (nicho → objetivo) al final.
  - `/consulta`: landing original de "Consultoría IA", mismo patrón de
    componentes con contenido propio.
- **El cuestionario ya no navega a ninguna parte**: al responder las dos
  preguntas, el calendario de reserva (Google Calendar embed) aparece
  in-place, a ancho y alto completos, sin texto alrededor. No hay páginas
  de nicho+objetivo generadas ni un `pushState` — eso está pendiente para
  cuando el catálogo de ofertas esté listo (`LAUNCH_MINIMAL = false`).
- **Popup de reserva** (botón "Obtén un diagnóstico" del header/footer/
  CTAs): mismo calendario de Google, sin título, iframe a pantalla casi
  completa, con botón de cerrar flotante.
- **`/contacto`**: página standalone (`bare`, sin Header/Footer del sitio,
  con su propia barra superior) con tres secciones en la columna
  izquierda — vía rápida (reservar), otras vías (Telegram + email) — y el
  formulario de contacto (→ Zazŭ → Telegram) a la derecha, ya con estilos
  propios consistentes con el resto del sitio.
- **Footer**: marca, blurb, CTA de diagnóstico y dos columnas de enlaces
  (Servicios: Consultoría IA · Agencia: Contacto). Sin tagline, sin email,
  sin Telegram, sin sección de reinicio.
- **Páginas legales** (`/legal/privacidad`, `/terminos`, `/cookies`):
  siguen con el banner de borrador pendiente de revisión legal (sin
  tocar en esta ronda).
- **Despliegue**: Hostinger, preset de app "Other" (directorio de salida
  `dist`, archivo de entrada `server.js`), sin pasos de build manuales ni
  diagnósticos temporales — `server.js` quedó limpio tras el incidente
  del 25 de julio.

**Lo que sigue apagado/pendiente** (construido pero no activo mientras
`LAUNCH_MINIMAL = true`): el catálogo de 20 ofertas con precios, las 12
páginas pre-generadas por nicho+objetivo, `/ofertas`, el candado de
precios vía cookie firmada, y la analítica de dos capas completa descrita
en `traspaso.md`. Reactivarlo es, según ese documento, cambiar el
interruptor a `false` y reconstruir — pero el copy de las ofertas y los
precios reales todavía no existen (ver `docs/contenido-pendiente.md`).

**Sin commitear todavía**: toda la ronda de simplificación del 26 de
julio (header/footer siempre visibles, limpieza del footer, popup,
formulario de contacto, `/contacto`, cuestionario) está en el árbol de
trabajo local, pendiente de que se pida explícitamente el commit.
