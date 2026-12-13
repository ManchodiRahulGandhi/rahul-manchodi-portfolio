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
    id: "rose-velvet",
    name: "Rose Velvet",
    mode: "dark",
    description: "Modern dark plum with light pink glow",
    preview: ["#120912", "#1e1120", "#f472b6"],
    colors: {
      bgPage: "#120912",
      bgSurface: "#1c101e",
      bgSurfaceMuted: "#2b192e",
      bgNav: "rgba(18, 9, 18, 0.88)",
      borderSubtle: "#331e38",
      borderHover: "#f472b6",
      textPrimary: "#fdf2f8",
      textSecondary: "#f5d0e6",
      textMuted: "#c09ab3",
      accent: "#db2777",
      accentHover: "#ec4899",
      accentSoft: "rgba(244, 114, 182, 0.16)",
      accentSoftBorder: "rgba(244, 114, 182, 0.38)",
      accentText: "#f9a8d4",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(244, 114, 182, 0.26)",
      heroGlowTo: "rgba(192, 132, 252, 0.18)",
    },
  },
  {
    id: "peach-dusk",
    name: "Peach Dusk",
    mode: "dark",
    description: "Warm charcoal with soft peach & coral",
    preview: ["#140d0c", "#211614", "#fb923c"],
    colors: {
      bgPage: "#140d0c",
      bgSurface: "#211614",
      bgSurfaceMuted: "#31201d",
      bgNav: "rgba(20, 13, 12, 0.88)",
      borderSubtle: "#3b2622",
      borderHover: "#fb923c",
      textPrimary: "#fff7ed",
      textSecondary: "#fed7aa",
      textMuted: "#c8a395",
      accent: "#ea580c",
      accentHover: "#f97316",
      accentSoft: "rgba(251, 146, 60, 0.16)",
      accentSoftBorder: "rgba(253, 186, 116, 0.36)",
      accentText: "#fdba74",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(251, 146, 60, 0.25)",
      heroGlowTo: "rgba(251, 113, 133, 0.18)",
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
    id: "cinema-amber",
    name: "Cinema Amber",
    mode: "dark",
    description: "Theater obsidian with Hollywood amber & teal grade",
    preview: ["#0a0908", "#141210", "#f59e0b"],
    colors: {
      bgPage: "#0a0908",
      bgSurface: "#141210",
      bgSurfaceMuted: "#201c18",
      bgNav: "rgba(10, 9, 8, 0.9)",
      borderSubtle: "#2a241e",
      borderHover: "#f59e0b",
      textPrimary: "#faf7f2",
      textSecondary: "#e7dfd3",
      textMuted: "#a89b8c",
      accent: "#d97706",
      accentHover: "#f59e0b",
      accentSoft: "rgba(245, 158, 11, 0.16)",
      accentSoftBorder: "rgba(251, 191, 36, 0.38)",
      accentText: "#fbbf24",
      accentContrast: "#0a0908",
      heroGlowFrom: "rgba(245, 158, 11, 0.24)",
      heroGlowTo: "rgba(20, 184, 166, 0.15)",
    },
  },
  {
    id: "blush-pink",
    name: "Blush Pink",
    mode: "light",
    description: "Soft light pink canvas with modern rose",
    preview: ["#fff5f8", "#ffffff", "#f43f5e"],
    colors: {
      bgPage: "#fff5f8",
      bgSurface: "#ffffff",
      bgSurfaceMuted: "#ffe4ec",
      bgNav: "rgba(255, 245, 248, 0.9)",
      borderSubtle: "#fbcfe8",
      borderHover: "#f472b6",
      textPrimary: "#2a1220",
      textSecondary: "#61364c",
      textMuted: "#8c5b74",
      accent: "#e11d48",
      accentHover: "#be123c",
      accentSoft: "#ffe4ec",
      accentSoftBorder: "#f9a8d4",
      accentText: "#be185d",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(244, 114, 182, 0.24)",
      heroGlowTo: "rgba(251, 146, 60, 0.16)",
    },
  },
  {
    id: "peach-cream",
    name: "Peach Cream",
    mode: "light",
    description: "Modern pastel peach with warm coral",
    preview: ["#fff6f0", "#ffffff", "#fb923c"],
    colors: {
      bgPage: "#fff6f0",
      bgSurface: "#ffffff",
      bgSurfaceMuted: "#ffeadc",
      bgNav: "rgba(255, 246, 240, 0.9)",
      borderSubtle: "#fed7be",
      borderHover: "#fb923c",
      textPrimary: "#291811",
      textSecondary: "#5e3e31",
      textMuted: "#8c6656",
      accent: "#ea580c",
      accentHover: "#c2410c",
      accentSoft: "#ffedd5",
      accentSoftBorder: "#fdba74",
      accentText: "#c2410c",
      accentContrast: "#ffffff",
      heroGlowFrom: "rgba(251, 146, 60, 0.24)",
      heroGlowTo: "rgba(244, 114, 182, 0.18)",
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
