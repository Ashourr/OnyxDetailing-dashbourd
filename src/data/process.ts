import type { LocalizedText } from "./types";

export interface ProcessStepItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const INITIAL_PROCESS_STEPS: ProcessStepItem[] = [
  {
    id: "step-01",
    number: "01",
    title: {
      ar: "احجز أونلاين",
      en: "Book online",
    },
    description: {
      ar: "اختار باكدج ووقت مناسب. دقيقتين، مفيش مكالمات ولا عربون.",
      en: "Pick a package and a time window. Two minutes, no phone tag, no deposit.",
    },
  },
  {
    id: "step-02",
    number: "02",
    title: {
      ar: "بنوصل",
      en: "We arrive",
    },
    description: {
      ar: "بنبعتلك تحديثات في الطريق. بنجهز شغلنا في مدخل بيتك بمياه وكهرباء خاصة بينا.",
      en: "Text updates on the way. We set up in your driveway with our own water and power.",
    },
  },
  {
    id: "step-03",
    number: "03",
    title: {
      ar: "بنلمّع",
      en: "We detail",
    },
    description: {
      ar: "التنظيف الكامل، بانل بانل، وإنت مشغول في يومك.",
      en: "The full treatment, panel by panel, while you get on with your day.",
    },
  },
  {
    id: "step-04",
    number: "04",
    title: {
      ar: "المراجعة",
      en: "Walkaround",
    },
    description: {
      ar: "بتتفقد الشغل معانا. الدفع بيحصل بس لما تكون راضي.",
      en: "You inspect the work with us. Payment happens only when you are happy.",
    },
  },
];
