import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Omar Habib" },
      {
        name: "description",
        content:
          "Get in touch with Omar Habib for collaborations, internships and game development projects.",
      },
      { property: "og:title", content: "Contact — Omar Habib" },
    ],
  }),
  component: ContactPage,
});

const channels = [
  {
    label: "Email",
    handle: "omarhammad130@gmail.com",
    href: "mailto:omarhammad130@gmail.com",
    note: "Best for opportunities and detailed proposals.",
  },
  {
    label: "LinkedIn",
    handle: "/in/omar-habib",
    href: "https://linkedin.com/in/omar-habib-a0abbb194",
    note: "Connect, hire, or chat shop.",
  },
  {
    label: "GitHub",
    handle: "@ohabibo",
    href: "https://github.com/ohabibo",
    note: "Source code for most of my work.",
  },
  {
    label: "Itch.io",
    handle: "@divechain",
    href: "https://divechain.itch.io/",
    note: "Playable builds of my games.",
  },
];

function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-4 py-20 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          ◆ Contact
        </p>
        <h1 className="mt-3 font-display text-5xl font-semibold leading-[1] sm:text-6xl">
          Let&apos;s build <span className="text-gradient-ember">something</span>
          <br />worth playing.
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-muted-foreground">
          I&apos;m open to internships, freelance gameplay programming and collaborations on
          interesting prototypes. Drop a line on whichever channel suits you.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-surface/60 p-6 transition-all hover:border-primary/40 hover:bg-surface-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    {c.label}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold">{c.handle}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{c.note}</p>
                </div>
                <span className="text-2xl text-muted-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary">
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border/60 bg-surface/40 p-6 text-sm text-muted-foreground">
          Based in <span className="text-foreground">Amsterdam, NL</span> — open to remote and
          on-site collaboration in the Randstad area.
        </div>
      </div>
    </section>
  );
}
