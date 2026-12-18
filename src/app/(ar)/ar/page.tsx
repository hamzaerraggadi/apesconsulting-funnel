import { FunnelShell, LeadFormStep } from "@/features/funnel";

/** Step 1 (Arabic): the form. */
export default function ArabicHomePage() {
  return (
    <FunnelShell lang="ar" step={1}>
      <LeadFormStep />
    </FunnelShell>
  );
}
