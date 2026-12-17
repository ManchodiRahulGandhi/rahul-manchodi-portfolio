import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ProjectExternalLinks from "@/components/ProjectExternalLinks";
import ProjectVisualPreview from "@/components/ProjectVisualPreview";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/constants/portfolio";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((item) => item.id === id);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const currentIndex = PROJECTS.findIndex((item) => item.id === id);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : undefined;

  if (!project) {
    notFound();
  }

  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : undefined;

  return (
    <>
      <PageHeader
        eyebrow={`${project.category} Case Study · ${project.platform}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="py-12 sm:py-16">
        <div className="section-container space-y-8">
          {/* Overview Banner */}
          <Reveal delayMs={140}>
            <div className="card-surface grid gap-6 p-6 lg:grid-cols-12 lg:items-center lg:p-8">
            <div className="lg:col-span-5">
              <ProjectVisualPreview
                type={project.visualType}
                heightClass="h-44"
              />
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-accent-border bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink">
                  <Sparkles className="h-3.5 w-3.5" />
                  {project.impactBadge}
                </span>
                <span className="rounded-full border border-border-subtle bg-surface-muted px-3 py-1 text-xs font-semibold text-ink-secondary">
                  {project.subtitle}
                </span>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Tech Stack
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border-subtle bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-1">
                <ProjectExternalLinks
                  links={project.links}
                  ndaLabel="Source & demo links withheld under Client NDA"
                />
              </div>
            </div>
            </div>
          </Reveal>

          {/* Engineering Deep Dive */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <Reveal delayMs={180}>
                <article className="card-surface p-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-accent-ink">
                    Engineering Challenge
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {project.caseStudy.challenge}
                  </p>
                </article>
              </Reveal>

              <Reveal delayMs={280}>
                <article className="card-surface p-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-accent-ink">
                    Architecture &amp; Key Decisions
                  </h2>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink-secondary">
                    {project.caseStudy.architecture.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <Reveal delayMs={220}>
                <article className="card-surface p-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-accent-ink">
                    Key Deliverables
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>

              <Reveal delayMs={320}>
                <article className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6">
                  <h2 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Production Outcome
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-primary">
                    {project.caseStudy.outcome}
                  </p>
                </article>
              </Reveal>
            </div>
          </div>

          {/* Prev / Next Route Navigation */}
          <Reveal delayMs={180}>
            <div className="flex flex-col justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.id}`}
                className="card-surface card-surface-hover inline-flex items-center gap-3 px-4 py-3 text-left"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-accent-ink" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Previous Project
                  </p>
                  <p className="text-sm font-bold text-ink-primary">
                    {prevProject.title}
                  </p>
                </div>
              </Link>
            ) : (
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All Projects</span>
              </Link>
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="card-surface card-surface-hover inline-flex items-center justify-end gap-3 px-4 py-3 text-right"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Next Project
                  </p>
                  <p className="text-sm font-bold text-ink-primary">
                    {nextProject.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent-ink" />
              </Link>
            )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
