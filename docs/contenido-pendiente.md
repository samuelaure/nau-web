# Contenido pendiente

Todo lo estructural está construido y funcionando. Lo que falta es **copy**, y
está aislado en dos archivos para que puedas escribirlo sin tocar código.

- `src/data/catalog.js` — ofertas, tarjetas y precios
- `src/data/site.js` — hero, manifiesto, método, FAQ, contacto, legales

Tras cualquier cambio: `npm run build`.

---

## 1. Tarjetas de oferta — 40 textos

Cada una de las 20 ofertas tiene dos presentaciones. La misma oferta se ve
distinta según caiga en posición principal o secundaria.

Por cada oferta, en `catalog.js`:

| Campo | Dónde se ve | Estado |
|---|---|---|
| `tagline` | Bajo el nombre, en ambas tarjetas | 🟡 provisional |
| `primary.headline` | Titular grande de la tarjeta destacada | 🟡 provisional |
| `primary.body` | Párrafo de la tarjeta destacada | 🟡 provisional |
| `includes[]` | Viñetas de la tarjeta destacada (5 por oferta) | 🟡 provisional |
| `secondary.body` | Única frase de la tarjeta compacta | 🟡 provisional |

### Reparto por nicho

| Nicho | Ofertas | Tarjetas a escribir |
|---|---|---|
| Profesional | 5 | 10 |
| Negocio Local | 4 | 8 |
| Reformista | 4 | 8 |
| Otro (Servicios Generales) | 7 | 14 |
| **Total** | **20** | **40** |

> Ojo: aunque «Sitio web» aparece en los cuatro nichos, son **cuatro ofertas
> distintas** con copy y precio propios, tal como pediste. Escribirlas iguales
> desaprovecha justamente lo que hace especializada la experiencia.

---

## 2. Precios — 20 cifras

En `catalog.js`, campo `price` de cada oferta. Formato:

```js
price: precio(690, 'Implementación única · sin mensualidad obligatoria'),
```

Mientras `draft: true` (lo pone `precio()` automáticamente), el sitio muestra
la etiqueta **PRECIO PROVISIONAL** bajo la cifra. Cuando sean los definitivos,
quita ese flag editando el helper `precio()` al principio del archivo.

Los precios **nunca** se compilan al HTML ni al bundle: viven sólo en el
servidor y salen por `/api/prices`. Verificado — se puede comprobar con:

```bash
grep -r '"amount"' dist/     # no debe devolver nada
```

---

## 3. Método y FAQ — borradores completos

En `site.js`:

- `method.steps` — tres fases (diagnóstico → implementación → acompañamiento).
  Escritas como borrador coherente con el manifiesto. 🟡 revisar
- `faq.items` — cinco preguntas. La segunda («¿por qué no muestran los
  precios?») justifica el candado; conviene que la redactes tú. 🟡 revisar

En el respaldo del sitio anterior (`docs/respaldo-sitio-anterior.md`) hay cinco
FAQ ya probadas del plan web que quizá quieras reciclar.

---

## 4. Menú del header por nicho

En `catalog.js`, campo `menu` de cada nicho. Ahora los cuatro son idénticos
(Ofertas · Cómo trabajamos · Preguntas). La infraestructura para diferenciarlos
está lista: cambia el array del nicho y el header lo refleja solo, tanto en las
páginas pre-generadas como al responder el formulario.

---

## 5. Páginas legales

Los tres documentos están redactados con estructura RGPD completa. Faltan datos
que sólo tú tienes, marcados entre corchetes:

- `[razón social completa]`, `[RUT / NIF]`, `[dirección postal]`
- `[proveedor de alojamiento]` y `[región]` de los servidores
- `[jurisdicción]` y `[ciudad]` en términos

Además llevan un aviso naranja visible de «borrador pendiente de revisión
legal». **Quítalo sólo cuando un profesional los haya validado** — están en
`privacidad.astro`, `terminos.astro` y `cookies.astro`, buscando `lg__notice`.

---

## 6. Claves de analítica

En `.env`:

- `PUBLIC_POSTHOG_KEY` — crea el proyecto en **eu.posthog.com** (alojamiento UE,
  requisito de la política de privacidad que ya está escrita).
- `PUBLIC_CLARITY_ID` — clarity.microsoft.com, gratis e ilimitado.
- `PRICE_UNLOCK_SECRET` — obligatoria en producción.

Sin claves el sitio funciona y los eventos se imprimen en la consola del
navegador, así que puedes verificar el seguimiento antes de conectar nada.

### Eventos ya instrumentados

`qualifier_view` · `niche_selected` · `goal_selected` · `qualifier_back` ·
`qualifier_complete` · `qualifier_reset` · `price_gate_open` ·
`price_gate_submit` · `contact_submit` · `faq_open` · `cta_click`

Con `niche_selected` y `goal_selected` tendrás el embudo por nicho y objetivo
desde el primer día.

---

## 7. Detalles visuales opcionales

- **Fotografía o ilustración**: el diseño es tipográfico y aguanta bien sin
  imágenes, pero el hero admitiría una pieza gráfica a la derecha.
- **Modo oscuro**: los tokens están estructurados para añadirlo con una sola
  media query, si algún día lo quieres.
- **Favicon**: el actual es un «9» sobre fondo tinta, provisional hasta que
  cierres la identidad visual.
