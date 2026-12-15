import type { Locale } from "./ui";

export const projectLabels: Record<Locale, {
  year: string;
  role: string;
  stack: string;
  next: string;
}> = {
  es: { year: "Año", role: "Rol", stack: "Tecnologías", next: "Siguiente proyecto" },
  en: { year: "Year", role: "Role", stack: "Technologies", next: "Next project" },
};
