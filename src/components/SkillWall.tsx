"use client";

import { Fragment, useState } from "react";
import type { SkillGroup } from "@/data/types";
import styles from "./Skills.module.css";

/**
 * Every skill as one wall of type. Choosing a group widens its skills to the
 * font's widest setting and squeezes the rest narrow and dim.
 */
export function SkillWall({ groups }: { groups: SkillGroup[] }) {
  const [active, setActive] = useState<string | null>(null);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Highlight a skill group">
        <button
          type="button"
          className={styles.filter}
          aria-pressed={active === null}
          onClick={() => setActive(null)}
        >
          All <span className={styles.count}>{total}</span>
        </button>
        {groups.map((group) => (
          <button
            key={group.name}
            type="button"
            className={styles.filter}
            aria-pressed={active === group.name}
            onClick={() => setActive(active === group.name ? null : group.name)}
          >
            {group.name} <span className={styles.count}>{group.items.length}</span>
          </button>
        ))}
      </div>

      <div className={styles.wall} data-filtered={active !== null}>
        {groups.map((group) => (
          <ul
            key={group.name}
            className={styles.group}
            aria-label={group.name}
            data-active={active === group.name}
          >
            {group.items.map((skill) => (
              // The space after each skill is a line-break point, so the wall
              // wraps on narrow screens instead of running off the edge.
              <Fragment key={skill}>
                <li className={styles.skill}>{skill}</li>{" "}
              </Fragment>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
