"use client";

import { useState, useEffect } from "react";
import { X, CalendarPlus, Calendar, Clock } from "lucide-react";
import type { BookingRecord } from "@/data/dashboard";
import { useLocale } from "@/components/providers/LocaleProvider";

interface QuickBookingModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (booking: BookingRecord) => void;
}

const SERVICE_OPTIONS = [
  { label: "تنظيف شامل", labelEn: "Full Detail", price: 189 },
  { label: "طلاء سيراميك", labelEn: "Ceramic Coating", price: 699 },
  { label: "تصحيح الطلاء", labelEn: "Paint Correction", price: 349 },
  { label: "تنظيف داخلي عميق", labelEn: "Interior Deep Clean", price: 129 },
  { label: "تنظيف خارجي", labelEn: "Exterior Detail", price: 89 },
  { label: "غسيل دوري", labelEn: "Maintenance Wash", price: 59 },
] as const;

const CITIES = [
  { ar: "فينيكس", en: "Phoenix" },
  { ar: "سكوتسديل", en: "Scottsdale" },
  { ar: "تيمبي", en: "Tempe" },
  { ar: "ميسا", en: "Mesa" },
  { ar: "تشاندلر", en: "Chandler" },
  { ar: "جيلبرت", en: "Gilbert" },
] as const;

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2.5 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export function formatBookingDate(isoDate: string): string {
  if (!isoDate) return "اليوم";
  const today = new Date();
  const todayIso = today.toISOString().slice(0, 10);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowIso = tomorrow.toISOString().slice(0, 10);

  if (isoDate === todayIso) return "اليوم";
  if (isoDate === tomorrowIso) return "غداً";

  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("ar-EG", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(parsed);
}

export function formatBookingTime(time24: string): string {
  if (!time24 || !time24.includes(":")) return "10:00 ص";
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const m = mStr ?? "00";
  if (!Number.isFinite(h)) return time24;
  const period = h >= 12 ? "م" : "ص";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, "0")}:${m} ${period}`;
}

export default function QuickBookingModal({
  open,
  onClose,
  onCreate,
}: QuickBookingModalProps) {
  const { isEn, pick } = useLocale();
  const todayIso = new Date().toISOString().slice(0, 10);

  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [size, setSize] = useState<BookingRecord["size"]>("سيدان");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0].label);
  const [city, setCity] = useState<string>(CITIES[0].ar);
  const [date, setDate] = useState(todayIso);
  const [time, setTime] = useState("15:30");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectedPrice =
    (SERVICE_OPTIONS.find((s) => s.label === service)?.price ?? 189) +
    (size === "SUV" ? 40 : size === "حجم كبير" ? 70 : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = 4830 + Math.floor(Math.random() * 150);

    onCreate({
      id: `ONX-${randomNum}`,
      customer: customer.trim(),
      phone: phone.trim(),
      vehicle: vehicle.trim(),
      size,
      service,
      city,
      date: formatBookingDate(date),
      time: formatBookingTime(time),
      price: selectedPrice,
      status: "pending",
    });

    setCustomer("");
    setPhone("");
    setVehicle("");
    setDate(todayIso);
    setTime("15:30");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-booking-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-lg rounded-3xl overflow-hidden max-h-[88vh] flex flex-col"
      >
        <div className="px-6 py-4 border-b border-onyx-border flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <CalendarPlus className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="quick-booking-title"
                className="text-base font-bold text-onyx-text"
              >
                {pick("إضافة حجز سريع", "Quick Add Booking")}
              </h2>
              <p className="text-xs text-onyx-muted">
                {pick(
                  "يضاف مباشرة إلى جدول الحجوزات اليومي",
                  "Added directly to your bookings schedule",
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={pick("إغلاق", "Close")}
            className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 flex flex-col gap-4 overflow-y-auto min-h-0"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("اسم العميل", "Customer Name")}
              </span>
              <input
                type="text"
                required
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder={pick("مثال: خالد محمود", "e.g. Jordan Rivera")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("رقم الهاتف", "Phone Number")}
              </span>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 000-0000"
                className={`${fieldClass} text-left`}
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-onyx-muted">
              {pick("نوع وموديل السيارة", "Vehicle Make & Model")}
            </span>
            <input
              type="text"
              required
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder={pick(
                "مثال: مرسيدس E300 2023",
                "e.g. 2023 Mercedes E300",
              )}
              className={fieldClass}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <Calendar className="w-3.5 h-3.5 text-onyx-icon" />
                <span>{pick("اليوم / التاريخ", "Day / Date")}</span>
              </span>
              <input
                type="date"
                required
                dir="ltr"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-onyx-muted">
                <Clock className="w-3.5 h-3.5 text-onyx-icon" />
                <span>{pick("الساعة", "Time")}</span>
              </span>
              <input
                type="time"
                required
                dir="ltr"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={fieldClass}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("الخدمة", "Service")}
              </span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={fieldClass}
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option
                    key={opt.label}
                    value={opt.label}
                    className="bg-onyx-surface"
                  >
                    {isEn ? opt.labelEn : opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("الحجم", "Size")}
              </span>
              <select
                value={size}
                onChange={(e) =>
                  setSize(e.target.value as BookingRecord["size"])
                }
                className={fieldClass}
              >
                <option value="سيدان" className="bg-onyx-surface">
                  {pick("سيدان", "Sedan")}
                </option>
                <option value="SUV" className="bg-onyx-surface">
                  SUV
                </option>
                <option value="حجم كبير" className="bg-onyx-surface">
                  {pick("حجم كبير", "Oversized")}
                </option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("المدينة", "City")}
              </span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={fieldClass}
              >
                {CITIES.map((c) => (
                  <option key={c.ar} value={c.ar} className="bg-onyx-surface">
                    {isEn ? c.en : c.ar}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-2 pt-4 border-t border-onyx-border flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-onyx-muted">
                {pick("التكلفة التقديرية", "Estimated Total")}
              </p>
              <p className="text-xl font-extrabold tabular-nums text-onyx-icon">
                ${selectedPrice}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
              >
                {pick("إلغاء", "Cancel")}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
              >
                {pick("تأكيد الإضافة", "Confirm Booking")}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
