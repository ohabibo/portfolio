import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/data/projects";

type Slide =
  | { type: "image"; src: string; alt?: string }
  | { type: "video"; src: string; poster?: string };

function VideoPlayer({ src, poster }: { src: string; poster?: string }) {
  const [playbackSrc, setPlaybackSrc] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let objectUrl: string | null = null;

    setPlaybackSrc(null);
    setLoadError(false);

    const loadSeekableVideo = async () => {
      try {
        const response = await fetch(src, { cache: "force-cache", signal: controller.signal });
        if (!response.ok) throw new Error("Video failed to load");
        const blob = await response.blob();
        if (controller.signal.aborted) return;

        objectUrl = URL.createObjectURL(blob);
        setPlaybackSrc(objectUrl);
      } catch {
        if (!controller.signal.aborted) setLoadError(true);
      }
    };

    loadSeekableVideo();

    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  return (
    <div
      className="relative h-full w-full bg-background"
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerUp={(e) => e.stopPropagation()}
    >
      {playbackSrc ? (
        <video
          key={playbackSrc}
          src={playbackSrc}
          poster={poster}
          controls
          data-playback-source="blob"
          playsInline
          preload="auto"
          className="h-full w-full object-contain"
        />
      ) : loadError ? (
        <div className="grid h-full w-full place-items-center px-6 text-center text-sm text-muted-foreground">
          Video could not load. Refresh to try again.
        </div>
      ) : (
        <div className="relative h-full w-full">
          {poster && <img src={poster} alt="Video preview" className="h-full w-full object-contain" />}
          <div className="absolute inset-x-0 bottom-0 bg-background/85 px-4 py-3 font-mono text-[11px] text-foreground/80">
            Loading video controls…
          </div>
        </div>
      )}
    </div>
  );
}

function Lightbox({
  slides,
  index,
  onClose,
  onNav,
}: {
  slides: Slide[];
  index: number;
  onClose: () => void;
  onNav: (dir: number) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNav(-1);
      if (e.key === "ArrowRight") onNav(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  const slide = slides[index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-background/95 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full glass text-foreground hover:bg-primary hover:text-primary-foreground"
      >
        <X className="h-5 w-5" />
      </button>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNav(-1);
            }}
            aria-label="Previous"
            className="absolute left-4 top-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full glass text-foreground hover:bg-primary hover:text-primary-foreground"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNav(1);
            }}
            aria-label="Next"
            className="absolute right-4 top-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full glass text-foreground hover:bg-primary hover:text-primary-foreground"
          >
            ›
          </button>
        </>
      )}

      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative max-h-full max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        {slide.type === "image" ? (
          <img
            src={slide.src}
            alt={slide.alt}
            className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
          />
        ) : (
          <div className="aspect-video w-[90vw] max-w-5xl overflow-hidden rounded-lg bg-background">
            <VideoPlayer src={slide.src} poster={slide.poster} />
          </div>
        )}

        {slides.length > 1 && (
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 font-mono text-xs text-foreground/70">
            {index + 1} / {slides.length}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const slides: Slide[] = project.media
    ? project.media.map((m) =>
        m.type === "video"
          ? { type: "video" as const, src: m.src, poster: m.poster }
          : { type: "image" as const, src: m.src, alt: m.alt },
      )
    : [
        ...(project.video
          ? [{ type: "video" as const, src: project.video.src, poster: project.video.poster }]
          : []),
        ...project.images.map((i) => ({ type: "image" as const, src: i.src, alt: i.alt })),
      ];

  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const total = slides.length;
  const slide = slides[current];

  const go = (dir: number) => setCurrent((c) => (c + dir + total) % total);
  const navLightbox = (dir: number) => setCurrent((c) => (c + dir + total) % total);

  return (
    <>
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
                <button
                  type="button"
                  onClick={() => setLightbox(true)}
                  aria-label="Open image"
                  className="block h-full w-full cursor-zoom-in"
                >
                  <img
                    src={slide.src}
                    alt={slide.alt ?? project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ) : (
                <VideoPlayer src={slide.src} poster={slide.poster} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* gradient veil — only for images, not videos (would block controls) */}
          {slide.type === "image" && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          )}

          {/* year badge */}
          <span className="pointer-events-none absolute left-4 top-4 rounded-full glass px-3 py-1 font-mono text-[11px] tracking-wider text-foreground/90">
            {project.year}
          </span>

          {/* counter */}
          {total > 1 && (
            <div className="pointer-events-none absolute right-4 top-4 flex items-center gap-2">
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
                className={`absolute left-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full glass text-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground ${
                  slide.type === "video" ? "opacity-100" : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                }`}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next slide"
                className={`absolute right-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full glass text-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground ${
                  slide.type === "video" ? "opacity-100" : "opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                }`}
              >
                ›
              </button>
              {slide.type === "image" && <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to slide ${i + 1}`}
                    onClick={() => setCurrent(i)}
                    className={`pointer-events-auto h-1.5 rounded-full transition-all ${
                      i === current ? "w-6 bg-primary" : "w-1.5 bg-foreground/30"
                    }`}
                  />
                ))}
              </div>}
            </>
          )}
        </div>

        <div className="space-y-4 p-6">
          <header className="flex items-start justify-between gap-4">
            <h3 className="font-display text-xl font-semibold leading-tight">{project.title}</h3>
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

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            slides={slides}
            index={current}
            onClose={() => setLightbox(false)}
            onNav={navLightbox}
          />
        )}
      </AnimatePresence>
    </>
  );
}
