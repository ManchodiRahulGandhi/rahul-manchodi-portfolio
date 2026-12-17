import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle pt-10 pb-10 sm:pt-12 sm:pb-12">
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 -z-20 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hero-glow-from), var(--hero-glow-to))",
        }}
        className="animate-hero-glow pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-64 max-w-4xl rounded-full blur-3xl"
      />

      <div className="section-container">
        <nav
          aria-label="Breadcrumb"
          style={{ animationDelay: "80ms" }}
          className="animate-home-up mb-4"
        >
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="font-medium transition-colors hover:text-accent-ink"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-ink-primary">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p
          style={{ animationDelay: "160ms" }}
          className="animate-home-up text-xs font-bold uppercase tracking-widest text-accent-ink"
        >
          {eyebrow}
        </p>
        <h1
          style={{ animationDelay: "240ms" }}
          className="animate-home-up mt-2 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl"
        >
          {title}
        </h1>
        <p
          style={{ animationDelay: "320ms" }}
          className="animate-home-up mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base"
        >
          {description}
        </p>
      </div>
    </section>
  );
}
