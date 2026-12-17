import { ArrowUpRight, Briefcase, Calendar, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import { EXPERIENCES } from "@/constants/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-12 sm:py-16">
      <div className="section-container">
        <Reveal delayMs={120}>
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
              Work Experience
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Professional Journey
            </h2>
          </div>
        </Reveal>

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-4 before:hidden before:w-px before:bg-border-subtle sm:before:block">
          {EXPERIENCES.map((exp, expIdx) => (
            <div key={exp.id} className="relative sm:pl-12">
              {/* Timeline dot */}
              <div
                aria-hidden="true"
                className={`absolute top-6 left-2 hidden h-4 w-4 rounded-full border-2 sm:block ${
                  exp.isCurrent
                    ? "border-accent bg-accent ring-4 ring-accent-soft"
                    : "border-border-hover bg-surface"
                }`}
              />

              <Reveal delayMs={160 + expIdx * 140}>
                <article className="card-surface card-surface-hover p-6">
                {/* Company Header */}
                <div className="flex flex-col justify-between gap-2 border-b border-border-subtle pb-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-ink-primary">
                        {exp.company}
                      </h3>
                      {exp.isCurrent && (
                        <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-ink">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.totalPeriod}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Roles Progression */}
                <div className="mt-5 space-y-6">
                  {exp.roles.map((role, roleIdx) => (
                    <div
                      key={`${exp.id}-${role.title}`}
                      className={
                        exp.roles.length > 1
                          ? "relative pl-5 before:absolute before:top-2 before:bottom-0 before:left-1.5 before:w-px before:bg-border-subtle last:before:hidden"
                          : ""
                      }
                    >
                      {exp.roles.length > 1 && (
                        <span
                          aria-hidden="true"
                          className={`absolute top-1.5 left-0 h-3 w-3 rounded-full border-2 ${
                            roleIdx === 0 && exp.isCurrent
                              ? "border-accent bg-accent"
                              : "border-border-hover bg-surface"
                          }`}
                        />
                      )}

                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                        <div className="flex flex-wrap items-center gap-2">
                          <Briefcase className="h-4 w-4 text-accent-ink" />
                          <h4 className="text-sm font-bold text-ink-primary">
                            {role.title}
                          </h4>
                          {role.badge && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                              {role.badge === "Promoted" && (
                                <ArrowUpRight className="h-3 w-3" />
                              )}
                              {role.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-medium text-ink-muted">
                          {role.period}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-secondary">
                        {role.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
