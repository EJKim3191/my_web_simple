import Thumbnail from "./thumbnail/Thumbnail";
import styles from "./page.module.css";

const PROJECTS = [
  {
    href: "/projects",
    title: "Portfolio Site",
    keywords: ["Next.js", "Tailwind", "Design system"],
    imageSrc: "/hero-illustration.svg",
    imageAlt: "Portfolio preview",
    number: "3495feab3bfa80f7bf4ae85d64eccd96",
    onClick: () => {
      router.push(`/projects/${number}`);
    },
  },
  {
    href: "/projects",
    title: "Analytics Dashboard",
    keywords: ["React", "Charts", "GA4"],
    imageSrc: "/window.svg",
    imageAlt: "Dashboard preview",
    number: "a495bbdede03465190c37c48c049e11c",
    onClick: () => {
      router.push(`/projects/${number}`);
    },
  },
  {
    href: "/projects",
    title: "Internal Tooling",
    keywords: ["Storybook", "UI tooling", "DX"],
    imageSrc: "/file.svg",
    imageAlt: "Tooling preview",
    number: "6585a568b98a470494021bc10631b83e",
    onClick: () => {
      router.push(`/projects/${number}`);
    },
  },
  {
    href: "/projects",
    title: "Project (Placeholder)",
    keywords: ["Keyword 1", "Keyword 2"],
    number: 4,
    onClick: () => {
      router.push(`/projects/${number}`);
    },
  },
];

export default function ProjectsPage() {
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Portfolio</p>
        <h1 className={styles.title}>Projects</h1>
        <p className={styles.subtitle}>
          Selected work—focused on outcomes, craft, and practical engineering.
        </p>
      </header>

      <section aria-label="Project thumbnails">
        <div className={styles.grid}>
          {PROJECTS.map((p) => (
            <Thumbnail
              key={p.title}
              href={p.href}
              title={p.title}
              keywords={p.keywords}
              imageSrc={p.imageSrc}
              imageAlt={p.imageAlt}
              number={p.number}
            />
          ))}
        </div>
      </section>
    </article>
  );
}
