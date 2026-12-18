'use client';

import { SITE } from "@/lib/site";
import { useLanguage } from "../language";
import type { Copy } from "../content";

/** A form / booking error in the visitor's language, with the phone as a way out. */
export const ErrorNote = ({ code }: { code: keyof Copy["errors"] }) => {
  const { t } = useLanguage();
  return (
    <p role="alert" className="mt-3 text-center text-[13.5px] text-[#d9534f]">
      {t.errors[code]}
      {code === "delivery" && (
        <>
          {" "}
          <a href={SITE.phone.tel} dir="ltr" className="font-semibold whitespace-nowrap underline">
            {SITE.phone.display}
          </a>
          .
        </>
      )}
    </p>
  );
};
