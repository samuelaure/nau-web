/* ═══════════════════════════════════════════════════════════════════════════
   CATÁLOGO — nichos, objetivos, ofertas y ordenamientos
   ───────────────────────────────────────────────────────────────────────────
   Esta es la ÚNICA fuente de verdad del contenido condicional del sitio.
   Todo lo demás (rutas, tarjetas, menú del header, orden) se deriva de aquí.

   ⚠️  CAMPOS CON COPY PROVISIONAL — sustituir por el texto definitivo:
       · offer.tagline        → línea de apoyo bajo el nombre
       · offer.primary        → copy de la tarjeta cuando es la oferta principal
       · offer.secondary      → copy de la tarjeta cuando va como secundaria
       · offer.includes[]     → viñetas de la tarjeta principal
       · offer.price          → precio real (hoy son cifras de relleno)
       Ver docs/contenido-pendiente.md para el checklist completo.

   REGLAS DEL MODELO
   1. Las ofertas viven DENTRO de cada nicho. Dos nichos pueden compartir el
      nombre de una oferta pero son ofertas distintas, con copy y precio propios.
   2. `order` define solo la prioridad. Si un objetivo no lista todas las
      ofertas del nicho, las que falten se añaden al final en el orden del
      catálogo (ver src/lib/resolve.js). Nunca se pierde una oferta.
   3. Añadir un nicho = añadir una entrada aquí. No hay que tocar código.
   4. Si cambias un `id` de nicho, objetivo u oferta, sube SCHEMA_VERSION en
      src/data/site.js para invalidar los estados guardados de los visitantes.
   ═══════════════════════════════════════════════════════════════════════════ */

/** Precio de relleno. `draft: true` hace que el sitio lo marque como provisional. */
const precio = (amount, note) => ({ amount, currency: 'USD', note, draft: true });

export const niches = [
  /* ───────────────────────────── PROFESIONAL ───────────────────────────── */
  {
    id: 'profesional',
    label: 'Profesional',
    // Texto de la opción en la pregunta 1
    option: 'Soy un profesional independiente',
    hint: 'Consulta, estudio o práctica propia. Psicología, derecho, salud, coaching, asesoría.',
    icon: 'person',

    goals: [
      {
        id: 'distancia',
        label: 'Quiero atender a distancia y dejar de depender de lo presencial',
        short: 'Atender a distancia',
      },
      {
        id: 'automatizar',
        label: 'Quiero automatizar el trabajo repetitivo de mi consulta',
        short: 'Automatizar lo repetitivo',
      },
      {
        id: 'diagnostico',
        label: 'No lo tengo claro — quiero un diagnóstico',
        short: 'Quiero un diagnóstico',
      },
    ],

    offers: [
      {
        id: 'consultas-internet',
        name: 'Consultas por Internet',
        icon: 'video',
        tagline: 'Atiende desde donde estés, con la misma seriedad que en consulta.',
        primary: {
          headline: 'Tu consulta, disponible a distancia y sin fricción',
          body: 'Montamos el circuito completo: agenda en línea, videollamada, recordatorios automáticos y cobro. El paciente reserva solo y tú recibes la sesión lista en tu calendario.',
        },
        secondary: {
          body: 'Agenda en línea, videollamada y cobro integrados para atender sin depender de lo presencial.',
        },
        includes: [
          'Agenda en línea conectada a tu calendario',
          'Videollamada y sala de espera propia',
          'Recordatorios automáticos por email y WhatsApp',
          'Cobro en línea y comprobantes',
          'Formulario de admisión previo a la sesión',
        ],
        price: precio(690, 'Implementación única · sin mensualidad obligatoria'),
      },
      {
        id: 'ai-consulting',
        name: 'AI Consulting',
        icon: 'compass',
        tagline: 'Diagnóstico antes que herramientas. Qué te sirve y qué puedes ignorar.',
        primary: {
          headline: 'Antes de comprar nada, entiende qué necesitas de verdad',
          body: 'Auditamos cómo trabajas hoy, dónde se te va el tiempo y qué tecnología encaja con tu práctica. Sales con un plan priorizado y una recomendación honesta — incluida la de no implementar algo.',
        },
        secondary: {
          body: 'Auditoría de tu operación y un plan priorizado de qué tecnología te conviene, y cuál no.',
        },
        includes: [
          'Auditoría de tu operación actual',
          'Mapa de oportunidades priorizado por impacto',
          'Recomendación concreta de herramientas (y de qué descartar)',
          'Estimación de coste y esfuerzo por cada frente',
          'Sesión de presentación y resolución de dudas',
        ],
        price: precio(450, 'Diagnóstico único · descontable de la implementación'),
      },
      {
        id: 'automatizacion',
        name: 'Automatización de procesos',
        icon: 'flow',
        tagline: 'El trabajo repetitivo deja de pasar por tus manos.',
        primary: {
          headline: 'Deja de hacer a mano lo que puede hacerse solo',
          body: 'Identificamos las tareas que repites cada semana y las convertimos en flujos que se ejecutan sin ti: seguimientos, recordatorios, informes, traspaso de datos entre herramientas.',
        },
        secondary: {
          body: 'Convertimos tus tareas repetitivas en flujos automáticos que corren sin supervisión.',
        },
        includes: [
          'Mapeo de tus procesos repetitivos',
          'Automatizaciones a medida (n8n, Make o código propio)',
          'Conexión entre las herramientas que ya usas',
          'Alertas cuando algo falla',
          'Documentación para que no dependas de nosotros',
        ],
        price: precio(890, 'Por flujo implementado · presupuesto según alcance'),
      },
      {
        id: 'mantenimiento',
        name: 'Mantenimiento y soporte continuo',
        icon: 'shield',
        tagline: 'Alguien vigilando que todo siga funcionando.',
        primary: {
          headline: 'Que el sistema siga en pie cuando dejes de mirarlo',
          body: 'La mayoría de implementaciones se abandonan porque nadie las mantiene. Nos quedamos: actualizaciones, monitorización, arreglos y una persona a la que escribir cuando algo se rompe.',
        },
        secondary: {
          body: 'Actualizaciones, monitorización y soporte para que lo implementado siga en uso.',
        },
        includes: [
          'Monitorización activa y alertas',
          'Actualizaciones de seguridad y dependencias',
          'Arreglos incluidos dentro del alcance',
          'Canal directo de soporte',
          'Informe mensual de estado',
        ],
        price: precio(160, 'Mensual · sin permanencia'),
      },
      {
        id: 'sitio-web',
        name: 'Sitio web',
        icon: 'window',
        tagline: 'La primera impresión de tu práctica profesional.',
        primary: {
          headline: 'Un sitio que transmite el nivel de tu trabajo',
          body: 'Diseño sobrio, carga rápida y una estructura pensada para que quien llega entienda qué haces y reserve. Sin plantillas genéricas ni relleno.',
        },
        secondary: {
          body: 'Sitio profesional, rápido y sobrio, diseñado para que te contacten sin fricción.',
        },
        includes: [
          'Diseño a medida, sin plantillas',
          'Optimizado para móvil y para velocidad',
          'SEO técnico base e indexación',
          'Formulario y reserva conectados',
          'Dominio, hosting y SSL el primer año',
        ],
        price: precio(560, 'Pago único · dominio y hosting incluidos'),
      },
    ],

    order: {
      distancia: ['consultas-internet', 'ai-consulting', 'automatizacion', 'mantenimiento'],
      automatizar: ['automatizacion', 'ai-consulting', 'consultas-internet', 'mantenimiento'],
      diagnostico: ['ai-consulting', 'consultas-internet', 'automatizacion', 'sitio-web'],
    },

    // Menú del header, propio de este nicho
    // La primera entrada del menú es un desplegable «Servicios» con las ofertas
    // del nicho, generado en src/lib/menu.js. Aquí van sólo los enlaces simples.
    menu: [
      { label: 'Cómo trabajamos', href: '#metodo' },
      { label: 'Preguntas', href: '#faq' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },

  /* ──────────────────────────── NEGOCIO LOCAL ──────────────────────────── */
  {
    id: 'negocio-local',
    label: 'Negocio Local',
    option: 'Tengo un negocio local',
    hint: 'Local, tienda o servicio con clientes de tu zona. Restauración, retail, estética, taller.',
    icon: 'storefront',

    goals: [
      {
        id: 'encontrar',
        label: 'Que me encuentren cuando buscan en Google y en el mapa',
        short: 'Que me encuentren',
      },
      {
        id: 'redes',
        label: 'Que mi negocio tenga presencia real en redes sociales',
        short: 'Presencia en redes',
      },
      {
        id: 'diagnostico',
        label: 'No lo tengo claro — quiero un diagnóstico',
        short: 'Quiero un diagnóstico',
      },
    ],

    offers: [
      {
        id: 'seo-local',
        name: 'SEO local + Google Business Profile',
        icon: 'pin',
        tagline: 'Aparecer en el mapa cuando alguien cerca te busca.',
        primary: {
          headline: 'Que te encuentren justo cuando te están buscando',
          body: 'Optimizamos tu ficha de Google, tu presencia en el mapa y las señales locales que Google usa para decidir a quién muestra. El objetivo es concreto: aparecer en las tres primeras posiciones del paquete local.',
        },
        secondary: {
          body: 'Optimización de tu ficha de Google y del mapa para aparecer en las búsquedas de tu zona.',
        },
        includes: [
          'Ficha de Google Business Profile optimizada',
          'Categorías, servicios y atributos correctos',
          'Estrategia de reseñas y respuestas',
          'Citas y directorios locales coherentes',
          'Informe mensual de posiciones y llamadas',
        ],
        price: precio(340, 'Mensual · primer mes de puesta a punto aparte'),
      },
      {
        id: 'redes-sociales',
        name: 'Presencia activa en redes',
        icon: 'broadcast',
        tagline: 'Un perfil vivo, no un escaparate abandonado.',
        primary: {
          headline: 'Un perfil que demuestra que el negocio está vivo',
          body: 'Publicación constante con la voz de tu negocio, respuesta a mensajes y un calendario que no depende de que tengas un rato libre. Sin promesas de viralidad: constancia y coherencia.',
        },
        secondary: {
          body: 'Publicación constante y gestión de mensajes para que tu perfil no parezca abandonado.',
        },
        includes: [
          'Calendario de contenido mensual',
          'Piezas gráficas con tu identidad',
          'Publicación programada y gestión de mensajes',
          'Adaptación a Instagram, Facebook y Google',
          'Informe mensual de alcance e interacción',
        ],
        price: precio(420, 'Mensual · sin permanencia'),
      },
      {
        id: 'sitio-web',
        name: 'Sitio web',
        icon: 'window',
        tagline: 'El sitio al que Google y tus clientes van a mirar.',
        primary: {
          headline: 'Tu negocio, creíble desde el primer vistazo',
          body: 'Un sitio claro con lo que la gente busca: qué haces, dónde estás, cuándo abres y cómo contactarte. Rápido en móvil, porque ahí es donde te van a mirar.',
        },
        secondary: {
          body: 'Sitio rápido y claro con horarios, ubicación y contacto directo por WhatsApp.',
        },
        includes: [
          'Diseño a medida, adaptado a móvil',
          'Horarios, ubicación y mapa integrados',
          'Contacto directo por WhatsApp',
          'SEO técnico base e indexación',
          'Dominio, hosting y SSL el primer año',
        ],
        price: precio(560, 'Pago único · dominio y hosting incluidos'),
      },
      {
        id: 'ai-consulting',
        name: 'AI Consulting',
        icon: 'compass',
        tagline: 'Diagnóstico antes que herramientas. Qué te sirve y qué puedes ignorar.',
        primary: {
          headline: 'Antes de comprar nada, entiende qué necesitas de verdad',
          body: 'Miramos cómo entran tus clientes hoy, dónde se pierden y qué tecnología cambiaría eso. Sales con un plan priorizado y una recomendación honesta — incluida la de no implementar algo.',
        },
        secondary: {
          body: 'Auditoría de tu operación y un plan priorizado de qué tecnología te conviene, y cuál no.',
        },
        includes: [
          'Auditoría de cómo captas clientes hoy',
          'Mapa de oportunidades priorizado por impacto',
          'Recomendación concreta de herramientas (y de qué descartar)',
          'Estimación de coste y esfuerzo por cada frente',
          'Sesión de presentación y resolución de dudas',
        ],
        price: precio(450, 'Diagnóstico único · descontable de la implementación'),
      },
    ],

    order: {
      encontrar: ['seo-local', 'sitio-web', 'redes-sociales', 'ai-consulting'],
      redes: ['redes-sociales', 'seo-local', 'sitio-web', 'ai-consulting'],
      diagnostico: ['ai-consulting', 'seo-local', 'redes-sociales', 'sitio-web'],
    },

    // La primera entrada del menú es un desplegable «Servicios» con las ofertas
    // del nicho, generado en src/lib/menu.js. Aquí van sólo los enlaces simples.
    menu: [
      { label: 'Cómo trabajamos', href: '#metodo' },
      { label: 'Preguntas', href: '#faq' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },

  /* ───────────────────────────── REFORMISTA ────────────────────────────── */
  {
    id: 'reformista',
    label: 'Reformista',
    option: 'Trabajo en reformas y obra',
    hint: 'Reformas, construcción, instalaciones y oficios. Trabajas por presupuesto y por obra.',
    icon: 'tools',

    goals: [
      {
        id: 'obras',
        label: 'Conseguir más obras y presupuestos',
        short: 'Más obras y presupuestos',
      },
      {
        id: 'presencia',
        label: 'Tener una presencia digital que dé confianza',
        short: 'Presencia que dé confianza',
      },
      {
        id: 'diagnostico',
        label: 'No lo tengo claro — quiero un diagnóstico',
        short: 'Quiero un diagnóstico',
      },
    ],

    offers: [
      {
        id: 'seo-local',
        name: 'SEO local + Google Business Profile',
        icon: 'pin',
        tagline: 'Salir cuando alguien de tu zona busca a quién contratar.',
        primary: {
          headline: 'Que te llamen a ti cuando buscan reformas en tu zona',
          body: 'Optimizamos tu ficha de Google y las señales locales para que aparezcas en el mapa. En este oficio, la mayoría de presupuestos empiezan con una búsqueda y una llamada.',
        },
        secondary: {
          body: 'Optimización de tu ficha de Google y del mapa para recibir llamadas de tu zona.',
        },
        includes: [
          'Ficha de Google Business Profile optimizada',
          'Fotos de obra ordenadas por tipo de trabajo',
          'Estrategia de reseñas tras cada obra',
          'Citas y directorios del sector',
          'Informe mensual de posiciones y llamadas',
        ],
        price: precio(340, 'Mensual · primer mes de puesta a punto aparte'),
      },
      {
        id: 'sitio-web',
        name: 'Sitio web',
        icon: 'window',
        tagline: 'El portafolio que convierte una duda en un presupuesto.',
        primary: {
          headline: 'Tu trabajo, mostrado como para justificar el precio',
          body: 'Un sitio con obras reales, antes y después, y la información que un cliente necesita para decidirse a pedirte presupuesto. Ese es el único objetivo de la página.',
        },
        secondary: {
          body: 'Portafolio de obras con antes y después, y solicitud de presupuesto directa.',
        },
        includes: [
          'Galería de obras con antes y después',
          'Formulario de solicitud de presupuesto',
          'Contacto directo por WhatsApp y llamada',
          'Zonas de trabajo y tipos de obra',
          'Dominio, hosting y SSL el primer año',
        ],
        price: precio(560, 'Pago único · dominio y hosting incluidos'),
      },
      {
        id: 'redes-sociales',
        name: 'Presencia activa en redes',
        icon: 'broadcast',
        tagline: 'Tu obra terminada, contada bien y de forma constante.',
        primary: {
          headline: 'Cada obra terminada es contenido que trae la siguiente',
          body: 'Convertimos las fotos de tus obras en publicaciones constantes que demuestran oficio. La confianza en este sector se construye enseñando trabajo, no anunciándolo.',
        },
        secondary: {
          body: 'Convertimos tus obras terminadas en publicaciones constantes que generan confianza.',
        },
        includes: [
          'Calendario de contenido mensual',
          'Edición de tus fotos de obra',
          'Publicación programada y gestión de mensajes',
          'Formatos para Instagram y Facebook',
          'Informe mensual de alcance e interacción',
        ],
        price: precio(420, 'Mensual · sin permanencia'),
      },
      {
        id: 'ai-consulting',
        name: 'AI Consulting',
        icon: 'compass',
        tagline: 'Diagnóstico antes que herramientas. Qué te sirve y qué puedes ignorar.',
        primary: {
          headline: 'Antes de comprar nada, entiende qué necesitas de verdad',
          body: 'Revisamos cómo llegan tus presupuestos, cuántos se caen y en qué punto. Sales con un plan priorizado y una recomendación honesta — incluida la de no implementar algo.',
        },
        secondary: {
          body: 'Auditoría de tu operación y un plan priorizado de qué tecnología te conviene, y cuál no.',
        },
        includes: [
          'Auditoría de cómo llegan y se cierran tus presupuestos',
          'Mapa de oportunidades priorizado por impacto',
          'Recomendación concreta de herramientas (y de qué descartar)',
          'Estimación de coste y esfuerzo por cada frente',
          'Sesión de presentación y resolución de dudas',
        ],
        price: precio(450, 'Diagnóstico único · descontable de la implementación'),
      },
    ],

    order: {
      obras: ['seo-local', 'sitio-web', 'redes-sociales', 'ai-consulting'],
      presencia: ['sitio-web', 'seo-local', 'redes-sociales', 'ai-consulting'],
      diagnostico: ['ai-consulting', 'seo-local', 'sitio-web', 'redes-sociales'],
    },

    // La primera entrada del menú es un desplegable «Servicios» con las ofertas
    // del nicho, generado en src/lib/menu.js. Aquí van sólo los enlaces simples.
    menu: [
      { label: 'Cómo trabajamos', href: '#metodo' },
      { label: 'Preguntas', href: '#faq' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },

  /* ─────────────────────── OTRO (SERVICIOS GENERALES) ──────────────────── */
  {
    id: 'general',
    label: 'Otro',
    option: 'Otro tipo de negocio',
    hint: 'No encajas en los anteriores, o prefieres ver el catálogo completo de servicios.',
    icon: 'grid',

    goals: [
      {
        id: 'vender',
        label: 'Quiero vender más y conseguir más clientes',
        short: 'Vender más',
      },
      {
        id: 'tiempo',
        label: 'Quiero liberar tiempo y dejar de hacerlo todo a mano',
        short: 'Liberar tiempo',
      },
      {
        id: 'entender',
        label: 'Quiero entender qué tecnología me conviene',
        short: 'Entender qué me conviene',
      },
    ],

    offers: [
      {
        id: 'ai-consulting',
        name: 'AI Consulting',
        icon: 'compass',
        tagline: 'Diagnóstico antes que herramientas. Qué te sirve y qué puedes ignorar.',
        primary: {
          headline: 'Antes de comprar nada, entiende qué necesitas de verdad',
          body: 'Auditamos tu operación completa, identificamos dónde la tecnología cambia el resultado y dónde no, y te entregamos un plan priorizado. Incluye la recomendación de no implementar algo si no toca.',
        },
        secondary: {
          body: 'Auditoría de tu operación y un plan priorizado de qué tecnología te conviene, y cuál no.',
        },
        includes: [
          'Auditoría de tu operación completa',
          'Mapa de oportunidades priorizado por impacto',
          'Recomendación concreta de herramientas (y de qué descartar)',
          'Estimación de coste y esfuerzo por cada frente',
          'Sesión de presentación y resolución de dudas',
        ],
        price: precio(450, 'Diagnóstico único · descontable de la implementación'),
      },
      {
        id: 'automatizacion',
        name: 'Automatización de procesos',
        icon: 'flow',
        tagline: 'n8n, Make o desarrollo propio, según lo que aguante tu operación.',
        primary: {
          headline: 'Deja de hacer a mano lo que puede hacerse solo',
          body: 'Mapeamos tus procesos, elegimos la herramienta adecuada — n8n, Make o código a medida — y construimos flujos que corren sin supervisión. La herramienta se elige después del diagnóstico, no antes.',
        },
        secondary: {
          body: 'Flujos automáticos con n8n, Make o desarrollo propio, según lo que necesite tu operación.',
        },
        includes: [
          'Mapeo de tus procesos repetitivos',
          'Automatizaciones a medida (n8n, Make o código propio)',
          'Conexión entre las herramientas que ya usas',
          'Alertas cuando algo falla',
          'Documentación para que no dependas de nosotros',
        ],
        price: precio(890, 'Por flujo implementado · presupuesto según alcance'),
      },
      {
        id: 'migracion',
        name: 'Migración de plataforma cara → infraestructura propia',
        icon: 'server',
        tagline: 'Deja de pagar por usuario y por mes lo que puedes tener en casa.',
        primary: {
          headline: 'La cuota mensual que pagas ya supera lo que costaría tenerlo tuyo',
          body: 'Muchas empresas pagan miles al año por plataformas que usan al 20%. Analizamos qué usas de verdad, montamos el equivalente en infraestructura propia y hacemos la migración sin cortar la operación.',
        },
        secondary: {
          body: 'Salimos de plataformas caras hacia infraestructura propia, sin cortar la operación.',
        },
        includes: [
          'Análisis de coste actual vs. coste propio',
          'Diseño de la arquitectura de reemplazo',
          'Migración de datos con verificación',
          'Plan de vuelta atrás por si algo falla',
          'Formación al equipo y documentación',
        ],
        price: precio(2400, 'Proyecto · presupuesto según volumen de datos'),
      },
      {
        id: 'sitio-web',
        name: 'Sitio web',
        icon: 'window',
        tagline: 'La base sobre la que se apoya todo lo demás.',
        primary: {
          headline: 'Un sitio que hace su trabajo: explicar y convertir',
          body: 'Diseño a medida, carga rápida y una estructura pensada para que quien entra entienda qué haces y dé el siguiente paso. Sin plantillas y sin relleno.',
        },
        secondary: {
          body: 'Sitio a medida, rápido y claro, diseñado para explicar y convertir.',
        },
        includes: [
          'Diseño a medida, sin plantillas',
          'Optimizado para móvil y para velocidad',
          'SEO técnico base e indexación',
          'Formularios y analítica conectados',
          'Dominio, hosting y SSL el primer año',
        ],
        price: precio(560, 'Pago único · dominio y hosting incluidos'),
      },
      {
        id: 'seo-local',
        name: 'SEO local + Google Business Profile',
        icon: 'pin',
        tagline: 'Aparecer en el mapa cuando alguien cerca te busca.',
        primary: {
          headline: 'Que te encuentren justo cuando te están buscando',
          body: 'Optimizamos tu ficha de Google, tu presencia en el mapa y las señales locales que Google usa para decidir a quién muestra en el paquete local.',
        },
        secondary: {
          body: 'Optimización de tu ficha de Google y del mapa para aparecer en las búsquedas de tu zona.',
        },
        includes: [
          'Ficha de Google Business Profile optimizada',
          'Categorías, servicios y atributos correctos',
          'Estrategia de reseñas y respuestas',
          'Citas y directorios locales coherentes',
          'Informe mensual de posiciones y llamadas',
        ],
        price: precio(340, 'Mensual · primer mes de puesta a punto aparte'),
      },
      {
        id: 'redes-sociales',
        name: 'Presencia activa en redes',
        icon: 'broadcast',
        tagline: 'Un perfil vivo, no un escaparate abandonado.',
        primary: {
          headline: 'Un perfil que demuestra que el negocio está vivo',
          body: 'Publicación constante con la voz de tu marca, respuesta a mensajes y un calendario que no depende de que tengas un rato libre. Sin promesas de viralidad: constancia y coherencia.',
        },
        secondary: {
          body: 'Publicación constante y gestión de mensajes para que tu perfil no parezca abandonado.',
        },
        includes: [
          'Calendario de contenido mensual',
          'Piezas gráficas con tu identidad',
          'Publicación programada y gestión de mensajes',
          'Adaptación a cada red donde estés',
          'Informe mensual de alcance e interacción',
        ],
        price: precio(420, 'Mensual · sin permanencia'),
      },
      {
        id: 'mantenimiento',
        name: 'Mantenimiento y soporte continuo',
        icon: 'shield',
        tagline: 'Alguien vigilando que todo siga funcionando.',
        primary: {
          headline: 'Que el sistema siga en pie cuando dejes de mirarlo',
          body: 'La mayoría de implementaciones se abandonan porque nadie las mantiene. Nos quedamos: actualizaciones, monitorización, arreglos y una persona a la que escribir cuando algo se rompe.',
        },
        secondary: {
          body: 'Actualizaciones, monitorización y soporte para que lo implementado siga en uso.',
        },
        includes: [
          'Monitorización activa y alertas',
          'Actualizaciones de seguridad y dependencias',
          'Arreglos incluidos dentro del alcance',
          'Canal directo de soporte',
          'Informe mensual de estado',
        ],
        price: precio(160, 'Mensual · sin permanencia'),
      },
    ],

    order: {
      vender: ['sitio-web', 'seo-local', 'redes-sociales', 'ai-consulting', 'automatizacion'],
      tiempo: ['automatizacion', 'ai-consulting', 'migracion', 'mantenimiento', 'sitio-web'],
      entender: ['ai-consulting', 'automatizacion', 'migracion', 'sitio-web', 'mantenimiento'],
    },

    // La primera entrada del menú es un desplegable «Servicios» con las ofertas
    // del nicho, generado en src/lib/menu.js. Aquí van sólo los enlaces simples.
    menu: [
      { label: 'Cómo trabajamos', href: '#metodo' },
      { label: 'Preguntas', href: '#faq' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },
];

/* ─────────────────────────── OBJETIVO SINTÉTICO ────────────────────────────
   "Ver todas las ofertas" equivale a nicho `general` + objetivo `catalogo`.
   No aparece nunca como opción de la pregunta 2: solo se alcanza desde el
   enlace del final del sitio y desde la ruta /ofertas.
   Sin `order` propio → usa el orden del catálogo del nicho `general`.
   ─────────────────────────────────────────────────────────────────────────── */
export const SYNTHETIC_GOAL = {
  id: 'catalogo',
  label: 'Todas nuestras ofertas',
  short: 'Catálogo completo',
  synthetic: true,
};
