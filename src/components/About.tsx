import { profile } from "@/data/portfolio";
import { getYearsSince } from "@/lib/experience";
import { fillYears } from "@/lib/text";
import { Section } from "./Section";
import styles from "./About.module.css";

export async function About() {
  const years = await getYearsSince(profile.experienceStart);
  const [lede, ...paragraphs] = profile.about.map((text) => fillYears(text, years));

  return (
    <Section id="about" title="About me">
      <p className={styles.lede}>{lede}</p>

      <div className={styles.columns}>
        <div className={styles.prose}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className={styles.facts}>
          {profile.facts.map((fact) => (
            <div className={styles.fact} key={fact.label}>
              <dt className={styles.label}>{fact.label}</dt>
              <dd className={styles.value}>{fillYears(fact.value, years)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
