import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/portfolio";
import {
  CSS_VAR_MAP,
  THEME_STORAGE_KEY,
  THEME_TOKENS_STORAGE_KEY,
} from "@/constants/themes";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
};

const themeInitScript = `
  (function() {
    try {
      var id = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
      var raw = localStorage.getItem(${JSON.stringify(THEME_TOKENS_STORAGE_KEY)});
      var map = ${JSON.stringify(CSS_VAR_MAP)};
      var root = document.documentElement;
      if (id && raw) {
        var parsed = JSON.parse(raw);
        root.setAttribute('data-theme', id);
        root.classList.toggle('dark', parsed.mode === 'dark');
        if (parsed.colors) {
          Object.keys(map).forEach(function(k) {
            if (parsed.colors[k]) root.style.setProperty(map[k], parsed.colors[k]);
          });
        }
      } else {
        root.setAttribute('data-theme', 'midnight-dark');
        root.classList.add('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
