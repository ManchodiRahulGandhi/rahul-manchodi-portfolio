"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { CONTACT_SECTION, PROFILE } from "@/constants/portfolio";

export default function Contact() {
  const [copiedField, setCopiedField] = useState<
    "email" | "phone" | "message" | null
  >(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyValue = async (
    value: string,
    field: "email" | "phone" | "message"
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleCopyMessage = () => {
    const formatted = `To: ${PROFILE.email}\nFrom: ${name.trim() || "Visitor"}${
      email.trim() ? ` (${email.trim()})` : ""
    }\n\n${message.trim() || "Hi Rahul, I'd like to connect regarding an opportunity."}`;
    void copyValue(formatted, "message");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi ${PROFILE.name},\n\n${message.trim()}\n\nBest regards,\n${name.trim()}${
        email.trim() ? `\nEmail: ${email.trim()}` : ""
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-20 py-12 sm:py-16">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-6">
            <Reveal delayMs={120}>
              <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
                {CONTACT_SECTION.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                {CONTACT_SECTION.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {CONTACT_SECTION.description}
              </p>
            </Reveal>

            {/* Direct Contact Cards */}
            <div className="mt-7 space-y-3">
              {/* Email */}
              <Reveal delayMs={200}>
                <div className="card-surface flex items-center justify-between gap-3 p-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-ink-muted">Email</p>
                    <p className="truncate text-sm font-semibold text-ink-primary">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, "email")}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border-subtle px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink-primary"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                </div>
              </Reveal>

              {/* Phone */}
              <Reveal delayMs={290}>
                <div className="card-surface flex items-center justify-between gap-3 p-4">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-ink-muted">Phone</p>
                    <p className="truncate text-sm font-semibold text-ink-primary">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, "phone")}
                  aria-label="Copy phone number"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border-subtle px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink-primary"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                </div>
              </Reveal>

              {/* Location */}
              <Reveal delayMs={380}>
                <div className="card-surface flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Location</p>
                    <p className="text-sm font-semibold text-ink-primary">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Social + Resume Buttons */}
            <Reveal delayMs={460}>
              <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-xs font-semibold text-ink-primary hover:border-border-hover hover:bg-surface-muted"
              >
                <Linkedin className="h-4 w-4 text-accent-ink" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-xs font-semibold text-ink-primary hover:border-border-hover hover:bg-surface-muted"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-contrast hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" />
                <span>{CONTACT_SECTION.ctaSecondaryLabel}</span>
              </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Quick Message Composer */}
          <div className="lg:col-span-6">
            <Reveal delayMs={220}>
              <form onSubmit={handleSubmit} className="card-surface p-6 sm:p-7">
              <h3 className="text-lg font-bold text-ink-primary">
                Send a Quick Message
              </h3>
              <p className="mt-1 text-xs text-ink-muted">
                Opens your default email client pre-filled to {PROFILE.email}.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-ink-secondary"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Recruiter / Hiring Manager"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-muted px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-ink-secondary"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-muted px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-ink-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or opportunity..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-border-subtle bg-surface-muted px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:bg-surface focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast shadow-sm transition-colors hover:bg-accent-hover"
                  >
                    <Send className="h-4 w-4" />
                    <span>{CONTACT_SECTION.ctaPrimaryLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface-muted px-4 py-3 text-xs font-semibold text-ink-primary transition-colors hover:border-border-hover"
                  >
                    {copiedField === "message" ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
