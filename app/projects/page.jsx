import { getT } from "next-i18next/server";
import Thumbnail from "./thumbnail/Thumbnail";
import styles from "./page.module.css";

const PROJECTS = [
  {
    href: "/projects",
    titleKey: "projects.items.portfolio.title",
    keywordKeys: [
      "projects.items.portfolio.keywords.nextjs",
      "projects.items.portfolio.keywords.tailwind",
      "projects.items.portfolio.keywords.designSystem",
    ],
    imageSrc: "/project/moyora.png",
    imageAltKey: "projects.items.portfolio.imageAlt",
    number: "3495feab3bfa80f7bf4ae85d64eccd96",
  },
  {
    href: "/projects",
    titleKey: "projects.items.analytics.title",
    keywordKeys: [
      "projects.items.analytics.keywords.react",
      "projects.items.analytics.keywords.charts",
      "projects.items.analytics.keywords.ga4",
    ],
    imageSrc: "/project/nadeul.webp",
    imageAltKey: "projects.items.analytics.imageAlt",
    number: "a495bbdede03465190c37c48c049e11c",
  },
  {
    href: "/projects",
    titleKey: "projects.items.tooling.title",
    keywordKeys: [
      "projects.items.tooling.keywords.storybook",
      "projects.items.tooling.keywords.uiTooling",
      "projects.items.tooling.keywords.dx",
    ],
    imageSrc: "/project/my-portfolio.png",
    imageAltKey: "projects.items.tooling.imageAlt",
    number: "6585a568b98a470494021bc10631b83e",
  },
  // {
  //   href: "/projects",
  //   titleKey: "projects.items.placeholder.title",
  //   keywordKeys: [
  //     "projects.items.placeholder.keywords.keyword1",
  //     "projects.items.placeholder.keywords.keyword2",
  //   ],
  //   number: 4,
  // },
];

export default async function ProjectsPage() {
  const { t } = await getT("projects");

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>{t("projects.header.kicker")}</p>
        <h1 className={styles.title}>{t("projects.header.title")}</h1>
        <p className={styles.subtitle}>{t("projects.header.subtitle")}</p>
      </header>

      <section aria-label={t("projects.thumbnails.ariaLabel")}>
        <div className={styles.grid}>
          {PROJECTS.map((p) => (
            <Thumbnail
              key={p.titleKey}
              href={p.href}
              title={t(p.titleKey)}
              keywords={p.keywordKeys?.map((k) => t(k))}
              imageSrc={p.imageSrc}
              imageAlt={t(p.imageAltKey)}
              number={p.number}
              emptyKeywordsLabel={t("projects.thumbnail.emptyKeywords")}
            />
          ))}
        </div>
      </section>
    </article>
  );
}
