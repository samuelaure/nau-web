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
  name: 'naŭ',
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
   Formulario de Fillout (reemplaza el Appointment Schedule de Google Calendar).
   · filloutId — identificador del formulario, usado por el script de embed
                  (server.fillout.com) para construir el popup/inline.
   · link       — enlace público; sirve de fallback sin JavaScript y de
                  atributo `href` real en cada CTA (booking.js intercepta el
                  click cuando hay JS, ver ese archivo).
   El formulario espera el código de referido en el parámetro `code` de la
   URL; booking.js lo escribe como `data-code` en cada disparador antes de
   que el script de Fillout construya el iframe (ver src/scripts/booking.js). */
export const booking = {
  filloutId: '6m6sZW5pa4us',
  link: 'https://nau9.fillout.com/hablemos',
  label: 'Reserva la auditoría',
  fallback: 'Abrir el formulario en una pestaña nueva',
};

/* Título/descripción por defecto — es lo que ve home (/), que no pasa los
   suyos propios a Base porque coinciden con esto. */
export const seo = {
  defaultTitle: 'naŭ, sé el negocio que responde primero',
  defaultDescription:
    'Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo, antes de que el cliente llame a la competencia.',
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
    'Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo, antes de que el cliente llame a la competencia.',
  cta: {
    label: 'Obtén una auditoría',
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
        'Una auditoría no es una lista de tareas, es ver tu negocio con ojos nuevos: qué está funcionando, qué se quedó atrás, y qué deberías estar haciendo ya.',
        'Esa claridad es tuya, la ejecutes con nosotros o no.',
      ],
    },
  ],
  prompt: {
    title: '¿Te llegan clientes y aun así te faltan ventas?',
    body: 'Si ya tienes gente escribiéndote, llamando o entrando a cotizar, y aun así el mes no cierra como debería, el problema no es de tráfico. Es de lo que pasa después del primer contacto.',
  },
  cta: {
    label: 'Empieza por una auditoría',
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
    label: 'Obtén una auditoría',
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
    title: '¿Cuándo tiene sentido pedir una auditoría?',
    body: 'Cuando sabes que tu negocio puede funcionar mejor, pero no tienes la claridad ni la certeza de cómo lograrlo. Sólo sabes que debes seguir buscando hasta encontrar una nueva perspectiva.',
  },
  cta: {
    label: 'Obtén la auditoría',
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
    'Confirmaciones, seguimientos, tareas repetitivas: automatizamos lo que te quita tiempo cada semana, con n8n, Make o desarrollo a medida.',
  cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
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
      paragraphs: ['Si algo se rompe, te enteras: no se rompe en silencio, semanas después.'],
    },
  ],
  prompt: {
    title: '¿Repites la misma tarea cada semana sin darte cuenta de cuánto te cuesta?',
    body: 'Identifica el proceso, y probablemente ya sabemos cómo automatizarlo.',
  },
  cta: { label: 'Empieza por una auditoría', href: booking.link, booking: true },
};

export const heroWeb = {
  eyebrow: 'Sitio web',
  headline: 'Una web que trabaja, no que decora',
  subhead:
    'Rápida, clara y pensada para que el visitante haga algo concreto: escribir, llamar o reservar.',
  cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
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
  cta: { label: 'Empieza por una auditoría', href: booking.link, booking: true },
};

export const heroSeoLocal = {
  eyebrow: 'SEO local',
  headline: 'Aparece cuando te buscan cerca',
  subhead:
    'Ficha de Google trabajada de verdad, reseñas gestionadas, y presencia constante en el mapa, no una ficha rellenada una vez y olvidada.',
  cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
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
      paragraphs: ['Búsquedas, llamadas, solicitudes de ruta: sabes exactamente qué está funcionando.'],
    },
  ],
  prompt: {
    title: '¿Sabes cómo apareces hoy frente a tu competencia más cercana?',
    body: 'Te lo decimos gratis en la llamada de auditoría.',
  },
  cta: { label: 'Empieza por una auditoría', href: booking.link, booking: true },
};

export const heroMigracion = {
  eyebrow: 'Migración de plataforma',
  headline: 'Deja de pagar cada mes por algo que puedes tener',
  subhead:
    'Migramos tu negocio de plataformas caras tipo Kajabi a infraestructura propia. Caso real: de 250 €/mes a menos de 40 €/mes.',
  cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
};

export const manifestoMigracion = {
  blocks: [
    {
      id: 'sin-perder',
      index: '01',
      title: 'Sin perder nada en el proceso.',
      paragraphs: ['Contenido, usuarios, pagos: todo se migra y se verifica antes de dar de baja lo anterior.'],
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
  cta: { label: 'Empieza por una auditoría', href: booking.link, booking: true },
};

export const heroRedes = {
  eyebrow: 'Presencia en redes',
  headline: 'Presencia constante, sin que tú la lleves',
  subhead:
    'Calendario de contenido, producción y publicación mensual, para que tu negocio no desaparezca entre publicación y publicación.',
  cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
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
  cta: { label: 'Empieza por una auditoría', href: booking.link, booking: true },
};

export const heroMantenimiento = {
  eyebrow: 'Mantenimiento',
  headline: 'Lo que se implementa y no se acompaña, se abandona',
  subhead:
    'Revisión, actualización y soporte continuo de lo que ya tienes en marcha, para que no dependas de un presupuesto nuevo cada vez que algo falla.',
  cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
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
  cta: { label: 'Empieza por una auditoría', href: booking.link, booking: true },
};

/* Contenido revisado — ángulo de libertad/estilo de vida en vez de sólo
   "seriedad profesional" (ver docs/TEMP-Instrucciones-Dev-Consultas-
   ElProfe.md, sección 1, actualizada). */
export const heroConsultas = {
  eyebrow: 'Pasa Consultas por Internet',
  headline: 'Vive de lo que sabes, sin depender de un consultorio',
  subhead:
    'Llevas tiempo pensando en pasar tus consultas a internet, pero no sabes por dónde empezar. Montamos el sistema completo (agenda, pagos y videoconsulta en un solo flujo) para que puedas ejercer desde tu casa, o desde cualquier parte del mundo, bajo tus propios términos.',
  cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
};

/* Cita de refuerzo, justo debajo del Hero. */
export const consultasQuote =
  'Decide tu horario, aumenta tus ingresos y ejerce donde quieras con un sistema que funciona creado para ti.';

/* Bloque de confianza personal, sólo en /consultas. Va al final de la
   página, en el mismo lugar y con el mismo estilo que "Quiénes somos"
   (AboutBlock), en vez del bloque genérico. */
export const consultasTrust = {
  title: 'Me presento',
  body: 'Soy Samuel Aure, ingeniero de software, con más de 10 años de experiencia en tecnología, negocios y comunicación. Seré el encargado de desarrollar tu sistema de consultas y acompañarte durante todo el proceso.',
  image: { src: '/samuel-aure.jpeg', alt: 'Samuel Aure' },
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
      id: 'ejerce-donde-estes',
      index: '02',
      title: 'Ejerce desde donde estés.',
      paragraphs: ['Ya sea desde casa, viajando o en otro país, el sistema es el mismo, y tus pacientes o clientes reciben la misma experiencia profesional siempre.'],
    },
    {
      id: 'tus-terminos',
      index: '03',
      title: 'El sistema se adapta a tus términos, no al revés.',
      paragraphs: ['Tú decides tu disponibilidad, tus tarifas y cómo quieres atender. Construimos el sistema alrededor de cómo tú quieres trabajar.'],
    },
  ],
  prompt: {
    title: '¿Ya intentaste armar esto solo y usando herramientas gratuitas?',
    body: 'Sabemos cómo termina esa historia. Hagámoslo bien desde el principio.',
  },
  cta: { label: 'Empieza por una auditoría', href: booking.link, booking: true },
};

/* /whitelabel — audiencia distinta: no un negocio final, sino alguien que
   quiere revender estos servicios. Además del Hero + Manifiesto, lleva tres
   secciones propias (ver src/pages/whitelabel.astro). */
export const heroWhitelabel = {
  eyebrow: 'White-label / Technical Backup',
  headline: 'Respaldo técnico para quienes quieren empezar a ganar dinero hoy',
  subhead:
    'Vende primero. Aprende la habilidad mientras ya te está generando ingresos, nosotros construimos detrás de ti.',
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
        'Una vez tienes el cliente, el delivery lo resolvemos contigo. Nadie te puede regalar el cliente: eso es lo que vale la pena perseguir primero.',
      ],
    },
    {
      id: 'construccion',
      index: '03',
      title: 'Te quedas en la construcción. Así es como la habilidad se queda contigo.',
      paragraphs: [
        'No desaparecemos con tu proyecto, eres parte de cada entrega. La próxima vez lo haces solo, y ya sabes exactamente qué quiere el mercado, porque lo vendiste antes de construirlo.',
      ],
    },
  ],
};

/* Secciones propias de /whitelabel, después del Manifiesto. */
export const whitelabel = {
  catalog: {
    title: 'Todo lo que hacemos, tú lo puedes vender',
    body: 'El mismo catálogo que ya ves en el resto del sitio. Tú pones la cara y cierras la venta, nosotros ejecutamos detrás.',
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
        body: 'Nos traes el alcance, te decimos el precio white-label real, y desde ahí defines cuánto le vas a cobrar tú. Este paso es obligatorio: nunca prometas un precio final a tu cliente antes de cotizar con nosotros.',
      },
      {
        title: 'Ejecutamos contigo, no en tu lugar.',
        body: 'Eres parte del proceso de entrega, así aprendes mientras cobras.',
      },
      {
        title: 'Tú cobras a tu cliente, nos pagas el precio white-label acordado.',
        body: 'El margen entre lo que cobras y lo que nos pagas es tuyo: tú decides cuánto agregar encima.',
      },
    ],
  },
  pricing: {
    title: 'Precios',
    body: 'Trabajamos por proyecto, no por hora. Te sugerimos un precio de venta orientativo para tu cliente, pero lo que decidas agregar por encima del precio white-label es completamente tuyo. A partir de varios proyectos cerrados con nosotros, se desbloquean mejores precios white-label, más margen para ti en cada proyecto siguiente.',
  },
  prompt: {
    title: '¿Listo o no, puedes vender esto hoy?',
    body: 'No necesitas portafolio, caso de estudio, ni seis meses más de tutoriales. Necesitas un cliente, y alguien que no te deje colgado en el momento que diga que sí.',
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
  { id: 'consultoria-ia', label: 'Consultoría IA', blurb: 'Auditoría y acompañamiento estratégico', icon: 'compass', href: '/consulta' },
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

/* ──────────────────────────── About Us — /about ──────────────────────────
   Enlazada desde el footer como "Quiénes somos". Sin cifras ni resultados
   numéricos inventados — mismo criterio ya aplicado al retirar el trust
   badge de "10+ años sirviendo a..." del Hero de home (ver
   docs/TEMP-Instrucciones-Dev-About-y-Disclaimer.md). */
export const about = {
  hero: {
    eyebrow: 'Quiénes somos',
    headline: 'Somos naŭ, tu socio de crecimiento tecnológico',
    subhead:
      'Ayudamos a negocios a dejar de perder ventas por falta de sistema, y a dejar de pagar por tecnología que nunca usan. Sin humo, sin promesas vacías: solo auditoría, ejecución y acompañamiento real.',
    cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
  },
  story: {
    title: 'La historia detrás de naŭ',
    paragraphs: [
      'naŭ nació de una frustración, la de ver, una y otra vez, el mismo patrón: negocios que compran una automatización, un sitio web o una integración, y terminan sin usarla. No porque la herramienta fuera mala, sino porque nadie se detuvo a entender el negocio antes de venderle algo.',
      'Después de ver demasiados negocios pagar por soluciones que nunca resolvieron nada, decidimos construir algo distinto.',
      'Hoy, naŭ es un equipo enfocado en tecnología y crecimiento que trata cada proyecto como si fuera propio. Diagnosticamos antes de proponer, y no consideramos terminado un trabajo hasta que el sistema está realmente en uso, no solo entregado.',
      'Porque tu resultado es, literalmente, el nuestro.',
    ],
  },
  founder: {
    quote:
      'Creo que todo negocio merece tecnología que realmente funcione para él, que no le quede grande ni que le sobre. Fundé naŭ después de más de 10 años moviéndome entre tecnología, negocios, ventas y comunicación, viendo el mismo error repetirse una y otra vez: implementar antes de entender. Mi misión es simple: que ningún cliente vuelva a pagar por algo que no usa.',
    name: 'Samuel',
    role: 'Fundador',
  },
  values: {
    title: 'Nuestros valores',
    items: [
      {
        title: 'Auditoría primero',
        body: 'No proponemos nada sin entender el negocio primero. Ninguna herramienta corrige un proceso mal diseñado.',
      },
      {
        title: 'Compromiso real',
        body: 'No desaparecemos después de la entrega. Un sistema nuevo implica hábitos nuevos, y nos quedamos hasta que el cambio se sostiene.',
      },
      {
        title: 'Ejecución ágil',
        body: 'Sistemas simples, sin exceso. Construimos rápido y sin fricciones innecesarias.',
      },
      {
        title: 'Transparencia sin cajas negras',
        body: 'Sabes qué estamos haciendo, por qué, y qué esperar en cada paso, sin letra pequeña.',
      },
    ],
  },
  closing: {
    title: '¿Listo para trabajar con un equipo al que sí le importa?',
    body: 'Empieza con una auditoría y hablemos de cómo podemos ayudar a tu negocio a crecer.',
    cta: { label: 'Obtén una auditoría', href: booking.link, booking: true },
  },
};

/* Bloque "Quiénes somos" corto y reusable — un solo componente
   (AboutBlock.astro), usado en /connect (entre el Hero y "Qué incluye el
   programa") y al final de las 15 páginas de servicio (8 públicas + 7
   para referidores), justo antes de su CTA final. Enlaza a /about para
   quien quiera más detalle. */
export const aboutBlock = {
  title: 'Quiénes somos',
  body: 'naŭ es la consultora de tecnología detrás de este y cada servicio del sitio. Liderada por Samuel, con más de 10 años entre tecnología, negocios y comunicación, diagnosticamos antes de proponer: no vendemos herramientas, resolvemos el problema real, y no lo damos por terminado hasta que el sistema funciona en tu día a día.',
  linkLabel: 'Conoce más sobre nosotros',
  href: '/about',
};

/* Descargo de responsabilidad sobre ingresos (sección 3 del documento) —
   en /connect, justo debajo del formulario. Sin banner de "borrador
   pendiente de revisión legal": esta pieza se publica tal cual. */
export const connectDisclaimer = {
  title: 'Descargo de responsabilidad sobre ingresos',
  paragraphs: [
    'La comisión que puedes ganar en el programa naŭ Connect varía según el servicio referido y las condiciones acordadas para cada caso: no existe un porcentaje único ni garantizado para todos los referidos. Las cifras o ejemplos que puedan mencionarse en este sitio son ilustrativos, no una promesa de ingreso.',
    'No garantizamos un monto mínimo de ganancias, una cantidad de referidos, ni un tiempo determinado para generar tu primera comisión. Los resultados dependen enteramente de tu propio esfuerzo, tu red de contactos y factores fuera de nuestro control. El desempeño de otros referidores no es indicativo de lo que tú puedas obtener.',
    'Participar en el programa es gratuito y no requiere ninguna compra ni inversión inicial.',
  ],
};

/* ─────────────────────────── naŭ Connect — /connect ────────────────────
   Programa de referidos: registro + código propio + enlaces listos para
   compartir, todo en la misma página, sin cuenta ni sesión (MVP, ver
   docs/TEMP-Instrucciones-Dev-Connect.md). */
export const connect = {
  eyebrow: 'naŭ Connect',
  title: 'Gana refiriendo lo que ya funciona',
  subhead:
    'Si conoces gente que necesita esto, te pagamos por conectarlos con nosotros. Sin vender tú, sin dar la cara técnica: solo conectar.',
  body: 'No es venta en frío. Es identificar cuando alguien de tu red tiene el problema que resolvemos, y ponerlos en contacto. Tú te llevas comisión; nosotros hacemos el resto.',
  ctaHero: 'Regístrate y obtén tu enlace de referido',
  registerTitle: 'Obtén tu código de referido',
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
    codeError: 'No pudimos comprobar la disponibilidad, puedes intentar registrarte igual.',
    submit: 'Registrarme',
    sending: 'Registrando…',
    error: 'No pudimos completar el registro. Inténtalo de nuevo o escríbenos a contacto@9nau.com.',
  },
  confirmation: {
    title: '¡Listo! Estos son tus enlaces',
    body: 'Ganas comisión por cada proyecto que cierres a través de tus enlaces. Te los enviamos también por email.',
    copy: 'Copiar',
    copied: 'Copiado',
    moreInfo: 'Más información',
  },
  /* Entre el hero y el formulario (ver
     docs/TEMP-Instrucciones-Dev-Connect-Expansion.md, sección 1.1). El
     punto 04 enlaza al Área de Recursos (connectResources.href). */
  programIncludes: {
    title: 'Qué incluye el programa',
    items: [
      {
        index: '01',
        title: 'Tu propio código de referido.',
        body: 'Cada venta que cierres queda identificada como tuya: de ahí salen tus enlaces, uno por cada servicio y uno general.',
      },
      {
        index: '02',
        title: 'Qué es cada servicio y qué problema resuelve.',
        body: 'Para que puedas explicárselo con claridad a quien refieras, sin necesidad de saber de tecnología.',
      },
      {
        index: '03',
        title: 'A quién le sirve cada servicio.',
        body: 'Para que sepas exactamente a quién presentárselo.',
      },
      {
        index: '04',
        title: 'Guías para conseguir a quién referir.',
        body: 'Un área de recursos con los primeros pasos para encontrar tu primera o tu décima venta.',
      },
    ],
  },
  /* Después del formulario/confirmación (sección 1.2 del documento). */
  faq: [
    {
      q: '¿Cómo y cuándo cobro mi comisión?',
      a: 'Ganas comisión por cada proyecto cerrado a través de tus enlaces, el porcentaje varía según el servicio y el acuerdo. Para retirar, necesitas verificarte primero, puedes hacerlo en cualquier momento agendando una llamada breve.',
    },
    {
      q: '¿Necesito experiencia en ventas o en tecnología?',
      a: 'No. Solo necesitas identificar quién podría necesitar el servicio y compartir tu enlace.',
    },
    {
      q: '¿Cómo sé si una venta quedó atribuida a mí?',
      a: 'En cuanto la persona usa tu enlace y contacta con nosotros, queda vinculada a ti.',
    },
    {
      q: '¿Puedo referir más de un servicio?',
      a: 'Sí, tienes un enlace por cada servicio y uno general.',
    },
    {
      q: '¿Tiene algún costo unirme al programa?',
      a: 'No, el registro es gratuito.',
    },
  ],
};

/* ───────────── Páginas de servicio para referidores — /connect/[servicio] ──
   Ocultas al público (sin enlaces en header/footer/menús, noindex): se llega
   sólo desde el email de confirmación, la pantalla de confirmación en vivo, o
   el Área de Recursos. No incluye White-label (no es parte del portafolio de
   Connect) ni Consultoría IA (fuera de esta ronda — ver documento, sección
   6). Mismos slugs que las páginas públicas de servicio. */
export const connectServiceInfo = {
  automatizacion: {
    what: 'Construimos sistemas que hacen solas las tareas repetitivas de un negocio: confirmaciones, seguimientos, entrada de datos, avisos. Usamos n8n, Make o desarrollo a medida, según lo que el negocio necesite.',
    market: 'Dueños de negocio que repiten la misma tarea manual muchas veces por semana. Equipos pequeños sin nadie dedicado a "operaciones". Negocios que ya usan varias herramientas, pero desconectadas entre sí.',
    faq: [
      { q: '¿Qué tan técnico tengo que ser para explicar esto?', a: 'No hace falta nada, con esta descripción alcanza. La parte técnica la resolvemos nosotros en la conversación con el cliente.' },
      { q: '¿Sirve para cualquier tipo de negocio?', a: 'Sirve para cualquiera que repita tareas manuales con frecuencia, el rubro no importa tanto como la repetición.' },
    ],
  },
  web: {
    what: 'Diseñamos y construimos sitios web pensados para generar una acción concreta (que te escriban, llamen o reserven), no solo para verse bien.',
    market: 'Negocios sin sitio web propio. Negocios con un sitio viejo, lento, o que ya no representa lo que hacen hoy. Cualquiera que dependa de que lo encuentren online para vender.',
    faq: [
      { q: '¿Y si el negocio ya tiene web?', a: 'También aplica: muchas veces el problema no es no tener sitio, sino tener uno que no convierte.' },
    ],
  },
  'seo-local': {
    what: 'Trabajamos la ficha de Google del negocio y su posicionamiento local para que aparezca cuando alguien busca cerca de su zona.',
    market: 'Negocios con ubicación física o zona de servicio: tiendas, clínicas, talleres, restaurantes, oficios. Cualquiera que dependa de clientes de su ciudad o barrio.',
    faq: [
      { q: '¿Aplica a negocios 100% online?', a: 'No, este servicio es específico para negocios con presencia física o zona de servicio definida.' },
    ],
  },
  'migracion-de-plataforma': {
    what: 'Migramos negocios de plataformas caras tipo Kajabi a infraestructura propia, manteniendo todo funcionando igual, pero pagando mucho menos cada mes.',
    market: 'Creadores de cursos, infoproductores, cualquier negocio digital pagando una cuota mensual alta por una plataforma todo-en-uno.',
    faq: [
      { q: '¿Cómo sé si alguien paga de más por su plataforma?', a: 'Si paga una mensualidad fija por una suite todo-en-uno (cursos, membresías, comunidad), probablemente aplica.' },
    ],
  },
  redes: {
    what: 'Gestionamos las redes sociales de un negocio de forma constante (contenido, calendario, publicación) para que no desaparezcan entre publicación y publicación.',
    market: 'Negocios que empezaron sus redes y las abandonaron. Negocios que saben que necesitan presencia, pero no tienen tiempo de sostenerla.',
    faq: [
      { q: '¿Cada cuánto publican?', a: 'Se define con cada cliente según el plan acordado.' },
    ],
  },
  mantenimiento: {
    what: 'Damos soporte y mantenimiento continuo a sitios, sistemas y automatizaciones que ya están funcionando: revisamos, actualizamos y resolvemos antes de que algo falle.',
    market: 'Cualquier negocio con un sitio, sistema o automatización ya en marcha (nuestro o de otro proveedor) que no tiene quién lo cuide.',
    faq: [
      { q: '¿Solo cubre lo que ustedes construyeron?', a: 'No, también damos soporte a sistemas existentes, con una revisión inicial previa.' },
    ],
  },
  consultas: {
    what: 'Montamos el sistema completo para que un profesional atienda a distancia: agenda, pagos y videoconsulta funcionando como un solo flujo.',
    market: 'Profesionales independientes (médicos, terapeutas, abogados, consultores) que quieren atender a distancia, o ya lo hacen con herramientas sueltas y desordenadas.',
    faq: [
      { q: '¿Sirve para cualquier profesión?', a: 'Aplica a cualquier profesional que atienda por citas y quiera (o ya intente) hacerlo a distancia.' },
    ],
  },
};

/* Copy común de las páginas /connect/[servicio] (título/CTA hacia el Área de
   Recursos) — el contenido específico de cada una vive en
   connectServiceInfo. */
export const connectServicePage = {
  kicker: 'Para referidores',
  whatTitle: 'Qué es',
  marketTitle: 'A quién se lo puedes ofrecer',
  faqTitle: 'Preguntas frecuentes',
  resourcesCta: {
    title: '¿Ya tienes a quién ofrecérselo?',
    body: 'El Área de Recursos tiene los primeros pasos para encontrar tu primera venta.',
    label: 'Ir al Área de Recursos',
  },
};

/* ───────────── Área de Recursos — /connect/recursos ─────────────────────── */
export const connectResources = {
  href: '/connect/recursos',
  eyebrow: 'Para referidores',
  title: 'Primeros pasos para tu primera venta',
  steps: [
    {
      index: '01',
      title: 'Elige un servicio.',
      body: 'Antes de compartir nada, elige un servicio del catálogo y entra a su página de información (la recibiste en tu correo de confirmación). Ahí verás de qué se trata y qué tipo de negocio o persona suele necesitarlo.',
    },
    {
      index: '02',
      title: 'Dónde conseguir personas a quién referir.',
      body: 'Empieza por tu propia red de contactos: familia, amigos, conocidos. Piensa en quién de tu círculo tiene un negocio o una necesidad que encaje con el perfil del servicio que elegiste, y ofréceselo directamente.',
    },
  ],
};

/* ──────────────────────────────── FOOTER ────────────────────────────────── */
export const footer = {
  blurb:
    'Construimos los sistemas para que tu negocio responda en minutos, cotice al instante y avise a tu equipo, antes de que el cliente llame a la competencia.',
  cta: {
    label: 'Obtén una auditoría',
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
      // Por ahora sólo tiene un enlace (/local): categoría organizativa
      // para cuando existan más páginas de industria (ver encargo del 2
      // de agosto de 2026, punto 2).
      title: 'Industrias',
      links: [{ label: 'Negocios locales', href: '/local' }],
    },
    {
      title: 'Agencia',
      links: [
        { label: 'Quiénes somos', href: '/about' },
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
