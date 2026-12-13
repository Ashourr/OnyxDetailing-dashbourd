"use client";

import { useState, useEffect, type FormEvent } from "react";
import { PlusCircle, X } from "lucide-react";
import type { PricingAddonItem } from "@/data/pricing";
import type { PricingAddonInput } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";

interface PricingAddonModalProps {
  initialItem: PricingAddonItem | null;
  onClose: () => void;
  onSave: (input: PricingAddonInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2.5 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function PricingAddonModal({
  initialItem,
  onClose,
  onSave,
}: PricingAddonModalProps) {
  const isEdit = Boolean(initialItem);
  const { pick } = useLocale();

  const [labelAr, setLabelAr] = useState(initialItem?.label.ar ?? "");
  const [labelEn, setLabelEn] = useState(initialItem?.label.en ?? "");
  const [price, setPrice] = useState(
    initialItem ? String(initialItem.price) : "",
  );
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
    const cleanAr = labelAr.trim();
    const cleanEn = labelEn.trim();
    const parsedPrice = Number(price);

    if (!cleanAr || !cleanEn) {
      setFormError(
        pick(
          "يرجى إدخال اسم الإضافة باللغتين العربية والإنجليزية.",
          "Please enter the add-on name in both Arabic and English.",
        ),
      );
      return;
    }

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setFormError(
        pick(
          "يرجى إدخال سعر صحيح أكبر من صفر.",
          "Please enter a valid price greater than zero.",
        ),
      );
      return;
    }

    onSave({
      label: { ar: cleanAr, en: cleanEn },
      price: Math.round(parsedPrice),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-addon-form-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-lg rounded-3xl overflow-hidden flex flex-col"
      >
        <div className="px-5 py-3.5 border-b border-onyx-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <PlusCircle className="w-4 h-4" />
            </span>
            <h2
              id="pricing-addon-form-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick("تعديل خدمة إضافية", "Edit Add-on")
                : pick("إضافة خدمة إضافية جديدة", "Add New Add-on")}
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

        <div className="p-5 space-y-4">
          {formError && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-500 dark:text-rose-400">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("اسم الإضافة (عربي)", "Add-on Name (Arabic)")}
              </span>
              <input
                type="text"
                dir="rtl"
                value={labelAr}
                onChange={(e) => {
                  setLabelAr(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick("مثال: إزالة وبر الحيوانات", "e.g. إزالة وبر الحيوانات")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("اسم الإضافة (إنجليزي)", "Add-on Name (English)")}
              </span>
              <input
                type="text"
                dir="ltr"
                value={labelEn}
                onChange={(e) => {
                  setLabelEn(e.target.value);
                  setFormError(null);
                }}
                placeholder="e.g. Pet hair removal"
                className={fieldClass}
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-onyx-muted">
              {pick("السعر ($)", "Price ($)")}
            </span>
            <input
              type="number"
              min={1}
              step={1}
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                setFormError(null);
              }}
              placeholder={pick("مثال: 39", "e.g. 39")}
              className={fieldClass}
            />
          </label>
        </div>

        <div className="px-5 py-3.5 border-t border-onyx-border flex items-center justify-end gap-2.5 bg-onyx-surface">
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
              : pick("إضافة", "Add")}
          </button>
        </div>
      </form>
    </div>
  );
}
