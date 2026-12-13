"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/constants/portfolio";
import ThemeSwitcher from "@/components/ThemeSwitcher";

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <header
      style={{ backgroundColor: "var(--bg-nav)" }}
      className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-200 ${
        scrolled ? "border-b border-border-subtle shadow-xs" : ""
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <div aria-hidden="true" className="h-0.5 w-full bg-transparent">
        <div
          className="h-full bg-accent transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        className="section-container flex h-16 items-center justify-between"
        aria-label="Primary Navigation"
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="relative h-9 w-9 overflow-hidden rounded-xl border border-accent-border bg-surface-muted shadow-sm transition-transform group-hover:scale-105">
            <Image
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              fill
              sizes="36px"
              className="object-cover object-top"
              priority
            />
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-bold leading-tight text-ink-primary">
              {PROFILE.name}
            </p>
            <p className="text-xs text-ink-muted">{PROFILE.role}</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent-soft text-accent-ink"
                    : "text-ink-secondary hover:bg-surface-muted hover:text-ink-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeSwitcher />

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="hidden items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-sm font-semibold text-accent-contrast shadow-xs transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-primary md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-border-subtle bg-surface px-4 py-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-accent-soft text-accent-ink"
                      : "text-ink-secondary hover:bg-surface-muted hover:text-ink-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast hover:bg-accent-hover"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
