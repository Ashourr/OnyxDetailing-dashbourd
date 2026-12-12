export type PeriodKey = "weekly" | "monthly" | "yearly";

export type BookingStatus = "completed" | "in_progress" | "confirmed" | "pending";

export interface BookingRecord {
  id: string;
  customer: string;
  phone: string;
  vehicle: string;
  size: "سيدان" | "SUV" | "حجم كبير";
  service: string;
  city: string;
  date: string;
  time: string;
  price: number;
  status: BookingStatus;
}

export interface RevenuePoint {
  label: string;
  revenue: number;
  bookings: number;
}

export interface ServiceMetric {
  key: string;
  name: string;
  bookings: number;
  revenue: number;
  share: number;
}

export interface PeriodStats {
  revenue: string;
  revenueTrend: string;
  bookings: string;
  bookingsTrend: string;
  avgTicket: string;
  avgTicketTrend: string;
  completionRate: string;
  completionDetail: string;
  chart: RevenuePoint[];
}

export const PERIOD_STATS: Record<PeriodKey, PeriodStats> = {
  weekly: {
    revenue: "$6,840",
    revenueTrend: "+14.2%",
    bookings: "34",
    bookingsTrend: "+9.6%",
    avgTicket: "$201",
    avgTicketTrend: "+4.1%",
    completionRate: "94.1%",
    completionDetail: "32 من 34 زيارة مكتملة",
    chart: [
      { label: "السبت", revenue: 920, bookings: 5 },
      { label: "الأحد", revenue: 410, bookings: 2 },
      { label: "الاثنين", revenue: 1180, bookings: 6 },
      { label: "الثلاثاء", revenue: 890, bookings: 4 },
      { label: "الأربعاء", revenue: 1340, bookings: 6 },
      { label: "الخميس", revenue: 1120, bookings: 6 },
      { label: "الجمعة", revenue: 980, bookings: 5 },
    ],
  },
  monthly: {
    revenue: "$28,450",
    revenueTrend: "+18.4%",
    bookings: "148",
    bookingsTrend: "+12.1%",
    avgTicket: "$192",
    avgTicketTrend: "+5.7%",
    completionRate: "96.6%",
    completionDetail: "143 من 148 زيارة مكتملة",
    chart: [
      { label: "أسبوع 1", revenue: 6250, bookings: 33 },
      { label: "أسبوع 2", revenue: 7180, bookings: 38 },
      { label: "أسبوع 3", revenue: 6890, bookings: 36 },
      { label: "أسبوع 4", revenue: 8130, bookings: 41 },
    ],
  },
  yearly: {
    revenue: "$318,900",
    revenueTrend: "+26.8%",
    bookings: "1,642",
    bookingsTrend: "+21.3%",
    avgTicket: "$194",
    avgTicketTrend: "+6.4%",
    completionRate: "97.4%",
    completionDetail: "1,599 زيارة بتقييم 4.9★",
    chart: [
      { label: "يناير", revenue: 21400, bookings: 112 },
      { label: "فبراير", revenue: 22900, bookings: 118 },
      { label: "مارس", revenue: 26800, bookings: 138 },
      { label: "أبريل", revenue: 28100, bookings: 145 },
      { label: "مايو", revenue: 29400, bookings: 152 },
      { label: "يونيو", revenue: 27600, bookings: 142 },
      { label: "يوليو", revenue: 24900, bookings: 129 },
      { label: "أغسطس", revenue: 25800, bookings: 133 },
      { label: "سبتمبر", revenue: 27900, bookings: 144 },
      { label: "أكتوبر", revenue: 30200, bookings: 156 },
      { label: "نوفمبر", revenue: 28450, bookings: 148 },
      { label: "ديسمبر", revenue: 25450, bookings: 125 },
    ],
  },
};

export const SERVICE_METRICS: readonly ServiceMetric[] = [
  {
    key: "full",
    name: "تنظيف شامل",
    bookings: 56,
    revenue: 11420,
    share: 38,
  },
  {
    key: "ceramic",
    name: "طلاء سيراميك",
    bookings: 14,
    revenue: 9980,
    share: 35,
  },
  {
    key: "paint",
    name: "تصحيح الطلاء",
    bookings: 12,
    revenue: 4188,
    share: 15,
  },
  {
    key: "interior",
    name: "تنظيف داخلي عميق",
    bookings: 28,
    revenue: 3612,
    share: 13,
  },
  {
    key: "exterior",
    name: "تنظيف خارجي ودوري",
    bookings: 38,
    revenue: 2940,
    share: 10,
  },
] as const;

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: "ONX-4821",
    customer: "ماركوس ت.",
    phone: "(555) 231-8840",
    vehicle: "تسلا موديل 3 2023",
    size: "سيدان",
    service: "تنظيف شامل",
    city: "سكوتسديل",
    date: "اليوم",
    time: "09:30 ص",
    price: 189,
    status: "completed",
  },
  {
    id: "ONX-4822",
    customer: "سارة ك.",
    phone: "(555) 419-2031",
    vehicle: "بورش كايين 2024",
    size: "SUV",
    service: "طلاء سيراميك",
    city: "فينيكس",
    date: "اليوم",
    time: "11:00 ص",
    price: 799,
    status: "in_progress",
  },
  {
    id: "ONX-4823",
    customer: "ديف ب.",
    phone: "(555) 804-1129",
    vehicle: "بي إم دبليو M340i",
    size: "سيدان",
    service: "تصحيح الطلاء",
    city: "تيمبي",
    date: "اليوم",
    time: "02:00 م",
    price: 349,
    status: "confirmed",
  },
  {
    id: "ONX-4824",
    customer: "أليسا ر.",
    phone: "(555) 662-9410",
    vehicle: "كاديلاك إسكاليد 2022",
    size: "حجم كبير",
    service: "تنظيف داخلي عميق",
    city: "تشاندلر",
    date: "غداً",
    time: "10:00 ص",
    price: 169,
    status: "pending",
  },
  {
    id: "ONX-4825",
    customer: "روبرت ك.",
    phone: "(555) 391-5504",
    vehicle: "مرسيدس CLS سوداء",
    size: "سيدان",
    service: "تنظيف شامل",
    city: "ميسا",
    date: "غداً",
    time: "01:30 م",
    price: 189,
    status: "confirmed",
  },
  {
    id: "ONX-4826",
    customer: "نينا ف.",
    phone: "(555) 774-0921",
    vehicle: "هوندا CR-V 2021",
    size: "SUV",
    service: "غسيل دوري",
    city: "جيلبرت",
    date: "أمس",
    time: "04:00 م",
    price: 79,
    status: "completed",
  },
];

export const ACTIVE_CREWS = [
  {
    id: "van-1",
    name: "وحدة أونيكس #01",
    lead: "كريم وأحمد",
    city: "فينيكس · وسط المدينة",
    currentJob: "طلاء سيراميك — بورش كايين",
    progress: 68,
    status: "في موقع العميل",
  },
  {
    id: "van-2",
    name: "وحدة أونيكس #02",
    lead: "عمر ويوسف",
    city: "تيمبي · شمال الوادي",
    currentJob: "في الطريق — تصحيح طلاء BMW",
    progress: 35,
    status: "متجه للموعد",
  },
] as const;

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export const RECENT_NOTIFICATIONS: readonly NotificationItem[] = [
  {
    id: "n1",
    title: "حجز جديد لطلاء سيراميك",
    detail: "سارة ك. حجزت بورش كايين في فينيكس ($799)",
    time: "منذ 12 دقيقة",
    unread: true,
  },
  {
    id: "n2",
    title: "تم إكمال زيارة بتقييم 5 نجوم",
    detail: "ماركوس ت. قيّم خدمة التنظيف الشامل 5/5",
    time: "منذ ساعة",
    unread: true,
  },
  {
    id: "n3",
    title: "تذكير جدول الغد",
    detail: "لديك 4 حجوزات مؤكدة في سكوتسديل وتشاندلر",
    time: "منذ 3 ساعات",
    unread: false,
  },
];
