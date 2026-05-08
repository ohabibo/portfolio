import { createFileRoute } from "@tanstack/react-router";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Omar Habib" },
      {
        name: "description",
        content:
          "A complete archive of Omar Habib's game development projects across Unity, MonoGame and p5.js.",
      },
      { property: "og:title", content: "Projects — Omar Habib" },
      {
        property: "og:description",
        content: "Survival horror, bullet hell, multiplayer puzzle and more.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
      <header className="mb-14 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          ◆ Archive · {projects.length} projects
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
          Every world I&apos;ve shipped, prototyped or broken.
        </h1>
        <p className="mt-5 text-muted-foreground">
          Coursework, jam entries and personal experiments — built with Unity, MonoGame and p5.js
          while studying HBO-ICT Game Development at the Amsterdam University of Applied Sciences.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
