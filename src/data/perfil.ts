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
      es: ["Node.js", "React", "Spring Framework", "FastAPI", "Next.js", "Angular", "Flutter", "PostgreSQL"],
      en: ["Node.js", "React", "Spring Framework", "FastAPI", "Next.js", "Angular", "Flutter", "PostgreSQL"],
    },
  },
  {
    title: { es: "Herramientas", en: "Tools" },
    items: {
      es: ["Git", "Docker", "Playwright"],
      en: ["Git", "Docker", "Playwright"],
    },
  },
  {
    title: { es: "Conocimientos", en: "Knowledge" },
    items: {
      es: [
        "Orquestación de procesos y agentes de IA",
        "Integración de modelos y flujos RAG",
        "Búsqueda semántica y evaluación",
        "Ingesta, calidad y orquestación de datos",
        "Desarrollo web full-stack",
        "Blockchain y seguridad",
      ],
      en: [
        "Process and AI agent orchestration",
        "Model integration and RAG workflows",
        "Semantic search and evaluation",
        "Data ingestion, quality and orchestration",
        "Full-stack web development",
        "Blockchain and security",
      ],
    },
  },
];

export const personalSkills: Record<Locale, { title: string; text: string }[]> = {
  es: [
    {
      title: "Adaptación y aprendizaje rápido",
      text: "Capacidad para adaptarme rápidamente a nuevos entornos y tecnologías, con habilidad para adquirir nuevos conocimientos y aplicarlos en proyectos prácticos.",
    },
    {
      title: "Mentalidad creativa e innovadora",
      text: "Enfoque creativo para abordar desafíos técnicos, buscando soluciones innovadoras y pensamiento lateral para resolver problemas complejos de desarrollo de software.",
    },
    {
      title: "Habilidades de autoaprendizaje y autonomía",
      text: "Capacidad para aprender de manera independiente nuevas tecnologías y frameworks, con iniciativa para investigar y aplicar soluciones técnicas sin necesidad de supervisión constante.",
    },
    {
      title: "Trabajo en equipo y comunicación",
      text: "Habilidad para colaborar efectivamente en equipos multidisciplinares, con capacidad para comunicar ideas técnicas de forma clara y escuchar activamente las contribuciones de otros.",
    },
  ],
  en: [
    {
      title: "Adaptability and fast learning",
      text: "Ability to adapt quickly to new environments and technologies, acquiring new knowledge and applying it to practical projects.",
    },
    {
      title: "Creative and innovative mindset",
      text: "Creative approach to technical challenges, looking for innovative solutions and lateral thinking to solve complex software development problems.",
    },
    {
      title: "Self-learning and autonomy",
      text: "Ability to learn new technologies and frameworks independently, with initiative to research and apply technical solutions without constant supervision.",
    },
    {
      title: "Teamwork and communication",
      text: "Ability to collaborate effectively in multidisciplinary teams, communicate technical ideas clearly and listen actively to others' contributions.",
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

/**
 * Proyectos mostrados en el resumen de la portada.
 * El orden efectivo sale del campo `orden` de cada ficha (1 = más completo), no de esta lista.
 */
export const homeProjectSlugs: string[] = [
  "facylf",
  "radar-ia",
  "cdmplab",
  "testario",
  "compra-alimentacion",
  "documentchain",
];
