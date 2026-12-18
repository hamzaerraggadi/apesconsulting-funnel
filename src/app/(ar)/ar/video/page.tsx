import type { Metadata } from "next";
import { FunnelShell, VideoStep } from "@/features/funnel";

// Only reachable after the form: keep it out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** Step 2 (Arabic): video, reviews, packs, booking. */
export default function ArabicVideoPage() {
  return (
    <FunnelShell lang="ar" step={2}>
      <VideoStep />
    </FunnelShell>
  );
}
