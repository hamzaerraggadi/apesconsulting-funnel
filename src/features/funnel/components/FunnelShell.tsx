'use client';

import { useEffect } from "react";
import { Footer } from "@/core/components/Footer";
import { trackPageView } from "@/lib/tracking";
import type { Language } from "@/lib/lead";
import { LanguageContext, rememberLanguage } from "../language";
import { FunnelHeader } from "./FunnelHeader";

interface FunnelShellProps {
  /** From the route: / and /video are French, /ar and /ar/video Arabic. */
  lang: Language;
  step: 1 | 2;
  children: React.ReactNode;
}

/** Page frame shared by both steps and languages: logo + FR | AR, steps, footer. */
export const FunnelShell = ({ lang, step, children }: FunnelShellProps) => {
  // Landing on a URL makes its language the stored choice (the URL wins).
  useEffect(() => {
    rememberLanguage(lang);
  }, [lang]);

  useEffect(() => {
    trackPageView();
  }, []);

  return (
    <LanguageContext value={lang}>
      <div className="flex min-h-screen flex-col">
        <FunnelHeader step={step} />
        <main className="flex-1 px-[18px]">{children}</main>
        <Footer />
      </div>
    </LanguageContext>
  );
};
