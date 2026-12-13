import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE, SITE_CONFIG } from "@/constants/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-surface py-8">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-ink-muted">
          &copy; {year} {SITE_CONFIG.copyrightName}. Built with Next.js &amp;
          Tailwind CSS.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
