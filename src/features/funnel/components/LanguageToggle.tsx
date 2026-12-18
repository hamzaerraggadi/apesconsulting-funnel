'use client';

import { LANGUAGES } from "@/lib/lead";
import { funnelPath, switchLanguage, useLanguage } from "../language";

/**
 * FR | AR switch, top right on both steps. Links to the same step in the
 * other language (/ <-> /ar, /video <-> /ar/video), keeping the query string.
 */
export const LanguageToggle = ({ step, className = "" }: { step: 1 | 2; className?: string }) => {
  const { lang } = useLanguage();
  return (
    <div
      role="group"
      aria-label="Langue / اللغة"
      dir="ltr"
      className={`flex overflow-hidden rounded-full border-[1.5px] border-field bg-white ${className}`}
    >
      {LANGUAGES.map((l) => (
        <a
          key={l}
          href={funnelPath(l, step)}
          hrefLang={l}
          lang={l}
          aria-current={lang === l ? "page" : undefined}
          onClick={(e) => {
            e.preventDefault();
            if (l !== lang) switchLanguage(l, step);
          }}
          className={`cursor-pointer px-2.5 py-[5px] text-[13px] font-bold sm:px-3 sm:py-1.5 ${
            lang === l ? "bg-navy text-white" : "bg-white text-muted"
          }`}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
};
