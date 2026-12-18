'use client';

import { SITE } from "@/lib/site";
import { useLanguage } from "../language";

/** Replaces step 2 once « Réserver mon rendez-vous gratuit » has gone through. */
export const Confirmation = () => {
  const { t } = useLanguage();
  return (
    <section className="mx-auto max-w-[620px] animate-up text-center">
      <div className="mx-auto mt-2.5 mb-1 flex size-[68px] items-center justify-center rounded-full bg-[#e3f6ea] text-4xl font-extrabold text-green">
        ✓
      </div>
      <h1 className="mt-3.5 mb-4 font-display text-[28px] leading-[1.1] font-extrabold text-balance text-heading sm:text-[36px] rtl:text-[25px] rtl:leading-[1.35] sm:rtl:text-[32px]">
        {t.doneTitle}
      </h1>
      <div className="card p-5 text-sm text-muted">
        <p className="mb-2.5 text-[15.5px] text-foreground sm:text-[17px]">{t.doneText}</p>
        <p className="mb-2">{t.doneAfterHours}</p>
        <p className="mb-2">{t.donePrepare}</p>
        <p>
          {t.hours}
          <br />
          <a href={SITE.phone.tel} dir="ltr" className="font-semibold text-blue">
            {SITE.phone.display}
          </a>
        </p>
      </div>
    </section>
  );
};
