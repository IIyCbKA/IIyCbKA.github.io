import {
  type AchievementId,
  type AchievementSectionId,
  type AchievementTranslation,
} from "./types";
import { type Language } from "@/stores";

type AchievementsTranslation = {
  label: string;
  headline: string;
  showAll: Record<AchievementSectionId, string>;
  close: string;
  sections: Record<AchievementSectionId, string>;
  items: Record<AchievementId, AchievementTranslation>;
};

export const achievementsI18n: Record<Language, AchievementsTranslation> = {
  ru: {
    label: "04 — ДОСТИЖЕНИЯ",
    headline: "Научная деятельность и достижения.",
    showAll: {
      research: "Все публикации",
      achievements: "Все достижения",
    },
    close: "Закрыть",
    sections: {
      research: "Научная деятельность",
      achievements: "Достижения",
    },
    items: {
      sprint: {
        title: "Хакатон «ИТ-спринт» в «Школе 21»",
        description:
          "Победитель в составе команды «ПОВТАС» в треке билайна с проектом Beegame — платформой для создания WebView-игр по текстовому описанию.",
      },
      coderun: {
        title: "Яндекс CodeRun Snow Challenge",
        description:
          "Победитель соревнования по алгоритмическому программированию. 2-е место в рейтинге C++.",
      },
      scholarship: {
        title: "Стипендия Правительства Российской Федерации",
        description:
          "Стипендиат на 2026/27 учебный год по итогам всероссийского конкурса.",
      },
      icpc: {
        title: "Четвертьфинал ICPC в Саратове",
        description:
          "Участник в составе команды «PowTas» БГТУ им. В. Г. Шухова. Пять решённых задач.",
      },
      gcd4f: {
        title: "GCD4F",
        description:
          "Финалист регионального этапа международного конкурса «Проектируем будущее» с проектом GrowthQuest.",
      },
      rucode: {
        title: "RuCode",
        description:
          "Призёр в составе команды «ПОВТАС» международного чемпионата по алгоритмическому программированию RuCode среди более чем 400 команд.",
      },
      hackathon: {
        title: "Хакатон «Text»",
        description:
          "Призёр в составе команды «OMG» хакатона по разработке модели машинного обучения для автоматической оценки текстовых ответов студентов.",
      },
      aros: {
        title: "Всероссийская олимпиада школьников по информатике",
        description:
          "Призёр регионального этапа Всероссийской олимпиады школьников по информатике.",
      },
      dbms: {
        shortTitle: "Производительность ORM-библиотек для Python",
        title:
          "Сравнительный анализ производительности библиотек объектно-реляционного отображения для Python",
        description:
          "Исследование производительности Django, SQLAlchemy, SQLModel, Peewee и Pony ORM на основе воспроизводимой методики тестирования в 14 CRUD-сценариях.",
        publication: "Опубликовано в журнале «Труды ИСП РАН».",
      },
      addressing: {
        title:
          "Прямая адресация против хеширования: экспериментальное сравнение",
        shortTitle: "Прямая адресация и хеширование в C++",
        description:
          "Исследование влияния числа ключей в фиксированном диапазоне на время создания и заполнения массива и хеш-таблицы.",
        publication:
          "Опубликовано в сборнике XVIII Международного молодежного форума «Образование. Наука. Производство» БГТУ им. В. Г. Шухова.",
      },
      django: {
        title:
          "Влияние формы представления результатов на время выполнения операции чтения в подсистеме объектно-реляционного отображения Django",
        shortTitle: "Время получения данных в Django ORM",
        description:
          "Сравнение времени получения записей в виде экземпляров моделей, словарей и кортежей при разных объёмах выборки.",
        publication:
          "Опубликовано в сборнике XVIII Международного молодежного форума «Образование. Наука. Производство» БГТУ им. В. Г. Шухова.",
      },
      proxy: {
        shortTitle: "Сравнение режимов проксирования через SOCKS5",
        title:
          "Сравнительный анализ режимов проксирования трафика через SOCKS5 при управляемом замещении наблюдаемого IP-адреса клиента",
        description:
          "Исследование трех схем подключения на базе SOCKS5 по критериям производительности, защищенности и эксплуатационной надежности.",
        publication:
          "Опубликовано в сборнике Международной научно-технической конференции молодых ученых БГТУ им. В. Г. Шухова.",
      },
      economy: {
        shortTitle: "Прогнозирование региональных показателей",
        title:
          "Сравнение нейросетевого прогноза социально-экономических показателей с классическим экстраполяционным подходом",
        description:
          "Исследование точности моделей машинного обучения для прогнозирования социально-экономических показателей регионов.",
        publication:
          "Опубликовано в сборнике XVII Международного молодежного форума «Образование. Наука. Производство».",
      },
      quines: {
        title: "Куайны для поиска подмножеств чисел с нулевой суммой",
        description:
          "Исследование применения куайнов при анализе алгоритмов решения NP-трудных задач.",
        publication:
          "Опубликовано в сборнике Международной научно-технической конференции молодых ученых БГТУ им. В. Г. Шухова.",
      },
      philosophy: {
        title:
          "Человек в тени машины: анализ влияния искусственного интеллекта",
        description:
          "Исследование социальных и экономических последствий развития искусственного интеллекта.",
        publication:
          "Опубликовано в сборнике XVI Международного молодежного форума «Образование. Наука. Производство».",
      },
    },
  },
  en: {
    label: "04 — ACHIEVEMENTS",
    headline: "Research and achievements.",
    showAll: {
      research: "All publications",
      achievements: "All achievements",
    },
    close: "Close",
    sections: {
      research: "Research",
      achievements: "Achievements",
    },
    items: {
      sprint: {
        title: "IT Sprint Hackathon at School 21",
        description:
          "Winner of the Beeline track as a member of Team POVTAS. The team built Beegame, a platform that turns text prompts into WebView games.",
      },
      coderun: {
        title: "Yandex CodeRun Snow Challenge",
        description:
          "Winner of the algorithmic programming competition. Ranked second in C++.",
      },
      scholarship: {
        title: "Russian Government Scholarship",
        description:
          "Scholarship recipient for the 2026–27 academic year, selected through a nationwide competition.",
      },
      icpc: {
        title: "ICPC Quarterfinals in Saratov",
        description:
          "Competed for Shukhov BSTU as a member of Team PowTas. The team solved five problems.",
      },
      gcd4f: {
        title: "GCD4F",
        description:
          "Regional finalist in the Global Competition on Design for Future with the GrowthQuest project.",
      },
      rucode: {
        title: "RuCode",
        description:
          "Won a prize with Team POVTAS at the RuCode International Algorithmic Programming Competition, which drew more than 400 teams.",
      },
      hackathon: {
        title: "Text Hackathon",
        description:
          "Won a hackathon prize with Team OMG for developing a machine learning model that automatically grades students’ written answers.",
      },
      aros: {
        title: "Russian National Olympiad in Informatics",
        description:
          "Prize winner in the regional stage of the Russian National Olympiad in Informatics.",
      },
      dbms: {
        shortTitle: "Python ORM performance",
        title:
          "Comparative performance analysis of object-relational mapping libraries for Python",
        description:
          "A reproducible benchmark comparing Django, SQLAlchemy, SQLModel, Peewee, and Pony ORM across 14 CRUD scenarios.",
        publication: "Published in the Proceedings of ISP RAS.",
      },
      addressing: {
        title: "Direct addressing versus hashing: an experimental comparison",
        shortTitle: "Direct addressing and hashing in C++",
        description:
          "A study of how the number of keys in a fixed range affects the time to create and populate an array or a hash table.",
        publication:
          "Published in the proceedings of the 18th International Youth Forum “Education. Science. Production” at Shukhov Belgorod State Technological University.",
      },
      django: {
        title:
          "Effect of result representation on read performance in Django’s object-relational mapping layer",
        shortTitle: "Data retrieval time in Django ORM",
        description:
          "A comparison of retrieval times for model instances, dictionaries, and tuples across different result set sizes.",
        publication:
          "Published in the proceedings of the 18th International Youth Forum “Education. Science. Production” at Shukhov Belgorod State Technological University.",
      },
      proxy: {
        shortTitle: "SOCKS5 proxy configurations",
        title:
          "Comparative analysis of SOCKS5 traffic proxying modes with controlled client IP address substitution",
        description:
          "A study on three SOCKS5-based connection schemes evaluated by performance, security, and operational reliability.",
        publication:
          "Published in the Proceedings of the BSTU Young Scientists Conference.",
      },
      economy: {
        shortTitle: "Forecasting regional economic indicators",
        title:
          "Comparison of neural network forecasting of socio-economic indicators with the classical extrapolation approach",
        description:
          "Research evaluating machine learning models for forecasting regional socio-economic indicators.",
        publication:
          "Published in the Proceedings of the XVII International Youth Forum 'Education. Science. Production'.",
      },
      quines: {
        title: "Quines for finding zero-sum subsets",
        description:
          "Research on applying quines to analyze algorithms for NP-hard problems.",
        publication:
          "Published in the Proceedings of the BSTU Young Scientists Conference.",
      },
      philosophy: {
        title:
          "The human in the shadow of the machine: an analysis of the impact of artificial intelligence",
        description:
          "Research exploring the social and economic impacts of artificial intelligence.",
        publication:
          "Published in the Proceedings of the XVI International Youth Forum 'Education. Science. Production'.",
      },
    },
  },
} as const;

export function getAchievementsI18n(lang: Language) {
  return achievementsI18n[lang];
}
