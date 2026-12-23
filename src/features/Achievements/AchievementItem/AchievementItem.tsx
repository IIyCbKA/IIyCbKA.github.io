import React from "react";
import styles from "./styles.module.scss";
import type AchievementItemProps from "./interface";

export default function AchievementItem({
  item,
  compact,
}: AchievementItemProps): React.ReactElement {
  const { year, title, shortTitle, description, publication } = item;

  return (
    <li className={styles.achItem}>
      <div className={styles.achContent}>
        <span className={styles.achYear}>{year}</span>
        <div className={styles.achBody}>
          <h4>{compact && shortTitle ? shortTitle : title}</h4>
          <p>{description}</p>
          {!compact && publication && <p>{publication}</p>}
        </div>
      </div>
    </li>
  );
}
