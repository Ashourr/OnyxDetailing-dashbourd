"use client";

import { useState, useMemo, useEffect } from "react";
import {
  DollarSign,
  CalendarCheck2,
  TrendingUp,
  CheckCircle2,
  Star,
  MapPin,
  Clock,
  Truck,
  Sparkles,
  ArrowUpLeft,
  ArrowUpRight,
  Car,
} from "lucide-react";
import {
  ACTIVE_CREWS,
  PERIOD_STATS,
  SERVICE_METRICS,
  localizeBookingValue,
  type BookingRecord,
  type BookingStatus,
  type PeriodKey,
} from "@/data/dashboard";
import { useDashboardContent } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import RevenueChart from "./RevenueChart";
import QuickBookingModal from "./QuickBookingModal";

interface DashboardOverviewProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
  onPendingCountChange: (count: number) => void;
}

const SERVICE_EN: Record<string, string> = {
  full: "Full Detail",
  ceramic: "Ceramic Coating",
  paint: "Paint Correction",
  interior: "Interior Deep Clean",
  exterior: "Exterior & Maintenance",
};

const STATUS_META: Record<
  BookingStatus,
  { ar: string; en: string; badgeClass: string; dotClass: string }
> = {
  completed: {
    ar: "مكتمل",
    en: "Completed",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    dotClass: "bg-emerald-500",
  },
  in_progress: {
    ar: "قيد التنفيذ",
    en: "In Progress",
    badgeClass:
      "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    dotClass: "bg-cyan-400 animate-pulse",
  },
  confirmed: {
    ar: "مؤكد",
    en: "Confirmed",
    badgeClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    dotClass: "bg-sky-400",
  },
  pending: {
    ar: "معلق",
    en: "Pending",
    badgeClass:
      "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dotClass: "bg-amber-400",
  },
};

export default function DashboardOverview({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
  onPendingCountChange,
}: DashboardOverviewProps) {
  const { bookings, addBooking, updateBookingStatus } = useDashboardContent();
  const { isEn, pick } = useLocale();
  const [period, setPeriod] = useState<PeriodKey>("monthly");
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>(
    "all",
  );

  const stats = PERIOD_STATS[period];
  const TrendArrow = isEn ? ArrowUpRight : ArrowUpLeft;

  const periodLabels: { key: PeriodKey; label: string }[] = [
    { key: "weekly", label: pick("أسبوعي", "Weekly") },
    { key: "monthly", label: pick("شهري", "Monthly") },
    { key: "yearly", label: pick("سنوي", "Yearly") },
  ];

  const filterTabs: { key: "all" | BookingStatus; label: string }[] = [
    { key: "all", label: pick("الكل", "All") },
    { key: "in_progress", label: pick("قيد التنفيذ", "In Progress") },
    { key: "confirmed", label: pick("مؤكد", "Confirmed") },
    { key: "pending", label: pick("معلق", "Pending") },
    { key: "completed", label: pick("مكتمل", "Completed") },
  ];

  const pendingCount = useMemo(
    () => bookings.filter((b) => b.status === "pending").length,
    [bookings],
  );

  useEffect(() => {
    onPendingCountChange(pendingCount);
  }, [pendingCount, onPendingCountChange]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus =
        statusFilter === "all" || b.status === statusFilter;
      const matchesQuery =
        !q ||
        b.customer.toLowerCase().includes(q) ||
        b.vehicle.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.service.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, statusFilter, searchQuery]);

  const handleStatusChange = (id: string, nextStatus: BookingStatus) => {
    updateBookingStatus(id, nextStatus);
  };

  const handleCreateBooking = (newBooking: BookingRecord) => {
    addBooking(newBooking);
    setStatusFilter("all");
  };

  const kpiCards = [
    {
      title: pick("إجمالي الإيرادات", "Total Revenue"),
      value: stats.revenue,
      trend: stats.revenueTrend,
      sub: pick("مقارنة بالفترة السابقة", "vs. previous period"),
      icon: DollarSign,
      accent: true,
    },
    {
      title: pick("إجمالي الحجوزات", "Total Bookings"),
      value: stats.bookings,
      trend: stats.bookingsTrend,
      sub: pick(
        `${pendingCount} حجوزات بانتظار التأكيد`,
        `${pendingCount} bookings pending confirmation`,
      ),
      icon: CalendarCheck2,
      accent: false,
    },
    {
      title: pick("متوسط قيمة الزيارة", "Avg. Ticket Value"),
      value: stats.avgTicket,
      trend: stats.avgTicketTrend,
      sub: pick(
        "أعلى طلب على السيراميك والشامل",
        "Highest demand on Ceramic & Full Detail",
      ),
      icon: TrendingUp,
      accent: false,
    },
    {
      title: pick("معدل الإنجاز والرضا", "Completion & Rating"),
      value: stats.completionRate,
      trend: "4.9 ★",
      sub: pick(stats.completionDetail, "Verified customer visits · 4.9★"),
      icon: CheckCircle2,
      accent: false,
    },
  ];

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* ===== Welcome & Period Header ===== */}
      <section className="relative overflow-hidden rounded-3xl border border-onyx-border bg-onyx-surface p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-onyx-grid opacity-45 [mask-image:radial-gradient(ellipse_at_top_left,black_25%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 end-10 w-72 h-48 rounded-full blur-3xl opacity-20"
          style={{
            background:
              "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
          }}
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              <span className="w-2 h-2 rounded-full bg-onyx-icon animate-pulse" />
              {pick(
                "استوديو أونيكس المتنقل · فينيكس، أريزونا",
                "Onyx Mobile Studio · Phoenix, AZ",
              )}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("نظرة عامة على لوحة التحكم", "Dashboard Overview")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "تابع الإيرادات، حجوزات اليوم، أداء الخدمات، وحالة الفرق الميدانية لحظة بلحظة.",
                "Track revenue, today's appointments, service performance, and live mobile crews in real time.",
              )}
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-2xl border border-onyx-border bg-onyx-bg w-fit shrink-0">
            {periodLabels.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setPeriod(item.key)}
                aria-pressed={period === item.key}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  period === item.key
                    ? "bg-onyx-primary text-onyx-primary-text shadow-md"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4 KPI Stat Cards ===== */}
      <section
        aria-label={pick("المؤشرات الرئيسية", "Key metrics")}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5"
      >
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.title}
              className={`relative onyx-card rounded-2xl p-5 sm:p-6 flex flex-col gap-4 overflow-hidden hover:border-onyx-icon/45 transition-all ${
                card.accent
                  ? "border-onyx-icon/40 shadow-[0_14px_35px_-16px_var(--onyx-glow)]"
                  : ""
              }`}
            >
              {card.accent && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-onyx-icon to-transparent"
                />
              )}

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-semibold text-onyx-muted">
                  {card.title}
                </span>
                <span
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                    card.accent
                      ? "border-onyx-icon/40 bg-onyx-icon/15 text-onyx-icon"
                      : "border-onyx-border bg-onyx-phone text-onyx-icon"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <p className="text-3xl font-extrabold tracking-tight tabular-nums text-onyx-text">
                  {card.value}
                </p>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold tabular-nums border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
                  <TrendArrow className="w-3 h-3" />
                  {card.trend}
                </span>
              </div>

              <p className="text-xs text-onyx-muted pt-3 border-t border-onyx-border/70">
                {card.sub}
              </p>
            </article>
          );
        })}
      </section>

      {/* ===== Analytics Row ===== */}
      <section
        id="analytics"
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6"
      >
        <div className="lg:col-span-8 onyx-card rounded-3xl p-5 sm:p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-onyx-text">
                {pick("تحليل الإيرادات والحجوزات", "Revenue & Bookings")}
              </h2>
              <p className="text-xs sm:text-sm text-onyx-muted mt-0.5">
                {pick(
                  "حرّك المؤشر على أي عمود لعرض تفاصيل الإيراد وعدد الزيارات",
                  "Hover any bar to inspect revenue and visit counts",
                )}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-muted">
              <Sparkles className="w-3.5 h-3.5 text-onyx-icon" />
              {pick("البيانات بالدولار ($)", "Amounts in USD ($)")}
            </span>
          </div>

          <RevenueChart data={stats.chart} />
        </div>

        <div
          id="services"
          className="lg:col-span-4 onyx-card rounded-3xl p-5 sm:p-6 flex flex-col gap-5"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-onyx-text">
                {pick("الخدمات الأكثر طلباً", "Top Services")}
              </h2>
              <p className="text-xs text-onyx-muted mt-0.5">
                {pick(
                  "توزيع الإيرادات حسب نوع الخدمة",
                  "Revenue breakdown by service",
                )}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-onyx-icon">
              <Star className="w-3.5 h-3.5 fill-current" />
              4.9
            </span>
          </div>

          <div className="flex flex-col gap-4 flex-1 justify-center">
            {SERVICE_METRICS.map((svc) => (
              <div key={svc.key} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-onyx-text">
                    {isEn ? SERVICE_EN[svc.key] ?? svc.name : svc.name}
                  </span>
                  <span className="font-bold tabular-nums text-onyx-icon">
                    ${svc.revenue.toLocaleString("en-US")}
                  </span>
                </div>

                <div className="h-2.5 w-full rounded-full bg-onyx-elevated overflow-hidden border border-onyx-border/60">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-onyx-icon to-cyan-500/70 transition-all duration-500"
                    style={{ width: `${svc.share * 2.3}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-onyx-muted">
                  <span>
                    {svc.bookings} {pick("حجز", "bookings")}
                  </span>
                  <span className="tabular-nums">
                    {svc.share}% {pick("من الدخل", "of revenue")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Recent Bookings Table ===== */}
      <section
        id="bookings"
        className="onyx-card rounded-3xl overflow-hidden flex flex-col"
      >
        <div className="p-5 sm:p-6 border-b border-onyx-border flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-onyx-text">
              {pick("أحدث الحجوزات والمواعيد", "Recent Bookings")}
            </h2>
            <p className="text-xs sm:text-sm text-onyx-muted mt-0.5">
              {pick(
                "يمكنك تصفية الحجوزات أو تحديث حالة أي طلب مباشرة من الجدول",
                "Filter bookings or update any appointment status directly",
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  statusFilter === tab.key
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "border border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-onyx-border bg-onyx-bg/60 text-xs font-semibold text-onyx-muted">
                <th className="py-3.5 px-5 text-start">
                  {pick("رقم الحجز", "Booking ID")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("العميل", "Customer")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("السيارة", "Vehicle")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("الخدمة", "Service")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("الموقع والموعد", "Location & Time")}
                </th>
                <th className="py-3.5 px-4 text-start">
                  {pick("القيمة", "Price")}
                </th>
                <th className="py-3.5 px-5 text-start">
                  {pick("الحالة", "Status")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-onyx-border/70 text-sm">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 px-5 text-center text-sm text-onyx-muted"
                  >
                    {pick(
                      "لا توجد حجوزات مطابقة للبحث أو الفلتر الحالي.",
                      "No bookings match your search or current filter.",
                    )}
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => {
                  const meta = STATUS_META[booking.status];
                  return (
                    <tr
                      key={booking.id}
                      className="hover:bg-onyx-phone/50 transition-colors"
                    >
                      <td className="py-4 px-5 font-mono text-xs font-bold text-onyx-icon">
                        {booking.id}
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-semibold text-onyx-text">
                          {localizeBookingValue(booking.customer, isEn)}
                        </p>
                        <p
                          dir="ltr"
                          className="text-xs text-onyx-muted w-fit mt-0.5"
                        >
                          {booking.phone}
                        </p>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <Car className="w-4 h-4 text-onyx-muted shrink-0" />
                          <div>
                            <p className="font-medium text-onyx-text">
                              {localizeBookingValue(booking.vehicle, isEn)}
                            </p>
                            <p className="text-xs text-onyx-muted">
                              {localizeBookingValue(booking.size, isEn)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-medium text-onyx-text/90">
                        {localizeBookingValue(booking.service, isEn)}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col gap-0.5 text-xs text-onyx-muted">
                          <span className="inline-flex items-center gap-1 text-onyx-text font-medium">
                            <MapPin className="w-3.5 h-3.5 text-onyx-icon" />
                            {localizeBookingValue(booking.city, isEn)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {localizeBookingValue(booking.date, isEn)} ·{" "}
                            {localizeBookingValue(booking.time, isEn)}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-bold tabular-nums text-onyx-text">
                        ${booking.price}
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${meta.badgeClass}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`}
                            />
                            {isEn ? meta.en : meta.ar}
                          </span>
                          <select
                            aria-label={pick(
                              `تغيير حالة الحجز ${booking.id}`,
                              `Update status for ${booking.id}`,
                            )}
                            value={booking.status}
                            onChange={(e) =>
                              handleStatusChange(
                                booking.id,
                                e.target.value as BookingStatus,
                              )
                            }
                            className="rounded-lg border border-onyx-border bg-onyx-bg px-2 py-1 text-xs text-onyx-muted hover:border-onyx-icon/50 focus:outline-none focus:border-onyx-icon cursor-pointer"
                          >
                            <option value="pending" className="bg-onyx-surface">
                              {pick("معلق", "Pending")}
                            </option>
                            <option
                              value="confirmed"
                              className="bg-onyx-surface"
                            >
                              {pick("مؤكد", "Confirmed")}
                            </option>
                            <option
                              value="in_progress"
                              className="bg-onyx-surface"
                            >
                              {pick("قيد التنفيذ", "In Progress")}
                            </option>
                            <option
                              value="completed"
                              className="bg-onyx-surface"
                            >
                              {pick("مكتمل", "Completed")}
                            </option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ===== Active Mobile Crews ===== */}
      <section
        id="crew"
        className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
      >
        {ACTIVE_CREWS.map((crew) => (
          <article
            key={crew.id}
            className="onyx-card rounded-3xl p-5 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon shrink-0">
                  <Truck className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-onyx-text">
                    {isEn ? crew.nameEn : crew.name}
                  </h3>
                  <p className="text-xs text-onyx-muted">
                    {pick(`الفريق: ${crew.lead}`, `Crew: ${crew.leadEn}`)}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
                <span className="w-1.5 h-1.5 rounded-full bg-onyx-icon animate-pulse" />
                {isEn ? crew.statusEn : crew.status}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 text-sm">
              <p className="font-semibold text-onyx-text">
                {isEn ? crew.currentJobEn : crew.currentJob}
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-onyx-muted">
                <MapPin className="w-3.5 h-3.5 text-onyx-icon" />
                {isEn ? crew.cityEn : crew.city}
              </p>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-onyx-muted">
                  {pick("تقدّم المهمة", "Job Progress")}
                </span>
                <span className="font-bold tabular-nums text-onyx-icon">
                  {crew.progress}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-onyx-elevated overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-onyx-icon to-cyan-500/70"
                  style={{ width: `${crew.progress}%` }}
                />
              </div>
            </div>
          </article>
        ))}
      </section>

      <QuickBookingModal
        open={quickAddOpen}
        onClose={onCloseQuickAdd}
        onCreate={handleCreateBooking}
      />
    </div>
  );
}
