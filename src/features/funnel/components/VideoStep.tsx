'use client';

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { requestAppointment } from "@/app/actions";
import { Button } from "@/core/components/Button";
import { newEventId, newId, trackLead, trackSchedule } from "@/lib/tracking";
import { funnelPath, useLanguage } from "../language";
import { updateLeadSession, useLeadSession } from "../session";
import { Confirmation } from "./Confirmation";
import { ErrorNote } from "./ErrorNote";
import { Packs } from "./Packs";
import { Reviews } from "./Reviews";
import { Spinner } from "./Spinner";
import { VslPlayer } from "./VslPlayer";

type Status = "idle" | "sending" | "error";

/**
 * Step 2: video, reviews, packs. Only reachable after the form succeeded (the
 * lead is kept in sessionStorage, so a reload still works). The booking click
 * tags the contact « RDV demandé » in GHL, then shows the confirmation.
 */
export const VideoStep = () => {
  const router = useRouter();
  const lead = useLeadSession();
  const { lang, t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const locked = useRef(false);
  const leadTracked = useRef(false);

  // No lead in this tab: back to the form.
  useEffect(() => {
    if (lead === null) router.replace(funnelPath(lang, 1) + window.location.search);
  }, [lead, lang, router]);

  // Lead fires once per form submission, never again on reload.
  useEffect(() => {
    if (!lead || lead.leadTracked || leadTracked.current) return;
    leadTracked.current = true;
    trackLead(lead.leadEventId);
    updateLeadSession({ leadTracked: true });
  }, [lead]);

  if (!lead) return <div className="min-h-[60vh]" />;
  if (lead.booking?.done) return <Confirmation />;

  const book = async () => {
    if (locked.current) return; // the second button, a double click…
    locked.current = true;
    setStatus("sending");

    // Same ids on a retry (or after a reload) so GHL gets this request once.
    const booking = lead.booking ?? { submissionId: newId(), eventId: newEventId(), done: false };
    if (!lead.booking) updateLeadSession({ booking });

    try {
      const result = await requestAppointment({
        submissionId: booking.submissionId,
        leadSubmissionId: lead.leadSubmissionId,
        eventId: booking.eventId,
        firstName: lead.firstName,
        phone: lead.phone,
        email: lead.email,
        langue: lead.langue,
      });
      if (result.success) {
        trackSchedule(booking.eventId);
        updateLeadSession({ booking: { ...booking, done: true } });
        window.scrollTo({ top: 0 });
        return; // stays locked: the confirmation replaces the page
      }
    } catch {
      /* network error: shown below */
    }
    setStatus("error");
    locked.current = false;
  };

  return (
    <div className="mx-auto max-w-[1000px] animate-up">
      <p className="mx-auto mt-2.5 max-w-[620px] rounded-[10px] border border-[#bfe7cf] bg-[#eaf8f0] px-3.5 py-2.5 text-center text-[14.5px] font-semibold text-[#146c3c]">
        {t.thanks(lead.firstName)}
      </p>

      <h1 className="mt-3.5 mb-2 text-center font-display text-[28px] leading-[1.1] font-extrabold text-balance text-heading sm:text-[36px] rtl:text-[25px] rtl:leading-[1.35] sm:rtl:text-[32px]">
        {t.h2[0]} <em className="text-blue not-italic">{t.h2[1]}</em>
      </h1>
      <p className="mb-4 text-center text-[15.5px] text-muted sm:text-[17px]">{t.sub2}</p>

      <div className="mx-auto max-w-[780px]">
        <span className="mb-2 inline-block rounded-full bg-[#e8eef6] px-[11px] py-[5px] text-[12.5px] font-semibold text-navy">
          {t.videoTag}
        </span>
        <VslPlayer />
      </div>

      <BookButton status={status} onClick={book} />
      <Reviews />
      <Packs />
      <BookButton status={status} onClick={book} />
    </div>
  );
};

/** « Réserver mon rendez-vous gratuit », under the video and under the packs. */
const BookButton = ({ status, onClick }: { status: Status; onClick: () => void }) => {
  const { t } = useLanguage();
  return (
    <div className="mx-auto mt-[26px] max-w-[460px]">
      <Button
        type="button"
        onClick={onClick}
        disabled={status === "sending"}
        aria-busy={status === "sending"}
        className="w-full p-4 text-lg"
      >
        {status === "sending" && <Spinner />}
        {t.book}
      </Button>
      <div aria-live="polite">{status === "error" && <ErrorNote code="delivery" />}</div>
    </div>
  );
};
