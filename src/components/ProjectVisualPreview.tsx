import { Play } from "lucide-react";
import type { ProjectVisualType } from "@/constants/portfolio";

interface ProjectVisualPreviewProps {
  type: ProjectVisualType;
  heightClass?: string;
}

export default function ProjectVisualPreview({
  type,
  heightClass = "h-28",
}: ProjectVisualPreviewProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex ${heightClass} items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-page/70 px-4`}
    >
      <div
        style={{
          backgroundImage:
            "linear-gradient(135deg, var(--hero-glow-from), var(--hero-glow-to))",
        }}
        className="pointer-events-none absolute inset-0 opacity-65"
      />

      {type === "mobile-dual" && (
        <div className="relative flex items-end gap-3">
          <div className="flex h-20 w-12 flex-col justify-between rounded-xl border border-accent-border bg-surface p-1.5 shadow-sm">
            <div className="mx-auto h-1 w-4 rounded-full bg-border-subtle" />
            <div className="space-y-1">
              <div className="h-2 w-full rounded bg-accent-soft" />
              <div className="h-1.5 w-3/4 rounded bg-surface-muted" />
              <div className="h-3 w-full rounded bg-accent" />
            </div>
          </div>
          <div className="flex h-22 w-13 flex-col justify-between rounded-xl border border-border-hover bg-surface p-1.5 shadow-md">
            <div className="mx-auto h-1 w-5 rounded-full bg-accent" />
            <div className="space-y-1">
              <div className="h-2.5 w-full rounded bg-accent-soft" />
              <div className="h-1.5 w-4/5 rounded bg-surface-muted" />
              <div className="h-1.5 w-2/3 rounded bg-surface-muted" />
              <div className="h-3 w-full rounded bg-emerald-500/80" />
            </div>
          </div>
        </div>
      )}

      {type === "analytics-grid" && (
        <div className="relative w-full max-w-[230px] rounded-xl border border-accent-border bg-surface p-2.5 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <span className="h-2 w-16 rounded bg-accent-soft" />
            <span className="h-2 w-8 rounded bg-accent" />
          </div>
          <div className="space-y-1.5">
            <div className="grid grid-cols-4 gap-1.5">
              <span className="h-2 rounded bg-surface-muted" />
              <span className="h-2 rounded bg-surface-muted" />
              <span className="h-2 rounded bg-accent-soft" />
              <span className="h-2 rounded bg-surface-muted" />
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              <span className="h-2 rounded bg-surface-muted" />
              <span className="h-2 rounded bg-accent-soft" />
              <span className="h-2 rounded bg-surface-muted" />
              <span className="h-2 rounded bg-surface-muted" />
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              <span className="h-2 rounded bg-surface-muted" />
              <span className="h-2 rounded bg-surface-muted" />
              <span className="h-2 rounded bg-surface-muted" />
              <span className="h-2 rounded bg-accent" />
            </div>
          </div>
        </div>
      )}

      {type === "video-stream" && (
        <div className="relative flex items-center gap-4">
          <div className="flex h-20 w-13 flex-col items-center justify-between rounded-xl border border-accent-border bg-surface p-1.5 shadow-sm">
            <span className="h-1 w-4 rounded-full bg-border-subtle" />
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-contrast">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            <span className="h-1 w-full rounded-full bg-accent-soft" />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-end gap-1">
              {[10, 18, 14, 24, 16, 20, 12].map((h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${h}px` }}
                  className="w-1.5 rounded-full bg-accent"
                />
              ))}
            </div>
            <div className="h-1.5 w-20 rounded-full bg-surface-muted" />
          </div>
        </div>
      )}

      {type === "nextjs-portfolio" && (
        <div className="relative w-full max-w-[230px] rounded-xl border border-accent-border bg-surface p-2.5 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="h-2.5 w-2.5 rounded-full bg-pink-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="h-3 w-3/4 rounded bg-accent-soft" />
            <div className="h-2 w-full rounded bg-surface-muted" />
            <div className="flex gap-1.5 pt-0.5">
              <span className="h-4 w-12 rounded bg-accent" />
              <span className="h-4 w-12 rounded border border-border-subtle bg-surface-muted" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
