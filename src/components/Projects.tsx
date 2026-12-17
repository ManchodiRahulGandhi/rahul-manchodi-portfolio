"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Globe, Layers, Smartphone, Sparkles } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/constants/portfolio";
import ProjectExternalLinks from "@/components/ProjectExternalLinks";
import ProjectVisualPreview from "@/components/ProjectVisualPreview";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-14 sm:py-18">
      <div className="section-container">
        <div
          style={{ animationDelay: "160ms" }}
          className="animate-home-up mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
              Project Catalog
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Select a Project for Full Architecture &amp; Case Study
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div
            className="inline-flex self-start rounded-xl border border-border-subtle bg-surface p-1 shadow-xs sm:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-accent text-accent-contrast shadow-xs"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isMobile = project.category === "Mobile";

            return (
              <div
                key={`${activeCategory}-${project.id}`}
                style={{ animationDelay: `${240 + (idx % 2) * 120}ms` }}
                className="animate-home-up"
              >
                <article className="card-surface card-surface-hover flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-5">
                    <ProjectVisualPreview type={project.visualType} />
                  </div>

                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink-secondary">
                      {isMobile ? (
                        <Smartphone className="h-3.5 w-3.5 text-accent-ink" />
                      ) : (
                        <Globe className="h-3.5 w-3.5 text-accent-ink" />
                      )}
                      {project.platform}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent-ink">
                      <Sparkles className="h-3 w-3" />
                      {project.impactBadge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-4 text-lg font-bold leading-snug text-ink-primary">
                    <Link
                      href={`/projects/${project.id}`}
                      className="transition-colors hover:text-accent-ink"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-accent-ink">
                    {project.subtitle}
                  </p>

                  {/* Summary */}
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>

                  {/* Key Highlights */}
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-ink-muted">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer: Tech Stack + Route & Store Links */}
                <div className="mt-6 border-t border-border-subtle pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent hover:text-accent-contrast"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Open Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <ProjectExternalLinks links={project.links} />
                  </div>
                </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
