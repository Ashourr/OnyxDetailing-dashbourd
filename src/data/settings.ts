import type { LocalizedText } from "./types";

export interface ServiceCity {
  id: string;
  name: LocalizedText;
}

export interface SiteSettings {
  logo: string;
  brandName: LocalizedText;
  phone: string;
  email: string;
  workingHours: {
    weekdays: LocalizedText;
    saturday: LocalizedText;
    sunday: LocalizedText;
  };
  cities: ServiceCity[];
  updatedAt: string;
}

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  logo: "/images/logo.webp",
  brandName: {
    ar: "أونيكس ديتيلينج",
    en: "Onyx Detailing",
  },
  phone: "(555) 013-2460",
  email: "hello@onyxdetailing.com",
  workingHours: {
    weekdays: {
      ar: "الاثنين للجمعة: 8ص لـ 6م",
      en: "Mon to Fri: 8am to 6pm",
    },
    saturday: {
      ar: "السبت: 8ص لـ 4م",
      en: "Saturday: 8am to 4pm",
    },
    sunday: {
      ar: "الأحد: مغلق",
      en: "Sunday: closed",
    },
  },
  cities: [
    { id: "city-phoenix", name: { ar: "فينيكس", en: "Phoenix" } },
    { id: "city-scottsdale", name: { ar: "سكوتسديل", en: "Scottsdale" } },
    { id: "city-peoria", name: { ar: "بيوريا", en: "Peoria" } },
    { id: "city-glendale", name: { ar: "جلينديل", en: "Glendale" } },
    { id: "city-tempe", name: { ar: "تيمبي", en: "Tempe" } },
    { id: "city-mesa", name: { ar: "ميسا", en: "Mesa" } },
    { id: "city-chandler", name: { ar: "تشاندلر", en: "Chandler" } },
    { id: "city-gilbert", name: { ar: "جيلبرت", en: "Gilbert" } },
  ],
  updatedAt: "اليوم",
};
