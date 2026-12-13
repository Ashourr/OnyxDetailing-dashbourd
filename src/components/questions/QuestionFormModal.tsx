"use client";

import { useState, useEffect, type FormEvent } from "react";
import { HelpCircle, X } from "lucide-react";
import type { QuestionItem } from "@/data/questions";
import type { QuestionInput } from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";

interface QuestionFormModalProps {
  initialItem: QuestionItem | null;
  onClose: () => void;
  onSave: (input: QuestionInput) => void;
}

const fieldClass =
  "w-full rounded-xl border border-onyx-border bg-onyx-bg px-3.5 py-2 text-sm text-onyx-text placeholder:text-onyx-muted/60 outline-none focus:border-onyx-icon focus:ring-2 focus:ring-onyx-icon/20 transition-all";

export default function QuestionFormModal({
  initialItem,
  onClose,
  onSave,
}: QuestionFormModalProps) {
  const isEdit = Boolean(initialItem);
  const { pick } = useLocale();

  const [questionAr, setQuestionAr] = useState(initialItem?.question.ar ?? "");
  const [questionEn, setQuestionEn] = useState(initialItem?.question.en ?? "");
  const [answerAr, setAnswerAr] = useState(initialItem?.answer.ar ?? "");
  const [answerEn, setAnswerEn] = useState(initialItem?.answer.en ?? "");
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
    const qAr = questionAr.trim();
    const qEn = questionEn.trim();
    const aAr = answerAr.trim();
    const aEn = answerEn.trim();

    if (!qAr || !qEn || !aAr || !aEn) {
      setFormError(
        pick(
          "يرجى إدخال السؤال والإجابة باللغتين العربية والإنجليزية.",
          "Please enter both question and answer in Arabic and English.",
        ),
      );
      return;
    }

    onSave({
      question: { ar: qAr, en: qEn },
      answer: { ar: aAr, en: aEn },
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-form-title"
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
              <HelpCircle className="w-4 h-4" />
            </span>
            <h2
              id="question-form-title"
              className="text-base font-bold text-onyx-text"
            >
              {isEdit
                ? pick("تعديل السؤال", "Edit Question")
                : pick("إضافة سؤال جديد", "Add New Question")}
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

          {/* Bilingual Questions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("السؤال (عربي)", "Question (Arabic)")}
              </span>
              <input
                type="text"
                dir="rtl"
                value={questionAr}
                onChange={(e) => {
                  setQuestionAr(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick(
                  "مثال: التنظيف بياخد وقت قد إيه؟",
                  "e.g. التنظيف بياخد وقت قد إيه؟",
                )}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("السؤال (إنجليزي)", "Question (English)")}
              </span>
              <input
                type="text"
                dir="ltr"
                value={questionEn}
                onChange={(e) => {
                  setQuestionEn(e.target.value);
                  setFormError(null);
                }}
                placeholder="e.g. How long does a detail take?"
                className={fieldClass}
              />
            </label>
          </div>

          {/* Bilingual Answers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("الإجابة (عربي)", "Answer (Arabic)")}
              </span>
              <textarea
                rows={4}
                dir="rtl"
                value={answerAr}
                onChange={(e) => {
                  setAnswerAr(e.target.value);
                  setFormError(null);
                }}
                placeholder={pick(
                  "اكتب الإجابة الواضحة بالعربية...",
                  "Write a clear answer in Arabic...",
                )}
                className={`${fieldClass} resize-none leading-relaxed`}
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-onyx-muted">
                {pick("الإجابة (إنجليزي)", "Answer (English)")}
              </span>
              <textarea
                rows={4}
                dir="ltr"
                value={answerEn}
                onChange={(e) => {
                  setAnswerEn(e.target.value);
                  setFormError(null);
                }}
                placeholder="Write a clear answer in English..."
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
              : pick("إضافة السؤال", "Add Question")}
          </button>
        </div>
      </form>
    </div>
  );
}
