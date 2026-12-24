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
          "Работа с небольшими веб-приложениями по отдельным заказам. Проектирование схем баз данных, расширение API и создание пользовательских интерфейсов.",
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
          "I take on freelance projects involving small web applications. I design database schemas, extend existing APIs and build user interfaces.",
      },
    } satisfies Record<ExperienceId, ExperienceTranslation>,
  },
} as const;

export function getExperienceI18n(lang: Language) {
  return experienceI18n[lang];
}
