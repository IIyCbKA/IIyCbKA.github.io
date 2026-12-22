import { type WorkId, type WorkTranslation } from "./types";
import { type Language } from "@/stores";

export const worksI18n: Record<Language, any> = {
  ru: {
    label: "03 — РАБОТЫ",
    headline: "Избранные проекты.",
    items: {
      education: {
        alt: "Главная страница",
        title: "Курсы",
        description:
          "Полнофункциональная образовательная платформа, аналогичная сервису Google Classroom, адаптированная для университетской среды с системой сбора и отображения статистики.",
      },
      grp: {
        alt: "Показатели Белгородской области",
        title: "GRP-AI",
        description:
          "Сервис прогнозирования ключевых социально-экономических показателей регионов Российской Федерации с использованием моделей машинного обучения, обученных на открытых статистических данных.",
      },
      auth: {
        alt: "Форма авторизации",
        title: "Сервис аутентификации",
        description:
          "Open-source сервис аутентификации для интеграции в приложения на стеке Django и React. Предоставляет готовую основу для авторизации пользователей и ускоряет разработку новых проектов.",
      },
      beegame: {
        alt: "Главная страница Beegame с примером игры",
        title: "Beegame",
        description:
          "Платформа позволяет сотрудникам без навыков программирования создавать WebView-игры по текстовому описанию. Одна из двух языковых моделей (LLM) развёрнута на собственном сервере, вторая доступна по API-токену. Beegame не является официальным продуктом Beeline.",
      },
      digest: {
        alt: "Главная страница Digests со схемой отбора новостей",
        title: "Digests",
        description:
          "Корпоративная платформа для подготовки ежедневных дайджестов. Материалы из согласованных источников отбираются по темам, заданным для каждой группы сотрудников. Digests не является официальным продуктом «Интер РАО».",
      },
    } satisfies Record<WorkId, WorkTranslation>,
  },
  en: {
    label: "03 — WORKS",
    headline: "Selected projects.",
    items: {
      education: {
        alt: "Dashboard",
        title: "Education",
        description:
          "A fully functional website similar to the Google Classroom service for a university environment with statistics collection.",
      },
      grp: {
        alt: "Belgorod Region Indicators",
        title: "GRP-AI",
        description:
          "A service for forecasting key socio-economic indicators of Russian regions using machine learning models trained on publicly available statistical data.",
      },
      auth: {
        alt: "Login form",
        title: "Authentication Service",
        description:
          "An open-source authentication service designed for seamless integration into applications built with Django and React. It provides a reusable authentication foundation, accelerating the development of new projects.",
      },
      beegame: {
        alt: "Beegame homepage showing a sample game",
        title: "Beegame",
        description:
          "A platform that enables non-technical staff to create WebView games from text prompts. It supports two large language models (LLMs), one self-hosted and the other accessed via an API token. Beegame is not an official Beeline product.",
      },
      digest: {
        alt: "Digests homepage showing how news articles are selected",
        title: "Digests",
        description:
          "An enterprise platform that compiles daily digests for employee groups. It selects articles from approved sources based on the topics specified for each group. Digests is not an official Inter RAO product.",
      },
    } satisfies Record<WorkId, WorkTranslation>,
  },
} as const;

export function getWorksI18n(lang: Language) {
  return worksI18n[lang];
}
