const SECTIONS = [
  {
    id: "about",
    eyebrow: "About",
    title: "A Software Engineer who builds with a Product Mindset.",
    body: `With two years of experience managing the full lifecycle of six different products, including desktop and web applications, I focus on more than just writing code. I strive to bridge the gap between technical feasibility and user value.

My background allows me to translate complex system architectures into seamless user experiences—ensuring that every feature serves a clear purpose and every line of code solves a real-world problem.`,
    image: { src: "/hero-illustration.svg", alt: "Abstract hero illustration" },
  },
  {
    id: "background",
    eyebrow: "Background",
    title: "Technical discipline, global empathy.",
    body: `I am a builder who thrives at the intersection of diverse perspectives and technical precision. My background is rooted in rigorous software engineering training at SSAFY, complemented by a unique global worldview shaped by traveling to 40 different countries.

This blend of technical discipline and cultural adaptability allows me to approach product challenges with empathy and analytical rigor.`,
    image: { src: "/window.svg", alt: "Window illustration" },
  },
  {
    id: "interests",
    eyebrow: "Interests",
    title: "Curiosity that compounds over time.",
    body: `Having traveled to 40 different countries, I view travel as a vital process of expanding my intellectual landscape. I believe that a deep understanding of diverse cultures and environments is essential for building logical, inclusive products.

For me, exploring the world is about more than just seeing new places; it is about gathering the contextual knowledge required to empathize with various user behaviors and solve complex problems with a well-rounded perspective.`,
    image: { src: "/file.svg", alt: "Document illustration" },
  },
  {
    id: "skills",
    eyebrow: "Skills",
    title: "Tools I use to ship.",
    lists: [
      {
        title: "Frontend Engineering",
        items: [
          "Core: HTML, CSS, JavaScript, TypeScript",
          "Frameworks/Libraries: React, Vue, Next.js, Vue.CLI",
          "State Management: React-Redux toolkit, Vuex",
          "Styling: Styled-Component, Sass",
          "UI Tooling: Storybook",
        ],
      },
      {
        title: "Backend & Intelligence",
        items: [
          "Languages & Frameworks: JAVA, Spring Boot, Node.js, Python",
          "Data Science & ML: R, Tensorflow, Python Matlab library",
        ],
      },
      {
        title: "Product Management & Collaboration",
        items: [
          "Collaboration Tools: Jira, Github Project",
          "Version Control: Git",
        ],
      },
      {
        title: "Product Analytics",
        items: ["User Behavior: Google Analytics"],
      },
    ],
    image: undefined,
  },
];

function SectionBlock({ section, reverse = false }) {
  return (
    <section
      id={section.id}
      className="w-full scroll-mt-24 rounded-3xl border border-foreground/10 bg-background/60 p-6 shadow-sm shadow-black/5 md:p-10"
    >
      <div
        className={[
          "grid items-center gap-8 md:grid-cols-2 md:gap-12",
          reverse ? "md:[&>div:first-child]:order-2" : "",
        ].join(" ")}
      >
        <div>
          <p className="text-sm font-medium text-foreground/60">
            {section.eyebrow}
          </p>
          <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            {section.title}
          </h2>

          {section.lists ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {section.lists.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-foreground/10 p-5"
                >
                  <p className="text-sm font-semibold">{group.title}</p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/75">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-[0.35rem] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/25" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 space-y-4 text-pretty text-sm leading-relaxed text-foreground/75 md:text-base">
              {section.body.split("\n\n").map((p) => (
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
                alt={section.image.alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function AboutPage() {
  const [first, ...rest] = SECTIONS;

  return (
    <article className="mx-auto w-full max-w-6xl px-6 py-12">
      <header className="mb-10">
        <p className="text-sm font-medium text-foreground/60">Post</p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          About
        </h1>
        <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg">
          A living note about how I think, build, and collaborate—kept concise,
          updated as I grow.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-foreground/60">
          <span className="rounded-full border border-foreground/10 bg-background/70 px-3 py-1">
            Updated: 2026
          </span>
          <span className="rounded-full border border-foreground/10 bg-background/70 px-3 py-1">
            Focus: UX · Product · Engineering
          </span>
        </div>
      </header>

      <div className="grid gap-10 md:grid-cols-[1fr_260px] md:gap-12">
        <div className="space-y-8">
          <SectionBlock section={first} />
          {rest.map((section, idx) => (
            <SectionBlock
              key={section.id}
              section={section}
              reverse={idx % 2 === 0}
            />
          ))}
        </div>

        <aside className="md:sticky md:top-24 md:self-start">
          <div className="rounded-2xl border border-foreground/10 bg-background/60 p-5">
            <p className="text-sm font-semibold">On this page</p>
            <nav className="mt-3 space-y-2 text-sm">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block text-foreground/70 hover:text-foreground"
                >
                  {s.eyebrow}
                </a>
              ))}
            </nav>

            <div className="mt-6 rounded-xl border border-foreground/10 bg-gradient-to-b from-foreground/5 to-transparent p-4">
              <p className="text-xs font-medium text-foreground/60">Note</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                If you want the short version: I care about clarity, craft, and
                outcomes.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
