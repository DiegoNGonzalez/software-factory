/**
 * ARCHIVO CENTRAL DE CONTENIDO EDITABLE
 * --------------------------------------------------------------------------
 * Edita este archivo para actualizar tu biografia, enlaces de contacto,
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

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  sector: string;
  timeline: string;
  role: string;
  stack: string;
  summary: string;
  outcomeHeadline: string;
  image: string;
  imageAlt: string;
  challenge: string[];
  architectureDecisions: string[];
  results: string[];
}

export interface ServiceModality {
  id: string;
  label: string;
  timeline: string;
  idealFor: string;
  summary: string;
  deliverables: string[];
  recommendedProjectType: string;
}

export interface ApproachPillar {
  title: string;
  description: string;
}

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
  githubUrl: "https://github.com/diegonzalezdev",
  linkedinUrl: "https://linkedin.com/in/diegonzalezdev",
  location: "Trabajo remoto para equipos en Latinoamérica y España",
  seoDescription:
    "Diseño y desarrollo de MVPs, aplicaciones web y plataformas a medida para startups y empresas en español.",
  hero: {
    headline: "Software a medida que pasa de idea a producción",
    supportingCopy:
      "Diseño y construyo productos digitales full-stack para startups y empresas que necesitan lanzar rápido y escalar con código mantenible.",
    ctaLabel: "Iniciar proyecto",
    ctaHref: "#contacto",
    stageImage: "/images/hero-mercury.jpg",
    stageAlt:
      "Paisaje alpino nocturno en hora azul con estudio minimalista para diseño y desarrollo de productos digitales",
  },
  nav: [
    { label: "Proyectos", href: "/#proyectos" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Forma de trabajo", href: "/#forma-de-trabajo" },
    { label: "Contacto", href: "/#contacto" },
  ],
  footerTagline:
    "Desarrollo full-stack orientado a producto, arquitectura clara y entregas verificables cada semana.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tesoreria-pulso",
    title: "Pulso Tesorería",
    client: "Pulso Finanzas B2B",
    sector: "Fintech y SaaS B2B",
    timeline: "10 semanas",
    role: "Arquitectura y desarrollo full-stack",
    stack: "Next.js, TypeScript, PostgreSQL, Prisma, Stripe",
    summary:
      "Plataforma web para consolidar cuentas bancarias, proyectar flujo de caja a 90 días y automatizar conciliaciones en pymes.",
    outcomeHeadline:
      "Redujo el cierre semanal de tesorería de 6 horas manuales a menos de 20 minutos por empresa.",
    image: "/images/case-fintech-dark.jpg",
    imageAlt:
      "Interfaz oscura de plataforma web para tesorería financiera con tablas en marfil y proyecciones en azul cobalto",
    challenge: [
      "El equipo fundador validaba la demanda con hojas de cálculo compartidas, pero las pymes clientes sufrían errores de conciliación y demoras al consolidar múltiples bancos.",
      "Necesitaban lanzar una primera versión comercial confiable, con permisos por rol, importación segura de extractos y facturación por suscripción lista desde el primer día.",
    ],
    architectureDecisions: [
      "Modelo relacional en PostgreSQL con reglas de conciliación idempotentes para evitar duplicados al reimportar movimientos.",
      "Interfaz rápida en Next.js con renderizado híbrido, tablas de alta densidad legibles con numeración tabular y filtros persistentes en URL.",
      "Integración de cobros recurrentes con Stripe Webhooks desacoplados y registro de auditoría por cada movimiento confirmado.",
    ],
    results: [
      "Primeros 18 clientes pagos incorporados durante el mes posterior al lanzamiento.",
      "Reducción superior al 85% en el tiempo operativo de conciliación semanal reportado por usuarios.",
      "Base de código tipada y documentada que permitió sumar un segundo desarrollador sin fricción en el trimestre siguiente.",
    ],
  },
  {
    slug: "rutas-norte",
    title: "Rutas Norte",
    client: "Operadora Logística Norte",
    sector: "Logística y operaciones",
    timeline: "12 semanas",
    role: "Desarrollo full-stack e infraestructura tiempo real",
    stack: "React, Node.js, WebSockets, PostGIS, AWS",
    summary:
      "Sistema de despacho y monitoreo de flota en vivo para coordinar entregas urbanas con alertas tempranas de desvío.",
    outcomeHeadline:
      "Elevó la puntualidad de entregas en ruta del 78% al 94% en los primeros tres meses de operación.",
    image: "/images/case-logistics-dark.jpg",
    imageAlt:
      "Panel nocturno de despacho logístico con rutas activas en cobalto y telemetría de flota en tiempo real",
    challenge: [
      "Los coordinadores operaban entre llamadas telefónicas y planillas estáticas, sin visibilidad real de qué vehículos iban retrasados o con capacidad libre.",
      "La herramienta debía responder en segundos aun con cientos de eventos de ubicación por minuto y funcionar con conectividad inestable en depósito.",
    ],
    architectureDecisions: [
      "Servicio de ingesta en Node.js con almacenamiento geoespacial en PostGIS para calcular proximidad y ventanas de entrega con baja latencia.",
      "Canal WebSocket con reconexión automática y sincronización optimista en el panel de despacho.",
      "Despliegue automatizado con entornos aislados de prueba para validar cambios operativos antes de salir a calle.",
    ],
    results: [
      "Visibilidad centralizada de 140 unidades diarias en un solo panel operativo.",
      "Disminución del 32% en kilómetros recorridos en vacío mediante reasignación en vivo.",
      "Cero caídas críticas durante picos estacionales de volumen.",
    ],
  },
  {
    slug: "agenda-clara",
    title: "Agenda Clara",
    client: "Red de Clínicas Valle",
    sector: "Salud digital",
    timeline: "8 semanas",
    role: "Diseño técnico y desarrollo end-to-end",
    stack: "Next.js, TypeScript, Supabase, WhatsApp API",
    summary:
      "Portal de turnos médicos y coordinación clínica con recordatorios automáticos y reprogramación sin intervención telefónica.",
    outcomeHeadline:
      "Disminuyó un 41% el ausentismo de pacientes en tres sedes mediante confirmación directa por mensajería.",
    image: "/images/case-healthtech-dark.jpg",
    imageAlt:
      "Interfaz oscura minimalista para gestión clínica con calendario semanal en marfil y bloques activos en cobalto",
    challenge: [
      "La recepción dedicaba gran parte de la jornada a confirmar turnos manualmente por teléfono y resolver huecos dejados por cancelaciones de último minuto.",
      "El nuevo sistema requería una interfaz sencilla para personal administrativo y un flujo móvil directo para pacientes de todas las edades.",
    ],
    architectureDecisions: [
      "Motor de disponibilidad por especialidad y sede con bloqueo transaccional para impedir turnos superpuestos.",
      "Automatización de recordatorios y confirmaciones vía WhatsApp API conectados al calendario interno en tiempo real.",
      "Control estricto de acceso por sede y profesional para resguardar el historial operativo de cada paciente.",
    ],
    results: [
      "Más de 4.200 turnos mensuales gestionados de forma autónoma desde el portal.",
      "Reducción del 41% en inasistencias sin aviso previo.",
      "Liberación de 15 horas semanales en tareas administrativas por sede.",
    ],
  },
];

export const serviceModalities: ServiceModality[] = [
  {
    id: "mvp",
    label: "MVP en semanas",
    timeline: "4 a 6 semanas",
    idealFor: "Fundadores y equipos que necesitan validar un producto en el mercado con usuarios reales.",
    summary:
      "Definimos el alcance mínimo con impacto real, construimos el núcleo funcional completo y lo dejamos desplegado listo para cobrar o validar tracción.",
    deliverables: [
      "Sesión inicial de definición técnica y recorte inteligente de alcance",
      "Aplicación web responsive con autenticación, base de datos y flujos clave",
      "Integración de pagos, notificaciones o APIs esenciales del negocio",
      "Despliegue en producción, dominio configurado y guía de uso",
    ],
    recommendedProjectType: "MVP",
  },
  {
    id: "custom",
    label: "Producto a medida",
    timeline: "8 a 14 semanas",
    idealFor: "Empresas y startups con operación validada que requieren reemplazar planillas o construir su plataforma central.",
    summary:
      "Arquitectura pensada para durar: modelado de datos robusto, roles y permisos, integraciones con tus sistemas actuales y pruebas automatizadas sobre rutas críticas.",
    deliverables: [
      "Especificación de arquitectura, modelo de datos e hitos semanales",
      "Desarrollo full-stack iterativo con demos funcionales cada viernes",
      "Paneles internos, reportes exportables e integraciones con terceros",
      "Documentación técnica completa y traspaso limpio a tu equipo",
    ],
    recommendedProjectType: "Plataforma a medida",
  },
  {
    id: "retainer",
    label: "Acompañamiento mensual",
    timeline: "Ciclos mensuales flexibles",
    idealFor: "Productos en marcha que necesitan evolución continua, mejoras de rendimiento y criterio técnico senior sin contratar a tiempo completo.",
    summary:
      "Me integro directamente a tu flujo de trabajo para priorizar mejoras semanales, destrabar deuda técnica y lanzar nuevas funcionalidades con ritmo sostenido.",
    deliverables: [
      "Capacidad semanal reservada y tablero compartido de prioridades",
      "Desarrollo continuo de funcionalidades, correcciones y optimización",
      "Revisiones de arquitectura, seguridad y costos de infraestructura",
      "Comunicación directa por Slack o Linear y una llamada semanal de seguimiento",
    ],
    recommendedProjectType: "Evolución de producto",
  },
];

export const approachPillars: ApproachPillar[] = [
  {
    title: "Alcance realista antes de escribir código",
    description:
      "Traducimos objetivos de negocio en decisiones técnicas concretas para evitar meses de desarrollo en funciones que tus usuarios todavía no necesitan.",
  },
  {
    title: "Entregas verificables cada semana",
    description:
      "Trabajas sobre un entorno de prueba vivo desde la primera semana. Ves avances reales en el navegador y validas cada decisión sobre la marcha.",
  },
  {
    title: "Arquitectura legible y sin sobreingeniería",
    description:
      "Uso herramientas probadas como TypeScript, Next.js, React, Node.js y PostgreSQL para que tu plataforma sea rápida hoy y fácil de mantener mañana.",
  },
  {
    title: "Propiedad total del repositorio",
    description:
      "El código, la infraestructura y la documentación quedan bajo tus cuentas desde el primer día, sin dependencias ocultas ni licencias propietarias.",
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
    "Menos de 1 mes",
    "1 a 3 meses",
    "Más de 3 meses",
    "Por definir",
  ],
};

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
