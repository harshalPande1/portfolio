import type { CSSProperties } from "react";
import styles from "./Hero.module.css";

interface HeroNameProps {
  name: string;
  id?: string;
}

/**
 * The name, one span per letter so the letters can open from narrow to wide
 * one after another when the page loads (see .letter in Hero.module.css).
 */
export function HeroName({ name, id }: HeroNameProps) {
  const words = name.split(" ");
  const offsets = words.map((_, index) => words.slice(0, index).join("").length);

  return (
    <h1 id={id} className={styles.name} aria-label={name}>
      {words.map((word, wordIndex) => (
        <span className={styles.line} key={`${word}-${wordIndex}`} aria-hidden="true">
          {Array.from(word).map((char, charIndex) => (
            <span
              key={charIndex}
              className={styles.letter}
              style={{ "--i": offsets[wordIndex] + charIndex } as CSSProperties}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
