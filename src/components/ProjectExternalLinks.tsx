import { ExternalLink, Github, Lock, Play } from "lucide-react";
import type { ProjectItem } from "@/constants/portfolio";

interface ProjectExternalLinksProps {
  links?: ProjectItem["links"];
  ndaLabel?: string;
}

export default function ProjectExternalLinks({
  links,
  ndaLabel = "Client NDA",
}: ProjectExternalLinksProps) {
  const playStoreApps = links?.playStoreApps ?? [];
  const hasLinks = Boolean(
    links?.live || links?.github || playStoreApps.length > 0
  );

  if (!hasLinks) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-muted px-2.5 py-1.5 text-[11px] font-medium text-ink-muted">
        <Lock className="h-3 w-3" />
        <span>{ndaLabel}</span>
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links?.live && (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Live Demo</span>
        </a>
      )}
      {playStoreApps.map((app) => (
        <a
          key={app.url}
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
        >
          <Play className="h-3.5 w-3.5" />
          <span>{app.label}</span>
        </a>
      ))}
      {links?.github && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink-primary"
        >
          <Github className="h-3.5 w-3.5" />
          <span>Source</span>
        </a>
      )}
    </div>
  );
}
