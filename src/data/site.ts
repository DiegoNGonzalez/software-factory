/**
 * ARCHIVO CENTRAL DE CONTENIDO EDITABLE
 * --------------------------------------------------------------------------
 * Edita este archivo para actualizar tu biografía, enlaces de contacto,
 * proyectos publicados, modalidades de servicio y opciones del formulario
 * sin tener que tocar los componentes de la interfaz.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  handle: string;
  roleTitle: string;
  email: string;
  calUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  location: string;
  seoDescription: string;
  hero: {
    headline: string;
    supportingCopy: string;
    ctaLabel: string;
    ctaHref: string;
    stageImage: string;
    stageAlt: string;
  };
  nav: NavItem[];
  footerTagline: string;
}

export interface CaseStudySolutionGroup {
  title: string;
  points: string[];
}

export interface CaseStudyDecision {
  title: string;
  description: string;
}

export interface CaseStudyGalleryItem {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
}

export interface CaseStudyTestimonial {
  quote: string;
  author: string;
  role: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  headline: string;
  intro: string;
  client: string;
  sector: string;
  timeline?: string;
  role: string;
  stack: string;
  summary: string;
  outcomeHeadline: string;
  liveUrl?: string;
  adminUrl?: string;
  adminNote?: string;
  image: string;
  imageAlt: string;
  gallery?: CaseStudyGalleryItem[];
  challenge: string[];
  solution: CaseStudySolutionGroup[];
  technicalDecisions: CaseStudyDecision[];
  results: string[];
  testimonial?: CaseStudyTestimonial;
}

export interface ServiceModality {
  id: string;
  label: string;
  timeline: string;
  idealFor: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  recommendedProjectType: string;
}

export interface ApproachPillar {
  title: string;
  description: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface AboutConfig {
  headline: string;
  image: string;
  imageAlt: string;
  locationTag: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
  ctaLabel: string;
}

export const aboutConfig: AboutConfig = {
  headline:
    "Desarrollo full-stack y criterio práctico para simplificar la operación diaria.",
  image: "/images/diego-portrait-warm.jpg",
  imageAlt: "Retrato de Diego González, Técnico Universitario en Programación",
  locationTag: "Buenos Aires, AR",
  paragraphs: [
    "Me involucro desde el inicio para entender cómo funciona realmente cada operación, detectar cuellos de botella y convertir esas necesidades en soluciones concretas. Priorizo la comunicación directa y sin vueltas, para que cada decisión técnica responda a un objetivo claro.",
    "Trabajo en todo el ciclo de un producto digital —desde la interfaz hasta la base de datos y las integraciones—, con una base especialmente sólida en arquitectura y lógica de negocio para que cada herramienta sea rápida, confiable y fácil de usar en el día a día.",
  ],
  highlights: [
    {
      label: "FORMACIÓN",
      value: "Técnico Universitario en Programación",
    },
    {
      label: "TRAYECTORIA",
      value: "Independiente desde 2024",
    },
    {
      label: "ENFOQUE",
      value: "Desarrollo full-stack de punta a punta",
    },
  ],
  ctaLabel: "Conversar sobre tu proyecto",
};

export interface InquiryConfig {
  projectTypes: string[];
  timelines: string[];
}

export const siteConfig: SiteConfig = {
  name: "Diego González",
  handle: "diegonzalezdev",
  roleTitle: "Desarrollador full-stack de productos digitales",
  email: "hola@diegonzalezdev.com",
  calUrl: "https://cal.com/diegonzalezdev/30min",
  githubUrl: "https://github.com/diegongonzalez",
  linkedinUrl: "https://linkedin.com/in/diegongonzalez",
  location: "Trabajo remoto para equipos en Latinoamérica y España.",
  seoDescription:
    "Diseño y construyo productos digitales full-stack para negocios, startups y empresas que buscan velocidad de salida y código mantenible.",
  hero: {
    headline: "Software a medida, de la arquitectura a producción.",
    supportingCopy:
      "Diseño y construyo productos digitales full-stack para negocios, startups y empresas que buscan velocidad de salida y código mantenible.",
    ctaLabel: "Iniciar proyecto",
    ctaHref: "#contacto",
    stageImage: "/images/dual-barber-admin.png",
    stageAlt:
      "Panel de autogestión de Dual Barber con agenda diaria, control de caja y fidelización en vivo",
  },
  nav: [
    { label: "Proyectos", href: "/#proyectos" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Forma de trabajo", href: "/#forma-de-trabajo" },
    { label: "Sobre mí", href: "/#sobre-mi" },
    { label: "Contacto", href: "/#contacto" },
  ],
  footerTagline:
    "Ingeniería full-stack orientada a producto. Arquitectura clara y foco en resultados.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "dual-barber",
    title: "Dual Barber",
    headline:
      "Sistema propio de turnos, fidelización y gestión sin abonos mensuales",
    intro:
      "Plataforma web integral diseñada a medida para una barbería de Villa Urquiza (CABA) con el objetivo de reemplazar plataformas de terceros, eliminar costos recurrentes y centralizar la relación con sus clientes.",
    client: "Dual Barber (Villa Urquiza, CABA)",
    sector: "Plataforma a medida y turnos",
    role: "Diseño de producto y desarrollo full-stack",
    stack: "Node.js, JavaScript, WhatsApp Cloud API, Resend, Google Places API",
    summary:
      "Reemplazó plataformas de terceros (AgendaPro) por un sistema propio sin abonos mensuales ni competencia visible, integrando turnos en 4 pasos, tarjeta de fidelización por WhatsApp y panel de caja y gestión.",
    outcomeHeadline:
      "Control total de la agenda y cero costos mensuales en plataformas de terceros.",
    liveUrl: "https://diegongonzalez.github.io/Dual-barber/",
    adminUrl: "https://diegongonzalez.github.io/Dual-barber/admin.html",
    adminNote: "PIN panel admin: 2026",
    image: "/images/dual-barber-public.png",
    imageAlt:
      "Sitio público de Dual Barber con reserva de turnos online, beneficios y calificación de Google Maps",
    gallery: [
      {
        src: "/images/dual-barber-admin.png",
        alt: "Panel de autogestión /admin de Dual Barber con agenda diaria, KPIs y cobro rápido",
        caption:
          "Panel interno /admin protegido por PIN con agenda diaria, alertas de Tarjeta Dual y cobro rápido.",
      },
    ],
    challenge: [
      "Dual Barber necesitaba gestionar su agenda diaria sin depender de plataformas como AgendaPro, que implican abonos mensuales fijos y muestran locales de la competencia dentro del mismo ecosistema.",
      "Además, su programa de fidelización dependía de tarjetas físicas de sellos que los clientes solían perder, y la coordinación de reprogramaciones o recordatorios generaba carga manual constante por WhatsApp.",
    ],
    solution: [
      {
        title: "Sitio público y motor de reservas sin registro",
        points: [
          "Flujo de reserva en 4 pasos: servicio, barbero con opción de balanceo automático, disponibilidad en tiempo real (con 1 hora de anticipación mínima) y confirmación instantánea con código DUAL-XXXX, enlace a Google Calendar y descarga .ics.",
          "Cálculo automático de precios con el 10% de descuento en efectivo visible desde el primer paso.",
          "Sección de autogestión ('Mis turnos') para consultar, reprogramar o cancelar turnos liberando el horario al instante.",
        ],
      },
      {
        title: "Tarjeta Dual Digital (Fidelización por WhatsApp)",
        points: [
          "Reemplaza la tarjeta física usando únicamente el número de WhatsApp del cliente, sin contraseñas ni cuentas.",
          "Detecta automáticamente los beneficios al reservar (5° corte con 50% OFF y 10° corte gratis) y reinicia el ciclo al completarse.",
        ],
      },
      {
        title: "Panel de autogestión para barberos (/admin)",
        points: [
          "Acceso protegido por PIN con vista de agenda diaria, carga de turnos presenciales (walk-in) y cobro rápido que acredita el sello automáticamente.",
          "Módulo de caja y métricas en vivo: facturación total, desglose efectivo vs. digital, rendimiento por barbero y ranking de servicios.",
          "Gestión completa de precios, horarios, bloqueos de agenda (almuerzos, feriados, francos), base de clientes (CRM) y migración de tarjetas físicas.",
        ],
      },
    ],
    technicalDecisions: [
      {
        title: "Notificaciones automáticas multicanal",
        description:
          "Integración con Resend (email) y Meta WhatsApp Cloud API con un scheduler propio en Node.js para enviar confirmaciones instantáneas y recordatorios automáticos 2 horas antes del turno.",
      },
      {
        title: "Cero dependencias innecesarias y modo híbrido",
        description:
          "Backend liviano sobre Node.js 20+ y detección automática de entorno en el frontend que activa un modo demo con localStorage cuando se despliega en hosting estático.",
      },
      {
        title: "Integración con Google Places API",
        description:
          "Sincronización opcional de reseñas verificadas y calificación oficial de Google Maps (5.0 ★) directamente desde el panel.",
      },
    ],
    results: [
      "Eliminación de abonos mensuales y fuga de clientes hacia otros locales dentro de plataformas de terceros.",
      "Reducción de ausentismos y carga manual mediante confirmaciones instantáneas y recordatorios automáticos 2 horas antes.",
      "Fidelización 100% digital y medible vinculada al número de WhatsApp, integrada con el cobro diario en caja.",
    ],
    // TODO: reemplazar con cita real del cliente
    testimonial: {
      quote:
        "Dejamos de pagar abonos mensuales y hoy los clientes reservan en segundos desde nuestra propia web. El panel diario nos ordenó la agenda y la caja por completo.",
      author: "Equipo Dual Barber",
      role: "Villa Urquiza, CABA",
    },
  },
  {
    slug: "don-osvaldo",
    title: "Don Osvaldo Hamburguesas",
    headline:
      "Menú digital ultrarrápido y panel de gestión propio en producción",
    intro:
      "Sitio web público y panel de administración a medida para una rotisería de Saavedra (CABA) en actividad desde 2017, diseñado para actualizar precios en segundos y canalizar pedidos directos por WhatsApp.",
    client: "Don Osvaldo Hamburguesas (Saavedra, CABA)",
    sector: "Gastronomía y panel autogestionable",
    role: "Diseño de interfaz y desarrollo full-stack",
    stack: "React 19, Vite, Tailwind CSS, Firebase, Firestore, @dnd-kit",
    summary:
      "Plataforma web y panel de administración a medida para una rotisería de Saavedra. Permite actualizar precios al instante, ordenar productos con drag & drop y operar un menú ultrarrápido con estado en vivo, sin depender de apps de delivery.",
    outcomeHeadline:
      "Autonomía operativa total y pedidos directos sin comisiones de apps.",
    liveUrl: "https://donosvaldohamburguesas.web.app/",
    image: "/images/don-osvaldo-home.png",
    imageAlt:
      "Portada de Don Osvaldo Hamburguesas con estado en vivo, acceso al menú completo y pedidos directos por WhatsApp",
    gallery: [
      {
        src: "/images/don-osvaldo-menu.png",
        width: 1008,
        height: 567,
        alt: "Carta digital de Don Osvaldo Hamburguesas con selector de categorías y precios actualizables",
        caption:
          "Carta digital con filtros compartibles por URL, caché en dos capas y precios editables desde /admin.",
      },
      {
        src: "/images/don-osvaldo-admin-products.png",
        width: 1024,
        height: 594,
        alt: "Panel /admin de Don Osvaldo para gestionar productos y categorías con reordenamiento drag & drop",
        caption:
          "Panel /admin — gestión de productos y categorías con reordenamiento visual drag & drop (@dnd-kit).",
      },
      {
        src: "/images/don-osvaldo-admin-prices.png",
        width: 1024,
        height: 481,
        alt: "Panel /admin de Don Osvaldo para actualización instantánea de precios por categoría y producto",
        caption:
          "Panel /admin — editor dedicado para actualizar precios al instante por categoría e ítem.",
      },
    ],
    challenge: [
      "En el rubro gastronómico, los precios y la disponibilidad de productos cambian con frecuencia. Don Osvaldo necesitaba una presencia web clara para mostrar su carta, horarios y zona de entrega sin depender de las comisiones de aplicaciones de delivery.",
      "Además, el equipo del local requería autonomía total para modificar precios, categorías o el orden de los platos sin tener que contactar a un desarrollador ante cada actualización.",
    ],
    solution: [
      {
        title: "Experiencia pública orientada a conversión",
        points: [
          "Portada con indicador de estado en vivo (Abierto / Cerrado) calculado dinámicamente según el huso horario de Buenos Aires.",
          "Menú digital organizado por categorías con filtros compartibles por URL (?categoria=), mapa de zona de cobertura y botón flotante de WhatsApp accesible desde todas las pantallas.",
        ],
      },
      {
        title: "Panel de administración protegido (/admin)",
        points: [
          "Editor dedicado para actualizar precios por categoría y producto al instante.",
          "Gestor completo de productos y categorías con alta, edición, eliminación y reordenamiento visual mediante drag & drop (@dnd-kit).",
          "Herramientas de mantenimiento e inicialización de base de datos por lotes (batches) para simplificar la administración.",
        ],
      },
    ],
    technicalDecisions: [
      {
        title: "Velocidad y optimización de costos en Firestore",
        description:
          "Estrategia de caché en dos capas (persistencia en IndexedDB de Firestore + localStorage con TTL de 5 minutos en memoria) junto con precarga en segundo plano, logrando carga instantánea y minimizando lecturas a la base de datos.",
      },
      {
        title: "Carga diferida (Code Splitting)",
        description:
          "Todas las vistas del panel de administración se cargan bajo demanda con React.lazy, manteniendo el bundle público liviano para clientes que navegan desde datos móviles.",
      },
      {
        title: "Seguridad desde la base de datos",
        description:
          "Autenticación con Firebase Auth validada mediante reglas estrictas de Cloud Firestore (admins/{uid}), garantizando lectura pública del menú y escritura exclusiva para administradores autorizados.",
      },
    ],
    results: [
      "Independencia operativa total para actualizar precios, categorías y orden de productos en segundos desde /admin.",
      "Carga instantánea desde datos móviles gracias a la caché en dos capas y el code splitting del panel administrativo.",
      "Pedidos canalizados directamente por WhatsApp sin comisiones de aplicaciones de delivery.",
    ],
    // TODO: reemplazar con cita real del cliente
    testimonial: {
      quote:
        "Ahora actualizamos precios y ordenamos la carta en minutos desde el panel, sin depender de terceros ni pagar comisiones por cada pedido.",
      author: "Equipo Don Osvaldo",
      role: "Saavedra, CABA",
    },
  },
];

export const serviceModalities: ServiceModality[] = [
  {
    id: "mvp",
    label: "MVP en semanas",
    timeline: "4 a 6 semanas",
    idealFor:
      "Fundadores y negocios que necesitan lanzar rápido un producto funcional con usuarios reales.",
    summary:
      "Definimos el alcance mínimo con impacto real, construyo el núcleo funcional completo y lo dejo desplegado listo para operar o validar tracción.",
    deliverables: [
      "Sesión inicial de definición técnica y recorte inteligente de alcance.",
      "Aplicación web responsive con autenticación, base de datos y flujos clave.",
      "Integración de pagos, notificaciones o APIs esenciales del negocio.",
      "Despliegue en producción, dominio configurado y guía de uso.",
    ],
    ctaLabel: "Consultar por MVP en semanas",
    recommendedProjectType: "MVP",
  },
  {
    id: "custom",
    label: "Producto a medida",
    timeline: "6 a 12 semanas",
    idealFor:
      "Negocios y empresas que necesitan digitalizar operaciones, reducir costos de licencias o escalar un proceso propio.",
    summary:
      "Diseño y desarrollo plataformas completas con panel de administración, lógica de negocio propia e integraciones a medida para reemplazar planillas o software genérico.",
    deliverables: [
      "Arquitectura full-stack pensada para escalar y mantenerse sin fricción.",
      "Interfaz pública y panel interno de gestión con roles y permisos.",
      "Integraciones con APIs externas (WhatsApp, email, mapas, pagos o CRM).",
      "Entrega total del repositorio, documentación y puesta en producción.",
    ],
    ctaLabel: "Consultar por producto a medida",
    recommendedProjectType: "Plataforma a medida",
  },
  {
    id: "retainer",
    label: "Acompañamiento mensual",
    timeline: "Ciclos mensuales",
    idealFor:
      "Productos ya lanzados que necesitan iterar rápido con un desarrollador de confianza.",
    summary:
      "Evolución continua de tu plataforma actual: nuevas funcionalidades, optimización de rendimiento, mantenimiento técnico y soporte directo sin contratar un equipo fijo.",
    deliverables: [
      "Planificación semanal de mejoras y prioridades de producto.",
      "Desarrollo de nuevas funciones y corrección de deuda técnica.",
      "Monitoreo de rendimiento, seguridad y actualizaciones de infraestructura.",
      "Comunicación directa y entregas verificables cada semana.",
    ],
    ctaLabel: "Consultar por acompañamiento",
    recommendedProjectType: "Evolución de producto",
  },
];

export const approachPillars: ApproachPillar[] = [
  {
    title: "Alcance realista antes de escribir código",
    description:
      "Traduzco objetivos de negocio en decisiones técnicas concretas para evitar meses de desarrollo en funciones que tus usuarios todavía no necesitan.",
  },
  {
    title: "Progreso real en el navegador",
    description:
      "Trabajas sobre un entorno de prueba vivo desde la primera semana. Ves avances reales en el navegador y validas cada decisión sobre la marcha.",
  },
  {
    title: "Arquitectura legible, cero sobreingeniería",
    description:
      "Uso herramientas probadas como TypeScript, Next.js, React, Node.js y PostgreSQL para que tu plataforma sea rápida hoy y fácil de mantener mañana.",
  },
  {
    title: "Propiedad total del proyecto",
    description:
      "El código, la infraestructura y la documentación quedan bajo tus cuentas desde el día uno, sin dependencias ocultas ni licencias propietarias.",
  },
];

export const inquiryConfig: InquiryConfig = {
  projectTypes: [
    "MVP",
    "Plataforma a medida",
    "Evolución de producto",
    "Auditoría o consultoría",
  ],
  timelines: [
    "< 1 mes",
    "1–3 meses",
    "+3 meses",
    "Por definir",
  ],
};

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
