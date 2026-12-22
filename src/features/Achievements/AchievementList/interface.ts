import type { LocalizedAchievement } from "../types";

export default interface AchievementListProps {
  items: LocalizedAchievement[];
  limit?: number;
}
