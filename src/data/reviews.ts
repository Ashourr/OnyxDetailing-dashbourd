export type ReviewStatus = "pending" | "approved";

export interface ReviewItem {
  id: string;
  name: string;
  car: string;
  avatar?: string;
  stars: number;
  text: string;
  date: string;
  status: ReviewStatus;
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  // ===== Incoming / Pending Reviews =====
  {
    id: "rev-pending-1",
    name: "خالد المنصور",
    car: "مرسيدس E300 2023",
    avatar: "/images/avatars_1.webp",
    stars: 5,
    text: "الفريق وصل في الميعاد بالظبط والنتيجة فوق الممتازة. الصالون رجع كأنه جديد تماماً والطلاء بيلمع بشكل مش طبيعي.",
    date: "اليوم · 11:20 ص",
    status: "pending",
  },
  {
    id: "rev-pending-2",
    name: "Emily Carter",
    car: "2023 Porsche Macan",
    avatar: "/images/avatars_2.webp",
    stars: 5,
    text: "Super convenient mobile setup. They brought water and power right to my office parking spot and left my SUV spotless inside and out.",
    date: "اليوم · 09:45 ص",
    status: "pending",
  },
  {
    id: "rev-pending-3",
    name: "طارق حسن",
    car: "تويوتا لاندكروزر 2022",
    avatar: "/images/avatars_3.webp",
    stars: 4,
    text: "تنظيف داخلي ممتاز جداً وإزالة البقع من الفرش كانت احترافية. أنصح بالتعامل معاهم بشدة.",
    date: "أمس · 05:15 م",
    status: "pending",
  },
  {
    id: "rev-pending-4",
    name: "Daniel Brooks",
    car: "2021 Audi Q7",
    stars: 5,
    text: "Best paint correction in Phoenix. All swirl marks from automatic car washes are completely gone.",
    date: "أمس · 02:30 م",
    status: "pending",
  },

  // ===== Approved / Published Reviews =====
  {
    id: "rev-approved-1",
    name: "ماركوس ت.",
    car: "تسلا موديل 3 2021",
    avatar: "/images/avatars_1.webp",
    stars: 5,
    text: "حجزت التنظيف الشامل وأنا شغال من البيت. نزلت الساعة 4 ووقفت مذهول في المدخل. الصالون مش باين كده من يوم ما استلمتها من المعرض.",
    date: "2026-08-10",
    status: "approved",
  },
  {
    id: "rev-approved-2",
    name: "أليسا ر.",
    car: "هوندا CR-V 2019",
    avatar: "/images/avatars_2.webp",
    stars: 5,
    text: "كلبتين وطفل صغير. كنت محرجة أوريهم الكنبة الخلفية. صفر أحكام، وكل شعرة اتشالت. تستاهل كل دولار.",
    date: "2026-08-06",
    status: "approved",
  },
  {
    id: "rev-approved-3",
    name: "ديف ب.",
    car: "بي إم دبليو M340i 2020",
    avatar: "/images/avatars_3.webp",
    stars: 5,
    text: "علامات الغسيل الدائري من سنين مغسلة البنزين اختفت تماماً. وروني بانل تجريبي الأول عشان أعرف بالظبط بدفع فلوس في إيه.",
    date: "2026-08-01",
    status: "approved",
  },
  {
    id: "rev-approved-4",
    name: "سارة ك.",
    car: "مازدا CX-5 2022",
    avatar: "/images/avatars_4.webp",
    stars: 5,
    text: "عملت سيراميك في مارس. دلوقتي أغسطس في فينيكس والعربية لسه بتطرد المياه زي أول يوم. أيام الغسيل بقت من ساعة لربع ساعة.",
    date: "2026-07-25",
    status: "approved",
  },
  {
    id: "rev-approved-5",
    name: "جيمز أ.",
    car: "F-150 2018",
    avatar: "/images/avatars_1.webp",
    stars: 5,
    text: "بيبعتولك رسالة وهما في الطريق، بيوصلوا في الوقت، والعربية بتبقى أحسن من يوم ما اشتريتها. دي المراجعة كلها.",
    date: "2026-07-19",
    status: "approved",
  },
  {
    id: "rev-approved-6",
    name: "نينا ف.",
    car: "أكورد 2016",
    avatar: "/images/avatars_2.webp",
    stars: 5,
    text: "الفوانيس كانت معتمة لدرجة إني ماخدتش بالي قد إيه السواقة بالليل بقت صعبة. عشرين دقيقة ترميم وبقت كأن حد ولّع النور العالي.",
    date: "2026-07-12",
    status: "approved",
  },
];
