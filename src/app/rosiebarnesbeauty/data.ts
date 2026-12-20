export const WHATSAPP_NUMBER = "447851915541";
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_HREF = `tel:+${WHATSAPP_NUMBER}`;
export const PHONE_DISPLAY = "+44 7851 915541";
export const INSTAGRAM_URL = "https://www.instagram.com/rosiebarnesbeauty";
export const INSTAGRAM_HANDLE = "@rosiebarnesbeauty";

export function whatsappUrl(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const BOOK_APPOINTMENT_URL = whatsappUrl(
  "Hi Rosie, I'd like to book an appointment."
);
export const BOOK_WITH_TREATMENT_URL = `${WHATSAPP_BASE}?text=Hi%20Rosie%2C%20I%27d%20like%20to%20book%20an%20appointment.%20The%20treatment%20I%27m%20interested%20in%20is%3A%20`;
export const PRICE_LIST_URL = whatsappUrl(
  "Hi Rosie, could you send me your current price list?"
);

export const ASSETS = {
  logo: "/assets/rosiebarnesbeauty/rosie-logo.jpg",
  heroRoom: "/assets/rosiebarnesbeauty/rosie-hero-treatment-room.jpg",
  portrait: "/assets/rosiebarnesbeauty/rosie-portrait.jpg",
  aboutRoom: "/assets/rosiebarnesbeauty/rosie-about-treatment-room.jpg",
} as const;

export const HERO_CHIPS = [
  "Facials & skin",
  "Lash lift & tint",
  "Brows",
  "Nails",
  "Waxing",
] as const;

export interface ProofStat {
  value: string;
  accent?: string;
  suffix?: string;
  label: string;
}

export const PROOF_STATS: readonly ProofStat[] = [
  {
    value: "11",
    accent: "+",
    suffix: " years",
    label: "beauty & skin therapy experience",
  },
  {
    value: "5.0",
    accent: " \u2605",
    label: "from 19 client reviews",
  },
  {
    value: "One-to-one",
    label: "personal treatments, never rushed",
  },
  {
    value: "Orwell Fitness",
    label: "calm studio in Woodbridge, Suffolk",
  },
];

export interface TreatmentItem {
  num: string;
  title: string;
  description: string;
  ctaLabel: string;
  message: string;
}

export const TREATMENTS: readonly TreatmentItem[] = [
  {
    num: "01",
    title: "Facials & skin",
    description:
      "Targeted skincare and facials chosen for your skin on the day, not a one-size routine.",
    ctaLabel: "Ask about facials",
    message: "Hi Rosie, I'd like to ask about a facial.",
  },
  {
    num: "02",
    title: "pHformula resurfacing",
    description:
      "Professional skin resurfacing with pHformula, for skin that needs a proper reset.",
    ctaLabel: "Ask about resurfacing",
    message: "Hi Rosie, I'd like to ask about pHformula resurfacing.",
  },
  {
    num: "03",
    title: "Microneedling",
    description:
      "Microneedling and nanoneedling treatments to support smoother, healthier-looking skin.",
    ctaLabel: "Ask about microneedling",
    message: "Hi Rosie, I'd like to ask about microneedling.",
  },
  {
    num: "04",
    title: "Celluma LED",
    description:
      "Celluma LED light therapy, a calm, gentle treatment to add to your skin plan.",
    ctaLabel: "Ask about Celluma LED",
    message: "Hi Rosie, I'd like to ask about Celluma LED.",
  },
  {
    num: "05",
    title: "Lash lift & tint",
    description:
      "One of Rosie\u2019s most popular treatments, and a personal favourite. Natural lashes, lifted.",
    ctaLabel: "Ask about lash lift",
    message: "Hi Rosie, I'd like to ask about a lash lift and tint.",
  },
  {
    num: "06",
    title: "SVS lash extensions",
    description:
      "SVS extensions including natural half sets, for definition that still looks like you.",
    ctaLabel: "Ask about extensions",
    message: "Hi Rosie, I'd like to ask about SVS lash extensions.",
  },
  {
    num: "07",
    title: "Brows",
    description:
      "Brow lamination, tint and shape, with tint colours mixed per client for the right shade.",
    ctaLabel: "Ask about brows",
    message: "Hi Rosie, I'd like to ask about brows.",
  },
  {
    num: "08",
    title: "Gel nails",
    description:
      "Hand-painted gel nails, manicures and pedicures, finished with a perfectionist\u2019s eye.",
    ctaLabel: "Ask about nails",
    message: "Hi Rosie, I'd like to ask about gel nails.",
  },
  {
    num: "09",
    title: "Waxing",
    description: "Gentle, thorough waxing, done carefully and at your pace.",
    ctaLabel: "Ask about waxing",
    message: "Hi Rosie, I'd like to ask about waxing.",
  },
  {
    num: "10",
    title: "Massage",
    description:
      "Neck and shoulder massage to switch off, unwind and take some proper me-time.",
    ctaLabel: "Ask about massage",
    message: "Hi Rosie, I'd like to ask about massage.",
  },
  {
    num: "11",
    title: "Gift vouchers",
    description:
      "Give someone an hour of calm. Message Rosie to arrange a gift voucher.",
    ctaLabel: "Ask about vouchers",
    message: "Hi Rosie, I'd like to arrange a gift voucher.",
  },
  {
    num: "12",
    title: "Not sure what you need?",
    description:
      "Tell Rosie what you\u2019d like to change and she\u2019ll talk you through the best option.",
    ctaLabel: "Message Rosie",
    message:
      "Hi Rosie, I'm not sure which treatment I need. Can you help?",
  },
];

export interface WhyPoint {
  lead: string;
  body: string;
}

export const WHY_POINTS: readonly WhyPoint[] = [
  {
    lead: "Always one-to-one.",
    body: "Your appointment is just you and Rosie, unhurried and personal from start to finish.",
  },
  {
    lead: "Tailored, never templated.",
    body: "Treatments are personalised to you, right down to brow tint colours mixed per client.",
  },
  {
    lead: "Lashes and brows are her speciality.",
    body: "Her most popular treatments, and her personal favourites too.",
  },
  {
    lead: "5.0 from 19 reviews.",
    body: "Rated five stars by the clients who know her best.",
  },
];
