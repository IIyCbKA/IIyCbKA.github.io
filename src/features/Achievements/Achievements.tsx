import React from "react";
import styles from "./styles.module.scss";
import { getAchievementsI18n } from "./i18n";
import { VISIBLE_COUNT } from "./constants";
import { ACHIEVEMENTS } from "./data";
import AchievementColumn from "./AchievementColumn";
import shared from "@/shared/common.module.scss";
import { usePreferencesStore } from "@/stores";
import { Reveal } from "@/components";

export default function Achievements(): React.ReactElement {
  const language = usePreferencesStore((s) => s.language);

  const t = getAchievementsI18n(language);

  return (
    <Reveal
      as={"section"}
      className={shared.section}
      id={"achievements"}
      threshold={0}
    >
      <div className={shared.sectionHead}>
        <span className={shared.sectionLabel}>{t.label}</span>
        <h2 className={shared.sectionHeadline}>{t.headline}</h2>
      </div>
      <div
        className={styles.achGrid}
        style={{ gridTemplateRows: `auto repeat(${VISIBLE_COUNT}, auto) auto` }}
      >
        {ACHIEVEMENTS.map(({ id, items }) => (
          <AchievementColumn
            key={id}
            title={t.sections[id]}
            showAllLabel={t.showAll[id]}
            closeLabel={t.close}
            items={items.map((item) => ({ ...item, ...t.items[item.id] }))}
          />
        ))}
      </div>
    </Reveal>
  );
}
