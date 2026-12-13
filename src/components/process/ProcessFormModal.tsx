"use client";

import { useState, useEffect, type FormEvent } from "react";
import { ListOrdered, X } from "lucide-react";
import type { ProcessStepItem } from "@/data/process";
import type { ProcessStepInput } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";

interface ProcessFormModalProps {
  initialItem: ProcessStepItem | null;
  nextNumber: string;
  onClose: () => void;
  onSave: (input: ProcessStepInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function ProcessFormModal({
  initialItem,
  nextNumber,
  onClose,
  onSave,
}: ProcessFormModalProps) {
  const isEdit = Boolean(initialItem);
  const { pick } = useLocale();

  const [number, setNumber] = useState(initialItem?.number ?? nextNumber);
  const [titleAr, setTitleAr] = useState(initialItem?.title.ar ?? "");
  const [titleEn, setTitleEn] = useState(initialItem?.title.en ?? "");
  const [descAr, setDescAr] = useState(initialItem?.description.ar ?? "");
  const [descEn, setDescEn] = useState(initialItem?.description.en ?? "");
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
    const cleanNum = number.trim();
    const cleanTitleAr = titleAr.trim();
    const cleanTitleEn = titleEn.trim();
    const cleanDescAr = descAr.trim();
    const cleanDescEn = descEn.trim();

    if (!cleanNum) {
      setFormError(
        pick("يرجى إدخال رقم الخطوة (مثل 01).", "Please enter a step number (e.g. 01)."),
      );
      return;
    }
    if (!cleanTitleAr || !cleanTitleEn || !cleanDescAr || !cleanDescEn) {
      setFormError(
        pick(
          "يرجى إدخال العنوان والوصف باللغتين العربية والإنجليزية.",
          "Please enter title and description in both Arabic and English.",
        ),
      );
      return;
    }

    onSave({
      number: cleanNum,
      title: { ar: cleanTitleAr, en: cleanTitleEn },
      description: { ar: cleanDescAr, en: cleanDescEn },
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="process-form-title"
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
              <ListOrdered className="w-4 h-4" />
            </span>
            <h2
              id="process-form-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick("تعديل خطوة العمل", "Edit Step")
                : pick("إضافة خطوة عمل جديدة", "Add New Step")}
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

          {/* Step Number */}
          <label className="flex flex-col gap-1 max-w-[160px]">
            <span className="text-xs font-semibold text-onyx-muted">
              {pick("رقم الخطوة", "Step Number")}
            </span>
            <input
              type="text"
              dir="ltr"
              value={number}
              onChange={(e) => {
                setNumber(e.target.value);
                setFormError(null);
              }}
              placeholder="01"
              className={`${fieldClass} font-mono font-bold text-center`}
            />
          </label>

          {/* Bilingual Titles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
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
                placeholder={pick("مثال: احجز أونلاين", "e.g. احجز أونلاين")}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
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
                placeholder="e.g. Book online"
                className={fieldClass}
              />
            </label>
          </div>

          {/* Bilingual Descriptions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("الوصف (عربي)", "Description (Arabic)")}
              </span>
              <textarea
                rows={3}
                dir="rtl"
                value={descAr}
                onChange={(e) => {
                  setDescAr(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick(
                  "اكتب شرح الخطوة بالعربية...",
                  "Write step description in Arabic...",
                )}
                className={`${fieldClass} resize-none leading-relaxed`}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("الوصف (إنجليزي)", "Description (English)")}
              </span>
              <textarea
                rows={3}
                dir="ltr"
                value={descEn}
                onChange={(e) => {
                  setDescEn(e.target.value);
                  setFormError(null);
                }}
                placeholder="Write step description in English..."
                className={`${fieldClass} resize-none leading-relaxed`}
              />
            </label>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-onyx-border flex items-center justify-end gap-2.5 shrink-0 bg-onyx-surface">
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
              : pick("إضافة الخطوة", "Add Step")}
          </button>
        </div>
      </form>
    </div>
  );
}
