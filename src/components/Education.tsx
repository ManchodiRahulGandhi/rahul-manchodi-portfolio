import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CERTIFICATIONS, EDUCATION } from "@/constants/portfolio";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-12 sm:py-16">
      <div className="section-container">
        <Reveal delayMs={120}>
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
              Education &amp; Credentials
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Academic Background &amp; Training
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-5">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.id} delayMs={160 + idx * 120}>
              <article className="card-surface card-surface-hover flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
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
            </Reveal>
          ))}
        </div>

        {/* Certifications & Training */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={200 + idx * 120}>
              <article className="card-surface card-surface-hover flex h-full items-start gap-4 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                <Award className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-ink-primary">
                    {cert.title}
                  </h3>
                  <span className="rounded-full border border-border-subtle bg-surface-muted px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
                    {cert.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-semibold text-accent-ink">
                  {cert.issuer}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {cert.summary}
                </p>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
