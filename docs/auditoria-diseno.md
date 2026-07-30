# Auditoría de diseño — julio 2026

> Recorrido visual de las 13 páginas del sitio (home, /consulta, las 8
> páginas de servicio, /contacto, /connect y una página legal) en desktop
> y móvil. **Documento de diagnóstico, no de ejecución** — salvo que se
> indique lo contrario, nada de esto se ha corregido todavía.
>
> Fecha: 30 de julio de 2026.

---

## En una frase

El sitio ya tiene un sistema de diseño sólido y coherente (tipografía,
color, espaciado, botones) — lo que falta es **densidad de detalle**: el
mismo patrón Hero+Manifiesto repetido 10 veces, un desplegable de
navegación que se quedó pequeño para 9 elementos, y cero imágenes o
elementos gráficos más allá de iconos de línea. Nada de esto es un
defecto grave; es exactamente lo que se espera de una "Capa 1" de
lanzamiento rápido (así lo llama el propio encargo de servicios). Esta
auditoría es el mapa de qué pulir en la Capa 2.

---

## 1. Desplegable "Servicios" del header — el ejemplo que diste

Hoy: `Header.astro`, columna principal con `padding: 0.6rem 0.7rem` por
ítem, `gap: 1px` entre ítems (prácticamente sin aire entre uno y otro),
ancho mínimo de columna `12rem`, sólo label + icono de 16px. Con 8 ítems
en la columna principal, se siente una lista comprimida, no una vitrina.

**Concreto para cuando se aborde:**
- Subir el `padding` del enlace a algo como `0.85rem 1rem` y el `gap`
  entre ítems a `0.35–0.5rem` (hoy es prácticamente 0).
- Subir `min-width` de columna de `12rem` a `17–18rem` para que quepa una
  sublínea sin romper a dos líneas todo el rato.
- Añadir una sublínea de descripción por servicio (una frase, ~6-8
  palabras) debajo del label, en `--t-xs` y `--ink-3` — como ya hace cada
  tarjeta de opción del cuestionario (`.opt__hint`), que es exactamente el
  patrón a imitar aquí. Requiere añadir un campo `blurb` (o `hint`) a cada
  entrada de `services` en `site.js`.
- El icono de "Presencia en redes" y el nuevo de "Connect" son el mismo
  (`broadcast`) — con la columna más ancha y la descripción como
  diferenciador esto pesa menos, pero si se puede, vale la pena variar el
  icono de Connect (algo tipo `arrow`/enlace/red de nodos) para que no se
  lean como la misma cosa a primera vista.
- La columna de White-label/Connect (aside) tiene sólo 2 ítems y se ve
  visualmente "flotando" con mucho aire vertical de sobra comparada con la
  columna principal de 8 — vale la pena decidir si esa columna debería
  tener `align-self` centrado verticalmente, o un tope de altura que
  iguale visualmente ambas columnas en vez de estirarse a la altura de la
  más larga.

## 2. El patrón Hero + Manifiesto, repetido 10 veces

Home, /consulta y las 8 páginas de servicio comparten exactamente los
mismos dos componentes con sólo el texto cambiado: eyebrow → título →
subtítulo → CTA, luego tres bloques numerados → pregunta de cierre → CTA.
Es coherente y fue la decisión correcta para lanzar rápido (Capa 1), pero
navegando de una página de servicio a otra, la sensación es "es la misma
página con otro texto" — nada en el layout, color de acento, o
composición distingue a `/automatizacion` de `/seo-local` salvo la
palabra clave.

Ideas para diferenciar sin rehacer el sistema:
- Un ícono grande de línea (mismo lenguaje que `icons.js`) propio de cada
  servicio, como elemento gráfico en el hero — hoy el hero es 100% texto.
- Variar cuál de los tres bloques numerados lleva el color ocre en el
  índice, o introducir un segundo acento de color por familia de servicio
  (ej. los de "presencia digital" en una familia, los de "operación
  interna" en otra) — arriesgado si no se hace con cuidado, pero es una
  palanca que el sistema de tokens ya soporta (`--ochre`, `--pine` como
  únicos acentos hoy).
- Al menos una imagen o composición visual por página de servicio (una
  captura de producto, un diagrama simple, algo) — ahora mismo **no hay
  ninguna imagen en todo el sitio**, sólo iconos de línea y el degradado
  ocre del hero. Es sobrio a propósito, pero en la Capa 2 vale la pena
  evaluar si el "cero imágenes" sigue sirviendo o empieza a sentirse
  vacío, especialmente en las páginas de servicio que vende algo concreto
  y visual (ej. `/web`, `/redes`).

## 3. Iconografía

`src/lib/icons.js` tiene 16 iconos de línea, bien ejecutados y
consistentes entre sí — es un buen sistema. Dos notas:
- Ya está bastante ajustado: sólo 16 iconos para cubrir header, footer,
  cuestionario, dropdown, y ahora 9 servicios + Connect. Cualquier
  servicio nuevo futuro competirá por un icono ya usado en otro contexto
  (ver nota de "Presencia en redes"/"Connect" arriba).
- No hay ningún icono a mayor tamaño en ningún hero o sección — todos son
  16-20px, funcionales, nunca decorativos/protagonistas. Podría ser una
  palanca barata para diferenciar páginas de servicio (ver punto 2) sin
  necesidad de fotografía real.

## 4. Motion — dependencia del scroll-reveal

Casi todo el contenido bajo el hero (bloques del manifiesto, pregunta de
cierre, CTA final, tarjetas de White-label) usa la clase `.reveal`
(opacity 0 → 1 vía `IntersectionObserver`, ver `ui.js`). Es una animación
bien resuelta — pero significa que **el CTA de cierre de cada página**
(la conversión, no un detalle decorativo) sólo se pinta cuando el
visitante hace scroll hasta ahí y el observer dispara. Con `overflow`
raro, un salto de foco por teclado directo al botón, lectores de pantalla
que no disparan scroll, o un fallo silencioso de JS, ese CTA nunca se
vuelve visible (`opacity:0` es el estado por defecto en CSS, sin `<noscript>`
de respaldo salvo en el cuestionario). Vale la pena decidir a propósito
si el CTA final de cada página debería quedar exento de `.reveal` — visible
siempre, animando sólo el resto del bloque.

*(Nota aparte, no es un bug de producción: durante esta auditoría un
scroll programático demasiado rápido en las capturas dejó por un momento
esas secciones en `opacity` intermedia — confirmado con scroll normal que
el contenido aparece bien. Pero expone la misma fragilidad de fondo: el
único camino a "visible" pasa por scroll + JS.)*

## 5. Formularios — ya bien resueltos, dos matices

`ContactForm.astro` y el formulario de `/connect` comparten el mismo
lenguaje de campos (`.field`, `.field__input`, focus con anillo verde) —
correcto y consistente. Dos cosas menores:
- Cada uno define sus propios estilos de campo de forma escopeada
  (duplicados letra por letra entre `ContactForm.astro` y
  `connect.astro`). Si aparece un tercer formulario, vale la pena
  extraerlo a una única fuente (un include de estilos o un componente
  `Field.astro`) antes de que la duplicación crezca a tres copias.
- El estado de error del formulario de contacto (`toast`) y el de
  Connect (`<p data-connect-error>` fijo bajo el botón) usan dos
  mecanismos distintos de feedback — no es incorrecto, pero vale
  unificar el patrón cuando se retome esta pantalla.

## 6. Header dropdown — impacto en /whitelabel y /connect

Ambas páginas tienen contenido considerable bajo el hero (secciones
extra en whitelabel, formulario largo en connect) pero comparten el mismo
header con un desplegable de 8+2 ítems — en pantallas de 1280px de ancho
o menos, abrir "Servicios" con el menú de dos columnas puede acercarse al
borde del viewport. No se verificó overflow horizontal en esta ronda;
vale la pena revisar en 1280px y 1024px cuando se ajuste el ancho del
desplegable (ver punto 1).

## 7. Móvil

Correcto en general (una sola columna, header en acordeón, formularios
apilados). Sin problemas de overflow detectados. Mismo comentario del
punto 4 aplica aquí: el menú de servicios en móvil es una lista plana
larga (9 ítems + Contacto + CTA) dentro del panel desplegado — con
descripciones añadidas (punto 1) esa lista crecerá bastante en alto; vale
la pena considerar en ese momento si conviene colapsar por categoría o
mantener plana.

## 8. Páginas legales

Visualmente correctas y consistentes con el resto del sitio (misma
tipografía, misma barra superior). El banner naranja de "borrador
pendiente de revisión legal" es intencional y ya está documentado aparte
— no es un tema de diseño, es de contenido/legal.

---

## Priorización sugerida

**Rápido y de alto impacto (Capa 1.5, antes de sumar más servicios):**
1. Desplegable del header — ancho, aire, sublíneas (punto 1).
2. Eximir el CTA final de cada página del scroll-reveal (punto 4).

**Con más tiempo (Capa 2):**
3. Diferenciar visualmente las páginas de servicio (punto 2).
4. Unificar los estilos de campo de formulario en una sola fuente (punto 5).
5. Revisar overflow del dropdown en viewports intermedios (punto 6).

**Inversión de contenido, no de código:**
6. Primera ronda de imágenes/ilustraciones donde el texto solo ya se
   siente insuficiente (páginas de servicio, principalmente).
