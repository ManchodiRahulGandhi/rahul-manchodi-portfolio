import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/constants/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-border-subtle py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
            Education
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Academic Background
          </h2>
        </div>

        <div className="grid gap-5">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="card-surface card-surface-hover flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-ink">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ink-primary sm:text-lg">
                    {edu.degree} — {edu.field}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink-secondary">
                    {edu.institution}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                    <MapPin className="h-3.5 w-3.5" />
                    {edu.location}
                  </p>
                </div>
              </div>

              <div className="inline-flex self-start items-center gap-1.5 rounded-full border border-border-subtle bg-surface-muted px-3.5 py-1.5 text-xs font-semibold text-ink-secondary sm:self-center">
                <Calendar className="h-3.5 w-3.5 text-accent-ink" />
                <span>{edu.period}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
