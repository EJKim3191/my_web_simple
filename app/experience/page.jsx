import { getT } from "next-i18next/server";
import styles from "./page.module.css";

const TIMELINE = [
  {
    periodKey: "experience.timeline.rakuten.period",
    titleKey: "experience.timeline.rakuten.title",
    subtitleKey: "experience.timeline.rakuten.subtitle",
    highlightKeys: [
      "experience.timeline.rakuten.highlights.frontendMaintenance",
      "experience.timeline.rakuten.highlights.multiPlatform",
    ],
    tags: [
      "React",
      "Redux-toolkit",
      "JavaScript",
      "Storybook",
      "Styled-component",
      "Jira",
      "Confluence",
      "Slack",
    ],
  },
  {
    periodKey: "experience.timeline.ssafy.period",
    titleKey: "experience.timeline.ssafy.title",
    subtitleKey: "experience.timeline.ssafy.subtitle",
    highlightKeys: [
      "experience.timeline.ssafy.highlights.fullStackBootcamp",
      "experience.timeline.ssafy.highlights.builtProjects",
      "experience.timeline.ssafy.highlights.deployedTeam",
    ],
    tags: ["Vue", "Node.js", "React", "Redux"],
  },
  {
    periodKey: "experience.timeline.kwangwoon.period",
    titleKey: "experience.timeline.kwangwoon.title",
    subtitleKey: "experience.timeline.kwangwoon.subtitle",
    highlightKeys: [
      "experience.timeline.kwangwoon.highlights.languages",
      "experience.timeline.kwangwoon.highlights.mlProject",
    ],
    tags: ["Python", "Java", "C++", "Machine Learning"],
  },
];

export default async function ExperiencePage() {
  const { t } = await getT("experience");

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>{t("experience.header.kicker")}</p>
        <h1 className={styles.title}>{t("experience.header.title")}</h1>
        <p className={styles.subtitle}>
          {t("experience.header.subtitle")}
        </p>
      </header>

      <section
        aria-label={t("experience.timeline.ariaLabel")}
        className={styles.timeline}
      >
        <div className={styles.line} />

        <div className={styles.list}>
          {TIMELINE.map((item) => (
            <div
              key={`${item.periodKey}-${item.titleKey}`}
              className={styles.item}
            >
              <div className={styles.dot} />

              <div className={styles.card}>
                <div className={styles.metaRow}>
                  <div>
                    <p className={styles.period}>{t(item.periodKey)}</p>
                    <h2 className={styles.itemTitle}>{t(item.titleKey)}</h2>
                    <p className={styles.itemSubtitle}>
                      {t(item.subtitleKey)}
                    </p>
                  </div>
                </div>

                <ul className={styles.highlights}>
                  {item.highlightKeys.map((k) => (
                    <li key={k} className={styles.highlight}>
                      <span className={styles.bullet} />
                      <span>{t(k)}</span>
                    </li>
                  ))}
                </ul>

                {item.tags?.length ? (
                  <div className={styles.tags}>
                    {item.tags.map((t) => (
                      <span key={t} className={styles.tag}>
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
