export const NAV_LINKS = [
  { label: 'Pack de Inicio', href: '#pack' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Trabajos', href: '#trabajos' },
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
    title: 'Que no se te escape ningún cliente',
    description: 'Cuando alguien te escribe por la web o WhatsApp, te llega un aviso. Tienes su nombre, qué quiere y si ya le contestaste. Como una agenda, pero que trabaja sola.',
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
    description: '30 minutos para aprender a usar todo y editar tu web.',
    icon: 'BookOpen' as const,
  },
];

export const PACK_VALUE_BREAKDOWN = [
  { item: 'Web profesional (5 páginas)', value: '1.200 €' },
  { item: 'Sesión de fotos profesional', value: '300 €' },
  { item: 'Sistema de gestión de clientes', value: '500 €' },
  { item: 'Google Business optimizado', value: '200 €' },
  { item: 'Textos legales (RGPD)', value: '150 €' },
  { item: 'Dominio + hosting (1 año)', value: '100 €' },
  { item: 'Formación personalizada', value: '100 €' },
];
export const PACK_TOTAL_VALUE = '2.550 €';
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
    problem: '¿Te hicieron una web con el Kit Digital y ni tú la usas?',
    solution: 'Web diseñada para tu negocio real, con tus fotos y que aparece cuando alguien busca lo que tú haces.',
  },
  {
    problem: 'Pierdes llamadas cuando estás trabajando.',
    solution: 'Formulario y botón de WhatsApp: los clientes te escriben a cualquier hora.',
  },
  {
    problem: 'Las solicitudes se pierden entre WhatsApp, libreta y email.',
    solution: 'Todo en un solo lugar: quién te escribió, qué necesita y si ya le contestaste.',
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
    name: 'Mario, bar de tapas en Chamberí',
    result: '+200% solicitudes en 3 meses',
  },
  {
    quote: 'Lo mejor es que no tuve que hacer nada. Me hicieron las fotos, montaron la web y me enseñaron a usarla en media hora.',
    name: 'Rubén, reformas en Getafe',
    result: 'Web lista en 8 días',
  },
  {
    quote: 'El sistema de gestión me avisa cuando alguien rellena el formulario. Ya no se me escapa ningún presupuesto.',
    name: 'Laura, centro de estética en Vallecas',
    result: '0 clientes perdidos',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Yuli',
    initials: 'Y',
    image: '/images/yuli.jpeg',
    linkedin: 'https://www.linkedin.com/in/yuliana-como-1a661a233/',
    role: 'Fotografía y diseño web',
    description: 'Fotógrafa profesional. Hace que tu negocio se vea en internet tan bien como es en persona.',
  },
  {
    name: 'Erik',
    initials: 'E',
    image: '/images/erik.jpeg',
    linkedin: 'https://www.linkedin.com/in/erik-romero-mkt/',
    role: 'Software, publicidad y estrategia para conseguir clientes',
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
    question: 'Ya me hicieron una web con el Kit Digital y no me ha servido. ¿En qué os diferenciáis?',
    answer: 'Muchos clientes llegan con esa experiencia. La diferencia es que nosotros no usamos plantillas genéricas. Hacemos fotos reales de tu negocio, configuramos tu ficha de Google para que aparezcas en búsquedas locales y te damos un sistema para gestionar cada contacto. No es una web para cumplir el expediente: es una herramienta para que te lleguen clientes.',
  },
  {
    question: '¿Cuánto tiempo tarda en estar lista mi web?',
    answer: '10 días. Proyectos más complejos pueden tardar entre 4–8 semanas dependiendo del alcance.',
  },
  {
    question: '¿Qué incluye el pack de inicio?',
    answer: 'Web profesional (hasta 5 páginas), sesión de fotos en tu negocio, sistema para gestionar contactos, botón de WhatsApp, ficha de Google Business, textos legales, dominio, hosting y formación.',
  },
  {
    question: '¿La web y el dominio son míos de verdad?',
    answer: 'Sí. El dominio se registra a tu nombre desde el primer día. Si algún día decides irte, te llevas todo. Sin ataduras.',
  },
  {
    question: '¿Necesito saber de informática?',
    answer: 'No. Nosotros nos encargamos de todo. Además incluimos 30 minutos de formación para que puedas gestionar tu web y el sistema de clientes tú solo.',
  },
  {
    question: '¿Y si no funciona? ¿Qué garantía tengo?',
    answer: 'Tienes 30 días de garantía. Si no es lo que esperabas, te devolvemos hasta el último céntimo. Antes de empezar te mostramos ejemplos reales y te explicamos exactamente qué vas a recibir.',
  },
  {
    question: '¿Puedo añadir cosas después?',
    answer: 'Claro. Puedes empezar con el pack de inicio y añadir tienda online, reservas, redes sociales o publicidad cuando quieras.',
  },
  {
    question: '¿Cómo sé si me llegan clientes?',
    answer: 'Te decimos cuánta gente ha visto tu web, cuántos te han escrito y de dónde vienen. Con números claros, sin lío.',
  },
];

export const PORTFOLIO = [
  {
    name: 'Comoyuli Photography',
    type: 'Fotografía profesional',
    description: 'Web de portfolio para estudio de fotografía de retratos en Madrid y Mallorca. Diseño minimalista con estética elegante.',
    url: 'https://comoyuli.com',
    image: '/images/portfolio-comoyuli.jpg',
    tags: ['Diseño web', 'Portfolio', 'Fotografía'],
  },
  {
    name: 'Interzoo Viriato',
    type: 'Veterinaria y peluquería canina',
    description: 'Web para centro de cuidado de mascotas en Chamberí, Madrid. Reserva de citas, servicios y ficha de Google con más de 500 clientes.',
    url: 'https://interzooviriato.es',
    image: '/images/portfolio-interzoo.jpg',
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
