import { getT } from "next-i18next/server";
import { parseT } from "@/app/i18n/helpers/markup";

const SECTIONS = [
  {
    id: "about",
    eyebrowKey: "about.sections.about.eyebrow",
    titleKey: "about.sections.about.title",
    bodyKey: "about.sections.about.body",
    image: {
      src: "/about/about.png",
      altKey: "about.sections.about.imageAlt",
    },
  },
  {
    id: "background",
    eyebrowKey: "about.sections.background.eyebrow",
    titleKey: "about.sections.background.title",
    bodyKey: "about.sections.background.body",
    image: {
      src: "/about/background.png",
      altKey: "about.sections.background.imageAlt",
    },
  },
  {
    id: "interests",
    eyebrowKey: "about.sections.interests.eyebrow",
    titleKey: "about.sections.interests.title",
    bodyKey: "about.sections.interests.body",
    image: {
      src: "/about/explore.png",
      altKey: "about.sections.interests.imageAlt",
    },
  },
  {
    id: "skills",
    eyebrowKey: "about.sections.skills.eyebrow",
    titleKey: "about.sections.skills.title",
    lists: [
      {
        titleKey: "about.sections.skills.lists.frontend.title",
        items: [
          "about.sections.skills.lists.frontend.items.core",
          "about.sections.skills.lists.frontend.items.frameworks",
          "about.sections.skills.lists.frontend.items.state",
          "about.sections.skills.lists.frontend.items.styling",
          "about.sections.skills.lists.frontend.items.uiTooling",
        ],
      },
      {
        titleKey: "about.sections.skills.lists.backend.title",
        items: [
          "about.sections.skills.lists.backend.items.languages",
          "about.sections.skills.lists.backend.items.data",
        ],
      },
      {
        titleKey: "about.sections.skills.lists.pm.title",
        items: [
          "about.sections.skills.lists.pm.items.collaboration",
          "about.sections.skills.lists.pm.items.versionControl",
        ],
      },
      {
        titleKey: "about.sections.skills.lists.analytics.title",
        items: ["about.sections.skills.lists.analytics.items.userBehavior"],
      },
    ],
    image: undefined,
  },
];

function SectionBlock({ section, reverse = false, t }) {
  const isSkills = section.id === "skills";
  return (
    <section
      id={section.id}
      className="w-full scroll-mt-24 rounded-3xl border border-foreground/10 bg-background/60 p-6 shadow-sm shadow-black/5 md:p-10"
    >
      <div
        className={[
          "grid items-center gap-8 md:gap-12",
          isSkills ? "md:grid-cols-1" : "md:grid-cols-2",
          !isSkills && reverse ? "md:[&>div:first-child]:order-2" : "",
        ].join(" ")}
      >
        <div>
          <p className="text-sm font-medium text-foreground/60">
            {t(section.eyebrowKey)}
          </p>
          <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            {t(section.titleKey)}
          </h2>

          {section.lists ? (
            isSkills ? (
              <div className="mt-6 grid gap-4">
                {section.lists.map((group) => (
                  <div
                    key={group.titleKey}
                    className="rounded-2xl border border-foreground/10 bg-gradient-to-b from-foreground/5 to-transparent p-5"
                  >
                    <p className="text-sm font-semibold">{t(group.titleKey)}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center rounded-full border border-foreground/10 bg-background/60 px-3 py-1 text-xs font-medium text-foreground/80"
                        >
                          {parseT(t(item))}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {section.lists.map((group) => (
                  <div
                    key={group.titleKey}
                    className="rounded-2xl border border-foreground/10 p-5"
                  >
                    <p className="text-sm font-semibold">{t(group.titleKey)}</p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/75">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-[0.35rem] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/25" />
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="mt-4 space-y-4 text-pretty text-sm leading-relaxed text-foreground/75 md:text-base">
              {t(section.bodyKey)
                .split("\n\n")
                .map((p) => (
                  <p key={p}>{p}</p>
                ))}
            </div>
          )}
        </div>
        {section.image && (
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-gradient-to-b from-foreground/5 to-transparent p-4">
              <img
                src={section.image.src}
                alt={t(section.image.altKey)}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default async function AboutPage() {
  const [first, ...rest] = SECTIONS;
  const { t } = await getT("about");

  return (
    <article className="mx-auto w-full max-w-6xl px-6 py-12">
      <header className="mb-10">
        <p className="text-sm font-medium text-foreground/60">
          {t("about.header.kicker")}
        </p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          {t("about.header.title")}
        </h1>
        <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg">
          {t("about.header.description")}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-foreground/60">
          <span className="rounded-full border border-foreground/10 bg-background/70 px-3 py-1">
            {t("about.header.badges.updated")}
          </span>
          <span className="rounded-full border border-foreground/10 bg-background/70 px-3 py-1">
            {t("about.header.badges.focus")}
          </span>
        </div>
      </header>

      <div className="grid gap-10 md:grid-cols-[1fr_260px] md:gap-12">
        <div className="space-y-8">
          <SectionBlock section={first} t={t} />
          {rest.map((section, idx) => (
            <SectionBlock
              key={section.id}
              section={section}
              reverse={idx % 2 === 0}
              t={t}
            />
          ))}
        </div>

        <aside className="md:sticky md:top-24 md:self-start">
          <div className="rounded-2xl border border-foreground/10 bg-background/60 p-5">
            <p className="text-sm font-semibold">{t("about.sidebar.title")}</p>
            <nav className="mt-3 space-y-2 text-sm">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block text-foreground/70 hover:text-foreground"
                >
                  {t(s.eyebrowKey)}
                </a>
              ))}
            </nav>

            {/* <div className="mt-6 rounded-xl border border-foreground/10 bg-gradient-to-b from-foreground/5 to-transparent p-4">
              <p className="text-xs font-medium text-foreground/60">
                {t("about.sidebar.note.kicker")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                {t("about.sidebar.note.body")}
              </p>
            </div> */}
          </div>
        </aside>
      </div>
    </article>
  );
}
