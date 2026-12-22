export type AchievementSectionId = "research" | "achievements";

export type AchievementId =
  | "sprint"
  | "coderun"
  | "scholarship"
  | "icpc"
  | "philosophy"
  | "quines"
  | "economy"
  | "proxy"
  | "dbms"
  | "addressing"
  | "django"
  | "aros"
  | "hackathon"
  | "rucode"
  | "gcd4f";

export type AchievementSection = {
  id: AchievementSectionId;
  items: AchievementData[];
};

export type AchievementData = {
  id: AchievementId;
  year: number;
};

export type AchievementTranslation = {
  title: string;
  shortTitle?: string;
  description: string;
  publication?: string;
};

export type LocalizedAchievement = AchievementData & AchievementTranslation;
