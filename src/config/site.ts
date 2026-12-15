const jobTitle = "Ingeniero Informático";

export const site = {
  name: "David Pérez Velasco",
  brand: "David Pérez Velasco",
  shortBrand: "David",
  jobTitle,
  title: `David Pérez Velasco — ${jobTitle}`,
  description:
    "Sitio personal de David Pérez Velasco, Ingeniero Informático por la Universidad de Salamanca (2025) y estudiante del Máster en Ingeniería Informática.",
  author: "David Pérez Velasco",
  lang: "es",
  locale: "es-ES",
  url: "https://davidperezvelasco.github.io",
} as const;

export type Social = {
  github: string;
  githubHandle: string;
  linkedin: string;
  email: string;
  emailAddress: string;
};

export const social: Social = {
  github: "https://github.com/davidperezvelasco",
  githubHandle: "davidperezvelasco",
  linkedin: "https://www.linkedin.com/in/david-p%C3%A9rez-velasco",
  email: "mailto:davidpeve01@gmail.com",
  emailAddress: "davidpeve01@gmail.com",
};
