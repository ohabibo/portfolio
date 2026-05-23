import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Omar Habib , Game Developer" },
      {
        name: "description",
        content:
          "Game development student crafting immersive experiences in Unity, MonoGame and p5.js.",
      },
      { property: "og:title", content: "Omar Habib , Game Developer" },
      { property: "og:image", content: "/images/Omar1.jpg" },
    ],
  }),
  component: Home,
});

const skills = [
  "Unity", "C#", "MonoGame", "p5.js", "JavaScript", "MySQL",
  "Git", "Game Design", "Scrum / Agile",
];

function Home() {
  const featured = projects;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-aero-wave" aria-hidden />
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
          style={{ background: "var(--gradient-rim)" }}
          aria-hidden
        />

        {/* aurora swirl */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[640px] w-[640px] rounded-full bg-aurora opacity-30 blur-3xl animate-aurora"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-32 h-[520px] w-[520px] rounded-full bg-aurora opacity-25 blur-3xl animate-aurora"
          style={{ animationDelay: "-7s" }}
        />

        {/* drifting bubbles */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="bubble animate-float-slow" style={{ width: 120, height: 120, top: "12%", left: "6%" }} />
          <span className="bubble animate-float-slow" style={{ width: 60, height: 60, top: "65%", left: "12%", animationDelay: "-4s" }} />
          <span className="bubble animate-float-slow" style={{ width: 90, height: 90, top: "30%", right: "8%", animationDelay: "-9s" }} />
          <span className="bubble animate-float-slow" style={{ width: 40, height: 40, top: "78%", right: "22%", animationDelay: "-2s" }} />
          <span className="bubble animate-drift" style={{ width: 28, height: 28, left: "40%", animationDelay: "-5s" }} />
          <span className="bubble animate-drift" style={{ width: 18, height: 18, left: "72%", animationDelay: "-11s" }} />
        </div>


        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-24 pt-16 md:grid-cols-[1.2fr_1fr] md:items-center md:pt-24">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/60 px-3 py-1 font-mono text-[11px] tracking-wider text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-glow" />
              AVAILABLE FOR INTERNSHIPS · AMSTERDAM
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl"
            >
              I build worlds <br />
              that <span className="text-gradient-ember">play back.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I&apos;m <span className="text-foreground">Omar Habib</span> , a 23 year-old game
              developer studying HBO-ICT Game Development at the Amsterdam University of Applied
              Sciences. I design tense, expressive games in Unity, MonoGame and p5.js.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
              >
                View selected work
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
              >
                Get in touch
              </Link>
              <a
                href="/images/Omar-CV-2025.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                ↓ Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 flex items-center gap-6 text-xs text-muted-foreground"
            >
              <a href="https://github.com/ohabibo" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub ↗</a>
              <a href="https://linkedin.com/in/omar-habib-a0abbb194" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn ↗</a>
              <a href="https://ohabibo.itch.io/" target="_blank" rel="noreferrer" className="hover:text-foreground">Itch.io ↗</a>
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[4/5] w-full max-w-sm"
          >
            <div className="absolute -inset-3 rounded-3xl bg-ember opacity-30 blur-2xl" aria-hidden />
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-border/60 shadow-elev animate-float">
              <img
                src="/images/Omar1.jpg"
                alt="Portrait of Omar Habib"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/80">
                <span>· REC</span>
                <span>HVA / 2024 , NOW</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE / SKILLS */}
      <section className="border-y border-border/60 bg-surface/40 py-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {skills.map((s) => (
            <span key={s} className="flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-primary" /> {s}
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
              ◆ All Projects · {projects.length}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Worlds, mechanics &amp; mayhem.
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden text-sm text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            All projects →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section className="border-t border-border/60 bg-surface/30">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border/60">
            <img src="/images/Omar3.jpg" alt="Omar at work" className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
              ◆ About
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              A student, a developer, a player first.
            </h2>
            <p className="mt-6 text-pretty text-muted-foreground">
              Currently in my second year at the Amsterdam University of Applied Sciences (HvA),
              I focus on game development, programming and interactive design. I enjoy building
              tense systems , survival horror, bullet hell, multiplayer puzzle , where mechanics
              tell as much story as the art does.
            </p>
            <div className="mt-8 flex gap-3">
              <Link
                to="/cv"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium hover:bg-surface-2"
              >
                Read full CV
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
              >
                Work with me →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
