export const NAV_LINKS = [
  { label: 'Pack de Inicio', href: '#pack' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
];

export const CORE_PACK_FEATURES = [
  {
    title: 'Web profesional',
    description: 'Hasta 5 páginas, adaptada a móvil, con tu diseño y textos revisados.',
    icon: 'Monitor' as const,
  },
  {
    title: 'Fotos profesionales',
    description: 'Sesión de 1 hora en tu negocio. Fotos editadas para la web y redes.',
    icon: 'Camera' as const,
  },
  {
    title: 'Gestión de clientes',
    description: 'Cada solicitud queda registrada. Sabes quién te escribió, qué necesita y cuándo hacer seguimiento.',
    icon: 'Users' as const,
  },
  {
    title: 'WhatsApp y formulario',
    description: 'Botón de WhatsApp y formulario de contacto conectados a tu sistema de gestión.',
    icon: 'MessageCircle' as const,
  },
  {
    title: 'Google Business',
    description: 'Ficha de Google Maps creada o mejorada y enlazada con tu web.',
    icon: 'MapPin' as const,
  },
  {
    title: 'Legal (RGPD y LSSI)',
    description: 'Aviso legal, política de privacidad y banner de cookies incluidos.',
    icon: 'Shield' as const,
  },
  {
    title: 'Dominio y hosting',
    description: 'Primer año incluido. El dominio queda a tu nombre.',
    icon: 'Globe' as const,
  },
  {
    title: 'Formación',
    description: '30 minutos para aprender a usar el sistema de gestión y editar tu web.',
    icon: 'BookOpen' as const,
  },
];

export const PACK_VALUE_BREAKDOWN = [
  { item: 'Web profesional (5 páginas)', value: '1.200 €' },
  { item: 'Sesión de fotos profesional', value: '300 €' },
  { item: 'Sistema de gestión de clientes', value: '500 €' },
  { item: 'Google Business optimizado', value: '200 €' },
  { item: 'Textos legales (RGPD)', value: '150 €' },
  { item: 'Dominio y hosting (1 año)', value: '100 €' },
];
export const PACK_TOTAL_VALUE = '2.450 €';
export const PACK_PRICE = '490 €';

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Nos cuentas',
    day: 'Día 1',
    description: 'Reunión de 30 minutos donde nos cuentas qué hace tu negocio, quién es tu cliente y qué quieres conseguir. Sin tecnicismos.',
    icon: 'MessageCircle' as const,
  },
  {
    number: '02',
    title: 'Sesión de fotos',
    day: 'Días 2–3',
    description: 'Nuestra fotógrafa va a tu local y hace fotos profesionales de tu espacio, tu equipo y tus trabajos. Tú solo tienes que abrir la puerta.',
    icon: 'Camera' as const,
  },
  {
    number: '03',
    title: 'Montaje',
    day: 'Días 4–8',
    description: 'Diseñamos tu web con tus fotos reales, configuramos el formulario de contacto, el botón de WhatsApp y el sistema de gestión.',
    icon: 'Monitor' as const,
  },
  {
    number: '04',
    title: '¡En marcha!',
    day: 'Día 10',
    description: 'Te enseñamos a usar todo en 30 minutos, publicamos la web y activamos tu ficha de Google.',
    icon: 'Rocket' as const,
  },
];

export const PROBLEMS_SOLUTIONS = [
  {
    problem: 'Pierdes llamadas cuando estás trabajando.',
    solution: 'Formulario y botón de WhatsApp: los clientes te escriben a cualquier hora.',
  },
  {
    problem: 'Las solicitudes se pierden entre WhatsApp, libreta y email.',
    solution: 'Sistema de gestión sencillo: cada cliente, presupuesto y seguimiento en un solo lugar.',
  },
  {
    problem: 'Tus fotos son del móvil y no muestran tu calidad.',
    solution: 'Sesión de fotos profesional de tu local, equipo y trabajos.',
  },
  {
    problem: 'No apareces en Google Maps o tu ficha está incompleta.',
    solution: 'Ficha de Google Business configurada y conectada con tu web.',
  },
];

export const SOCIAL_PROOF = [
  {
    quote: 'Ahora me llegan solicitudes directamente desde Google. Antes dependía solo del boca a boca.',
    name: 'Cliente de hostelería',
    result: '+200% solicitudes en 3 meses',
  },
  {
    quote: 'Lo mejor es que no tuve que hacer nada. Me hicieron las fotos, montaron la web y me enseñaron a usarla en media hora.',
    name: 'Cliente de reformas',
    result: 'Web lista en 8 días',
  },
  {
    quote: 'El sistema de gestión me avisa cuando alguien rellena el formulario. Ya no se me escapa ningún presupuesto.',
    name: 'Cliente de estética',
    result: '0 clientes perdidos',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Yuli',
    initials: 'Y',
    role: 'Fotografía y diseño web',
    description: 'Fotógrafa profesional. Hace que tu negocio se vea en internet tan bien como es en persona.',
  },
  {
    name: 'Erik',
    initials: 'E',
    role: 'Software, publicidad y marketing 360',
    description: 'Más de 10 años creando software y campañas que convierten visitas en clientes.',
  },
];

export const WHY_US = [
  'Hablas siempre con las mismas dos personas, sin intermediarios.',
  'Fotos profesionales incluidas: tu web no usará imágenes de banco.',
  'Precio cerrado y sin permanencia. La web y el dominio son tuyos.',
  'Hablamos español, inglés y ruso.',
];

export const ADDONS = [
  {
    title: 'Mantenimiento y soporte',
    description: 'Hosting, copias de seguridad, actualizaciones y 1 h de cambios al mes.',
    price: 'desde 59 €/mes',
  },
  {
    title: 'Google Business y reseñas',
    description: 'Publicaciones en tu ficha y sistema para conseguir reseñas.',
    price: 'desde 49 €/mes',
  },
  {
    title: 'Reservas online',
    description: 'Citas desde la web con recordatorios por WhatsApp.',
    price: 'desde 150 €',
  },
  {
    title: 'Tienda online',
    description: 'Catálogo, pago con tarjeta y envíos.',
    price: 'desde 300 €',
  },
  {
    title: 'Idioma adicional',
    description: 'Web en inglés, catalán u otro idioma.',
    price: 'desde 90 €',
  },
  {
    title: 'Sesión de fotos extra',
    description: 'Producto, equipo o nueva temporada.',
    price: 'desde 150 €',
  },
  {
    title: 'Redes sociales',
    description: 'Plan mensual, 12 publicaciones con fotos propias e historias.',
    price: 'desde 250 €/mes',
  },
  {
    title: 'Publicidad Google y Meta',
    description: 'Campañas para conseguir solicitudes (presupuesto aparte).',
    price: 'desde 150 €/mes',
  },
];

export const FAQ_ITEMS = [
  {
    question: '¿Cuánto tiempo tarda en estar lista mi web?',
    answer: 'Nuestro pack de inicio está listo en 10 días. Proyectos más complejos pueden tardar entre 4–8 semanas dependiendo del alcance.',
  },
  {
    question: '¿Qué incluye el pack de inicio?',
    answer: 'Incluye diseño y desarrollo web profesional (hasta 5 páginas), sesión de fotos en tu negocio, sistema de gestión de clientes, botón de WhatsApp, ficha de Google Business, textos legales, dominio, hosting y formación.',
  },
  {
    question: '¿Qué es exactamente el sistema de gestión de clientes?',
    answer: 'Es una herramienta sencilla donde ves todas las personas que te han contactado desde tu web o WhatsApp. Puedes anotar qué necesitan, marcar si les enviaste presupuesto y poner recordatorios para hacer seguimiento. Como una agenda inteligente para no perder ni un cliente.',
  },
  {
    question: '¿Necesito conocimientos técnicos?',
    answer: 'No, nosotros nos encargamos de todo. Además incluimos 30 minutos de formación para que puedas gestionar tu web y el sistema de clientes de forma autónoma.',
  },
  {
    question: '¿Ofrecéis soporte después del lanzamiento?',
    answer: 'Sí, estamos siempre disponibles para resolver dudas y hacer ajustes. Si necesitas soporte continuo, tenemos un plan de mantenimiento desde 59 €/mes.',
  },
  {
    question: '¿Puedo añadir servicios adicionales después?',
    answer: 'Por supuesto. Puedes empezar con el pack de inicio y añadir complementos como tienda online, reservas, gestión de redes sociales o publicidad en cualquier momento.',
  },
  {
    question: '¿Cómo mido los resultados?',
    answer: 'Configuramos herramientas de analítica y te proporcionamos informes con métricas clave: visitas, solicitudes, llamadas y más.',
  },
];

export const PORTFOLIO = [
  {
    name: 'Comoyuli Photography',
    type: 'Fotografía profesional',
    description: 'Web de portfolio para estudio de fotografía de retratos en Madrid y Mallorca. Diseño minimalista con estética elegante que transmite la esencia de cada sesión.',
    url: 'https://comoyuli.com',
    tags: ['Diseño web', 'Portfolio', 'Fotografía'],
  },
  {
    name: 'Interzoo Viriato',
    type: 'Veterinaria y peluquería canina',
    description: 'Web completa para centro de cuidado de mascotas en Chamberí, Madrid. Incluye reserva de citas, catálogo de servicios y ficha de Google con más de 500 clientes satisfechos.',
    url: 'https://interzooviriato.es',
    tags: ['Diseño web', 'Google Business', 'Reservas'],
  },
];

export const FOOTER_SERVICES = [
  'Diseño Web',
  'Fotos Profesionales',
  'Gestión de Clientes',
  'Google Business',
  'Tienda Online',
  'Redes Sociales',
];

export const FOOTER_COMPANY = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Pack de Inicio', href: '#pack' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
];
