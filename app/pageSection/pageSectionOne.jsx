import { getT } from "next-i18next/server";

export default async function PageSectionOne() {
  const { t } = await getT("main");
  return (
    <section className="mx-auto flex min-h-[calc(85svh-72px)] w-full max-w-6xl flex-col items-center justify-center gap-10 px-6 py-12 md:flex-row md:gap-14">
      <div className="w-full md:w-1/2">
        <p className="text-sm font-medium text-foreground/70">
          Portfolio · Frontend / Full-stack
        </p>
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          {t("name")}
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg">
          사용자 경험을 최우선으로 생각하며, 깔끔한 UI와 견고한 구조를
          좋아합니다. 작은 디테일을 다듬어 “자연스럽게 편한” 제품을 만드는
          개발자입니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="/about"
            className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background"
          >
            About
          </a>
          <a
            href="/projects"
            className="inline-flex h-10 items-center justify-center rounded-full border border-foreground/15 bg-background px-5 text-sm font-medium text-foreground/80 hover:border-foreground/25"
          >
            Projects
          </a>
          <a
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-full px-2 text-sm font-medium text-foreground/70 hover:text-foreground"
          >
            Contact →
          </a>
        </div>
      </div>

      <div className="w-full md:w-1/2">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border border-foreground/10 bg-gradient-to-b from-foreground/5 to-transparent p-6">
          <img
            src="/hero-illustration.svg"
            alt="Portfolio illustration"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
