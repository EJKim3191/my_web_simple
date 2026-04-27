import Link from "next/link";
import styles from "./Thumbnail.module.css";

export default function Thumbnail({
  href = "/projects",
  title = "Project Title",
  keywords = [],
  imageSrc,
  imageAlt = "",
  number = 1,
  emptyKeywordsLabel = "Short keywords go here.",
}) {
  return (
    <Link href={`/projects/${number}`} className={styles.card}>
      <div className={styles.media}>
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt || title}
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholderWrap}>
            <div className={styles.placeholder}>
              <div className={styles.phLine1} />
              <div className={styles.phLine2} />
              <div className={styles.phLine3} />
            </div>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        {keywords?.length ? (
          <p className={styles.keywords}>{keywords.join(" · ")}</p>
        ) : (
          <p className={styles.keywordsEmpty}>{emptyKeywordsLabel}</p>
        )}
      </div>
    </Link>
  );
}
