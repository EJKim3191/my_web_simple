const ITEMS = [
  {
    title: "UX Feasibility & Consistency",
    description:
      "I implement components quickly while maintaining design intent and reusability.",
  },
  {
    title: "Product Thinking",
    description:
      "I define problems, create hypotheses, and prioritize from a user perspective.",
  },
  {
    title: "Experience Optimization",
    description:
      "From legacy code to modern architecture, I optimize performance and user experience.",
  },
  {
    title: "Collaboration",
    description:
      "I collaborate with designers and product managers to deliver the best product from HOW to WHY.",
  },
  {
    title: "Product Analytics & Agile Collaboration",
    description:
      "From GA4 to SQL, Jira, Confluence and Slack, I use these tools to track and improve product performance.",
  },
  {
    title: "Responsibility for Product Lifecycle",
    description:
      "Managed the end-to-end product lifecycle of desktop applications, ensuring seamless deployment and operational stability through proactive issue management.",
  },
];

export default function PageSectionTwo() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-20 text-center">
      <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
        What I Do
      </h1>
      <h2 className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg">
        I collaborate with teammates from Design to Product Managers to deliver
        the best product—from HOW to WHY.
      </h2>

      <div className="mt-10 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2 md:gap-6">
        {ITEMS.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-foreground/10 bg-background/60 p-6 shadow-sm shadow-black/5"
          >
            <h3 className="text-base font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/75">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
