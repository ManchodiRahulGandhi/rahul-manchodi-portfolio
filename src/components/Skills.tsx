"use client";

import { useState } from "react";
import { Database, Globe, Layers, Smartphone, Sparkles, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, type SkillIconKey } from "@/constants/portfolio";

const ICON_MAP: Record<SkillIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  database: Database,
  wrench: Wrench,
};

export default function Skills() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [coreOnly, setCoreOnly] = useState(false);

  const visibleCategories =
    selectedCategoryId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategoryId);

  return (
    <section id="skills" className="scroll-mt-20 py-12 sm:py-16">
      <div className="section-container">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
              Technical Skills
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              Technologies &amp; Tools I Work With
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setCoreOnly((prev) => !prev)}
            aria-pressed={coreOnly}
            className={`inline-flex self-start items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all lg:self-auto ${
              coreOnly
                ? "border-accent-border bg-accent-soft text-accent-ink"
                : "border-border-subtle bg-surface text-ink-secondary hover:border-border-hover hover:text-ink-primary"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{coreOnly ? "Showing Daily Core Stack" : "Highlight Core Stack"}</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-7 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategoryId("all")}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
              selectedCategoryId === "all"
                ? "border-transparent bg-accent text-accent-contrast shadow-xs"
                : "border-border-subtle bg-surface text-ink-secondary hover:border-border-hover hover:text-ink-primary"
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = selectedCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "border-transparent bg-accent text-accent-contrast shadow-xs"
                    : "border-border-subtle bg-surface text-ink-secondary hover:border-border-hover hover:text-ink-primary"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = ICON_MAP[category.icon];
            const displayedSkills = coreOnly
              ? category.skills.filter((s) => category.coreSkills.includes(s))
              : category.skills;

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
                  {displayedSkills.map((skill) => {
                    const isCore = category.coreSkills.includes(skill);
                    return (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          isCore
                            ? "border-accent-border bg-accent-soft text-accent-ink"
                            : "border-border-subtle bg-surface-muted text-ink-secondary"
                        }`}
                      >
                        {isCore && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        )}
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
