import { certificates } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";
import { Section } from "./Section";
import styles from "./Certificate.module.css";

/** Each certificate as a white pass with a tear-off stub. */
export function Certificate() {
  return (
    <Section id="certificate" title="Certificate">
      <ul className={styles.list}>
        {certificates.map((cert) => (
          <li key={cert.credentialId}>
            <article className={styles.pass} aria-labelledby={`cert-${cert.credentialId}`}>
              <div className={styles.main}>
                <h3 id={`cert-${cert.credentialId}`} className={styles.title}>
                  {cert.title}
                </h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                <p className={styles.issued}>
                  Issued <time dateTime={cert.issued.dateTime}>{cert.issued.label}</time>
                </p>
              </div>

              <div className={styles.stub}>
                <dl className={styles.credential}>
                  <dt>Credential ID</dt>
                  <dd>{cert.credentialId}</dd>
                </dl>
                <ExternalLink className={styles.button} href={cert.href}>
                  View certificate
                </ExternalLink>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
