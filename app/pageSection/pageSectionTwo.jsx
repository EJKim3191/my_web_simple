import { getT } from "next-i18next/server";

const ITEMS = [
  {
    titleKey: "home.section2.items.ux.title",
    descriptionKey: "home.section2.items.ux.description",
  },
  {
    titleKey: "home.section2.items.productThinking.title",
    descriptionKey: "home.section2.items.productThinking.description",
  },
  {
    titleKey: "home.section2.items.experienceOptimization.title",
    descriptionKey: "home.section2.items.experienceOptimization.description",
  },
  {
    titleKey: "home.section2.items.collaboration.title",
    descriptionKey: "home.section2.items.collaboration.description",
  },
  {
    titleKey: "home.section2.items.productAnalytics.title",
    descriptionKey: "home.section2.items.productAnalytics.description",
  },
  {
    titleKey: "home.section2.items.lifecycleOwnership.title",
    descriptionKey: "home.section2.items.lifecycleOwnership.description",
  },
];

export default async function PageSectionTwo() {
  const { t } = await getT("main");

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-20 text-center">
      <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
        {t("home.section2.title")}
      </h1>
      <h2 className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg">
        {t("home.section2.subtitle")}
      </h2>

      <div className="mt-10 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2 md:gap-6">
        {ITEMS.map((item) => (
          <div
            key={item.titleKey}
            className="rounded-2xl border border-foreground/10 bg-background/60 p-6 shadow-sm shadow-black/5"
          >
            <h3 className="text-base font-semibold">{t(item.titleKey)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/75">
              {t(item.descriptionKey)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
