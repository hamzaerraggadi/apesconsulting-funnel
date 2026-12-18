import { FunnelShell, LeadFormStep } from "@/features/funnel";

/** Step 1 (French): the form. */
export default function HomePage() {
  return (
    <FunnelShell lang="fr" step={1}>
      <LeadFormStep />
    </FunnelShell>
  );
}
