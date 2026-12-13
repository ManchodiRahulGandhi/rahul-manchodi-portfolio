import { Database, Globe, Layers, Smartphone, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, type SkillIconKey } from "@/constants/portfolio";

const ICON_MAP: Record<SkillIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  database: Database,
  wrench: Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-border-subtle py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
            Technical Skills
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Technologies &amp; Tools I Work With
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <div
                key={category.id}
                className="card-surface card-surface-hover flex flex-col p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-ink-primary">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  {category.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 pt-1">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border-subtle bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
