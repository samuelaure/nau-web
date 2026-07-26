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
 * INTERRUPTOR DE LANZAMIENTO — true mientras no existan páginas de industria
 * reales (una por nicho+objetivo).
 *
 * Con esto en `true`, el script de arranque de Base.astro no intenta
 * redirigir a esas páginas en visitas repetidas — no tiene sentido mandar a
 * alguien a una URL que no existe. Al responder el cuestionario en home, el
 * calendario de reserva aparece in-place (ver BookingInline.astro) en vez de
 * navegar a ningún lado.
 *
 * Para revertir cuando esas páginas existan: pon esto en `false` y
 * reconstruye.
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
  eyebrow: 'Servimos a profesionales, contratistas y comercios...',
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
  eyebrow: 'Te llevamos directo a lo que te interesa',
  intro:
    'Dos preguntas y el resto del sitio se ajusta a tu caso. Sin registro, sin email.',
  q1: {
    id: 'niche',
    label: '¿Qué tipo de negocio tienes?',
    help: 'Elige la opción más cercana. Podrás cambiarla en cualquier momento.',
  },
  q2: {
    id: 'goal',
    label: '¿Cuál es tu objetivo actual?',
    help: 'Esto define qué te mostramos primero.',
  },
  back: 'Volver',
};

/* ────────────────────────────── SERVICIOS ─────────────────────────────────
   Fuente única para el desplegable «Servicios» del header y la columna
   homónima del footer. Sólo hay uno mientras no exista el catálogo real. */
export const services = [
  {
    id: 'consultoria-ia',
    label: 'Consultoría IA',
    icon: 'compass',
    href: booking.link,
    booking: true,
  },
];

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
    body: 'Sin compromiso ni presión de venta: elige un horario y conversemos sobre tu negocio.',
    cta: 'Ver horarios disponibles',
  },
  other: {
    title: 'Otras vías',
    body: 'Prefieres escribir primero, aquí nos encuentras directamente.',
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

/* ──────────────────────────────── FOOTER ────────────────────────────────── */
export const footer = {
  blurb:
    'Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo — antes de que el cliente llame a la competencia.',
  cta: {
    label: 'Obtén un diagnóstico',
    href: booking.link,
    booking: true,
  },
  columns: [
    {
      title: 'Servicios',
      links: services.map((s) => ({ label: s.label, href: s.href, booking: s.booking })),
    },
    {
      title: 'Agencia',
      links: [
        { label: 'Contacto', href: '/contacto' },
      ],
    },
  ],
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
