import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: "CV , Omar Habib" },
      {
        name: "description",
        content:
          "Curriculum Vitae of Omar Habib , game development student at HvA. Education, experience and technical skills.",
      },
      { property: "og:title", content: "CV , Omar Habib" },
    ],
  }),
  component: CVPage,
});

const education = [
  {
    role: "HBO-ICT - Game Development",
    org: "Amsterdam University of Applied Sciences (HvA)",
    period: "2024 - Present",
    body: "Currently in second year, semester 3. Focus on game development, programming and interactive design.",
  },
];

const experience = [
  {
    role: "Freelance Worker",
    org: "YoungOnes",
    period: "2022 - Present",
    body: "Project work and creative assignments. Self-managed workflow and client communication while developing time management and professional skills.",
  },
  {
    role: "Retail Worker",
    org: "Albert Heijn",
    period: "2019 - 2021",
    body: "Stocking, customer service, transactions and cash register operations. Developed strong work ethic and time management in a team environment.",
  },
];

const skills = [
  { group: "Languages", items: ["C#", "JavaScript", "HTML & CSS", "SQL"] },
  { group: "Engines & Tools", items: ["Unity", "MonoGame (XNA)", "p5.js", "MySQL"] },
  { group: "Workflow", items: ["Git / GitHub / GitLab", "Scrum / Agile", "Team Collaboration"] },
  { group: "Craft", items: ["Game Design", "Gameplay Programming", "Systems Design"] },
];

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-6 border-t border-border/60 py-10 md:grid-cols-[180px_1fr]">
      <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
        ◆ {label}
      </h2>
      <div className="space-y-8">{children}</div>
    </section>
  );
}

function CVPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:py-24">
      <header className="mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          ◆ Curriculum Vitae
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
          Omar Habib
        </h1>
        <p className="mt-3 text-muted-foreground">
          Game Developer · Amsterdam, NL · omarhammad130@gmail.com
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/images/Omar-CV-2025.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
          >
            ↓ Download CV (PDF)
          </a>
          <a
            href="/images/Sollicitatiebrief-Omar-2025.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium hover:bg-surface-2"
          >
            ↓ Cover Letter (NL)
          </a>
        </div>
      </header>

      <Section label="Education">
        {education.map((e) => (
          <div key={e.role}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold">{e.role}</h3>
              <span className="font-mono text-xs text-muted-foreground">{e.period}</span>
            </div>
            <p className="text-sm text-muted-foreground">{e.org}</p>
            <p className="mt-2 text-sm text-foreground/90">{e.body}</p>
          </div>
        ))}
      </Section>

      <Section label="Experience">
        {experience.map((e) => (
          <div key={e.role}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold">{e.role}</h3>
              <span className="font-mono text-xs text-muted-foreground">{e.period}</span>
            </div>
            <p className="text-sm text-muted-foreground">{e.org}</p>
            <p className="mt-2 text-sm text-foreground/90">{e.body}</p>
          </div>
        ))}
      </Section>

      <Section label="Skills">
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <h3 className="mb-3 font-display text-sm font-semibold text-foreground">
                {s.group}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {s.items.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-border/70 bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </article>
  );
}
