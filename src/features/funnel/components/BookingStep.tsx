'use client';

import { buttonClasses } from "@/core/components/Button";
import { SITE } from "@/lib/site";
import { AGENDA } from "../content";

interface BookingStepProps {
  /** Called when the visitor opens the calendar. */
  onBooked: () => void;
}

export const BookingStep = ({ onBooked }: BookingStepProps) => (
  <section className="w-full max-w-[600px] animate-up text-center">
    <div className="mb-[22px] inline-flex size-[62px] items-center justify-center rounded-[18px] bg-brand shadow-[0_16px_30px_-12px_rgba(43,179,224,0.7)]">
      {/* Calendar glyph */}
      <div className="relative h-7 w-[30px] rounded-md border-[2.5px] border-white">
        <div className="absolute -top-1.5 left-[5px] h-[7px] w-[3px] rounded-sm bg-white" />
        <div className="absolute -top-1.5 right-[5px] h-[7px] w-[3px] rounded-sm bg-white" />
        <div className="absolute inset-x-0 top-[7px] h-0.5 bg-white" />
      </div>
    </div>
    <h1 className="mb-3.5 font-display text-[27px] leading-[1.12] font-extrabold tracking-[-0.02em] text-balance text-navy sm:text-[32px]">
      Réservez votre appel stratégique gratuit
    </h1>
    <p className="mx-auto mb-7 max-w-[480px] text-[16.5px] text-body">
      Choisissez le créneau qui vous arrange. Un expert APES vous appelle pour préparer la
      création de votre société.
    </p>

    <div className="card mb-[26px] p-[26px] text-left">
      <div className="mb-4 font-display text-sm font-bold text-navy">
        Au programme de votre appel (30 min)
      </div>
      {AGENDA.map((text, i) => (
        <div key={text} className="flex items-start gap-[13px] border-t border-[#F1ECE3] py-[11px]">
          <span className="flex size-6 flex-none items-center justify-center rounded-full bg-[#EAF6FA] font-display text-[12.5px] font-bold text-[#2B8FB8]">
            {i + 1}
          </span>
          <span className="text-[14.5px] leading-normal text-[#43525E]">{text}</span>
        </div>
      ))}
    </div>

    {/* A real link, so the calendar opens even where window.open is blocked. */}
    <a
      href={SITE.bookingUrl}
      target="_blank"
      rel="noopener"
      onClick={onBooked}
      className={buttonClasses("primary", "w-full max-w-[380px] px-[30px] py-[17px] text-[16.5px]")}
    >
      Choisir mon créneau →
    </a>
    <p className="mt-3.5 text-[13px] text-muted">
      Vous serez redirigé vers notre agenda en ligne
    </p>
  </section>
);
