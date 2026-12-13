"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { HIGHLIGHTS, PROFILE, WORKBENCH_TABS } from "@/constants/portfolio";

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTabId, setActiveTabId] = useState<"mobile" | "web" | "stack">(
    "mobile"
  );

  const activeTab =
    WORKBENCH_TABS.find((tab) => tab.id === activeTabId) ?? WORKBENCH_TABS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-18 sm:pb-24">
      {/* Subtle theme-reactive dot grid & glow */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 -z-20 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hero-glow-from), var(--hero-glow-to))",
        }}
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-96 max-w-5xl rounded-full blur-3xl"
      />

      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Core Pitch & CTAs */}
          <div className="lg:col-span-7">
            {/* Availability + Location + Notice */}
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {PROFILE.isAvailable && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  {PROFILE.availabilityText}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-accent-ink" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-ink-secondary">
                <Clock className="h-3.5 w-3.5 text-accent-ink" />
                {PROFILE.noticePeriod}
              </span>
            </div>

            {/* Name & Headline */}
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-2 border-accent-border bg-surface-muted shadow-md sm:h-16 sm:w-16">
                <Image
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-accent-ink">
                  Hi, I&apos;m {PROFILE.name}
                </p>
                <p className="text-xs font-medium text-ink-muted">
                  {PROFILE.role} · Worthit Consultancy Services
                </p>
              </div>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-5xl sm:leading-[1.1]">
              {PROFILE.headline}
            </h1>

            {/* Role pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {PROFILE.subRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-accent-border bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink"
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Summary */}
            <p className="mt-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast shadow-sm transition-all hover:bg-accent-hover"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-3 text-sm font-semibold text-ink-primary shadow-xs transition-colors hover:border-border-hover hover:bg-surface-muted"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink-primary"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social & Quick Email Copy */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-ink-secondary transition-colors hover:border-border-hover hover:text-ink-primary"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-ink-secondary transition-colors hover:border-border-hover hover:text-ink-primary"
              >
                <Linkedin className="h-4 w-4 text-accent-ink" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-ink-secondary transition-colors hover:border-border-hover hover:text-ink-primary"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Copied {PROFILE.email}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Engineering Workbench Card */}
          <div className="lg:col-span-5">
            <div className="card-surface overflow-hidden shadow-lg">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-border-subtle bg-surface-muted/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                    <Terminal className="h-3.5 w-3.5 text-accent-ink" />
                    {activeTab.fileName}
                  </span>
                </div>
                <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent-ink">
                  {activeTab.badge}
                </span>
              </div>

              {/* Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Engineering focus preview"
                className="grid grid-cols-3 gap-1 border-b border-border-subtle bg-surface p-1.5"
              >
                {WORKBENCH_TABS.map((tab) => {
                  const isActive = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-accent text-accent-contrast shadow-xs"
                          : "text-ink-secondary hover:bg-surface-muted hover:text-ink-primary"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Card Body */}
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-accent-ink">
                  {activeTab.title}
                </p>

                {/* Code Snippet */}
                <pre className="mt-3 overflow-x-auto rounded-xl border border-border-subtle bg-page/80 p-3.5 font-mono text-xs leading-relaxed text-ink-secondary">
                  <code>
                    {activeTab.codeLines.map((line, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="select-none text-ink-muted/50">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">{line}</span>
                      </div>
                    ))}
                  </code>
                </pre>

                {/* Mini Metrics Grid */}
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {activeTab.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-border-subtle bg-surface-muted/60 p-2.5 text-center"
                    >
                      <p className="text-sm font-extrabold text-accent-ink">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-ink-muted">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {HIGHLIGHTS.map((stat) => (
            <div key={stat.label} className="card-surface card-surface-hover p-5">
              <p className="text-2xl font-extrabold tracking-tight text-accent-ink sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink-primary">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
