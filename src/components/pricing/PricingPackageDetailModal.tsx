"use client";

import { useState, useEffect } from "react";
import {
  X,
  BadgeDollarSign,
  CheckCircle2,
  Pencil,
  Trash2,
  Star,
  Car,
  Truck,
} from "lucide-react";
import type { ContentLocale } from "@/data/types";
import type { PricingPackageItem } from "@/data/pricing";
import { useLocale } from "@/components/providers/LocaleProvider";

interface PricingPackageDetailModalProps {
  item: PricingPackageItem | null;
  defaultLocale?: ContentLocale;
  onClose: () => void;
  onEdit: (item: PricingPackageItem) => void;
  onDelete: (item: PricingPackageItem) => void;
}

export default function PricingPackageDetailModal({
  item,
  defaultLocale = "ar",
  onClose,
  onEdit,
  onDelete,
}: PricingPackageDetailModalProps) {
  const { pick } = useLocale();
  const [lang, setLang] = useState<ContentLocale>(defaultLocale);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const isEn = lang === "en";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-pkg-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-2xl rounded-3xl overflow-hidden max-h-[82vh] flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-onyx-border flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon shrink-0">
              <BadgeDollarSign className="w-4 h-4" />
            </span>
            <h2
              id="pricing-pkg-detail-title"
              className="text-base font-bold text-onyx-text truncate"
            >
              {pick("تفاصيل الباقة", "Package Details")}
            </h2>
            {item.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400/95 text-slate-950 shrink-0">
                <Star className="w-3 h-3 fill-current" />
                {isEn ? "Most booked" : "الأكثر حجزاً"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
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
              className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div
          dir={isEn ? "ltr" : "rtl"}
          className="p-5 space-y-4 overflow-y-auto min-h-0"
        >
          <div>
            <h3 className="text-xl font-extrabold text-onyx-text">
              {item.title[lang]}
            </h3>
            <p className="text-xs text-onyx-muted mt-0.5">
              {isEn ? `Priced ${item.priceUnit.en}` : `السعر ${item.priceUnit.ar}`}
            </p>
          </div>

          {/* Both Vehicle Prices Side-by-Side */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                <Car className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] text-onyx-muted">
                  {isEn ? "Sedan & Coupe" : "سيدان وكوبيه"}
                </p>
                <p className="text-xl font-extrabold tabular-nums text-onyx-text leading-tight">
                  ${item.prices.sedan}
                  <span className="text-[11px] font-medium text-onyx-muted ms-1">
                    / {item.priceUnit[lang]}
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] text-onyx-muted">
                  {isEn ? "SUV & Truck" : "SUV وشاحنة"}
                </p>
                <p className="text-xl font-extrabold tabular-nums text-onyx-icon leading-tight">
                  ${item.prices.suv}
                  <span className="text-[11px] font-medium text-onyx-muted ms-1">
                    / {item.priceUnit[lang]}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-onyx-border bg-onyx-bg/60 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs sm:text-sm font-bold text-onyx-text">
                {isEn ? "Included in package" : "مميزات الباقة"}
              </h4>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-onyx-icon/15 text-onyx-icon tabular-nums">
                {item.features[lang].length} {isEn ? "items" : "مميزات"}
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.features[lang].map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-onyx-text/90"
                >
                  <CheckCircle2 className="w-4 h-4 text-onyx-icon mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-onyx-border flex items-center justify-between gap-2 shrink-0 bg-onyx-surface">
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
              <span>{pick("تعديل الباقة", "Edit Package")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
