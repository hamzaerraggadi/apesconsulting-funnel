import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

// Display face for headings, buttons and step numbers.
const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const title = "Créez votre société au Maroc | APES Consulting";
const description =
  "Laissez vos coordonnées et recevez un appel gratuit avec un expert APES. Création d'entreprise au Maroc, de A à Z.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: SITE.name,
    locale: "fr_MA",
    type: "website",
    images: [{ url: SITE.vsl.poster, width: 1280, height: 720, alt: SITE.name }],
  },
};

export const viewport: Viewport = {
  themeColor: "#163A5C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${jakarta.variable} ${sora.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
