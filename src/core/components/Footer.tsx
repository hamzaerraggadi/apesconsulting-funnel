import { SITE } from "@/lib/site";

export const Footer = () => (
  <footer className="border-t border-border p-[22px] text-center text-[12.5px] text-[#9AA7B2]">
    © {SITE.name} · {SITE.domain} · Création d&apos;entreprise au Maroc
  </footer>
);
