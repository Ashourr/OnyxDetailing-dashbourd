"use client";

import { useEffect } from "react";
import { Pencil, ShieldCheck, Trash2, X } from "lucide-react";
import type { TrustTickerItem } from "@/data/trust-ticker";
import { useLocale } from "@/components/providers/LocaleProvider";
import { TrustTickerIcon } from "./TrustTickerIcon";

interface TrustTickerDetailModalProps {
  item: TrustTickerItem | null;
  onClose: () => void;
  onEdit: (item: TrustTickerItem) => void;
  onDelete: (item: TrustTickerItem) => void;
}

export default function TrustTickerDetailModal({
  item,
  onClose,
  onEdit,
  onDelete,
}: TrustTickerDetailModalProps) {
  const { pick } = useLocale();
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trust-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-lg rounded-3xl overflow-hidden flex flex-col"
      >
        <div className="px-5 py-3.5 border-b border-onyx-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <h2
              id="trust-detail-title"
              className="text-base font-bold text-onyx-text"
            >
              {pick("تفاصيل العنصر", "Item Details")}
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
          <div className="rounded-2xl border border-onyx-border bg-onyx-bg/70 p-4 flex items-center gap-3.5">
            <span className="w-12 h-12 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/35 text-onyx-icon flex items-center justify-center shrink-0">
              <TrustTickerIcon name={item.icon} className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-onyx-muted">
                {pick("اسم الأيقونة", "Icon Name")}
              </p>
              <p
                dir="ltr"
                className="font-mono text-sm font-bold text-onyx-icon mt-0.5 truncate w-fit"
              >
                {item.icon}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              dir="rtl"
              className="rounded-2xl border border-onyx-border bg-onyx-bg/60 p-3.5 space-y-1 text-right"
            >
              <p className="text-[11px] font-semibold text-onyx-muted">
                {pick("العنوان (عربي)", "Title (Arabic)")}
              </p>
              <p className="text-sm font-bold text-onyx-text">{item.title.ar}</p>
            </div>

            <div
              dir="ltr"
              className="rounded-2xl border border-onyx-border bg-onyx-bg/60 p-3.5 space-y-1 text-left"
            >
              <p className="text-[11px] font-semibold text-onyx-muted">
                {pick("العنوان (إنجليزي)", "Title (English)")}
              </p>
              <p className="text-sm font-bold text-onyx-text">{item.title.en}</p>
            </div>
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
