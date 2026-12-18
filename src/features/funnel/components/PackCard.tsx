'use client';

import { useId, useState } from "react";
import { buttonClasses } from "@/core/components/Button";
import { PACKS_COPY, type Pack } from "../content";

/** One pack. « En savoir plus » opens its details inside the card (accordion). */
export const PackCard = ({ pack }: { pack: Pack }) => {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <div
      className={`card relative flex flex-col p-5 text-center ${
        pack.recommended ? "border-2! border-blue!" : ""
      }`}
    >
      {pack.recommended && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue px-3 py-1 text-xs font-bold text-white">
          {PACKS_COPY.recommended}
        </span>
      )}
      <h3 className="font-display text-[22px] font-bold text-heading">{pack.name}</h3>
      <div className="mt-0.5 mb-3 text-sm text-muted">{pack.forWho}</div>
      <div className="font-display text-[38px] leading-none font-extrabold text-navy">
        {pack.ttc} <small className="text-[17px]">TTC</small>
      </div>
      <div className="mt-1 text-[13px] text-muted">{pack.ht}</div>
      <div className="mt-2.5 mb-4 text-sm text-body">{pack.delay}</div>

      <ul id={detailsId} hidden={!open} className="mb-3.5 text-start text-sm">
        {pack.details.map((row) => (
          <li key={row.label} className="flex justify-between gap-2.5 border-t border-[#eef1f5] py-2">
            <span>{row.label}</span>
            <b className="text-end">{row.value}</b>
          </li>
        ))}
        <li className="mt-1.5 rounded-lg bg-[#f4f6f9] px-2.5 py-[9px] text-[13px] text-body">
          {PACKS_COPY.included}
        </li>
      </ul>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen((o) => !o)}
        className={buttonClasses(pack.recommended ? "blue" : "outline", "mt-auto w-full rounded-[10px] p-3")}
      >
        {open ? PACKS_COPY.less : PACKS_COPY.more}
      </button>
    </div>
  );
};
