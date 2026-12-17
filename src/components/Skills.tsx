"use client";

import { useState } from "react";
import { Database, Globe, Layers, Smartphone, Wrench } from "lucide-react";
import { SkillIcon } from "@/components/SkillIcon";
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

  const visibleCategories =
    selectedCategoryId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategoryId);

  return (
    <section id="skills" className="scroll-mt-20 py-12 sm:py-16">
      <div className="section-container">
        <div
          style={{ animationDelay: "160ms" }}
          className="animate-home-up mb-8"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
            Technical Skills
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            Technologies &amp; Tools I Work With
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div
          style={{ animationDelay: "240ms" }}
          className="animate-home-up mb-7 flex flex-wrap gap-2"
        >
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
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];

            return (
              <div
                key={`${selectedCategoryId}-${category.id}`}
                style={{ animationDelay: `${260 + (idx % 3) * 100}ms` }}
                className="animate-home-up"
              >
                <div className="card-surface card-surface-hover flex h-full flex-col p-6">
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
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors"
                    >
                      <SkillIcon skill={skill} className="h-4 w-4 shrink-0" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
