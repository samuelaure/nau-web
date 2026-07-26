# Contenido del sitio web

> Volcado completo de todos los textos que muestra el sitio hoy, tal como
> viven en el código (`src/data/site.js`, `src/data/catalog.js` y las
> páginas `.astro`). Es un documento de **lectura**, no de edición: para
> cambiar cualquier texto, edita el archivo indicado entre paréntesis — no
> este documento.
>
> Última actualización: 26 de julio de 2026.

---

## 1. Marca (`src/data/site.js` → `brand`)

| Campo | Valor |
|---|---|
| Nombre | 9naŭ |
| Titular legal | Samuel Aure |
| Dominio | 9nau.com |
| Email | contacto@9nau.com |
| Telegram | @samuelaure (`https://t.me/samuelaure`) |
| Tagline (sin usar en pantalla) | «Lean systems. Elite quality. No excess.» |
| Descriptor | Consultoría IA y tecnología |

## 2. SEO por defecto (`seo`)

- **Título:** 9naŭ — Sé el negocio que responde primero
- **Descripción:** Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo — antes de que el cliente llame a la competencia.

## 3. Reserva de cita (`booking`)

- **Botón/enlace:** Reserva el diagnóstico
- **Enlace de fallback (sin JS):** Abrir el calendario en una pestaña nueva
- Los CTA del sitio que abren el calendario dicen **«Obtén un diagnóstico»**
  (header, footer) o **«Empieza por un diagnóstico»** / **«Ver horarios
  disponibles»** según la sección.

---

## 4. Home — `/` (`heroHome`, `manifestoHome`, `src/pages/index.astro`)

### Hero
- **Eyebrow:** Servimos a profesionales, contratistas y comercios...
- **Título:** Sé el negocio que responde primero
- **Subtítulo:** Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo — antes de que el cliente llame a la competencia.
- **CTA:** Obtén un diagnóstico

### Manifiesto
**Cita de refuerzo:** «La mayoría de las ventas no se pierden por precio. Se pierden por tardar en responder.»

**Bloque 01 — Cada minuto que pasa, la venta se aleja.**
- Mientras más tiempo te tomas en responder, menos probabilidades de llegar primero a la conversación.
- Identificamos dónde se te va ese tiempo, y cuánto te está costando cada mes.

**Bloque 02 — Te decimos qué arreglar primero y qué le encaja a tu negocio.**
- No llegamos con una herramienta bajo el brazo buscando dónde encajarla.
- Miramos tu proceso completo y te decimos, en orden, qué corregir primero para que dejes de perder al cliente que ya te contactó.

**Bloque 03 — Te llevas una visión actual de tu negocio con nuevas perspectivas.**
- Un diagnóstico no es una lista de tareas — es ver tu negocio con ojos nuevos: qué está funcionando, qué se quedó atrás, y qué deberías estar haciendo ya.
- Esa claridad es tuya, la ejecutes con nosotros o no.

**Pregunta de cierre:** ¿Te llegan clientes y aun así te faltan ventas?
> Si ya tienes gente escribiéndote, llamando o entrando a cotizar, y aun así el mes no cierra como debería, el problema no es de tráfico. Es de lo que pasa después del primer contacto.

**CTA de cierre:** Empieza por un diagnóstico

### Cuestionario (mismo componente, ver sección 6)

---

## 5. /consulta (`heroConsulta`, `manifestoConsulta`, `src/pages/consulta.astro`)

Landing original de "Consultoría IA" — sin cuestionario, sólo Hero + Manifiesto.

- **Título de pestaña:** Consultoría — 9naŭ
- **Descripción SEO:** Auditamos tu operación, te decimos qué tecnología te conviene de verdad y nos quedamos hasta que el sistema esté en uso.

### Hero
- **Eyebrow:** Consultoría IA
- **Título:** La tecnología solo crea valor cuando encaja con tu negocio
- **Subtítulo:** Deja de comprar herramientas sueltas. Te ayudamos a decidir qué implementar, qué ignorar y cómo hacer que tu equipo realmente lo utilice.
- **CTA:** Obtén un diagnóstico

### Manifiesto
**Bloque 01 — No necesitas seguir la novedad.**
- Cada semana aparecen nuevas herramientas y tecnologías.
- Lo importante no es conocerlas todas, sino saber cuáles generan valor para tu negocio y cuáles puedes ignorar sin culpa.

**Bloque 02 — Todo empieza con una auditoría.**
- La mayoría de las empresas implementan primero y entienden después.
- Nosotros hacemos lo correcto: comprendemos tu operación, detectamos oportunidades de desarrollo y solo entonces definimos qué merece ser implementado.

**Bloque 03 — La tecnología sigue al negocio.**
- Una herramienta no corrige un proceso mal diseñado.
- Definimos en plano cómo debería funcionar la solución y después elegimos la tecnología adecuada para hacerla realidad.

**Pregunta de cierre:** ¿Cuándo tiene sentido pedir un diagnóstico?
> Cuando sabes que tu negocio puede funcionar mejor, pero no tienes la claridad ni la certeza de cómo lograrlo. Sólo sabes que debes seguir buscando hasta encontrar una nueva perspectiva.

**CTA de cierre:** Obtén el diagnóstico

---

## 6. Cuestionario de dos preguntas (`qualifier`, `catalog.js`, `Qualifier.astro`)

Vive en home (`/`), debajo del manifiesto. Al responder, el calendario de
reserva aparece in-place — no hay páginas de nicho+objetivo todavía.

- **Eyebrow superior:** Te llevamos directo a lo que te interesa
- **Intro (sólo dato, no se pinta en pantalla actualmente):** Dos preguntas y el resto del sitio se ajusta a tu caso. Sin registro, sin email.
- **Botón volver:** Volver

### Pregunta 1 — ¿Qué tipo de negocio tienes?
*(ayuda, sólo dato: Elige la opción más cercana. Podrás cambiarla en cualquier momento.)*

| Opción | Pista |
|---|---|
| **Profesional independiente** | Consulta, estudio o práctica propia. Psicología, derecho, salud, coaching, asesoría. |
| **Reforma y obra** | Reformas, construcción, instalaciones y oficios. Trabajas por presupuesto y por obra. |
| **Negocio local** | Local, tienda o servicio con clientes de tu zona. Restauración, retail, estética, taller. |
| **Otro** | — |

### Pregunta 2 — ¿Cuál es tu objetivo actual?
*(ayuda, sólo dato: Esto define qué te mostramos primero.)*

**Si elegiste Profesional independiente:**
- Quiero atender a distancia y dejar de depender de lo presencial
- Quiero automatizar el trabajo repetitivo de mi consulta
- No lo tengo claro — quiero un diagnóstico

**Si elegiste Reforma y obra:**
- Conseguir más obras y presupuestos
- Tener una presencia digital que dé confianza
- No lo tengo claro — quiero un diagnóstico

**Si elegiste Negocio local:**
- Que me encuentren cuando buscan en Google y en el mapa
- Que mi negocio tenga presencia real en redes sociales
- No lo tengo claro — quiero un diagnóstico

**Si elegiste Otro:**
- Quiero vender más y conseguir más clientes
- Quiero liberar tiempo y dejar de hacerlo todo a mano
- Quiero entender qué tecnología me conviene

### Sin JavaScript
> Este cuestionario necesita JavaScript. Mientras tanto, puedes reservar directamente.
> [Reserva el diagnóstico ↗]

---

## 7. Servicios (`services` — desplegable del header y columna del footer)

- **Consultoría IA** (único servicio mientras no exista el catálogo completo; enlaza directo a la reserva).

## 8. Header (`Header.astro`)

- Logo → `/`
- Desplegable **Servicios** → Consultoría IA
- Enlace **Contacto** → `/contacto`
- CTA **Obtén un diagnóstico**

## 9. Popup de reserva (`BookingDialog.astro`)

Sin título — sólo el calendario de Google (embed) llenando el panel, botón
de cerrar flotante arriba a la derecha, y debajo del iframe:
- **Enlace de respaldo:** Abrir el calendario en una pestaña nueva

## 10. Calendario in-place (`BookingInline.astro`)

Se monta donde estaba el cuestionario al responder las dos preguntas. Sin
ningún texto alrededor — sólo el iframe del calendario a ancho y alto
completos.

---

## 11. Página /contacto (`contact`, `src/pages/contacto.astro`)

- **Título de pestaña:** Contacto — 9naŭ
- **Eyebrow:** Contacto
- **Título:** Hablemos de tu negocio
- **Intro:** Dos formas de empezar: reserva un hueco en el calendario o escríbenos y te respondemos.

### Columna izquierda — «La vía rápida»
- **Kicker:** La vía rápida
- **Título:** Reservar una llamada
- **Cuerpo:** Sin compromiso ni presión de venta: elige un horario y conversemos sobre tu negocio.
- **CTA:** Ver horarios disponibles

### Columna izquierda — «Otras vías» (sección nueva, debajo de la anterior)
- **Título:** Otras vías
- **Cuerpo:** Prefieres escribir primero, aquí nos encuentras directamente.
- Telegram @samuelaure
- contacto@9nau.com

### Columna derecha — formulario
- **Kicker:** Prefiero escribir
- **Título:** Envíanos un mensaje
- **Cuerpo:** Cuéntanos brevemente tu caso y te escribimos en menos de 24 horas laborables.

**Campos del formulario** (`ContactForm.astro`):
- Nombre (placeholder: «Tu nombre»)
- Email (placeholder: «tu@email.com»)
- Cuéntanos brevemente tu caso (placeholder: «A qué te dedicas y qué te gustaría resolver.»)
- Botón: **Enviar mensaje** (estado enviando: «Enviando…»)
- Nota legal: «Usamos tus datos únicamente para responderte. Consulta la política de privacidad.»
- Mensaje de éxito: «Recibido. Te escribimos en menos de 24 horas laborables.»
- Mensaje de error: «No pudimos enviar tu mensaje. Escríbenos a contacto@9nau.com y lo resolvemos.»

---

## 12. Footer (`footer`, `Footer.astro`)

- **Blurb:** Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo — antes de que el cliente llame a la competencia.
- **CTA:** Obtén un diagnóstico
- **Columna «Servicios»:** Consultoría IA
- **Columna «Agencia»:** Contacto

*(Sin tagline, sin email ni Telegram, sin sección de reinicio — retirados en la ronda de simplificación del 26 de julio.)*

## 13. Barra legal (`legalBar`)

- Enlaces: Privacidad · Términos · Cookies
- Copyright: © 2026 9naŭ. Todos los derechos reservados. *(el año se calcula automáticamente)*

## 14. Banner de cookies (`cookies`, `CookieBanner.astro`)

- **Título:** Cookies y medición
- **Cuerpo:** Medimos el uso del sitio de forma anónima y sin cookies, siempre. Con tu permiso activamos además mapas de calor y grabaciones anónimas de sesión, que nos ayudan a entender qué falla en la página.
- **Aceptar:** Aceptar todo
- **Rechazar:** Solo lo necesario
- **Más info:** Más información
- **Nota de almacenamiento necesario:** Recordar tu nicho y objetivo es almacenamiento funcional necesario para el servicio que pediste, y no requiere consentimiento.

---

## 15. Páginas legales (`src/pages/legal/*.astro`)

⚠️ Las tres llevan un **banner naranja de "borrador pendiente de revisión
legal"** y contienen referencias a piezas ya retiradas del sitio (el
"formulario de precios", la cookie `nau_pu` del candado de precios) que
quedaron desactualizadas tras la limpieza del catálogo — nadie las ha
revisado todavía. No se han tocado en esta ronda.

### `/legal/privacidad` — Política de privacidad
*(Actualizado: 24 de julio de 2026)*

1. **Quién es el responsable** — Samuel Aure · contacto@9nau.com
2. **Qué datos recogemos y para qué** — tabla: nombre/email (formulario de contacto o de precios, base: medidas precontractuales); nombre del negocio y descripción (formulario de precios opcional, interés legítimo); email para comunicaciones comerciales (sólo con casilla marcada, consentimiento); datos de uso anónimos (interés legítimo); mapas de calor y grabaciones (sólo con consentimiento).
3. **Lo que no hacemos** — no vendemos ni cedemos datos, no almacenamos IP, no creamos perfiles publicitarios ni remarketing, no decisiones automatizadas, casilla comercial nunca obligatoria.
4. **Encargados del tratamiento** — PostHog (UE, capa básica sin cookies), Microsoft Clarity (con consentimiento, transferencia a EE.UU. vía Data Privacy Framework, campos enmascarados), Google Calendar (reserva de citas, transferencia a EE.UU. vía Data Privacy Framework), Telegram (aviso de consultas).
5. **Cuánto tiempo conservamos los datos** — consultas de contacto 24 meses; solicitudes de precios 24 meses; suscripción comercial hasta baja; datos analíticos agregados 12 meses; registro de consentimiento 6 meses.
6. **Tus derechos** — acceso, rectificación, supresión, limitación, portabilidad, oposición, retirada de consentimiento; respuesta en 30 días; reclamación ante la autoridad de control.
7. **Seguridad** — sitio íntegro sobre HTTPS, acceso restringido, sin datos de pago almacenados.
8. **Menores** — dirigido a profesionales/empresas, no se recogen datos de menores de 16 años a sabiendas.
9. **Cambios** — se publican en la misma página con fecha de actualización.

### `/legal/terminos` — Términos y condiciones
*(Actualizado: 24 de julio de 2026)*

1. **Titular del sitio** — Samuel Aure · contacto@9nau.com · 9nau.com
2. **Objeto** — presenta los servicios de consultoría tecnológica y permite solicitar información.
3. **Naturaleza de la información publicada** — contenidos y precios informativos, no vinculantes; toda contratación requiere propuesta escrita aceptada por ambas partes; precios orientativos, sin impuestos salvo indicación.
4. **Uso del sitio** — información veraz, no acceder a zonas restringidas, no scraping masivo, no fines ilícitos.
5. **Propiedad intelectual** — textos/diseño/código/marcas de Samuel Aure; cita permitida citando fuente; reproducción comercial requiere autorización.
6. **Enlaces externos** — sin responsabilidad sobre terceros.
7. **Disponibilidad y responsabilidad** — sin garantía de disponibilidad continua; sin responsabilidad por daños indirectos en la medida legal.
8. **Protección de datos** — remite a privacidad y cookies.
9. **Modificaciones** — versión vigente es la publicada, con fecha.
10. **Ley aplicable** — pendiente de rellenar jurisdicción y ciudad (`[jurisdicción]` / `[ciudad]` sin completar).

### `/legal/cookies` — Política de cookies
*(Actualizado: 24 de julio de 2026)*

- **Tu decisión actual** — estado dinámico + botones «Aceptar las opcionales» / «Rechazar las opcionales».
1. **El principio** — rechazar es rechazar de verdad (los scripts opcionales ni se descargan); no elegir equivale a "solo lo necesario".
2. **Almacenamiento necesario (sin consentimiento)** — tabla: `nau.sel` (localStorage, 30 días, nicho/objetivo elegido); `nau.consent` (localStorage, 6 meses, decisión de cookies); `nau_pu` (cookie firmada, 90 días, candado de precios — **pieza retirada del sitio, texto desactualizado**).
3. **Medición anónima (sin consentimiento)** — PostHog sin cookies, alojado en la UE, sin IP ni identificador persistente; «visitantes únicos» es aproximado.
4. **Cookies opcionales (con permiso)** — tabla: Microsoft Clarity (mapas de calor/grabaciones, campos de formulario enmascarados, hasta 1 año); PostHog modo ampliado (persistente, hasta 1 año).
5. **Cambiar de opinión** — botones al inicio de la página o borrar almacenamiento del navegador.
6. **Dudas** — contacto@9nau.com.

---

## 16. Notas sobre este documento

- Todo el copy vive en **`src/data/site.js`** (contenido global de home,
  consulta, cuestionario, contacto, footer, legal bar, cookies) y
  **`src/data/catalog.js`** (nichos y objetivos del cuestionario). Editar
  ahí y reconstruir (`npx astro build`) es lo único necesario para
  cambiar texto — no hace falta tocar componentes ni páginas salvo para
  reestructurar el layout.
- Las páginas legales tienen su copy directamente en sus `.astro`
  (`src/pages/legal/*.astro`), no en `site.js`.
- Este documento no incluye metadatos técnicos (Open Graph, `robots.txt`,
  sitemap) ni los mensajes de error del sistema (analítica, límite de
  peticiones); son configuración, no contenido editorial.
