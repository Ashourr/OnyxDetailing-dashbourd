import type { LocalizedText } from "./types";

export interface TrustTickerItem {
  id: string;
  icon: string;
  title: LocalizedText;
}

export const INITIAL_TRUST_TICKER: TrustTickerItem[] = [
  {
    id: "trust-insured",
    icon: "faShieldHalved",
    title: {
      ar: "تأمين شامل",
      en: "Fully insured",
    },
  },
  {
    id: "trust-rating",
    icon: "faStar",
    title: {
      ar: "تقييم 4.9 على جوجل",
      en: "4.9 rating on Google",
    },
  },
  {
    id: "trust-come-to-you",
    icon: "faTruckFast",
    title: {
      ar: "بنوصل لحد عندك",
      en: "We come to you",
    },
  },
  {
    id: "trust-water-power",
    icon: "faDroplet",
    title: {
      ar: "مياه وكهرباء متوفرة",
      en: "Water and power included",
    },
  },
  {
    id: "trust-satisfaction",
    icon: "faThumbsUp",
    title: {
      ar: "ضمان الرضا",
      en: "Satisfaction guarantee",
    },
  },
  {
    id: "trust-ceramic",
    icon: "faCertificate",
    title: {
      ar: "معتمدين في السيراميك",
      en: "Ceramic certified",
    },
  },
];
