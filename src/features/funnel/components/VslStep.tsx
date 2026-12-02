'use client';

import { useRef, useState } from "react";
import { Button } from "@/core/components/Button";
import { SITE } from "@/lib/site";
import { BENEFITS } from "../content";

interface VslStepProps {
  onContinue: () => void;
}

export const VslStep = ({ onContinue }: VslStepProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    void videoRef.current?.play();
  };

  return (
    <section className="w-full max-w-[760px] animate-up text-center">
      <h1 className="mx-auto mb-3.5 max-w-[620px] font-display text-[28px] leading-[1.12] font-extrabold tracking-[-0.02em] text-balance text-navy sm:text-[34px]">
        Voici comment on crée votre société en quelques jours
      </h1>
      <p className="mx-auto mb-7 max-w-[540px] text-[16.5px] text-body">
        Regardez cette courte vidéo (2 min 30) avant votre appel. Chouf kifach kaykhdem
        l&apos;process m3a APES.
      </p>

      <div className="relative aspect-video w-full overflow-hidden rounded-[18px] border border-[#DDE6E9] bg-navy shadow-[0_26px_60px_-30px_rgba(22,58,92,0.6)]">
        {SITE.vsl.embedUrl ? (
          // Hosted player: it brings its own poster, play button and controls.
          <iframe
            src={SITE.vsl.embedUrl}
            title="Présentation APES Consulting"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="size-full border-0"
          />
        ) : (
          <>
            {/* Local preview only. preload="none": nothing downloads until play. */}
            <video
              ref={videoRef}
              src={SITE.vsl.src}
              poster={SITE.vsl.poster}
              preload="none"
              playsInline
              controls={started}
              className="size-full object-cover"
            />
            {!started && (
              <button
                type="button"
                onClick={play}
                aria-label="Lire la vidéo"
                className="absolute inset-0 flex cursor-pointer items-center justify-center bg-navy/25"
              >
                <span className="flex size-[84px] animate-pulse-soft items-center justify-center rounded-full bg-white/95 shadow-[0_14px_30px_-8px_rgba(0,0,0,0.4)]">
                  <span className="ml-[5px] block border-y-[13px] border-l-[22px] border-y-transparent border-l-navy" />
                </span>
              </button>
            )}
          </>
        )}
      </div>

      <div className="my-[30px] grid grid-cols-1 gap-3.5 text-left sm:grid-cols-2">
        {BENEFITS.map((b) => (
          <div key={b.title} className="rounded-2xl border border-border bg-white p-[18px]">
            <div className="mb-3 flex size-9 items-center justify-center rounded-[10px] bg-linear-135 from-sky to-mint font-extrabold text-white">
              ✓
            </div>
            <div className="mb-[5px] font-display text-[15.5px] font-bold text-navy">{b.title}</div>
            <div className="text-sm leading-normal text-[#5C6B7A]">{b.text}</div>
          </div>
        ))}
      </div>

      <Button onClick={onContinue} className="px-[34px] py-[17px] text-[16.5px]">
        Réserver mon appel gratuit →
      </Button>
      <p className="mt-3.5 text-[13px] text-muted">
        Sans engagement · Places limitées chaque semaine
      </p>
    </section>
  );
};
