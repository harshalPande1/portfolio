import styles from "./Marquee.module.css";

/**
 * A band of the main stack scrolling sideways. It repeats what the Skills
 * section says, so it is hidden from screen readers.
 */
export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];

  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className={(index % items.length) % 2 === 0 ? styles.wide : styles.narrow}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
