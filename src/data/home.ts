import type { LocalizedText } from "./types";

export interface HomeHeroContent {
  id: string;
  image: string;
  title: LocalizedText;
  description: LocalizedText;
  updatedAt: string;
}

export const INITIAL_HOME_HERO: HomeHeroContent = {
  id: "hero-main",
  image: "/images/hero.webp",
  title: {
    ar: "تلميع سيارات في فينيكس، يتم على أكمل وجه في مدخل منزلك.",
    en: "Car detailing in Phoenix, done right in your driveway.",
  },
  description: {
    ar: "أونيكس بيجيب استوديو التلميع الكامل لحد باب بيتك أو مكتبك. مياه، كهرباء، وظل — كل حاجة متوفرة. رضا مضمون في كل زيارة، من 2019.",
    en: "Onyx brings the full detail studio to your home or office. Water, power, and shade included. Satisfaction guaranteed on every visit, since 2019.",
  },
  updatedAt: "اليوم",
};
