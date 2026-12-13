"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Eye,
  CheckCircle2,
  Trash2,
  Star,
  MessageSquarePlus,
  Car,
  Clock,
  AlertTriangle,
  X,
  ArrowLeft,
} from "lucide-react";
import { useDashboardContent } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { ReviewItem } from "@/data/reviews";
import ReviewDetailModal from "./ReviewDetailModal";

interface ReviewsRequestsManagerProps {
  searchQuery: string;
}

export default function ReviewsRequestsManager({
  searchQuery,
}: ReviewsRequestsManagerProps) {
  const { reviews, approveReview, deleteReview } = useDashboardContent();
  const { pick } = useLocale();

  const [viewingItem, setViewingItem] = useState<ReviewItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<ReviewItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const pendingReviews = useMemo(
    () => reviews.filter((r) => r.status === "pending"),
    [reviews],
  );
  const approvedCount = useMemo(
    () => reviews.filter((r) => r.status === "approved").length,
    [reviews],
  );

  const filteredPending = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return pendingReviews;
    return pendingReviews.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.car.toLowerCase().includes(q) ||
        r.text.toLowerCase().includes(q),
    );
  }, [pendingReviews, searchQuery]);

  const handleApprove = (item: ReviewItem) => {
    approveReview(item.id);
    showToast(
      pick(
        `تمت الموافقة على تقييم "${item.name}" ونشره في صفحة التقييمات.`,
        `Approved and published "${item.name}"'s review.`,
      ),
    );
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    const name = deletingItem.name;
    deleteReview(deletingItem.id);
    setDeletingItem(null);
    showToast(pick(`تم حذف تقييم "${name}".`, `Deleted review by "${name}".`));
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl border border-emerald-500/35 bg-onyx-surface text-sm font-semibold text-onyx-text shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-onyx-border bg-onyx-surface p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-onyx-grid opacity-45 [mask-image:radial-gradient(ellipse_at_top_left,black_25%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 end-10 w-72 h-48 rounded-full blur-3xl opacity-20"
          style={{
            background:
              "radial-gradient(circle, var(--onyx-icon) 0%, transparent 70%)",
          }}
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-300">
              <MessageSquarePlus className="w-3.5 h-3.5" />
              {pick(
                `تقييمات واردة بانتظار المراجعة (${pendingReviews.length})`,
                `Incoming Reviews Pending Approval (${pendingReviews.length})`,
              )}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("طلبات التقييمات الواردة", "Incoming Review Requests")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "استقبل تقييمات العملاء الجديدة من الموقع — يمكنك عرض تفاصيل أي تقييم، الموافقة عليه ليظهر في صفحة التقييمات، أو حذفه.",
                "Review newly submitted customer feedback — inspect details, approve to publish, or delete.",
              )}
            </p>
          </div>

          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-all shrink-0 w-fit"
          >
            <span>
              {pick(
                `التقييمات المعتمدة (${approvedCount})`,
                `Approved Reviews (${approvedCount})`,
              )}
            </span>
            <ArrowLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
          </Link>
        </div>
      </section>

      {/* Incoming Reviews Grid */}
      {filteredPending.length === 0 ? (
        <section className="onyx-card rounded-3xl p-10 sm:p-14 text-center flex flex-col items-center justify-center gap-4">
          <span className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
            <CheckCircle2 className="w-7 h-7" />
          </span>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-onyx-text">
              {searchQuery.trim()
                ? pick(
                    "لا توجد طلبات تقييم مطابقة للبحث",
                    "No pending review requests match your search",
                  )
                : pick(
                    "لا توجد تقييمات معلقة حالياً",
                    "No pending reviews right now",
                  )}
            </h2>
            <p className="text-sm text-onyx-muted max-w-md">
              {searchQuery.trim()
                ? pick(
                    "جرّب البحث باسم العميل أو السيارة أو جزء من نص التقييم.",
                    "Try searching by customer name, vehicle, or review text.",
                  )
                : pick(
                    "تمت مراجعة جميع التقييمات الواردة. يمكنك استعراض التقييمات المنشورة من صفحة التقييمات.",
                    "All incoming reviews have been processed. View published reviews on the Reviews page.",
                  )}
            </p>
          </div>
          {!searchQuery.trim() && (
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 transition-opacity"
            >
              <span>{pick("الذهاب لصفحة التقييمات", "Go to Reviews")}</span>
              <ArrowLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
            </Link>
          )}
        </section>
      ) : (
        <section
          aria-label={pick("التقييمات الواردة", "Incoming review requests")}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {filteredPending.map((item) => (
            <article
              key={item.id}
              className="onyx-card rounded-3xl p-5 flex flex-col gap-4 hover:border-amber-400/45 transition-all"
            >
              {/* Top Row: Customer + Stars */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {item.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-11 h-11 rounded-full object-cover border border-onyx-border shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center text-sm font-extrabold shrink-0">
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h2 className="text-base font-extrabold text-onyx-text truncate">
                      {item.name}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-onyx-muted mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Car className="w-3.5 h-3.5 text-onyx-icon" />
                        {item.car}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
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
                        className={`w-3.5 h-3.5 ${
                          i < item.stars ? "fill-current" : "opacity-25"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-300">
                    {pick("قيد المراجعة", "Pending")}
                  </span>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-sm text-onyx-text/90 leading-relaxed flex-1 rounded-2xl border border-onyx-border/70 bg-onyx-bg/55 p-3.5 line-clamp-3">
                {item.text}
              </p>

              {/* Actions: View, Approve, Delete */}
              <div className="pt-3 border-t border-onyx-border/80 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewingItem(item)}
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{pick("عرض", "View")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleApprove(item)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 transition-all cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{pick("موافقة ونشر", "Approve & Publish")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeletingItem(item)}
                  aria-label={pick(`حذف تقييم ${item.name}`, `Delete review by ${item.name}`)}
                  title={pick("حذف", "Delete")}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 transition-all cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* View Detail Modal */}
      <ReviewDetailModal
        item={viewingItem}
        onClose={() => setViewingItem(null)}
        onApprove={handleApprove}
        onDelete={(item) => setDeletingItem(item)}
      />

      {/* Delete Confirmation Modal */}
      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-pending-review-title"
          onClick={() => setDeletingItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="onyx-card w-full max-w-md rounded-3xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-onyx-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-500 dark:text-rose-400">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <h2
                  id="delete-pending-review-title"
                  className="text-base font-bold text-onyx-text"
                >
                  {pick("تأكيد حذف التقييم", "Confirm Delete Review")}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setDeletingItem(null)}
                aria-label={pick("إغلاق", "Close")}
                className="w-8 h-8 rounded-lg border border-onyx-border bg-onyx-bg flex items-center justify-center text-onyx-muted hover:text-onyx-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-onyx-muted leading-relaxed">
                {pick("هل أنت متأكد من حذف تقييم العميل", "Are you sure you want to delete review by")}{" "}
                <strong className="text-onyx-text">
                  &quot;{deletingItem.name}&quot;
                </strong>
                {pick("؟", "?")}
              </p>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeletingItem(null)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
                >
                  {pick("إلغاء", "Cancel")}
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-600 text-white hover:bg-rose-500 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{pick("تأكيد الحذف", "Confirm Delete")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
