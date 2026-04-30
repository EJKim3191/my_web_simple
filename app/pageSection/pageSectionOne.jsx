import { getT } from "next-i18next/server";
import { RotatingBackground } from "@/components/RotatingBackground";

export default async function PageSectionOne() {
  const { t } = await getT("main");

  return (
    <section className="relative mx-auto my-10 w-full max-w-6xl overflow-hidden rounded-3xl border border-foreground/10">
      <RotatingBackground
        images={[
          "/bg/IMG_2735.jpg",
          "/bg/IMG_8203.jpg",
          "/bg/IMG_8729.jpg",
          "/bg/IMG_5851.jpg",
          "/bg/IMG_6600.jpg",
        ]}
        alt={t("home.section1.heroImageAlt")}
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent md:from-black/60 md:via-black/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-background/70" />

      <div className="relative z-10 flex min-h-[calc(85svh-72px)] flex-col items-center justify-center gap-10 px-6 py-12 md:flex-row md:gap-14">
        <div className="w-full md:w-1/2">
          <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl shadow-black/30 ring-1 ring-white/15 backdrop-blur-md md:-translate-y-1 md:p-8">
            {/* glass highlights */}
            <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-white/20 blur-2xl" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10" />

            <p className="text-sm font-medium text-white/80">
              {t("home.section1.kicker")}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-white md:text-5xl">
              {t("name")}
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/85 md:text-lg">
              {t("home.section1.intro")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/about"
                className="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-sm font-medium text-black shadow-sm shadow-black/10"
              >
                {t("home.section1.cta.about")}
              </a>
              <a
                href="/projects"
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/25 bg-white/5 px-5 text-sm font-medium text-white/90 hover:border-white/40 hover:bg-white/10"
              >
                {t("home.section1.cta.projects")}
              </a>
              <a
                href="/contact"
                className="inline-flex h-10 items-center justify-center rounded-full px-2 text-sm font-medium text-white/80 hover:text-white"
              >
                {t("home.section1.cta.contact")}
              </a>
            </div>
          </div>
        </div>

        <div className="hidden w-full md:block md:w-1/2" />
      </div>
    </section>
  );
}
