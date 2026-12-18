'use client';

import { useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { useLanguage } from "../language";

/**
 * The VSL. Hosted player (NEXT_PUBLIC_VSL_EMBED_URL) when set, else the local
 * mp4 for previews. Never autoplays: "autoplay" is left out of the iframe's
 * permissions and the local video only starts on a click.
 */
export const VslPlayer = () => {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    void videoRef.current?.play();
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[14px] bg-linear-135 from-navy to-[#123f6e] shadow-[0_24px_50px_-28px_rgba(11,42,74,0.6)]">
      {SITE.vsl.embedUrl ? (
        // Hosted player: it brings its own poster, play button and controls.
        <iframe
          src={SITE.vsl.embedUrl}
          title={t.videoTitle}
          allow="fullscreen; picture-in-picture; encrypted-media"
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
              aria-label={t.playVideo}
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-navy/25"
            >
              <span className="flex size-[60px] items-center justify-center rounded-full bg-white sm:size-[72px]">
                <span className="ml-1.5 block border-y-[14px] border-l-[22px] border-y-transparent border-l-blue" />
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
};
