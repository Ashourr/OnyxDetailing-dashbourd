import type { LocalizedList, LocalizedText } from "./types";

export interface PricingPackageItem {
  id: string;
  title: LocalizedText;
  priceUnit: LocalizedText;
  prices: {
    sedan: number;
    suv: number;
  };
  features: LocalizedList;
  featured?: boolean;
}

export interface PricingAddonItem {
  id: string;
  label: LocalizedText;
  price: number;
}

export const INITIAL_PRICING_PACKAGES: PricingPackageItem[] = [
  {
    id: "pkg-wash",
    title: {
      ar: "غسيل دوري",
      en: "Maintenance Wash",
    },
    priceUnit: {
      ar: "للزيارة",
      en: "per visit",
    },
    prices: {
      sedan: 59,
      suv: 79,
    },
    featured: false,
    features: {
      ar: [
        "غسيل رغوي يدوي وتجفيف",
        "تلميع الجنوط والكاوتش",
        "تنظيف داخلي بالمكنسة ومسح",
        "زجاج من الداخل والخارج",
        "مثالي على جدول شهري",
      ],
      en: [
        "Foam hand wash and dry",
        "Wheels and tires dressed",
        "Interior vacuum and wipe-down",
        "Glass inside and out",
        "Great on a monthly schedule",
      ],
    },
  },
  {
    id: "pkg-full",
    title: {
      ar: "تنظيف شامل",
      en: "Full Detail",
    },
    priceUnit: {
      ar: "للزيارة",
      en: "per visit",
    },
    prices: {
      sedan: 189,
      suv: 229,
    },
    featured: true,
    features: {
      ar: [
        "كل حاجة في الغسيل الدوري",
        "طين تنظيف وطبقة حماية للطلاء",
        "تنظيف داخلي بالبخار والشامبو",
        "تنظيف وتغذية الجلد",
        "مسح حوض الموتور متضمن",
      ],
      en: [
        "Everything in Maintenance Wash",
        "Clay bar and paint sealant",
        "Interior steam and shampoo",
        "Leather cleaned and conditioned",
        "Engine bay wipe-down included",
      ],
    },
  },
  {
    id: "pkg-ceramic",
    title: {
      ar: "طلاء سيراميك",
      en: "Ceramic Coating",
    },
    priceUnit: {
      ar: "للزيارة",
      en: "per visit",
    },
    prices: {
      sedan: 699,
      suv: 799,
    },
    featured: false,
    features: {
      ar: [
        "تحضير الطلاء بالتلميع الآلي",
        "طلاء سيراميك احترافي",
        "حماية من UV والمياه لسنين",
        "أيام غسيل أسهل بكتير",
        "متابعة بعد أسبوعين",
      ],
      en: [
        "Machine polish preparation",
        "Professional ceramic coating",
        "Years of UV and water protection",
        "Dramatically easier wash days",
        "Two-week follow-up included",
      ],
    },
  },
];

export const INITIAL_PRICING_ADDONS: PricingAddonItem[] = [
  {
    id: "addon-pet-hair",
    label: { ar: "إزالة وبر الحيوانات", en: "Pet hair removal" },
    price: 39,
  },
  {
    id: "addon-headlight",
    label: { ar: "ترميم الفوانيس", en: "Headlight restoration" },
    price: 79,
  },
  {
    id: "addon-engine-bay",
    label: { ar: "تنظيف حوض الموتور", en: "Engine bay detail" },
    price: 49,
  },
  {
    id: "addon-odor",
    label: { ar: "معالجة الروائح والدخان", en: "Odor and smoke treatment" },
    price: 59,
  },
  {
    id: "addon-ozone",
    label: { ar: "تجديد داخلي بالأوزون", en: "Interior ozone refresh" },
    price: 45,
  },
  {
    id: "addon-wheel-ceramic",
    label: { ar: "سيراميك للجنوط", en: "Wheel ceramic coat" },
    price: 99,
  },
];
