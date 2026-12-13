"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Moon, Palette, Sun } from "lucide-react";
import {
  DEFAULT_THEME_ID,
  THEME_STORAGE_KEY,
  THEMES,
  applyTheme,
  getThemeById,
  type PortfolioTheme,
} from "@/constants/themes";

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeThemeId, setActiveThemeId] = useState<string>(DEFAULT_THEME_ID);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedId = localStorage.getItem(THEME_STORAGE_KEY);
      const initial = getThemeById(savedId);
      setActiveThemeId(initial.id);
      applyTheme(initial);
    } catch {
      const fallback = getThemeById(DEFAULT_THEME_ID);
      setActiveThemeId(fallback.id);
      applyTheme(fallback);
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (theme: PortfolioTheme) => {
    setActiveThemeId(theme.id);
    applyTheme(theme);
    setOpen(false);
  };

  const activeTheme = getThemeById(activeThemeId);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change theme (current: ${activeTheme.name})`}
        title="Switch Theme"
        className="flex h-9 items-center gap-2 rounded-xl border border-border-subtle bg-surface px-2.5 text-ink-primary shadow-xs transition-all hover:border-border-hover hover:bg-surface-muted"
      >
        <Palette className="h-4 w-4 text-accent-ink" />
        <span className="hidden text-xs font-semibold lg:inline">Theme</span>
        <span
          className="h-2.5 w-2.5 rounded-full border border-black/15"
          style={{ backgroundColor: activeTheme.colors.accent }}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Select color theme"
          className="absolute right-0 mt-2 w-72 origin-top-right rounded-2xl border border-border-subtle bg-surface p-2 shadow-xl ring-1 ring-black/5"
        >
          <div className="flex items-center justify-between border-b border-border-subtle px-2.5 pt-1 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Choose Theme
            </span>
            <span className="text-[11px] font-medium text-ink-muted">
              {THEMES.length} themes
            </span>
          </div>

          <div className="mt-1.5 max-h-[70vh] space-y-1 overflow-y-auto pr-0.5">
            {THEMES.map((theme) => {
              const isSelected = theme.id === activeThemeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(theme)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-all ${
                    isSelected
                      ? "border border-accent-border bg-accent-soft"
                      : "border border-transparent hover:bg-surface-muted"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {/* 3-color swatch preview */}
                    <span
                      className="flex h-7 w-10 shrink-0 overflow-hidden rounded-lg border border-black/15 shadow-xs"
                      aria-hidden="true"
                    >
                      <span
                        className="h-full flex-1"
                        style={{ backgroundColor: theme.preview[0] }}
                      />
                      <span
                        className="h-full flex-1"
                        style={{ backgroundColor: theme.preview[1] }}
                      />
                      <span
                        className="h-full flex-1"
                        style={{ backgroundColor: theme.preview[2] }}
                      />
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-xs font-bold text-ink-primary">
                          {theme.name}
                        </span>
                        <span className="inline-flex items-center gap-0.5 rounded bg-surface-muted px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
                          {theme.mode === "dark" ? (
                            <Moon className="h-2.5 w-2.5" />
                          ) : (
                            <Sun className="h-2.5 w-2.5" />
                          )}
                          {theme.mode}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-ink-muted">
                        {theme.description}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-accent-ink" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
