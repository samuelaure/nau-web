# Traspaso — rebuild del sitio de 9naŭ

> **Documento autocontenido.** Cárgalo como contexto en cualquier conversación
> nueva y tendrás todo lo necesario para continuar el trabajo sin depender de
> la conversación en la que se construyó.
>
> Última actualización: 24 de julio de 2026.

---

## 1. Qué es este proyecto

Sitio web de **9naŭ**, consultoría de tecnología e IA. Es un **rebuild completo
desde cero**: identidad visual, contenido, estructura y stack. El sitio anterior
(agencia genérica + una landing de oferta web) se descartó por completo; su
contenido quedó respaldado en [`respaldo-sitio-anterior.md`](respaldo-sitio-anterior.md).

**La idea central:** el contenido se adapta al visitante según dos preguntas de
selección única —**nicho** y **objetivo**— para mostrar sólo lo relevante y
proyectar una imagen especializada.

Repositorio: `c:\Users\Sam\code\websites\nau-web` · rama `main` · dominio `9nau.com`

---

## 2. El comportamiento que se pidió

Referencia de UX: **Typeform**. Una sola pregunta visible; al responder, la
pregunta actual sube y sale por arriba mientras la siguiente sube desde abajo,
**a la vez**. Al volver atrás la dirección se invierte.

Estructura del sitio:

1. **Hero** — idéntico para todos
2. **Refuerzo + diferencial** — idéntico para todos
3. **Formulario condicional** — pregunta 1 (nicho) → pregunta 2 (objetivo)

Al responder la segunda pregunta, **el contenido ocupa el sitio del formulario**
con la misma animación. No queda rastro de las preguntas: la página se ve como
si siempre hubiera sido así. Además aparecen el **header** y el **footer**, que
antes no existían.

Reglas acordadas:

- La selección **persiste 30 días** y luego caduca sola.
- El visitante puede **reiniciarla manualmente** desde el pie.
- Antes de responder, lo único al final del documento es la **barra legal**
  (privacidad, términos, cookies).
- El **menú del header es variable por nicho**.
- Hay una **vía de escape** («Ver todas las ofertas») al final del sitio,
  deliberadamente separada del formulario.

---

## 3. Decisiones tomadas y por qué

Estas son las decisiones de fondo. Cambiar alguna implica rehacer trabajo, así
que conviene entender el motivo antes de tocarlas.

### 3.1 Sin recarga, pero con URL real

Al responder **no se recarga la página**: el contenido se pinta en sitio y la
URL pasa a `/nicho/objetivo/` mediante `pushState`.

Al mismo tiempo, esas 12 URLs **existen como páginas estáticas reales**
pre-generadas. Eso resuelve el problema grande del planteamiento original: si el
contenido sólo existiera tras responder, Google no vería nada. Con esto:

- Google indexa 12 páginas con contenido real, título y meta propios.
- Un enlace compartido por WhatsApp llega al contenido ya resuelto.
- Cada anuncio puede apuntar a su variante.
- Los mapas de calor se agrupan por URL, así que salen separados por
  nicho+objetivo en vez de mezclados e inútiles.

### 3.2 Tres caminos, un solo resultado

| Situación | Qué ocurre |
|---|---|
| **Primera visita** a `/` | Ve el formulario. Al responder, contenido en sitio + `pushState`. Sin recarga. |
| **Visita repetida** a `/` | Un script bloqueante en el `<head>` lee la selección guardada y hace `location.replace()` a la página pre-generada **antes del primer pintado**. Sin parpadeo, sin renderizado en cliente. |
| **Enlace, campaña o Google** | Recibe HTML estático completo. Sin JavaScript, sin formulario. |

### 3.3 Plantilla única

El HTML de las tarjetas de oferta lo genera **un solo módulo**
(`src/lib/cards.js`), usado tanto en build (Astro) como en el navegador. No hay
dos plantillas que puedan desincronizarse. **Verificado automáticamente**: el
markup pintado en cliente es idéntico byte a byte al servido por el servidor.

### 3.4 El candado de precios es real

Se descartó el difuminado por CSS: si el precio está en el HTML, cualquiera lo
lee con el inspector —y quien más lo intentará es la competencia—.

Los precios **no se envían**. `publicCatalog()` los elimina del catálogo que
viaja al navegador; sólo salen por `/api/prices` tras validar una cookie firmada
con HMAC-SHA256 y comparación en tiempo constante.

**Comprobación:** `grep -r '"amount"' dist/` debe devolver vacío.

⚠️ Para que siga siendo cierto, el algoritmo de ordenamiento vive aparte y **sin
dependencias** en `src/lib/order.js`. Si algún script del cliente importara
`src/data/catalog.js` directamente, los precios acabarían en el bundle y el
candado dejaría de existir.

El desbloqueo es **global**: un formulario y quedan visibles todos los precios.
Pedirlo dos veces sólo hace que la gente se vaya.

### 3.5 Analítica en dos capas (la clave del cumplimiento)

Había una tensión real: medir todo **y** que rechazar cookies signifique
rechazarlas de verdad. Si toda la analítica va tras el consentimiento, se pierde
el 40-60 % de las visitas —justo las de la gente más desconfiada—.

| Capa | Qué mide | Consentimiento | Cobertura |
|---|---|---|---|
| **1 — PostHog en modo memoria** | Visitas, origen del tráfico, selecciones del formulario, clics, conversiones | **No requiere** (sin cookies, sin IP, sin identificador persistente) | 100 % |
| **2 — Clarity + PostHog persistente** | Mapas de calor, grabaciones de sesión, identidad entre visitas | **Sí** | Parcial |

Rechazar degrada la capa 2 y no afecta a la 1. Se cumple de verdad sin quedarse
ciego. Contrapartida asumida: «visitantes únicos» es aproximado.

PostHog va alojado en la UE (`eu.i.posthog.com`). Clarity **no se descarga**
si el visitante rechaza —no es que se cargue y no mida—.

### 3.6 `localStorage` del nicho no requiere consentimiento

Recordar la elección que el propio usuario hizo es **almacenamiento funcional
estrictamente necesario** para entregar el servicio que pidió (art. 5.3 ePrivacy),
misma categoría que recordar el idioma. Va declarado en la política de cookies
pero no se bloquea si rechaza.

### 3.7 Fuentes self-hosted

Instrument Serif + Inter vienen por npm y se sirven desde el propio dominio.
Cargarlas del CDN de Google transmitiría la IP del visitante a un tercero, lo
que es incompatible con la política de privacidad publicada.

### 3.8 Formulario de leads y RGPD

Responder a quien te contacta es **interés legítimo**: no hace falta casilla de
consentimiento. Enviarle marketing después **sí** exige un opt-in explícito,
separado y desmarcado. Están implementados como dos cosas distintas; mezclarlos
es justo lo que se sanciona.

---

## 4. Stack y arquitectura

**Astro 7 (salida estática) + Express delante.** Astro genera `dist/`; Express
lo sirve y expone la API mínima. Se conservó intacta la integración con **Zazŭ**
(→ Telegram al admin) que ya funcionaba.

### Rutas

```
/                          preguntas (estado inicial)
/{nicho}/{objetivo}/       12 combinaciones pre-generadas
/ofertas/                  catálogo completo (vía de escape)
/legal/{privacidad,terminos,cookies}/
/sitemap.xml  ·  /robots.txt
```

### API

| Endpoint | Para qué |
|---|---|
| `POST /api/contact` | Reenvía la consulta a Zazŭ → Telegram |
| `POST /api/unlock` | Registra el lead, emite la cookie firmada, devuelve los precios |
| `GET /api/prices` | Devuelve los precios si la cookie es válida (401 si no) |

Ambos POST llevan honeypot y limitador por IP (5 peticiones/minuto).

### Estructura de archivos

```
astro.config.mjs
server.js                    Express: dist/ + API + cookie firmada
src/
  data/
    catalog.js               ★ nichos, objetivos, ofertas, precios, orden
    site.js                  ★ hero, manifiesto, método, FAQ, contacto, legales
  lib/
    order.js                 algoritmo de ordenamiento (SIN dependencias)
    resolve.js               ídem + catálogo real (build y servidor)
    cards.js                 plantilla ÚNICA de tarjetas
    icons.js                 iconos SVG inline
  layouts/     Base.astro (arranque anti-parpadeo) · Legal.astro
  components/  Header · Hero · Manifesto · Qualifier · Offers · Method ·
               Faq · Contact · Footer · LegalBar · CookieBanner ·
               PriceDialog · ResolvedContent · EscapeHatch · CatalogData · Logo
  pages/       index · [niche]/[goal] · ofertas · legal/* · sitemap.xml.js
  scripts/     main · qualifier · store · prices · consent · analytics · ui
  styles/      tokens.css · base.css · components.css
docs/          traspaso.md · contenido-pendiente.md · respaldo-sitio-anterior.md
```

★ = los dos únicos archivos que hay que tocar para editar contenido.

### Puntos frágiles ya resueltos en el formulario

Son los bugs clásicos de este patrón. Están resueltos y anotados en el código;
si alguien refactoriza `qualifier.js`, que no los reintroduzca:

- **Doble avance** — un `locked` bloquea toda entrada durante la transición.
  Verificado con triple clic rápido.
- **`transitionend` que nunca llega** (pestaña en segundo plano) — `Promise.race`
  contra un temporizador de 900 ms. Sin esto el formulario se traba para siempre.
- **Salto de altura** — el escenario anima su altura entre pasos y el panel
  activo vuelve al flujo normal al terminar, para autoajustarse.
- **Foco huérfano** — el panel saliente recibe `inert`; el entrante recibe el
  foco con `preventScroll`.
- **Botón atrás del navegador** — `popstate` deshace la respuesta en vez de
  sacar al visitante del sitio, y borra el estado guardado.
- **Sin JavaScript** — un `<noscript>` ofrece las 12 combinaciones como enlaces
  reales, así que el sitio es navegable y los rastreadores las descubren.

### `SCHEMA_VERSION`

En `src/data/site.js`. **Súbela cada vez que cambies un `id`** de nicho,
objetivo u oferta: invalida los estados guardados en los navegadores y evita que
alguien con una selección obsoleta vea una página rota.

---

## 5. El modelo de contenido

### Nichos y objetivos (4 × 3 = 12 combinaciones)

| Nicho (`id`) | Objetivos (`id`) |
|---|---|
| **Profesional** (`profesional`) | Atender a distancia (`distancia`) · Automatizar lo repetitivo (`automatizar`) · Quiero un diagnóstico (`diagnostico`) |
| **Negocio Local** (`negocio-local`) | Que me encuentren (`encontrar`) · Presencia en redes (`redes`) · Quiero un diagnóstico (`diagnostico`) |
| **Reformista** (`reformista`) | Más obras y presupuestos (`obras`) · Presencia que dé confianza (`presencia`) · Quiero un diagnóstico (`diagnostico`) |
| **Otro** (`general`) | Vender más (`vender`) · Liberar tiempo (`tiempo`) · Entender qué me conviene (`entender`) |

Cada nicho tiene **su propio set de objetivos**, así que la pregunta 2 se
construye tras responder la 1.

### Ofertas — 20 en total

Aunque «Sitio web» o «AI Consulting» aparecen en varios nichos, son **ofertas
distintas** con copy y precio propios (decisión explícita del cliente).

| Nicho | Nº | Ofertas |
|---|---|---|
| Profesional | 5 | Consultas por Internet · AI Consulting · Automatización · Mantenimiento · Sitio web |
| Negocio Local | 4 | SEO local + GBP · Presencia en redes · Sitio web · AI Consulting |
| Reformista | 4 | SEO local + GBP · Sitio web · Presencia en redes · AI Consulting |
| Otro | 7 | AI Consulting · Automatización · Migración de plataforma · Sitio web · SEO local + GBP · Presencia en redes · Mantenimiento |

### Cómo funciona el orden

El objetivo **no cambia qué ofertas existen**, sólo su prioridad. La primera se
muestra como **tarjeta principal** (grande, con viñetas de lo incluido); el
resto como **tarjetas secundarias** (compactas). Cada oferta tiene copy propio
para cada una de las dos presentaciones.

**Regla importante:** `order` sólo declara prioridad. Las ofertas del nicho que
un objetivo no mencione **se añaden al final** en el orden del catálogo. Así una
tabla incompleta nunca hace desaparecer una oferta. Ejemplo real: `general` tiene
7 ofertas pero sus tablas listan 5; las 2 restantes se añaden solas.

### Objetivo sintético `catalogo`

«Ver todas las ofertas» equivale a nicho `general` + objetivo `catalogo`. No
aparece nunca como opción de la pregunta 2; sólo se alcanza desde `/ofertas/` y
desde el enlace del final del sitio.

---

## 6. Identidad visual

Sobria y editorial, sin ornamentación y sin caer en minimalismo vacío. La
jerarquía la construyen la tipografía y las líneas, no las sombras ni los
degradados.

- **Papel** cálido `#fbfaf7` con grano fino en SVG data-URI (cero peticiones)
- **Tinta** casi negra `#16161a`
- **Verde pino** `#1b4d42` como color de marca
- **Ocre** `#a66a28` como acento puntual (índices, la «9» del logo, estados)
- **Display:** Instrument Serif · **Texto:** Inter Variable — ambas self-hosted
- Sin bordes de cápsula, sin sombras difusas, sin degradados decorativos
- Sólo tema claro. Los tokens están estructurados para añadir oscuro con una
  media query si algún día se quiere.

---

## 7. Estado de verificación

Se condujo el sitio de punta a punta con un navegador real (Chrome headless).
Todo lo siguiente está **comprobado, no asumido**:

| Comprobación | Resultado |
|---|---|
| Header y footer ocultos hasta responder (barra legal sí visible) | ✓ |
| Altura del escenario animada entre pasos | ✓ 503 → 416 px |
| Paso 1 queda `inert` al avanzar | ✓ |
| Triple clic rápido no rompe la máquina de estados | ✓ |
| **Plantilla cliente === plantilla servidor** | ✓ idénticas |
| Orden de ofertas correcto según la tabla | ✓ |
| Visita repetida a `/` redirige antes de pintar | ✓ |
| Reinicio desde el pie borra estado y vuelve al formulario | ✓ |
| Cookie de precios falsificada | ✓ 401 |
| Precios presentes en el build | ✓ **cero** |
| Peticiones a dominios externos en el HTML | ✓ ninguna |
| Desbordamiento horizontal en móvil (390 px) | ✓ 0 px |
| Errores de consola | ✓ ninguno |

**Dos bugs encontrados y corregidos** durante esa verificación:

1. El botón «Ver precio» seguía visible tras desbloquear: el atributo `hidden`
   sólo aplica `display:none` desde la hoja del navegador y una regla de autor
   lo anulaba. Se añadió `[hidden] { display: none !important; }` como red de
   seguridad global.
2. El banner de cookies tapaba las opciones del formulario, y en móvil ocupaba
   media pantalla. Se compactó en móvil, se retrasó 900 ms su aparición y se
   añadió `padding-bottom` al documento mientras está visible.

Peso del build: **938 KB** en total, 17 páginas.

---

## 8. Lo que falta

Todo lo estructural está construido y funcionando. **Lo que falta es copy**, y
está aislado en dos archivos de datos. Detalle completo en
[`contenido-pendiente.md`](contenido-pendiente.md). Resumen:

| Pendiente | Volumen | Dónde |
|---|---|---|
| **Tarjetas de oferta** | 40 textos (20 ofertas × 2 presentaciones) | `src/data/catalog.js` |
| **Precios reales** | 20 cifras | `src/data/catalog.js` |
| **Método y FAQ** | Revisar borradores | `src/data/site.js` |
| **Menú del header por nicho** | Decidir qué los diferencia | `src/data/catalog.js` |
| **Datos legales** | Razón social, RUT/NIF, domicilio, jurisdicción | `src/pages/legal/*` |
| **Claves de analítica** | PostHog (UE) + Clarity + secreto de precios | `.env` |

### Avisos que no hay que pasar por alto

⚠️ **Las tres páginas legales llevan un banner naranja visible de «borrador
pendiente de revisión legal».** No lo quites hasta que un profesional las valide.
Están en los tres `.astro` de `src/pages/legal/`, buscando la clase `lg__notice`.

⚠️ **Los precios actuales son cifras de relleno.** El sitio los marca como
«PRECIO PROVISIONAL» mientras `draft: true`. Ese flag lo pone automáticamente el
helper `precio()` al principio de `catalog.js`.

⚠️ **`PRICE_UNLOCK_SECRET` es obligatoria en producción.** Sin ella el servidor
no arranca a propósito, porque la cookie de desbloqueo sería falsificable.

### Eventos de analítica ya instrumentados

`qualifier_view` · `niche_selected` · `goal_selected` · `qualifier_back` ·
`qualifier_complete` · `qualifier_reset` · `price_gate_open` ·
`price_gate_submit` · `contact_submit` · `faq_open` · `cta_click`

Con `niche_selected` y `goal_selected` hay embudo por nicho y objetivo desde el
primer día.

---

## 9. Cómo trabajar en el proyecto

```bash
npm install
npm run dev      # astro build + Express en http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Build + servidor completo (incluye la API) |
| `npm run build` | Sólo genera `dist/` |
| `npm start` | Sólo sirve `dist/` (producción) |
| `npm run dev:astro` | Recarga en caliente de Astro, **sin** `/api/*` |

**Añadir un nicho** = añadir una entrada al array de `catalog.js`. Las rutas, el
sitemap, el formulario, el menú y el sitio se generan solos. Recuerda subir
`SCHEMA_VERSION`.

### Documentos del proyecto

| Archivo | Contenido |
|---|---|
| `README.md` | Arranque rápido y arquitectura |
| `docs/traspaso.md` | **Este documento** — contexto completo |
| `docs/contenido-pendiente.md` | Checklist de copy por escribir |
| `docs/respaldo-sitio-anterior.md` | Contenido íntegro del sitio previo |

---

## 10. Contactos e infraestructura

- **Email:** hola@9nau.com · **Telegram:** @samuelaure
- **Zazŭ** (Hetzner) recibe los formularios y avisa por Telegram — variables
  `ZAZU_URL` y `NAU_WEB_WEBHOOK_SECRET`
- **nau-web** se despliega en Hostinger
- Tagline heredada del sitio anterior y conservada:
  *«Lean systems. Elite quality. No excess.»*
