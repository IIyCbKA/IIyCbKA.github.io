import { type ExperienceId, type ExperienceTranslation } from "./types";
import { type Language } from "@/stores";

export const experienceI18n: Record<Language, any> = {
  ru: {
    label: "05 — ОПЫТ",
    headline: "Карьерный путь.",
    present: "Н.В.",
    items: {
      freelance: {
        title: "Freelance Full-stack Engineer",
        description:
          "Работа с веб-приложениями по отдельным заказам, включая проектирование схем баз данных, интеграцию новых API и вёрстку веб-страниц.",
      },
    } satisfies Record<ExperienceId, ExperienceTranslation>,
  },
  en: {
    label: "05 — EXPERIENCE",
    headline: "Career path.",
    present: "PRESENT",
    items: {
      freelance: {
        title: "Freelance Full-stack Engineer",
        description:
          "Project-based work on web applications, including database schema design, integration of new APIs and implementation of web page layouts.",
      },
    } satisfies Record<ExperienceId, ExperienceTranslation>,
  },
} as const;

export function getExperienceI18n(lang: Language) {
  return experienceI18n[lang];
}
