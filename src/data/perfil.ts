import type { Locale } from "../i18n/ui";

export type SkillGroup = {
  title: Record<Locale, string>;
  items: Record<Locale, string[]>;
};

export const skillGroups: SkillGroup[] = [
  {
    title: { es: "Lenguajes", en: "Languages" },
    items: {
      es: ["Python", "SQL", "Java", "TypeScript y JavaScript", "C y C#"],
      en: ["Python", "SQL", "Java", "TypeScript and JavaScript", "C and C#"],
    },
  },
  {
    title: { es: "Tecnologías", en: "Technologies" },
    items: {
      es: ["Node.js", "React", "Spring Framework"],
      en: ["Node.js", "React", "Spring Framework"],
    },
  },
  {
    title: { es: "Herramientas", en: "Tools" },
    items: {
      es: ["Git", "Docker"],
      en: ["Git", "Docker"],
    },
  },
  {
    title: { es: "Conocimientos", en: "Knowledge" },
    items: {
      es: [
        "Búsqueda semántica y evaluación",
        "Agentes de IA para programar",
        "Ingesta y calidad de datos",
        "Desarrollo web full-stack",
      ],
      en: [
        "Semantic search and evaluation",
        "AI agents for coding",
        "Data ingestion and quality",
        "Full-stack web development",
      ],
    },
  },
];

export const personalSkills: Record<Locale, { title: string; text: string }[]> = {
  es: [
    {
      title: "Adaptación y aprendizaje rápido",
      text: "Me adapto a nuevos entornos y tecnologías y los aplico en proyectos prácticos.",
    },
    {
      title: "Autoaprendizaje y autonomía",
      text: "Investigo y aplico soluciones técnicas sin necesidad de supervisión constante.",
    },
    {
      title: "Trabajo en equipo y comunicación",
      text: "Colaboro en equipos y explico las ideas técnicas con claridad.",
    },
  ],
  en: [
    {
      title: "Adaptability and fast learning",
      text: "I adapt to new environments and technologies and apply them in practical projects.",
    },
    {
      title: "Self-learning and autonomy",
      text: "I research and apply technical solutions without constant supervision.",
    },
    {
      title: "Teamwork and communication",
      text: "I work well in teams and explain technical ideas clearly.",
    },
  ],
};

export const spokenLanguages: Record<Locale, string> = {
  es: "Inglés intermedio · Francés básico",
  en: "Intermediate English · Basic French",
};

export const experience = {
  it: {
    company: "NTT Data",
    period: "2023",
    role: { es: "Prácticas curriculares", en: "University internship" },
    summary: {
      es: "Desarrollé herramientas internas con Spring Framework y usé Git para revisar cambios con el equipo.",
      en: "Developed internal tools with Spring Framework and used Git to review changes with the team.",
    },
  },
  other: {
    label: { es: "Otra experiencia", en: "Other experience" },
    text: {
      es: "Repartidor en Burger King, Salamanca (2020) · Camarero (2022–2024).",
      en: "Delivery driver at Burger King, Salamanca (2020) · Waiter (2022–2024).",
    },
  },
} as const;

export const education = [
  {
    degree: {
      es: "Máster en Ingeniería Informática",
      en: "MSc in Computer Engineering",
    },
    institution: {
      es: "Universidad de Salamanca",
      en: "University of Salamanca",
    },
    period: { es: "2025 – actualidad", en: "2025 – present" },
  },
  {
    degree: {
      es: "Grado en Ingeniería Informática",
      en: "BSc in Computer Engineering",
    },
    institution: {
      es: "Universidad de Salamanca",
      en: "University of Salamanca",
    },
    period: { es: "2025", en: "2025" },
  },
] as const;

/** Orden de proyectos por relevancia para un puesto de desarrollo, datos o IA. */
export const projectRelevanceOrder: string[] = [
  "radar-ia",
  "pulso",
  "agentlab",
  "facylf",
  "testario",
  "compra-alimentacion",
  "airport-fx",
  "cdmplab",
  "documentchain",
  "data-school",
  "cue-digital",
  "entrenolab",
  "munipay",
  "garmin",
  "salamanca-abierta",
];

/** Proyectos mostrados en el resumen de la portada (los seis más representativos). */
export const homeProjectSlugs: string[] = [
  "radar-ia",
  "pulso",
  "agentlab",
  "facylf",
  "testario",
  "compra-alimentacion",
];

/** Entrada discreta al final del listado para la ficha futura de Plataforma DevOps. */
export const upcomingProject = {
  slug: "plataforma-devops",
  title: { es: "Plataforma DevOps", en: "DevOps Platform" },
  summary: {
    es: "Automatización de despliegues, contenedores y observabilidad. La ficha técnica se añadirá más adelante.",
    en: "Deployment automation, containers and observability. The project page will be added later.",
  },
  stack: ["Docker", "CI/CD", "Linux"],
} as const;
