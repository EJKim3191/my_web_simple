import { getT } from "next-i18next/server";
import Image from "next/image";

export default async function PageSectionOne() {
  const { t } = await getT("main");

  return (
    <section className="mx-auto flex min-h-[calc(85svh-72px)] w-full max-w-6xl flex-col items-center justify-center gap-10 px-6 py-12 md:flex-row md:gap-14">
      <div className="w-full md:w-1/2">
        <p className="text-sm font-medium text-foreground/70">
          {t("home.section1.kicker")}
        </p>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          {t("name")}
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg">
          {t("home.section1.intro")}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="/about"
            className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background"
          >
            {t("home.section1.cta.about")}
          </a>
          <a
            href="/projects"
            className="inline-flex h-10 items-center justify-center rounded-full border border-foreground/15 bg-background px-5 text-sm font-medium text-foreground/80 hover:border-foreground/25"
          >
            {t("home.section1.cta.projects")}
          </a>
          <a
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-full px-2 text-sm font-medium text-foreground/70 hover:text-foreground"
          >
            {t("home.section1.cta.contact")}
          </a>
        </div>
      </div>

      <div className="w-full md:w-1/2">
        {/* <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border border-foreground/10 bg-gradient-to-b from-foreground/5 to-transparent p-6">
          <img
            src="/hero-illustration.svg"
            alt={t("home.section1.heroImageAlt")}
            className="h-full w-full object-cover"
          />
        </div> */}
        <Image
          src="/IMG_2735.jpg"
          alt="Portfolio illustration"
          width={500}
          height={500}
        />
      </div>
    </section>
  );
}
