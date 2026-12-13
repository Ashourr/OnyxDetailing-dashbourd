"use client";

import { useEffect } from "react";
import {
  X,
  CalendarCheck,
  User,
  Phone,
  Car,
  MapPin,
  Clock,
  Sparkles,
  DollarSign,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  localizeBookingValue,
  type BookingRecord,
  type BookingStatus,
} from "@/data/dashboard";
import { useLocale } from "@/components/providers/LocaleProvider";

interface BookingDetailModalProps {
  item: BookingRecord | null;
  onClose: () => void;
  onStatusChange: (id: string, status: BookingStatus) => void;
  onEdit: (item: BookingRecord) => void;
  onDelete: (item: BookingRecord) => void;
}

const STATUS_LABELS: Record<
  BookingStatus,
  { ar: string; en: string; cls: string }
> = {
  completed: {
    ar: "مكتمل",
    en: "Completed",
    cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  in_progress: {
    ar: "قيد التنفيذ",
    en: "In Progress",
    cls: "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
  confirmed: {
    ar: "مؤكد",
    en: "Confirmed",
    cls: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  pending: {
    ar: "معلق",
    en: "Pending",
    cls: "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
};

export default function BookingDetailModal({
  item,
  onClose,
  onStatusChange,
  onEdit,
  onDelete,
}: BookingDetailModalProps) {
  const { isEn, pick } = useLocale();

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const badge = STATUS_LABELS[item.status];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-lg rounded-3xl overflow-hidden flex flex-col"
      >
        <div className="px-5 py-3.5 border-b border-onyx-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <CalendarCheck className="w-4 h-4" />
            </span>
            <h2
              id="booking-detail-title"
              className="text-base font-bold text-onyx-text"
            >
              {pick("تفاصيل الحجز", "Booking Details")}{" "}
              <span className="font-mono text-onyx-icon">{item.id}</span>
            </h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badge.cls}`}
            >
              {isEn ? badge.en : badge.ar}
            </span>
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

        <div className="p-5 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-onyx-muted">
                <User className="w-3.5 h-3.5 text-onyx-icon" />
                {pick("العميل", "Customer")}
              </p>
              <p className="text-sm font-bold text-onyx-text">
                {localizeBookingValue(item.customer, isEn)}
              </p>
              <p
                dir="ltr"
                className="inline-flex items-center gap-1 text-xs text-onyx-muted w-fit"
              >
                <Phone className="w-3 h-3 text-onyx-icon" />
                {item.phone}
              </p>
            </div>

            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-onyx-muted">
                <Car className="w-3.5 h-3.5 text-onyx-icon" />
                {pick("السيارة", "Vehicle")}
              </p>
              <p className="text-sm font-bold text-onyx-text">
                {localizeBookingValue(item.vehicle, isEn)}
              </p>
              <p className="text-xs text-onyx-muted">
                {localizeBookingValue(item.size, isEn)}
              </p>
            </div>

            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-onyx-muted">
                <Sparkles className="w-3.5 h-3.5 text-onyx-icon" />
                {pick("الخدمة والسعر", "Service & Price")}
              </p>
              <p className="text-sm font-bold text-onyx-text">
                {localizeBookingValue(item.service, isEn)}
              </p>
              <p className="inline-flex items-center gap-0.5 text-sm font-extrabold tabular-nums text-onyx-icon">
                <DollarSign className="w-3.5 h-3.5" />
                {item.price}
              </p>
            </div>

            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 space-y-1">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-onyx-muted">
                <Clock className="w-3.5 h-3.5 text-onyx-icon" />
                {pick("الموعد والموقع", "Date, Time & City")}
              </p>
              <p className="text-sm font-bold text-onyx-text">
                {localizeBookingValue(item.date, isEn)} ·{" "}
                {localizeBookingValue(item.time, isEn)}
              </p>
              <p className="inline-flex items-center gap-1 text-xs text-onyx-muted">
                <MapPin className="w-3 h-3 text-onyx-icon" />
                {localizeBookingValue(item.city, isEn)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-onyx-border bg-onyx-bg/50 px-4 py-3 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-onyx-muted">
              {pick("تحديث حالة الحجز سريعاً", "Quick status update")}
            </span>
            <select
              value={item.status}
              onChange={(e) =>
                onStatusChange(item.id, e.target.value as BookingStatus)
              }
              className="rounded-xl border border-onyx-border bg-onyx-surface px-3 py-1.5 text-xs font-semibold text-onyx-text outline-none focus:border-onyx-icon cursor-pointer"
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
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-onyx-border flex items-center justify-between gap-2 bg-onyx-surface">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDelete(item);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-rose-500/35 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{pick("حذف", "Delete")}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
            >
              {pick("إغلاق", "Close")}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(item);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_6px_18px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>{pick("تعديل", "Edit")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
