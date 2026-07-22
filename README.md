# 9naŭ — sitio web

Sitio de **9naŭ**, consultoría de tecnología e IA. El contenido se adapta al
visitante según dos preguntas: **nicho** y **objetivo**.

```bash
npm install
npm run dev      # construye y levanta http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | `astro build` + servidor Express (todo funciona, incluida la API) |
| `npm run build` | Sólo genera `dist/` |
| `npm start` | Sólo sirve `dist/` (para producción) |
| `npm run dev:astro` | Servidor de Astro con recarga en caliente (sin `/api/*`) |

---

## Cómo funciona

Astro genera el sitio estático; Express sirve `dist/` y expone la API mínima
que el HTML estático no puede resolver solo.

### Las tres formas de llegar al contenido

| Situación | Qué pasa |
|---|---|
| **Primera visita** a `/` | Hero → manifiesto → las dos preguntas. Al responder, el contenido ocupa el sitio del formulario y la URL pasa a `/nicho/objetivo/` con `pushState`. **Sin recarga.** |
| **Visita repetida** a `/` | Un script bloqueante en el `<head>` lee la selección guardada y redirige a la página ya generada **antes del primer pintado**. Sin parpadeo. |
| **Enlace compartido, campaña o Google** | Las 12 combinaciones existen como HTML estático completo. Sin JavaScript, sin formulario. |

Las tres rutas muestran exactamente el mismo markup: la plantilla de tarjetas
(`src/lib/cards.js`) es **una sola** y se usa tanto en build como en el
navegador. Hay una prueba automatizada de esa igualdad en el flujo de
verificación.

### Rutas

```
/                          preguntas (estado inicial)
/{nicho}/{objetivo}/       12 combinaciones pre-generadas
/ofertas/                  catálogo completo (vía de escape)
/legal/{privacidad,terminos,cookies}/
/sitemap.xml
```

### API

| Endpoint | Para qué |
|---|---|
| `POST /api/contact` | Reenvía la consulta a Zazŭ → Telegram |
| `POST /api/unlock` | Registra el lead, emite la cookie firmada y devuelve los precios |
| `GET /api/prices` | Devuelve los precios si la cookie es válida (401 si no) |

---

## Decisiones que conviene no romper

**Los precios no están en el HTML.** No difuminados, no ocultos por CSS: no se
envían. `publicCatalog()` los elimina del catálogo que viaja al navegador y sólo
salen por `/api/prices` tras validar una cookie firmada con HMAC. Si algún día
un script del cliente importa `src/data/catalog.js` directamente, el candado
deja de existir — por eso el algoritmo de ordenamiento vive aparte, sin
dependencias, en `src/lib/order.js`.

```bash
grep -r '"amount"' dist/     # debe devolver vacío
```

**Analítica en dos capas.** La capa base (PostHog en modo memoria) no usa
cookies, no guarda IP y por tanto no requiere consentimiento: mide el 100 % del
tráfico. La capa 2 (Clarity + PostHog persistente) sólo se descarga si el
visitante acepta. Rechazar significa rechazar de verdad.

**`SCHEMA_VERSION`.** Está en `src/data/site.js`. Súbela cada vez que cambies un
`id` de nicho, objetivo u oferta: invalida los estados guardados y evita que
alguien con una selección obsoleta vea una página rota.

**Fuentes self-hosted.** Instrument Serif e Inter vienen por npm y se sirven
desde el propio dominio. Cargarlas desde el CDN de Google transmitiría la IP del
visitante a un tercero, incompatible con la política de privacidad publicada.

---

## Editar contenido

Todo el copy vive en dos archivos y no requiere tocar código:

- **`src/data/catalog.js`** — nichos, objetivos, ofertas, precios y orden
- **`src/data/site.js`** — hero, manifiesto, método, FAQ, contacto, legales

Añadir un nicho es añadir una entrada al array: las rutas, el sitemap, el
formulario y el menú se generan solos.

📄 **[docs/contenido-pendiente.md](docs/contenido-pendiente.md)** — checklist de
lo que falta por escribir
📄 **[docs/respaldo-sitio-anterior.md](docs/respaldo-sitio-anterior.md)** —
contenido del sitio previo al rebuild

---

## Variables de entorno

Copia `.env.example` a `.env`. En producción **`PRICE_UNLOCK_SECRET` es
obligatoria**: sin ella el servidor no arranca, porque la cookie de desbloqueo
sería falsificable.
