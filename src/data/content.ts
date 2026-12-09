export interface NavItem {
  label: string;
  href: string;
  code: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  url: string;
  domain: string;
  category: string;
  year: string;
  summary: string;
  screenshot?: string;
  screenshotFit?: 'cover' | 'contain';
  theme:
    | 'floral-noir'
    | 'print-studio'
    | 'hotel-lux'
    | 'textile-grid'
    | 'floral-ethereal';
  tags: string[];
  layout: 'wide-left' | 'offset-right' | 'center-feature';
}

export interface PillarItem {
  number: string;
  code: string;
  title: string;
  description: string;
  metric: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const OFFICIAL_EMAIL = 'orbitaexpertosdigitales@gmail.com';

export const VALUE_PROPOSITION_COPY =
  'Combinar diseño y tecnología para construir soluciones útiles, funcionales y alineadas con los objetivos de cada cliente. El enfoque es entender la necesidad del negocio antes de definir la solución.';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio', code: '01' },
  { label: 'Servicios', href: '#servicios', code: '02' },
  { label: 'Proyectos', href: '#proyectos', code: '03' },
  { label: 'Quiénes somos', href: '#quienes-somos', code: '04' },
  { label: 'Preguntas frecuentes', href: '#faq', code: '05' },
  { label: 'Contacto', href: '#contacto', code: '06' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'desarrollo-web',
    index: '01',
    code: 'ORB.WEB // 01',
    title: 'Desarrollo Web',
    subtitle: 'Arquitectura digital de precisión',
    description: 'Páginas corporativas, catálogos y tiendas en línea.',
    detail:
      'Diseñamos experiencias veloces, memorables y construidas para convertir visitantes en clientes con estética impecable.',
    highlights: ['Corporativas', 'Catálogos', 'Tiendas Online'],
  },
  {
    id: 'soluciones-tecnologicas',
    index: '02',
    code: 'ORB.SYS // 02',
    title: 'Soluciones Tecnológicas',
    subtitle: 'Ingeniería hecha a tu escala',
    description: 'Software e integraciones a medida.',
    detail:
      'Desarrollamos plataformas internas, APIs y conectores robustos que se adaptan exactamente al ritmo de tu operación.',
    highlights: ['Software a Medida', 'APIs & Cloud', 'Arquitectura Escalable'],
  },
  {
    id: 'automatizacion',
    index: '03',
    code: 'ORB.AUTO // 03',
    title: 'Automatización',
    subtitle: 'Operación sin fricción manual',
    description: 'Optimización de tareas y procesos de negocio.',
    detail:
      'Conectamos tus herramientas y eliminamos cuellos de botella repetitivos para liberar tiempo estratégico y reducir errores.',
    highlights: ['Flujos 24/7', 'Integración CRM', 'Cero Retrabajo'],
  },
  {
    id: 'inteligencia-artificial',
    index: '04',
    code: 'ORB.AI // 04',
    title: 'Inteligencia Artificial',
    subtitle: 'IA con retorno tangible',
    description: 'Soluciones aplicadas a necesidades empresariales.',
    detail:
      'Implementamos asistentes inteligentes, procesamiento de información y agentes aplicados directamente a retos reales de tu negocio.',
    highlights: ['Agentes IA', 'Automatización Cognitiva', 'Datos en Tiempo Real'],
  },
  {
    id: 'tecnologia-nfc',
    index: '05',
    code: 'ORB.NFC // 05',
    title: 'Tecnología NFC y Productos Digitales',
    subtitle: 'Puente instantáneo entre físico y digital',
    description: 'Experiencias de interacción y acceso a información.',
    detail:
      'Creamos tarjetas, exhibidores y productos inteligentes que conectan con cualquier smartphone en un solo toque, sin apps.',
    highlights: ['Acceso Instantáneo', 'Sin Aplicaciones', 'Contenido Vivo'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'doy-flores',
    index: '01',
    name: 'Doy Flores',
    url: 'https://doyflores.com',
    domain: 'doyflores.com',
    category: 'E-Commerce Floral · Medellín',
    year: '2025',
    summary:
      'Tienda en línea de arreglos florales premium con entrega el mismo día en Medellín, diseñada para destacar cada pieza con compra rápida.',
    screenshot: '/projects/doy-flores.png',
    screenshotFit: 'cover',
    theme: 'floral-noir',
    tags: ['Tienda Online', 'UX de Compra', 'Catálogo Vivo'],
    layout: 'wide-left',
  },
  {
    id: 'impressivico',
    index: '02',
    name: 'Impressivico',
    url: 'https://impressivico.com.co',
    domain: 'impressivico.com.co',
    category: 'Impresión Litográfica & Digital',
    year: '2025',
    summary:
      'Sitio corporativo de alto impacto para especialistas en impresión litográfica y digital, con navegación clara y cotización directa.',
    screenshot: '/projects/impressivico.webp',
    screenshotFit: 'contain',
    theme: 'print-studio',
    tags: ['Web Corporativa', 'Dirección Visual', 'Cotización Directa'],
    layout: 'offset-right',
  },
  {
    id: 'sgh-hoteles',
    index: '03',
    name: 'SGH Hoteles',
    url: 'https://sghhoteles.com',
    domain: 'sghhoteles.com',
    category: 'Hospitalidad · Caribe Colombiano',
    year: '2025',
    summary:
      'Vitrina digital inmersiva para explorar propiedades frente al mar Caribe, beneficios Club SGH y reservas directas de estancia.',
    screenshot: '/projects/sgh-hoteles.png',
    screenshotFit: 'cover',
    theme: 'hotel-lux',
    tags: ['Hospitalidad', 'Club SGH', 'Reservas Directas'],
    layout: 'wide-left',
  },
  {
    id: 'fetexcol',
    index: '04',
    name: 'Fetexcol',
    url: 'https://fetexcol.com',
    domain: 'fetexcol.com',
    category: 'Portal Institucional · Fondo de Empleados',
    year: '2025',
    summary:
      'Plataforma institucional para el Fondo de Empleados de Etex Colombia con acceso claro a bienestar, créditos, certificados y asociación.',
    screenshot: '/projects/fetexcol.png',
    screenshotFit: 'cover',
    theme: 'textile-grid',
    tags: ['Portal Institucional', 'Certificados & Créditos', 'Arquitectura Web'],
    layout: 'offset-right',
  },
  {
    id: 'nirvana-floral',
    index: '05',
    name: 'Nirvana Floral',
    url: 'https://nirvanafloral.com',
    domain: 'nirvanafloral.com',
    category: 'Floristería de Autor · Manizales',
    year: '2025',
    summary:
      'E-commerce editorial y personalización de ramos para envíos garantizados en Manizales y Villamaría con pedido directo por WhatsApp.',
    screenshot: '/projects/nirvana-floral.png',
    screenshotFit: 'cover',
    theme: 'floral-ethereal',
    tags: ['E-Commerce', 'Diseño de Autor', 'Pedido WhatsApp'],
    layout: 'wide-left',
  },
];

export const ABOUT_PILLARS: PillarItem[] = [
  {
    number: '01',
    code: 'PHASE // DISCOVERY',
    title: 'Estrategia primero',
    description:
      'Antes de diseñar o escribir código, estudiamos la operación real de tu negocio, tus objetivos comerciales y las fricciones exactas que debemos resolver.',
    metric: 'Diagnóstico a medida',
  },
  {
    number: '02',
    code: 'PHASE // CRAFT',
    title: 'Diseño de precisión',
    description:
      'Construimos interfaces con dirección artística, jerarquía clara y micro-interacciones memorables que posicionan tu marca en un nivel superior.',
    metric: 'Estética funcional',
  },
  {
    number: '03',
    code: 'PHASE // SCALE',
    title: 'Tecnología escalable',
    description:
      'Arquitecturas rápidas, modulares y preparadas para evolucionar con automatizaciones, integraciones a medida, NFC e Inteligencia Artificial aplicada.',
    metric: 'Ingeniería preparada para crecer',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: '01',
    question: '¿Cómo inicio una cotización para mi proyecto?',
    answer:
      'Solo debes enviarnos un mensaje mediante el formulario de contacto o escribirnos a orbitaexpertosdigitales@gmail.com contando brevemente tu idea. Coordinamos una sesión de entendimiento para analizar tu necesidad real y entregarte una propuesta transparente en alcance, fases y tiempos.',
  },
  {
    number: '02',
    question: '¿Cuáles son los tiempos estimados de desarrollo?',
    answer:
      'Los tiempos se ajustan al alcance exacto: un sitio web corporativo de alto nivel suele completarse en 2 a 4 semanas; una tienda en línea o plataforma a medida en 4 a 8 semanas; y los flujos de automatización, IA o soluciones NFC se entregan por hitos rápidos para generar impacto desde las primeras semanas.',
  },
  {
    number: '03',
    question: '¿Todos los desarrollos son a medida o trabajan con plantillas?',
    answer:
      'Cada solución en ÓRBITA se diseña y construye según la necesidad específica de tu negocio. No reciclamos plantillas genéricas: definimos arquitectura, diseño visual e integraciones exactamente alineadas a tus metas y operación.',
  },
  {
    number: '04',
    question: '¿Cómo integran automatizaciones e Inteligencia Artificial en un negocio actual?',
    answer:
      'Auditamos tus procesos existentes —atención al cliente, seguimiento comercial, pedidos o reportes— y conectamos tus herramientas actuales con flujos automatizados y agentes de IA entrenados para tu contexto, sin interrumpir tu operación diaria.',
  },
  {
    number: '05',
    question: '¿Cómo funcionan los productos digitales con tecnología NFC?',
    answer:
      'Integramos chips NFC en tarjetas, displays o piezas físicas personalizadas que, al acercar cualquier smartphone compatible, abren instantáneamente tu experiencia digital, catálogo, menú o enlace clave sin descargar aplicaciones y con información actualizable en tiempo real.',
  },
];

export const SERVICE_OPTIONS = [
  'Desarrollo Web (Corporativa / Catálogo / Tienda)',
  'Soluciones Tecnológicas a Medida',
  'Automatización de Procesos',
  'Inteligencia Artificial Aplicada',
  'Tecnología NFC y Productos Digitales',
  'Consultoría / Proyecto Integral',
];
