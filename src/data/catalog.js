/* ═══════════════════════════════════════════════════════════════════════════
   CATÁLOGO — nichos y objetivos del cuestionario
   ───────────────────────────────────────────────────────────────────────────
   Única fuente de verdad de las dos preguntas (nicho → objetivo).

   El catálogo de ofertas (precios, tarjetas por nicho) se retiró el 25 de
   julio de 2026: una vez respondidas las dos preguntas, el sitio pasa a
   mostrar el calendario de reserva directamente. Cuando existan páginas de
   industria reales, este archivo es donde vuelve a crecer.

   Si cambias un `id` de nicho u objetivo, sube SCHEMA_VERSION en
   src/data/site.js para invalidar los estados guardados de los visitantes.
   ═══════════════════════════════════════════════════════════════════════════ */

export const niches = [
  {
    id: 'profesional',
    label: 'Profesional',
    option: 'Profesional independiente',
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
  },
  {
    id: 'reformista',
    label: 'Reformista',
    option: 'Reforma y obra',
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
  },
  {
    id: 'negocio-local',
    label: 'Negocio Local',
    option: 'Negocio local',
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
  },
  {
    id: 'general',
    label: 'Otro',
    option: 'Otro',
    hint: '',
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
  },
];
