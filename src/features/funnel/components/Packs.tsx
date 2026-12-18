import { PACKS, PACKS_COPY } from "../content";
import { PackCard } from "./PackCard";

/** The 3 packs. Always French and left-to-right, even on the Arabic page. */
export const Packs = () => (
  <section lang="fr" dir="ltr">
    <h2 className="mt-8 mb-[18px] text-center font-display text-2xl font-extrabold text-heading min-[700px]:mt-10 min-[700px]:text-[28px]">
      {PACKS_COPY.title}
    </h2>
    <div className="grid grid-cols-1 items-start gap-4 min-[700px]:grid-cols-3">
      {PACKS.map((pack) => (
        <PackCard key={pack.name} pack={pack} />
      ))}
    </div>
    <p className="mt-3.5 text-center text-[13.5px] text-muted">{PACKS_COPY.note}</p>
  </section>
);
