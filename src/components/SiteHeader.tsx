import { navigation, profile } from "@/data/portfolio";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label={`${profile.name}, back to top`}>
          {initials}
        </a>
        <nav className={styles.nav} aria-label="Sections">
          <ul className={styles.links}>
            {navigation.map((item) => (
              <li key={item.id}>
                <a className={styles.link} href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
