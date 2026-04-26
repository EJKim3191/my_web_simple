import styles from "./page.module.css";

const TIMELINE = [
  {
    period: "2022.08 - 2024.08",
    title: "Frontend Engineer / Rakuten Symphony Korea",
    subtitle: "Team · Rakuten Drive / Send Anyhwere",
    highlights: [
      "Developed and maintained the frontend of the Rakuten Drive and Send Anywhere applications.",
      "Developed multi platforms including web, desktop and chrome extension.",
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
    period: "2021.07 — 2022.07",
    title: "Bootcamp Graduate / SSAFY(Samsung Software Academy for Youth)",
    subtitle: "FE/BE, Java and Algorithm",
    highlights: [
      "Completed a 6-month bootcamp program with a focus on full-stack development, specializing in frontend and backend technologies.",
      "Built 3 projects from scratch including proposal, PRD, API scpecification to React Application.",
      "Deployed 3 projects like an actual product with 6 team members (BE/FE).",
    ],
    tags: ["Vue", "Node.js", "React", "Redux"],
  },
  {
    period: "2015.03 - 2021.02",
    title: "Kwangwoon University / Software Engineering",
    subtitle: "Bachelor's degree",
    highlights: [
      "Experience in Java, Python, and C++",
      "AI & Machine Learning graduate project on subject of Voice Recognition",
    ],
    tags: ["Python", "Java", "C++", "Machine Learning"],
  },
];

export default function ExperiencePage() {
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Timeline</p>
        <h1 className={styles.title}>Experience</h1>
        <p className={styles.subtitle}>
          A quick overview of roles, projects, and the outcomes I helped
          deliver.
        </p>
      </header>

      <section aria-label="Experience timeline" className={styles.timeline}>
        <div className={styles.line} />

        <div className={styles.list}>
          {TIMELINE.map((item) => (
            <div key={`${item.period}-${item.title}`} className={styles.item}>
              <div className={styles.dot} />

              <div className={styles.card}>
                <div className={styles.metaRow}>
                  <div>
                    <p className={styles.period}>{item.period}</p>
                    <h2 className={styles.itemTitle}>{item.title}</h2>
                    <p className={styles.itemSubtitle}>{item.subtitle}</p>
                  </div>
                </div>

                <ul className={styles.highlights}>
                  {item.highlights.map((h) => (
                    <li key={h} className={styles.highlight}>
                      <span className={styles.bullet} />
                      <span>{h}</span>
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
