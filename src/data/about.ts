import type { LocalizedList, LocalizedText } from "./types";

export interface AboutContent {
  id: string;
  image: string;
  title: LocalizedText;
  description: LocalizedText;
  features: LocalizedList;
  updatedAt: string;
}

export const INITIAL_ABOUT_CONTENT: AboutContent = {
  id: "about-main",
  image: "/images/why-onyx.webp",
  title: {
    ar: "تلميع بجودة المحلات، من غير ما تروح لمحل.",
    en: "Shop-quality detailing, without the shop.",
  },
  description: {
    ar: 'إنك تسيب عربيتك في مكان يوم كامل دي حاجة مرهقة. عشان كده شلنا كلمة "مكان". عربية أونيكس فيها مياه، كهرباء، وكل المنتجات اللي بنستخدمها — ونفس الفريق المكون من اتنين بيتعامل مع عربيتك في كل زيارة.',
    en: "Dropping your car somewhere for a day is a chore. So we removed the somewhere. Our van carries water, power, and every product we use, and the same two-person crew handles your car every visit.",
  },
  features: {
    ar: [
      "بنوصل لحد بيتك أو مكتبك",
      "مياه وكهرباء متوفرة، مش محتاج تجهز حاجة",
      "فريق مرخص، مؤمّن عليه، ومُفحوص أمنياً",
      "بتوافق على العربية قبل ما تدفع أي مليم",
    ],
    en: [
      "We come to your home or office",
      "Water and power included, nothing needed from you",
      "Licensed, insured, and background-checked crew",
      "Walkaround approval before you pay a dollar",
    ],
  },
  updatedAt: "اليوم",
};
