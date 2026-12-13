import { Code2, Gauge, Smartphone } from "lucide-react";
import {
  FOCUS_PILLARS,
  PROFILE,
  type PillarIconKey,
} from "@/constants/portfolio";

const PILLAR_ICON_MAP: Record<PillarIconKey, typeof Smartphone> = {
  smartphone: Smartphone,
  code: Code2,
  gauge: Gauge,
};

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border-subtle py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
            About Me
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Engineering reliable user experiences across Mobile &amp; Web
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 text-base leading-relaxed text-ink-secondary lg:col-span-7">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="grid gap-4 lg:col-span-5">
            {FOCUS_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICON_MAP[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="card-surface card-surface-hover flex items-start gap-4 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
