import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize2, X } from "lucide-react";
import type { Project } from "@/data/projects";

type Slide =
  | { type: "image"; src: string; alt?: string }
  | { type: "video"; src: string; poster?: string };

function VideoPlayer({ src, poster }: { src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const seekBarRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [seekProgress, setSeekProgress] = useState(0);
  const [isSeeking, setIsSeeking] = useState(false);
  const [duration, setDuration] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      setProgress(v.currentTime);
    };
    const onDur = () => {
      if (isFinite(v.duration)) setDuration(v.duration);
    };
    const onEnd = () => setPlaying(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onDur);
    v.addEventListener("durationchange", onDur);
    v.addEventListener("ended", onEnd);
    onDur();
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onDur);
      v.removeEventListener("durationchange", onDur);
      v.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  const enterFullscreen = () => {
    const v = videoRef.current;
    if (v && v.requestFullscreen) v.requestFullscreen();
  };

  const commitSeek = (time: number) => {
    const v = videoRef.current;
    if (!v || !isFinite(time)) return;
    const nextTime = duration > 0 ? Math.min(Math.max(time, 0), duration) : Math.max(time, 0);
    v.currentTime = nextTime;
    setProgress(nextTime);
    setSeekProgress(nextTime);
  };

  const scrubToClientX = (clientX: number) => {
    const bar = seekBarRef.current;
    if (!bar || duration <= 0) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    commitSeek(ratio * duration);
  };

  const displayProgress = isSeeking ? seekProgress : progress;
  const progressPercent = duration > 0 ? Math.min(Math.max(displayProgress / duration, 0), 1) * 100 : 0;

  return (
    <div
      className="group/video relative h-full w-full"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onClick={(e) => e.stopPropagation()}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted={muted}
        playsInline
        preload="metadata"
        onClick={toggle}
        className="h-full w-full cursor-pointer object-cover"
      />

      {/* Big center play button when paused */}
      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label="Play video"
          className="absolute inset-0 grid place-items-center bg-background/30 transition-colors hover:bg-background/40"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow">
            <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
          </span>
        </button>
      )}

      {/* Controls bar */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent p-3 transition-opacity duration-300 ${
          hovering || !playing ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className="grid h-8 w-8 place-items-center rounded-full bg-foreground/10 text-foreground hover:bg-primary hover:text-primary-foreground"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" fill="currentColor" />}
          </button>

          <span className="font-mono text-[10px] text-foreground/80">
            {fmt(progress)} / {fmt(duration)}
          </span>

          <div
            ref={seekBarRef}
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.floor(duration || 0)}
            aria-valuenow={Math.floor(displayProgress)}
            aria-valuetext={`${fmt(displayProgress)} / ${fmt(duration)}`}
            onPointerDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setIsSeeking(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              scrubToClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isSeeking) return;
              e.stopPropagation();
              scrubToClientX(e.clientX);
            }}
            onPointerUp={(e) => {
              e.stopPropagation();
              setIsSeeking(false);
              scrubToClientX(e.clientX);
            }}
            onPointerCancel={(e) => {
              e.stopPropagation();
              setIsSeeking(false);
            }}
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                e.preventDefault();
                commitSeek(progress + 5);
              }
              if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                e.preventDefault();
                commitSeek(progress - 5);
              }
            }}
            className="group/seek relative h-5 flex-1 cursor-pointer touch-none outline-none"
          >
            <span className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-foreground/20" />
            <span
              className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary"
              style={{ width: `${progressPercent}%` }}
            />
            <span
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-glow opacity-0 transition-opacity group-hover/seek:opacity-100 group-focus/seek:opacity-100"
              style={{ left: `${progressPercent}%` }}
            />
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute" : "Mute"}
            className="grid h-8 w-8 place-items-center rounded-full bg-foreground/10 text-foreground hover:bg-primary hover:text-primary-foreground"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={enterFullscreen}
            aria-label="Fullscreen"
            className="grid h-8 w-8 place-items-center rounded-full bg-foreground/10 text-foreground hover:bg-primary hover:text-primary-foreground"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>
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
  const slides: Slide[] = [
    ...project.images.map((i) => ({ type: "image" as const, src: i.src, alt: i.alt })),
    ...(project.video
      ? [{ type: "video" as const, src: project.video.src, poster: project.video.poster }]
      : []),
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
          {slide.type === "image" && total > 1 && (
            <div className="pointer-events-none absolute right-4 top-4 flex items-center gap-2">
              <span className="rounded-full glass px-2.5 py-1 font-mono text-[11px] text-foreground/80">
                {current + 1}/{total}
              </span>
            </div>
          )}

          {/* arrows */}
          {slide.type === "image" && total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full glass text-foreground opacity-0 transition-all duration-300 hover:bg-primary hover:text-primary-foreground group-hover:opacity-100"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next slide"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full glass text-foreground opacity-0 transition-all duration-300 hover:bg-primary hover:text-primary-foreground group-hover:opacity-100"
              >
                ›
              </button>
              <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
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
              </div>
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
