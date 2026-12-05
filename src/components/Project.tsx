import type { CSSProperties } from "react";
import { otherProjects, project } from "@/data/portfolio";
import type { NamedItem } from "@/data/types";
import { ExternalLink } from "./ExternalLink";
import { Section } from "./Section";
import styles from "./Project.module.css";

function ItemList({ items }: { items: NamedItem[] }) {
  return (
    <ul className={styles.items}>
      {items.map((item) => (
        <li className={styles.item} key={item.name}>
          <span className={styles.itemName}>{item.name}</span>
          {item.detail ? <span className={styles.itemDetail}>{item.detail}</span> : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * The backend drawn as layers: product modules on top, the shared
 * access-control layer beneath them, and the data stores at the base.
 * A highlight moves through the sales pipeline like a deal moving stage
 * to stage; hovering a layer brings it forward.
 */
function SystemMap() {
  const { pipeline, workManagement, ai, access, data } = project;

  return (
    <div className={styles.map}>
      <section className={styles.layer} aria-labelledby="layer-pipeline">
        <h4 id="layer-pipeline" className={styles.legend}>
          {pipeline.title}
        </h4>
        <ol className={styles.stages}>
          {pipeline.stages.map((stage, index) => (
            <li className={styles.stage} key={stage} style={{ "--i": index } as CSSProperties}>
              {stage}
            </li>
          ))}
        </ol>
        <p className={styles.layerNote}>{pipeline.note}</p>
      </section>

      <div className={styles.pair}>
        <section className={styles.layer} aria-labelledby="layer-work">
          <h4 id="layer-work" className={styles.legend}>
            {workManagement.title}
          </h4>
          <ItemList items={workManagement.items} />
        </section>

        <section className={styles.layer} aria-labelledby="layer-ai">
          <h4 id="layer-ai" className={styles.legend}>
            {ai.title}
          </h4>
          <ItemList items={ai.items} />
        </section>
      </div>

      <section className={`${styles.layer} ${styles.access}`} aria-labelledby="layer-access">
        <h4 id="layer-access" className={styles.legend}>
          {access.title}
        </h4>
        <p className={styles.layerText}>{access.text}</p>
      </section>

      <section className={`${styles.layer} ${styles.data}`} aria-labelledby="layer-data">
        <h4 id="layer-data" className={styles.legend}>
          {data.title}
        </h4>
        <ul className={styles.chips}>
          {data.items.map((item) => (
            <li className={styles.chip} key={item}>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/** Smaller projects: each row is a link that fills white on hover. */
function MoreProjects() {
  return (
    <div className={styles.more}>
      <h3 className={styles.moreTitle}>More projects</h3>
      <ul className={styles.moreList}>
        {otherProjects.map((item) => (
          <li key={item.name}>
            <ExternalLink className={styles.moreRow} href={item.url}>
              <span className={styles.moreName}>{item.name}</span>
              <span className={styles.moreText}>{item.description}</span>
              <span className={styles.moreDomain}>{item.linkLabel}</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Project() {
  return (
    <Section id="projects" title="Projects">
      <article className={styles.feature} aria-labelledby="feature-title">
        <h3 id="feature-title" className={styles.name}>
          {project.name}
        </h3>

        <div className={styles.head}>
          <p className={styles.summary}>{project.summary}</p>

          <dl className={styles.meta}>
            <div className={styles.metaRow}>
              <dt className={styles.metaLabel}>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div className={styles.metaRow}>
              <dt className={styles.metaLabel}>Company</dt>
              <dd>{project.company}</dd>
            </div>
            <div className={styles.metaRow}>
              <dt className={styles.metaLabel}>Stack</dt>
              <dd>
                <ul className={styles.chips}>
                  {project.stack.map((tech) => (
                    <li className={styles.chip} key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <SystemMap />
      </article>

      <MoreProjects />
    </Section>
  );
}
