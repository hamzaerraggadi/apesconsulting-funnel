import { COPY } from "@/features/funnel/content";
import { RootDocument, funnelMetadata } from "@/core/components/RootDocument";

export { viewport } from "@/core/components/RootDocument";

/** French funnel: / and /video. */
export const metadata = funnelMetadata("fr", COPY.fr.metaTitle, COPY.fr.sub1);

export default function FrenchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="fr">{children}</RootDocument>;
}
