"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Eye,
  Trash2,
  Star,
  CheckCircle2,
  AlertTriangle,
  X,
  Car,
  Calendar,
  RotateCcw,
  MessageSquarePlus,
} from "lucide-react";
import {
  useDashboardContent,
  type ReviewInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { ReviewItem } from "@/data/reviews";
import ReviewDetailModal from "./ReviewDetailModal";
import ReviewFormModal from "./ReviewFormModal";

interface ReviewsManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

type StarFilter = "all" | "5" | "4" | "low";

const STAR_TABS: { key: StarFilter; ar: string; en: string }[] = [
  { key: "all", ar: "الكل", en: "All" },
  { key: "5", ar: "5 نجوم", en: "5 Stars" },
  { key: "4", ar: "4 نجوم", en: "4 Stars" },
  { key: "low", ar: "3 نجوم فأقل", en: "3 Stars & Below" },
];

export default function ReviewsManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: ReviewsManagerProps) {
  const { reviews, addReview, unapproveReview, deleteReview } =
    useDashboardContent();
  const { pick } = useLocale();

  const [starFilter, setStarFilter] = useState<StarFilter>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [viewingItem, setViewingItem] = useState<ReviewItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<ReviewItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const isFormOpen = formOpen || quickAddOpen;
  const closeFormModal = () => {
    setFormOpen(false);
    if (quickAddOpen) onCloseQuickAdd();
  };

  const approvedReviews = useMemo(
    () => reviews.filter((r) => r.status === "approved"),
    [reviews],
  );
  const pendingCount = useMemo(
    () => reviews.filter((r) => r.status === "pending").length,
    [reviews],
  );

  const avgRating = useMemo(() => {
    if (approvedReviews.length === 0) return "0.0";
    const total = approvedReviews.reduce((sum, r) => sum + r.stars, 0);
    return (total / approvedReviews.length).toFixed(1);
  }, [approvedReviews]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return approvedReviews.filter((r) => {
      const matchesStars =
        starFilter === "all" ||
        (starFilter === "5" && r.stars === 5) ||
        (starFilter === "4" && r.stars === 4) ||
        (starFilter === "low" && r.stars <= 3);
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.car.toLowerCase().includes(q) ||
        r.text.toLowerCase().includes(q);
      return matchesStars && matchesQuery;
    });
  }, [approvedReviews, starFilter, searchQuery]);

  const handleAdd = (input: ReviewInput) => {
    addReview(input);
    showToast(
      input.status === "approved"
        ? pick(
            `تمت إضافة ونشر تقييم "${input.name}" بنجاح.`,
            `Added and published review by "${input.name}".`,
          )
        : pick(
            `تمت إضافة تقييم "${input.name}" إلى طلبات المراجعة.`,
            `Added review by "${input.name}" to pending queue.`,
          ),
    );
  };

  const handleUnapprove = (item: ReviewItem) => {
    unapproveReview(item.id);
    showToast(
      pick(
        `تم إرجاع تقييم "${item.name}" إلى طلبات التقييمات.`,
        `Moved "${item.name}"'s review back to pending queue.`,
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
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-onyx-icon/30 bg-onyx-icon/10 text-onyx-icon">
              <Star className="w-3.5 h-3.5 fill-current" />
              {pick(
                `التقييمات المعتمدة (${approvedReviews.length})`,
                `Approved Reviews (${approvedReviews.length})`,
              )}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("صفحة التقييمات", "Customer Reviews")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "جميع تقييمات العملاء المعتمدة والمنشورة في الموقع، مع إمكانية عرض أي تقييم أو إرجاعه للمراجعة أو حذفه.",
                "All approved and published customer reviews, with options to inspect, unpublish, or delete.",
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/reviews/requests"
              className="inline-flex items-center gap-2 h-11 px-4 rounded-xl text-xs sm:text-sm font-semibold border border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-300 hover:bg-amber-500/20 transition-all"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>{pick("طلبات التقييمات", "Review Requests")}</span>
              {pendingCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-400 text-slate-950 tabular-nums">
                  {pendingCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{pick("إضافة تقييم", "Add Review")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* KPI Summary Strip */}
      <section
        aria-label={pick("ملخص التقييمات", "Reviews summary")}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5"
      >
        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("التقييمات المنشورة", "Published Reviews")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-onyx-text mt-1">
              {approvedReviews.length}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </span>
        </article>

        <article className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("متوسط التقييم", "Average Rating")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-amber-400 mt-1">
              {avgRating} ★
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-amber-500/35 bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
            <Star className="w-5 h-5 fill-current" />
          </span>
        </article>

        <Link
          href="/reviews/requests"
          className="onyx-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-amber-400/50 transition-all"
        >
          <div>
            <p className="text-xs font-semibold text-onyx-muted">
              {pick("بانتظار الموافقة", "Pending Approval")}
            </p>
            <p className="text-2xl font-extrabold tabular-nums text-onyx-icon mt-1">
              {pendingCount}
            </p>
          </div>
          <span className="w-11 h-11 rounded-xl border border-onyx-icon/35 bg-onyx-icon/15 text-onyx-icon flex items-center justify-center shrink-0">
            <MessageSquarePlus className="w-5 h-5" />
          </span>
        </Link>
      </section>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {STAR_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStarFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                starFilter === tab.key
                  ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                  : "border border-onyx-border bg-onyx-surface text-onyx-muted hover:text-onyx-text"
              }`}
            >
              {pick(tab.ar, tab.en)}
            </button>
          ))}
        </div>
        <span className="text-xs text-onyx-muted tabular-nums">
          {pick(
            `عرض ${filteredReviews.length} من ${approvedReviews.length} تقييم`,
            `Showing ${filteredReviews.length} of ${approvedReviews.length} reviews`,
          )}
        </span>
      </div>

      {/* Approved Reviews Grid */}
      {filteredReviews.length === 0 ? (
        <section className="onyx-card rounded-3xl p-10 text-center text-sm text-onyx-muted">
          {pick(
            "لا توجد تقييمات معتمدة مطابقة للبحث أو الفلتر الحالي.",
            "No approved reviews match your search or filter.",
          )}
        </section>
      ) : (
        <section
          aria-label={pick("التقييمات المعتمدة", "Approved reviews")}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {filteredReviews.map((item) => (
            <article
              key={item.id}
              className="onyx-card rounded-3xl p-5 flex flex-col gap-4 hover:border-onyx-icon/45 transition-all"
            >
              {/* Stars + Date */}
              <div className="flex items-center justify-between gap-2">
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
                <span className="inline-flex items-center gap-1 text-[11px] text-onyx-muted">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </span>
              </div>

              {/* Review Text */}
              <p className="text-sm text-onyx-text/90 leading-relaxed flex-1 line-clamp-3">
                {item.text}
              </p>

              {/* Customer Footer */}
              <div className="flex items-center gap-3 pt-3 border-t border-onyx-border/70">
                {item.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-onyx-border shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon flex items-center justify-center text-sm font-extrabold shrink-0">
                    {item.name.charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-onyx-text truncate">
                    {item.name}
                  </p>
                  <p className="inline-flex items-center gap-1 text-xs text-onyx-muted truncate">
                    <Car className="w-3 h-3 text-onyx-icon shrink-0" />
                    <span className="truncate">{item.car}</span>
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewingItem(item)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{pick("عرض", "View")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleUnapprove(item)}
                  title={pick("إرجاع للمراجعة", "Move back to pending")}
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300 hover:bg-amber-500/20 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{pick("إخفاء", "Hide")}</span>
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

      {isFormOpen && (
        <ReviewFormModal
          defaultStatus="approved"
          onClose={closeFormModal}
          onSave={handleAdd}
        />
      )}

      <ReviewDetailModal
        item={viewingItem}
        onClose={() => setViewingItem(null)}
        onUnapprove={handleUnapprove}
        onDelete={(item) => setDeletingItem(item)}
      />

      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-review-title"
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
                  id="delete-review-title"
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
                {pick("هل أنت متأكد من حذف تقييم", "Are you sure you want to delete review by")}{" "}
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
