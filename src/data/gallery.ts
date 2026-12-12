import type { LocalizedText } from "./types";

export interface GalleryItem {
  id: string;
  beforeImage: string;
  afterImage: string;
  title: LocalizedText;
  serviceName: LocalizedText;
}

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-classic",
    beforeImage: "/images/classicBefore.webp",
    afterImage: "/images/classicAfter.webp",
    title: {
      ar: "كوبيه سوداء كلاسيك",
      en: "Classic Black Coupe",
    },
    serviceName: {
      ar: "تلميع آلي لطلاء قديم",
      en: "Machine polish on decades-old paint",
    },
  },
  {
    id: "gal-mercedes",
    beforeImage: "/images/ba-mercedes-before.webp",
    afterImage: "/images/ba-mercedes-after.webp",
    title: {
      ar: "مرسيدس CLS سوداء",
      en: "Black Mercedes CLS",
    },
    serviceName: {
      ar: "تصحيح مرحلتين وطبقة حماية",
      en: "Two-stage correction and sealant",
    },
  },
  {
    id: "gal-porsche",
    beforeImage: "/images/ba-porsche-before.webp",
    afterImage: "/images/ba-porsche-after.webp",
    title: {
      ar: "بورش كايمان حمراء",
      en: "Red Porsche Cayman",
    },
    serviceName: {
      ar: "غسيل رغوي، طين تنظيف، وطبقة حماية",
      en: "Foam wash, clay bar, and sealant",
    },
  },
  {
    id: "gal-hatchback",
    beforeImage: "/images/hatchbackBefore.webp",
    afterImage: "/images/hatchbackAfter.webp",
    title: {
      ar: "هاتشباك بيضاء",
      en: "White Hatchback",
    },
    serviceName: {
      ar: "تحضير تلميع وطلاء سيراميك",
      en: "Polish prep and ceramic coat",
    },
  },
  {
    id: "gal-escalade",
    beforeImage: "/images/escaladeBefore.webp",
    afterImage: "/images/escaladeAfter.webp",
    title: {
      ar: "كاديلاك إسكاليد سوداء",
      en: "Black Cadillac Escalade",
    },
    serviceName: {
      ar: "بخار، شامبو، وتغذية جلد",
      en: "Steam, shampoo, and leather care",
    },
  },
  {
    id: "gal-p911",
    beforeImage: "/images/p911Before.webp",
    afterImage: "/images/p911After.webp",
    title: {
      ar: "بورش 911 سوداء",
      en: "Black Porsche 911",
    },
    serviceName: {
      ar: "تجديد كامل قبل الصيف",
      en: "Complete reset before summer",
    },
  },
];
