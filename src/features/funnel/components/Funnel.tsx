'use client';

import { useEffect, useState } from "react";
import { Footer } from "@/core/components/Footer";
import { BookingStep } from "./BookingStep";
import { FunnelHeader } from "./FunnelHeader";
import { LeadFormStep } from "./LeadFormStep";
import { ThankYouStep } from "./ThankYouStep";
import { VslStep } from "./VslStep";

/**
 * The four-step funnel: lead form -> VSL -> booking -> thank you.
 *
 * `maxStep` is the furthest step the visitor has earned. The header lets them
 * go back, but never forward past it — so nobody reaches the video or the
 * calendar without first becoming a contact in GoHighLevel.
 */
export const Funnel = () => {
  const [step, setStep] = useState(1);
  const [maxStep, setMaxStep] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const advanceTo = (n: number) => {
    setStep(n);
    setMaxStep((m) => Math.max(m, n));
  };

  const navigate = (n: number) => {
    if (n <= maxStep) setStep(n);
  };

  const restart = () => {
    setStep(1);
    setMaxStep(1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(120%_80%_at_50%_-10%,#EAF6FA_0%,#FBF7F1_55%)]">
      <FunnelHeader step={step} maxStep={maxStep} onNavigate={navigate} />

      <main className="flex flex-1 flex-col items-center px-[22px] pt-10 pb-16">
        {step === 1 && <LeadFormStep onSuccess={() => advanceTo(2)} />}
        {step === 2 && <VslStep onContinue={() => advanceTo(3)} />}
        {step === 3 && <BookingStep onBooked={() => advanceTo(4)} />}
        {step === 4 && <ThankYouStep onRestart={restart} />}
      </main>

      <Footer />
    </div>
  );
};
