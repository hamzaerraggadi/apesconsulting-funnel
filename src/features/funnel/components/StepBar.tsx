'use client';

import { Fragment } from "react";
import { useLanguage } from "../language";

/** « 1 Vos infos — 2 Vidéo + packs ». On phones only the current label shows. */
export const StepBar = ({ step }: { step: 1 | 2 }) => {
  const { t } = useLanguage();
  return (
    <ol className="mt-1.5 flex items-center justify-center gap-2 text-[13px] font-semibold text-muted">
      {t.steps.map((label, i) => {
        const n = i + 1;
        const done = n < step;
        const active = n === step;
        return (
          <Fragment key={n}>
            {i > 0 && <li aria-hidden className="h-0.5 w-[30px] bg-[#cfd8e3]" />}
            <li aria-current={active ? "step" : undefined} className="flex items-center">
              <span
                className={`me-[5px] inline-flex size-[22px] items-center justify-center rounded-full text-xs text-white ${
                  done ? "bg-green" : active ? "bg-blue" : "bg-[#cfd8e3]"
                }`}
              >
                {done ? "✓" : n}
              </span>
              <span className={active ? "" : "max-[700px]:hidden"}>{label}</span>
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
};
