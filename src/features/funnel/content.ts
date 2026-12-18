/**
 * All funnel copy in one place, so wording can change without touching layout.
 *
 * `COPY.fr` / `COPY.ar` come from the client's mockups (etape1-formulaire.html,
 * etape2-vsl-packs.html). Strings the mockups only give in French are reused
 * as-is in `ar` (see FR_ONLY) until APES sends a translation.
 * The packs section is always French, whatever the language (client brief).
 */
import type { City, LeadErrorCode } from "@/lib/lead";

/** No Arabic in the mockups for these: shown in French in both languages. */
const FR_ONLY = {
  contactLanguage: "Langue de contact",
  videoTitle: "Vidéo de présentation APES Consulting",
  playVideo: "Lire la vidéo",
  errors: {
    name: "Indiquez votre nom complet.",
    phone: "Ce numéro de téléphone ne semble pas valide.",
    email: "Cette adresse email ne semble pas valide.",
    city: "Choisissez votre ville.",
    missing: "Remplissez tous les champs pour continuer.",
    invalid: "Un problème est survenu. Rechargez la page et réessayez.",
    delivery: "Un problème est survenu. Réessayez dans un instant ou appelez-nous au",
    network: "Connexion impossible. Vérifiez votre réseau et réessayez.",
  } satisfies Record<LeadErrorCode | "missing" | "network", string>,
};

const fr = {
  ...FR_ONLY,
  metaTitle: "Créez votre SARL au Maroc | APES Consulting",
  tagline: "Cabinet comptable agréé par l'État",
  steps: ["Vos infos", "Vidéo + packs"],

  // Step 1 — form
  h1: ["Créez votre SARL au Maroc", "sans vous déplacer partout"],
  sub1: "Recevez tout de suite la vidéo explicative et les prix de nos 3 packs, frais administratifs inclus.",
  formTitle: "Recevez la vidéo et les prix",
  formHint: "30 secondes · sans engagement",
  name: "Votre nom",
  namePlaceholder: "Ex : Youssef El Amrani",
  phone: "Votre numéro WhatsApp",
  email: "Votre email",
  city: "Votre ville",
  cities: {
    Casablanca: "Casablanca",
    Rabat: "Rabat",
    Marrakech: "Marrakech",
    "Autre ville": "Autre ville",
  } satisfies Record<City, string>,
  submit: "Voir la vidéo et les prix →",
  legal: "🔒 Vos données servent uniquement à vous recontacter (loi 09-08).",
  trust: {
    rating: "4,8/5 sur Google",
    rest: "+3000 entrepreneurs · Casablanca, Rabat, Marrakech",
  },

  // Step 2 — video, reviews, packs
  thanks: (firstName: string) =>
    `✓ Merci ${firstName} ! Regardez la vidéo, puis réservez votre rendez-vous gratuit.`,
  h2: ["Voici comment on crée", "votre société en quelques étapes"],
  sub2: "Regardez cette courte vidéo.",
  videoTag: "▶ En darija, sous-titrée",
  book: "Réserver mon rendez-vous gratuit →",
  reviewsTitle: "Ils ont créé leur société avec nous",
  googleReview: "Avis Google",

  // Confirmation
  doneTitle: "Votre demande a bien été reçue",
  doneText:
    "Un conseiller APES Consulting vous contactera dans l'heure pour étudier votre projet et vous accompagner à chaque étape de la création de votre société.",
  doneAfterHours: "Demande reçue en dehors de nos horaires ? Nous vous appelons dès l'ouverture.",
  donePrepare: "Préparez votre CIN, 3 idées de nom et votre activité.",
  hours: "Lun-ven 9h-18h · sam 9h-13h",
};

export type Copy = typeof fr;

const ar: Copy = {
  ...FR_ONLY,
  // The mockups' <title> is French only: built from the Arabic headline.
  metaTitle: "أنشئ شركتك SARL في المغرب | APES Consulting",
  tagline: "مكتب محاسبة معتمد من طرف الدولة",
  steps: ["معلوماتك", "الفيديو والعروض"],

  h1: ["أنشئ شركتك SARL في المغرب", "دون التنقل بين الإدارات"],
  sub1: "احصل الآن على الفيديو التوضيحي وأسعار عروضنا الثلاثة، مع احتساب المصاريف الإدارية.",
  formTitle: "احصل على الفيديو والأسعار",
  formHint: "30 ثانية · بدون أي التزام",
  name: "الاسم الكامل",
  namePlaceholder: "مثال: يوسف العمراني",
  phone: "رقم الواتساب",
  email: "البريد الإلكتروني",
  city: "المدينة",
  cities: {
    Casablanca: "الدار البيضاء",
    Rabat: "الرباط",
    Marrakech: "مراكش",
    "Autre ville": "مدينة أخرى",
  },
  submit: "شاهد الفيديو والأسعار ←",
  legal: "🔒 تُستعمل معطياتك فقط للتواصل معك (القانون 09-08).",
  trust: {
    rating: "4,8/5 على Google",
    rest: "أكثر من 3000 مقاول · الدار البيضاء، الرباط، مراكش",
  },

  thanks: (firstName: string) => `✓ شكراً ${firstName}! شاهد الفيديو ثم احجز موعدك المجاني.`,
  h2: ["هكذا ننشئ", "شركتك في خطوات بسيطة"],
  sub2: "شاهد هذا الفيديو.",
  videoTag: "▶ بالدارجة مع ترجمة",
  book: "احجز موعدك المجاني ←",
  reviewsTitle: "أنشأوا شركاتهم معنا",
  googleReview: "تقييم Google",

  doneTitle: "تم استلام طلبك بنجاح",
  doneText:
    "سيتم الاتصال بك خلال ساعة من طرف أحد مستشاري APES CONSULTING لدراسة مشروعك ومرافقتك في جميع مراحل إنشاء شركتك.",
  doneAfterHours: "إذا وصل طلبك خارج أوقات العمل، سنتصل بك فور افتتاح المكتب.",
  donePrepare: "جهّز بطاقتك الوطنية، 3 أسماء مقترحة للشركة ونشاطك.",
  hours: "من الإثنين إلى الجمعة: 9 – 18 · السبت: 9 – 13",
};

export const COPY = { fr, ar } as const;

/** « Langue de contact » options: each shown in its own language. */
export const CONTACT_LANGUAGES = [
  { value: "fr", label: "Français" },
  { value: "ar", label: "العربية" },
] as const;

/** Google reviews: quoted as written (French), in both languages. */
export const REVIEWS = [
  {
    author: "Bougerne Ali",
    text: "« Great service, une création de l'entreprise qui ne dépasse pas 4 jours. Je recommande. »",
  },
  {
    author: "Zakaria Karam",
    text: "« Très bon service, la création de l'entreprise s'est faite dans un délai très court, je recommande vivement. »",
  },
  {
    author: "Khadija Marouane",
    text: "« J'ai créé ma société Tellurys avec l'accompagnement d'APES Consulting. L'équipe a été disponible, professionnelle et à l'écoute à chaque étape. »",
  },
];

/* ========================================
   PACKS — always in French (client brief)
   ======================================== */

export const PACKS_COPY = {
  title: "Nos packs de création",
  more: "En savoir plus ▾",
  less: "Masquer les détails ▴",
  recommended: "Recommandé",
  included:
    "✓ Inclus : certificat négatif, statuts, enregistrement, RC, IF, TP, ICE, CNSS, annonce légale, dossier bancaire, frais administratifs",
  note: "Frais administratifs inclus · paiement en 2 fois (50 % / 50 %) · domiciliation à Casablanca Maârif, Rabat Agdal ou Marrakech Guéliz",
};

export type Pack = {
  name: string;
  forWho: string;
  ttc: string;
  ht: string;
  delay: string;
  recommended?: boolean;
  details: { label: string; value: string }[];
};

export const PACKS: Pack[] = [
  {
    name: "Essentiel",
    forWho: "Vous avez déjà un local",
    ttc: "3 599 DH",
    ht: "soit 2 999 DH HT",
    delay: "Création en moins de 20 jours",
    details: [
      { label: "Délai", value: "Moins de 20 jours" },
      { label: "Domiciliation", value: "En option" },
      { label: "Comptabilité offerte", value: "—" },
    ],
  },
  {
    name: "Pro",
    forWho: "Un comptable dès le premier jour",
    ttc: "4 740 DH",
    ht: "soit 3 950 DH HT",
    delay: "Création en moins de 20 jours",
    details: [
      { label: "Délai", value: "Moins de 20 jours" },
      { label: "Domiciliation offerte", value: "18 mois" },
      { label: "Comptabilité offerte", value: "3 mois" },
    ],
  },
  {
    name: "Premium",
    forWho: "Lancez-vous serein toute l'année",
    ttc: "5 999 DH",
    ht: "soit 4 999 DH HT",
    delay: "Création express en 4 jours",
    recommended: true,
    details: [
      { label: "Délai", value: "Express : 4 jours" },
      { label: "Domiciliation offerte", value: "24 mois" },
      { label: "Comptabilité offerte", value: "6 mois" },
      { label: "Annonce au Bulletin officiel", value: "Inclus" },
      { label: "Cachet de la société", value: "Inclus" },
      { label: "Logo + papier en-tête", value: "Inclus" },
    ],
  },
];
