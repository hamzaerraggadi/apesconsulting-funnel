import { SITE } from "@/lib/site";

export const Footer = () => (
  <footer className="px-[18px] pt-[22px] pb-[26px] text-center text-[12.5px] text-[#8696a7]">
    © {new Date().getFullYear()} {SITE.name} ·{" "}
    <a href={SITE.phone.tel} dir="ltr" className="whitespace-nowrap">
      {SITE.phone.display}
    </a>
  </footer>
);
