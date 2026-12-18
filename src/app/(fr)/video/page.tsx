import type { Metadata } from "next";
import { FunnelShell, VideoStep } from "@/features/funnel";

// Only reachable after the form: keep it out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** Step 2 (French): video, reviews, packs, booking. */
export default function VideoPage() {
  return (
    <FunnelShell lang="fr" step={2}>
      <VideoStep />
    </FunnelShell>
  );
}
