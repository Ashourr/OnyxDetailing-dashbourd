export type ContentLocale = "ar" | "en";

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface LocalizedList {
  ar: string[];
  en: string[];
}

export const STUDIO_IMAGE_PRESETS = [
  { label: "صورة الهيرو الرئيسية", src: "/images/hero.webp" },
  { label: "فريق أونيكس (معلومات عنا)", src: "/images/why-onyx.webp" },
  { label: "تنظيف خارجي", src: "/images/service_1.webp" },
  { label: "تنظيف داخلي", src: "/images/service_2.webp" },
  { label: "تنظيف شامل", src: "/images/service_3.webp" },
  { label: "طلاء سيراميك", src: "/images/service_4.webp" },
  { label: "تصحيح الطلاء", src: "/images/service_5.webp" },
  { label: "حوض الموتور", src: "/images/service_6.webp" },
] as const;
