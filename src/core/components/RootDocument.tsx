import type { Metadata, Viewport } from "next";
import { Inter, Noto_Kufi_Arabic, Urbanist } from "next/font/google";
import "@/app/globals.css";
import type { Language } from "@/lib/lead";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

// Display face for headings, prices and the logo line.
const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-urbanist",
  display: "swap",
});

// Arabic version of the funnel (/ar).
const kufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-kufi",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b2a4a",
};

/** Page metadata in the route's language. */
export function funnelMetadata(lang: Language, title: string, description: string): Metadata {
  return {
    metadataBase: new URL(SITE.url),
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: SITE.name,
      locale: lang === "ar" ? "ar_MA" : "fr_MA",
      type: "website",
      images: [{ url: SITE.vsl.poster, width: 1280, height: 720, alt: SITE.name }],
    },
  };
}

/**
 * <html> for both root layouts: (fr) serves / and /video, (ar) serves /ar and
 * /ar/video. lang/dir are right in the server HTML, so nothing flips on load.
 */
export const RootDocument = ({ lang, children }: { lang: Language; children: React.ReactNode }) => (
  <html
    lang={lang}
    dir={lang === "ar" ? "rtl" : "ltr"}
    className={`${inter.variable} ${urbanist.variable} ${kufi.variable}`}
  >
    <body className="antialiased">{children}</body>
  </html>
);
