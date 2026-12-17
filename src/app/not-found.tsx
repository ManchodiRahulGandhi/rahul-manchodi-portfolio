import Link from "next/link";
import { ArrowLeft, FolderGit2 } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-container flex min-h-[65vh] flex-col items-center justify-center py-16 text-center">
      <span
        style={{ animationDelay: "100ms" }}
        className="animate-home-up rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-bold text-accent-ink"
      >
        404 · Route Not Found
      </span>
      <h1
        style={{ animationDelay: "200ms" }}
        className="animate-home-up mt-4 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl"
      >
        This page doesn&apos;t exist.
      </h1>
      <p
        style={{ animationDelay: "300ms" }}
        className="animate-home-up mt-3 max-w-md text-sm leading-relaxed text-ink-secondary"
      >
        The route you requested could not be found. Jump back to the overview or
        explore my production case studies.
      </p>
      <div
        style={{ animationDelay: "400ms" }}
        className="animate-home-up mt-7 flex flex-wrap items-center justify-center gap-3"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast hover:bg-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-2.5 text-sm font-semibold text-ink-primary hover:border-border-hover hover:bg-surface-muted"
        >
          <FolderGit2 className="h-4 w-4 text-accent-ink" />
          <span>View Projects</span>
        </Link>
      </div>
    </section>
  );
}
