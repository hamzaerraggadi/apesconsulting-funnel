'use client';

import { createContext, useContext } from "react";
import type { Language } from "@/lib/lead";
import { COPY } from "./content";
import { writeItem } from "./storage";

/*
 * The URL decides the language: / and /video are French, /ar and /ar/video
 * Arabic (each server-rendered in its language). The choice is also kept in
 * localStorage (brief), under the mockups' key.
 */

export const LANG_KEY = "apes_lang";

const PATHS: Record<Language, Record<1 | 2, string>> = {
  fr: { 1: "/", 2: "/video" },
  ar: { 1: "/ar", 2: "/ar/video" },
};

/** URL of a step in a language. */
export const funnelPath = (lang: Language, step: 1 | 2) => PATHS[lang][step];

export const LanguageContext = createContext<Language>("fr");

export function rememberLanguage(lang: Language) {
  writeItem("local", LANG_KEY, lang);
}

/** FR | AR: same step in the other language, query string (utm_*, fbclid) kept. */
export function switchLanguage(lang: Language, step: 1 | 2) {
  rememberLanguage(lang);
  // Full load on purpose: each language has its own server-rendered <html>.
  window.location.assign(funnelPath(lang, step) + window.location.search);
}

/** Current UI language and its copy. */
export function useLanguage() {
  const lang = useContext(LanguageContext);
  return { lang, t: COPY[lang] };
}
