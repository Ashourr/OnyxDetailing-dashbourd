import type { LocalizedText } from "./types";

export interface BlogContentBlock {
  type: "h2" | "p";
  text: string;
}

export interface BlogPostItem {
  id: string;
  image: string;
  date: string;
  readMinutes: number;
  title: LocalizedText;
  description: LocalizedText;
  content: {
    ar: BlogContentBlock[];
    en: BlogContentBlock[];
  };
}

export const BLOG_IMAGE_PRESETS = [
  { label: "جدول التلميع", src: "/images/detail-schedule.webp" },
  { label: "السيراميك والشمع", src: "/images/ceramic-vs-wax.webp" },
  { label: "عادات الطلاء", src: "/images/paint-habits.webp" },
  { label: "أول تلميع متنقل", src: "/images/why-onyx.webp" },
  { label: "تنظيف شامل", src: "/images/service_3.webp" },
  { label: "طلاء سيراميك", src: "/images/service_4.webp" },
] as const;

export const INITIAL_BLOG_POSTS: BlogPostItem[] = [
  {
    id: "blog-schedule",
    image: "/images/detail-schedule.webp",
    date: "2026-08-12",
    readMinutes: 4,
    title: {
      ar: "كل قد إيه المفروض تعمل تلميع لعربيتك في أريزونا؟",
      en: "How often should you detail your car in Arizona?",
    },
    description: {
      ar: "شمس فينيكس قاسية على الطلاء والفرش الداخلي. ده جدول صيانة واقعي بيحافظ على عربيتك من غير ما تدفع زيادة.",
      en: "Phoenix sun is brutal on paint and interiors. Here is a realistic maintenance schedule that keeps your car protected without overpaying.",
    },
    content: {
      ar: [
        {
          type: "p",
          text: "في أغلب المدن، الغسيل الشهري بيكفي. لكن في فينيكس، الأشعة فوق البنفسجية العالية، الغبار الصحراوي، وحرارة الصيف اللي بتعدّي 45 درجة بيخلوا الطلاء والجلد الداخلي يتأثروا بسرعة مضاعفة.",
        },
        { type: "h2", text: "الغسيل الدوري: كل 2 لـ 4 أسابيع" },
        {
          type: "p",
          text: "غسيل رغوي يدوي منتظم بيشيل الغبار الناعم وبقايا الطريق قبل ما تلزق في الطبقة الشفافة أو تعمل علامات دائرية مع المسح.",
        },
        { type: "h2", text: "حماية الطلاء وتغذية الصالون: كل 3 لـ 4 شهور" },
        {
          type: "p",
          text: "طبقة السيلانت أو الحماية اليدوية بتضعف تحت شمس أريزونا خلال 3 شهور تقريباً. تجديدها مع تغذية الجلد والتابلوه بيمنع التشقق والبهتان تماماً.",
        },
        { type: "h2", text: "التنظيف الشامل العميق: مرتين في السنة" },
        {
          type: "p",
          text: "مرة قبل الصيف ومرة بعده. التوقيت ده بيجهز الطلاء والفرش لأصعب شهور السنة، ولو عامل طلاء سيراميك بتحتاج بس صيانة خفيفة كل 6 شهور عشان يفضل زي أول يوم.",
        },
      ],
      en: [
        {
          type: "p",
          text: "In mild climates, an occasional wash is enough. In Phoenix, intense UV rays, fine desert dust, and summer heat above 110°F accelerate clear-coat oxidation and dry out leather twice as fast.",
        },
        { type: "h2", text: "Maintenance wash: every 2 to 4 weeks" },
        {
          type: "p",
          text: "A safe foam hand wash removes abrasive desert dust and road film before it bonds to the clear coat or turns into swirl marks.",
        },
        {
          type: "h2",
          text: "Sealant & interior conditioning: every 3 to 4 months",
        },
        {
          type: "p",
          text: "Traditional paint sealants break down under desert UV in roughly three months. Reapplying protection and conditioning leather prevents cracking and fading.",
        },
        { type: "h2", text: "Full deep detail: twice a year" },
        {
          type: "p",
          text: "Once before summer peaks and once after monsoon season. If your vehicle is ceramic coated, a light semi-annual decon wash keeps the coating performing like day one.",
        },
      ],
    },
  },
  {
    id: "blog-ceramic",
    image: "/images/ceramic-vs-wax.webp",
    date: "2026-07-28",
    readMinutes: 5,
    title: {
      ar: "السيراميك ولا الشمع: الفرق الحقيقي إيه؟",
      en: "Ceramic coating vs wax: what the difference really is",
    },
    description: {
      ar: "واحد بيعيش أسابيع والتاني بيعيش سنين. شرح بسيط لإنت بتدفع فلوس في إيه بالظبط.",
      en: "One lasts weeks, the other lasts years. A plain-English breakdown of what you are actually paying for.",
    },
    content: {
      ar: [
        {
          type: "p",
          text: "الاتنين بيخلوا عربيتك تلمع وتطرد المياه، لكن طريقة عملهم وعمرهم الافتراضي مختلفين تماماً. فهم الفرق بيوفرلك فلوس ويخليك تختار الأنسب لاستخدامك.",
        },
        { type: "h2", text: "الشمع الطبيعي والسيلانت" },
        {
          type: "p",
          text: "الشمع بيبقى طبقة سطحية فوق الطلاء بتدي لمعة دافية حلوة، لكنها بتدوب بسرعة مع الحرارة والغسيل — في فينيكس عمرها غالباً من 4 لـ 8 أسابيع بس.",
        },
        { type: "h2", text: "طلاء السيراميك الاحترافي" },
        {
          type: "p",
          text: "السيراميك بيرتبط كيميائياً بالطبقة الشفافة للطلاء ويعمل درع صلب مقاوم للأشعة فوق البنفسجية والمواد الكيميائية والأوساخ لمدة سنتين لخمس سنين مع الصيانة البسيطة.",
        },
        { type: "h2", text: "تختار إيه؟" },
        {
          type: "p",
          text: "لو ناوي تحتفظ بعربيتك أكتر من سنتين وبتحب الغسيل السريع واللمعة الزجاجية الدائمة، السيراميك استثمار ممتاز. أما لو بتبيع قريب أو عاوز تلميع سريع بميزانية أقل، التنظيف الشامل مع السيلانت هيكون اختيار ذكي.",
        },
      ],
      en: [
        {
          type: "p",
          text: "Both add gloss and make water bead off your paint, but how they bond and how long they survive Arizona heat are worlds apart.",
        },
        { type: "h2", text: "Traditional wax & polymer sealants" },
        {
          type: "p",
          text: "Wax sits on top of the clear coat and delivers a warm shine, yet desert temperatures quickly melt it away—typically lasting 4 to 8 weeks in Phoenix.",
        },
        { type: "h2", text: "Professional ceramic coating" },
        {
          type: "p",
          text: "A true SiO2 ceramic coating bonds chemically with your clear coat, forming a hydrophobic, UV-resistant shield that lasts 2 to 5+ years with simple hand washes.",
        },
        { type: "h2", text: "Which one makes sense for you?" },
        {
          type: "p",
          text: "If you plan to keep your car for years and want effortless wash days with deep glass-like gloss, ceramic coating pays off. If you prefer a lower upfront cost, a Full Detail with sealant is the smart pick.",
        },
      ],
    },
  },
  {
    id: "blog-habits",
    image: "/images/paint-habits.webp",
    date: "2026-07-10",
    readMinutes: 3,
    title: {
      ar: "5 عادات بتدمر طلاء عربيتك من غير ما تحس",
      en: "5 habits that quietly ruin your paint",
    },
    description: {
      ar: "معظم تلف الطلاء مش بيجي من حوادث. بيجي من روتين يومي شكله عادي. دي الخمسة اللي بنشوفهم أكتر.",
      en: "Most paint damage does not come from accidents. It comes from routines that feel harmless. Here are the five we see most.",
    },
    content: {
      ar: [
        {
          type: "p",
          text: "تقريباً كل طلاء بندور عليه وبنصلحه بيلف ويفقد لمعته أو بيتأثر، سببه في الأصل شوية عادات بسيطة.",
        },
        { type: "h2", text: "1. غسيل الفرش الأوتوماتيك" },
        {
          type: "p",
          text: "الفرش اللي بتلف دي بتنقل الرمل من كل عربية قبلك. دي أكتر حاجة بتعمل العلامات الدائرية اللي بنشوفها.",
        },
        { type: "h2", text: "2. سطل واحد وإسفنجة قديمة" },
        {
          type: "p",
          text: "الغسيل بسطل واحد بيرجع التراب اللي شلته يتحك في الطلاء تاني. سطلين وقفاز غسيل مناسب بيحلوا المشكلة دي بـ 10 دولار.",
        },
        { type: "h2", text: "3. إنك تسيب زرق الطيور" },
        {
          type: "p",
          text: "زرق الطيور فيه أحماض بتحفر في الطبقة الشفافة في ساعات، خصوصاً في حر الصيف. خلي في الشنطة سبراي سريع وقماش مايكروفايبر.",
        },
      ],
      en: [
        {
          type: "p",
          text: "Almost every swirled, dull, or etched paint job we correct traces back to the same handful of habits.",
        },
        { type: "h2", text: "1. Automatic brush washes" },
        {
          type: "p",
          text: "Those spinning brushes carry grit from every car before yours. They are the single biggest source of swirl marks we see.",
        },
        { type: "h2", text: "2. One bucket and an old sponge" },
        {
          type: "p",
          text: "Washing with a single bucket grinds the dirt you just removed straight back into the paint. Two buckets and a proper mitt fix this for ten dollars.",
        },
        { type: "h2", text: "3. Letting bird droppings sit" },
        {
          type: "p",
          text: "Droppings are acidic and etch clear coat in hours, especially in summer heat. Carry a quick detailer and a microfiber in the trunk.",
        },
      ],
    },
  },
  {
    id: "blog-first-detail",
    image: "/images/why-onyx.webp",
    date: "2026-06-22",
    readMinutes: 4,
    title: {
      ar: "إيه اللي تتوقعه من أول تلميع متنقل ليك",
      en: "What to expect from your first mobile detail",
    },
    description: {
      ar: "عمرك ما حجزت تلميع متنقل قبل كده؟ دي بالظبط طريقة الزيارة، من الرسالة قبل ما نوصل لحد المراجعة النهائية.",
      en: "Never booked a mobile detail before? Here is exactly how a visit works, from the text before we arrive to the final walkaround.",
    },
    content: {
      ar: [
        {
          type: "p",
          text: "فكرة إن استوديو التلميع يجيلك لحد البيت ممكن تبان جديدة لو متعود تروح مغسلة. الحقيقة إنها أسهل وأريح بكتير مما تتخيل.",
        },
        { type: "h2", text: "قبل ما نوصل بـ 20 دقيقة" },
        {
          type: "p",
          text: "بنبعتلك رسالة تأكيد وإحنا في الطريق عشان تبقى عارف ميعاد وصولنا بالظبط. مش محتاج تفضي غير مكان العربية في المدخل أو الجراج.",
        },
        { type: "h2", text: "تجهيز كامل بمياهنا وكهربتنا" },
        {
          type: "p",
          text: "عربيتنا المجهزة فيها تانك مياه نقية ومولد كهرباء هادي ومظلة لو الشمس مباشرة. بنراجع معاك حالة العربية وأي ملاحظات خاصة قبل ما نبدأ.",
        },
        { type: "h2", text: "المراجعة النهائية قبل الدفع" },
        {
          type: "p",
          text: "لما نخلص، بتلف معانا حول العربية وتراجع كل تفصيلة جوه وبره. مبتدفعش أي مبلغ غير لما تكون راضي 100% عن النتيجة.",
        },
      ],
      en: [
        {
          type: "p",
          text: "Having a full detailing studio pull up to your driveway feels effortless once you try it. Here is how a typical Onyx appointment unfolds.",
        },
        { type: "h2", text: "20 minutes before arrival" },
        {
          type: "p",
          text: "We text you an on-the-way update so there is zero guesswork. All we need is room to park near your vehicle and access to the keys.",
        },
        { type: "h2", text: "Self-contained studio setup" },
        {
          type: "p",
          text: "Our van carries deionized water, quiet power, and pop-up shade when needed. We do a quick pre-inspection with you so any trouble spots get extra focus.",
        },
        { type: "h2", text: "Final walkaround before you pay" },
        {
          type: "p",
          text: "When we finish, we walk around the vehicle together inside and out. You only pay once you inspect the results and are 100% thrilled.",
        },
      ],
    },
  },
];
