"use client";

import { useState } from "react";
import {
  ExternalLink,
  Github,
  Globe,
  Play,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/constants/portfolio";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-border-subtle py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
              Featured Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Production Projects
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

        <div className="grid gap-6 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isMobile = project.category === "Mobile";
            const hasLinks =
              project.links?.live ||
              project.links?.github ||
              project.links?.playStore;

            return (
              <article
                key={project.id}
                className="card-surface card-surface-hover flex flex-col justify-between p-6"
              >
                <div>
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
                    {project.title}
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

                {/* Footer: Tech Stack + Optional Links */}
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

                  {hasLinks && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.links?.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-contrast hover:bg-accent-hover"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.links?.playStore && (
                        <a
                          href={project.links.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                        >
                          <Play className="h-3.5 w-3.5" />
                          <span>Play Store</span>
                        </a>
                      )}
                      {project.links?.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-3 py-1.5 text-xs font-semibold text-ink-secondary hover:bg-surface-muted hover:text-ink-primary"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
