import type { LocalizedList, LocalizedText } from "./types";

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  priceFrom: number;
  duration: LocalizedText;
  includes: LocalizedList;
  featured?: boolean;
}

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: "srv-exterior",
    title: {
      ar: "تنظيف خارجي",
      en: "Exterior Detail",
    },
    description: {
      ar: "غسيل رغوي، طين تنظيف، جنوط، كاوتش، وطبقة حماية يدوية. خارج عربيتك يرجع يلمع من جديد.",
      en: "Foam wash, clay bar, wheels, tires, and a hand-applied sealant. The outside of your car, brought back to bright.",
    },
    image: "/images/service_1.webp",
    priceFrom: 89,
    duration: {
      ar: "2 لـ 3 ساعات",
      en: "2 to 3 hours",
    },
    includes: {
      ar: [
        "غسيل رغوي يدوي وتجفيف",
        "تنظيف بالطين لإزالة الشوائب",
        "تنظيف عميق للجنوط والكاوتش",
        "طبقة حماية يدوية للطلاء",
        "تنظيف الزجاج من الداخل والخارج",
      ],
      en: [
        "Foam hand wash and dry",
        "Clay bar treatment",
        "Wheels and tires deep-cleaned",
        "Hand-applied paint sealant",
        "Glass cleaned inside and out",
      ],
    },
  },
  {
    id: "srv-interior",
    title: {
      ar: "تنظيف داخلي عميق",
      en: "Interior Deep Clean",
    },
    description: {
      ar: "كل سطح جوه الكابينة، تنظيف بالمكنسة والبخار والفرش والتغذية. بتحس إنها عربية جديدة لأنها فعلاً بقت كده.",
      en: "Every surface inside the cabin, vacuumed, steamed, brushed, and conditioned. It feels like a new car because it basically is one.",
    },
    image: "/images/service_2.webp",
    priceFrom: 129,
    duration: {
      ar: "2 لـ 4 ساعات",
      en: "2 to 4 hours",
    },
    includes: {
      ar: [
        "مكنسة كاملة بما فيها الشنطة ومجاري الكراسي",
        "تنظيف بالبخار للأسطح الصلبة",
        "شامبو للموكيت والفرش",
        "تنظيف وتغذية الجلد",
        "تنظيف الزجاج والإطارات الداخلية",
      ],
      en: [
        "Full vacuum including trunk and seat rails",
        "Steam clean on hard surfaces",
        "Carpet and upholstery shampoo",
        "Leather cleaned and conditioned",
        "Interior glass and trim finished",
      ],
    },
  },
  {
    id: "srv-full",
    title: {
      ar: "تنظيف شامل",
      en: "Full Detail",
    },
    description: {
      ar: "الباكدج الكامل. تنظيف خارجي + داخلي عميق في زيارة واحدة، مع طبقات حماية تدوم شهور.",
      en: "The complete package. Exterior detail plus interior deep clean in one visit, with months of protection layered on top.",
    },
    image: "/images/service_3.webp",
    priceFrom: 189,
    duration: {
      ar: "4 لـ 6 ساعات",
      en: "4 to 6 hours",
    },
    featured: true,
    includes: {
      ar: [
        "كل حاجة في التنظيف الخارجي",
        "كل حاجة في التنظيف الداخلي العميق",
        "مسح وتنظيف حوض الموتور",
        "تنظيف حواف الأبواب وغطاء البنزين",
        "طبقة حماية أطول عمراً للطلاء",
      ],
      en: [
        "Everything in Exterior Detail",
        "Everything in Interior Deep Clean",
        "Engine bay wipe-down",
        "Door jambs and fuel cap cleaned",
        "Longer-lasting paint sealant",
      ],
    },
  },
  {
    id: "srv-ceramic",
    title: {
      ar: "طلاء سيراميك",
      en: "Ceramic Coating",
    },
    description: {
      ar: "حماية سيراميك احترافية بتخلي الطلاء لامع وسهل الغسيل لسنين، مش أسابيع.",
      en: "Professional-grade ceramic protection that keeps paint glossy and easy to wash for years, not weeks.",
    },
    image: "/images/service_4.webp",
    priceFrom: 699,
    duration: {
      ar: "1 لـ 2 يوم",
      en: "1 to 2 days",
    },
    includes: {
      ar: [
        "إزالة تلوث كامل للطلاء",
        "تلميع آلي خطوة واحدة",
        "تطبيق طلاء سيراميك احترافي",
        "عمر افتراضي سنتين",
        "حماية عالية من أشعة UV والمياه",
      ],
      en: [
        "Full paint decontamination",
        "One-step polish included",
        "Professional-grade ceramic coating",
        "2-year durability",
        "UV and water protection",
      ],
    },
  },
  {
    id: "srv-paint",
    title: {
      ar: "تصحيح الطلاء",
      en: "Paint Correction",
    },
    description: {
      ar: "تلميع آلي بيشيل العلامات الدائرية والخدوش الخفيفة والأكسدة قبل ما تبقى دائمة.",
      en: "Machine polishing that removes swirl marks, light scratches, and oxidation before they become permanent.",
    },
    image: "/images/service_5.webp",
    priceFrom: 349,
    duration: {
      ar: "1 يوم",
      en: "1 day",
    },
    includes: {
      ar: [
        "قياس عمق الطلاء بدقة",
        "بانل تجريبي قبل الشغل الكامل",
        "تلميع آلي (مرحلة أو مرحلتين)",
        "إزالة العلامات الدائرية والخدوش الخفيفة",
        "تعزيز عمق اللون واللمعان",
      ],
      en: [
        "Paint depth measurement",
        "Test panel before full pass",
        "Machine polishing (1-2 stages)",
        "Swirl marks and light scratches removed",
        "Gloss enhancement",
      ],
    },
  },
  {
    id: "srv-engine",
    title: {
      ar: "حوض الموتور وإضافات",
      en: "Engine Bay and Extras",
    },
    description: {
      ar: "تنظيف حوض الموتور، ترميم الفوانيس، إزالة وبر الحيوانات، ومعالجة الروائح. الشغل الصغير اللي بيعمل فرق كبير.",
      en: "Engine bay cleaning, headlight restoration, pet hair removal, and odor treatment. The small jobs that make a big difference.",
    },
    image: "/images/service_6.webp",
    priceFrom: 49,
    duration: {
      ar: "1 ساعة",
      en: "1 hour",
    },
    includes: {
      ar: [
        "إزالة الشحوم وتلميع حوض الموتور",
        "ترميم وتلميع الفوانيس",
        "إزالة وبر الحيوانات من الفرش",
        "معالجة الروائح بالأوزون",
        "إزالة بقايا الحشرات والقطران",
      ],
      en: [
        "Engine bay degreased and dressed",
        "Headlight restoration",
        "Pet hair removal",
        "Odor treatment (ozone)",
        "Bug and tar removal",
      ],
    },
  },
];
