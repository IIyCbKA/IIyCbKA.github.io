import React from "react";
import styles from "./styles.module.scss";
import type AchievementColumnProps from "./interface";
import { VISIBLE_COUNT } from "../constants";
import AchievementList from "../AchievementList";

export default function AchievementColumn({
  title,
  showAllLabel,
  closeLabel,
  items,
}: AchievementColumnProps): React.ReactElement {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();

  function showAll() {
    if (!dialog.current) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  return (
    <div className={styles.achCol}>
      <h3 className={styles.achColTitle}>{title}</h3>
      <AchievementList items={items} limit={VISIBLE_COUNT} />
      {items.length > VISIBLE_COUNT && (
        <>
          <button
            type="button"
            className={styles.achToggle}
            aria-haspopup="dialog"
            onClick={showAll}
          >
            <span>
              {showAllLabel} ({items.length})
            </span>
            <span aria-hidden="true">→</span>
          </button>
          <dialog
            ref={dialog}
            className={styles.achDialog}
            aria-labelledby={titleId}
            closedby="any"
          >
            <div className={styles.dialogHead}>
              <h3 id={titleId}>{showAllLabel}</h3>
              <button
                type="button"
                aria-label={closeLabel}
                onClick={() => dialog.current?.close()}
              >
                ×
              </button>
            </div>
            <AchievementList items={items} />
          </dialog>
        </>
      )}
    </div>
  );
}
