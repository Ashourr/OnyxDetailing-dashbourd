"use client";

import { useState, useEffect } from "react";
import { ListOrdered, Pencil, Trash2, X } from "lucide-react";
import type { ContentLocale } from "@/data/types";
import type { ProcessStepItem } from "@/data/process";
import { useLocale } from "@/components/providers/LocaleProvider";

interface ProcessDetailModalProps {
  item: ProcessStepItem | null;
  defaultLocale?: ContentLocale;
  onClose: () => void;
  onEdit: (item: ProcessStepItem) => void;
  onDelete: (item: ProcessStepItem) => void;
}

export default function ProcessDetailModal({
  item,
  defaultLocale = "ar",
  onClose,
  onEdit,
  onDelete,
}: ProcessDetailModalProps) {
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
      aria-labelledby="process-detail-title"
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
              <ListOrdered className="w-4 h-4" />
            </span>
            <h2
              id="process-detail-title"
              className="text-base font-bold text-onyx-text"
            >
              {pick("تفاصيل الخطوة", "Step Details")}
            </h2>
          </div>

          <div className="flex items-center gap-2">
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
                {pick("عربي", "AR")}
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
                {pick("إنجليزي", "EN")}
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

        <div dir={isEn ? "ltr" : "rtl"} className="p-5 space-y-4">
          <div className="flex items-center gap-3.5">
            <span className="w-14 h-14 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/35 text-onyx-icon font-mono text-2xl font-extrabold flex items-center justify-center shrink-0">
              {item.number}
            </span>
            <div>
              <p className="text-[11px] font-semibold text-onyx-muted">
                {isEn ? "Step Title" : "عنوان الخطوة"}
              </p>
              <h3 className="text-lg font-extrabold text-onyx-text mt-0.5">
                {item.title[lang]}
              </h3>
            </div>
          </div>

          <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-4 space-y-1">
            <p className="text-[11px] font-semibold text-onyx-muted">
              {isEn ? "Description" : "الوصف"}
            </p>
            <p className="text-sm leading-relaxed text-onyx-text/90">
              {item.description[lang]}
            </p>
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
