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

/* ──────────────────── PÁGINAS DE SERVICIO (Capa 1) ───────────────────────
   Ocho landings standalone, mismo patrón que /consulta: Hero + Manifiesto,
   sin cuestionario. Copy genérico de lanzamiento (ver
   docs/TEMP-Instrucciones-Dev-Servicios-y-Connect.md) — la curación fina
   llega en la Capa 2. */

export const heroAutomatizacion = {
  eyebrow: 'Automatización de procesos',
  headline: 'Deja de hacer a mano lo que un sistema puede hacer por ti',
  subhead:
    'Confirmaciones, seguimientos, tareas repetitivas — automatizamos lo que te quita tiempo cada semana, con n8n, Make o desarrollo a medida.',
  cta: { label: 'Obtén un diagnóstico', href: booking.link, booking: true },
};

export const manifestoAutomatizacion = {
  blocks: [
    {
      id: 'lo-que-cuesta',
      index: '01',
      title: 'No automatizamos lo fácil. Automatizamos lo que de verdad te cuesta tiempo.',
      paragraphs: ['Miramos qué haces veinte veces al mes y por qué, antes de tocar una sola herramienta.'],
    },
    {
      id: 'integracion',
      index: '02',
      title: 'Se integra con lo que ya usas.',
      paragraphs: ['No te pedimos que cambies de sistema. Construimos sobre las herramientas que ya tienes.'],
    },
    {
      id: 'visible',
      index: '03',
      title: 'Diseñado para fallar de forma visible.',
      paragraphs: ['Si algo se rompe, te enteras — no se rompe en silencio, semanas después.'],
    },
  ],
  prompt: {
    title: '¿Repites la misma tarea cada semana sin darte cuenta de cuánto te cuesta?',
    body: 'Identifica el proceso, y probablemente ya sabemos cómo automatizarlo.',
  },
  cta: { label: 'Empieza por un diagnóstico', href: booking.link, booking: true },
};

export const heroWeb = {
  eyebrow: 'Sitio web',
  headline: 'Una web que trabaja, no que decora',
  subhead:
    'Rápida, clara y pensada para que el visitante haga algo concreto — escribir, llamar o reservar.',
  cta: { label: 'Obtén un diagnóstico', href: booking.link, booking: true },
};

export const manifestoWeb = {
  blocks: [
    {
      id: 'accion',
      index: '01',
      title: 'Estructurada para una acción, no para verse bonita.',
      paragraphs: ['Cada página tiene un objetivo claro: qué queremos que haga quien llega.'],
    },
    {
      id: 'movil',
      index: '02',
      title: 'Rápida y hecha para móvil.',
      paragraphs: ['Ahí es donde te van a encontrar la mayoría de las veces.'],
    },
    {
      id: 'tuya',
      index: '03',
      title: 'Tuya, no alquilada.',
      paragraphs: ['Dominio, alojamiento y contenido a tu nombre. La editas tú, sin depender de nosotros.'],
    },
  ],
  prompt: {
    title: '¿Tu web de hoy convierte, o solo existe?',
    body: 'Si no sabes responder rápido, esa es la respuesta.',
  },
  cta: { label: 'Empieza por un diagnóstico', href: booking.link, booking: true },
};

export const heroSeoLocal = {
  eyebrow: 'SEO local',
  headline: 'Aparece cuando te buscan cerca',
  subhead:
    'Ficha de Google trabajada de verdad, reseñas gestionadas, y presencia constante en el mapa — no una ficha rellenada una vez y olvidada.',
  cta: { label: 'Obtén un diagnóstico', href: booking.link, booking: true },
};

export const manifestoSeoLocal = {
  blocks: [
    {
      id: 'oportunidad',
      index: '01',
      title: 'La mayoría tiene ficha. Casi nadie la trabaja.',
      paragraphs: ['Ahí está la oportunidad: aparecer donde tu competencia no se esfuerza.'],
    },
    {
      id: 'resenas',
      index: '02',
      title: 'Las reseñas pesan más de lo que crees.',
      paragraphs: ['Las gestionamos de forma sistemática, no de vez en cuando.'],
    },
    {
      id: 'medible',
      index: '03',
      title: 'Resultados medibles cada mes.',
      paragraphs: ['Búsquedas, llamadas, solicitudes de ruta — sabes exactamente qué está funcionando.'],
    },
  ],
  prompt: {
    title: '¿Sabes cómo apareces hoy frente a tu competencia más cercana?',
    body: 'Te lo decimos gratis en la llamada de diagnóstico.',
  },
  cta: { label: 'Empieza por un diagnóstico', href: booking.link, booking: true },
};

export const heroMigracion = {
  eyebrow: 'Migración de plataforma',
  headline: 'Deja de pagar cada mes por algo que puedes tener',
  subhead:
    'Migramos tu negocio de plataformas caras tipo Kajabi a infraestructura propia. Caso real: de 250 €/mes a menos de 40 €/mes.',
  cta: { label: 'Obtén un diagnóstico', href: booking.link, booking: true },
};

export const manifestoMigracion = {
  blocks: [
    {
      id: 'sin-perder',
      index: '01',
      title: 'Sin perder nada en el proceso.',
      paragraphs: ['Contenido, usuarios, pagos — todo se migra y se verifica antes de dar de baja lo anterior.'],
    },
    {
      id: 'ahorro',
      index: '02',
      title: 'El ahorro se calcula antes de empezar.',
      paragraphs: ['Sabes cuánto te ahorras y en cuánto tiempo se paga el proyecto, antes de decidir.'],
    },
    {
      id: 'infraestructura',
      index: '03',
      title: 'Infraestructura tuya, no alquilada.',
      paragraphs: ['Dejas de depender de que una plataforma decida subirte el precio.'],
    },
  ],
  prompt: {
    title: '¿Cuánto pagas hoy por algo que podrías tener?',
    body: 'Te calculamos el ahorro real, gratis, antes de que decidas nada.',
  },
  cta: { label: 'Empieza por un diagnóstico', href: booking.link, booking: true },
};

export const heroRedes = {
  eyebrow: 'Presencia en redes',
  headline: 'Presencia constante, sin que tú la lleves',
  subhead:
    'Calendario de contenido, producción y publicación mensual — para que tu negocio no desaparezca entre publicación y publicación.',
  cta: { label: 'Obtén un diagnóstico', href: booking.link, booking: true },
};

export const manifestoRedes = {
  blocks: [
    {
      id: 'mes-cuatro',
      index: '01',
      title: 'El problema no es empezar. Es el mes cuatro.',
      paragraphs: ['La mayoría abandona sus redes en seis semanas. Nosotros sostenemos el ritmo.'],
    },
    {
      id: 'criterio',
      index: '02',
      title: 'Contenido con criterio, no relleno.',
      paragraphs: ['Calendario planificado, no publicaciones improvisadas de última hora.'],
    },
    {
      id: 'medible',
      index: '03',
      title: 'Resultados medibles cada mes.',
      paragraphs: ['Alcance e interacción, para saber si está funcionando.'],
    },
  ],
  prompt: {
    title: '¿Cuándo fue la última vez que publicaste?',
    body: 'Si tienes que pensarlo, ya tienes la respuesta.',
  },
  cta: { label: 'Empieza por un diagnóstico', href: booking.link, booking: true },
};

export const heroMantenimiento = {
  eyebrow: 'Mantenimiento',
  headline: 'Lo que se implementa y no se acompaña, se abandona',
  subhead:
    'Revisión, actualización y soporte continuo de lo que ya tienes en marcha — para que no dependas de un presupuesto nuevo cada vez que algo falla.',
  cta: { label: 'Obtén un diagnóstico', href: booking.link, booking: true },
};

export const manifestoMantenimiento = {
  blocks: [
    {
      id: 'antes-de-fallar',
      index: '01',
      title: 'Revisamos antes de que falle.',
      paragraphs: ['Revisión periódica, no solo reacción cuando algo se rompe.'],
    },
    {
      id: 'canal-directo',
      index: '02',
      title: 'Un canal directo, sin cola de tickets.',
      paragraphs: ['Escribes y te respondemos, con tiempo de respuesta acordado.'],
    },
    {
      id: 'cubre-existente',
      index: '03',
      title: 'Cubre lo que no montamos nosotros.',
      paragraphs: ['Previa revisión inicial, también damos soporte a sistemas existentes.'],
    },
  ],
  prompt: {
    title: '¿Sabes en qué estado está lo que ya tienes montado?',
    body: 'Si la respuesta es "no estoy seguro", ese es el primer síntoma.',
  },
  cta: { label: 'Empieza por un diagnóstico', href: booking.link, booking: true },
};

export const heroConsultas = {
  eyebrow: 'Consultas por Internet',
  headline: 'Atiende desde donde estés, sin perder seriedad',
  subhead:
    'Agenda, pagos y videoconsulta funcionando como un solo sistema — no como cinco herramientas sueltas.',
  cta: { label: 'Obtén un diagnóstico', href: booking.link, booking: true },
};

export const manifestoConsultas = {
  blocks: [
    {
      id: 'reservan-solos',
      index: '01',
      title: 'Tus pacientes o clientes reservan solos.',
      paragraphs: ['Se acaban los mensajes de ida y vuelta para encontrar un hueco.'],
    },
    {
      id: 'confidencialidad',
      index: '02',
      title: 'Pensado para tu confidencialidad.',
      paragraphs: ['Privacidad y tratamiento de datos contemplados desde el diseño.'],
    },
    {
      id: 'ensenamos',
      index: '03',
      title: 'Te enseñamos a usarlo.',
      paragraphs: ['No entregamos accesos y desaparecemos — hay traspaso y acompañamiento.'],
    },
  ],
  prompt: {
    title: '¿Ya intentaste armar esto solo con herramientas gratuitas?',
    body: 'Sabemos cómo termina esa historia. Hagámoslo bien desde el principio.',
  },
  cta: { label: 'Empieza por un diagnóstico', href: booking.link, booking: true },
};

/* /whitelabel — audiencia distinta: no un negocio final, sino alguien que
   quiere revender estos servicios. Además del Hero + Manifiesto, lleva tres
   secciones propias (ver src/pages/whitelabel.astro). */
export const heroWhitelabel = {
  eyebrow: 'White-label / Technical Backup',
  headline: 'Respaldo técnico para quienes quieren empezar a ganar dinero hoy',
  subhead:
    'Vende primero. Aprende la habilidad mientras ya te está generando ingresos — nosotros construimos detrás de ti.',
  cta: { label: 'Hablemos', href: booking.link, booking: true },
};

export const manifestoWhitelabel = {
  quote: 'Las ventas van primero. Siempre. Domina eso antes que cualquier otra cosa.',
  blocks: [
    {
      id: 'vender',
      index: '01',
      title: 'Cualquiera puede aprender a construir una automatización. Casi nadie sabe venderla.',
      paragraphs: [
        'La habilidad no escasea. La venta sí. Sáltate los meses de "prepararte" y ve directo a la parte difícil de este negocio.',
      ],
    },
    {
      id: 'cliente',
      index: '02',
      title: 'Es más fácil encontrar quien entregue que quien compre.',
      paragraphs: [
        'Una vez tienes el cliente, el delivery lo resolvemos contigo. Nadie te puede regalar el cliente — eso es lo que vale la pena perseguir primero.',
      ],
    },
    {
      id: 'construccion',
      index: '03',
      title: 'Te quedas en la construcción. Así es como la habilidad se queda contigo.',
      paragraphs: [
        'No desaparecemos con tu proyecto — eres parte de cada entrega. La próxima vez lo haces solo, y ya sabes exactamente qué quiere el mercado, porque lo vendiste antes de construirlo.',
      ],
    },
  ],
};

/* Secciones propias de /whitelabel, después del Manifiesto. */
export const whitelabel = {
  catalog: {
    title: 'Todo lo que hacemos, tú lo puedes vender',
    body: 'El mismo catálogo que ya ves en el resto del sitio. Tú pones la cara y cierras la venta — nosotros ejecutamos detrás.',
  },
  how: {
    title: 'El proceso, paso a paso',
    steps: [
      {
        title: 'Encuentras al cliente y detectas la necesidad.',
        body: 'Tú manejas la relación comercial de principio a fin.',
      },
      {
        title: 'Cotizamos el proyecto juntos, antes de que le des precio a tu cliente.',
        body: 'Nos traes el alcance, te decimos el precio white-label real, y desde ahí defines cuánto le vas a cobrar tú. Este paso es obligatorio — nunca prometas un precio final a tu cliente antes de cotizar con nosotros.',
      },
      {
        title: 'Ejecutamos contigo, no en tu lugar.',
        body: 'Eres parte del proceso de entrega — así aprendes mientras cobras.',
      },
      {
        title: 'Tú cobras a tu cliente, nos pagas el precio white-label acordado.',
        body: 'El margen entre lo que cobras y lo que nos pagas es tuyo — tú decides cuánto agregar encima.',
      },
    ],
  },
  pricing: {
    title: 'Precios',
    body: 'Trabajamos por proyecto, no por hora. Te sugerimos un precio de venta orientativo para tu cliente, pero lo que decidas agregar por encima del precio white-label es completamente tuyo. A partir de varios proyectos cerrados con nosotros, se desbloquean mejores precios white-label — más margen para ti en cada proyecto siguiente.',
  },
  prompt: {
    title: '¿Listo o no, puedes vender esto hoy?',
    body: 'No necesitas portafolio, caso de estudio, ni seis meses más de tutoriales. Necesitas un cliente — y alguien que no te deje colgado en el momento que diga que sí.',
  },
  cta: { label: 'Recibe respaldo', href: booking.link, booking: true },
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
   homónima del footer. Cada uno enlaza a su propia landing (Capa 1, ver
   docs/TEMP-Instrucciones-Dev-Servicios-y-Connect.md); ninguno abre el
   calendario directamente desde aquí. */
export const services = [
  { id: 'consultoria-ia', label: 'Consultoría IA', blurb: 'Diagnóstico y acompañamiento estratégico', icon: 'compass', href: '/consulta' },
  { id: 'automatizacion', label: 'Automatización', blurb: 'Automatiza tareas repetitivas con n8n o Make', icon: 'flow', href: '/automatizacion' },
  { id: 'sitio-web', label: 'Sitio web', blurb: 'Una web rápida que convierte, no que decora', icon: 'window', href: '/web' },
  { id: 'seo-local', label: 'SEO local', blurb: 'Aparece cuando te buscan cerca', icon: 'pin', href: '/seo-local' },
  { id: 'migracion-de-plataforma', label: 'Migración de plataforma', blurb: 'Deja de pagar de más cada mes', icon: 'server', href: '/migracion-de-plataforma' },
  { id: 'redes', label: 'Presencia en redes', blurb: 'Contenido y publicación constante', icon: 'broadcast', href: '/redes' },
  { id: 'mantenimiento', label: 'Mantenimiento', blurb: 'Soporte continuo para lo que ya tienes', icon: 'tools', href: '/mantenimiento' },
  { id: 'consultas', label: 'Consultas por Internet', blurb: 'Agenda, pagos y videoconsulta en un sistema', icon: 'video', href: '/consultas' },
  { id: 'whitelabel', label: 'White-label', blurb: 'Vende bajo tu propia marca y haz crecer tu agencia', icon: 'shield', href: '/whitelabel' },
];

/* Entrada del desplegable de Servicios que no vive en `services`: Connect
   no es un servicio que se contrate, es el programa de referidos. Se
   mantiene aparte para no mezclar audiencias en la misma lista (ver
   Header.astro y Footer.astro). */
export const connectNav = {
  label: 'Programa Connect',
  blurb: 'Gana comisión refiriendo nuestros servicios',
  icon: 'arrow',
  href: '/connect',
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

/* ─────────────────────────── 9naŭ Connect — /connect ────────────────────
   Programa de referidos: registro + código propio + enlaces listos para
   compartir, todo en la misma página, sin cuenta ni sesión (MVP, ver
   docs/TEMP-Instrucciones-Dev-Connect.md). */
export const connect = {
  eyebrow: '9naŭ Connect',
  title: 'Gana refiriendo lo que ya funciona',
  subhead:
    'Si conoces gente que necesita esto, te pagamos por conectarlos con nosotros. Sin vender tú, sin dar la cara técnica — solo conectar.',
  body: 'No es venta en frío. Es identificar cuando alguien de tu red tiene el problema que resolvemos, y ponerlos en contacto. Tú te llevas comisión; nosotros hacemos el resto.',
  ctaHero: 'Regístrate y obtén tu enlace de referido',
  cta: 'Registrarme',
  form: {
    firstName: 'Nombre',
    lastName: 'Apellido',
    email: 'Email',
    whatsapp: 'WhatsApp',
    code: 'Tu código de referido',
    codeHelp: 'Se sugiere solo a partir de tu nombre. Puedes cambiarlo.',
    codeChecking: 'Comprobando…',
    codeAvailable: 'Disponible.',
    codeTaken: 'Este código ya está en uso, prueba otro.',
    codeInvalid: 'Usa solo letras y números, sin espacios.',
    codeError: 'No pudimos comprobar la disponibilidad — puedes intentar registrarte igual.',
    submit: 'Registrarme',
    sending: 'Registrando…',
    error: 'No pudimos completar el registro. Inténtalo de nuevo o escríbenos a contacto@9nau.com.',
  },
  confirmation: {
    title: '¡Listo! Estos son tus enlaces',
    body: 'Ganas 1/6 del valor de cada proyecto que cierres a través de tus enlaces. Te los enviamos también por email.',
    copy: 'Copiar',
    copied: 'Copiado',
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
      // White-label vive en "Agencia" (audiencia distinta: revender, no
      // contratar), así que no se repite aquí.
      title: 'Servicios',
      links: services
        .filter((s) => s.id !== 'whitelabel')
        .map((s) => ({ label: s.label, href: s.href, booking: s.booking })),
    },
    {
      title: 'Agencia',
      links: [
        { label: 'White-label', href: services.find((s) => s.id === 'whitelabel').href },
        { label: connectNav.label, href: connectNav.href },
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
