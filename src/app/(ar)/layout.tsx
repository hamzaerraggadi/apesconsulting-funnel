import { COPY } from "@/features/funnel/content";
import { RootDocument, funnelMetadata } from "@/core/components/RootDocument";

export { viewport } from "@/core/components/RootDocument";

/** Arabic funnel for Arabic ads: /ar and /ar/video. */
export const metadata = funnelMetadata("ar", COPY.ar.metaTitle, COPY.ar.sub1);

export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="ar">{children}</RootDocument>;
}
