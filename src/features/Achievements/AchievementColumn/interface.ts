import type { LocalizedAchievement } from "../types";

export default interface AchievementColumnProps {
  title: string;
  showAllLabel: string;
  closeLabel: string;
  items: LocalizedAchievement[];
}
