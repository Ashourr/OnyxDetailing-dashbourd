import type { LocalizedText } from "./types";

export interface QuestionItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const INITIAL_QUESTIONS: QuestionItem[] = [
  {
    id: "faq-time",
    question: {
      ar: "التنظيف بياخد وقت قد إيه؟",
      en: "How long does a detail take?",
    },
    answer: {
      ar: "الغسيل الدوري حوالي 45 دقيقة. التنظيف الشامل بياخد 3 لـ 4 ساعات. السيراميك محتاج العربية معانا يوم كامل. بنقولك المدة بالظبط وقت الحجز.",
      en: "Maintenance wash is about 45 minutes. A full detail takes 3 to 4 hours. Ceramic coating needs the car with us for a full day. We will tell you the exact window when you book.",
    },
  },
  {
    id: "faq-water",
    question: {
      ar: "أنا محتاج أوفر مياه أو كهرباء؟",
      en: "Do I need to provide water or power?",
    },
    answer: {
      ar: "لأ. عربيتنا فيها تانك مياه ومولد كهرباء. مش محتاج تعمل حاجة غير إنك تسيب مساحة في المدخل.",
      en: "No. Our van carries its own water tank and generator. You do not need to do anything except leave us a little space in the driveway.",
    },
  },
  {
    id: "faq-rain",
    question: {
      ar: "لو نزل مطر؟",
      en: "What if it rains?",
    },
    answer: {
      ar: "لو في توقعات مطر في وقت الحجز، بنبعتلك رسالة الليلة اللي قبلها ونأجل ببلاش. في فينيكس نادر، بس بنفضل نأجل بدل نستعجل الشغل.",
      en: "If rain is forecasted for your time window, we text you the night before to reschedule at no charge. In Phoenix it is rare, but we would rather move you than rush the work.",
    },
  },
  {
    id: "faq-ceramic",
    question: {
      ar: "السيراميك يستاهل في أريزونا؟",
      en: "Is ceramic coating worth it in Arizona?",
    },
    answer: {
      ar: "أيوه. الشمس والحرارة هنا قاسيين على الطلاء. السيراميك الجيد بيحمي الطبقة الشفافة من الأكسدة ويسهل الغسيل الأسبوعي. بنستخدم بس منتجات معتمدة للظروف الصحراوية.",
      en: "Yes. The UV and heat here are brutal on paint. A quality ceramic coat keeps the clear coat from oxidizing and makes weekly washes much easier. We only use products rated for desert conditions.",
    },
  },
  {
    id: "faq-payment",
    question: {
      ar: "بدفع إزاي؟",
      en: "How do I pay?",
    },
    answer: {
      ar: "كارت أو كاش، بعد المراجعة. مش بناخد عربون ولا دفعة مقدمة. بتدفع بس لما تشوف العربية خلصت وتبقى راضي.",
      en: "Card or cash, after the walkaround. We do not take deposits or prepayments. You only pay when you have seen the finished car and you are happy with it.",
    },
  },
];
