import { getT } from "next-i18next/server";

export default async function ContactPage() {
  const { t } = await getT("contact");

  return (
    <article className="mx-auto w-full max-w-4xl px-6 py-12">
      <header className="mb-10">
        <p className="text-sm font-medium text-foreground/60">
          {t("contact.header.kicker")}
        </p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          {t("contact.header.title")}
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg">
          {t("contact.header.subtitle")}
        </p>
      </header>

      <section className="rounded-3xl border border-foreground/10 bg-background/60 p-6 shadow-sm shadow-black/5 md:p-10">
        <h2 className="text-balance text-xl font-semibold tracking-tight md:text-2xl">
          {t("contact.section.primary.title")}
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-foreground/75 md:text-base">
          {t("contact.section.primary.body")}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={t("contact.links.email.href")}
            className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background"
          >
            {t("contact.links.email.label")}
          </a>
          <a
            href={t("contact.links.github.href")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center rounded-full border border-foreground/15 bg-background px-5 text-sm font-medium text-foreground/80 hover:border-foreground/25"
          >
            {t("contact.links.github.label")}
          </a>
          <a
            href={t("contact.links.linkedin.href")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center rounded-full border border-foreground/15 bg-background px-5 text-sm font-medium text-foreground/80 hover:border-foreground/25"
          >
            {t("contact.links.linkedin.label")}
          </a>
        </div>
      </section>
    </article>
  );
}

