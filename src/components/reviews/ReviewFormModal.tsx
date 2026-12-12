"use client";

import { useState, useEffect, type FormEvent } from "react";
import { Star, X } from "lucide-react";
import type { ReviewStatus } from "@/data/reviews";
import type { ReviewInput } from "@/components/providers/DashboardContentProvider";

interface ReviewFormModalProps {
  defaultStatus?: ReviewStatus;
  onClose: () => void;
  onSave: (input: ReviewInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function ReviewFormModal({
  defaultStatus = "approved",
  onClose,
  onSave,
}: ReviewFormModalProps) {
  const [name, setName] = useState("");
  const [car, setCar] = useState("");
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<ReviewStatus>(defaultStatus);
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
    const cleanName = name.trim();
    const cleanCar = car.trim();
    const cleanText = text.trim();

    if (!cleanName || !cleanCar || !cleanText) {
      setFormError("يرجى ملء اسم العميل ونوع السيارة ونص التقييم.");
      return;
    }

    onSave({
      name: cleanName,
      car: cleanCar,
      stars,
      text: cleanText,
      status,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-form-title"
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
              <Star className="w-4 h-4" />
            </span>
            <h2
              id="review-form-title"
              className="text-base font-bold text-onyx-text"
            >
              إضافة تقييم جديد
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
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
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                اسم العميل
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setFormError(null);
                }}
                placeholder="مثال: أحمد علي"
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                نوع السيارة
              </span>
              <input
                type="text"
                value={car}
                onChange={(e) => {
                  setCar(e.target.value);
                  setFormError(null);
                }}
                placeholder="مثال: BMW X5 2023"
                className={fieldClass}
              />
            </label>
          </div>

          {/* Interactive Star Picker + Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-center">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-onyx-muted">
                التقييم ({stars} من 5)
              </span>
              <div className="inline-flex items-center gap-1 rounded-xl border border-onyx-border bg-onyx-bg px-3 py-2 w-fit">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setStars(num)}
                    aria-label={`${num} نجوم`}
                    className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        num <= stars
                          ? "text-amber-400 fill-amber-400"
                          : "text-onyx-muted/40"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                الحالة
              </span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ReviewStatus)}
                className={fieldClass}
              >
                <option value="approved" className="bg-onyx-surface">
                  معتمد ومنشور مباشرة
                </option>
                <option value="pending" className="bg-onyx-surface">
                  قيد المراجعة (طلبات التقييمات)
                </option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-onyx-muted">
              نص التقييم
            </span>
            <textarea
              rows={3}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setFormError(null);
              }}
              placeholder="اكتب رأي العميل..."
              className={`${fieldClass} resize-none leading-relaxed`}
            />
          </label>
        </div>

        <div className="px-5 py-3.5 border-t border-onyx-border flex items-center justify-end gap-2.5 bg-onyx-surface">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-onyx-border bg-onyx-phone text-onyx-text hover:bg-onyx-elevated transition-colors cursor-pointer"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_6px_18px_var(--onyx-glow)] hover:opacity-95 transition-opacity cursor-pointer"
          >
            إضافة التقييم
          </button>
        </div>
      </form>
    </div>
  );
}
