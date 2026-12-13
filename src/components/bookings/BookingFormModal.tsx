"use client";

import { useState, useEffect, type FormEvent } from "react";
import { X, CalendarPlus, Calendar, Clock } from "lucide-react";
import type { BookingRecord, BookingStatus } from "@/data/dashboard";
import {
  useDashboardContent,
  type BookingInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import {
  formatBookingDate,
  formatBookingTime,
} from "@/components/overview/QuickBookingModal";

interface BookingFormModalProps {
  initialItem: BookingRecord | null;
  onClose: () => void;
  onSave: (input: BookingInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

function parseInitialTime(label?: string): string {
  if (!label) return "10:00";
  const match = label.match(/(\d{1,2}):(\d{2})\s*(ص|م)?/);
  if (!match) return "10:00";
  let h = Number(match[1]);
  const m = match[2];
  const period = match[3];
  if (period === "م" && h < 12) h += 12;
  if (period === "ص" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${m}`;
}

export default function BookingFormModal({
  initialItem,
  onClose,
  onSave,
}: BookingFormModalProps) {
  const isEdit = Boolean(initialItem);
  const { services, siteSettings } = useDashboardContent();
  const { isEn, pick } = useLocale();

  const serviceOptions = services.map((s) => ({
    label: s.title.ar,
    labelEn: s.title.en,
    price: s.priceFrom,
  }));
  const cityOptions = siteSettings.cities.map((c) => ({
    ar: c.name.ar,
    en: c.name.en,
  }));

  const todayIso = new Date().toISOString().slice(0, 10);

  const [customer, setCustomer] = useState(initialItem?.customer ?? "");
  const [phone, setPhone] = useState(initialItem?.phone ?? "");
  const [vehicle, setVehicle] = useState(initialItem?.vehicle ?? "");
  const [size, setSize] = useState<BookingRecord["size"]>(
    initialItem?.size ?? "سيدان",
  );
  const [service, setService] = useState(
    initialItem?.service ?? serviceOptions[0]?.label ?? "تنظيف شامل",
  );
  const [city, setCity] = useState(
    initialItem?.city ?? cityOptions[0]?.ar ?? "فينيكس",
  );
  const [dateInput, setDateInput] = useState(todayIso);
  const [keepOriginalDate, setKeepOriginalDate] = useState(
    Boolean(initialItem?.date),
  );
  const [timeInput, setTimeInput] = useState(
    parseInitialTime(initialItem?.time),
  );
  const [status, setStatus] = useState<BookingStatus>(
    initialItem?.status ?? "pending",
  );
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const effectivePrice =
    (serviceOptions.find((s) => s.label === service)?.price ?? 189) +
    (size === "SUV" ? 40 : size === "حجم كبير" ? 70 : 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customer.trim() || !phone.trim() || !vehicle.trim()) {
      setFormError(
        pick(
          "يرجى إدخال اسم العميل ورقم الهاتف ونوع السيارة.",
          "Please fill in customer name, phone number, and vehicle.",
        ),
      );
      return;
    }

    onSave({
      customer: customer.trim(),
      phone: phone.trim(),
      vehicle: vehicle.trim(),
      size,
      service,
      city,
      date:
        keepOriginalDate && initialItem
          ? initialItem.date
          : formatBookingDate(dateInput),
      time: formatBookingTime(timeInput),
      price: effectivePrice,
      status,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-form-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-2xl rounded-3xl overflow-hidden max-h-[82vh] flex flex-col"
      >
        <div className="px-6 py-3.5 border-b border-onyx-border flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <CalendarPlus className="w-4 h-4" />
            </span>
            <h2
              id="booking-form-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick(
                    `تعديل الحجز ${initialItem?.id}`,
                    `Edit Booking ${initialItem?.id}`,
                  )
                : pick("إضافة حجز جديد", "Add New Booking")}
            </h2>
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

        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto min-h-0">
          {formError && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-500 dark:text-rose-400">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("اسم العميل", "Customer Name")}
              </span>
              <input
                type="text"
                required
                value={customer}
                onChange={(e) => {
                  setCustomer(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: خالد محمود", "e.g. Jordan Rivera")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("رقم الهاتف", "Phone Number")}
              </span>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setFormError(null);
                }}
                placeholder="(555) 000-0000"
                className={`${fieldClass} text-left`}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("نوع وموديل السيارة", "Vehicle")}
              </span>
              <input
                type="text"
                required
                value={vehicle}
                onChange={(e) => {
                  setVehicle(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مرسيدس E300 2023", "2023 Mercedes E300")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-onyx-muted">
                <Calendar className="w-3.5 h-3.5 text-onyx-icon" />
                <span>{pick("اليوم / التاريخ", "Day / Date")}</span>
              </span>
              <input
                type="date"
                required
                dir="ltr"
                value={dateInput}
                onChange={(e) => {
                  setDateInput(e.target.value);
                  setKeepOriginalDate(false);
                }}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-onyx-muted">
                <Clock className="w-3.5 h-3.5 text-onyx-icon" />
                <span>{pick("الساعة", "Time")}</span>
              </span>
              <input
                type="time"
                required
                dir="ltr"
                value={timeInput}
                onChange={(e) => setTimeInput(e.target.value)}
                className={fieldClass}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("الخدمة", "Service")}
              </span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={fieldClass}
              >
                {serviceOptions.map((opt) => (
                  <option
                    key={opt.label}
                    value={opt.label}
                    className="bg-onyx-surface"
                  >
                    {isEn ? opt.labelEn : opt.label}
                  </option>
                ))}
                {!serviceOptions.some((o) => o.label === service) && (
                  <option value={service} className="bg-onyx-surface">
                    {service}
                  </option>
                )}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("الحجم", "Vehicle Size")}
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

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("المدينة", "City")}
              </span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={fieldClass}
              >
                {cityOptions.map((c) => (
                  <option key={c.ar} value={c.ar} className="bg-onyx-surface">
                    {isEn ? c.en : c.ar}
                  </option>
                ))}
                {!cityOptions.some((c) => c.ar === city) && (
                  <option value={city} className="bg-onyx-surface">
                    {city}
                  </option>
                )}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-onyx-muted">
              {pick("حالة الحجز", "Booking Status")}
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as BookingStatus)}
              className={fieldClass}
            >
              <option value="pending" className="bg-onyx-surface">
                {pick("معلق", "Pending")}
              </option>
              <option value="confirmed" className="bg-onyx-surface">
                {pick("مؤكد", "Confirmed")}
              </option>
              <option value="in_progress" className="bg-onyx-surface">
                {pick("قيد التنفيذ", "In Progress")}
              </option>
              <option value="completed" className="bg-onyx-surface">
                {pick("مكتمل", "Completed")}
              </option>
            </select>
          </label>
        </div>

        <div className="px-6 py-3.5 border-t border-onyx-border flex items-center justify-between gap-3 shrink-0 bg-onyx-surface">
          <div>
            <p className="text-[11px] text-onyx-muted">
              {pick("التكلفة النهائية", "Estimated Total")}
            </p>
            <p className="text-lg font-extrabold tabular-nums text-onyx-icon">
              ${effectivePrice}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
            >
              {pick("إلغاء", "Cancel")}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_6px_18px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              {isEdit
                ? pick("حفظ التعديلات", "Save Changes")
                : pick("تأكيد الإضافة", "Confirm Booking")}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
