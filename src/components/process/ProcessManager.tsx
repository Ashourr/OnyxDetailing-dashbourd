"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  ListOrdered,
  CheckCircle2,
  AlertTriangle,
  X,
} from "lucide-react";
import {
  useDashboardContent,
  type ProcessStepInput,
} from "@/components/providers/DashboardContentProvider";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { ContentLocale } from "@/data/types";
import type { ProcessStepItem } from "@/data/process";
import ProcessFormModal from "./ProcessFormModal";
import ProcessDetailModal from "./ProcessDetailModal";

interface ProcessManagerProps {
  searchQuery: string;
  quickAddOpen: boolean;
  onCloseQuickAdd: () => void;
}

export default function ProcessManager({
  searchQuery,
  quickAddOpen,
  onCloseQuickAdd,
}: ProcessManagerProps) {
  const { processSteps, addProcessStep, updateProcessStep, deleteProcessStep } =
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
  const [editingItem, setEditingItem] = useState<ProcessStepItem | null>(null);
  const [viewingItem, setViewingItem] = useState<ProcessStepItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<ProcessStepItem | null>(
    null,
  );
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

  const nextNumber = String(processSteps.length + 1).padStart(2, "0");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return processSteps;

    return processSteps.filter(
      (item) =>
        item.number.toLowerCase().includes(q) ||
        item.title.ar.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.description.ar.toLowerCase().includes(q) ||
        item.description.en.toLowerCase().includes(q),
    );
  }, [processSteps, searchQuery]);

  const handleSave = (input: ProcessStepInput) => {
    if (activeEditingItem) {
      updateProcessStep(activeEditingItem.id, input);
      showToast(
        pick(
          `تم تعديل الخطوة ${input.number} بنجاح.`,
          `Updated step ${input.number} successfully.`,
        ),
      );
    } else {
      addProcessStep(input);
      showToast(
        pick(
          `تمت إضافة الخطوة ${input.number} بنجاح.`,
          `Added step ${input.number} successfully.`,
        ),
      );
    }
    setEditingItem(null);
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    const label = `${deletingItem.number} — ${deletingItem.title[locale]}`;
    deleteProcessStep(deletingItem.id);
    setDeletingItem(null);
    showToast(
      pick(`تم حذف الخطوة (${label}).`, `Deleted step (${label}).`),
    );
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
              <ListOrdered className="w-3.5 h-3.5" />
              {pick(
                `خطوات العمل (${processSteps.length} خطوات)`,
                `Process Steps (${processSteps.length})`,
              )}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-onyx-text">
              {pick("إدارة خطوات العمل", "Process Steps Management")}
            </h1>
            <p className="text-sm text-onyx-muted max-w-2xl">
              {pick(
                "تحكم في خطوات العمل الظاهرة للعملاء — كل خطوة تحتوي على رقم + عنوان + وصف باللغتين العربية والإنجليزية.",
                "Manage the steps shown to customers — each with step number, title, and description in AR & EN.",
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
              <span>{pick("إضافة خطوة جديدة", "Add New Step")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Steps Grid */}
      {filteredItems.length === 0 ? (
        <section className="onyx-card rounded-3xl p-10 text-center text-sm text-onyx-muted">
          {pick(
            "لا توجد خطوات مطابقة للبحث الحالي.",
            "No process steps match your search.",
          )}
        </section>
      ) : (
        <section
          aria-label={pick("خطوات العمل", "Process steps")}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
        >
          {filteredItems.map((step) => (
            <article
              key={step.id}
              className="group onyx-card rounded-3xl p-5 flex flex-col gap-4 hover:border-onyx-icon/45 transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-12 h-12 rounded-2xl bg-onyx-icon/15 border border-onyx-icon/35 text-onyx-icon font-mono text-xl font-extrabold flex items-center justify-center">
                  {step.number}
                </span>
                <span className="text-[11px] font-semibold text-onyx-muted px-2.5 py-1 rounded-full border border-onyx-border bg-onyx-bg">
                  {isEn ? `Step ${step.number}` : `الخطوة ${step.number}`}
                </span>
              </div>

              <div dir={isEn ? "ltr" : "rtl"} className="space-y-1.5 flex-1">
                <h2 className="text-lg font-extrabold text-onyx-text group-hover:text-onyx-icon transition-colors">
                  {step.title[displayLang]}
                </h2>
                <p className="text-xs sm:text-sm text-onyx-muted leading-relaxed">
                  {step.description[displayLang]}
                </p>
              </div>

              <div className="pt-3 border-t border-onyx-border/80 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewingItem(step)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-border bg-onyx-bg text-onyx-text hover:border-onyx-icon/50 hover:text-onyx-icon transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{pick("عرض", "View")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingItem(step);
                    setFormOpen(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border border-onyx-icon/35 bg-onyx-icon/10 text-onyx-icon hover:bg-onyx-icon/20 transition-all cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{pick("تعديل", "Edit")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeletingItem(step)}
                  aria-label={pick(`حذف الخطوة ${step.number}`, `Delete step ${step.number}`)}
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
        <ProcessFormModal
          key={activeEditingItem?.id ?? "new-step"}
          initialItem={activeEditingItem}
          nextNumber={nextNumber}
          onClose={closeFormModal}
          onSave={handleSave}
        />
      )}

      <ProcessDetailModal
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
          aria-labelledby="delete-step-title"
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
                  id="delete-step-title"
                  className="text-base font-bold text-onyx-text"
                >
                  {pick("تأكيد حذف الخطوة", "Confirm Delete Step")}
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
                {pick("هل أنت متأكد من حذف الخطوة", "Are you sure you want to delete step")}{" "}
                <strong className="text-onyx-text">
                  &quot;{deletingItem.number} — {deletingItem.title[locale]}&quot;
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
