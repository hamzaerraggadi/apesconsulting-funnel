'use client';

import { buttonClasses } from "@/core/components/Button";
import { SITE } from "@/lib/site";
import { NEXT_STEPS } from "../content";

interface ThankYouStepProps {
  onRestart: () => void;
}

export const ThankYouStep = ({ onRestart }: ThankYouStepProps) => (
  <section className="w-full max-w-[560px] animate-up text-center">
    <div className="mb-[26px] inline-flex size-20 items-center justify-center rounded-full bg-linear-135 from-teal to-mint shadow-[0_18px_36px_-14px_rgba(69,198,190,0.8)]">
      {/* Check mark */}
      <div className="-mt-1.5 h-[19px] w-[34px] -rotate-45 rounded-[1px] border-b-4 border-l-4 border-white" />
    </div>
    <h1 className="mb-4 font-display text-[30px] leading-[1.1] font-extrabold tracking-[-0.02em] text-navy sm:text-4xl">
      Merci, c&apos;est noté !
    </h1>
    <p className="mx-auto mb-[30px] max-w-[460px] text-[17px] leading-[1.55] text-body">
      Votre demande est bien reçue. Un expert APES va vous contacter très bientôt — check
      WhatsApp dyalk 📱
    </p>

    <div className="card mb-[26px] p-6 text-left">
      <div className="mb-3.5 font-display text-sm font-bold text-navy">Et maintenant ?</div>
      {NEXT_STEPS.map((text, i) => (
        <div key={text} className="flex items-start gap-[13px] border-t border-[#F1ECE3] py-[11px]">
          <span className="flex size-6 flex-none items-center justify-center rounded-full bg-brand font-display text-[12.5px] font-bold text-white">
            {i + 1}
          </span>
          <span className="text-[14.5px] leading-normal text-[#43525E]">{text}</span>
        </div>
      ))}
    </div>

    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener"
      className={buttonClasses("dark", "px-[30px] py-[15px] text-[15.5px]")}
    >
      Nous écrire sur WhatsApp
    </a>
    <div className="mt-5">
      <button
        type="button"
        onClick={onRestart}
        className="cursor-pointer text-[13.5px] font-semibold text-muted underline"
      >
        Revenir au début
      </button>
    </div>
  </section>
);
