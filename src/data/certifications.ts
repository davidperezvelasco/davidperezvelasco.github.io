export interface Certification {
  title: string;
  issuer: string;
  date: string;
  verification: string;
}

export interface PlanCertificacion {
  title: string;
  issuer: string;
  url: string;
  estado: "prevista" | "en-curso" | "obtenida";
  nota: string;
}

// Interruptor reversible de la sección pública.
// Déjalo en false mientras no haya ninguna certificación obtenida.
// Solo se muestra en /formacion/ si este flag es true y `certifications` tiene elementos.
export const CERTIFICACIONES_PUBLICAS = false;

// Añadir únicamente certificaciones obtenidas, con enlace público de verificación.
// Ejemplo:
// { title: "DP-900 · Azure Data Fundamentals", issuer: "Microsoft", date: "2027-01-15", verification: "https://learn.microsoft.com/..." }
export const certifications: Certification[] = [];

// Ruta prevista. Se ve solo en la página privada /privado/certificaciones/.
export const planCertificaciones: PlanCertificacion[] = [
  {
    title: "DP-900 · Azure Data Fundamentals",
    issuer: "Microsoft Learn",
    url: "https://learn.microsoft.com/es-es/credentials/certifications/azure-data-fundamentals/",
    estado: "prevista",
    nota: "Curso y badge de Microsoft Learn gratuitos; el examen de certificación es de pago.",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy (Skills for All)",
    url: "https://www.netacad.com/courses/introduction-to-data-science",
    estado: "prevista",
    nota: "Badge gratuito al completarlo.",
  },
  {
    title: "Pandas",
    issuer: "Kaggle Learn",
    url: "https://www.kaggle.com/learn/pandas",
    estado: "prevista",
    nota: "Certificado gratuito al completarlo.",
  },
  {
    title: "Intro to Machine Learning",
    issuer: "Kaggle Learn",
    url: "https://www.kaggle.com/learn/intro-to-machine-learning",
    estado: "prevista",
    nota: "Certificado gratuito al completarlo.",
  },
  {
    title: "Intro to SQL",
    issuer: "Kaggle Learn",
    url: "https://www.kaggle.com/learn/intro-to-sql",
    estado: "prevista",
    nota: "Certificado gratuito al completarlo.",
  },
];

export function certificacionesPublicas(): Certification[] {
  return CERTIFICACIONES_PUBLICAS ? certifications : [];
}
