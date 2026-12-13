"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  X,
} from "lucide-react";
import {
  useDashboardContent,
  type QuestionInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { ContentLocale } from "@/data/types";
import type { QuestionItem } from "@/data/questions";
import QuestionFormModal from "./QuestionFormModal";
import QuestionDetailModal from "./QuestionDetailModal";

interface QuestionsManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

export default function QuestionsManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: QuestionsManagerProps) {
  const { questions, addQuestion, updateQuestion, deleteQuestion } =
    useDashboardContent();

  const { locale, pick } = useLocale();
  const [langOverride, setLangOverride] = useState<{
    base: ContentLocale;
    lang: ContentLocale;
  } | null>(null);
  const displayLang: ContentLocale =
    langOverride && langOverride.base === locale ? langOverride.lang : locale;
  const setOverrideLang = (lang: ContentLocale) =>
    setLangOverride({ base: locale, lang });
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<QuestionItem | null>(null);
  const [viewingItem, setViewingItem] = useState<QuestionItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<QuestionItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const isFormOpen = formOpen || quickAddOpen;
  const activeEditingItem = quickAddOpen ? null : editingItem;

  const closeFormModal = () => {
    setFormOpen(false);
    setEditingItem(null);
    if (quickAddOpen) {
      onCloseQuickAdd();
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return questions;

    return questions.filter(
      (item) =>
        item.question.ar.toLowerCase().includes(q) ||
        item.question.en.toLowerCase().includes(q) ||
        item.answer.ar.toLowerCase().includes(q) ||
        item.answer.en.toLowerCase().includes(q),
    );
  }, [questions, searchQuery]);

  const handleSave = (input: QuestionInput) => {
    if (activeEditingItem) {
      updateQuestion(activeEditingItem.id, input);
      showToast(pick("تم تعديل السؤال بنجاح.", "Question updated successfully."));
    } else {
      addQuestion(input);
      showToast(
        pick("تمت إضافة السؤال الجديد بنجاح.", "New question added successfully."),
      );
    }
    setEditingItem(null);
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    deleteQuestion(deletingItem.id);
    setDeletingItem(null);
    showToast(pick("تم حذف السؤال بنجاح.", "Question deleted successfully."));
  };

  const isEn = displayLang === "en";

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
              <HelpCircle className="w-3.5 h-3.5" />
              {pick(
                `الأسئلة الشائعة (${questions.length} أسئلة)`,
                `Frequently Asked Questions (${questions.length})`,
              )}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("إدارة الأسئلة الشائعة", "FAQ Management")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "عرض وإضافة وتعديل وحذف الأسئلة الشائعة وإجاباتها باللغتين العربية والإنجليزية.",
                "View, add, edit, and delete frequently asked questions and answers in Arabic & English.",
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex p-1 rounded-xl border border-onyx-border bg-onyx-bg">
              <button
                type="button"
                onClick={() => setOverrideLang("ar")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  displayLang === "ar"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {pick("عربي", "Arabic")}
              </button>
              <button
                type="button"
                onClick={() => setOverrideLang("en")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  displayLang === "en"
                    ? "bg-onyx-primary text-onyx-primary-text shadow-sm"
                    : "text-onyx-muted hover:text-onyx-text"
                }`}
              >
                {pick("إنجليزي", "English")}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingItem(null);
                setFormOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold bg-onyx-primary text-onyx-primary-text shadow-[0_8px_22px_var(--onyx-glow)] hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{pick("إضافة سؤال جديد", "Add Question")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Questions List */}
      {filteredItems.length === 0 ? (
        <section className="onyx-card rounded-3xl p-10 text-center text-sm text-onyx-muted">
          {pick("لا توجد أسئلة مطابقة للبحث الحالي.", "No questions match your search.")}
        </section>
      ) : (
        <section
          aria-label={pick("قائمة الأسئلة الشائعة", "FAQ list")}
          className="flex flex-col gap-4"
        >
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="onyx-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-onyx-icon/45 transition-all"
            >
              <div
                dir={isEn ? "ltr" : "rtl"}
                className="flex items-start gap-3.5 flex-1 min-w-0"
              >
                <span className="w-9 h-9 rounded-xl bg-onyx-icon/15 border border-onyx-icon/30 text-onyx-icon font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 space-y-1.5">
                  <h2 className="text-base font-extrabold text-onyx-text">
                    {item.question[displayLang]}
                  </h2>
                  <p className="text-xs sm:text-sm text-onyx-muted leading-relaxed line-clamp-2">
                    {item.answer[displayLang]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-onyx-border/70">
                <button
                  type="button"
                  onClick={() => setViewingItem(item)}
                  className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{pick("عرض", "View")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingItem(item);
                    setFormOpen(true);
                  }}
                  className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-all cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{pick("تعديل", "Edit")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeletingItem(item)}
                  aria-label={pick("حذف السؤال", "Delete question")}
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
        <QuestionFormModal
          key={activeEditingItem?.id ?? "new-question"}
          initialItem={activeEditingItem}
          onClose={closeFormModal}
          onSave={handleSave}
        />
      )}

      <QuestionDetailModal
        key={viewingItem ? `${viewingItem.id}-${displayLang}` : "closed"}
        item={viewingItem}
        defaultLocale={displayLang}
        onClose={() => setViewingItem(null)}
        onEdit={(item) => {
          setEditingItem(item);
          setFormOpen(true);
        }}
        onDelete={(item) => setDeletingItem(item)}
      />

      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-question-title"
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
                  id="delete-question-title"
                  className="text-base font-bold text-onyx-text"
                >
                  {pick("تأكيد حذف السؤال", "Confirm Delete Question")}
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
                {pick("هل أنت متأكد من حذف السؤال", "Are you sure you want to delete question")}{" "}
                <strong className="text-onyx-text">
                  &quot;{deletingItem.question[locale]}&quot;
                </strong>
                ?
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
