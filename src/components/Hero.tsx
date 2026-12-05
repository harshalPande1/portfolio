import { profile } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";
import { HeroName } from "./HeroName";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.inner}>
        <div className={styles.topline}>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.location}>{profile.location}</p>
        </div>

        <HeroName id="hero-name" name={profile.name} />

        <ul className={styles.contact} aria-label="Contact">
          <li>
            <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
          </li>
          <li>
            <ExternalLink href={profile.contact.linkedin}>LinkedIn</ExternalLink>
          </li>
          <li>
            <ExternalLink href={profile.contact.github}>GitHub</ExternalLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
