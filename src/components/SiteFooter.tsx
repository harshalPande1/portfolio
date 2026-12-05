import { profile } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const [user, domain] = profile.contact.email.split("@");

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <a className={styles.email} href={`mailto:${profile.contact.email}`}>
          {user}
          <wbr />@{domain}
        </a>

        <div className={styles.row}>
          <ul className={styles.links} aria-label="Elsewhere">
            <li>
              <ExternalLink href={profile.contact.linkedin}>LinkedIn</ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.contact.github}>GitHub</ExternalLink>
            </li>
          </ul>
          <p className={styles.note}>
            {profile.name}. Built with Next.js and TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
}
