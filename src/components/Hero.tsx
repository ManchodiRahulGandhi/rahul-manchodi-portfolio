"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { HIGHLIGHTS, PROFILE } from "@/constants/portfolio";

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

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
    <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
      {/* Subtle theme-reactive glow */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--hero-glow-from), var(--hero-glow-to))",
        }}
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-96 max-w-4xl rounded-full blur-3xl"
      />

      <div className="section-container">
        <div className="max-w-3xl">
          {/* Availability + Location */}
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            {PROFILE.isAvailable && (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {PROFILE.availabilityText}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-ink-secondary">
              <MapPin className="h-3.5 w-3.5 text-accent-ink" />
              {PROFILE.location}
            </span>
          </div>

          {/* Name & Headline */}
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-ink">
            Hi, I&apos;m {PROFILE.name}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-5xl sm:leading-[1.12]">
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
          <p className="mt-6 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {PROFILE.summary}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast shadow-sm transition-all hover:bg-accent-hover"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-3 text-sm font-semibold text-ink-primary shadow-xs transition-colors hover:border-border-hover hover:bg-surface-muted"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink-primary"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social & Quick Email Copy */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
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
