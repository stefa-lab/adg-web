/**
 * Job openings.
 *
 * ── PUNTO DE CAMBIO PARA ZOHO ──────────────────────────────────────────────
 * Hoy `getJobs()` devuelve esta lista escrita a mano. Cuando conectemos Zoho
 * Recruit, lo único que cambia es el cuerpo de `getJobs()` y `getJob()`: pasan
 * a llamar a la API. El tipo `Job`, las páginas, los filtros y el SEO quedan
 * exactamente iguales.
 * ───────────────────────────────────────────────────────────────────────────
 */

export type Job = {
  slug: string;
  title: string;
  /** Unidad del grupo a la que pertenece el puesto. Debe salir de UNITS. */
  unit: string;
  /** Debe salir de AREAS. */
  area: string;
  /** Región. Debe salir de LOCATIONS. */
  location: string;
  /** Modalidad mostrada como segunda etiqueta en la tarjeta. */
  contractType: string;
  /** Resumen corto que se muestra en la tarjeta del listado. */
  summary: string;
  /** Número de vacantes, cuando la convocatoria abre más de una. */
  openings?: number;
  requirements: string[];
  duties?: string[];
  benefits?: string[];
  /** Documentos que el postulante debe adjuntar. */
  documents?: string[];
  applyEmail: string;
  /** Asunto exacto que debe llevar el correo de postulación. */
  emailSubject: string;
  /** Números de WhatsApp, sin código de país. */
  whatsapp: string[];
  note?: string;
  publishedAt: string;
};

/**
 * Taxonomías cerradas. Los desplegables muestran siempre todas las opciones,
 * aunque hoy no haya convocatorias en algunas. Esta lista la define RRHH y es
 * la que después hay que replicar tal cual en Zoho.
 */
export const AREAS = [
  "Operaciones Mina",
  "Mantenimiento",
  "Geología y Exploración",
  "Administración y Finanzas",
  "Seguridad y Salud Ocupacional",
];

export const LOCATIONS = ["Arequipa", "Apurímac", "Cusco", "Lima"];

export const UNITS = [
  "Minera Orex",
  "Minera Yanaquihua",
  "Minera Alicia",
  "Minera Chalhuane",
];

/**
 * Color de cada unidad, tomado de los avisos de convocatoria que usa RRHH:
 * rojo para Chalhuane, lima para Yanaquihua, dorado para Orex. Sirve para
 * distinguir de un vistazo a qué mina pertenece cada convocatoria.
 */
export const UNIT_COLORS: Record<
  string,
  { bg: string; text: string; tint: string; ink: string }
> = {
  // bg/text = versión sólida. tint/ink = versión suave para las etiquetas.
  "Minera Chalhuane": { bg: "#E04E39", text: "#FFFFFF", tint: "#FCEBE8", ink: "#B03A29" },
  "Minera Yanaquihua": { bg: "#C6D200", text: "#001E60", tint: "#F4F8D8", ink: "#6B7500" },
  "Minera Orex": { bg: "#DDA82F", text: "#001E60", tint: "#FBF2DF", ink: "#96701A" },
};

/** Para unidades que todavía no tienen color de marca definido. */
export const DEFAULT_UNIT_COLOR = {
  bg: "#2F6FB8",
  text: "#FFFFFF",
  tint: "#E9F0F9",
  ink: "#2F6FB8",
};

export function unitColor(unit: string) {
  return UNIT_COLORS[unit] ?? DEFAULT_UNIT_COLOR;
}

const JOBS: Job[] = [
  {
    slug: "jefe-de-guardia-chalhuane",
    title: "Jefe de Guardia",
    unit: "Minera Chalhuane",
    area: "Operaciones Mina",
    location: "Arequipa",
    contractType: "Tiempo completo",
    summary:
      "Liderar y supervisar las operaciones de la unidad durante su guardia, asegurando el cumplimiento de los estándares de seguridad, los procedimientos técnicos y las metas de producción.",
    requirements: [
      "Ingeniero de Minas colegiado y habilitado.",
      "Experiencia mínima 2 años en el rubro minero.",
      "CV documentado.",
      "Certificado Único Laboral vigente y DNI.",
      "Disponibilidad para realizar trabajo en régimen de 20x10, en la Provincia de Condesuyos, Arequipa.",
    ],
    benefits: [
      "Ingreso a planilla con todos los beneficios acorde a ley.",
      "Tarjeta de alimentos.",
      "Traslado desde Juliaca, Arequipa e Ica.",
      "Alojamiento y alimentación cubierto al 100%.",
    ],
    applyEmail: "seleccionadgeminco@adgeminco.pe",
    emailSubject: "JEFE DE GUARDIA",
    whatsapp: ["966402241"],
    note: "Indicar pretensiones salariales.",
    publishedAt: "2026-08-04",
  },
  {
    slug: "peones-mina-yanaquihua",
    title: "Peones Mina",
    unit: "Minera Yanaquihua",
    area: "Operaciones Mina",
    location: "Arequipa",
    contractType: "Tiempo completo",
    summary:
      "Apoyar las labores operativas de interior mina en la unidad de Yanaquihua, siguiendo los procedimientos de seguridad establecidos para cada tarea.",
    openings: 8,
    requirements: [
      "CV simple (experiencias laborales).",
      "DNI vigente.",
      "Experiencia en mina artesanal, mínimo 06 meses.",
      "CUL (Certificado Único Laboral).",
    ],
    benefits: [
      "Bono de asistencia perfecta.",
      "Tarjeta de alimentos.",
      "Beneficios sociales al 100% (CTS, gratificación, asignación familiar, vacaciones).",
      "Traslado desde Juliaca, Arequipa e Ica.",
      "Alojamiento y alimentación cubierto al 100%.",
    ],
    documents: ["CV documentado", "Certificado único laboral", "DNI vigente"],
    applyEmail: "selecciontroncal@adgeminco.pe",
    emailSubject: "PEONES MINA",
    whatsapp: ["976204019", "989483270"],
    publishedAt: "2026-08-04",
  },
  {
    slug: "practicante-contabilidad-orex",
    title: "Practicante Profesional - Contabilidad",
    unit: "Minera Orex",
    area: "Administración y Finanzas",
    location: "Lima",
    contractType: "Prácticas profesionales",
    summary:
      "Apoyar al área contable en el registro de comprobantes de pago, el seguimiento a los estados de cuenta de proveedores y la organización de documentación para auditorías.",
    requirements: [
      "Egresados de la carrera de Contabilidad o afines.",
      "Conocimiento en Contabilidad general y principios contables.",
      "Manejo de Excel avanzado.",
      "Disponibilidad para trabajar en el distrito de La Victoria.",
    ],
    duties: [
      "Ingresar comprobantes de pago asociados o no a una orden de compra.",
      "Seguimiento a los estados de cuenta de proveedores.",
      "Apoyo en organización y clasificación de documentos para auditorías.",
      "Realizar las actividades adicionales inherentes a su cargo, que le sean encomendadas o asignadas.",
    ],
    applyEmail: "seleccion@adgeminco.pe",
    emailSubject: "PROCONTABILIDAD",
    whatsapp: ["950174255"],
    note: "Indicar pretensiones salariales.",
    publishedAt: "2026-08-04",
  },
];

export function getJobs(): Job[] {
  return JOBS;
}

export function getJob(slug: string): Job | undefined {
  return JOBS.find((job) => job.slug === slug);
}
