import { experience } from "@/data/portfolio";
import { renderHighlights } from "@/lib/text";
import { QueryRace } from "./QueryRace";
import { Section } from "./Section";
import styles from "./Journey.module.css";

export function Journey() {
  return (
    <Section id="journey" title="Professional journey">
      <ol className={styles.timeline}>
        {experience.map((job) => (
          <li className={styles.entry} key={`${job.company}-${job.start.dateTime}`}>
            <p className={styles.period}>
              <time dateTime={job.start.dateTime}>{job.start.label}</time>
              <span className={styles.periodTo}>
                <span className="sr-only">to </span>
                {job.end ? <time dateTime={job.end.dateTime}>{job.end.label}</time> : "Present"}
              </span>
            </p>

            <div className={styles.content}>
              <h3 className={styles.role}>{job.role}</h3>
              <p className={styles.company}>
                {job.company}, {job.location}
              </p>

              <ul className={styles.highlights}>
                {job.highlights.map((item) => (
                  <li key={item}>{renderHighlights(item)}</li>
                ))}
              </ul>

              {job.metric ? <QueryRace metric={job.metric} /> : null}

              {job.keyProject ? (
                <p className={styles.keyProject}>
                  Key project: <a href={job.keyProject.href}>{job.keyProject.name}</a>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
