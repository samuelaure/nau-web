/* ═══════════════════════════════════════════════════════════════════════════
   CONTENIDO GLOBAL — idéntico para todos los nichos y objetivos
   ═══════════════════════════════════════════════════════════════════════════ */

/**
 * Versión del esquema de estado guardado en el navegador.
 * ⚠️ SÚBELA cada vez que cambies un id de nicho, objetivo u oferta en
 * catalog.js. Al subirla, los estados guardados de los visitantes se
 * invalidan solos y vuelven a ver el formulario. Sin esto, un usuario que
 * guardó un nicho que ya no existe vería una página rota.
 */
export const SCHEMA_VERSION = 1;

/** Días que persiste la selección antes de caducar. */
export const STATE_TTL_DAYS = 30;

/**
 * INTERRUPTOR DE LANZAMIENTO — true mientras el catálogo de ofertas (copy y
 * precios) sigue en construcción.
 *
 * Con esto en `true`, en TODO el sitio (portada, las 12 combinaciones y
 * /ofertas) sólo se muestran Hero + Manifiesto + la barra legal inferior. El
 * cuestionario, las tarjetas de oferta, el header y el footer completos
 * quedan ocultos — no rotos, simplemente no se renderizan — así que no hay
 * nada a medio terminar visible en producción.
 *
 * Para revertir cuando el contenido esté listo: pon esto en `false` y
 * reconstruye. No hay que tocar nada más.
 */
export const LAUNCH_MINIMAL = true;

export const brand = {
  name: '9naŭ',
  legalName: 'Samuel Aure',
  domain: '9nau.com',
  url: 'https://9nau.com',
  email: 'contacto@9nau.com',
  telegram: 'https://t.me/samuelaure',
  telegramHandle: '@samuelaure',
  tagline: 'Lean systems. Elite quality. No excess.',
  descriptor: 'Consultoría IA y tecnología',
};

/* ─────────────────────────────── RESERVA DE CITA ────────────────────────────
   Página de reservas de Google (Appointment Schedule). No es secreta, así que
   puede viajar al cliente.
   · link  — enlace público corto; sirve de fallback sin JavaScript.
   · embed — la MISMA agenda con ?gv=true, la única versión que Google permite
             incrustar en un iframe. Se carga sólo al abrir el popup, así que
             a Google no se le contacta hasta que el visitante decide reservar.
   ─────────────────────────────────────────────────────────────────────────── */
export const booking = {
  link: 'https://calendar.app.google/qADnpTeh7vDa6Cua7',
  embed:
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1Ne-5cyHyqnt1Dt0XzEqvOSeesHYmaOIQSIieR-D_L7KIF9ecmf4b4OoYevL39NEwlIs1Iqi4T?gv=true',
  label: 'Reserva el diagnóstico',
  title: 'Reserva el diagnóstico',
  fallback: 'Abrir el calendario en una pestaña nueva',
};

/* Título/descripción por defecto — es lo que ve home (/), que no pasa los
   suyos propios a Base porque coinciden con esto. */
export const seo = {
  defaultTitle: '9naŭ — Sé el negocio que responde primero',
  defaultDescription:
    'Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo — antes de que el cliente llame a la competencia.',
};

/* ─────────────────────────────── SECCIÓN 1 — HERO ───────────────────────── */
/* ═══════════════════════════════════════════════════════════════════════════
   Hay dos landings con la misma estructura (Hero → Manifiesto) y contenido
   distinto:
     · home       (/)          → heroHome / manifestoHome
     · consulta   (/consulta)  → heroConsulta / manifestoConsulta — el
       contenido original del sitio, con el cuestionario de nicho+objetivo
       (ver src/pages/consulta.astro).
   Ambos pares comparten los mismos componentes (Hero.astro, Manifesto.astro),
   que reciben el contenido por props — así no hay que duplicar markup.
   ═══════════════════════════════════════════════════════════════════════════ */

/* ───────────────────────── HOME (/) — HERO Y MANIFIESTO ─────────────────── */
export const heroHome = {
  eyebrow: 'Tecnología',
  headline: 'Sé el negocio que responde primero',
  subhead:
    'Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo — antes de que el cliente llame a la competencia.',
  cta: {
    label: 'Obtén un diagnóstico',
    href: booking.link,
    booking: true,
  },
};

export const manifestoHome = {
  quote:
    'La mayoría de las ventas no se pierden por precio. Se pierden por tardar en responder.',
  blocks: [
    {
      id: 'minuto',
      index: '01',
      title: 'Cada minuto que pasa, la venta se aleja.',
      paragraphs: [
        'Mientras más tiempo te tomas en responder, menos probabilidades de llegar primero a la conversación.',
        'Identificamos dónde se te va ese tiempo, y cuánto te está costando cada mes.',
      ],
    },
    {
      id: 'orden',
      index: '02',
      title: 'Te decimos qué arreglar primero y qué le encaja a tu negocio.',
      paragraphs: [
        'No llegamos con una herramienta bajo el brazo buscando dónde encajarla.',
        'Miramos tu proceso completo y te decimos, en orden, qué corregir primero para que dejes de perder al cliente que ya te contactó.',
      ],
    },
    {
      id: 'vision',
      index: '03',
      title: 'Te llevas una visión actual de tu negocio con nuevas perspectivas.',
      paragraphs: [
        'Un diagnóstico no es una lista de tareas — es ver tu negocio con ojos nuevos: qué está funcionando, qué se quedó atrás, y qué deberías estar haciendo ya.',
        'Esa claridad es tuya, la ejecutes con nosotros o no.',
      ],
    },
  ],
  prompt: {
    title: '¿Te llegan clientes y aun así te faltan ventas?',
    body: 'Si ya tienes gente escribiéndote, llamando o entrando a cotizar, y aun así el mes no cierra como debería, el problema no es de tráfico. Es de lo que pasa después del primer contacto.',
  },
  cta: {
    label: 'Empieza por un diagnóstico',
    href: booking.link,
    booking: true,
  },
};

/* ────────────────── /consulta — HERO Y MANIFIESTO (original) ────────────── */
export const heroConsulta = {
  eyebrow: 'Consultoría IA',
  headline: 'La tecnología solo crea valor cuando encaja con tu negocio',
  subhead:
    'Deja de comprar herramientas sueltas. Te ayudamos a decidir qué implementar, qué ignorar y cómo hacer que tu equipo realmente lo utilice.',
  cta: {
    label: 'Obtén un diagnóstico',
    href: booking.link,
    booking: true,
  },
};

export const manifestoConsulta = {
  blocks: [
    {
      id: 'foco',
      index: '01',
      title: 'No necesitas seguir la novedad.',
      paragraphs: [
        'Cada semana aparecen nuevas herramientas y tecnologías.',
        'Lo importante no es conocerlas todas, sino saber cuáles generan valor para tu negocio y cuáles puedes ignorar sin culpa.',
      ],
    },
    {
      id: 'auditoria',
      index: '02',
      title: 'Todo empieza con una auditoría.',
      paragraphs: [
        'La mayoría de las empresas implementan primero y entienden después.',
        'Nosotros hacemos lo correcto: comprendemos tu operación, detectamos oportunidades de desarrollo y solo entonces definimos qué merece ser implementado.',
      ],
    },
    {
      id: 'plano',
      index: '03',
      title: 'La tecnología sigue al negocio.',
      paragraphs: [
        'Una herramienta no corrige un proceso mal diseñado.',
        'Definimos en plano cómo debería funcionar la solución y después elegimos la tecnología adecuada para hacerla realidad.',
      ],
    },
  ],
  prompt: {
    title: '¿Cuándo tiene sentido pedir un diagnóstico?',
    body: 'Cuando sabes que tu negocio puede funcionar mejor, pero no tienes la claridad ni la certeza de cómo lograrlo. Sólo sabes que debes seguir buscando hasta encontrar una nueva perspectiva.',
  },
  cta: {
    label: 'Obtén el diagnóstico',
    href: booking.link,
    booking: true,
  },
};

/* ───────────────────────── SECCIÓN 3 — FORMULARIO ───────────────────────── */
export const qualifier = {
  eyebrow: 'Un momento antes de seguir',
  intro:
    'Dos preguntas y el resto del sitio se ajusta a tu caso. Sin registro, sin email.',
  q1: {
    id: 'niche',
    label: '¿Qué tipo de negocio tienes?',
    help: 'Elige la opción más cercana. Podrás cambiarla en cualquier momento.',
  },
  q2: {
    id: 'goal',
    label: '¿Qué es lo que más te importa ahora mismo?',
    help: 'Esto define qué te mostramos primero.',
  },
  back: 'Volver',
  skip: {
    label: 'Ver todas las ofertas',
  },
};

/* ──────────────────────── CONTENIDO POST-RESPUESTA ──────────────────────── */
export const offersSection = {
  eyebrow: 'Tu selección',
  title: 'Lo que te recomendamos, en este orden',
  subtitleTemplate: 'Para {niche} con el objetivo de {goal}.',
  primaryBadge: 'Empieza por aquí',
  secondaryTitle: 'Y después, según cómo avance',
  priceLocked: 'Ver precio',
  priceLockedHint: 'Precio disponible tras una presentación breve',
  // Enlace de reserva para el CTA de las tarjetas. Viaja con las labels para
  // estar disponible también cuando el navegador pinta las ofertas.
  bookingLink: booking.link,
  primaryCta: 'Reservar una llamada',
  secondaryCta: 'Reservar',
};

/* ⚠️ COPY PROVISIONAL — método y FAQ pendientes de redacción definitiva */
export const method = {
  eyebrow: 'Cómo trabajamos',
  title: 'Tres fases, en este orden y sin saltarse ninguna',
  steps: [
    {
      index: '01',
      title: 'Diagnóstico',
      body: 'Auditamos tu operación antes de proponer nada. Salimos con un mapa de oportunidades priorizado, no con un presupuesto.',
    },
    {
      index: '02',
      title: 'Implementación',
      body: 'Construimos solo lo que el diagnóstico justificó. Con alcance cerrado, plazos concretos y sin sorpresas en la factura.',
    },
    {
      index: '03',
      title: 'Acompañamiento',
      body: 'Nos quedamos hasta que el sistema está en uso de verdad. Aquí es donde se cae la mayoría de proyectos y donde nosotros no nos vamos.',
    },
  ],
};

export const faq = {
  eyebrow: 'Preguntas',
  title: 'Lo que suelen preguntarnos antes de empezar',
  items: [
    {
      q: '¿La llamada de introducción tiene coste o compromiso?',
      a: 'Ninguno de los dos. Es una conversación breve para entender tu negocio y ver si tiene sentido trabajar juntos. Si no lo tiene, te lo decimos ahí mismo.',
    },
    {
      q: '¿Por qué no muestran los precios directamente?',
      a: 'Porque el precio sin contexto no dice nada. La misma oferta cambia de alcance según el tamaño de tu operación. Te los mostramos completos tras una presentación breve, sin compromiso.',
    },
    {
      q: '¿Puedo contratar solo el diagnóstico?',
      a: 'Sí, y es lo que recomendamos si no tienes claro por dónde empezar. El coste del diagnóstico se descuenta de la implementación si decides seguir.',
    },
    {
      q: '¿Qué pasa si el diagnóstico concluye que no necesito nada?',
      a: 'Te lo decimos y te quedas con el informe. Preferimos perder un proyecto a venderte algo que vas a abandonar en tres meses.',
    },
    {
      q: '¿Trabajan con negocios fuera de Chile?',
      a: 'Sí. Todo el trabajo es remoto y facturamos en USD o CLP según te convenga.',
    },
  ],
};

/* Página /contacto — dos vías, lado a lado: reservar (izquierda) y escribir
   (derecha). */
export const contact = {
  eyebrow: 'Contacto',
  title: 'Hablemos de tu negocio',
  intro:
    'Dos formas de empezar: reserva un hueco en el calendario o escríbenos y te respondemos.',
  book: {
    kicker: 'La vía rápida',
    title: 'Reservar una llamada',
    body: 'Elige tú el momento. Es una conversación breve para conocernos y entender tu negocio antes de hablar de cualquier compromiso.',
    cta: 'Ver horarios disponibles',
  },
  form: {
    kicker: 'Prefiero escribir',
    title: 'Envíanos un mensaje',
    body: 'Cuéntanos brevemente tu caso y te escribimos en menos de 24 horas laborables.',
    submit: 'Enviar mensaje',
    sending: 'Enviando…',
    success: 'Recibido. Te escribimos en menos de 24 horas laborables.',
    error: 'No pudimos enviar tu mensaje. Escríbenos a contacto@9nau.com y lo resolvemos.',
  },
};

/* ──────────────────────── CANDADO DE PRECIOS (LEAD) ─────────────────────── */
export const priceGate = {
  title: 'Te mostramos los precios completos',
  body: 'Déjanos cómo contactarte y desbloqueas los precios de todas las ofertas del sitio. Sin llamadas automáticas ni listas de correo.',
  fields: {
    name: { label: 'Nombre', placeholder: 'Tu nombre', required: true },
    email: { label: 'Email', placeholder: 'tu@email.com', required: true },
    business: { label: 'Nombre del negocio', placeholder: 'Opcional', required: false },
    note: {
      label: 'Qué estás buscando',
      placeholder: 'Opcional — una línea nos basta',
      required: false,
    },
  },
  marketingOptIn:
    'Quiero recibir ocasionalmente análisis y novedades de 9naŭ por email. (Opcional)',
  privacyNote:
    'Usamos tus datos únicamente para responderte y mostrarte los precios. Consulta la {privacidad}.',
  submit: 'Ver los precios',
  sending: 'Desbloqueando…',
  success: 'Listo. Los precios ya están visibles en todo el sitio.',
  error: 'No pudimos completar la solicitud. Inténtalo de nuevo o escríbenos a contacto@9nau.com.',
};

/* ──────────────────────────────── FOOTER ────────────────────────────────── */
export const footer = {
  tagline: brand.tagline,
  blurb:
    'Consultoría de tecnología e IA. Diagnosticamos antes de implementar y acompañamos hasta que el sistema está en uso.',
  columns: [
    {
      title: 'Empresa',
      links: [
        { label: 'Cómo trabajamos', href: '#metodo' },
        { label: 'Preguntas frecuentes', href: '#faq' },
        { label: 'Contacto', href: '/contacto' },
      ],
    },
    {
      title: 'Contacto',
      links: [
        { label: brand.email, href: `mailto:${brand.email}` },
        { label: `Telegram ${brand.telegramHandle}`, href: brand.telegram, external: true },
      ],
    },
  ],
  resetLabel: 'Reiniciar mi selección',
  resetHint: 'Vuelve a mostrar las dos preguntas y borra tu elección guardada.',
};

export const legalBar = {
  links: [
    { label: 'Privacidad', href: '/legal/privacidad' },
    { label: 'Términos', href: '/legal/terminos' },
    { label: 'Cookies', href: '/legal/cookies' },
  ],
  copyright: `© ${new Date().getFullYear()} ${brand.name}. Todos los derechos reservados.`,
};

/* ─────────────────────────── BANNER DE COOKIES ──────────────────────────── */
export const cookies = {
  title: 'Cookies y medición',
  body: 'Medimos el uso del sitio de forma anónima y sin cookies, siempre. Con tu permiso activamos además mapas de calor y grabaciones anónimas de sesión, que nos ayudan a entender qué falla en la página.',
  accept: 'Aceptar todo',
  reject: 'Solo lo necesario',
  more: 'Más información',
  necessaryNote:
    'Recordar tu nicho y objetivo es almacenamiento funcional necesario para el servicio que pediste, y no requiere consentimiento.',
};
