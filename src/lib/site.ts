/**
 * Site-wide constants. Anything a non-developer might ask to change (links,
 * phone number, video file) lives here rather than inside components.
 */
export const SITE = {
  name: "APES Consulting",
  domain: "apesconsulting.ma",
  url: "https://apesconsulting.ma",
  logo: "/images/apes-logo.png",

  /** Same number as the main apesconsulting.ma site. */
  phone: { display: "06 61 59 87 70", tel: "tel:+212661598770" },
  whatsappUrl: "https://wa.me/212661598770",

  vsl: {
    /** Hosted player (Wistia, YouTube unlisted…). Takes priority when set. */
    embedUrl: process.env.NEXT_PUBLIC_VSL_EMBED_URL || "",
    /** Local-preview fallback. The file is gitignored, so it never ships. */
    src: "/videos/vsl.mp4",
    poster: "/videos/vsl-poster.jpg",
  },

  /** Tracking IDs. Empty -> the matching tracker is not loaded at all. */
  tracking: {
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  },
} as const;
