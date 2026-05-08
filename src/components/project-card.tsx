import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const slides: { type: "image" | "video"; src: string; alt?: string; poster?: string }[] = [
    ...project.images.map((i) => ({ type: "image" as const, src: i.src, alt: i.alt })),
    ...(project.video
      ? [{ type: "video" as const, src: project.video.src, poster: project.video.poster }]
      : []),
  ];

  const [current, setCurrent] = useState(0);
  const total = slides.length;
  const slide = slides[current];

  const go = (dir: number) =>
    setCurrent((c) => (c + dir + total) % total);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-border/60 bg-surface/60 hover-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-background">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            {slide.type === "image" ? (
              <img
                src={slide.src}
                alt={slide.alt ?? project.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <video
                src={slide.src}
                poster={slide.poster}
                controls
                muted
                loop
                className="h-full w-full object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* gradient veil */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        {/* year badge */}
        <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 font-mono text-[11px] tracking-wider text-foreground/90">
          {project.year}
        </span>

        {/* counter */}
        {total > 1 && (
          <div className="absolute right-4 top-4 flex items-center gap-2">
            <span className="rounded-full glass px-2.5 py-1 font-mono text-[11px] text-foreground/80">
              {current + 1}/{total}
            </span>
          </div>
        )}

        {/* arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full glass text-foreground opacity-0 transition-all duration-300 hover:bg-primary hover:text-primary-foreground group-hover:opacity-100"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full glass text-foreground opacity-0 transition-all duration-300 hover:bg-primary hover:text-primary-foreground group-hover:opacity-100"
            >
              ›
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === current ? "w-6 bg-primary" : "w-1.5 bg-foreground/30"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="space-y-4 p-6">
        <header className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold leading-tight">
            {project.title}
          </h3>
        </header>

        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border/70 bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={
                l.primary
                  ? "inline-flex items-center gap-1.5 rounded-full bg-ember px-4 py-2 text-xs font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
                  : "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-surface-2"
              }
            >
              {l.label} <span aria-hidden>→</span>
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
