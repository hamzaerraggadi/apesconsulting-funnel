'use client';

import Image from "next/image";
import { SITE } from "@/lib/site";
import { useLanguage } from "../language";
import { LanguageToggle } from "./LanguageToggle";
import { StepBar } from "./StepBar";

/** Logo only — no menu, no links out of the funnel (client brief). */
export const FunnelHeader = ({ step }: { step: 1 | 2 }) => {
  const { t } = useLanguage();
  return (
    <header className="relative px-[18px] pt-4 pb-1.5 text-center">
      <Image
        src={SITE.logo}
        alt={SITE.name}
        width={747}
        height={289}
        priority
        className="mx-auto h-[34px] w-auto sm:h-[40px]"
      />
      <p className="mt-1 text-xs font-medium text-muted">{t.tagline}</p>
      <LanguageToggle step={step} className="absolute top-3 end-2.5 sm:top-4 sm:end-4" />
      <StepBar step={step} />
    </header>
  );
};
