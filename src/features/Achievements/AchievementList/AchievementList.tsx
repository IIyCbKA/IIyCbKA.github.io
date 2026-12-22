import React from "react";
import styles from "./styles.module.scss";
import type AchievementListProps from "./interface";
import AchievementItem from "../AchievementItem";

export default function AchievementList({
  items,
  limit,
}: AchievementListProps): React.ReactElement {
  const isPreview = limit !== undefined;
  const visibleItems = isPreview ? items.slice(0, limit) : items;
  const compact = visibleItems.length < items.length;

  return (
    <ul className={isPreview ? styles.preview : styles.full}>
      {visibleItems.map((item) => (
        <AchievementItem key={item.id} item={item} compact={compact} />
      ))}
    </ul>
  );
}
