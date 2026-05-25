import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold">Omar Habib</p>
          <p className="text-xs text-muted-foreground">
            Game Developer · Amsterdam
          </p>
        </div>
        <div className="flex items-center gap-5 text-xs text-muted-foreground">
          <a
            href="https://github.com/ohabibo"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/omar-habib-a0abbb194"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="https://ohabibo.itch.io/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            Itch.io
          </a>
          <Link to="/contact" className="hover:text-foreground">
            Contact
          </Link>
        </div>
        <p className="font-mono text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} ohabibo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
