"use client";

import { useCallback, useEffect, useRef } from "react";
import type { Metric } from "@/data/types";
import { useMediaQuery } from "@/lib/useMediaQuery";
import styles from "./Journey.module.css";

/** How much slower than real time the replay runs, so the gap is visible. */
const SLOW_MOTION = 4;

/**
 * Before and after as a race: both bars start together and each stops at its
 * real response time. Runs once when scrolled into view, and on Replay.
 */
export function QueryRace({ metric }: { metric: Metric }) {
  const rootRef = useRef<HTMLElement>(null);
  const beforeFill = useRef<HTMLSpanElement>(null);
  const afterFill = useRef<HTMLSpanElement>(null);
  const beforeValue = useRef<HTMLSpanElement>(null);
  const afterValue = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const longest = Math.max(metric.before.value, metric.after.value);

  const paint = useCallback(
    (elapsed: number) => {
      const lanes = [
        { fill: beforeFill.current, value: beforeValue.current, target: metric.before.value },
        { fill: afterFill.current, value: afterValue.current, target: metric.after.value },
      ];
      for (const lane of lanes) {
        const shown = Math.min(elapsed, lane.target);
        if (lane.fill) lane.fill.style.inlineSize = `${(shown / longest) * 100}%`;
        if (lane.value) lane.value.textContent = `${Math.round(shown)} ${metric.unit}`;
      }
    },
    [longest, metric],
  );

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (reducedMotion) {
      paint(longest);
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = (now - start) / SLOW_MOTION;
      paint(elapsed);
      if (elapsed < longest) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [longest, paint, reducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (reducedMotion) {
      paint(longest);
      return;
    }

    // Start empty (it is below the fold), then race when it comes into view.
    paint(0);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(root);

    const pending = frame;
    return () => {
      observer.disconnect();
      cancelAnimationFrame(pending.current);
    };
  }, [longest, paint, reducedMotion, run]);

  return (
    <figure ref={rootRef} className={styles.race}>
      <figcaption className={styles.raceTitle}>{metric.title}</figcaption>

      <div className={styles.lanes}>
        {[
          { point: metric.before, fill: beforeFill, value: beforeValue, tone: styles.fillBefore },
          { point: metric.after, fill: afterFill, value: afterValue, tone: styles.fillAfter },
        ].map(({ point, fill, value, tone }) => (
          <div className={styles.lane} key={point.label}>
            <span className={styles.laneLabel}>{point.label}</span>
            <span className={styles.track} aria-hidden="true">
              <span
                ref={fill}
                className={`${styles.fill} ${tone}`}
                style={{ inlineSize: `${(point.value / longest) * 100}%` }}
              />
            </span>
            <span ref={value} className={styles.laneValue}>
              {point.value} {metric.unit}
            </span>
          </div>
        ))}
      </div>

      <div className={styles.raceFoot}>
        <p className={styles.raceNote}>
          {metric.note} Played back {SLOW_MOTION}× slower.
        </p>
        <button type="button" className={styles.replay} onClick={run}>
          Replay
        </button>
      </div>
    </figure>
  );
}
