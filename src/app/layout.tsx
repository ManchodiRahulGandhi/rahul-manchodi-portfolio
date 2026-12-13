import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { PROFILE, SITE_CONFIG, getSiteUrl } from "@/constants/portfolio";
import {
  CSS_VAR_MAP,
  THEME_STORAGE_KEY,
  THEME_TOKENS_STORAGE_KEY,
} from "@/constants/themes";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${PROFILE.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [...SITE_CONFIG.keywords],
  authors: [{ name: PROFILE.fullName, url: PROFILE.socials.github }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: `${PROFILE.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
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
        root.setAttribute('data-theme', 'cyber-slate');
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
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
