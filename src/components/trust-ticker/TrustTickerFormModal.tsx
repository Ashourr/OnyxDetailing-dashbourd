"use client";

import { useState, useEffect, type FormEvent } from "react";
import { ShieldCheck, X } from "lucide-react";
import type { TrustTickerItem } from "@/data/trust-ticker";
import type { TrustTickerInput } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import { TRUST_ICON_OPTIONS, TrustTickerIcon } from "./TrustTickerIcon";

interface TrustTickerFormModalProps {
  initialItem: TrustTickerItem | null;
  onClose: () => void;
  onSave: (input: TrustTickerInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2.5 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function TrustTickerFormModal({
  initialItem,
  onClose,
  onSave,
}: TrustTickerFormModalProps) {
  const isEdit = Boolean(initialItem);
  const { pick } = useLocale();
  const [icon, setIcon] = useState(initialItem?.icon ?? "faShieldHalved");
  const [titleAr, setTitleAr] = useState(initialItem?.title.ar ?? "");
  const [titleEn, setTitleEn] = useState(initialItem?.title.en ?? "");
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanIcon = icon.trim();
    const cleanAr = titleAr.trim();
    const cleanEn = titleEn.trim();

    if (!cleanIcon) {
      setFormError(
        pick(
          "يرجى إدخال اسم الأيقونة أو اختيار واحدة من القائمة.",
          "Please enter an icon name or pick one below.",
        ),
      );
      return;
    }
    if (!cleanAr || !cleanEn) {
      setFormError(
        pick(
          "يرجى إدخال العنوان باللغتين العربية والإنجليزية.",
          "Please enter the title in both Arabic and English.",
        ),
      );
      return;
    }

    onSave({
      icon: cleanIcon,
      title: { ar: cleanAr, en: cleanEn },
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trust-form-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-xl rounded-3xl overflow-hidden max-h-[85vh] flex flex-col"
      >
        <div className="px-5 py-3.5 border-b border-onyx-border flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <h2
              id="trust-form-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick("تعديل عنصر شريط الثقة", "Edit Trust Ticker Item")
                : pick("إضافة عنصر جديد لشريط الثقة", "Add Trust Ticker Item")}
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

        <div className="p-5 space-y-4 overflow-y-auto min-h-0">
          {formError && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-500 dark:text-rose-400">
              {formError}
            </div>
          )}

          {/* Icon Name + Live Preview + Quick Picker */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-onyx-muted block">
              {pick("اسم الأيقونة", "Icon Name")}
            </span>

            <div className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-xl border border-onyx-icon/35 bg-onyx-icon/15 text-onyx-icon flex items-center justify-center shrink-0">
                <TrustTickerIcon name={icon} className="w-5 h-5" />
              </div>
              <input
                type="text"
                dir="ltr"
                value={icon}
                onChange={(e) => {
                  setIcon(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: faShieldHalved", "e.g. faShieldHalved")}
                className={`${fieldClass} font-mono text-xs sm:text-sm text-left`}
              />
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 pt-0.5">
              {TRUST_ICON_OPTIONS.map((opt) => {
                const IconComp = opt.Icon;
                const selected =
                  icon.trim().toLowerCase() === opt.name.toLowerCase();
                return (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => {
                      setIcon(opt.name);
                      setFormError(null);
                    }}
                    title={`${pick(opt.label, opt.labelEn)} (${opt.name})`}
                    className={`h-9 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                      selected
                        ? "border-onyx-icon bg-onyx-icon/20 text-onyx-icon ring-2 ring-onyx-icon/25"
                        : "border-onyx-border bg-onyx-bg text-onyx-muted hover:text-onyx-text hover:border-onyx-icon/40"
                    }`}
                  >
                    <IconComp className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bilingual Title Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("العنوان (عربي)", "Title (Arabic)")}
              </span>
              <input
                type="text"
                dir="rtl"
                value={titleAr}
                onChange={(e) => {
                  setTitleAr(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: تأمين شامل", "Enter Arabic title...")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("العنوان (إنجليزي)", "Title (English)")}
              </span>
              <input
                type="text"
                dir="ltr"
                value={titleEn}
                onChange={(e) => {
                  setTitleEn(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: Fully insured", "e.g. Fully insured")}
                className={fieldClass}
              />
            </label>
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-onyx-border flex items-center justify-end gap-2.5 shrink-0 bg-onyx-surface">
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
              : pick("إضافة العنصر", "Add Item")}
          </button>
        </div>
      </form>
    </div>
  );
}
