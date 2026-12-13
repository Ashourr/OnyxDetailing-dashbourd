"use client";

import { useEffect } from "react";
import {
  X,
  Star,
  CheckCircle2,
  Trash2,
  RotateCcw,
  Car,
  Calendar,
  Quote,
} from "lucide-react";
import type { ReviewItem } from "@/data/reviews";
import { useLocale } from "@/components/providers/LocaleProvider";

interface ReviewDetailModalProps {
  item: ReviewItem | null;
  onClose: () => void;
  onApprove?: (item: ReviewItem) => void;
  onUnapprove?: (item: ReviewItem) => void;
  onDelete: (item: ReviewItem) => void;
}

export default function ReviewDetailModal({
  item,
  onClose,
  onApprove,
  onUnapprove,
  onDelete,
}: ReviewDetailModalProps) {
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

  const isPending = item.status === "pending";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="onyx-card w-full max-w-lg rounded-3xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-onyx-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 flex items-center justify-center text-onyx-icon">
              <Quote className="w-4 h-4" />
            </span>
            <h2
              id="review-detail-title"
              className="text-base font-bold text-onyx-text"
            >
              {pick("تفاصيل التقييم", "Review Details")}
            </h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                isPending
                  ? "border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-300"
                  : "border-emerald-500/35 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              }`}
            >
              {isPending
                ? pick("بانتظار الموافقة", "Pending Approval")
                : pick("معتمد ومنشور", "Approved")}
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

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Customer Info + Rating */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-onyx-border bg-onyx-bg/70 p-3.5">
            <div className="flex items-center gap-3 min-w-0">
              {item.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-onyx-border shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center text-base font-extrabold shrink-0">
                  {item.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="min-w-0">
                <h3 className="text-base font-extrabold text-onyx-text truncate">
                  {item.name}
                </h3>
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-onyx-muted mt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <Car className="w-3.5 h-3.5 text-onyx-icon" />
                    {item.car}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1 shrink-0">
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < item.stars ? "fill-current" : "opacity-25"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold tabular-nums text-onyx-muted">
                {item.stars} / 5
              </span>
            </div>
          </div>

          {/* Review Text */}
          <div className="rounded-2xl border border-onyx-border bg-onyx-bg/60 p-4 space-y-1.5">
            <p className="text-[11px] font-semibold text-onyx-muted">
              {pick("نص التقييم", "Review Comment")}
            </p>
            <p className="text-sm leading-relaxed text-onyx-text">
              {item.text}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 border-t border-onyx-border flex flex-wrap items-center justify-between gap-2 bg-onyx-surface">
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

            {isPending && onApprove && (
              <button
                type="button"
                onClick={() => {
                  onApprove(item);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{pick("موافقة ونشر", "Approve & Publish")}</span>
              </button>
            )}

            {!isPending && onUnapprove && (
              <button
                type="button"
                onClick={() => {
                  onUnapprove(item);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-300 hover:bg-amber-500/20 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{pick("إرجاع للمراجعة", "Unpublish")}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
