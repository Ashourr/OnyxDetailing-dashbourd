"use client";

import { useState, useEffect } from "react";
import {
  X,
  Clock,
  DollarSign,
  CheckCircle2,
  Pencil,
  Trash2,
  Star,
  Sparkles,
} from "lucide-react";
import type { ContentLocale } from "@/data/types";
import type { ServiceItem } from "@/data/services";
import { useLocale } from "@/components/providers/LocaleProvider";

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  defaultLocale?: ContentLocale;
  onClose: () => void;
  onEdit: (service: ServiceItem) => void;
  onDelete: (service: ServiceItem) => void;
}

export default function ServiceDetailModal({
  service,
  defaultLocale = "ar",
  onClose,
  onEdit,
  onDelete,
}: ServiceDetailModalProps) {
  const { pick } = useLocale();
  const [lang, setLang] = useState<ContentLocale>(defaultLocale);

  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const isEn = lang === "en";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-2xl rounded-3xl overflow-hidden max-h-[82vh] flex flex-col"
      >
        {/* Compact Header */}
        <div className="px-5 py-3.5 border-b border-onyx-border flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <h2
              id="service-detail-title"
              className="text-base font-bold text-onyx-text truncate"
            >
              {pick("تفاصيل الخدمة", "Service Details")}
            </h2>
            {service.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400/95 text-slate-950 shrink-0">
                <Star className="w-3 h-3 fill-current" />
                {pick("الأكثر طلباً", "Most Popular")}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* AR / EN Switcher */}
            <div className="inline-flex p-0.5 rounded-xl border border-onyx-border bg-onyx-bg">
              <button
                type="button"
                onClick={() => setLang("ar")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  lang === "ar"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {pick("عربي", "Arabic")}
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {pick("إنجليزي", "English")}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={pick("إغلاق", "Close")}
              className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Compact Scrollable Body */}
        <div
          dir={isEn ? "ltr" : "rtl"}
          className="p-5 space-y-4 overflow-y-auto min-h-0"
        >
          {/* Top Row: Image + Main Details Side-by-Side */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            <div className="sm:col-span-5">
              <div className="relative h-40 sm:h-44 w-full rounded-2xl overflow-hidden border border-onyx-border bg-onyx-elevated">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.image}
                  alt={service.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="sm:col-span-7 flex flex-col gap-3">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-extrabold text-onyx-text leading-snug">
                  {service.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-onyx-muted leading-relaxed">
                  {service.description[lang]}
                </p>
              </div>

              {/* Price & Duration Pills */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="rounded-xl border border-onyx-border bg-onyx-bg/75 px-3 py-2.5 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon shrink-0">
                    <DollarSign className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-onyx-muted">
                      {isEn ? "Starts at" : "تبدأ من"}
                    </p>
                    <p className="text-base font-extrabold tabular-nums text-onyx-icon leading-tight">
                      ${service.priceFrom}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-onyx-border bg-onyx-bg/75 px-3 py-2.5 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-onyx-muted">
                      {isEn ? "Typical time" : "الوقت المتوقع"}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-onyx-text leading-tight truncate">
                      {service.duration[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Includes List */}
          <div className="rounded-2xl border border-onyx-border bg-onyx-bg/60 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-onyx-text">
                {isEn ? "What is included" : "اللي بتشملها الخدمة"}
              </h4>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-onyx-icon/15 text-onyx-icon tabular-nums">
                {service.includes[lang].length} {isEn ? "items" : "بنود"}
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.includes[lang].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-xs sm:text-sm text-onyx-text/90"
                >
                  <CheckCircle2 className="w-4 h-4 text-onyx-icon mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compact Footer Actions */}
        <div className="px-5 py-3.5 border-t border-onyx-border flex flex-wrap items-center justify-between gap-2.5 shrink-0 bg-onyx-surface">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDelete(service);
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
                onEdit(service);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_6px_18px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>{pick("تعديل الخدمة", "Edit Service")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
