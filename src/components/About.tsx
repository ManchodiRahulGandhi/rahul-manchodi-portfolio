import Image from "next/image";
import { Code2, Gauge, MapPin, Smartphone } from "lucide-react";
import Reveal from "@/components/Reveal";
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
    <section id="about" className="scroll-mt-20 py-12 sm:py-16">
      <div className="section-container">
        <Reveal delayMs={120}>
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
              Background &amp; Focus
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Engineering reliable user experiences across Mobile &amp; Web
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Bio + Focus Pillars */}
          <div className="space-y-8 lg:col-span-7">
            <Reveal delayMs={180}>
              <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4">
              {FOCUS_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICON_MAP[pillar.icon];
                return (
                  <Reveal key={pillar.title} delayMs={220 + idx * 110}>
                    <div className="card-surface card-surface-hover flex items-start gap-4 p-4">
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
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right: Profile Portrait Card */}
          <div className="lg:col-span-5">
            <Reveal delayMs={220}>
              <div className="card-surface overflow-hidden p-4 shadow-md">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-muted">
                <Image
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.fullName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 px-1">
                <div>
                  <p className="text-base font-bold text-ink-primary">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-xs font-medium text-accent-ink">
                    {PROFILE.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
                  <MapPin className="h-3 w-3 text-accent-ink" />
                  {PROFILE.location}
                </span>
              </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
