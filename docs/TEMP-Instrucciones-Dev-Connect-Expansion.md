# Instrucciones para el desarrollador — Expansión de 9naŭ Connect

*Documento temporal de traspaso. Expande lo ya construido de Connect: landing `/connect` con dos secciones nuevas, páginas de servicio para referidores (nuevas, ocultas al público), Área de Recursos, y ajuste al email de confirmación.*
*Portafolio en `/web` y en `/automatizacion` quedan fuera de esta ronda — ver sección 6, Pendientes.*

---

## 1. Landing `/connect` — dos secciones nuevas

Sin tocar el resto de la página (hero, formulario y pantalla de confirmación quedan igual).

### 1.1 "Qué incluye el programa" — entre el hero y el formulario

- **Título:** Qué incluye el programa
- **01 — Información de cada servicio, lista para compartir.**
  Cada servicio tiene su propia página con lo que es y en qué términos explicarlo — no necesitas saber de tecnología para venderlo.
- **02 — Tu enlace de referido, para cada servicio y para el general.**
  Vinculado a ti desde el momento en que lo compartes.
- **03 — El mercado de cada servicio.**
  Qué tipo de negocio o persona suele necesitarlo, para que sepas a quién presentárselo.
- **04 — Guías para conseguir a quién referir.**
  Un área de recursos con los primeros pasos para encontrar tu primera venta.

### 1.2 Preguntas frecuentes — después del formulario

- **¿Cómo y cuándo cobro mi comisión?** Ganas 1/6 del valor de cada proyecto cerrado a través de tus enlaces. Para retirar, necesitas verificarte primero — puedes hacerlo en cualquier momento agendando una llamada breve.
- **¿Necesito experiencia en ventas o en tecnología?** No. Solo necesitas identificar quién podría necesitar el servicio y compartir tu enlace.
- **¿Cómo sé si una venta quedó atribuida a mí?** En cuanto la persona usa tu enlace y contacta con nosotros, queda vinculada a ti.
- **¿Puedo referir más de un servicio?** Sí — tienes un enlace por cada servicio y uno general.
- **¿Tiene algún costo unirme al programa?** No, el registro es gratuito.

## 2. Páginas de servicio para referidores — nuevas, ocultas al público

**Una página por servicio** (7 en total — no incluye White-label, que no forma parte del portafolio de Connect). No aparecen en header, footer ni ningún menú público — se llega a ellas solo desde el email de confirmación o desde el Área de Recursos. Marcar con `noindex` (no deben indexarse ni aparecer en búsquedas).

**Ruta propuesta:** `/connect/[servicio]` — ej. `/connect/automatizacion`, `/connect/web`, etc. (mismos slugs que las páginas públicas de servicio).

**Estructura fija de cada página:**
1. Información del servicio (qué es, en términos vendibles y breves).
2. Información de mercado (perfiles típicos de quién lo compra).
3. Botón/sección que dirige al Área de Recursos.
4. Preguntas frecuentes del servicio, al final.

### Contenido — las 7 páginas

#### `/connect/automatizacion`
**Qué es:** Construimos sistemas que hacen solas las tareas repetitivas de un negocio: confirmaciones, seguimientos, entrada de datos, avisos. Usamos n8n, Make o desarrollo a medida, según lo que el negocio necesite.
**Mercado:** Dueños de negocio que repiten la misma tarea manual muchas veces por semana. Equipos pequeños sin nadie dedicado a "operaciones". Negocios que ya usan varias herramientas, pero desconectadas entre sí.
**FAQ:**
- *¿Qué tan técnico tengo que ser para explicar esto?* No hace falta nada — con esta descripción alcanza. La parte técnica la resolvemos nosotros en la conversación con el cliente.
- *¿Sirve para cualquier tipo de negocio?* Sirve para cualquiera que repita tareas manuales con frecuencia — el rubro no importa tanto como la repetición.

#### `/connect/web`
**Qué es:** Diseñamos y construimos sitios web pensados para generar una acción concreta — que te escriban, llamen o reserven — no solo para verse bien.
**Mercado:** Negocios sin sitio web propio. Negocios con un sitio viejo, lento, o que ya no representa lo que hacen hoy. Cualquiera que dependa de que lo encuentren online para vender.
**FAQ:**
- *¿Y si el negocio ya tiene web?* También aplica — muchas veces el problema no es no tener sitio, sino tener uno que no convierte.

#### `/connect/seo-local`
**Qué es:** Trabajamos la ficha de Google del negocio y su posicionamiento local para que aparezca cuando alguien busca cerca de su zona.
**Mercado:** Negocios con ubicación física o zona de servicio — tiendas, clínicas, talleres, restaurantes, oficios. Cualquiera que dependa de clientes de su ciudad o barrio.
**FAQ:**
- *¿Aplica a negocios 100% online?* No — este servicio es específico para negocios con presencia física o zona de servicio definida.

#### `/connect/migracion-de-plataforma`
**Qué es:** Migramos negocios de plataformas caras tipo Kajabi a infraestructura propia, manteniendo todo funcionando igual, pero pagando mucho menos cada mes.
**Mercado:** Creadores de cursos, infoproductores, cualquier negocio digital pagando una cuota mensual alta por una plataforma todo-en-uno.
**FAQ:**
- *¿Cómo sé si alguien paga de más por su plataforma?* Si paga una mensualidad fija por una suite todo-en-uno (cursos, membresías, comunidad), probablemente aplica.

#### `/connect/redes`
**Qué es:** Gestionamos las redes sociales de un negocio de forma constante — contenido, calendario, publicación — para que no desaparezcan entre publicación y publicación.
**Mercado:** Negocios que empezaron sus redes y las abandonaron. Negocios que saben que necesitan presencia, pero no tienen tiempo de sostenerla.
**FAQ:**
- *¿Cada cuánto publican?* Se define con cada cliente según el plan acordado.

#### `/connect/mantenimiento`
**Qué es:** Damos soporte y mantenimiento continuo a sitios, sistemas y automatizaciones que ya están funcionando — revisamos, actualizamos y resolvemos antes de que algo falle.
**Mercado:** Cualquier negocio con un sitio, sistema o automatización ya en marcha (nuestro o de otro proveedor) que no tiene quién lo cuide.
**FAQ:**
- *¿Solo cubre lo que ustedes construyeron?* No — también damos soporte a sistemas existentes, con una revisión inicial previa.

#### `/connect/consultas`
**Qué es:** Montamos el sistema completo para que un profesional atienda a distancia — agenda, pagos y videoconsulta funcionando como un solo flujo.
**Mercado:** Profesionales independientes — médicos, terapeutas, abogados, consultores — que quieren atender a distancia, o ya lo hacen con herramientas sueltas y desordenadas.
**FAQ:**
- *¿Sirve para cualquier profesión?* Aplica a cualquier profesional que atienda por citas y quiera (o ya intente) hacerlo a distancia.

## 3. Área de Recursos — `/connect/recursos`

Sin login, accesible desde la landing de Connect (sección "Qué incluye el programa") y desde cada página de servicio para referidores (sección 2, punto 3 de la estructura fija).

- **Título:** Primeros pasos para tu primera venta
- **Paso 1 — Elige un servicio.**
  Antes de compartir nada, elige un servicio del catálogo y entra a su página de información (la recibiste en tu correo de confirmación). Ahí verás de qué se trata y qué tipo de negocio o persona suele necesitarlo.
- **Paso 2 — Dónde conseguir personas a quién referir.**
  Empieza por tu propia red de contactos: familia, amigos, conocidos. Piensa en quién de tu círculo tiene un negocio o una necesidad que encaje con el perfil del servicio que elegiste, y ofréceselo directamente.

*(Nota: sin guía de tono/comunicación en esta versión — descartada por ahora. Todo lo demás del modelo del conector completo — expandir red, networking, venta en frío — queda fuera de esta ronda.)*

## 4. Email de confirmación de registro — ajuste

Junto al botón **Copiar** de cada enlace de servicio, agregar un botón **Más información** que lleva a la página de servicio para referidores correspondiente (`/connect/[servicio]`). El enlace al home no lleva botón de "Más información" (no aplica).

---

## 5. Checklist de entrega

- [ ] Sección "Qué incluye el programa" en `/connect`, entre hero y formulario
- [ ] Sección de preguntas frecuentes en `/connect`, después del formulario
- [ ] 7 páginas `/connect/[servicio]` publicadas, con `noindex`, sin enlaces en navegación pública
- [ ] `/connect/recursos` publicada con los dos pasos
- [ ] Email de confirmación actualizado con botón "Más información" por servicio
- [ ] Build verificado sin errores de consola

---

## 6. Pendientes para atender inmediatamente después de esta ronda

- **Portafolio en `/web`:** grid de proyectos + página propia por proyecto (descripción + enlace al sitio en vivo) + script de captura semanal (navegador headless, cron job) que actualiza la imagen de cada proyecto una vez por semana — no en vivo vía iframe. Contenido pendiente: explorar la carpeta donde viven los sitios ya construidos (junto a 9nau.com) y extraer descripción + enlace de cada uno. Construir la estructura con datos de ejemplo primero; cargar contenido real después.
- **Portafolio de automatizaciones en `/automatizacion`:** lista simple (nombre + una línea de qué hace, sin capturas). Confirmado hasta ahora: Zazŭ Comment Suggestor. Falta completar la lista completa antes de publicar contenido real — construir la estructura con 1-2 ítems de ejemplo mientras tanto.
- **Pulido de contenido:** el contenido de las 7 páginas de servicio para referidores (sección 2) y de las demás piezas de esta ronda queda **como está por ahora** — la curación de texto se hace en una ronda posterior, una vez todo esté en su lugar.
