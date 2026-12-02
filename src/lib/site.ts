/**
 * Site-wide constants. Anything a non-developer might ask to change (links,
 * phone number, video file) lives here rather than inside components.
 */
export const SITE = {
  name: "APES Consulting",
  domain: "apesconsulting.ma",
  url: "https://apesconsulting.ma",
  logo: "/images/apes-logo.png",

  /** Same WhatsApp number as the main apesconsulting.ma site. */
  whatsappUrl: "https://wa.me/212661598770",

  /** Booking calendar. Override per environment with NEXT_PUBLIC_BOOKING_URL. */
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/apesconsulting",

  vsl: {
    /** Hosted player (Wistia, Vimeo, YouTube…). Takes priority when set. */
    embedUrl: process.env.NEXT_PUBLIC_VSL_EMBED_URL || "",
    /** Local-preview fallback. The file is gitignored, so it never ships. */
    src: "/videos/vsl.mp4",
    poster: "/videos/vsl-poster.jpg",
  },
} as const;
