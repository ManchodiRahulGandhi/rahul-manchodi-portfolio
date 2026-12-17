/**
 * ============================================================================
 * CENTRALIZED THEME CONSTANTS
 * ============================================================================
 * Add, edit, or reorder themes here. The Theme Switcher menu in the navbar
 * reads directly from `THEMES` and applies all color tokens automatically.
 */

export interface ThemeColors {
  bgPage: string;
  bgSurface: string;
  bgSurfaceMuted: string;
  bgNav: string;
  borderSubtle: string;
  borderHover: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  accentSoftBorder: string;
  accentText: string;
  accentContrast: string;
  heroGlowFrom: string;
  heroGlowTo: string;
}

export interface PortfolioTheme {
  id: string;
  name: string;
  mode: "light" | "dark";
  description: string;
  preview: [string, string, string]; // [page, surface, accent] swatches
  colors: ThemeColors;
}

export const THEME_STORAGE_KEY = "portfolio-theme-id";
export const THEME_TOKENS_STORAGE_KEY = "portfolio-theme-tokens";
export const DEFAULT_THEME_ID = "crimson-nitro";

export const THEMES: PortfolioTheme[] = [
  {
    id: "midnight-dark",
    name: "Midnight Dark",
    mode: "dark",
    description: "Deep navy with electric sky blue",
    preview: ["#020617", "#0f172a", "#3b82f6"],
    colors: {
      bgPage: "#020617",
      bgSurface: "#0f172a",
      bgSurfaceMuted: "#1e293b",
      bgNav: "rgba(2, 6, 23, 0.88)",
      borderSubtle: "#1e293b",
      borderHover: "#3b82f6",
      textPrimary: "#f8fafc",
      textSecondary: "#cbd5e1",
      textMuted: "#94a3b8",
      accent: "#2563eb",
      accentHover: "#3b82f6",
      accentSoft: "rgba(37, 99, 235, 0.16)",
      accentSoftBorder: "rgba(59, 130, 246, 0.35)",
      accentText: "#60a5fa",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(37, 99, 235, 0.24)",
      heroGlowTo: "rgba(14, 165, 233, 0.16)",
    },
  },
  {
    id: "lavender-noir",
    name: "Lavender Noir",
    mode: "dark",
    description: "Sleek obsidian with soft purple & lilac",
    preview: ["#0b0a18", "#16142c", "#a78bfa"],
    colors: {
      bgPage: "#0b0a18",
      bgSurface: "#15132b",
      bgSurfaceMuted: "#221f42",
      bgNav: "rgba(11, 10, 24, 0.88)",
      borderSubtle: "#2c2854",
      borderHover: "#a78bfa",
      textPrimary: "#f5f3ff",
      textSecondary: "#ddd6fe",
      textMuted: "#a59ec9",
      accent: "#7c3aed",
      accentHover: "#8b5cf6",
      accentSoft: "rgba(167, 139, 250, 0.17)",
      accentSoftBorder: "rgba(167, 139, 250, 0.38)",
      accentText: "#c4b5fd",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(167, 139, 250, 0.26)",
      heroGlowTo: "rgba(244, 114, 182, 0.16)",
    },
  },
  {
    id: "cyber-slate",
    name: "Cyber Cyan",
    mode: "dark",
    description: "Modern graphite with crisp neon cyan",
    preview: ["#090e13", "#111922", "#06b6d4"],
    colors: {
      bgPage: "#090e13",
      bgSurface: "#111922",
      bgSurfaceMuted: "#1a2634",
      bgNav: "rgba(9, 14, 19, 0.88)",
      borderSubtle: "#203040",
      borderHover: "#22d3ee",
      textPrimary: "#ecfeff",
      textSecondary: "#cffafe",
      textMuted: "#8aa7b8",
      accent: "#0891b2",
      accentHover: "#06b6d4",
      accentSoft: "rgba(34, 211, 238, 0.15)",
      accentSoftBorder: "rgba(34, 211, 238, 0.35)",
      accentText: "#67e8f9",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(6, 182, 212, 0.24)",
      heroGlowTo: "rgba(99, 102, 241, 0.16)",
    },
  },
  {
    id: "crimson-nitro",
    name: "Crimson Nitro",
    mode: "dark",
    description: "Deep midnight navy with fiery crimson & indigo glow",
    preview: ["#131727", "#1c2135", "#e0342b"],
    colors: {
      bgPage: "#131727",
      bgSurface: "#1c2135",
      bgSurfaceMuted: "#252b42",
      bgNav: "rgba(19, 23, 39, 0.9)",
      borderSubtle: "#2b324b",
      borderHover: "#e0342b",
      textPrimary: "#f8fafc",
      textSecondary: "#cbd5e1",
      textMuted: "#8e98b3",
      accent: "#dc2e25",
      accentHover: "#ef4444",
      accentSoft: "rgba(224, 52, 43, 0.16)",
      accentSoftBorder: "rgba(239, 68, 68, 0.4)",
      accentText: "#f87171",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(224, 52, 43, 0.28)",
      heroGlowTo: "rgba(99, 102, 241, 0.2)",
    },
  },
  {
    id: "obsidian-mono",
    name: "Obsidian Mono",
    mode: "dark",
    description: "Pitch black and metallic gray with rare red highlights",
    preview: ["#050506", "#18181b", "#dc2626"],
    colors: {
      bgPage: "#050506",
      bgSurface: "#111113",
      bgSurfaceMuted: "#1b1b1f",
      bgNav: "rgba(5, 5, 6, 0.92)",
      borderSubtle: "#27272a",
      borderHover: "#e4e4e7",
      textPrimary: "#fafafa",
      textSecondary: "#d4d4d8",
      textMuted: "#8b8b95",
      accent: "#dc2626",
      accentHover: "#ef4444",
      accentSoft: "rgba(244, 244, 245, 0.1)",
      accentSoftBorder: "rgba(244, 244, 245, 0.24)",
      accentText: "#ef4444",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(255, 255, 255, 0.13)",
      heroGlowTo: "rgba(220, 38, 38, 0.08)",
    },
  },
  {
    id: "lilac-mist",
    name: "Lilac Mist",
    mode: "light",
    description: "Airy light purple with modern violet",
    preview: ["#f7f3ff", "#ffffff", "#8b5cf6"],
    colors: {
      bgPage: "#f7f3ff",
      bgSurface: "#ffffff",
      bgSurfaceMuted: "#ede4ff",
      bgNav: "rgba(247, 243, 255, 0.9)",
      borderSubtle: "#ddd6fe",
      borderHover: "#a78bfa",
      textPrimary: "#1d1333",
      textSecondary: "#4c3b70",
      textMuted: "#746299",
      accent: "#7c3aed",
      accentHover: "#6d28d9",
      accentSoft: "#f3e8ff",
      accentSoftBorder: "#c4b5fd",
      accentText: "#6d28d9",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(167, 139, 250, 0.24)",
      heroGlowTo: "rgba(244, 114, 182, 0.18)",
    },
  },
];

export const CSS_VAR_MAP: Record<keyof ThemeColors, string> = {
  bgPage: "--bg-page",
  bgSurface: "--bg-surface",
  bgSurfaceMuted: "--bg-surface-muted",
  bgNav: "--bg-nav",
  borderSubtle: "--border-subtle",
  borderHover: "--border-hover",
  textPrimary: "--text-primary",
  textSecondary: "--text-secondary",
  textMuted: "--text-muted",
  accent: "--accent",
  accentHover: "--accent-hover",
  accentSoft: "--accent-soft",
  accentSoftBorder: "--accent-soft-border",
  accentText: "--accent-text",
  accentContrast: "--accent-contrast",
  heroGlowFrom: "--hero-glow-from",
  heroGlowTo: "--hero-glow-to",
};

export function getThemeById(id: string | null | undefined): PortfolioTheme {
  return (
    THEMES.find((theme) => theme.id === id) ??
    THEMES.find((theme) => theme.id === DEFAULT_THEME_ID) ??
    THEMES[0]
  );
}

export function applyTheme(theme: PortfolioTheme): void {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme.id);
  root.classList.toggle("dark", theme.mode === "dark");

  (Object.keys(CSS_VAR_MAP) as Array<keyof ThemeColors>).forEach((key) => {
    root.style.setProperty(CSS_VAR_MAP[key], theme.colors[key]);
  });

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    localStorage.setItem(
      THEME_TOKENS_STORAGE_KEY,
      JSON.stringify({ mode: theme.mode, colors: theme.colors })
    );
  } catch {
    // Ignore storage errors in restricted environments
  }
}
